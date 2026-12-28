COURSE.video(String.raw`
#V isc-1
> The cloud isn't in the sky. It's somebody else's computer. So the big question is: who takes care of what?
@ list | Meet the machines
- [server] Server | Does the work, keeps the data
- [swap] Switch | Connects machines in one office
- [globe] Router | Connects one network to another
- [shield] Firewall | Decides what gets in
> First, the machines. A server does the work. A switch connects computers inside one office. A router connects your network to others. And a firewall is the guard at the door.
@ table | Think of pizza
- Type|Like|You take care of
> Now the cloud comes in three types. Think of pizza.
- IaaS|Renting a kitchen|System, apps, data
> Infrastructure as a service is like renting a kitchen. You get the oven. You cook everything else.
- PaaS|They bake, you choose toppings|Apps, data
> Platform as a service gives you the baked base. You bring your own app.
- SaaS|Pizza delivered|Data, who gets access
> Software as a service is pizza delivered. You just use it, like online accounting software.
@ trap | One thing is always yours
- Your data, and who can get to it
> No matter which type, your data, and who gets access to it, are always your job.
@ list | Who's in charge? COBIT
- [crown] The board | Evaluate, direct, monitor
- [people] Managers | Plan, build, run, check
> COBIT is a guide for managing technology. The board governs: it evaluates, directs and monitors. Managers plan it, build it, run it, and check it.
@ list | ERP and robots
- [link] ERP | One shared database for the whole company
- [robot] RPA | Follows fixed steps
- [star] Generative AI | Makes new content. Check it
> An ERP system lets all departments share one database. Robotic process automation follows fixed steps. Generative A I makes new content. All of them need someone to control changes and check the results.
@ quiz | Your turn
- You use online payroll software. A fired employee still has a login. Whose fault?
> Your turn. You use online payroll software. A fired employee can still log in. Whose job was it to stop that?
~
+ Yours
> Yours. In every type of cloud, the customer controls who has access.
@ recap | Remember this
- Switch inside, router between, firewall guards
- Rent a kitchen, choose toppings, get delivery
- Data and access are always yours
- The board governs, managers manage
> Whose computer? Whose job? Ask those two, and the cloud clears up.

#V isc-2
> It's Thursday morning, and the server is dead. How much work did you lose, and how long until you're back? Two letters make all the difference.
@ vs | Look back, look forward
- RPO|RTO
- How much data can we lose?|How long can we be down?
- Looks back to the last backup|Looks forward to being back
> Recovery point objective, RPO, looks back. How much data can we afford to lose? Recovery time objective, RTO, looks forward. How long can we be down?
@ list | Three kinds of backup
- [box] Full | Everything
- [up] Differential | Everything since the last full
- [doc] Incremental | Only since the last backup of any kind
> There are three kinds of backup. Full copies everything. Differential copies all changes since the last full one. Incremental copies only what changed since the last backup of any kind.
@ math | How many to restore?
- Full on Sunday, then one each night. It fails Thursday morning |
- Incremental: Sun + Mon + Tue + Wed | 4 sets
- Differential: Sun + Wed | 2 sets
> Full backup on Sunday, then a small one each night. It fails Thursday morning. With incremental, you need four sets: Sunday, Monday, Tuesday and Wednesday. With differential, only two: Sunday and Wednesday. Incremental is quick to make, but slow to restore.
@ steps | Backup places
- Cold site | An empty room. Takes days
- Warm site | Some equipment
- Hot site | Ready to go. Minutes to hours
> If the building is gone, you need another place. A cold site is an empty room. A warm site has some equipment. A hot site is ready to go, and costs the most.
@ flow | Changing a system safely
- Ask
- Approve
- Build
- Test
- Release
> Changes break things. So follow the path. Ask, approve, build, test, release. And the person who writes the code shouldn't be the one who puts it live.
@ list | Is the data right?
- [check] Before | Is this a valid entry?
- [scale] During | Do the totals still match?
- [doc] After | Did the right person get it?
> And check the data. When it goes in, is it valid? While it's processed, do the totals match? When it comes out, did the right person get it?
@ quiz | Your turn
- "We can't lose more than 15 minutes of orders." RTO or RPO?
> Your turn. The boss says, we can't lose more than 15 minutes of orders. Is that RTO or RPO?
~
+ RPO
> RPO. It's about lost data. So you need a copy at least every 15 minutes.
@ recap | Remember this
- RPO looks back, RTO looks forward
- Incremental: more sets to restore
- Hot is fast and costly
- Coders don't release their own code
> Back for data, forward for time. You're ready when it breaks.

#V isc-3
> A database is just a set of very strict spreadsheets that know each other. Learn three words, and you can read almost any query.
@ vs | Keys connect tables
- Primary key|Foreign key
- One of a kind, never empty|Points to another table's key
> Each table has a primary key, like a customer number. It's one of a kind, and never empty. A foreign key in another table points back to it. That's how an order knows its customer.
@ steps | Clean tables: three levels
- One value in each box
- Everything depends on the whole key
- Nothing depends on anything else
> Good tables are tidy, so a fact is stored only once. Level one, one value in each box. Level two, every column depends on the whole key. Level three, no column depends on another ordinary column.
@ table | Read a query like a sentence
- Word|Means
- SELECT|Show me these columns
- FROM|In this table
- WHERE|Only rows like this
- GROUP BY|Put them in piles
- HAVING|Only piles like this
> Read a query like a sentence. Select: show me these columns. From: in this table. Where: only rows like this. Group by: put them in piles. Having: keep only piles like this.
@ trap | WHERE or HAVING?
- WHERE picks rows. HAVING picks piles
> The exam loves this one. Where picks single rows, before the piles are made. Having picks whole piles, after.
@ vs | Two kinds of join
- INNER JOIN|LEFT JOIN
- Only the matches|Everything on the left, match or not
> An inner join keeps only the matches. A left join keeps everything in the first table, and leaves a blank where there's no match.
- |Blanks show what's missing
> Auditors love those blanks. Join payments to the approved vendor list. A blank means you paid someone who isn't approved.
@ list | Where data lives
- [box] Data lake | Raw, any kind
- [building] Warehouse | Clean and organized
- [tag] Data mart | One department's piece
> A data lake holds raw data of any kind. A warehouse is clean and organized. A data mart is one department's piece of it.
@ quiz | Your turn
- You want vendors whose total is over $50,000. WHERE or HAVING?
> Your turn. You want vendors whose total payments are more than 50,000. Where, or having?
~
+ HAVING
> Having. The total belongs to the pile, not to one row.
@ recap | Remember this
- Primary is unique, foreign points
- Where: rows. Having: piles
- Left join finds what's missing
- Lake is raw, warehouse is clean
> Read it like a sentence. That's all SQL really is.

#V isc-4
> There are so many security rules. Don't memorize them all. For each one, ask: what does it protect, and who must follow it?
@ list | NIST: six verbs
- Govern | Set the rules
- Identify | Know what you have
- Protect | Lock it
- Detect | Notice trouble
- Respond | Act
- Recover | Get back
> Start with the NIST Cybersecurity Framework. Six verbs. Govern. Identify. Protect. Detect. Respond. Recover. It's how you'd protect your own home. Govern is the newest, added in version 2.
@ table | Who protects what?
- Rule|Protects
- HIPAA|Health information
> HIPAA protects health information. It covers doctors, insurers, and the companies that work for them.
- GDPR|People in the EU
> GDPR protects the personal data of people in the European Union, even if your company is somewhere else.
- PCI DSS|Payment cards
> PCI protects payment card data.
@ trap | PCI is not a law
- It's a contract with the card brands
> Watch out. PCI is not a law. It comes from your contract with the card companies.
@ list | How fast must you tell people?
- [clock] GDPR | 72 hours, to the authority
- [calendar] Health breach | 60 days at most, to the people affected
- [people] 500 or more people | The government and the media too
> When data leaks, clocks start. Under GDPR, tell the authority within 72 hours. For health data, tell the people without delay, and in 60 days at most. If it's 500 people or more, tell the government then too, and the media if 500 are in one state.
@ list | CIS Controls: where to begin
- [check] 18 controls | Start with group 1, basic hygiene for everyone
> Not sure where to begin? The CIS Controls are a to-do list of 18 items. Group one is the basics that everyone should do.
@ quiz | Your turn
- A shop stores the 3-digit code from the back of cards, encrypted. OK?
> Your turn. A shop stores the three digit code from the back of the card. It's encrypted. Is that OK under PCI?
~
+ No, never
> No. After the payment is approved, you can't keep that code, even encrypted.
@ recap | Remember this
- Govern, identify, protect, detect, respond, recover
- Health, EU people, cards
- 72 hours, 60 days
- PCI is a contract
> What does it protect? Who must follow it? How fast must you tell? That's every rule in this lesson.

#V isc-5
> Most hackers don't break in. They log in. Someone gave them the password. Let's close that door.
@ list | How they get in
- [phone] Phishing | A fake message to trick you
- [bug] Worm | Spreads by itself
- [lock] Ransomware | Locks your files for money
- [server] SQL injection | Types code into a form
> Phishing tricks you with a fake message. A virus needs a file to ride on, but a worm spreads by itself. Ransomware locks your files and asks for money. SQL injection types commands into a web form.
@ list | Prove it's you
- [key] Something you know | Password
- [phone] Something you have | Phone
- [eye] Something you are | Fingerprint
> To log in safely, use two different kinds of proof. Something you know. Something you have. Something you are.
@ trap | A password plus a PIN is one factor
- Both are things you know
> A password and a PIN are the same kind. You know both. That isn't multifactor.
@ list | Then give them just enough
- [scale] Least privilege | Only what the job needs
- [x] Left the company? | Remove access the same day
> Once they're in, give only what the job needs. That's least privilege. And when someone leaves, take it away at once.
@ vs | Two kinds of locks
- Symmetric|Asymmetric
- One shared key|A public key and a private key
- Fast, for lots of data|Slower, for sharing keys and signing
> Encryption turns data into nonsense. Symmetric uses one shared key. It's fast. Asymmetric uses a pair: a public key anyone can have, and a private key only you have.
@ flow | Sending a secret to Ann
- Lock it with Ann's public key
- Send
- Ann opens it with her private key
> To send Ann a secret, lock it with Ann's public key. Only her private key opens it. To sign something, it's the other way: you use your own private key.
@ quiz | Your turn
- Which one stops an attack: a detection system or a prevention system?
> Your turn. One system only raises an alarm. One actually blocks the attack. Which one is an intrusion detection system?
~
+ The alarm
> Detection is the alarm. Prevention blocks.
@ recap | Remember this
- Two different kinds of proof
- Just enough access, removed on the last day
- Secret: receiver's public key. Sign: your private key
- Detect alarms, prevent blocks
> Close the door, check who's knocking, lock what's inside. Stay safe.

#V isc-6
> It's 2 a.m. and something strange is on your network. What do you do first? If you say, unplug it and wipe it, you may destroy the evidence.
@ steps | Four stages
- Prepare | Plan, team, practice
- Detect and analyze | Is it real? How bad?
- Contain, remove, recover | In that order
- Learn | What do we fix?
> There are four stages. Prepare before anything happens. Detect it and work out how bad it is. Then contain it, remove it, and recover, in that order. And afterward, learn from it.
@ trap | Contain first
- Stop it spreading, then clean up
> Think of a kitchen fire. First stop it from spreading. Then clean up. And keep the evidence safe.
@ steps | Three words that aren't the same
- Event | Anything that happens
- Incident | Threatens security
- Breach | Someone really got the data
> Three words get mixed up. An event is anything that happens. An incident is a threat to security. A breach means someone really got the data.
@ vs | Private or confidential?
- Privacy|Confidentiality
- About people|About any secret
- Your name, your health|A recipe, a contract
> Privacy is about people, and their rights over their own data. Confidentiality is about any information you promised to protect, like a secret recipe.
@ list | Hide the real data
- [tag] Mask | Show only the last 4 digits
- [swap] Token | A stand-in with no meaning
- [person] Pseudonym | Can be linked back, so still personal data
> You can hide real data. Masking shows only part of it. A token replaces it with a stand-in. A pseudonym can be linked back to the person, so under GDPR it's still personal data.
@ list | Public companies must tell investors
- [clock] Four business days | After deciding it's material
> A public company must report a serious incident on form 8-K within four business days. The clock starts when the company decides it's material, not when it finds it.
@ quiz | Your turn
- Found Monday. Judged material on Friday. When does the clock start?
> Your turn. The attack is found on Monday. On Friday, the company decides it's material. When does the four day clock start?
~
+ Friday
> Friday. But it can't drag its feet about deciding.
@ recap | Remember this
- Prepare, detect, contain, learn
- Contain before you clean
- Privacy: people. Confidentiality: secrets
- Four business days from the decision
> Stay calm, contain it, keep the evidence, and tell the right people.

#V isc-7
> Your company uses a payroll service. How do you know it's careful with your numbers? You ask for a SOC report. But which one?
@ table | Which report?
- Report|About|For
- SOC 1|Your financial numbers|You and your auditor
> SOC 1 is about controls that touch your financial numbers. It's for you and your auditor.
- SOC 2|Security and more|People who understand the system
> SOC 2 is about security, and maybe uptime and privacy. It's for people who know the system.
- SOC 3|Same, but short|Everyone
> SOC 3 covers the same, in a short version for everyone. You can put it on a website.
@ vs | Type 1 or type 2?
- Type 1|Type 2
- A photo|A movie
- Good design, on one day|Good design, and it worked for months
> Then there are two types. Type 1 is a photo: the design was good on one day. Type 2 is a movie: the controls worked over a period of time.
@ trap | Only a movie is proof
- To rely on the controls, your auditor needs a type 2
> If your auditor wants to rely on those controls, it must be a type 2.
@ list | The five SOC 2 topics
- [lock] Security | Always there
- [clock] Availability
- [check] Processing integrity
- [doc] Confidentiality
- [person] Privacy
> SOC 2 has five topics. Security is always included. The others are added when they matter: availability, processing integrity, confidentiality and privacy.
@ list | You have homework too
- [key] Your own controls (CUECs) | Such as removing people who leave
> The report may say, this only works if you do your part. Those are complementary user entity controls. Like telling the service when someone leaves.
@ vs | What if they use another company?
- Carve-out|Inclusive
- The helper is left out|The helper is included
> What if the payroll service uses someone else's data center? Carve-out leaves that company out of the report. Inclusive brings it in.
@ quiz | Your turn
- Your auditor wants proof that payroll controls worked all year. Which report?
> Your turn. Your auditor wants proof that the payroll service's controls worked all year. Which report, and which type?
~
+ SOC 1, type 2
> SOC 1, because it's about financial numbers. Type 2, because it has to cover a period.
@ recap | Remember this
- SOC 1: numbers. SOC 2: security. SOC 3: everyone
- Type 1: photo. Type 2: movie
- Security is always in SOC 2
- Do your own part too
> Numbers or security? Photo or movie? Two questions, and you have your report. That's ISC. Well done.
`);
