/* Fourth part, for the biggest topics only: one long problem worked slowly, the wrong answers explained, then quick recall. */
COURSE.videoMore(String.raw`
#V isc-5
@ part | The full workout
- Is this control worth the money?
- Check who has access, for real
- Locks, certificates, and quick recall
> Security questions are full of new words, but they almost always ask one of three things. What went wrong? What would have stopped it? And how would you test that? Let's practice all three at one company, an online shoe store.
@ math | Is this control worth it?
- If someone steals the customer list | 200,000
- Chance each year: 10% | 20,000
- With a new control: 2% | 4,000
- We save, each year | 16,000
- The control costs | (8,000)
= Better off by | 8,000
> First, should we even buy a control? If our customer list is stolen, it costs us about $200,000. There's a 10 percent chance each year. So the yearly risk is $20,000. A new control cuts the chance to 2 percent, which is $4,000. We save $16,000, and it costs $8,000. Buy it. If it cost $30,000, we'd say no thanks, and look for something else.
@ list | Four things you can do with a risk
- [x] Avoid it | Stop doing the risky thing
- [down] Lower it | Add a control
- [swap] Share it | Buy insurance
- [check] Accept it | It's small enough
> There are four things you can do with any risk. Avoid it, by not doing the risky thing. Lower it, with a control. Share it, with insurance. Or accept it, because it's small. And whatever is left over after your controls has a name. Residual risk.
@ table | More attacks, in plain words
- The story|The attack
- Millions of fake visits crash the store|Denial of service
- Someone sits between you and the bank, reading along|Man in the middle
- A hole nobody knew about, used today|Zero day
- Bad code hidden in an update we trusted|Supply chain
- An angry worker copies files|Insider
> Now some more attacks. Millions of fake visits crash the store. That's denial of service. Someone sits between you and your bank, and reads along. Man in the middle. A hole that nobody knew about is used today. Zero day. Bad code comes inside an update from a company we trust. Supply chain. And an angry worker copies files. That's an insider, and no firewall stops them.
@ list | Build walls inside, too
- [shield] Firewall | Decides what comes in and out
- [building] A front room for public things | The website lives here, not beside the secrets
- [box] Split the network | One broken door doesn't open every room
- [lock] A private tunnel | For people working from home
> Think of the network like a building. The firewall is the front door. The website lives in a front room, away from the secrets. That room is called a DMZ. Inside, we split the space into rooms. So one broken door doesn't open everything. And people at home come in through a private tunnel, a VPN.
@ steps | Check who has access, for real
- Get the list of users from the system itself
- Get the list of workers from HR
- Match them
- Look hard at the powerful accounts
> Now test it. Is access really under control? Get the list of users straight from the system, not from someone's spreadsheet. Get the list of current workers from HR. Match them. Anyone in the system who isn't on the HR list is a problem. Then look hard at the powerful accounts, the ones that can change everything.
@ table | What we found
- Person|Found|Problem?
- Dan, left March 3|Shut off March 3|No
- Eva, left May 10|Shut off May 29|Yes, 19 days late
- Flo, moved to sales|Still has payroll|Yes
- "Admin2"|Nobody knows|Yes, a big one
> Dan left on March 3, and was shut off the same day. Good. Eva left on May 10, but could log in until May 29. That's an exception. Did she use it? Look at the log. Flo moved to sales, but still has payroll. Old rights piled up. And there's an account called Admin2, and nobody knows whose it is. That's the scariest one. If you can't say who did it, you can't hold anyone responsible.
@ steps | How do you know a website is real?
- The site shows a certificate
- A trusted company signed it
- Your browser checks the signature
- Then they agree on a shared key
> How does a customer know that our store is really our store? The site shows a certificate, like a passport. A trusted company signed it. The browser checks that signature. Then the two agree on one shared key, and use it for everything after. So both kinds of locks work together. The slow kind to say hello, the fast kind to talk.
@ vs | Where is the data?
- Sitting still|Moving
- On a laptop, in a backup|In an email, over the web
- Encrypt the disk|Encrypt the connection
> Data can be stolen when it sits still, and when it moves. A lost laptop is data sitting still. Encrypt the disk. A message over hotel wifi is data that's moving. Encrypt the connection. One doesn't protect the other. That's a very common wrong answer.
@ trap | A policy isn't a control that works
- "Passwords must be long" is a sentence. Test if the system forces it
> The policy says passwords must be long. Good. But that's just a sentence. Test the system. Try to set a short one. If it lets you, the policy isn't working.
@ quiz | Quick recall, one of four
- A fingerprint and a face scan. Is that two-factor?
> Quick recall. You log in with a fingerprint and a face scan. Is that two-factor?
~
+ No
> No. Both are something you are. You need two different kinds.
@ quiz | Two of four
- Who should be able to approve a new user: the IT person who creates it?
> Two. Should the IT person who creates a new account also be the one to approve it?
~
+ No. The person's manager should
> No. The manager approves it, and IT creates it. Two people, two jobs.
@ quiz | Three of four
- You want to be sure a file wasn't changed. Do you encrypt it or hash it?
> Three. You want to be sure that a file wasn't changed. Encrypt it, or hash it?
~
+ Hash it
> Hash it. If even one letter changes, the hash comes out completely different.
@ quiz | Four of four
- Attackers locked your files. Your backups were on the same network. What went wrong?
> Four. Attackers locked your files. The backups were on the same network, so they got locked too. What should have been different?
~
+ A backup kept offline
> At least one backup should be offline, where nobody on the network can reach it. And someone should have practiced restoring it.

#V isc-7
@ part | The full workout
- One SOC 2, from the first call to the report
- Judge the exceptions
- Quick recall
> We're going to do a whole SOC 2 examination. The client is a company called ShelfCloud. It stores documents for hospitals. Follow along, and you'll see where every exam question comes from.
@ steps | Before we say yes
- Are we independent of ShelfCloud?
- Will management put its own claim in writing?
- Are the measuring rules fair, and open to everyone?
- Can we get the evidence?
> The phone rings. Before we say yes, we check four things. Are we independent? Will their management put its own claim in writing? Are the rules we'll measure against fair, and can readers see them? And can we get the evidence? If management won't sign its claim, we don't do the job.
@ list | Choose the topics
- [check] Security, always
- [check] Availability | Hospitals need files day and night
- [check] Confidentiality and privacy | They're patient records
- [x] Processing integrity | They store files. They don't calculate
> Which of the five topics? Security is always in. Hospitals need their files day and night, so add availability. They're patient records, so confidentiality and privacy matter. But ShelfCloud only stores files. It doesn't calculate anything. So leave out processing integrity. Management chooses, but the choice shouldn't fool the reader.
@ steps | First, is the description fair?
- Does it match what we see?
- Does it leave out something important?
- Does it name the companies that help them?
- Does it say what customers must do?
> First we read their description of the system. Walk around and compare. Does it match? Did they leave out something a hospital would want to know, like a break-in last June? They have to tell you about big incidents. Does it name the companies that help them? Does it list what customers must do themselves?
@ list | Design, then working
- [pen] Would this control reach the goal, if people did it? | Design
- [check] Did people do it, all period? | Working
- [warn] Bad design? Don't bother testing the rest
> Then two questions for each control, in this order. Would it reach the goal, if people did it? That's design. And did people really do it, all period long? That's whether it works. If the design is bad, don't test the rest. A bad plan done perfectly is still a bad plan.
@ table | What we found
- Control|Tested|Failed
- New users are approved|40|0
- People who left are shut off in one day|25|3
- Changes are tested first|30|0
- Backups run every night|60|1
> Here are our tests. New users approved: 40 tested, none failed. People who left are shut off in a day: 25 tested, 3 failed. Changes tested first: 30, none failed. Backups every night: 60, one failed.
@ steps | Judge the three who left
- Were they really able to log in?
- Did they?
- Did anything else stop them?
- Is the goal still met?
> Three people who left weren't shut off in time. Is the report ruined? Not yet. Dig. Could they really still log in? Did they? It turns out they'd given back their laptops, and nobody can log in without one. That's another control that covers the gap. So the goal is still met.
@ list | So what do we write?
- [doc] 25 tested, 3 failed. Always in the report
- [pen] What management says about it, in their own part
- [check] The goal was met: a clean opinion
> So what do we write? The exceptions go in the report, with the numbers. Always, even when the opinion is clean. A reader may care more than we do. Management can answer in its own section, but we don't vouch for that part. And since the goal was met, the opinion is clean.
@ vs | Now change one fact
- They had no laptops|They could log in from anywhere
- The goal is still met|The goal is not met
- Clean|Qualified
> Change one fact. Say they could log in from any computer. Now nothing covers the gap. That goal isn't met. The opinion is qualified. Everything is fine, except for this. And if most of the goals failed? Adverse.
@ list | News after the period ends
- [clock] The period ends June 30. We sign August 15
- [warn] In July, there's a break-in
- [search] Did the weakness exist in June? | Then it matters for our report
> The period ends on June 30, and we sign on August 15. In July, someone breaks in. Do we care? Yes. Ask, was that hole already there in June? If so, it may change our report. If it's brand new, management may still need to tell readers about it.
@ table | More kinds of SOC reports
- Report|Question it answers
- SOC 1|Can I trust the numbers they give me?
- SOC 2|Are my data and service safe with them?
- SOC 3|The short version, for anyone
- SOC for Cybersecurity|How does a whole company handle cyber risk?
- SOC for Supply Chain|Can I trust the maker of my parts?
> And keep the family straight. SOC 1, can I trust their numbers? SOC 2, is my data safe with them? SOC 3, the short version for anyone. There are two more. SOC for Cybersecurity looks at how a whole company handles cyber risk. Any company, not only one that serves others. And SOC for Supply Chain is about companies that make or ship things.
@ trap | A clean report can still not help you
- It covers the wrong dates, the wrong service, or you didn't do your part
> A hospital gets a clean SOC 2 and relaxes. Too soon. Maybe it covers another service. Maybe it ended eight months ago. Maybe the hospital never did its own part, like removing nurses who left. A clean opinion only helps if it covers what you use.
@ quiz | Quick recall, one of four
- A new customer wants to see your SOC 2 but hasn't signed anything. Can you post it on your website?
> Quick recall. Can you post your SOC 2 report on your website, for everyone?
~
+ No. That's what a SOC 3 is for
> No. A SOC 2 is for people who know enough to use it. For the public, use a SOC 3.
@ quiz | Two of four
- A type 1 report as of June 30. Does it show the controls worked in May?
> Two. You have a type 1 report, as of June 30. Does it show that the controls worked in May?
~
+ No
> No. It's one day, and it's only about design. It doesn't say they worked at all.
@ quiz | Three of four
- ShelfCloud uses another company's data center and leaves it out of the report. What's that method called?
> Three. ShelfCloud rents space in another company's data center, and leaves that company's controls out. What's the method called?
~
+ Carve-out
> Carve-out. The reader has to go and get the data center's own report.
@ quiz | Four of four
- Management refuses to give its written claim. What do you do?
> Four. Halfway through, management refuses to give its written claim. What do you do?
~
+ Leave the job, if the law allows
> You withdraw, if the law lets you. Without their claim, there's nothing for us to examine.
`);
