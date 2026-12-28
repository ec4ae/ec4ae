"""Makes the narration files. Usage: python narrate.py segments.json model.onnx voices.bin out_dir [part/of]
Needs: pip install kokoro-onnx soundfile, and ffmpeg. The voice is Kokoro-82M (Apache-2.0), run on this computer.
Each spoken line is made on its own and the start times are written beside the audio, so pictures and words line up exactly."""
import json, os, subprocess, sys
import numpy as np, onnxruntime as ort
from kokoro_onnx import Kokoro

seg, model, voices, out = sys.argv[1:5]
part, of = map(int, (sys.argv[5] if len(sys.argv) > 5 else '0/1').split('/'))
o = ort.SessionOptions(); o.intra_op_num_threads = 1
tts = Kokoro.from_session(ort.InferenceSession(model, o, providers=['CPUExecutionProvider']), voices)
SR = 24000
quiet = lambda s: np.zeros(int(SR * s), np.float32)
for i, v in enumerate(json.load(open(seg))):
    base = os.path.join(out, v['id'])
    if i % of != part or (os.path.exists(base + '.json') and json.load(open(base + '.json'))['key'] == v['key']):
        continue
    audio, starts, n = [quiet(.4)], [], int(SR * .4)
    for k, s in enumerate(v['seg']):
        starts.append(round(n / SR, 2))
        a = quiet(s['pause']) if 'pause' in s else tts.create(s['tts'], voice='af_heart', speed=1.0, lang='en-us')[0].astype(np.float32)
        gap = quiet(0 if 'pause' in s else .75 if k in v['ends'] else .4)
        audio += [a, gap]; n += len(a) + len(gap)
    x = np.concatenate(audio + [quiet(.8)])
    loud = np.sqrt(np.mean(x[np.abs(x) > .01] ** 2)); x = np.tanh(x * .13 / loud * 1.0)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k', '-map_metadata', '-1', '-write_xing', '0', base + '.mp3'], input=x.tobytes(), check=True)
    json.dump({'key': v['key'], 'd': round(len(x) / SR, 2), 't': starts}, open(base + '.json', 'w'))
    print(v['id'], round(len(x) / SR), flush=True)
