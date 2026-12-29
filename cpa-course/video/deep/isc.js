/* The longer second half of each ISC video. Goes in before the recap. */
COURSE.videoMore(String.raw`
#V isc-1
@ part | Going deeper
- Whose job was it?
- A quick tour of the network
- One order, one system
> Cloud questions are really blame questions. Something went wrong. Whose job was it? Let's practice.
@ table | Whose job was it?
- What went wrong|You rent|Whose job?
- Nobody patched the operating system|Servers (IaaS)|Yours
> You rent bare servers. Nobody updated the operating system, and someone broke in. Whose job was it? Yours. When you rent servers, you take care of what's on them.
- A bug in your own app|A platform (PaaS)|Yours
- A power cut in the building|Any of them|Theirs
> You rent a platform, and there's a bug in your app. You wrote it. It's yours. The power goes out in their building? That's theirs, every time.
- An old employee still has a login|Software (SaaS)|Yours
> You rent finished software, and someone who quit last year can still log in. That's yours too. Who gets in is always your job.
@ list | Before you sign with a cloud company
- [globe] Where will our data sit?
- [key] How do we get it back if we leave?
- [clock] How much uptime do they promise?
- [doc] Can we see a SOC 2 report?
> Before you sign, ask four things. Where will our data sit? How do we get it back? How much uptime do you promise? And can we see your sock two report?
@ steps | A message crosses the network
- The switch moves it inside your office
- The router sends it out to another network
- The firewall decides if it may pass
> Now picture a message leaving your desk. A switch moves it around inside the office. A router sends it out to another network. And a firewall stands at the door, and decides what may pass.
@ list | Keep the public out of the kitchen
- [building] The front room | Your website lives here. Anyone can visit
- [lock] The back room | Payroll lives here. Nobody walks in
> Think of a restaurant. Guests sit in the front room. Nobody walks into the kitchen. A company's website sits in a front room too. It's called a D M Z. If someone breaks the website, they still can't reach payroll.
@ flow | One order, one system
- A customer orders
- Stock goes down
- The bill goes out
- The books update
> An E R P system is one big shared notebook. A customer orders once. Stock goes down, the bill goes out, and the books update, all from that one entry.
@ trap | One mistake goes everywhere
- Type it wrong once, and it's wrong in every report
> The good part: nobody types it twice. The bad part: one mistake goes everywhere. And one person might be able to do too much, so check who has which rights.
@ list | When two systems talk
- [search] 500 sent | Were 500 received?
- [cash] Do the totals match too?
> When two systems pass data to each other, things get lost. So count. If 500 records were sent, did 500 arrive? And does the dollar total match?
@ table | Four kinds of automation
- Tool|Watch out for
- A robot that copies and clicks|The screen changes, and it breaks
- Machine learning|It learned from unfair old data
- AI that writes|It sounds sure, and it's wrong
- A contract that pays itself|A bug can't be taken back
> Last, four kinds of automation, and what to watch for. A robot that clicks buttons breaks when the screen changes. Machine learning repeats old unfairness. A I that writes can sound sure, and be wrong. And a contract that pays itself can't take the money back.
@ quiz | One more
- You rent a platform and run your own app on it. Your app has a flaw, and data leaks. Whose job was it?
> Your turn. You rent a platform, and run your own app on it. Your app has a flaw, and data leaks. Whose job was it?
~
+ Yours
> Yours. With a platform, you still own your app and your data.

#V isc-2
@ part | Going deeper
- A store goes down
- Checking changes like an auditor
- Which check catches it?
> Let's live through an outage, minute by minute, and see whether the plan was good enough.
@ table | Tuesday
- Time|What happens
- 10:00 am|Last good backup
- 2:00 pm|The store goes down
- 5:00 pm|It's back
> The last good backup was at ten in the morning. The store went down at two. It came back at five.
@ math | Did we meet our goals?
- Data lost: 10:00 to 2:00 | 4 hours
- We promised no more than | 2 hours
> How much data was lost? Everything since the backup. Four hours. We promised to lose no more than two. So we missed that goal, the recovery point.
- Time down: 2:00 to 5:00 | 3 hours
- We promised no more than | 4 hours
> How long were we down? Three hours. We promised four. So we met that one, the recovery time. The fix? Back up more often.
@ list | Is your backup any good?
- [doc] Three copies
- [box] Two kinds of storage
- [globe] One far away
- [check] And you've tried to restore it
> Is your backup any good? Use three, two, one. Three copies, on two kinds of storage, with one far away. And here's what people forget: try to restore it. A backup you never tested is only a hope.
@ steps | Practice, from easy to scary
- Read the checklist
- Talk it through at a table
- Pretend it happened
- Run the backup side by side
- Really turn it all off
> How do you practice? Start easy. Read the checklist. Talk it through at a table. Pretend it happened. Run the backup system next to the real one. And the scariest: really turn everything off.
@ math | What does 99.9% mean?
- Hours in a year | 8,760
- Down for 0.1% of them | 8.76 hours
> A company promises 99.9 percent uptime. That sounds perfect. But a tenth of a percent of a year is almost nine hours. Always do the math.
@ trap | Where do you get your list?
- Pick changes from the system's own log, not from the tickets
> Now you're the auditor. You want to find changes nobody approved. Where do you get your list? Not from the approved tickets. A sneaky change would never have a ticket. Pull it from the system's own log. That's one of the best questions on this exam.
@ list | For each change, ask
- [person] Who asked for it?
- [check] Who tested it?
- [pen] Who said go?
- [lock] Did a different person put it in?
> Then for each change, ask: who asked for it? Who tested it? Who said go? And did someone other than the programmer put it in?
@ table | Which check catches it?
- The mistake|The check
- 250 hours in one week|Limit check
- A blank name|Completeness check
- Two digits swapped in an account|Check digit
> Here are some typing mistakes. 250 hours in one week? A limit check. A blank name? A completeness check. Two digits swapped in an account number? A check digit.
- 59 bills went in, not 60|Record count
- 60 went in, but one for the wrong person|Hash total
> One bill missing out of 60? A record count. All 60 are there, but one has the wrong employee number? A hash total. It adds up the employee numbers. The sum means nothing, but it still has to match.
@ quiz | One more
- Backups run at midnight. It fails at 6 pm and is back at 9 pm. Goals: lose no more than 24 hours, be down no more than 2. Which was missed?
> Your turn. Backups run at midnight. The system fails at six in the evening, and is back at nine. The goals were to lose no more than 24 hours of data, and be down for no more than two. Which goal was missed?
~
+ The time down (RTO)
> It was down for three hours. That's too long. It lost 18 hours of data, and that's within the goal.

#V isc-3
@ part | Going deeper
- Fix a messy table
- Three little queries
- Catch a thief with SQL
> Let's get our hands dirty. We'll clean up a table, then read some real queries.
@ table | A messy table
- Order|Customer|Phone|Item 1|Item 2
- 1|Ana|555-0101|Pen|Cup
- 2|Ana|555-0101|Hat|
> Here's a messy table. Ana ordered twice, so her phone number is there twice. If she changes it, you have to fix it everywhere. And what if she buys three items? There's no room.
@ steps | Clean it in three steps
- One thing in each box, one item per row
- Item facts go in an items table
- Customer facts go in a customers table
> Clean it in three steps. First, one item per row. No more item one, item two. Second, facts about an item, like its price, go in an items table. Third, facts about a customer, like the phone, go in a customers table. Now her number lives in one place.
@ table | Two small tables
- Customer|Orders
- Ana|500 and 300
- Ben|None
- Cy|200
> Now some queries. Three customers. Ana has two orders, 500 and 300. Ben has none. Cy has one, for 200.
@ vs | Two ways to join them
- Inner join|Left join
- Ana, Cy|Ana, Ben, Cy
> Join customers to orders. An inner join only shows matches, so Ben disappears. A left join keeps every customer, so Ben stays, with a blank next to his name.
@ trap | A blank can be the answer
- Want customers with no orders? Left join, then look for the blanks
> That blank is useful. Want to find customers who never ordered? Do a left join, and look for the blanks.
@ vs | Before or after adding up?
- WHERE amount > 250|HAVING sum > 250
- Looks at each order|Looks at each customer's total
> Where looks at each row, before anything is added. Having looks at the total, after.
- Cy's 200 is dropped first|Ana's 800 passes, Cy's 200 doesn't
> Suppose Cy had two orders of 200. Where would throw out both. Having would add them to 400, and keep him. Same words, different answer.
@ list | Catch a thief with SQL
- [cash] Same vendor, same invoice number, twice | A double payment
- [people] A worker and a vendor share a bank account | A fake vendor?
- [search] Checks 101 to 200, but only 97 rows | Three are missing
> Now the fun part. Same vendor and same invoice number, twice? That's a double payment. A worker and a vendor with the same bank account? That could be a fake vendor. Checks 101 to 200, but only 97 rows? Three checks are missing.
@ list | Before you trust the data
- [check] Do the count and total match the source?
- [doc] Did you save the query?
> Before you trust what you pulled, compare the count and the total with the source. And save your query. One small filter can quietly drop half of the records.
@ trap | The most dangerous query
- DELETE with no WHERE erases every row
> And the most dangerous query in the world: delete, with no where. It erases every row.
@ quiz | One more
- Table A has 10 customers. 6 of them have one order each. How many rows does a left join from A give you?
> Your turn. Table A has 10 customers. Six of them have one order each. You do a left join from A to orders. How many rows?
~
+ 10
> Ten. A left join keeps everybody on the left. Four of them will have blanks.

#V isc-4
@ part | Going deeper
- A small shop uses NIST
- The lost laptop
- What a store can keep
> Rules make more sense when they happen to someone. So let's follow a small shop, a clinic and a store.
@ table | A small shop uses NIST
- Verb|What the shop does
- Govern|The owner decides how much risk is okay
- Identify|List every computer and app
- Protect|Turn on two-step login
> A small shop wants to be safer. Govern: the owner decides how much risk is okay. Identify: they list every computer and app. Protect: they turn on two step login.
- Detect|Get an alert for odd logins
- Respond|Know who to call
- Recover|Restore from backup
> Detect: they get an alert for odd logins. Respond: they know who to call. Recover: they restore from backup. Six verbs, one small shop.
@ flow | Where are we? Where do we want to be?
- Today
- The gap
- The goal
> The framework also has profiles. One for today. One for the goal. The space between them is your to do list.
@ steps | The lost laptop
- A clinic loses a laptop with 700 patients on it
- Was it encrypted? Then relax
- If not, tell the patients within 60 days
- Over 500 people: tell the government and the news too
> A clinic loses a laptop. It has 700 patients on it. First question: was it encrypted? If so, nobody can read it, and nobody needs to be told. If not, tell every patient, within sixty days. And because it's 500 or more, tell the government and the local news too.
@ vs | Two kinds of HIPAA rule
- Required|Addressable
- Just do it|Do it, or write down why not, and what you did in its place
> HIPAA has two kinds of rule. Required means do it. Addressable does not mean optional. It means do it, or write down why it doesn't fit, and what you did in its place.
@ list | A US shop sells to France
- [globe] No office in Europe | GDPR still applies
- [person] They can ask to see their data | Or erase it
- [clock] You have about a month to answer
> A shop in Ohio sells to people in France. It has no office there. Does the European law apply? Yes. It follows the people, not the building. Those customers can ask to see their data, or to erase it. And you have about a month to answer.
@ vs | Who decides, who does
- Controller|Processor
- Decides why and how|Does what it's told
> Two words to know. The controller decides why the data is used. The processor does what it's told, like a company that sends out the emails.
@ table | What may a store keep?
- Card data|Keep it?
- The card number, scrambled|Yes
- The 3-digit code on the back|Never
- The PIN|Never
> A store takes your card. What may it keep? Your card number, if it's scrambled. The three digit code on the back? Never. Not even scrambled. The PIN? Never.
@ list | Where do you begin?
- [search] First, list your devices
- [search] Then, list your software
> And if you're starting from nothing? The C I S controls say it best. First, list your devices. Then list your software. You can't protect what you don't know you have.
@ quiz | One more
- A billing company handles claims for ten clinics. Under HIPAA, what is it?
> Your turn. A billing company handles claims for ten clinics. Under HIPAA, what is it?
~
+ A business associate
> A business associate. It isn't the clinic, but it touches the same data. So it follows the same security rule.

#V isc-5
@ part | Going deeper
- Name that attack
- Four moments that matter
- A signed secret
> Let's play a game. I'll tell you a story, and you name the attack.
@ table | Name that attack
- The story|The attack
- An email to everyone: click here to log in|Phishing
- An email to the controller, by name, about a real project|Spear phishing
> An email goes to everyone. Click here to log in. That's phishing. An email goes to the controller, by name, about a real project, asking for a wire. That's spear phishing. It was aimed.
- Holding the door for a stranger|Tailgating
- Computer code typed in a login box|SQL injection
> You hold the door for a stranger with a coffee. That's tailgating. Someone types computer code into a login box. That's sequel injection.
@ vs | Two password attacks
- Stuffing|Spraying
- Your real password, stolen from another site|One easy password, tried on everyone
> Two password attacks sound alike. Stuffing uses your real password, stolen from another site. Spraying takes one easy password, and tries it on everybody.
@ steps | Four moments that matter
- Someone joins: give only what they need
- Someone moves: take away the old rights
- Every few months: check the list
- Someone leaves: shut it off the same day
> For access, four moments matter. Someone joins. Give them only what they need. Someone moves to a new job. Take away the old rights. Every few months, check the list. And when someone leaves, shut it off the same day.
@ trap | The one people forget
- Moving jobs. Old rights pile up
> Which one gets forgotten? Moving. She used to pay bills. Now she picks the vendors. If she can still do both, she can pay herself. That's called privilege creep.
@ list | How an auditor tests it
- [doc] Get HR's list of people who left
- [search] Compare it with who can still log in
> How would you test it? Get the list of people who left, from H R. Compare it with who can still log in. There should be nobody on both.
@ flow | Ann sends Bob a signed secret
- Ann signs with her private key
- She locks it with Bob's public key
- Bob unlocks it with his private key
- Bob checks her name with her public key
> Now, a signed secret. Ann signs with her own private key. Only she has it, so it must be her. Then she locks it with Bob's public key. Only Bob can open it, with his private key. Then he uses Ann's public key to check that she really signed.
@ list | Two rules for keys
- [lock] To hide it | Use the receiver's public key
- [pen] To sign it | Use your own private key
> So just two rules. To hide something, use the receiver's public key. To sign something, use your own private key.
@ table | What does this control do?
- Control|Job
- A firewall|Prevents
- Reading the logs|Detects
- Restoring a backup|Corrects
- The owner checks, because the team is too small|Makes up for a gap
> Every control has a job. A firewall prevents. Reading logs detects. Restoring a backup corrects. And if your team is too small to split a job, the owner checks everything. That makes up for the gap. It's called a compensating control.
@ vs | Two alarms
- Detection system|Prevention system
- Rings the bell|Shuts the door
> And don't mix up these two. A detection system rings the bell. A prevention system shuts the door.
@ quiz | One more
- Bob gets a message that Ann signed. Which key does he use to check it?
> Your turn. Bob gets a message that Ann signed. Which key does he use to check it?
~
+ Ann's public key
> Ann's public key. She signed with her private one, and only the matching public key will fit.

#V isc-6
@ part | Going deeper
- A ransomware weekend
- Clocks that start ticking
- Does the company really delete things?
> It's two in the morning on Saturday. Your phone rings. Let's see if we were ready.
@ table | A ransomware weekend
- When|What we do
- Months ago|Backups kept off the network. A plan, practiced
- Saturday, 2:00|An alarm: files are being locked
- 2:20|Pull that server off the network
> Months ago, we made backups, and kept them off the network. We practiced the plan. On Saturday at two, an alarm says files are being locked. At 2:20, we pull that server off the network. Now it can't spread.
- Sunday|Remove it. Change passwords. Close the hole
- Monday|Restore clean backups
- Next week|Ask what went wrong
> On Sunday, we remove it, change the passwords, and close the hole. On Monday, we restore clean backups. And next week, we sit down and ask what went wrong. Those are the four stages, in one weekend.
@ trap | Don't wipe it yet
- Save the evidence before you clean up
> What's the big mistake? Wiping the machine right away. You just erased the evidence. Copy it first. Keep notes on who touched what, and when.
@ math | When do we tell investors?
- Found it | Monday, June 1
- Decided it's a big deal | Friday, June 5
= Tell the SEC by | Thursday, June 11
> We're a public company. We found it on Monday, June 1. On Friday, we decided it's a big deal for investors. When is the filing due? Four business days after we decided. Skip the weekend. Monday, Tuesday, Wednesday, Thursday. June 11.
@ table | Three clocks
- Who|How long
- Investors (SEC)|4 business days, from the decision
- European regulator|72 hours, from knowing
- Patients|60 days, from finding it
> Three clocks, three starting points. Investors: four business days, from the decision. The European regulator: 72 hours, from when you knew. Patients: sixty days, from when you found it.
@ table | Four labels for data
- Label|Example
- Public|A press release
- Internal|The phone list
- Confidential|A contract
- Restricted|Health records
> To protect data, you first have to label it. Public, like a press release. Internal, like the phone list. Confidential, like a contract. Restricted, like health records. The higher the label, the tighter the lock.
@ vs | Can you turn it back?
- Token|Hash
- Yes, with the vault|No, never
> Two ways to hide data. A token is like a coat check ticket. With the right desk, you get the coat back. A hash is like a smoothie. You can't turn it back into fruit.
@ trap | Real data in a test system
- Programmers should test with fake data
> A programmer copies real customers into a test system, just to try something. Test systems are never locked as tightly. Use made up data.
@ list | Do they really delete it?
- [search] Pick a record that should be gone
- [eye] Go look for it
> The policy says old records are deleted after seven years. How do you test that? Don't just read the policy. Pick a record that should be gone, and go look for it.
@ quiz | One more
- A company finds an attack on March 2. On Tuesday, March 10, it decides it's a big deal. No holidays. When is the filing due?
> Your turn. A company finds an attack on March 2. On Tuesday, March 10, it decides that it's a big deal. No holidays. When is the filing due?
~
+ Monday, March 16
> March 16. Wednesday, Thursday, Friday, Monday. The clock starts at the decision.

#V isc-7
@ part | Going deeper
- Pick the report, six stories
- What to do with an exception
- The missing three months
> This topic is worth a lot, and it's mostly about picking the right report. So let's practice.
@ table | Pick the report
- They say|They need
- Our auditor wants to trust our payroll company|SOC 1, type 2
- A customer asks if our data center is safe and stays up|SOC 2
> Our auditor wants to trust our payroll company. Payroll goes into the statements. That's sock one. And the auditor needs proof that it worked all year, so type two. A customer asks if our data center is safe, and stays up. That's sock two.
- We want something to show on our website|SOC 3
- We just opened, and only have a design|Type 1
> We want something to show the public. Sock three. We just opened last month, and we only have a design. That's type one.
@ flow | Who is who?
- Acme: the customer
- PayCo: runs its payroll
- CloudBig: hosts PayCo
> Who is who? Acme is the customer. That's the user entity. PayCo runs its payroll. That's the service organization. CloudBig hosts PayCo's computers. That's the subservice organization. Draw this little chain, and the wording gets easy.
@ vs | What about CloudBig's controls?
- Carve it out|Include it
- Not in the report. Go read CloudBig's own|In the report, and CloudBig signs too
> What do we do about CloudBig's controls? Carve them out, and you'll have to read CloudBig's own report. Or include them, and CloudBig has to sign its own statement.
@ math | An exception
- New users checked | 25
- Had no approval | 2
> The auditor checks 25 new users. Two had no approval. Now what?
@ steps | What to do with it
- Report it, with the numbers
- Ask why it happened
- Is another control covering it?
- Only then decide on the opinion
> Always report it, with the numbers. Ask why it happened. See if another control covers it. Only then decide about the opinion. A report can have exceptions, and still be clean.
@ trap | Management's excuse
- It can be in the report. But the auditor doesn't vouch for it
> Management may write, those two were special. That can go in the report. But the auditor isn't vouching for it.
@ table | How bad is it?
- What happened|Opinion
- One goal not met|Qualified
- Most goals not met|Adverse
- Couldn't get the evidence|Disclaimer
> How bad is it? One goal not met: qualified. Most of them not met: adverse. Couldn't get the evidence at all: disclaimer. It's the same grid you know from auditing.
@ list | The missing three months
- [calendar] The report stops on September 30
- [calendar] Your year ends December 31
- [doc] Ask for a bridge letter
> The report stops at the end of September. Your year ends in December. What about those three months? Ask for a bridge letter.
@ trap | Who writes the bridge letter?
- Their management, not their auditor. So it's weak proof
> But look who writes it. Their management. Not their auditor. Nobody checked it. So it's weak proof, and for a long gap you need to do more.
@ list | What's behind the word security
- [key] Who can get in
- [eye] Is anyone watching?
- [swap] Are changes approved?
- [people] Are vendors checked?
> In sock two, security is always there. Behind that one word are four big questions. Who can get in? Is anyone watching? Are changes approved? And are vendors checked?
@ quiz | One more
- A control had 3 exceptions in 40 tests. Other controls still met the goal. What does the auditor do?
> Your turn. A control had three exceptions in 40 tests. But other controls still met the goal. What does the auditor do?
~
+ Report the exceptions, with a clean opinion
> Report them, and the opinion can still be clean. The exceptions are facts. The opinion is about the whole goal.
`);
