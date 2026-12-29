/* Third part of the videos on heavily tested topics. See far.js. */
COURSE.videoMore(String.raw`
#V isc-1
@ part | Exam focus
- Pick the cloud, five stories
- What a company really buys
- One weak link
> ISC questions are short stories about computers. You don't need to be an engineer. You need to know who does what. Let's practice.
@ table | Pick the cloud
- They want|Pick
- To run their own software, on rented machines|IaaS
- To write an app, without caring for servers|PaaS
- To log in and send email|SaaS
> A company wants to run its own software on rented machines. That's infrastructure. Another wants to write an app, and never touch a server. That's a platform. Another just wants to log in and send email. That's software as a service. Read what they still want to control. That's the answer.
@ table | Whose cloud is it?
- Kind|Who's in it|Good for
- Public|Anyone who pays|Low cost, quick growth
- Private|One company|Secret or controlled data
- Community|A few with the same rules|Hospitals, say
- Hybrid|A mix, joined together|Private records, public website
> There's a second question: who shares it? Public is open to anyone who pays. It's cheap, and grows fast. Private is for one company. Community is for a group with the same rules, like hospitals. Hybrid joins two of them. Keep patient files in private, and the website in public.
@ list | What makes it a cloud?
- [clock] You get it when you want it
- [globe] From anywhere
- [people] Many customers share the machines
- [up] It grows and shrinks fast
- [cash] You pay for what you use
> Five things make it a cloud. You turn it on yourself. You reach it from anywhere. Many customers share the machines. It grows and shrinks fast. And you pay for what you use, like electricity.
@ table | Match the job to the machine
- The job|Machine
- Spread visitors over ten web servers|Load balancer
- Give staff at home a private tunnel|VPN
- Stand in between staff and the web|Proxy
- Turn a name into a number address|DNS
> More machines. A load balancer spreads visitors out, so no server is swamped. A V P N is a private tunnel through the internet. A proxy stands in the middle and can block bad sites. And D N S is the phone book. It turns a name into a number.
@ trap | A contract doesn't move the blame
- You can rent the machine. You can't rent away the duty
> The favorite trap. They moved to the cloud, so is security now the cloud company's problem? Never all of it. You still have to choose well, set it up right, and keep checking.
@ quiz | Exam style
- A clinic wants patient files on its own machines, and its public website on rented ones, linked together. Which kind of cloud?
> Exam style. A clinic keeps patient files on its own machines. Its public website runs on rented ones. The two are linked. Which kind of cloud is it?
~
+ Hybrid
> Hybrid. Two kinds, joined together.
@ list | Know these cold
- Your data and your users: always yours
- Data center, power, hardware: always theirs
- ERP: one mistake spreads everywhere
- Governing sets the goals. Managing gets it done
> Know these cold. Your data and your users are always your job. The building, the power, and the hardware are always theirs. In an E R P, one mistake spreads everywhere. And governing sets the goals, while managing gets it done.

#V isc-2
@ part | Exam focus
- How long can we be down?
- Which backup is faster to restore?
- Spot the change that went wrong
> Three things from this topic are nearly certain to show up: recovery times, backups, and changes to programs.
@ table | Two clocks
- Clock|It asks|Example
- RTO|How long can we be down?|4 hours
- RPO|How much data can we lose?|15 minutes
> There are two clocks. R T O asks how long you can be down. R P O asks how much data you can lose, measured in time. If the R P O is 15 minutes, a nightly backup isn't good enough. You need copies all day long.
@ math | Did they make it?
- Last good copy | 9:40
- System went down | 10:00
- Back up again | 1:30
= Down for | 3.5 hours
> The last copy was at 9:40. The system went down at 10. It came back at 1:30. They were down three and a half hours, so a four hour R T O is met. They lost 20 minutes of data. If the R P O is 15 minutes, they missed it. One passed, one failed. That's a typical answer.
@ table | Restore on Thursday
- Kind|What's copied each night|To restore
- Full|Everything|One copy
- Differential|All changes since Sunday's full one|Two copies
- Incremental|Only today's changes|Sunday + every night since
> It breaks on Thursday morning. With full backups, load one copy. With differential, load Sunday's, plus Wednesday's. With incremental, load Sunday's, then Monday, Tuesday, and Wednesday, in order. Incremental is quickest to make, and slowest to restore.
@ table | Three kinds of spare site
- Site|What's there|Ready in
- Hot|Everything, with live data|Minutes to hours
- Warm|Machines, but old data|Hours to days
- Cold|Just a room with power|Days to weeks
> Where do you go if the building burns? A hot site is ready to go, and costs the most. Warm has the machines, but needs data. Cold is an empty room with power. The shorter your R T O, the hotter the site.
@ steps | A safe change
- Someone asks, in writing
- A manager approves
- Test it, away from the live system
- Someone else moves it live
- Look at it afterward
> A program change. Someone asks. A manager approves. It's tested away from the live system. A different person puts it live. And someone looks at it afterward. For an emergency, you can fix it first. But get the approval and the test on paper right after.
@ trap | The person who writes it doesn't install it
- One person doing both can hide anything
> If a programmer can put their own change live, nobody would know what they did. That's the weakness the exam hides in a long story.
@ quiz | Exam style
- Full backup Sunday, incremental every other night. It fails Wednesday morning. How many copies do you load?
> Exam style. There's a full backup on Sunday, and incremental ones every other night. It fails on Wednesday morning. How many copies do you load?
~
+ Three
> Three. Sunday's, Monday's, and Tuesday's.
@ list | Know these cold
- Impact analysis first. It sets the two clocks
- Keep a copy far away, and test it
- Backups you never test may not work
- Mirroring copies mistakes too
> Know these cold. Start with a business impact analysis. It sets both clocks. Keep a copy far away. Test it, because a backup you never tested may not work. And live mirroring isn't a backup. It copies your mistakes too.

#V isc-5
@ part | Exam focus
- One attack, step by step
- Who gets in, four ways
- What stops what?
> This is the biggest part of ISC. Let's follow one attack from start to finish, and stop it at every step.
@ steps | One attack, step by step
- They look you up online
- They send a fake message to Joe
- Joe types in his password
- They use it to look around
- They copy the customer list
- They lock your files, and ask for money
> First, they look up your staff. Then a fake message goes to Joe, from what looks like his boss. Joe types in his password. They log in as Joe and look around. They find the customer list and copy it. Last, they lock your files and ask for money. Six steps. And you could have stopped them at each one.
@ table | What stops each step?
- Step|What would have stopped it
- The fake message|Training, and an email filter
- The stolen password|A second factor
- Looking around|A network split in parts, least privilege
- Copying the list|Watching for data that leaves
- Locked files|Offline backups
> Training and filters help with the message. A second factor makes the password useless. If the network is split into parts, and Joe can only see his job, they get stuck. A tool that watches for data leaving would ring. And offline backups mean you don't have to pay. That's called defense in depth. Never count on just one lock.
@ table | Who gets in? Four ways to decide
- Way|Who decides
- By role|Your job title
- By rule|Time, place, a list
- By owner|The person who made the file
- By label|Secret, top secret
> How do we decide who gets in? By role, so every clerk gets the same rights. By rule, like only in office hours. By owner, so the person who made the file picks. Or by label, like secret. For a company with many people in the same jobs, role is the usual answer.
@ list | Zero trust
- [x] Never trust because someone is inside
- [check] Check every time
- [eye] Assume they already got in
> Zero trust means nobody gets a free pass for being inside the building. Check every person and every device, every time.
@ vs | Finding holes, two ways
- Scan|Penetration test
- A tool lists the weak spots|A person tries to break in
- Often, and cheap|Once or twice a year, with permission
> There are two ways to find holes. A scan is a tool that lists weak spots. Do it often. A penetration test is a person who really tries to break in, with permission.
@ trap | Hashing isn't locking
- You can unlock encryption. You can't undo a hash
> Encryption can be undone with a key. A hash can't. It's a fingerprint. If the fingerprint changed, the file changed. So a hash proves nothing was altered, but it doesn't keep a secret you can read later.
@ quiz | Exam style
- Staff at a store all need the same access. New people start each week. Which way fits best?
> Exam style. A store has 200 cashiers who all need the same access, and new people start each week. Which way of giving access fits best?
~
+ By role
> By role. Give the rights to the job. Then give people the job.
@ list | Know these cold
- Two factors = two different kinds
- Stored data and moving data both need locks
- Patch quickly: old holes cause most trouble
- Logs: someone has to read them
> Know these cold. Two factors means two different kinds. Lock data when it's stored, and when it moves. Install fixes quickly. And logs are worth nothing if nobody reads them.

#V isc-7
@ part | Exam focus
- What goes in the report?
- Sample, and decide
- Subservice and user controls
> SOC reports are worth a big share of ISC. Open the report with me, page by page.
@ steps | Inside a type 2 report
- The auditor's opinion
- Management's statement
- Description of the system
- The tests, and what they found
- Other information from management
> A type 2 report has five parts. The auditor's opinion. Management's own statement. A description of the system. A list of controls, tests, and results. And sometimes extra words from management, which nobody audited. When you want to know if a control failed, go to part four.
@ table | What's different in a type 1?
- |Type 1|Type 2
- Date|One day|A period, often 6 to 12 months
- Design|Yes|Yes
- Did it work?|No|Yes
- List of tests|No|Yes
> A type 1 covers one day, and says the controls are designed well. That's all. No tests of how they worked. So an auditor can't use it to lower control risk.
@ table | Pick the topic
- The customer asks|SOC 2 topic
- Will your site stay up?|Availability
- Are orders handled right?|Processing integrity
- Do you guard our business secrets?|Confidentiality
- Do you handle people's personal data well?|Privacy
> SOC 2 has five topics, and people mix up two of them. Confidentiality is about business secrets, like a price list. Privacy is only about people, like names and health records. If it's about a person, it's privacy.
@ steps | Read someone else's report
- Does it cover our dates?
- Does it cover the service we use?
- Is the opinion clean?
- Any exceptions that touch us?
- Do we do our own part?
> Now you're the customer's auditor. You get a SOC 1 report. Ask five things. Does it cover our dates, and our service? Is the opinion clean? Do any exceptions touch us? And do we do our own part, the controls they expect from us? If we don't, their good controls don't help.
@ vs | Two lists people mix up
- Things we expect from you|Things we expect from our helper
- User controls: remove staff who left|Subservice controls: guard the building
> The report has two lists. One is what they expect from you, the customer. Remove staff who left. The other is what they expect from their own helper, like the company that runs the building. Read who's supposed to do it.
@ trap | Everyone can see a SOC 3. Not a SOC 2
- SOC 1 and SOC 2 have limited readers
> A company wants to put its report on the website. Not a SOC 2. It's for people who understand the system. Use a SOC 3. And remember, SOC 1 is for customers and their auditors, not for people who might become customers.
@ quiz | Exam style
- The description says all doors are locked by a card. One building uses a plain key. What's wrong with the report?
> Exam style. The description says every door opens with a card. But one building still uses a plain key. What's the problem?
~
+ The description isn't fair
> The description isn't presented fairly. Management should fix it. If they don't, the opinion changes.
@ list | Know these cold
- Both SOC 1 and SOC 2 come in type 1 and type 2
- Management must give its own written statement
- The auditor must be independent of the service company
- Things after the period, before the report: ask about them
> Know these cold. SOC 1 and SOC 2 both come in two types. Management must give its own written statement. No statement, no report. The auditor must be independent. And ask about big events that happened after the period, but before the report date.
`);
