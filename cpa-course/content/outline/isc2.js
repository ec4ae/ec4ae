/* ISC study outline, Area II: security, confidentiality and privacy. */
COURSE.outline('ISC',String.raw`
T hipaa | HIPAA: health data | isc-4 | HIPAA¦health¦hospital¦clinic¦medical¦patient | 2 | Who must follow it, what may be shared, and the three kinds of safeguard.
## Who must follow it?
| Group | Who |
| **Covered entities** | Health **plans**, health **clearinghouses**, and **providers** who send health data electronically |
| **Business associates** | Firms that handle health data **for** them: billing, cloud, even a CPA firm |
* A business associate needs a **written contract** first.
* Not covered: most employers as employers, fitness apps, life insurers.
## What data?
**Protected health information** (PHI): health, care or payment facts that point to **one person**. In electronic form: ePHI.
## Two rules
| Privacy Rule | Security Rule |
| **All** PHI: paper, spoken, electronic | Only **electronic** PHI |
| Who may use and share it | How to keep it safe |
## Sharing without the patient's written yes
* To the **patient**
* **T**reatment, **P**ayment, health care **O**perations
* When the law or public health requires it
~ **TPO**: treat, pay, operate. For all else, ask.
* Share only the **minimum necessary**. That limit doesn't apply to treatment or to the patient's own request.
* Marketing or selling the data: written permission.
## Three safeguards
| Kind | Examples |
| **Administrative** | Risk analysis, training, a security officer |
| **Physical** | Locks, screens turned away, safe disposal of disks |
| **Technical** | Logins, encryption, activity logs |
## When data leaks
* Tell each person without unreasonable delay, at most **60 days** after discovery.
* **500 or more** people: tell the government at the same time. More than 500 in one state: the news media too.
$ A clinic emails a bill service the full medical history to collect a $90 debt. // Payment is allowed, but the full history is **more than necessary**
* As of late 2026, a stricter Security Rule (encryption and multi-factor login for nearly all) is **only proposed**. Study the present rule.
* A new Privacy Rule was made final in November 2026. It must be followed from July 2027. Best-known change: patients get their records within 15 days, not 30.
! Paper records are under the **Privacy** Rule, but not the Security Rule.
T gdpr | GDPR: personal data of people in the EU | isc-4 isc-6 | GDPR¦European¦\bEU\b¦controller¦processor¦consent¦personal data | 2 | It follows the person, not the company's address.
## Who is covered?
* Firms **set up** in the EU, wherever the data is handled
* Firms **outside** that sell to people in the EU, or watch their behavior there
$ A shop in Ohio ships to France, shows prices in euros and tracks French visitors. // **Covered**
$ A cafe in Ohio serves a French tourist. // **Not covered** for that alone
## Two roles
| Role | Does |
| **Controller** | Decides **why and how** data is used |
| **Processor** | Handles it **for** the controller, on written instructions |
## Six principles
| Principle | In short |
| **Lawful, fair, open** | Have a legal reason, and tell people |
| **Purpose limit** | Use it only for what you said |
| **Data minimization** | Collect only what you need |
| **Accuracy** | Keep it right |
| **Storage limit** | No longer than needed |
| **Integrity, confidentiality** | Keep it safe |
And over all six: **accountability**. Be able to prove it.
~ "**L**et **P**eople **M**anage **A**ll **S**ecrets **I**nside".
## Legal reasons
Consent, contract, law, vital interests, public task, legitimate interests. **Consent** must be free, clear and easy to take back. A box already ticked doesn't count.
## Rights and deadlines
* See, correct, move, limit, object, and be **forgotten** in some cases
* Answer within **one month**
* Breach: tell the authority within **72 hours** of knowing, unless a risk to people is unlikely. Tell the people when the risk is **high**
* Largest fine: 20 million euros or **4%** of world sales, whichever is **more**
$ World sales: 900 million euros. 4% = 36 million. // The top fine is **36 million**, as it's more than 20
* A plan to move 72 hours to 96 was still only a **proposal** in late 2026.
! Consent is one of six reasons. It isn't always needed.
T pcidss | PCI DSS: payment cards | isc-4 | PCI¦card | 2 | Six goals, twelve requirements, and what you may never keep.
## What is it?
* A standard written by the **card brands' council**. It's a contract duty, not a law.
* For anyone who **stores, processes or sends** card data, big or small. Version 4.0.1 is in use.
## Six goals, twelve requirements
| Goal | Requirements |
| **Safe network** | 1 Network controls. 2 Safe settings, no vendor defaults |
| **Protect card data** | 3 Protect stored data. 4 Encrypt it on open networks |
| **Handle weak spots** | 5 Anti-malware. 6 Safe systems and software |
| **Control access** | 7 Need to know. 8 Identify users. 9 Physical access |
| **Watch and test** | 10 Logs. 11 Regular tests |
| **Policy** | 12 Security policy and program |
## What may be stored?
| Data | After approval of the sale |
| Card number | Yes, if made **unreadable** |
| Name, expiry date | Yes, protected |
| Full magnetic stripe or chip data | **Never** |
| 3 or 4 digit security code | **Never** |
| PIN | **Never** |
* On screen, show at most the **first six (or eight) and last four** digits, unless there's a business need.
$ A shop keeps card numbers, encrypted, and the 3-digit codes, also encrypted. // The number is fine. The **codes** break the rule, encrypted or not
## Make the job smaller
* **Separate** the card systems from the rest of the network
* Use **tokens**: a stand-in number, so your systems never hold the real one
* Let a provider take the payment. You still must check **its** compliance
$ 40 servers on one flat network: all 40 in scope. Card systems moved to a separate zone of 5. // Scope falls to **5**, plus what protects or connects to them
! Encryption doesn't make it all right to keep the **security code**.
T nistcsf | NIST Cybersecurity and Privacy Frameworks | isc-4 | CSF¦NIST Privacy¦Tiers?¦profile¦Govern\b¦framework function | 2 | Two frameworks with the same three parts.
## Cybersecurity Framework 2.0
Free to use, for **any** organization, by choice.
| Part | What it is |
| **Core** | Results to aim for, in functions, categories and subcategories |
| **Tiers** | How strict and mature your risk work is, 1 to 4 |
| **Organizational profiles** | Where you are (**current**) and where you want to be (**target**) |
## The six functions
| Function | Asks | Example |
| **Govern** | Who decides, and what's our risk plan? | Policy, roles, suppliers |
| **Identify** | What do we have, and what could go wrong? | Asset list, risk assessment |
| **Protect** | How do we stop it? | Access, training, encryption |
| **Detect** | How do we find it? | Monitoring |
| **Respond** | What do we do about it? | Contain, tell people |
| **Recover** | How do we get back? | Restore from backup |
~ "**G**oats **I**n **P**asture **D**on't **R**un **R**ound". Govern sits in the middle of the wheel.
## The four tiers
| Tier | Risk work is |
| 1 **Partial** | As it comes |
| 2 **Risk informed** | Known, not company-wide |
| 3 **Repeatable** | Formal policy, regularly updated |
| 4 **Adaptive** | Learns and improves all the time |
Tier 4 isn't every firm's goal. Choose what fits the risk and the cost.
$ Current profile: laptops not encrypted. Target: all encrypted. // The difference is the **gap**. It becomes the action plan
## Privacy Framework
Same three parts: **Core, Profiles, Implementation Tiers**. Its core functions:
| Function | About |
| **Identify-P** | Know the data and the risk to people |
| **Govern-P** | Rules and roles |
| **Control-P** | Manage data in enough detail |
| **Communicate-P** | Tell people, and listen |
| **Protect-P** | Safeguards |
* Privacy risk can come from **normal use**, not only from a breach.
! Tiers rate your **risk management**. Profiles describe your **results**. Don't mix them.
T nist853 | NIST SP 800-53: the control catalog | isc-4 | 800-53¦control famil¦federal¦catalog¦baseline | 2 | A long, detailed list of controls, written for federal systems.
## In short
| Question | Answer |
| **Purpose** | A catalog of security **and privacy** controls |
| **Must use** | US **federal** agencies' information systems, except national security ones |
| **Others** | Contractors by contract. Anyone else by choice |
| **Readers** | People who manage, build, run, assess and audit systems |
| **Size** | 20 families, over 1,000 controls and additions |
## Some families
| Family | Example |
| **AC** Access control | Limit rights |
| **AU** Audit | Keep logs |
| **CM** Configuration | Baselines |
| **CP** Contingency | Backups |
| **IA** Identification | Multi-factor |
| **IR** Incident response | Plan and drills |
| **SR** Supply chain | Check vendors |
## Three ways a control is given
| Kind | Means |
| **Common** | One control serves many systems: the building's guards |
| **System-specific** | Only for one system |
| **Hybrid** | Part shared, part own |
## The organization's duties
1. Sort the system by harm: **low, moderate, high**
2. Pick the matching **baseline**
3. **Tailor** it to the facts
4. Put it in place, and write it down
5. **Assess**, approve to run, keep watching
$ A federal agency's public weather page and its tax records system. // Weather page: **low** baseline. Tax records: **moderate or high**
## Side by side
| | CSF | 800-53 |
| Style | Results to reach | Detailed controls |
| For | Everyone, by choice | Federal systems, required |
| Length | Short | Long |
They fit together: CSF says *what*, 800-53 gives the *how*.
! 800-53 is a **catalog**. You choose and tailor. No system uses every control in it.
T ciscon | The 18 CIS Controls | isc-4 | CIS\b¦18 controls¦implementation group¦safeguard | 2 | A short, ranked list of what to do first.
## In short
* Written by the **Center for Internet Security**. Free, by choice, based on real attacks. Version 8.1.
* Each control has small tasks called **safeguards**.
## The 18, in groups
| No. | Control |
| 1 | List and control **devices** |
| 2 | List and control **software** |
| 3 | **Data** protection |
| 4 | Safe **settings** |
| 5 | **Account** management |
| 6 | **Access** management |
| 7 | Ongoing **vulnerability** work |
| 8 | **Audit logs** |
| 9 | **Email and browser** protection |
| 10 | **Malware** defenses |
| 11 | Data **recovery** |
| 12 | **Network** equipment management |
| 13 | Network **monitoring** and defense |
| 14 | **Training** |
| 15 | **Service providers** |
| 16 | **Application** security |
| 17 | **Incident response** |
| 18 | **Penetration testing** |
~ You can't guard what you don't know about. So **1 = devices, 2 = software**. Attack yourself **last**: 18.
## Implementation groups
| Group | For |
| **IG1** | Small firm, little IT skill: basic cyber **hygiene** |
| **IG2** | Several departments, more risk |
| **IG3** | Sensitive data, skilled attackers. **All** safeguards |
Each group **includes** the one before.
$ A 12-person tax office asks where to start. // **IG1**. Then an inventory of devices and software
## Which control?
| Fact | Control |
| Former worker's login still works | 5 Accounts |
| Clerk can see all payroll files | 6 Access, or 3 Data |
| Nobody checked the cloud vendor | 15 Providers |
| Backups never tested | 11 Recovery |
! **Account** management (5) is who has a login. **Access** management (6) is what the login may do.
T cobit | COBIT: governing IT | isc-4 isc-1 | COBIT¦governance¦management objective | 2 | Two sets of principles and seven components, with dates that matter for your exam.
## Which version is on my exam?
| Test date | Tested |
| Through June 30, 2027 | COBIT **2019** |
| July 1 to December 31, 2027 | Only what **both** versions share |
| From January 1, 2028 | COBIT **7** |
What follows is COBIT 2019, from ISACA.
## Governance or management?
| | Governance | Management |
| Who | The **board** | Executives |
| Does | **Evaluate, direct, monitor** | **Plan, build, run, monitor** |
$ The board sets how much IT risk is acceptable: **governance** // The chief information officer picks a backup tool: **management**
## Six principles of the governance system
1. Gives **value** to stakeholders
2. **Holistic**: many parts working together
3. **Dynamic**: a change in one thing affects the rest
4. Governance **apart from** management
5. **Tailored** to the firm
6. **End to end**: all of the firm, not only IT
## Three principles of the framework
1. Built on a **conceptual model**
2. **Open and flexible**
3. **Aligned** to major standards
~ System = 6, how you *run* it. Framework = 3, how the *book* is built.
## Seven components
| Component | Example |
| **Processes** | Change management |
| **Organizational structures** | Risk committee |
| **Principles, policies, frameworks** | Security policy |
| **Information** | Reports |
| **Culture, ethics, behavior** | People speak up |
| **People, skills, competencies** | Trained staff |
| **Services, infrastructure, applications** | The network |
## Five domains
| Domain | About |
| **EDM** Evaluate, direct, monitor | Governance: the board |
| **APO** Align, plan, organize | Strategy, risk, vendors |
| **BAI** Build, acquire, implement | Projects, changes |
| **DSS** Deliver, service, support | Daily work, incidents |
| **MEA** Monitor, evaluate, assess | Checking |
! COBIT governs **all** of a firm's information and technology. It isn't only about security.
T agents | Who attacks? | isc-5 | insider¦threat agent¦nation¦hacktivist¦threat actor¦attacker¦adversary¦criminal¦script¦disgruntled | 2 | Know the person behind it, and what they want.
## Kinds of threat agent
| Agent | Wants | Typical act |
| **Nation-state** | Secrets, power | Quiet, patient, well paid |
| **Organized crime** | **Money** | Ransomware, fake payments |
| **Hacktivist** | Attention for a cause | Deface a site, leak files |
| **Insider, on purpose** | Revenge or gain | Copies data, plants code |
| **Insider, by mistake** | Nothing | Clicks, loses a laptop |
| **Competitor** | Trade secrets | Spying |
| **Beginner** ("script kiddie") | Fun, fame | Uses other people's tools |
## Two ways to sort them
| Internal | External |
| Workers, contractors, former staff with a login | Everyone else |
| Already **inside** the walls | Must get in first |
Also: **state-backed** or not.
* **Threat actor** or agent: anyone who could do harm. **Adversary**: one who means to. **Hacker**: a person with the skill, good or bad. **Attacker**: one who uses it against you.
## Hackers by hat
| Hat | Has permission? |
| **White** | Yes: hired to test |
| **Gray** | No, but doesn't mean harm |
| **Black** | No, means harm |
$ A payroll clerk, passed over for a raise, emails the pay file home. // **Internal, on purpose** // Best controls: need-to-know rights, data loss prevention, logs
$ Unknown people stay hidden in a defense firm's network for 14 months and copy designs. // **Nation-state**: an advanced persistent threat
! Insiders aren't always bad people. A **careless** one can do as much harm.
T attacks | Kinds of attack | isc-5 | attack¦phish¦ransomware¦malware¦worm¦virus¦denial¦DDoS¦social engineering¦tailgat¦trojan¦spoof | 2 | Name it from a one-line story.
## Malware
| Name | How it works |
| **Virus** | Needs a file and a person to open it |
| **Worm** | Spreads **by itself** |
| **Trojan** | Looks useful, hides something bad |
| **Ransomware** | Locks files for money, and often steals them too |
| **Spyware, keylogger** | Watches what you do |
| **Rootkit** | Hides deep in the system |
| **Logic bomb** | Waits for a date or an event |
## Tricks on people: social engineering
| Name | How |
| **Phishing** | Mass email |
| **Spear phishing** | Aimed at **one** person or team |
| **Whaling** | Aimed at a top boss |
| **Vishing, smishing** | By voice, by text message |
| **Pretexting** | An invented story: "I'm from IT" |
| **Business email compromise** | A fake or stolen boss's account asks for a payment |
| **Baiting** | A USB stick left in the parking lot |
| **Tailgating** | Walks in behind you |
## Other kinds
| Kind | Example |
| **Denial of service** | One machine floods a site. **Distributed** (DDoS): thousands do |
| **Password** | Brute force: try all. **Spraying**: one common password on many accounts. **Stuffing**: passwords stolen elsewhere |
| **Man in the middle** | Sits between two sides and reads or changes the traffic |
| **Physical** | Stolen laptop, cut cable |
| **Mobile** | Bad app, fake wifi |
| **Supply chain** | Bad code inside a trusted vendor's update |
$ 6,000 accounts each get three wrong tries with "Winter2026!". No account locks. // **Password spraying**
$ The treasurer gets an email from "the CEO", one letter off, asking for $240,000 by noon. // **Business email compromise**. Control: call back on a known number
! A **worm** needs nobody to click. A **virus** does.
T webattack | Techniques in the code | isc-5 | injection¦cross-site¦buffer¦race condition¦replay¦covert¦return-oriented¦mobile code¦form box¦input | 2 | The eight techniques named in the exam's topic list, in plain words.
## The eight
| Technique | In plain words | Stopped by |
| **SQL injection** | A command typed in a form box, run by the database | Parameterized queries, input checks |
| **Cross-site scripting** (XSS) | A script planted on a page runs in **other users'** browsers | Clean what is shown and typed |
| **Buffer overflow** | Too much data spills into nearby memory | Length checks, patches |
| **Race condition** | Two actions at once slip in between **check** and **use** | Locking, one step for both |
| **Replay** | Records a valid message and sends it **again** | Time stamps, one-time codes |
| **Covert channel** | Hides data in something innocent | Traffic monitoring |
| **Mobile code** | Code that travels and runs by itself: a macro, a script | Block or run in a sandbox |
| **Return-oriented** | Strings together bits of the program's **own** code | Memory protection, patches |
~ Injection hits the **server's** data. Cross-site scripting hits the **visitor's** browser.
## Look at one
$ Login box, name field: ' OR 1=1 -- // The query becomes "name is blank **or 1 equals 1**", always true // The attacker is in without a password
$ An account has $500. Two withdrawals of $500 arrive in the same instant. Both checks see $500. // **Race condition**: $1,000 paid out
$ A door reader's signal is recorded and played back at night. // **Replay**
$ A payroll file is hidden inside a cat photo sent home. // **Covert** way out
## Where the fix belongs
* Train developers, review code, scan it, test it.
* A **web application firewall** helps until the code is fixed. It isn't the fix.
! Checking input only in the **browser** isn't a control. An attacker skips the browser. Check on the **server**.
T killchain | The stages of an attack | isc-5 | stage¦reconn¦escalat¦lateral¦tracks¦gaining access¦backdoor¦maintain¦dwell¦stays hidden¦sideways | 2 | Six steps, and a chance to stop it at each one.
## The stages
| Stage | The attacker | You could |
| 1 **Reconnaissance** | Studies you: staff lists, open ports | Publish less, watch for scans |
| 2 **Gaining access** | Phishing, weak password, a flaw | Training, multi-factor, patches |
| 3 **Escalation of privileges** | From normal user to **administrator** | Few admin rights, alerts |
| 4 **Maintaining access** | Leaves a **backdoor**, makes an account | Review accounts, scan |
| 5 **Network exploitation** | Moves sideways, takes or locks data | Separate networks, data loss tools |
| 6 **Covering tracks** | Deletes **logs** | Send logs to a separate, locked place |
~ "**R**obbers **G**et **E**ntry, **M**ove, **N**ab, **C**lean up".
## Place the event
$ 1. Someone reads your staff's job posts to learn which software you use: **reconnaissance** // 2. A clerk types a password into a fake page: **gaining access** // 3. A flaw makes the clerk's account an administrator: **escalation** // 4. A new account "svc_backup2" appears: **maintaining access** // 5. 60 GB of files leave at 3 am: **network exploitation** // 6. Log files for that night are blank: **covering tracks**
## Why it matters
* The **earlier** you stop it, the less it costs.
* **Dwell time**: how long an attacker stays unseen. Detection makes it shorter.
* Other lists have seven steps and other names. The **order** is what's tested.
! Finding a new, unknown administrator account isn't the start. The attacker is already at stage **4**.
T cloudiot | Risks in the cloud, smart devices, phones and partners | isc-5 isc-1 | IoT¦smart¦mobile¦phone¦bucket¦misconfig¦camera¦thermostat¦vendor¦partner¦tablet | 2 | New doors into the same house.
## Cloud
| Risk | Example |
| **Wrong settings** | A storage folder open to the world. The most common |
| Stolen keys and logins | A key left in public code |
| Shared machines | A leak between customers |
| Unsafe links (APIs) | No limit on requests |
| Little view | You can't see the provider's logs |
| Unclear duties | Each thinks the other does it |
## Internet of Things
Cameras, thermostats, door locks, factory sensors.
| Risk | Control |
| **Default passwords** | Change them first |
| Few or no updates | Buy from vendors who patch. Replace old ones |
| Weak or no encryption | Limit what they send |
| A way in to the rest | Put them on their **own** network |
| Used in a flood of others | Watch their traffic |
$ A fish tank's smart thermometer sits on the same network as the customer database. // Risk: the weak device is a **bridge**. Fix: separate network
## Phones and tablets
Lost or stolen, bad apps, open wifi, old software, private and work data mixed.
* **Mobile device management**: force a screen lock and encryption, separate work data, **wipe from afar**.
## Customers, vendors, partners
| Link | Risk |
| **Vendor with remote access** | Their weak password is your weak door |
| **Vendor's software** | Bad update |
| **Customer portal** | Stolen customer logins |
| **Data exchange** | Unsafe file transfer |
* Check them **before**, put duties in the contract, limit access, look again each year.
## On-premise or cloud?
| On-premise | Cloud |
| You patch, you guard the room | You set access and settings |
| Old systems, one site | Wrong settings, internet always needed |
! The cloud provider can be perfectly secure and your data still leak, from **your** setting.
T threatmod | Threat modeling and risk math | isc-5 | threat model¦landscape¦STRIDE¦likelihood¦risk is¦risk response¦annual loss¦threat | 2 | Think like an attacker before the attacker does.
## The words
| Word | Means | Example |
| **Asset** | What you value | Customer list |
| **Vulnerability** | A weak spot | Unpatched server |
| **Threat** | What could use it | Ransomware gang |
| **Risk** | Chance x harm | Likely, and $2 million |
| **Threat landscape** | **All** threats you face now | New AI-made scams |
## The steps
1. What are we building or protecting?
2. What can go wrong?
3. What will we do about it?
4. Did we do it well?
Do it **early**, in design, and again after changes.
## STRIDE: what can go wrong?
| Letter | Threat | Harms |
| **S**poofing | Pretends to be someone | Identity |
| **T**ampering | Changes data | Integrity |
| **R**epudiation | "I didn't do it" | Proof |
| **I**nformation disclosure | Leaks | Confidentiality |
| **D**enial of service | Stops it | Availability |
| **E**levation of privilege | Gets more rights | Authorization |
## Risk in money
F Annual loss = value x share lost x times a year
$ A server room is worth $400,000. A flood would ruin 25%, once in 10 years. // One loss: $100,000. A year: x 0.1 = **$10,000** // Paying $3,000 a year for a pump that stops 80% saves $8,000: **worth it**
## Four answers to a risk
| Answer | Example |
| **Avoid** | Stop the activity |
| **Reduce** | Add a control |
| **Share** | Insurance, outsourcing |
| **Accept** | Live with it, signed by the right person |
! A **vulnerability** is yours. A **threat** comes from outside your control. Risk needs both.
T netdef | Protecting networks and devices | isc-5 | VPN¦firewall¦segment¦endpoint¦wireless¦wi-?fi¦intrusion¦IDS¦IPS¦harden¦remote | 2 | What each tool does, and which one the story needs.
## The tools
| Tool | Does |
| **Firewall** | Allows or blocks by rule |
| **Segmentation, isolation** | Splits the network, so trouble stays in one part |
| **VPN** | An encrypted tunnel for people outside |
| **Intrusion detection** (IDS) | Sees and **alerts** |
| **Intrusion prevention** (IPS) | Sees and **blocks** |
| **Endpoint protection** | Guards each laptop and phone |
| **Hardening** | Turns off what isn't needed, changes defaults |
| **Network access control** | Checks a device before it may join |
| **SIEM** | Collects logs from all, finds patterns |
| **Jump server** | One guarded gate for administrators |
| **Honeypot** | A fake target that shows you the attacker |
~ I**D**S **D**etects. I**P**S **P**revents.
## Wireless
* Use **WPA3** (or WPA2). WEP is broken.
* Change the default name and password of the box.
* A separate **guest** network.
* Look for **rogue** access points and "evil twins": false ones with your name.
## Working from home
| Need | Tool |
| Safe path | VPN |
| Real person | Multi-factor login |
| Healthy device | Endpoint check |
| Lost laptop | Disk encryption, remote wipe |
$ Malware on one laptop in sales reached 300 computers in all offices in an hour. // Missing control: **segmentation**
$ An IDS sent 14 alerts on Saturday. Nobody looked until Monday. // The tool worked. The **response** didn't
## Hardening list
Close unused ports, remove old programs, change defaults, limit administrators, turn on logs.
! A **VPN** protects the data on the way. It doesn't clean an infected laptop at the other end.
T vulnmgt | Finding and fixing weak spots | isc-5 | vulnerab¦penetration¦scan¦\bpen\b¦patch¦weakness | 2 | An ongoing circle, not a yearly event.
## What is it?
An **ongoing** process to find, rank, fix and check weak spots before someone uses them.
## The circle
1. **List** all systems
2. **Scan**
3. **Rank** by danger and importance
4. **Fix**: patch, change a setting, or cut it off
5. **Check**: scan again
6. **Report**, and start again
## Scan or penetration test?
| | Vulnerability **scan** | **Penetration** test |
| By | Mostly a tool | Skilled people |
| Does | Lists known weak spots | Tries to **get in** |
| How often | Weekly, monthly | Yearly, and after big changes |
| Risk | Low | Can disturb systems: written permission |
How much do the testers know? **Black** box: nothing. **Gray**: some. **White**: all.
## Ranking
* The **CVSS** score goes from 0 to 10. 9.0 and up is **critical**.
* A score alone isn't enough: is it open to the internet? Is it being used now? What does the machine hold?
$ A: score 9.8 on a test machine with no network. B: score 7.5 on the public payment site, used by attackers now. // **B** first
## Can't fix it?
| Choice | Example |
| Other control | Block the port |
| Accept the risk | Signed by the right person, with an **end date** |
$ Policy: critical in 15 days. Of 60 critical findings, 51 in time, 6 late with a signed exception, 3 late with none. // Deviations: **3** if the policy allows exceptions = **5%**
* Watch **false positives**: a finding that isn't real. Prove it, don't just close it.
! A scan with no fixing isn't vulnerability **management**. Test what happened **after** the scan.
T layers | Layered security and least privilege | isc-5 | layered¦defense.in.depth¦least.privilege¦zero.trust¦whitelist¦allow.?list¦need.to.know¦redundan¦divers | 2 | Six ideas in one sentence each.
## The ideas
| Idea | In one sentence |
| **Layered security** | Several controls of different kinds at each level |
| **Defense in depth** | The same, for the **whole** firm: people, process and technology |
| **Least privilege** | Only the **rights** the job needs, and no longer |
| **Need to know** | Only the **data** the task needs, even with a high rank |
| **Zero trust** | Never trust, always check, **inside** the network too |
| **Allowlisting** (whitelisting) | Only what's on the list may run. All else is blocked |
~ Least privilege: what may you **do**? Need to know: what may you **see**?
## A castle
Moat (firewall), wall (segmentation), guard (login), locked room (rights), safe (encryption), alarm (monitoring), and staff who know what to do. If one fails, the next still stands.
$ An email gets past the filter (layer 1). The user clicks (layer 2 fails). The laptop blocks the unknown program as it's **not on the list** (layer 3). // One layer failing isn't a disaster
## Zero trust in practice
* Check **who**, **which device** and **from where**, every time
* Small zones, short sessions
* Assume someone is already inside
$ Old way: on the office network, all servers open. Zero trust: an office worker still must prove identity for **each** system
## Allow or block?
| Allowlist | Blocklist |
| Only the known good | All except the known bad |
| **Stronger**, more work | Easier, misses new things |
! Three products of the **same kind** aren't defense in depth. They fail in the same way.
T auppol | Acceptable use, phones and own devices | isc-5 | acceptable use¦BYOD¦bring.your¦own (phone¦device)¦personal (phone¦device¦laptop)¦policy¦lost phone | 2 | What people may do, in writing and signed.
## What goes in an acceptable use policy?
| Part | Example |
| **Purpose and who** | All staff, contractors, guests |
| **Allowed** | Work use, small private use |
| **Not allowed** | Sharing passwords, unknown software, illegal content |
| **Data** | No client files in private email or public AI tools |
| **Privacy** | "We may monitor work systems" |
| **Reporting** | Lost device: tell us at once |
| **Result of breaking it** | Up to dismissal |
| **Signature** | On joining, and each year |
## Phones and own devices (BYOD)
| Good | Bad |
| Less cost, people like it | Less control |
| Work from anywhere | Private and work data mixed |
Add to the policy:
* Which devices and versions are allowed
* PIN or fingerprint, encryption, updates
* **Work area** kept apart from private things
* Right to **wipe** work data if lost, or on leaving
* No "jailbroken" phones
* Who pays, who helps
$ A worker leaves. The firm wipes the whole private phone, family photos too. No policy covers this. // Fix: a signed policy and a **separate work area**, so that only work data is wiped
| Other choices | Who owns it? |
| **BYOD** | The worker |
| **COPE** | The company, private use allowed |
| **CYOD** | Worker picks from a company list |
## Test it
Compare the staff list with signed forms. Compare phones that read mail with phones under management.
$ 220 staff, 209 signed forms. // **11** missing = **5%**
! A policy nobody **signed or read** is weak proof, and hard to enforce.
T cosocyber | COSO for cyber, and kinds of control | isc-5 | COSO¦preventive¦detective¦corrective¦compensat¦which control¦log analysis¦quarantin | 2 | Stop it, see it, fix it. And the five COSO parts, turned to cyber risk.
## Three kinds
| Kind | When | Examples |
| **Preventive** | Before | Firewall, multi-factor, IPS, training, hardening, encryption |
| **Detective** | During, after | IDS, log review, SIEM, access reviews, scans |
| **Corrective** | After | Restore backup, patch the hole, quarantine a virus, incident plan |
~ **P**revent, **D**etect, **C**orrect: the lock, the alarm, the repair.
* **Compensating**: a stand-in when the usual control isn't possible.
* **Deterrent**: puts people off, such as a warning sign.
## Same tool, other label?
| Item | Label |
| Antivirus blocks a file | Preventive |
| Antivirus finds one in a scan | Detective |
| It puts the file in quarantine | Corrective |
Read what the control **does in the story**.
$ Two people can't split duties in a small office. The owner reads every bank line each week. // **Compensating**, and **detective**
## COSO and cyber
| Part | Cyber question |
| **Control environment** | Does the board care and know enough? |
| **Risk assessment** | Which systems matter most, and who'd attack? |
| **Control activities** | Do our controls match those risks? |
| **Information, communication** | Do alerts reach the right person? |
| **Monitoring** | Do we test, and fix what we find? |
* COSO **Enterprise Risk Management** adds strategy: how much cyber risk will we take to reach our goals?
$ Phishing is the top risk. The firm buys a new server lock. // Control activity doesn't fit the **risk assessment**
## The mix
You need all three. All prevention and no detection means you won't know when it failed.
! A **patch** is corrective when it fixes the hole found, preventive for the next attack. Exam questions give a clue: "after the incident" or "before".
T authn | Proving who you are | isc-5 | authenticat¦password¦multi-?factor¦MFA¦biometric¦single sign¦SSO¦PIN\b¦smart card¦token¦passkey¦fingerprint | 2 | Say who you are, prove it, then get your rights.
## Four steps
| Step | Means |
| **Identification** | "I'm Rosa" |
| **Authentication** | Here's proof |
| **Authorization** | What Rosa may do |
| **Accounting** | A log of what Rosa did |
## Kinds of proof
| Kind | Examples |
| Something you **know** | Password, PIN |
| Something you **have** | Phone, smart card, security key |
| Something you **are** | Fingerprint, face |
Multi-factor means **two different kinds**.
$ Password + PIN: both "know": **one** factor // Password + code on the phone: **two** factors
~ **K**now, **H**ave, **A**re.
## Which tool?
| Need | Choose |
| One login for many systems | **Single sign-on**. Add multi-factor: one stolen login opens all |
| Best against phishing | **Security key or passkey** |
| Enter a building and log in | **Smart card** + PIN |
| Hard to share or lose | **Biometrics** |
| Prove who signed | **Digital signature** |
| Administrators | Password vault, short-lived rights |
## Passwords today
* **Long** beats complicated. Check against lists of stolen ones.
* Newer NIST advice: change after a **sign of theft**, not every 90 days for its own sake.
* Store only as a **salted hash**. Lock or slow down after wrong tries.
## Biometric errors
| Error | Means | Hurts |
| **False rejection** (type 1) | The right person is kept out | Ease |
| **False acceptance** (type 2) | The wrong person gets **in** | **Security** |
The point where both are equal shows how good the device is: **lower** is better.
$ 10,000 tries by strangers: 3 let in. // False acceptance = **0.03%**
! Two passwords aren't multi-factor. Count the **kinds**, not the steps.
T authz | Rights: who may do what | isc-5 | role-based¦discretionary¦mandatory¦access control¦authoriz¦access list¦permission¦leaves the company¦transfer¦account | 2 | Four models, and the life of an account.
## The models
| Model | Who decides | Fits |
| **Discretionary** (DAC) | The file's **owner** | Small office, shared folders |
| **Role-based** (RBAC) | The **job** | Most companies |
| **Mandatory** (MAC) | **Labels** set by the system: secret, top secret | Military |
| **Rule or attribute-based** | Conditions: time, place, device | Zero trust |
~ **D**AC: the owner's **d**iscretion. **M**AC: the **m**ilitary. **R**BAC: your **r**ole.
$ Nurses see charts for their own ward, only during a shift: role, plus **attributes** // Rosa shares her own spreadsheet with a colleague: **discretionary**
## Tools that carry it out
| Tool | Example |
| **Access control list** | Who may read, write or run this file |
| **Account limits** | Hours, places, amounts |
| **Physical barriers** | Locked room, badge, cage |
## The life of an account
| Event | Must happen |
| **Joiner** | A manager's written yes, rights by role |
| **Mover** | New rights **added, old rights removed** |
| **Leaver** | Login off the same day. Badge, keys, phone back |
| **Review** | Managers check the list, for example each quarter |
$ Leaver on June 3. Login off on June 19. Policy: 1 day. // Exception. Next: did anyone **use** it from June 3 to 19?
## Duties that clash
| Don't give one person | Because |
| Add vendor + approve payment | Fake vendor |
| Write code + move to live | Hidden changes |
| Change pay + run payroll | Fake pay |
| Give rights + review rights | Nobody checks |
* Administrators: few, separate accounts, all acts logged. No **shared** logins.
! People who **change jobs** collect old rights. This "creep" is the exam's favorite access problem.
T sectest | Testing security: walkthroughs, training and reports | isc-5 isc-7 | walkthrough¦training¦awareness¦simulated phish¦deviation¦finding¦evidence is the weakest¦recommend¦sample¦tests? of controls¦new hire | 2 | Follow the work, count the exceptions, write them up.
## A walkthrough
1. **Read** the policy
2. **Ask** the people who do the work
3. **Watch** and look at real papers for one item
4. **Compare**: policy against practice
5. Write down each difference
$ Policy: new hires get security training within 30 days. The HR clerk says "when there's time". File: trained on day 71. // The practice **doesn't match** the policy
## Strength of evidence
Asking is the weakest. Then watching, then looking at documents, then **doing it again** yourself. Asking alone is never enough.
## A training program
* All staff on joining, then yearly. Extra for roles at risk: finance, administrators
* Short, regular, in plain words, with a way to **report**
* Measure: simulated phishing, reports, test scores
| Measure | Good sign |
| Click rate | Falls |
| **Report** rate | Rises |
$ Fake phishing to 800 people: 96 clicked, 200 reported. Last year 176 clicked. // Click rate fell from 22% to **12%**. Report rate **25%**
## Count deviations
F Deviation rate = exceptions / items tested
$ 25 leavers tested, 2 late: **8%**. Compare with the rate you said you could accept.
* One exception isn't "nothing". Ask why, how often, and what it could cause.
## Writing it up
| Part | Says |
| **Issue** (criteria) | What should be |
| **Finding** (condition) | What is |
| **Cause** | Why |
| **Effect** | So what? |
| **Recommendation** | What to do, by whom, by when |
$ Policy: rights removed in 1 day. 2 of 25 took 9 and 16 days. HR sends the list only weekly. Leavers could still see client files. // Fix: send **automatically** on the leaving date
! Fix the **cause**. "Remind staff" rarely is a good recommendation.
T encrypt | Encryption, hashes and signatures | isc-5 isc-6 | encrypt¦public key¦private key¦hash¦digital signature¦certificate¦symmetric¦at rest¦in transit¦decrypt | 2 | Which key, whose key, and what each tool proves.
## Two kinds of encryption
| | Symmetric | Asymmetric |
| Keys | **One**, shared | **Two**: public and private |
| Speed | **Fast** | Slow |
| For | Large files, disks | Sharing keys, signing |
| Problem | How to pass the key safely | Speed |
| Example | AES | RSA |
Real systems mix them: a slow method sends the key, a fast one does the work. That's how **TLS** guards a web page.
## Whose key?
| Goal | Use |
| Send Ana a **secret** | Lock with **Ana's public** key. Only her private key opens it |
| Prove it's **from me** | Sign with **my private** key. Anyone checks with my public key |
~ Secret: **their public**. Signature: **my private**.
F Keys for n people: symmetric n x (n - 1) / 2, asymmetric 2 x n
$ 20 people, each pair private. // Symmetric: 20 x 19 / 2 = **190** keys. Asymmetric: **40**
## Hash
* A short "fingerprint" of data. **One way**: you can't go back.
* Change one letter and it looks quite different.
* Proves the data is **unchanged**. Doesn't hide it.
## What does each prove?
| Tool | Secret | Unchanged | Who sent |
| Encryption | **Yes** | No | No |
| Hash | No | **Yes** | No |
| **Digital signature** | No | **Yes** | **Yes** |
A sender can't later deny a signature: **non-repudiation**.
## Certificates
A **certificate authority** confirms that a public key belongs to a name. Check: not expired, not withdrawn, from a trusted source.
## Where is the data?
| State | Guard |
| **At rest** | Disk or database encryption |
| **In transit** | TLS, VPN |
| **In use** | Hard: limit access, screen filters |
* The weak point is mostly the **keys**: keep them apart from the data, change them, limit who holds them.
! A digital signature doesn't make a message **secret**. Sign it and encrypt it if you need both.
T confpriv | Confidentiality or privacy? | isc-6 | confidential¦privacy¦trade secret¦personal information | 2 | One protects secrets of any kind. The other protects people.
## The difference
| | Confidentiality | Privacy |
| About | **Any** secret data | Data about a **person** |
| Examples | Price lists, plans, contracts, source code | Name, address, health, pay |
| Promise made to | A business partner, or the firm itself | The **person** |
| Rights | From contract | From **law**: notice, choice, access |
| Life | Protect, then destroy | Collect, use, keep, share, destroy |
~ **Priv**acy is about **pe**ople. Confidentiality is about **papers**.
$ A drug formula leaks: **confidentiality** // Marketing uses patients' emails for a purpose they never agreed to, with no leak at all: **privacy** // A list of customers' home addresses leaks: **both**
## In a SOC 2 report
| Confidentiality criteria | Privacy criteria |
| Find and protect confidential data. Dispose of it | **8** groups, below |
| P | Group |
| 1 | **Notice** |
| 2 | **Choice** and consent |
| 3 | **Collection** |
| 4 | **Use, retention, disposal** |
| 5 | **Access** by the person |
| 6 | **Disclosure** and notice of breaches |
| 7 | **Quality** |
| 8 | **Monitoring** and complaints |
## Personal data
| Kind | Example |
| **Direct** | Name, tax number |
| **Indirect**, together | Birth date + zip code + job |
| **Sensitive** | Health, religion, fingerprints |
## Labels
Public, internal, confidential, restricted. The **owner** of the data picks the label. The label decides the controls.
! Data can be perfectly **safe** and still break privacy: used for the wrong purpose, or kept too long.
T hidedata | Hiding data: masks, tokens and data loss prevention | isc-6 | mask¦token¦obfuscat¦anonym¦pseudonym¦DLP¦data loss¦test data¦leav(e¦ing) the (company¦network) | 2 | Let people work without seeing what they don't need.
## The methods
| Method | How | Back again? |
| **Masking** | XXX-XX-6789 | No, or only for some users |
| **Tokenization** | A random stand-in. The real value sits in a **vault** | Yes, through the vault |
| **Encryption** | Math and a key | Yes, with the key |
| **Pseudonyms** | A code for the name, list kept apart | Yes: **still personal data** |
| **Anonymous** | Nobody can be found | **No** |
| **Hash** | Fingerprint | No |
**Obfuscation** is the family name for making data unclear to outsiders.
~ Token: no **math** links it to the real value. Steal the token, get nothing.
$ Card 4111 2222 3333 4444 becomes 8f3k-1192. The shop keeps only that. // A thief at the shop gets a useless **token**
## While building software
* **Never** copy real customer data to a test system. Use made-up or masked data.
* Think of privacy at the **design** stage, not at the end.
* No passwords or keys inside the code.
$ 30 developers use a full copy of live payroll "to test better". // Finding: 30 people without a need see pay data. Fix: **mask** it
## Data loss prevention (DLP)
Finds, watches and blocks sensitive data that is going out.
| Where | Watches |
| **Network** | Email, uploads |
| **Endpoint** | USB sticks, printing, copy and paste |
| **Cloud, storage** | Files in the wrong place |
1. Label the data
2. Write rules
3. Watch first
4. Then block, and keep tuning
$ An email with 500 tax numbers is stopped at the gate. // **Preventive**. A report of files found in an open folder: **detective**
! DLP doesn't stop a photo of the screen. And with bad **labels**, it looks for the wrong things.
T breachcost | What a breach costs, and cyber insurance | isc-6 | breach¦insurance¦first-party¦third-party¦notif¦8-K¦four business¦coverage¦deductible | 2 | The bill, the clock and what a policy pays.
## The bill
| Money | Operations |
| Experts, lawyers, letters, credit watch | Systems stop, orders lost |
| Fines, claims, higher insurance | Staff pulled off other work |
| Lost customers, lower share price | Suppliers and partners cut you off |
## The clock
| Rule | Time |
| **SEC**, Form 8-K Item 1.05 | **4 business days** after deciding it's **material** |
| **GDPR** | 72 hours to the authority |
| **HIPAA** | At most 60 days to people |
| US states | Each its own law, often 30 to 60 days or "without delay" |
$ Break-in found Monday the 2nd. Decided material on Thursday the 5th. No holidays. // Fri 6, Mon 9, Tue 10, **Wed 11**: the 8-K is due // Day 1 is the first business day **after** the decision
* A company may not delay the decision without reason.
* As of late 2026 groups are asking the SEC to drop this rule. It was **still in force** when this was written.
## Cyber insurance
Insurance **shares** the money risk. It doesn't stop attacks or save your name.
| First-party: **your** loss | Third-party: **others'** claims |
| Investigation, data recovery | Customers sue |
| Lost income while down | Legal defense, settlements |
| Ransom, letters to people | Fines, where the law allows |
$ Loss of income $300,000. Customers' claims $450,000. Deductible $50,000, limit $1,000,000. // First-party 300,000, third-party 450,000. Paid: 750,000 - 50,000 = **$700,000**
## Watch the small print
* **Exclusions**: acts of war, known weak spots, own fraud
* **Conditions**: you said you use multi-factor. If that's false, no payment
* Tell the insurer **at once**, use its experts
! The SEC's 4 days start at the **materiality decision**, not at the discovery.
T privsafe | Safe handling from collection to deletion | isc-6 isc-7 | collect¦retain¦retention¦dispos¦delet¦transmit¦consent¦store¦minimi¦share | 2 | One control for each stage of private data, and how to test it.
## Stage by stage
| Stage | Control |
| **Collect** | Only what's needed. Tell why. Record consent |
| **Process** | Only the stated purpose. Access by role |
| **Store** | Encrypt, label, separate, back up |
| **Send** | TLS or secure transfer. Check the receiver |
| **Delete** | By schedule, with proof, copies and vendors too |
## Find the weak design
| Practice | Problem |
| "We collect birth dates in case we need them" | Not **minimal** |
| Files kept "for good" | No **storage limit** |
| Tax forms by plain email | No protection on the **way** |
| Shared folder open to all | No **need to know** |
| Old laptops given away | No safe **disposal** |
## Walk it through
$ Policy: requests to delete are done in 30 days. Take one request: received April 2, checked April 4, deleted in the main system April 20. The marketing vendor still has the record. // On time, but **not complete**. The process forgets the vendor
$ 40 requests tested: 35 in time, 3 late, 2 never done. // **5** of 40 = **12.5%**
## Design or operation?
| Finding | Kind |
| The process has no step for vendors | **Design** |
| The step exists, but 5 were late | **Operation** |
| Policy says encrypt, tool can't do it | **Design** |
## People
* Checks before hiring, signed **confidentiality** agreement, training
* Clear desk, locked screen, safe printing
* Vendors: contract, limits, check, deletion at the end
! If the **design** is bad, a perfect operating record doesn't help. Report design first.
T incident | Events, incidents and the response plan | isc-6 | incident¦\bevent¦contain¦lessons¦response plan¦eradicat¦recover¦first (step¦thing)¦unplug¦wipe an | 2 | What counts, who acts and in what order.
## Three words
| Word | Means | Example |
| **Event** | Something seen in a system | A login, a blocked email |
| **Incident** | An event that **harms or threatens** security | Malware runs |
| **Breach** | An incident in which data was **seen or taken** | Files copied |
Every incident is an event. Few events are incidents.
$ In one day: 2,000,000 log lines, 300 alerts, 4 need action, 1 lost customer data. // 2,000,000 events, **4** incidents, **1** breach
## The steps
| Step | Do |
| 1 **Prepare** | Plan, team, tools, drills |
| 2 **Detect and analyze** | Is it real? How bad? |
| 3 **Contain** | Stop the spread |
| 4 **Eradicate** | Remove the cause |
| 5 **Recover** | Restore, watch closely |
| 6 **Lessons learned** | What do we change? |
~ "**P**lease **D**on't **C**lick **E**very **R**andom **L**ink".
* First **isolate** the machine. Don't wipe it: you'd lose **evidence**. Mostly don't switch it off: memory is lost.
## What's in the plan?
| Part | Holds |
| **Roles** | Leader, IT, legal, press, HR, management |
| **Levels** | How bad, and who gets told when |
| **Methods** | Steps for each kind of attack |
| **Times** | First answer in 30 minutes, report in 24 hours |
| **Contacts** | Police, insurer, regulator, also **on paper** |
| **Evidence** | Chain of custody |
| **Review** | Test each year |
## Did they follow it?
$ Plan: high-level cases to the leader in 1 hour, report in 5 days, review meeting in 14 days. // Case 7: alert 9:10, leader told 9:55, report day 4, **no meeting held** // One exception: the **lessons** step
* Compare each case with the plan: times, people, papers, notices.
! Containment comes **before** removal. Clean one machine while the rest still spread it, and you'll be back tomorrow.
`);
