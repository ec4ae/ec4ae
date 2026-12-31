/* The opening of every video: see video/README.md. Weights and tasks come from the 2027 AICPA blueprints, in our own words. */
COURSE.videoIntro(String.raw`
#V isc-1
> Hi, I'm Tick. This video is about the computers behind a business. The machines, the cloud, and the systems that do the accounting.
@ plan
- The machines and the network
- Three kinds of cloud service
- Who's responsible for what
- Accounting systems and automation
- Links between systems, and robots
> We'll meet the machines. We'll compare the types of cloud, and see which jobs are still yours. Then we'll look at accounting systems, robots, and how data moves between them. We'll also look at how systems are linked, and which jobs to give a robot.
@ why
- [server] All the numbers live here | If the system is wrong, so are they
- [warn] "The cloud does it" is a risky idea | Some jobs never leave you
> Every number an accountant touches comes out of a system. If you don't know how it works, you can't know when to doubt it. And many leaks happen because everyone thought it was somebody else's job.
@ test
- [chart] 35 to 45% of ISC | The whole area: systems and data
- [check] Questions | What does this part do? Whose job is it?
- [doc] Simulations | Compare a real process with how it should run
> ISC is different from the other sections. More than half of it tests whether you understand and remember. So expect many questions that describe something, and ask you for its name. A simulation can show you a process, and ask what's missing.
> Learn each word with one everyday example. That's how we'll do it here.
#V isc-2
> Hi, I'm Tick. This video is about keeping systems running, and changing them without breaking anything.
@ plan
- How much can you lose, and for how long?
- Kinds of backups
- Changing a system safely
- Checking that data is right
- Uptime, and moving to a new system
> We'll set goals for a disaster. We'll compare backups, and count how many you need to restore. Then we'll change a program the safe way, and check that the data comes out right. And we'll see what an uptime promise means, and how to switch to a new system.
@ why
- [clock] Every hour down costs money | Some companies never recover
- [bug] Many outages follow a change | Somebody skipped a step
> When a system goes down, a company can't sell, can't ship, and can't pay. And very often, nobody attacked it. Somebody just made a change without testing it.
@ test
- [chart] 35 to 45% of ISC | The whole area: systems and data
- [check] Questions | Which backup? Which goal was missed?
- [doc] Simulations | Compare changes with the policy
> Expect questions that give you times, and ask if a company met its goals. Expect to choose a kind of backup. In a simulation, you may get a list of changes and a policy, and have to find the ones that broke the rules.
> Two pairs get mixed up all the time. How much data you can lose, and how long you can be down. Differential and incremental. We'll fix both.
#V isc-3
> Hi, I'm Tick. This video is about data. How it's stored in tables, how the tables connect, and how you ask them a question.
@ plan
- Tables and keys
- Cleaning up a messy table
- Reading a SQL query
- Joining tables, and where data lives
- Quiet mistakes, and the life of data
> We'll build a table, and connect it to another. We'll clean up a messy one. Then we'll read real queries, like sentences. And we'll see where companies keep all this data. And we'll catch quiet mistakes, and follow data until it's destroyed.
@ why
- [search] Auditors now ask the data | Not just the people
- [warn] A wrong query looks right | It just leaves things out
> Today you don't wait for someone to print a report. You ask the database. But a small mistake in a query doesn't give you an error. It just quietly leaves out some rows, and you trust it.
@ test
- [chart] 35 to 45% of ISC | The whole area: systems and data
- [check] Questions | What will this query return?
- [doc] Simulations | Find why a query gives the wrong rows
> You won't have to write programs. But you must be able to read a query, and say what comes back, or why something's missing. You'll also look at tables, and say if they're built correctly.
> Read each query in the same order. Where from, which rows, which columns.
#V isc-4
> Hi, I'm Tick. This video is about the big security and privacy rules. Health records, credit cards, people in Europe, and the frameworks that help you follow them.
@ plan
- The NIST framework
- Health, card and European rules
- How fast you must tell people
- CIS Controls and where to begin
- The parts inside each rule, and COBIT
> We'll take the NIST framework first. Then the rules for health records, for credit cards, and for people in Europe. We'll see how fast you must report a leak. And we'll look at a list of controls to begin with. And we'll open each rule, and look at COBIT.
@ why
- [warn] The fines are huge | And so is the lost trust
- [scale] Some are laws, some aren't | You must know which
> A company that loses health records or card numbers can pay millions. But first it has to know which rules it's under. A shop that sells online could fall under three of them at once.
@ test
- [chart] 35 to 45% of ISC | The whole area: security and privacy
- [check] Questions | Which rule applies? What does it require?
> In this area, the exam mostly wants you to remember. Who does this rule cover? What does it protect? What are its parts? So expect short questions, with rules that look alike in the answers.
- [link] To remember them | One rule, one kind of data, one sentence
> Tie each rule to one kind of data. Health. Cards. People in Europe. When you see the data in the question, the rule comes to you.
`);
COURSE.videoIntro(String.raw`
#V isc-5
> Hi, I'm Tick. This video is about security. How attackers get in, and how you keep them out.
@ plan
- The most common attacks
- Proving who you are
- Giving people just enough access
- Encryption, and testing it all
- More attackers, more tools, and findings
> We'll go through the attacks, in plain words. Then we'll check who someone is, and what they're allowed to do. We'll lock up the data. And we'll see how an auditor tests if any of it works. And we'll see who attacks, and how to write up what we find.
@ why
- [people] It often starts with a person | One click on a bad link
- [cash] One break-in can sink a company | And its customers pay too
> Many break-ins don't start with a genius in a dark room. They start with one tired person who clicks on a link. CPAs are asked more and more to say if a company is protected.
@ test
- [chart] 35 to 45% of ISC | The whole area: security and privacy
- [check] Questions | Name the attack. Pick the control
- [doc] Simulations | Check who has access, and report the problems
> Questions describe an attack, and you name it. Or they describe a weakness, and you pick the control that fixes it. In a simulation, you may compare a list of users with a list of workers, and find who shouldn't be there.
> Always separate two words. Authentication, who are you? And authorization, what may you do?
#V isc-6
> Hi, I'm Tick. This video is about private data, and about what to do in the hours after something goes wrong.
@ plan
- Private or confidential?
- Hiding real data
- The four stages of a response
- Who to tell, and when
- Leaks, insurance, and testing the plan
> We'll learn the difference between private and confidential. We'll hide real data, so it's safe to use. Then we'll go through an incident, hour by hour, and see who has to be told. And we'll see how to stop leaks, what insurance pays, and how to check the plan.
@ why
- [clock] The first hours decide the damage | Panic makes it worse
- [person] It's about real people | Their health, their money, their names
> In an attack, people panic. They unplug things, and destroy the proof. A company with a practiced plan loses far less. And behind the data are real people who trusted you with it.
@ test
- [chart] 35 to 45% of ISC | The whole area: security and privacy
- [check] Questions | What do you do first? Is this an incident?
- [doc] Simulations | Did they follow their own plan?
> The favorite question is, what comes first? Another is whether something is just an event, or a real incident. A simulation can give you the plan and a log of what happened, and ask where the team didn't follow it.
> Remember the first move. Contain it. Don't wipe it.
#V isc-7
> Hi, I'm Tick. This video is about SOC reports. They tell you whether you can trust another company that does work for you.
@ plan
- SOC 1, 2 and 3
- Type 1 and type 2
- What customers must do themselves
- Exceptions, opinions and a whole job
- Promises, key helpers and late news
> We'll choose the right report. We'll compare the two types. We'll see what the customer still has to do. Then we'll judge exceptions, and go through one engagement from start to finish. And we'll look at promises, key helpers, and bad news that comes late.
@ why
- [link] Companies depend on each other | Payroll, storage, payments
- [star] CPAs own this work | It's a growing career
> Your payroll is done by one company, and your files are stored by another. If they fail, you fail. A SOC report is how you check, and only CPA firms can sign one. It's one of the fastest ways into technology work for an accountant.
@ test
- [chart] 15 to 25% of ISC | The whole area: SOC engagements
- [check] Questions | Which report? Which type? Who can read it?
- [doc] Simulations | Read parts of a report and judge the exceptions
> SOC work is an area of its own, 15 to 25 percent of ISC. Questions ask which report fits, and what goes in it. A simulation can show you test results, and ask what they do to the opinion.
> Ask two questions about any story. Is it about money numbers, or about security? And is it one day, or a period?
`);
