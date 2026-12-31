/* The rules from the study outline that the first parts didn't reach. Plays after "Going deeper" and before "Exam focus". */
COURSE.videoMore(String.raw`
#V isc-1
@ part | More you need to know
- One machine that acts like ten
- How systems talk to each other
- What to automate, and what not to
- Checking data at every step
> You know the machines and the cloud. Now let's fill in what sits between them: virtual machines, links between systems, robots, and the checks that catch a bad number.
@ list | One machine that acts like many
- [server] Virtual machine | A computer made of software
- [box] The hypervisor | Runs many of them on one real machine
- [doc] A container | Lighter: they share one operating system
> One real machine can act like many. Each one is called a virtual machine, and the program that runs them is the hypervisor. It saves money, and you can add a new one in minutes. The danger? If someone breaks into the hypervisor, every machine on it is at risk. A container is a lighter version. Containers share one operating system.
@ table | Seven layers of a network
- Layer|Think of
- 7, 6, 5|Programs, formats, logins
- 4 Transport|Did all the pieces arrive?
- 3 Network|Router: finds the path
- 2 Data link|Switch: the next stop
- 1 Physical|The cable
> Networks are described in seven layers. Start at the bottom. One is the cable. Two is the switch, which finds the next stop. Three is the router, which finds the path. Four checks that all the pieces arrived. Five, six and seven are about logins, formats, and the program you see. For the exam, remember: switch is two, router is three.
@ table | How do two systems talk?
- Link|What it does
- EDI|Sends orders and bills between companies, in a set format
- API|One program asks another for data
- Interface|Moves data from one system to the next
> Systems talk in a few ways. E D I sends orders and bills between two companies, in a set format. An A P I lets one program ask another for data. An interface moves data from one system to the next. For all of them, ask the same thing. Did everything arrive, once, and unchanged?
@ math | Did it all arrive?
- The sales system sent | 212,400
- The ledger got | (211,500)
= Missing | 900
> The sales system sent 640 invoices, for $212,400. The ledger shows 639, for $211,500. One invoice of $900 is missing. The count and the total found it. If the count matched, but the money didn't, an amount was changed.
@ table | Good job for a robot?
- The job|Robot?
- Copy bills into the ledger, all day|Yes
- Decide if a complaint is fair|No
- A screen that changes every week|No
> A software robot is great at some jobs. Many times a day, clear rules, screens that don't change. It's bad at judgment. And treat it like a worker. Give it its own login, only the rights it needs, and a person who's responsible for it. One more rule. Fix a bad process before you automate it. Or you'll just make mistakes faster.
@ list | What blockchain can and can't do
- [link] Many computers hold the same record
- [lock] A change shows at once
- [x] It can't know if the first entry was true
> Blockchain is a record that many computers share. If someone changes an old entry, everyone can see it. That's a strong record. But it doesn't know if the first entry was true. If you type in a sale that never happened, it will keep that lie forever.
@ steps | Does the real work match the paper?
- Get the flowchart
- Follow one item from start to end
- Write down each gap
- Ask why, and what could go wrong
> How do you check a process? Get the flowchart. Then follow one real item, from start to end. The paper says, match every bill to an order. But you see that bills under $500 are just paid. That's a gap. The risk is, paying for things that never came.
@ list | The cloud, with COSO in mind
- [person] Who owns this decision?
- [warn] What if they go out of business?
- [eye] Who reads their SOC report?
- [bug] What did a team buy without telling anyone?
> Before moving to the cloud, ask what COSO would ask. Who owns this decision? What if the provider goes down, or goes out of business? Who reads their SOC report, and does something about it? And look for shadow I T. That's when a team buys its own cloud tool, and never tells anyone.
@ trap | The door behind the door
- The payment screen needs two approvals
- But four people can change the database directly
> Here's a story the exam likes. The payment screen needs two approvals. Great control. But four people in I T can open the database, and change a payment directly. They never see that screen. A control is only as good as the layer under it. Limit that access, and log it.
@ quiz | One from this part
- The count matches. The dollar total doesn't. What happened?
> Your turn. 40 invoices were sent, and 40 arrived. But the dollar total is different. What happened?
~
+ An amount was changed or mistyped
> An amount was changed, or typed wrong. Nothing is missing, or the count would be off.
#V isc-2
@ part | More you need to know
- What matters most, and how long can it wait?
- Promises about uptime
- Tests before you go live
- Moving to the new system
> We've planned for a disaster, and changed a program. Now the details: which system comes back first, how much downtime a promise allows, and how you switch to something new.
@ table | Three plans, three jobs
- Plan|Keeps what going?
- Disaster recovery|The computers
- Business continuity|The key work
- Resiliency|The whole company, before, during and after
> Three plans get mixed up. Disaster recovery brings back the computers. Business continuity keeps the key work going, maybe on paper. Resiliency is the big one. It's the whole company being ready for any shock.
@ steps | Business impact analysis
- List what the business does
- Rank it: what hurts most if it stops?
- See what each part needs
- Set the time limits, and the order to bring it back
> Before any plan, do a business impact analysis. List what the business does. Rank it: what hurts most if it stops? See which people, systems and suppliers each part needs. Then set the time limits, and the order. And there's one more limit. The longest time the company could survive being down. Your recovery goal must be shorter than that.
@ math | Did they keep the promise?
- Hours of service promised | 400
- Hours down | (6)
= Hours up | 394
> The service was promised for 400 hours this month. It was down for 6. So it was up 394. Divide by 400. That's 98.5%. If the promise was 99%, only 4 hours were allowed. They missed it. And count only the hours that were promised. Planned work at night, outside those hours, doesn't count.
@ table | How big is Wednesday's backup?
- |Size
- Full on Sunday|300 GB
- Changes each day|10 GB
- Incremental on Wednesday|10 GB
- Differential on Wednesday|30 GB
> A full backup on Sunday is 300 gigabytes. About 10 change every day. How big is Wednesday's? Incremental holds only one day: 10. Differential holds everything since Sunday: 30. And keep one copy offline. Mirroring won't save you from ransomware. It copies the damage too.
@ table | Four tests, in order
- Test|Asks
- Unit|Does this one piece work?
- Integration|Do the pieces work together?
- System|Does the whole thing work?
- Acceptance|Is it what the users need?
> A new program goes through four tests. Unit: does this one piece work? Integration: do the pieces work together? System: does the whole thing do its job? Acceptance: is it what the users need? The users do that last one. A programmer can't say yes for them.
@ trap | It broke something old
- You add a discount box
- Now printing doesn't work
- Regression testing would have found it
> You add a small discount box. Now printing doesn't work. Nobody tested the old parts again. That's called regression testing: do the old functions still work? And don't test with real customer data. Mask it first.
@ table | Four ways to switch
- Way|How|Risk
- Direct|Old off, new on|Highest
- Parallel|Run both, and compare|Lowest
- Pilot|One office first|Low
- Phased|One part of the system first|Medium
> There are four ways to switch. Direct: old off, new on, all in one day. Cheap, and scary. Parallel: run both, and compare. Safest, but double the work. Pilot: one office goes first. Phased: one part of the system goes first. So pilot is who goes first. Phased is what goes first.
@ math | Before you turn off the old one
- Customers owe, in the old system | 1,840,000
- Customers owe, in the new system | (1,804,000)
= Doesn't match | 36,000
> Before you turn off the old system, compare. Both show the same number of customers. But the old one says they owe $1,840,000, and the new one says 1,804,000. Looks like two digits got swapped. Don't sign off yet.
@ table | Which patch goes first?
- The hole|Fix it
- Attackers use it now, open to the internet|Today
- Serious, but not used yet|In days
- Small, and only inside|On the next normal date
> Which patch goes first? Not just the one with the scariest score. Ask, is it being used right now? Is the machine open to the internet? How important is it? If there's no patch yet, block that door another way. And even an emergency patch gets a quick test, and a record.
@ list | When releases are automatic
- [people] A second person must approve the code
- [check] Tests must pass, or it stops
- [key] Who can change the pipeline itself? | Test this first
> Many companies release code by machine, many times a day. The controls are still there. They just moved. A second person must approve before the code can join. If a test fails, the release stops. So the most powerful person is whoever can change the pipeline itself. That's what an auditor checks first.
@ quiz | One from this part
- The new payroll starts in the Denver office only. Which way of switching is that?
> Your turn. The new payroll system starts in the Denver office only. The others wait. Which way of switching is that?
~
+ Pilot
> Pilot. One group goes first.
#V isc-3
@ part | More you need to know
- Is the data whole?
- Small mistakes in a query
- Warehouses, up close
- The life and death of data
> You can read a query. Now let's catch the quiet mistakes inside one, look at how a warehouse is built, and follow data from the day it's collected to the day it's destroyed.
@ steps | Before you use any data
- Compare the number of rows
- Compare the total
- Look at the first and last date
- Look for doubles
- Read the filter
> Somebody hands you a file. Before you use it, compare the number of rows with the source. Compare the total. Look at the first and last date. Look for doubles. And read the filter they used. A report from the client's own system isn't proof, until you've tested it.
@ vs | Clean first, or store first?
- ETL|Clean it, then store it|Fits a warehouse
- ELT|Store it raw, clean it later|Fits a data lake
> There are two ways to load data. E T L: extract it, transform it, load it. You clean first, then store. That fits a warehouse. E L T swaps the last two. You store it raw, and clean it later. That fits a data lake.
@ table | Three rules that keep tables honest
- Rule|Broken when
- Entity|Two vendors have the same key
- Referential|A bill points to a vendor who doesn't exist
- Domain|A date box says "blue"
> Three rules keep tables honest. Entity integrity: a main key is never blank, and never used twice. Referential integrity: if a bill points to vendor 999, vendor 999 must exist. Domain integrity: a date box holds a date. A bill that points to nobody is called an orphan. In payables, it could be a fake vendor.
@ table | Blanks do strange things
- Scores: 10, 20, and a blank|Answer
- Count the rows|3
- Count the scores|2
- Average|15
> Blanks do strange things. Three rows: a 10, a 20, and a blank. Count the rows, and you get three. Count the scores, and you get two. The average is 30 divided by two. 15, not 10. A blank isn't a zero. And to look for blanks, a query says "is null." Never "equals null."
@ trap | The first and the last day
- After January 1, and before December 31
- Two days are missing
- Use "on or after," and "on or before"
> You want all of the year's sales. The query says, after January 1, and before December 31. You just lost two days. New Year's Day, and the last day of the year, when people love to add fake sales. Use greater than or equal to, and less than or equal to.
@ trap | "And" goes before "or"
- New York, or New Jersey and over 1,000
- You get all of New York, even the small ones
- Put brackets around the two states
> Another quiet one. You want big sales in New York or New Jersey. The query says, New York, or New Jersey and over 1,000. The computer does the "and" first. So you get every New York sale, even the tiny ones. Put brackets around the two states.
@ math | When a join makes too many rows
- Rows after the join | 1,015
- Payments we started with | (1,000)
= Extra rows | 15
> You join 1,000 payments to the vendor list. You get 1,015 rows. How? Some vendors are on the list twice. So their payments show up twice, and the total is too high. Count the rows before and after every join.
@ table | Joins that find trouble
- Join|Looking for
- Shipments to bills, bill is blank|Goods never billed
- Workers to vendors, by bank account|A fake vendor
- Payroll to the staff list|Pay for people who left
> Joins are great at finding trouble. Join shipments to bills, and keep the blanks. Those goods were never billed. Join workers to vendors by bank account. A match could be a fake vendor. Join payroll to the staff list. You might be paying people who left.
@ table | Two ways to build a warehouse
- |Star|Snowflake
- Middle table|Numbers and keys|The same
- Around it|One level of tables|Split into more tables
- Speed|Fast|Slower
- Repeated data|More|Less
> In a warehouse, the middle table holds facts, like the amount and the units. Around it are tables that describe them: date, store, product. If each one is a single table, it's a star. If product also points to a separate table for category, it branches out, like a snowflake. A star is faster. A snowflake repeats less.
@ list | Reading a process picture
- [doc] Rectangle | A step
- [scale] Diamond | A decision
- [server] Cylinder | Stored data
- [people] A lane | One person or team
> You may also read a picture of a process. A rectangle is a step. A diamond is a decision. A cylinder is stored data. Each lane is one person or team. Now look for trouble. If one lane adds a vendor, and also approves the payment, that's one person with too much power.
@ steps | The life of data
- Decide what you need, and why
- Collect it
- Clean it
- Use it, and share it
- Store it
- Destroy it
> Data has a life. You decide what you need. You collect it, clean it, use it, and store it. Then you destroy it, on schedule. Keep it too short, and you may break a law. Keep it too long, and a thief finds more. But if there's a lawsuit, stop. That's a legal hold. Nothing linked to it may be deleted.
@ table | How do you really destroy it?
- Method|Good for
- Write over it|A disk you'll use again
- A strong magnet|Magnetic disks and tapes only
- Shred it|Paper, and old disks
- Destroy the key|Encrypted data, in the cloud
> Pressing delete doesn't destroy anything. It just hides the file. To really destroy data, write over it. Or use a strong magnet, but that doesn't work on flash memory. Or shred it. In the cloud, you can't shred a disk, so encrypt the data and destroy the key. And don't forget the copies.
@ quiz | One from this part
- 100 customers. 12 have no phone. A query counts the phone column. What does it say?
> Your turn. There are 100 customers, and 12 of them have no phone number. A query counts the phone column. What does it say?
~
+ 88
> 88. Counting a column skips the blanks. Counting rows would say 100.
#V isc-4
@ part | More you need to know
- Sharing health data
- Europe's reasons and fines
- Making the card job smaller
- Tiers, profiles, catalogs and COBIT
> You know who each rule protects. Now the parts inside them, because that's where the exam asks its short questions.
@ list | Sharing health data without a signature
- [heart] Treatment | Your doctor calls another doctor
- [cash] Payment | A bill to the insurer
- [building] Running the clinic | Checking quality
> Under HIPAA, a clinic can share health data without asking you, for three things. Treatment. Payment. And running the clinic, called operations. It can also give it to you, or share it when the law requires. For marketing, or for selling it, you must say yes in writing.
@ trap | Only what's needed
- A $90 bill goes to a collector
- With the whole medical history
- That's too much
> And even then, share only what's needed. A clinic wants to collect a bill of $90. It sends the collector your whole medical history. Payment is allowed. The history isn't. One exception: for treatment, that limit doesn't apply. Your doctor should see everything.
@ table | Three kinds of protection
- Kind|Example
- Administrative|Risk analysis, training
- Physical|Locks, safe disposal
- Technical|Logins, encryption, logs
> The Security Rule has three kinds of protection. Administrative, like a risk analysis, and training. Physical, like locks. Technical, like logins and encryption. This rule covers only electronic data. The Privacy Rule covers everything, even paper, and what's said out loud.
@ list | HIPAA is changing
- [calendar] New Privacy Rule, final in November 2026 | Must be followed from July 2027
- [doc] Patients get their records in 15 days | It was 30
- [warn] The stricter Security Rule | Still only proposed
> HIPAA is changing. A new Privacy Rule was made final in November 2026, and clinics must follow it from July 2027. The best-known change: when patients ask for their records, they get them within 15 days, not 30. A stricter Security Rule was also proposed. At the end of 2026, it still wasn't final. So learn today's Security Rule, and check the AICPA's site for what's on your test date.
@ list | Europe: six good reasons to use data
- [check] They said yes
- [doc] A contract needs it
- [scale] The law requires it
- [heart] To save a life
- [building] A public job
- [tag] A fair business reason
> In Europe, you need a legal reason to use someone's data. There are six. They said yes. A contract needs it. The law requires it. To save a life. A public job. Or a fair business reason that doesn't hurt the person. So a yes is only one of the six. And a box that's already ticked is not a yes.
@ math | The biggest European fine
- World sales, 1 billion euros x 4% | 40,000,000
- The other limit | 20,000,000
- The top fine is the bigger one | 40,000,000
> How big can the fine be? 20 million euros, or 4% of world sales. Whichever is more. A company sells 1 billion euros a year. 4% is 40 million. So that's the top.
@ list | Make the card job smaller
- [lock] Put card systems on their own network
- [tag] Keep a token, not the card number
- [link] Let a provider take the payment | You still check on them
> For card data, the smart move is to make the job smaller. All 40 of your servers are on one network? Then the card rules cover all 40. Put the card systems in their own zone, with five servers, and the rules cover those five, and whatever connects to them. Or keep a token, so you never hold the real number. Or let a provider take the payment. But you still have to check on the provider.
@ vs | Two words in the NIST framework
- Tier|How good is your risk work?|1 partial, up to 4 adaptive
- Profile|Where are you, and where do you want to be?|The gap is your plan
> Two words in the NIST framework get mixed up. A tier rates how good your risk work is. One is partial. Four is adaptive. Not everyone needs a four. A profile describes your results: where you are today, and where you want to be. The space between them is your plan.
@ table | Two things from NIST
- |Framework|800-53
- What it is|Goals to reach|A catalog of controls
- Who must use it|Nobody. It's a choice|US federal agencies
- Length|Short|Over 1,000 controls
> NIST also has a big catalog, called 800-53. The framework tells you what to reach. The catalog tells you how, with over a thousand controls. Federal agencies must use it. But nobody uses every control. First, sort the system by harm: low, moderate or high. Then pick the matching set, and tailor it.
@ table | Where to start with the CIS Controls
- Group|For
- 1|A small firm: the basics
- 2|Several departments, more risk
- 3|Sensitive data, skilled attackers
> The CIS Controls come in three groups. Group one is the basics, for a small firm. Group two adds more, for a company with several departments. Group three is everything, for sensitive data and skilled attackers. Each group includes the one before it.
@ table | COBIT: who does what?
- Who|Does
- The board governs|Evaluate, direct, monitor
- Managers|Align, plan, organize
- Managers|Build, acquire, implement
- Managers|Deliver, service, support
- Managers|Monitor, evaluate, assess
> COBIT has five domains. The first belongs to the board: evaluate, direct, monitor. The other four belong to managers. Plan it. Build it. Run it. Check it. So when a question says the board sets how much I T risk is okay, that's governance. When someone picks a backup tool, that's management.
@ table | Which COBIT is on your exam?
- Your test date|Tested
- Through June 30, 2027|COBIT 2019
- July 1 to December 31, 2027|Only what both share
- From January 1, 2028|COBIT 7
> COBIT has a new version. Which one is on your test? Through June 30, 2027, it's COBIT 2019. In the second half of 2027, only the parts that both versions share. From January 1, 2028, it's COBIT 7. So look at your test date before you memorize the lists.
@ quiz | One from this part
- A paper file with patient names is left on a bus. Which HIPAA rule covers paper?
> Your turn. A paper file with patients' names is left on a bus. Privacy Rule, or Security Rule?
~
+ The Privacy Rule
> The Privacy Rule. The Security Rule only covers electronic data.
#V isc-5
@ part | More you need to know
- Who attacks, and why
- Attacks hidden in the code
- How many keys do we need?
- Writing up what you found
> We've followed an attack, and tested a company. Now a few more names to know, and how to write a finding that someone will really fix.
@ table | Who's behind it?
- Who|Wants
- A nation-state|Secrets. Quiet and patient
- Organized crime|Money
- A hacktivist|Attention for a cause
- An insider, on purpose|Revenge, or gain
- An insider, by mistake|Nothing
> Who attacks? A nation-state wants secrets, and can hide inside your network for a year. Organized crime wants money. A hacktivist wants attention for a cause. An insider may want revenge. Or it's just a tired worker who sent a file to the wrong person. That one can do as much harm as the others.
@ table | Attacks hidden in the code
- Attack|In plain words
- Cross-site scripting|A bad script runs in other visitors' browsers
- Buffer overflow|Too much data spills into memory
- Race condition|Two actions slip in at the same moment
- Replay|A recorded message is sent again
> Some attacks hide in the code. Cross-site scripting plants a script on a page, and it runs in other visitors' browsers. A buffer overflow puts in too much data, and it spills. A race condition: an account has $500, two withdrawals of $500 come at the same moment, and both see enough money. And replay: they record a good message, and send it again.
@ trap | Where do you check the input?
- Checking it in the browser isn't a control
- An attacker skips the browser
- Check it on the server
> The fix for many of these is to check what people type. But where? If you only check it in the browser, an attacker just goes around it. Check it on the server.
@ list | Smart devices are weak doors
- [key] Change the factory password
- [swap] Buy ones that get updates
- [lock] Give them their own network
> A smart thermometer in a fish tank sits on the same network as your customer list. It has a factory password, and it never gets updates. That's a bridge for an attacker. Change the password. Buy devices that get updates. And give them their own network.
@ table | Which hole first?
- |Machine A|Machine B
- Score|9.8|7.5
- Where|A test machine, no network|The public payment site
- Attackers use it now?|No|Yes
- Fix|Later|First
> A scan finds two holes. Machine A scores 9.8 out of 10. But it's a test machine with no network. Machine B scores 7.5. But it's your public payment site, and attackers are using that hole today. Fix B first. The score is not everything. And scan again after you fix it.
@ math | How many keys for 10 people?
- One shared key for each pair | 45
- A public and a private key each | 20
> Ten people want to write to each other in secret. With shared keys, each pair needs its own. Ten times nine, divided by two. 45 keys. With public and private keys, each person needs two. 20. That's one reason why we use pairs of keys to share a secret, and one fast key to do the work.
@ table | What does each one prove?
- |Secret?|Unchanged?|Who sent it?
- Encryption|Yes|No|No
- Hash|No|Yes|No
- Digital signature|No|Yes|Yes
> What does each tool prove? Encryption keeps it secret. A hash shows that nothing changed. A digital signature shows that nothing changed, and who sent it. But a signed message isn't secret. Anyone can read it. If you need both, sign it and encrypt it.
@ vs | When a fingerprint reader is wrong
- It keeps out the right person|False rejection|Annoying
- It lets in the wrong person|False acceptance|Dangerous
> Fingerprint readers make two mistakes. Keeping out the right person is annoying. Letting in the wrong person is dangerous. Make it stricter, and you get more of the first. Make it looser, and you get more of the second.
@ steps | Write a finding people will fix
- What should be: rights end in 1 day
- What is: 2 of 25 took over a week
- Why: HR sends its list once a week
- So what: they could still see client files
- Fix: send it by itself, the day they leave
> How do you write a finding? Five parts. What should be. What is. Why it happened. So what. And how to fix it. Here, H R sends the list only once a week. So telling people to be careful won't help. Fix the cause. Send the list automatically, on the day someone leaves.
@ quiz | One from this part
- An alarm went off 14 times on Saturday. Nobody looked until Monday. What failed?
> Your turn. The detection system sent 14 alarms on Saturday. Nobody looked until Monday. What failed: the tool, or the response?
~
+ The response
> The response. The tool did its job. An alarm that nobody hears isn't a control.
#V isc-6
@ part | More you need to know
- Safe, but still wrong
- Stopping data at the door
- What a breach costs
- Did they follow the plan?
> We've handled the bad weekend. Now the quieter side: using data the right way, stopping it from leaking, who pays when it does, and checking the plan afterward.
@ table | Which promise was broken?
- What happened|Broken
- A secret formula leaks|Confidentiality
- Patients' emails used for ads|Privacy
- Customers' home addresses leak|Both
> Which promise was broken? A secret formula leaks. That's confidentiality. No person is involved. A clinic uses patients' emails for ads they never agreed to. Nothing leaked, but it's still a privacy problem. A list of customers' home addresses leaks. That's both. So data can be perfectly safe, and still be used wrongly.
@ list | Is it personal data?
- [person] Direct | A name, a tax number
- [search] Put together | Birth date, zip code and job
- [heart] Sensitive | Health, religion, fingerprints
> What counts as personal data? A name, or a tax number, of course. But also small facts that point to one person when you put them together, like a birth date, a zip code and a job. And some kinds need extra care, like health, religion and fingerprints.
@ table | Can you get the real data back?
- Method|Back again?
- Encryption|Yes, with the key
- Token|Yes, through the vault
- Pseudonym|Yes, with the list
- Hash|No
- Anonymous|No
> There are many ways to hide data. Ask one question: can you get it back? Encryption, yes, with the key. A token, yes, through the vault. There's no math to break, so a stolen token is worth nothing. A pseudonym, yes, with the list, so it's still personal data. A hash, no. Truly anonymous, no.
@ steps | Stopping data at the door
- Label the data
- Write the rules
- Watch first
- Then block
> Data loss prevention is a tool that watches the exits. Email, uploads, USB sticks. An email with 500 tax numbers? Stopped. To set it up, label the data first. Then write rules. Watch for a while. Then start blocking. With bad labels, it looks for the wrong things. And it can't stop someone who takes a photo of the screen.
@ table | Spot the weak design
- What they do|Problem
- "We collect birth dates, just in case"|More than they need
- "We keep files for good"|No end date
- Tax forms by normal email|Not protected on the way
- Old laptops given away|Not wiped
> Spot the problem. We collect birth dates, just in case. That's more than you need. We keep files forever. There's no end date. We send tax forms by normal email. They aren't protected on the way. We give old laptops to a school. Nice, but did anyone wipe them?
@ steps | Follow one request to delete
- April 2: a customer asks
- April 20: deleted in the main system
- The policy says 30 days: on time
- But the marketing company still has it
> Test it with one real request. On April 2, a customer asks you to delete their data. On April 20, it's gone from the main system. The policy says 30 days, so that's on time. But the marketing company still has a copy. The process never mentions it. So the design is weak, even though everyone did their job.
@ vs | What kind of problem is it?
- There's no step for it|The design is weak|Fix the process
- There's a step, and people skipped it|It didn't operate|Fix the doing
> Two kinds of problems. If the process has no step for it, the design is weak. If there's a step, and people skipped it, it didn't operate. Look at the design first. Following a bad process perfectly doesn't help.
@ table | One day in the logs
- What|How many
- Events|2,000,000
- Alerts|300
- Incidents|4
- Breaches|1
> Here's one day at a company. Two million things happen. Those are events. 300 of them set off an alert. Four are real threats. Those are incidents. In one, customer data was taken. That's a breach. Every breach is an incident. Hardly any events are.
@ list | What's in the plan?
- [people] Who leads, and who talks to the press
- [chart] How bad is bad?
- [clock] How fast must we act?
- [phone] Phone numbers, on paper too
- [lock] Who touched the evidence
> A good plan says who leads, and who talks to the press. It says how bad is bad, and who gets told. It says how fast to act. It has phone numbers, on paper too, because the computers may be down. And it keeps a list of everyone who touched the evidence. That's the chain of custody.
@ math | What the insurance pays
- Our own lost income | 200,000
- Customers' claims | 350,000
- We pay the first part | (50,000)
= The insurer pays | 500,000
> Cyber insurance has two sides. First party covers our own loss, like income while we were down. Third party covers what others claim from us. Here that's 200 and 350. We pay the first 50 ourselves. The insurer pays $500,000. But read the small print. If you said you use two-step login, and you don't, it may pay nothing.
@ steps | Did they follow the plan?
- Tell the leader in 1 hour: done in 45 minutes
- Report in 5 days: done on day 4
- Meet afterward, within 14 days: never happened
> A simulation may ask, did they follow the plan? Go line by line. Tell the leader within an hour. They did it in 45 minutes. Good. Report in five days. Day four. Good. Meet afterward to learn from it. That never happened. That's your exception. It's the step people skip most.
@ quiz | One from this part
- A virus is on one laptop. Turn it off, wipe it, or take it off the network?
> Your turn. A virus is on one laptop. Do you turn it off, wipe it, or take it off the network?
~
+ Take it off the network
> Take it off the network. Now it can't spread. Turn it off, and you may lose what's in its memory. Wipe it, and you lose the proof.
#V isc-7
@ part | More you need to know
- What the report is measured against
- Who counts as a key helper
- Whose independence matters
- Letters, dates and surprises
> We've done a whole engagement. Now the finer points behind it: the criteria, the helpers, the letters, and what to do when bad news comes late.
@ table | The common criteria
- Group|About
- 1 to 5|The five parts of COSO
- 6|Access
- 7|Running the system
- 8|Changes
- 9|Handling risk, and vendors
> Security is measured with the common criteria, numbered one to nine. One to five are the five parts of COSO. Then four more. Six is access. Seven is running the system. Eight is changes. Nine is handling risk, and vendors. Every SOC 2 uses all nine. Add availability, and you add a few more for that.
@ vs | Same backup, two promises
- "You'll lose 24 hours at most"|A nightly backup is enough|Good design
- "You'll lose 1 hour at most"|A nightly backup isn't enough|Weak design
> What's a control measured against? The company's own promises. Two companies both back up every night. One promises you'll lose a day at most. Its control is fine. The other promises an hour. Same control, but now the design is weak. So don't ask if it's best practice. Ask, does it keep the promise?
@ table | Just a vendor, or a key helper?
- Who|Which?
- The data center that runs the system|Subservice
- The firm that prints and mails pay slips|Subservice
- The office cleaner|Vendor
- Tax tables that you check yourself|Vendor
> Which vendors matter? Ask, do we need their controls to keep our promise? The data center, yes. The firm that prints pay slips with names on them, yes. Those are subservice organizations. The office cleaner, no. And if you buy tax tables, but check every one yourself, your own control is enough. Size doesn't decide it.
@ table | Who must the auditor be independent of?
- Who|Independent?
- The service company|Yes
- Its helper, if included|Yes
- Its helper, if carved out|No
- The company's customers|No
> Who must the auditor be independent of? The service company, of course. Its helper too, if the report includes it. If the helper is carved out, no. And the customers? No. They aren't being examined. You may give advice before the job. But you can't design a control, or run it, and then test it.
@ trap | Too much pushed to the customer
- "Customers must check that our servers are patched"
- They can't. That's the company's own job
> The report lists what customers must do. That's normal. But read this one. Customers must check that our servers are patched. How could they? That's the company's own job. A very long list like that is a warning sign.
@ list | How serious is one exception?
- [chart] How many? | 1 of 30 is 3.3%
- [eye] What kind? | One late review, or one person hiding something
- [shield] Does another control catch it?
> One exception in 30 tests. Is it serious? It depends on the kind. A review was two days late, and another control caught it. Probably not. But if the one exception is an administrator who read customers' files, and wiped the log? Same 3.3%. Very serious.
@ table | How much do you test?
- The control runs|A common sample
- Once a year|1
- Every month|2 to 5
- Every day|20 to 40
- By machine|1, if changes are controlled
> How many do you test? No standard sets the number, but this is common. Once a year: test the one. Monthly, two to five. Daily, 20 to 40. If a machine does it, one can be enough, as long as nobody can change the machine without approval. And first prove that the list you pick from is complete.
@ vs | Two papers from management
- The assertion|For the readers|It's in the report
- The representation letter|For the auditor|It's in our files
> Management signs two papers. Don't mix them up. The assertion is their claim, for the readers, and it's in the report. The representation letter is for us, and stays in our files. Its date must be the same as the report's date. A letter from two weeks earlier leaves a hole. And no letter replaces a test. If it says every backup worked, and the log shows nine failed, believe the log.
@ table | Bad news comes late. What do you do?
- When you learn it|Do
- Before the report date|Ask about it. It may change the report
- After, by accident|Would it have changed the report? Is anyone using it?
- Both yes|Fix the report, and tell the users
> Bad news can come late. Before the report date, you have to ask about it. After that date, you don't have to go looking. But if you learn something, ask two questions. Was it already true, and would it have changed the report? Is anyone still using it? If both are yes, fix the report, and tell the users.
@ quiz | One from this part
- Management answers an exception in section 5. Does the auditor vouch for that?
> Your turn. Management explains an exception in section five, other information. Does the auditor vouch for that?
~
+ No
> No. Section five looks official, but the opinion doesn't cover it.
`);
