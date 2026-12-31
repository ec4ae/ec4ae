/* More ISC questions, Areas II and III: security, privacy and SOC engagements. Every wrong answer has its own reason. */
COURSE.add('ISC',String.raw`#+ isc-4
? Which of these is a covered entity under HIPAA?
+ A health plan
- A gym that sells memberships :: It doesn't pay for care or bill health plans
- A life insurance company :: Life insurance isn't a health plan
- A maker of fitness watches sold in shops :: Selling to buyers directly doesn't make it a provider or a plan
= Covered entities are health plans, clearinghouses and providers who send health data electronically in standard transactions.
? A hospital's billing office asks for a patient's complete psychiatric history to collect a copay. Which HIPAA idea does this break?
+ Minimum necessary
- Breach notice :: Nothing leaked outside the hospital
- Physical safeguards :: Those are about places and devices
- The Security Rule's encryption step :: The issue is how much is shared, not how it's sent
= Payment is an allowed use, but only the smallest amount of health data that is needed may be used.
? A paper chart is left in a hospital's public hallway. Which HIPAA rule covers it?
+ The Privacy Rule
- The Security Rule :: It covers only electronic health data
- Neither, as paper isn't covered :: The Privacy Rule covers paper and speech too
- PCI DSS :: That's about payment cards
= The Privacy Rule covers health data in every form. The Security Rule covers the electronic form.
? A clinic trains staff and names a security officer. Which kind of HIPAA safeguard is this?
+ Administrative
- Physical :: Those are locks, screens and devices
- Technical :: Those are logins, encryption and logs
- Financial :: HIPAA has no such kind
= Administrative safeguards are about people and policy: risk analysis, training, roles and sanctions.
? Under GDPR, a retailer decides why customer data is used and hires a mail firm to send letters. What is the mail firm?
+ A processor
- A controller :: The retailer decides why and how, so it's the controller
- A supervisory authority :: That's the public regulator
- A data subject :: That's the person the data is about
= A processor handles personal data for the controller, and only on its written instructions.
? A company under GDPR has world sales of 300 million euros and commits a most serious breach of the rules. What is the largest possible fine?
+ 20 million euros
- 12 million euros :: That's 4% of sales, which is less than 20 million
- 32 million euros :: The two limits aren't added
- 300 million euros :: The limit isn't the whole of sales
= The top limit is 20 million euros or 4% of world sales, whichever is more. 4% x 300 = 12, so 20 applies.
? A customer in Italy asks an online shop for a copy of her data. How long does the shop normally have under GDPR?
+ One month
- 72 hours :: That's the time to tell the authority of a breach
- Four business days :: That's the SEC rule for listed companies
- One year :: Far too long
= Requests from people must normally be answered within one month. It can be longer for hard cases if the person is told.
? A shop collects emails to send receipts, then sells the list to advertisers. Which GDPR principle does this break first?
+ Purpose limitation
- Accuracy :: The emails may all be right
- Storage limitation :: That's about how long data is kept
- Integrity :: The data wasn't damaged
= Data collected for one purpose may not be used for another one that doesn't fit with it.
? A store encrypts and keeps the PIN and the full chip data after each sale. Which statement about PCI DSS is right?
+ It breaks the standard, even with encryption
- It's allowed because the data is encrypted :: Encryption doesn't make it all right for this data
- It's allowed for 90 days :: There is no such period
- Only banks must follow the standard :: It covers all who store, process or send card data
= Sensitive login data for cards, such as the PIN, full chip or stripe data and the security code, may never be kept after approval.
? What is the best way for a small shop to make its PCI DSS scope smaller?
+ Have a payment provider take the card data, so the shop holds only tokens
- Keep card numbers on every computer as a backup :: That makes the scope larger
- Print card numbers and lock them in a drawer :: Paper with card data is in scope too
- Stop its firewall :: That breaks a requirement
= Systems that never touch card data are out of scope. Tokens and separate networks shrink it.
? Who enforces PCI DSS on a shop?
+ Card brands and the shop's bank, by contract
- The IRS :: It collects taxes
- The federal health department :: That's HIPAA
- No one, as it's only advice :: Shops agree to it when they accept cards
= PCI DSS is an industry standard. Breaking it can lead to fees or the loss of the right to take cards.
? Which of these is one of the 12 PCI DSS requirements?
+ Change vendor-supplied default settings
- Tell the news media about breaches :: That's in the HIPAA breach rule
- Answer data requests within one month :: That's GDPR
- Name a chief privacy officer in the annual report :: It isn't in the standard
= Requirement 2 asks for safe settings on all system parts, and so no vendor defaults.
? Which NIST CSF 2.0 function covers setting roles, policy and the plan for supplier risk?
+ Govern
- Protect :: That's safeguards such as access and training
- Detect :: That's finding attacks
- Recover :: That's restoring services
= Govern was added in version 2.0. It guides the other five functions.
? A company's cyber risk work is formal policy, used everywhere and updated regularly. Which NIST CSF tier fits?
+ Tier 3, repeatable
- Tier 1, partial :: That's case by case with no plan
- Tier 2, risk informed :: Known by management, but not used company-wide
- Tier 4, adaptive :: That one also learns and changes in near real time
= The tiers go from partial to risk informed, repeatable and adaptive.
? Which three parts do the NIST Cybersecurity Framework and the NIST Privacy Framework both have?
+ Core, profiles and tiers
- Policies, people and processes :: Those are general terms, not the framework's parts
- Requirements, fines and audits :: Both are voluntary, with no fines
- Baselines, families and overlays :: Those belong to SP 800-53
= Both have a core of results, profiles for now and the target, and implementation tiers.
? Which function is part of the NIST Privacy Framework's core but not of the Cybersecurity Framework's?
+ Communicate
- Identify :: Both have it
- Protect :: Both have it
- Respond :: Only the Cybersecurity Framework has it
= The privacy core is Identify, Govern, Control, Communicate and Protect, each marked with "-P".
? Must every company reach Tier 4 of the NIST CSF?
+ No, it picks the tier that fits its risk and cost
- Yes, within a year :: The framework sets no deadline
- Yes, if it's listed on a stock exchange :: The framework is voluntary
- No, Tier 1 is the target for all :: Tier 1 is the weakest
= Tiers describe how strict the risk work is. The right target depends on the company.
? Who must follow NIST SP 800-53?
+ Federal agencies for their information systems
- All US companies with a website :: They may use it by choice
- Only hospitals :: They follow HIPAA
- Only firms that take cards :: They follow PCI DSS
= It's required for federal systems, apart from national security systems. Others use it by contract or by choice.
? In NIST SP 800-53, one badge system protects all systems in a building. Which kind of control is it?
+ Common
- System-specific :: That serves one system only
- Hybrid :: That's part shared and part own
- Compensating :: That stands in for a control that isn't possible
= A common control is run once and inherited by many systems.
? An agency sorts a system as "moderate" harm under the federal rules. What does it do next with NIST SP 800-53?
+ Pick the moderate baseline and tailor it
- Use every control in the catalog :: No system needs all of them
- Write its own controls from nothing :: The catalog is the starting point
- Wait for a breach to learn what it needs :: Controls come first
= First the category, then the matching baseline, then tailoring to the facts, then putting it in place and assessing it.
? How do the NIST CSF and SP 800-53 fit together?
+ The CSF names the results, and 800-53 gives detailed controls to reach them
- The CSF replaces 800-53 :: Both are in use
- 800-53 is a short summary of the CSF :: It's far longer and more detailed
- They can't be used together :: NIST maps one to the other
= Use the CSF to decide what you want, and the 800-53 catalog to choose how.
? What are the first two CIS Controls?
+ Inventory of devices, then inventory of software
- Penetration tests, then training :: Those are numbers 18 and 14
- Backups, then incident response :: Those are numbers 11 and 17
- Email protection, then malware defenses :: Those are numbers 9 and 10
= You can't protect devices and software you don't know about, so the inventories come first.
? A former worker's account is still active. Which CIS Control is most directly concerned?
+ Account management
- Data recovery :: That's about backups
- Email and browser protection :: That's about messages and web pages
- Network monitoring :: That's about traffic
= Control 5, account management, covers creating, reviewing and turning off accounts.
? Which companies should use all the safeguards of CIS Implementation Group 3?
+ Those with sensitive data that face skilled attackers
- Every family business :: Group 1 is the usual start
- Only government agencies :: The groups go by risk, not by ownership
- None, as Group 3 is no longer used :: Version 8.1 still has three groups
= Group 1 is basic hygiene, Group 2 adds to it, and Group 3 holds all the safeguards.
? How many CIS Controls are there in version 8.1, and which is the last?
+ 18, ending with penetration testing
- 12, ending with a security policy :: That's PCI DSS
- 6, ending with recover :: Those are the NIST CSF functions
- 20, ending with supply chain :: Those are the families in SP 800-53
= Version 8 cut the older list of 20 to 18. Testing your own defenses comes last.
? Who writes COBIT, and what is it for?
+ ISACA, for governing and managing a firm's information and technology
- The SEC, for stock offerings :: The SEC makes rules for securities
- The card brands, for card data :: That's PCI DSS
- The EU, for personal data :: That's GDPR
= COBIT is a framework for all of a company's information and technology, not only for security.
#+ isc-5
? A payroll worker, angry about a denied raise, copies salary files and posts them online. Which threat agent is this?
+ A malicious insider
- A nation-state :: Nothing points to a government
- A hacktivist group from outside :: The person works inside
- A careless insider :: The act was on purpose
= Insiders already have access. Need-to-know rights, logs and data loss prevention are the best answers.
? A group breaks into an oil company's website and replaces it with a climate message. No money is asked for. Which threat agent fits?
+ A hacktivist
- Organized crime :: They want money
- An insider by mistake :: The act was planned and came from outside
- A white hat hacker :: That one has permission
= Hacktivists want attention for a cause.
? Which hacker has written permission to attack the systems?
+ A white hat
- A gray hat :: Acts without permission, though often without bad aims
- A black hat :: Acts without permission and for harm
- A script kiddie :: A beginner who uses other people's tools
= A white hat is an ethical hacker, hired to find weak spots before others do.
? An unknown group stays hidden in a defense firm for a year and copies plans slowly. What best describes this attacker?
+ A nation-state with an advanced persistent threat
- A script kiddie :: They seek quick fun and lack the patience and skill
- A careless employee :: The acts are planned and hidden
- A competitor's sales team :: Such skill and patience points to a state
= Long, quiet, well-funded spying is the sign of an advanced persistent threat.
? One common password is tried on 5,000 accounts, once a day. Why might the lockout rule not catch this attack?
+ Each account sees only one wrong try
- The passwords are encrypted :: The attacker is guessing, not reading them
- Lockout works only for administrators :: It works for all accounts it's set on
- The attack uses no network :: It comes through the login page
= Password spraying spreads the guesses over many accounts. Look for one source with many failed logins, and use multi-factor login.
? A program that offers free invoices secretly opens a door for attackers. What is it?
+ A Trojan
- A worm :: A worm spreads by itself. This one needs the user to install it
- A logic bomb :: That waits for a date or an event
- A denial of service attack :: That floods a system
= A Trojan horse looks useful and hides something harmful.
? A code in the payroll system deletes files if one developer's name disappears from the staff list. What is it?
+ A logic bomb
- Spyware :: Spyware watches and reports
- A rootkit :: A rootkit hides deep in the system
- Phishing :: Phishing is a trick on people
= A logic bomb waits for a set event. Code review by a second person is the best control.
? The "CFO" emails the payables clerk to change a vendor's bank account today. The address is one letter off. What is the best control for this attack?
+ Call the vendor on a number already on file before any change
- Reply to the email to confirm :: The attacker would answer
- Pay a small amount first :: The money still goes to the attacker
- Install a faster mail server :: Speed has nothing to do with it
= Business email compromise is a trick on people. Checking through another, known channel stops it.
? A criminal sets up free wifi called "Airport_Guest" and reads what travelers send. Which attack is this?
+ A man in the middle attack through a false access point
- A brute force attack :: That tries many passwords
- Tailgating :: That's walking in behind someone
- SQL injection :: That's typing commands in a form
= The attacker sits between the user and the internet. A VPN and encrypted pages protect the data.
? Which fix best stops SQL injection for good?
+ Parameterized queries, so input is never run as a command
- A longer password for users :: The attack doesn't need a password
- Input checks in the browser only :: An attacker can skip the browser
- A daily backup :: It helps after harm, but doesn't stop the attack
= Parameterized queries keep data apart from the command. Checks on the server add another layer.
? What is the main difference between SQL injection and cross-site scripting?
+ Injection attacks the database. Scripting attacks other users' browsers
- Injection needs a stolen laptop :: It needs only a form that isn't checked
- Scripting works only on phones :: It works in any browser
- They're the same attack :: The target differs
= In SQL injection the server runs the attacker's command. In cross-site scripting, visitors' browsers run the script.
? Stolen files leave a company hidden inside the pixels of holiday photos. Which technique is this?
+ A covert channel
- A race condition :: That's about timing between two actions
- A buffer overflow :: That's too much data in memory
- A replay attack :: That's sending a recorded message again
= A covert channel moves data in a way that isn't meant for it, so normal checks don't see it.
? An attacker can't add new code to a program, so the attack links small pieces of the program's own code. What is this called?
+ A return-oriented attack
- Cross-site scripting :: That plants a script on a web page
- Mobile code :: That's code that travels and runs, such as a macro
- Social engineering :: That tricks people, not programs
= Return-oriented attacks reuse code that is already there. Memory protection and patches make it harder.
? Two clerks each approve the last $1,000 of a budget in the same second, and both go through. Which weakness is this?
+ A race condition
- A replay :: No old message was sent again
- A Trojan :: No harmful program is hidden
- An injection :: No command was typed in a form
= Both checks took place before either use. The system should lock the balance, or check and use it in one step.
? A new administrator account that nobody asked for shows up. Which stage of a cyberattack does this point to?
+ Maintaining access
- Reconnaissance :: At that stage the attacker is still outside
- Covering tracks :: That's deleting logs
- Gaining access :: The first entry has already happened
= Attackers leave a backdoor so that they can come back even if the first way in is closed.
? Which stage of an attack comes right after gaining access as a normal user?
+ Escalation of privileges
- Reconnaissance :: That comes first
- Covering tracks :: That comes at the end
- Lessons learned :: That's a stage of the response, not of the attack
= With only a normal user's rights the attacker can do little, so the next aim is administrator rights.
? An attacker moves from a clerk's laptop to the file server and copies 40 GB. Which stage is this, and what would have limited it?
+ Network exploitation, limited by segmentation
- Reconnaissance, limited by training :: The attacker is long past that
- Covering tracks, limited by backups :: No logs are being deleted here
- Gaining access, limited by a visitor badge :: Entry has already been gained
= Sideways, or lateral, moves are easy on a flat network. Separate zones keep an attacker in one part.
? The logs from the night of an attack are empty. Which stage is this, and which control would have helped?
+ Covering tracks. Logs sent to a separate, protected server
- Maintaining access. A stronger door :: Empty logs aren't a way back in
- Escalation. A faster network :: Neither fits the empty logs
- Reconnaissance. Fewer job posts :: That's the first stage
= Attackers delete proof. If logs are copied at once to a place they can't reach, the proof stays.
? What is the best order of these attack stages?
+ Reconnaissance, gaining access, escalation, maintaining access, exploitation, covering tracks
- Gaining access, reconnaissance, covering tracks, escalation, exploitation, maintaining access :: Study comes before entry
- Escalation, gaining access, exploitation, reconnaissance, covering tracks, maintaining access :: Nobody can raise rights before entry
- Covering tracks, exploitation, escalation, gaining access, maintaining access, reconnaissance :: This is close to backwards
= Study, enter, rise, stay, take, hide.
? A company removes staff names and software details from its job posts. Which attack stage does this make harder?
+ Reconnaissance
- Covering tracks :: That's about logs
- Escalation :: That's about rights inside the system
- Maintaining access :: That's about backdoors
= Less public detail gives an attacker less to plan with.
? Attackers were in a network for 90 days before anyone noticed. Which kind of control would shorten this stage most?
+ Better detection, such as monitored logs and alerts
- A thicker office door :: They came through the network
- A longer retention policy :: It keeps data longer, but finds nothing
- Cheaper insurance :: It has no effect on the attackers
= Time unseen is called dwell time. Detection cuts it and so limits the harm at the later stages.
? A cloud storage folder with customer files can be opened by anyone with the link. Whose mistake is this most likely?
+ The customer's, through a wrong setting
- The cloud provider's, through a weak building :: No one entered the building
- The customers' own, for sharing data :: They didn't set up the folder
- No one's, as clouds are always public :: Access is a setting
= Misconfigured storage is a very common cause of cloud leaks. Access settings are always the customer's duty.
? What should be done first with a new smart camera?
+ Change its default password
- Connect it to the finance network :: Smart devices belong on their own network
- Turn off its updates :: Updates fix holes
- Post its address so staff can watch :: That invites attackers
= Lists of default passwords are public. Change it, update the device, and keep it on a separate network.
? A sales manager's phone with client emails is stolen. Which mobile control limits the harm most?
+ Encryption and remote wipe through device management
- A bright phone case :: It doesn't protect data
- A larger data plan :: It has no effect
- A yearly inventory :: It shows the loss too late
= Mobile device management can force a lock and encryption, and wipe the phone from afar.
? A heating firm can log in to a store chain's network from home with one shared password. Which steps reduce this vendor risk best?
+ Own logins with multi-factor, access only to heating systems, only when needed
- A longer shared password :: No one knows who used it, and it still opens too much
- A yearly thank-you letter :: It isn't a control
- Access to the full network so repairs are faster :: That makes it worse
= A vendor's weak login becomes your weak door. Limit who, what and when, and check the vendor.
? Which risk is typical of on-premise systems rather than of SaaS?
+ The company's own staff fail to patch the servers
- The provider goes out of business :: That's a cloud risk
- Data shares a machine with other customers :: That's a cloud risk
- The contract makes it hard to leave :: That's lock-in, a cloud risk
= On your own site, you guard the room, the hardware and the patches.
? In security terms, what is an unpatched server?
+ A vulnerability
- A threat :: A threat is what could use the weak spot
- An asset loss :: Nothing has been lost yet
- A risk response :: That's an answer to a risk
= The weak spot is the vulnerability. An attacker who may use it is the threat. Risk needs both.
? What is the "threat landscape"?
+ All the threats that an organization faces at a given time
- A map of the office :: It has nothing to do with the building
- The list of the company's assets :: That's an inventory
- One attack from start to end :: That's described by the attack stages
= The landscape changes as attackers, tools and the business change, so it must be looked at again.
? When is threat modeling most useful?
+ In the design phase, and again after big changes
- Only after a breach :: Then the harm is done
- Only when the auditor asks :: It's a tool for builders
- Once, at the founding of the company :: Threats change
= It's cheapest to fix a weak spot on paper, before anything is built.
? In the STRIDE threat model, a user denies having sent an order, and no record proves it. Which threat is this?
+ Repudiation
- Spoofing :: That's pretending to be someone else
- Tampering :: That's changing data
- Elevation of privilege :: That's gaining more rights
= Repudiation means "I didn't do it". Logs and digital signatures answer it.
? A warehouse system is worth $600,000. A fire would destroy 30%, and is expected once in 20 years. What is the annual loss expected from this threat?
+ $9,000
- $180,000 :: That's the loss from one fire
- $30,000 :: This leaves out the 30%
- $3,600,000 :: This multiplies by 20 instead of dividing
= 600,000 x 30% = 180,000 for one event. Once in 20 years: 180,000 / 20 = $9,000 a year.
? A tool costs $12,000 a year and cuts the expected annual loss from $50,000 to $15,000. What is its net yearly benefit against this threat?
+ $23,000
- $35,000 :: This leaves out the tool's cost
- $38,000 :: This takes the cost from the old loss
- $3,000 :: This takes the cost from the loss that is left
= Loss avoided 35,000 - cost 12,000 = $23,000.
? A company stops storing birth dates, as the risk isn't worth it. Which risk response is this?
+ Avoid
- Accept :: Then it would keep them and live with the risk
- Share :: Then it would insure or outsource
- Reduce :: Then it would keep them under better protection
= Ending the activity removes the threat to it. That's avoidance.
? Which order fits threat modeling?
+ What do we have, what can go wrong, what do we do, did it work
- What did it cost, who is to blame, who pays :: That's after a breach
- Buy tools, then look for a use :: The tools should follow the threats
- Did it work, what do we have, who left :: Out of order, and not the right questions
= Start with the system and its assets, then the threats, the answers, and a check.
? Which threat to a payment site does the "D" in STRIDE stand for?
+ A flood of false requests that stops real customers
- A person who reads other customers' orders :: That's information disclosure
- An attacker who changes prices :: That's tampering
- A fake copy of a user's login :: That's spoofing
= D is denial of service, a threat to availability.
? Malware on one laptop spreads to every office in an hour. Which network protection was missing?
+ Segmentation
- A VPN :: It protects data on the way, but doesn't stop a spread inside
- A digital signature :: It proves who sent a message
- A backup :: It helps afterwards, but doesn't stop the spread
= Isolation and segmentation split a network, so trouble stays in one zone.
? A home worker connects through a VPN with an infected laptop. What does the VPN do about the infection?
+ Nothing. It protects the connection, not the device
- It removes the malware :: That's endpoint protection
- It blocks the laptop :: Only a device check would do that
- It tells the police :: No VPN does that
= A VPN is an encrypted tunnel. What enters at one end comes out at the other, so the endpoint must be checked too.
? Which wifi setup is the best for an office?
+ WPA3 with a separate network for guests
- WEP with a hidden name :: WEP was broken long ago, and hiding the name doesn't help much
- No password, but a sign on the wall :: Anyone nearby can join
- One network and password for staff and guests :: Guests can then reach office systems
= Use strong wireless encryption, change default settings and keep guests apart.
? What does a SIEM system do?
+ Collects logs from many systems and finds patterns
- Encrypts laptops :: That's disk encryption
- Gives each user a badge :: That's physical access
- Writes the security policy :: People do that
= Security information and event management joins log data, so that signs spread over many systems show up together.
? Fifteen alerts came from the intrusion detection system on Friday night. Staff first read them on Monday. What failed?
+ The response, as no one was watching the alerts
- The detection tool, as it sent no alert :: It sent fifteen
- The firewall rules :: Nothing shows this
- The design of the building :: It isn't involved
= A detective control works only if someone acts on it in time.
? What is the main difference between a vulnerability scan and a penetration test?
+ A scan lists known weak spots. A penetration test tries to use them
- A scan needs written permission from the attacker :: There's no such thing
- A penetration test is done by a tool alone :: It needs skilled people
- They are two names for one test :: The aim and the depth differ
= Scan often, as it's cheap and safe. Test yearly and after big changes, with written permission.
? In a "black box" penetration test, what do the testers know at the start?
+ Nothing about the inside of the systems
- All the source code :: That's a white box test
- Some logins and drawings :: That's a gray box test
- The results of the test :: Then there'd be no test
= A black box test acts like an outside attacker with no inside knowledge.
? A scan finds two weaknesses. A: score 9.6 on a lab machine with no network. B: score 7.8 on the public ordering site, already used by attackers. Which should be fixed first?
+ B, as it's exposed and in use by attackers
- A, as the score is higher :: Nobody can reach the machine
- Neither until the yearly test :: B is urgent
- Both at the end of the quarter :: B can't wait
= Ranking in vulnerability management uses the score, the exposure and the worth of the machine.
? A team scans each week and files the reports, but fixes nothing. What is this program missing?
+ Fixing and rechecking, the point of vulnerability management
- More scans per week :: More reports change nothing
- A thicker report :: Length doesn't fix a hole
- Fewer systems on the list :: That hides the problem
= The circle is find, rank, fix, check. Finding alone doesn't lower the risk.
? A weakness can't be fixed for six months, as the vendor is slow. What should be on file for this vulnerability?
+ Other controls used, a signed acceptance of the risk, and an end date
- Nothing, as it's the vendor's fault :: The risk is still the company's
- A promise that attackers won't notice :: No one can promise that
- The vendor's price list :: It says nothing about risk
= An exception needs a reason, a stand-in control, approval by the right person and a date to look again.
? Policy: critical vulnerabilities are fixed in 15 days. Of 50 tested, 41 were on time, 5 were late with an exception that the policy allows, and 4 were late with none. What is the deviation rate?
+ 8%
- 18% :: This counts the allowed exceptions as well
- 10% :: This counts only the allowed exceptions
- 82% :: That's the share fixed on time
= 4 / 50 = 8%. Allowed exceptions follow the policy, but check that they were signed in time.
? A company buys three antivirus products and calls it defense in depth. What is wrong?
+ They're the same kind of control, so they can fail in the same way
- Three is too few :: The number isn't the point
- Antivirus isn't a security control :: It is one
- Defense in depth is only for armies :: The idea came from there, but it's used in IT
= Layered security needs different kinds of controls: technical, physical and human, at different points.
? On a server, only programs on an approved list may run. What is this called?
+ Allowlisting (whitelisting)
- Blocklisting :: That blocks the known bad and lets all else run
- Segmentation :: That splits networks
- Single sign-on :: That's one login for many systems
= Only the known good may run. It's stricter than blocking the known bad, but takes more work.
? An administrator gets full rights for two hours to do one job, and then loses them. Which principle does this follow best?
+ Least privilege
- Need to know :: That's about seeing data, not about rights to act
- Defense in depth :: That's about many layers
- Non-repudiation :: That's about proving who acted
= Least privilege means only the rights needed, only for as long as needed.
? A general has the top clearance but no role in one project. May the general read its files under need to know?
+ No, rank alone isn't a reason
- Yes, as the clearance is high enough :: Clearance is needed, but isn't enough
- Yes, if no one is told :: Hiding it makes it worse
- Only on paper :: The form doesn't matter
= Need to know limits data to those whose task calls for it, whatever their rank.
? What does a technology acceptable use policy do?
+ Tells users what they may and may not do with company systems and data
- Sets prices for the company's products :: That's a sales matter
- Lists the steps to restore a server :: That's the recovery plan
- Describes the chart of accounts :: That's an accounting manual
= It covers allowed and forbidden use, data handling, monitoring, reporting and what happens if it's broken.
? A company fires a worker for private use of a laptop. The worker never saw the acceptable use policy. What is the gap?
+ No signed record that the worker read and accepted it
- The policy should have been secret :: Users must know it
- Private use can never be forbidden :: It can be limited by policy
- The laptop lacked encryption :: That isn't the point here
= Get a signature on joining and each year. Otherwise the policy is hard to enforce.
? What is the most important extra item in a policy for personal phones used at work (BYOD)?
+ The right to wipe company data, kept in a separate work area
- The color of the phone case :: It has no effect on risk
- A rule that the company owns all private photos :: Unfair, and against privacy law in many places
- A ban on screen locks :: Locks are what you want
= A separate work area lets the company remove its data on loss or on leaving, without touching private things.
? Under which phone plan does the company own the device but allow some private use?
+ COPE, company-owned and personally enabled
- BYOD :: The worker owns the device
- Zero trust :: That's a security model, not a phone plan
- RBAC :: That's a way to give rights
= With COPE the company has more control than with BYOD, as it owns the phone.
? 180 people have signed the acceptable use policy. HR lists 200 active staff. What should the auditor report?
+ 20 missing signatures, a 10% deviation
- No finding, as most have signed :: One in ten hasn't
- An 11% deviation :: 20 is divided by 200, not by 180
- A design flaw, as a policy exists :: The design is there. The operation has gaps
= 20 / 200 = 10%. Start from the staff list, not from the signed forms.
? Staff paste client data into a public AI chat tool. Which document should already cover this?
+ The acceptable use policy
- The disaster recovery plan :: That's for restoring systems
- The chart of accounts :: That's for bookkeeping
- The backup schedule :: That's for copies of data
= The policy should name which tools may be used and which data may never leave the company.
? What should a user do first under a typical mobile device policy when a work phone is lost?
+ Report it at once so it can be locked and wiped
- Wait a week in case it turns up :: The data is open all that time
- Buy a new one and say nothing :: The company can't act
- Post the phone number online :: That helps thieves
= Fast reporting is the key point. The policy must say whom to call, at any hour.
? After an attack, the team restores clean data from backup. Which kind of control is this?
+ Corrective
- Preventive :: That acts before the attack
- Detective :: That finds the attack
- Deterrent :: That puts people off trying
= Corrective controls limit the harm and bring things back.
? Which set has one preventive, one detective and one corrective control, in that order?
+ Multi-factor login, log review, restoring a backup
- Log review, multi-factor login, training :: Log review is detective, not preventive
- Restoring a backup, a firewall, an alarm :: Restoring is corrective
- A firewall, hardening, training :: All three are preventive
= Prevent the attack, detect what got through, then correct the harm.
? Management knows phishing is the top risk but spends its money on new door locks. Which COSO link is broken?
+ Control activities don't answer the risks that were assessed
- There's no control environment at all :: Nothing says so
- Monitoring found too many exceptions :: No monitoring is described
- Information reached the wrong customer :: No such event is described
= Under COSO, control activities are chosen to bring the assessed risks down to an acceptable level.
? In COSO terms, alerts about attacks reach only a mailbox that nobody reads. Which part is weak?
+ Information and communication
- Risk assessment :: The risks may have been assessed well
- Control environment :: That's about tone, structure and responsibility
- None, as alerts are being sent :: No one receives them
= Good information must reach the person who can act, in time.
? A company can't switch on multi-factor login for an old system, so it allows access only from one locked room, with a camera. Which kind of control is this?
+ Compensating
- Corrective :: Nothing is being repaired
- Redundant :: It isn't a second copy of the same control
- Application :: It's a physical control around the system
= A compensating control stands in when the normal one isn't possible, and must reduce the same risk.
? An antivirus tool finds an infected file and moves it to a safe area. Which control type is the second step?
+ Corrective
- Preventive :: The file already got in
- Detective :: Finding it was the detective step
- Directive :: That's a rule or instruction
= One tool can have several roles. Finding the file is detective. Putting it in quarantine is corrective.
? What does COSO's Enterprise Risk Management framework add to a cyber program?
+ It links cyber risk to strategy and to how much risk the firm will take
- It gives a list of firewall settings :: It isn't technical
- It replaces the internal control framework :: Both are used
- It sets fines for breaches :: COSO has no fines
= ERM starts from the goals: which risks are worth taking to reach them, and who watches over it.
? A login asks for a password and then for a PIN. How many factors is this?
+ One
- Two :: Both are something you know
- Three :: There are only two steps, of one kind
- None :: A password is a factor
= Multi-factor authentication needs two different kinds: know, have, are.
? What is the main risk of single sign-on, and what reduces it?
+ One stolen login opens all systems. Multi-factor login reduces it
- Users must remember more passwords. Notes reduce it :: They remember fewer
- Logs are lost. Backups reduce it :: Logs aren't lost
- It works only with fingerprints. Cards reduce it :: It works with many kinds of proof
= Single sign-on is easy and gives one place to switch off a leaver. But that one login must be well guarded.
? A fingerprint reader let in 4 of 20,000 strangers. Which error is this, and what is the rate?
+ False acceptance, 0.02%
- False rejection, 0.02% :: That's when the right person is kept out
- False acceptance, 0.2% :: 4 / 20,000 is 0.0002, or 0.02%
- False rejection, 2% :: Both the kind and the sum are wrong
= Letting a stranger in is a false acceptance, the more dangerous biometric error.
? Which login method best resists phishing?
+ A security key or passkey tied to the real site
- A long password :: It can be typed into a false page
- A code by text message :: It can be typed into a false page too
- A security question :: Answers can be guessed or tricked out of people
= A security key checks the site's address itself, so a false page gets nothing.
? Doctors may open patient files only for their own patients, on hospital devices, during a shift. Which model of access control is this?
+ Attribute-based
- Discretionary :: The owner of the file would decide
- Mandatory :: Labels and clearances would decide
- Role-based alone :: Role is one part, but here device, time and patient count too
= Attribute-based control looks at conditions such as who, what, where and when.
? A worker moves from payroll to sales. What should happen to the access rights?
+ Add the sales rights and remove the payroll rights
- Add the sales rights and leave the rest :: That's how privilege creep starts
- Close the account for good :: The person still works here
- Leave all as it was :: The person can't do the new job
= Movers are the most often missed. Old rights must go when new ones come.
? A leaver's last day was May 4. The login was closed on May 12, and the policy allows one day. What should the auditor do beyond noting the exception?
+ Check whether the login was used between May 4 and May 12
- Nothing more, as it's now closed :: Someone may have used it
- Ask the leaver to sign a new policy :: The person has left
- Close all accounts in that team :: No reason for that is given
= The delay shows a control that didn't work. The log shows whether harm followed.
? An auditor reads the policy, asks staff, watches the work and follows one item through. What is this called?
+ A walkthrough
- A penetration test :: That tries to break in
- A full test of operating effectiveness :: One item isn't enough for that
- A bridge letter :: That covers a gap between report dates
= A walkthrough shows how a process really works and lets you compare it with the policy.
? In a phishing simulation, 45 of 600 people clicked and 210 reported it. What are the two rates?
+ 7.5% clicked, 35% reported
- 35% clicked, 7.5% reported :: The two are switched
- 45% clicked, 21% reported :: Those are the numbers, not rates
- 7.5% clicked, 21.4% reported :: 45 is divided by 210 there, which isn't a report rate
= 45 / 600 = 7.5%, and 210 / 600 = 35%. Good training lowers the first and raises the second.
? Which is the best way to write up a finding on security training?
+ "Policy: 30 days. 3 of 40 new hires were trained after 41 to 66 days, since HR sends lists quarterly. Send them weekly."
- "Training is poor." :: No rule, facts, cause or fix
- "3 people were late." :: No rule, cause, effect or fix
- "Staff should try harder." :: No facts, and it doesn't treat the cause
= A good finding states the rule, what was found, the cause, the effect and a fix that treats the cause.
? Which evidence is the weakest when testing whether visitors are signed in?
+ Asking the guard if it's always done
- Watching the desk for an hour :: Better, though people act well when watched
- Looking at the visitor book for 25 days :: Direct written proof
- Comparing the book with badge records :: Two sources that support each other
= Inquiry alone is never enough. Combine it with watching, documents or doing it again.
? How should an awareness training program treat the people who release payments?
+ Give them extra training on payment fraud
- The same yearly video as all others, and no more :: Their risk is higher
- No training, as they're experienced :: They're the main target
- Training only after a loss :: Too late
= A good program is for all staff, with more for roles that attackers aim at.
? 30 people in a company need to exchange secrets in pairs with symmetric encryption. How many keys are needed?
+ 435
- 60 :: That's the number of keys with asymmetric encryption, 2 for each person
- 900 :: That's 30 x 30, which counts each pair twice and adds people paired with themselves
- 30 :: One key each isn't enough for every pair
= 30 x 29 / 2 = 435. That is why asymmetric keys are used to share symmetric ones.
? A file's hash is the same before and after a transfer. What does this prove?
+ The file didn't change
- No one read the file :: A hash doesn't hide anything
- The file came from the right person :: That needs a digital signature
- The file is free of errors made by its author :: It only shows that it's the same as before
= A hash proves integrity, not secrecy and not origin.
? Which statement about encrypted data is right?
+ If the key is stolen with the data, the encryption gives no protection
- Encrypted data can't be deleted :: It can
- Encryption proves who sent the file :: That's a signature
- Encryption in transit also protects the disk :: At rest needs its own encryption
= Keep keys apart from the data, limit who holds them and change them.
#+ isc-6
? A company's secret price list for a merger leaks. No people are named. Which is broken?
+ Confidentiality only
- Privacy only :: Privacy is about data on people
- Both :: No personal data is involved
- Neither :: A secret got out
= Confidentiality covers any information that was promised to be kept secret.
? A gym uses members' health answers to sell them insurance, without asking. Nothing leaks. Which is broken?
+ Privacy
- Confidentiality :: Nothing got out
- Availability :: The system was up
- None, as the data stayed inside :: Use for another purpose is a privacy problem
= Privacy covers how personal data is collected, used, kept, shared and destroyed, not only leaks.
? Which right belongs to privacy and not to confidentiality?
+ A person's right to see and correct their own data
- A business partner's right under a secrecy contract :: That's confidentiality
- A firm's right to protect its source code :: That's confidentiality
- A bank's right to label a memo "restricted" :: That's confidentiality
= Privacy gives rights to the person. Confidentiality comes from agreements about secret information.
? Which set of facts is personal data, even with no name?
+ Birth date, zip code and job title together
- Total sales by region :: No person can be found
- The price of a product :: It isn't about a person
- The number of visitors to a site in May :: A total for a large group
= Facts that point to one person when put together are personal information too, so privacy rules apply.
? Which confidentiality step comes first?
+ Find and label the confidential data
- Shred all paper :: You'd destroy things you need
- Encrypt every file with the same key :: Labels should drive the protection
- Buy insurance :: It shares the cost, but protects no data
= Labels such as public, internal, confidential and restricted decide which controls apply.
? A payment system swaps each card number for a random value. The real number sits in a guarded vault. What is this, and what does a thief get?
+ Tokenization, and a useless value
- Hashing, and the real number :: A hash can't be turned back either
- Masking, and the vault's key :: Masking hides digits on the screen
- Encryption, and data that opens with math :: A token has no math link to the number
= A token has no value outside the vault.
? A data loss prevention tool blocks nothing in its first month and only records. Why is this a good way to start?
+ To tune the rules before they stop real work
- The tool can't block at all :: It can, once it's switched on
- Laws forbid blocking :: No such general rule exists
- To save the cost of storage :: Recording uses more storage
= DLP rules that are too strict stop honest work. Watch first, tune, then block.
? Why can data loss prevention fail even with a good tool?
+ Sensitive files were never labeled
- It can only read email in English :: Tools handle many languages
- It always stops every photo of a screen :: It can't see a photo made with a phone
- It deletes the backups :: That isn't what it does
= A DLP tool looks for patterns and labels. If data isn't classified, much of it goes unseen.
? A research file has names removed and replaced with codes. The code list is kept in another office. What is the data?
+ Pseudonymous, so still personal data
- Anonymous, so outside privacy law :: People can still be found through the list
- Encrypted, so public :: No encryption is described, and it wouldn't make it public
- Tokenized, so worthless to everyone :: The holder of the list can link it back
= Data is anonymous only if no one can link it back to a person.
? A listed company finds an attack on Tuesday, June 9 and decides on Friday, June 12 that it's material. There are no holidays. When is the Form 8-K due?
+ Thursday, June 18
- Monday, June 15 :: That counts from the day of discovery
- Tuesday, June 16 :: This counts the weekend as business days
- Wednesday, June 17 :: This counts the day of the decision as day one
= Four business days after the decision: Mon 15, Tue 16, Wed 17, Thu 18.
? Which cost of a data breach does first-party cyber insurance usually cover?
+ The company's own lost income while systems are down
- A customer's lawsuit against the company :: That's third-party coverage
- The harm to the company's name for years :: Hard to measure, and rarely covered in full
- The cost of controls it should have had :: Insurance doesn't pay for upgrades as a rule
= First-party coverage pays for your own loss. Third-party coverage pays for claims by others.
? A breach costs $400,000 in own losses and $700,000 in customers' claims. The cyber policy covers both, with a $100,000 deductible and a limit of $900,000. What does the insurer pay?
+ $900,000
- $1,000,000 :: That's above the limit
- $1,100,000 :: That's the loss with no deductible or limit
- $800,000 :: Here the deductible is taken from the limit, not from the loss
= Loss 1,100,000 - deductible 100,000 = 1,000,000, but the limit is 900,000.
? On its insurance form a firm said that all users had multi-factor login. After a breach the insurer finds that this wasn't true. What is the likely result?
+ The insurer may refuse to pay
- The insurer pays double :: No policy does this
- The firm must pay the insurer's staff :: Not a normal term
- Nothing, as forms aren't read :: They're part of the contract
= Coverage rests on true answers and on keeping the promised controls in place.
? Which is a direct financial effect of a data breach?
+ Fees for lawyers and investigators
- Staff can't log in for two days :: That's operational
- Orders are processed by hand :: That's operational
- A supplier cuts the data link for safety :: That's operational
= Financial effects are money spent or lost. Operational effects are work that stops or slows. One often leads to the other.
? Does cyber insurance prevent breaches?
+ No, it only shares the money loss
- Yes, attackers avoid insured firms :: They don't know or don't care
- Yes, if the premium is high :: The price doesn't stop anyone
- No, and it's of no use at all :: It can pay for much of the loss
= Insurance is risk sharing. Prevention, detection and response are still needed.
? A form for a newsletter asks for name, email, birth date and home address. Which change fits privacy principles best?
+ Ask only for the email, and perhaps a name
- Add a field for the tax number :: Even more data that isn't needed
- Keep all fields and store them for good :: This adds a retention problem
- Keep all fields, but make the page prettier :: The look isn't the problem
= Collect only what the purpose needs. Data you never collect can't be lost.
? How should a firm send tax returns to clients?
+ Through a secure portal or an encrypted transfer
- As plain email attachments :: Anyone on the way could read them
- By a public link :: Anyone with the link could open it
- On an unencrypted USB stick by mail :: It can be lost and read
= Confidential data must be protected in transit, and the receiver must be the right one.
? A customer asked to have her data deleted. It's gone from the main system, but the marketing vendor still has it. What is the problem?
+ The process has no step for copies held by vendors
- None, as the main system is clean :: The request covers all copies
- The customer should have asked the vendor :: The company answers for its vendors
- The data should have been archived instead :: She asked for deletion
= Deletion must reach copies, backups where possible, and vendors. A missing step is a design problem.
? 50 deletion requests were tested. 43 were done in time, 4 were late and 3 were never done. What is the deviation rate for this privacy control?
+ 14%
- 8% :: This counts only the late ones
- 6% :: This counts only those never done
- 86% :: That's the share done in time
= Late and missing both break the policy: (4 + 3) / 50 = 14%.
? In one day a company has 900,000 log entries, 120 alerts, and 2 cases in which malware ran. In one of these, customer files were copied. How many incidents and breaches?
+ 2 incidents, 1 breach
- 120 incidents, 2 breaches :: An alert isn't an incident until it's found to be harmful
- 900,000 incidents, 1 breach :: Those are events
- 1 incident, 2 breaches :: The breach is one of the two incidents
= Events are all that is seen. Incidents harm or threaten. A breach is an incident in which data was taken or seen.
? What is the right order in incident response?
+ Detect, contain, eradicate, recover
- Eradicate, detect, recover, contain :: You must find it before you can remove it
- Recover, contain, detect, eradicate :: Restoring first would infect the new copy
- Contain, recover, eradicate, detect :: Finding comes first, and removing comes before restoring
= Prepare, detect, contain, eradicate, recover, then learn.
? Why shouldn't staff wipe an infected computer at once?
+ Evidence would be lost
- Wiping takes too long :: Time isn't the main reason
- The user would lose the desktop picture :: Not a real concern
- Malware can't be wiped :: It mostly can
= Isolate first and keep the evidence. Then remove the cause and rebuild.
? An incident plan calls for a review meeting within 14 days after each serious case. For 3 of 8 cases there's no record of one. What should the auditor report?
+ A deviation in 3 of 8 cases for the lessons-learned step
- No deviation, as all 8 incidents were fixed :: The plan asks for the meeting too
- That the plan has no such step :: It does. It wasn't followed
- That 5 cases failed :: Those 5 were in order
= Compare each case with the plan: times, people, papers and steps.
? Why should the contact list in an incident response plan also be on paper?
+ The systems that hold it may be down
- Paper can't be lost :: It can
- Attackers prefer digital lists :: Not the main point
- The law bans digital lists :: It doesn't
= If ransomware locks the network, a plan that exists only on the network is of no use.
#+ isc-7
? What does the "A1" group in the Trust Services Criteria cover?
+ Availability
- Access control :: That's CC6, in the common criteria
- Accuracy of processing :: That's in processing integrity, PI1
- Assertions :: Those aren't a criteria group
= Categories other than security have their own extra criteria: A1, PI1, C1 and P1 to P8.
? A SOC 2 covers security and confidentiality. Which criteria apply?
+ The common criteria and C1
- C1 alone :: The common criteria are always needed
- The common criteria alone :: That covers security only
- All five categories :: Only those chosen are covered
= Security = common criteria. Each other category adds its own criteria to them.
? Which common criteria group covers logical and physical access?
+ CC6
- CC1 :: That's the control environment
- CC3 :: That's risk assessment
- CC8 :: That's change management
= CC6 is access, CC7 system operations, CC8 change management and CC9 risk mitigation.
? What may a practitioner report on with the Trust Services Criteria?
+ A system, a whole entity, a unit or a function, for one or more categories
- Only a public company's income statement :: That's a financial statement audit
- Only cloud providers :: Any kind of organization can be covered
- Only the security category :: Any of the five can be covered
= The criteria are used in SOC 2, SOC 3, SOC for Cybersecurity and other examinations.
? "Our service answers 95% of tickets within one hour." The firm needs a night team to do this. Which is the commitment and which is the system requirement?
+ The answer time is the commitment. The night team is the requirement
- The night team is the commitment :: Customers were promised the time, not the team
- Both are commitments :: Only one was promised to customers
- Neither, as tickets aren't part of a system :: Support can be part of the service
= A commitment is a promise to users. A requirement is what the system needs in order to keep it.
? Which commitment is written so that it can be tested?
+ "Customer data is encrypted at rest"
- "We take safety very seriously" :: There's nothing to measure
- "Our team is the best in the field" :: That's an advertisement
- "We try to answer quickly" :: No time is given
= A clear service commitment has a fact that a test can prove or disprove.
? A SOC 1 Type 1 assertion by management does NOT include which statement?
+ That controls worked effectively through the period
- That the description is fairly presented :: It's included
- That controls were suitably designed :: It's included
- The date to which it applies :: It's included, as Type 1 is as of a date
= Whether controls worked is part of a Type 2 assertion only.
? Against which measure does management of a payroll processor assert on its SOC 1 controls?
+ The control objectives it has set
- The Trust Services Criteria :: Those are used in SOC 2 and SOC 3
- The NIST tiers :: Those rate how mature risk work is
- The PCI DSS requirements :: Those are for card data
= SOC 1 uses control objectives linked to customers' financial reporting.
? Management says, "Our assertion rests on the tests that you, the service auditor, did." Why is this not acceptable?
+ Management needs its own reasonable basis for the assertion
- The auditor's tests are secret :: They're shown in a Type 2 report
- An assertion isn't needed :: It is
- Tests can't support any assertion :: They can, if they're management's own
= Management must have its own monitoring or tests. The auditor's work isn't part of the firm's controls.
? Management of a service organization won't give a written assertion at the start. What should the service auditor do?
+ Decline or withdraw, if law allows
- Write the assertion for management :: That would harm independence
- Issue an unmodified opinion and mention it :: There's no basis for the engagement
- Give a SOC 3 instead :: It needs an assertion too
= The assertion is a condition of the engagement. Without it the auditor withdraws when that is legally possible.
? What does management assert in a SOC 3 engagement?
+ That controls were effective in giving reasonable assurance that its commitments were met
- That each customer is satisfied :: That's not a control matter
- That its financial statements are fair :: That's not the subject
- That no incident will happen next year :: No one can promise that
= The SOC 3 assertion is about effective controls, with no detailed description or test results.
? A CPA firm examines a payroll service. One of the service's 600 customers employs the partner's sister. Is independence harmed?
+ No, as the customer isn't the subject of the engagement
- Yes, the auditor must be independent of all customers :: That's not required
- Yes, unless the sister leaves her job :: Her job has no link to the service firm
- No, as independence isn't needed in SOC work :: It is needed, from the service organization
= The service auditor must be independent of the responsible parties: the service organization and, with the inclusive method, the subservice organization.
? A service organization asks that the report leave out its new data center "because it has problems". How should the auditor see this when deciding to accept?
+ As a scope that could mislead readers, so it isn't appropriate
- As normal, since clients choose any scope they like :: The scope must make sense for the readers
- As a reason to charge more and go on :: A fee doesn't cure it
- As proof that the opinion will be adverse :: No testing was done yet
= Before accepting, check that the scope is reasonable and not chosen to hide trouble.
? How is materiality mostly judged in a SOC 2 engagement?
+ By professional judgment on what report users need
- As 5% of the service firm's net income :: Income isn't the subject
- As a dollar amount set by each customer :: The report serves many users
- It isn't used :: It's used for the description, the design and the operation
= There's no money amount to measure. Look at the kind of control, the size of the deviation and its effect on users.
? One of 40 tests failed: an administrator read client files and deleted the log. Why might this single deviation be material?
+ Its nature is serious, as it was on purpose and hidden
- 1 of 40 is over 5% :: It's 2.5%
- Every exception is material :: Many are not
- Logs are always material :: It depends on the facts
= Materiality has two sides: how many and what kind. Intent and hiding weigh heavily.
? Does a service auditor set materiality for the customers' financial statements?
+ No, that's for the auditors of the customers
- Yes, for each customer in turn :: The service auditor doesn't know their figures
- Yes, but only in a Type 2 report :: Not in any type
- No, because materiality is never used in SOC 1 :: It's used, but for controls and the description
= In SOC 1, materiality looks at the common needs of many user entities and their auditors.
? A small exception isn't material to the opinion. What happens to it in a Type 2 report?
+ It's still listed in the results of tests
- It's left out :: Readers see all exceptions found in tests of controls
- It makes the opinion qualified :: Only if the objective or criterion isn't met
- It's moved to the unaudited section :: Results belong with the tests
= Materiality decides the opinion, not whether an exception is shown.
? When is a gap in the system description material?
+ When it could change what readers decide
- When it's longer than one page :: Length isn't the test
- Only when it involves money :: Descriptions deal with much more
- Whenever one reader asks for more detail :: The needs of the wide range of users count
= Think of the broad group of report users and what they rely on.
? When should the service auditor consider materiality?
+ In planning, during the work and when weighing results
- Only after the report is issued :: Too late to be of use
- Only when management asks for it :: It's the auditor's judgment
- Once at the start, and never changed :: New facts may change it
= Materiality guides the plan and is looked at again when facts change.
? In a SOC 2, 3 of 60 changes lacked approval. What must the auditor weigh to judge if this is material?
+ The tolerable rate, the cause and other controls that cover the risk
- Only the number 3 :: The number alone says little
- The price of the software :: It isn't linked to the control
- The size of the audit team :: It has no effect
= Both amount and kind count: 5% against the rate you accept, why it happened and what else protects.
? A service firm bought a rival in June. Its last risk assessment is from February. What is the deficiency?
+ A major change wasn't followed by a new look at risk
- The purchase should have been forbidden :: Buying is a business choice
- Risk assessment is the auditor's job :: The service firm must do its own
- February is too early in any year :: The month doesn't matter, the change does
= Criterion CC3 asks a firm to find and assess changes that could affect its controls.
? How do the two risk assessments in a SOC engagement differ?
+ The firm looks at risks to its commitments. The auditor looks at the risk of a material error in the subject
- They're the same document :: They have different owners and aims
- The auditor's comes first and guides the firm :: The firm's is part of its own system
- Only the auditor needs one :: Both do
= The firm uses its own to design controls. The auditor uses the other to design tests.
? The service auditor finds a new system, much manual work and last year's exceptions. How should tests change?
+ More and stronger evidence for those areas
- Fewer tests, as problems are already known :: More risk needs more work
- The same tests as last year :: The risk has changed
- Inquiry only :: That's the weakest evidence
= Higher assessed risk leads to larger samples, better evidence and more work close to the period end.
? How should a service auditor use the work of internal audit in assessing risk and testing?
+ Read its reports, check its skill and objectivity, and keep all judgment
- Copy its conclusion as the opinion :: The auditor owns the opinion alone
- Ignore it :: Its reports help to find risk
- Name internal audit in the opinion to share responsibility :: Responsibility isn't shared
= Internal audit's work can help, but the service auditor keeps full responsibility.
? A software firm lists a help page for reporting failures. The auditor sends a test report and gets no answer in two weeks. What does this show?
+ The channel is designed, but doesn't work in practice
- Nothing, as a page exists :: The page alone doesn't solve a complaint
- A breach of confidentiality :: Nothing leaked
- A subsequent event :: It took place during the tests
= To understand how users report incidents and complaints, follow a few reports through to the answer.
? Where are the boundaries of a payroll service's system in a SOC 2?
+ From the arrival of customer data to the delivery of results, with the people and systems used
- Every building the company owns :: Only what delivers the service
- The customers' own networks :: Those lie outside
- Only the main server :: People, procedures, data and software count too
= The boundary takes in the infrastructure, software, people, procedures and data that deliver the service.
? A payroll firm checks every tax table from a data supplier against the official one before use. Is the supplier a subservice organization?
+ No, the firm's own controls are enough without the supplier's
- Yes, as every supplier is one :: Only those whose controls are needed
- Yes, as tax tables are important :: Importance alone isn't the test
- No, because the supplier is small :: Size isn't the test either
= The test is whether the vendor's controls, together with the firm's, are needed to meet the criteria or objectives.
? A subservice organization's SOC report covers October to September. The service organization's year ends December 31. What can fill the last three months?
+ A bridge letter from the subservice organization's management, and own monitoring
- The auditor's opinion of last year :: It says nothing on these months
- Nothing is needed :: Three months are not covered
- The customer's bank statement :: It isn't linked to the vendor's controls
= A bridge letter is management's word and isn't audited, so other monitoring should support it.
? When is the inclusive method the better choice for a subservice organization?
+ When the vendor has no SOC report and agrees to take part
- When the vendor refuses an assertion :: Then the inclusive method isn't possible
- When the vendor is a giant cloud firm with its own SOC 2 :: Carve-out is normal there
- When the service firm wants less work :: The inclusive method takes more work
= The inclusive method needs the vendor's assertion, its written statements, and tests of its controls.
? Does the carve-out method by itself lead to a qualified opinion?
+ No, the report just states what's excluded
- Yes, it's always a scope limitation :: It's an accepted way of reporting
- Yes, if there are two vendors :: The number doesn't matter
- No, because the vendor's controls were tested :: They weren't
= The scope paragraph and the opinion name the carve-out and the assumed controls of the subservice organization.
? What belongs in a SOC 2 system description but not in a typical SOC 1 description?
+ Principal service commitments and system requirements
- Control objectives :: Those are in SOC 1
- The name of the service :: Both have it
- The use of subservice organizations :: Both have it
= The SOC 2 description criteria ask for the main commitments and requirements, since controls are judged against them.
? The description says "two people approve each change". The walkthrough shows one. What should the auditor do first?
+ Ask management to correct the description
- Issue an adverse opinion at once :: Management can still correct it
- Change the description without telling management :: It belongs to management
- Ignore it, since the design is good :: The description would be wrong
= If management won't correct a material misstatement in the description, the opinion is modified.
? A two-day outage from an attack hit all customers in the period. The description doesn't mention it. What is this?
+ A material omission under the description criteria
- Acceptable, as descriptions cover only good news :: Significant incidents must be included
- A matter for next year's report :: It took place in this period
- A user entity control :: It's an incident at the service firm
= SOC 2 descriptions must include incidents that came from failed controls or led to a significant failure of the commitments.
? Which five parts make up the system in a SOC 2 description?
+ Infrastructure, software, people, procedures and data
- Security, availability, integrity, confidentiality and privacy :: Those are the trust services categories
- Govern, identify, protect, detect and respond :: Those are NIST functions
- Assets, liabilities, equity, revenue and expense :: Those are parts of financial statements
= Learn the five as the makeup of a system: infrastructure, software, people, procedures, data.
? Management adds its plans for next year to the end of a SOC 2 report. How are they treated?
+ As other information that the auditor didn't examine, marked as such
- As part of the auditor's opinion :: Plans can't be tested yet
- They must be removed in every case :: They may stay if they're marked
- As a control test :: Nothing was tested
= The auditor reads other information for conflicts with the report, but gives no opinion on it.
? A SOC 2 description lists "Customers must check that our servers are patched" as a user control. What is wrong?
+ It's the service firm's own control, which customers can't do
- Nothing, all controls may be passed on :: Only those that belong to the customer's side
- It should be a subservice control :: No vendor is mentioned
- It should be in the opinion paragraph as an exception :: It isn't a test result
= A complementary user entity control must be something the customer can and should do.
? A clean SOC 1 Type 2 report lists "user entities approve hours before sending." The client sends hours no one approved. What can the client's auditor conclude?
+ The payroll controls can't be fully relied on for this client
- The report is wrong :: The report stated the assumption clearly
- The clean report covers the client's side too :: User controls weren't tested
- The service auditor must withdraw :: The gap is at the client
= The service firm's controls work only together with the complementary user entity controls.
? Management's representation letter is dated January 20. The service auditor's report is dated February 6. What is the problem?
+ The letter doesn't cover the time up to the report date
- The letter is too new :: It's too old
- Nothing, if they're in the same quarter :: The dates should be the same
- The letter should come from the customers :: It comes from the service firm's management
= Written representations are dated as of the date of the report.
? With the inclusive method, who gives written representations?
+ Both the service organization and the subservice organization
- The service organization only :: That's enough only with carve-out
- The customers of both :: They aren't responsible parties
- Nobody :: Representations are always required
= Both are responsible for controls in the report, so both sign an assertion and written representations.
? The period ended June 30. On July 15, before the report date, the auditor learns that a stolen login was used from April on. What does this affect?
+ The results and possibly the opinion for the period
- Nothing, as it was found after June 30 :: The weakness was there in the period
- Only next year's report :: April to June is in this one
- Only the bridge letter :: The report isn't issued yet
= Ask when the weakness was there, not when it was found. This one was there within the period.
? After the period end but before the report date, a flood destroys the service firm's main site. Controls had worked well. What is the right step?
+ Ask management to disclose this subsequent event
- Change the test results for the period :: The controls worked in the period
- Issue an adverse opinion :: The flood doesn't change the past
- Say nothing, as it's outside the period :: Readers would be misled
= A new and significant event is disclosed, so that readers aren't misled. It doesn't alter how controls worked before.
? What must a service auditor do about subsequent events up to the report date?
+ Ask management and look for signs of them
- Test all controls again for that time :: The tests cover the period
- Nothing, unless a customer calls :: There's a duty to ask
- Wait a year before signing :: Not required
= Ask, read minutes, incident lists and internal audit reports, and get it in the representation letter.
? Three months after the report date, the service auditor learns by chance of fraud that was hidden during the period. Users still rely on the report. What comes first?
+ Discuss it with management and find out if the report would have changed
- Nothing, as the report is final :: The auditor must act on facts that would have changed it
- Post the fraud on social media :: Confidentiality rules apply
- Wait for the next yearly report :: Users are relying on this one now
= For subsequently discovered facts, ask if they were there at the report date, if they'd have changed the report, and if people still use it.
? After the report date, does the service auditor have to keep looking for new facts?
+ No, but must act on those that become known
- Yes, each month :: No duty to search exists
- No, and may ignore any that appear :: Facts that would have changed the report need action
- Yes, until all customers have left :: There's no such rule
= The duty to look ends on the report date. The duty to respond doesn't.
? A SOC 2 report must be revised for facts found later, but management won't tell the users. What should the auditor do?
+ Tell management that steps will be taken to stop reliance on the report, with legal advice
- Drop the matter :: Users would go on relying on a wrong report
- Issue the same report with a new date :: It would still be wrong
- Return the fee and forget it :: That doesn't protect the users
= If management won't act, the auditor takes steps to prevent further reliance, usually after talking to a lawyer.
? Which event after the period end shows a condition that existed during the period?
+ In July, proof that access reviews had been faked since March, for a period ending June 30
- A new product launched in August :: It's new
- A change of auditor for next year :: It has no link to controls in the period
- An earthquake in July :: It's a new event
= Facts that go back into the period change the results. New events after the period are only disclosed, if they matter.
? How should a tested control with a problem be written up in a Type 2 report?
+ "Inspected 25 of 190 access removals. For 2 of 25, access was removed after 6 and 11 days"
- "Works most of the time" :: No numbers and no test named
- "Control is satisfactory" :: That's a judgment, which belongs in the opinion
- "See management" :: It tells readers nothing
= State the test, the number tested, and the number and kind of exceptions. Give facts, not a verdict.
? An automatic control blocks payments over a limit. Change controls are good. How many payments of each kind are usually tested?
+ One
- 25 of each kind :: That's for controls done by people
- All of them :: Not needed
- None :: It must be shown to work at least once
= A program does the same thing each time, so one test of each kind is enough if changes to it are controlled.
? The backup restore plan had to be used "after a disaster", and no disaster took place in the period. What does the auditor report?
+ That the control didn't operate, so its operation couldn't be tested
- "No exceptions noted" :: That suggests that it was tested
- An exception :: Nothing went wrong
- A disclaimer on the whole report :: One idle control doesn't lead to that
= When a control had no chance to work in the period, say so plainly.
? Which cause leads to a disclaimer of opinion in a SOC 2?
+ The auditor can't get evidence for almost all areas
- Controls failed in almost all areas :: That's an adverse opinion
- One of 60 controls had two exceptions :: That may not change the opinion at all
- The carve-out method was used :: That alone changes nothing
= No evidence and pervasive: disclaimer. Bad evidence and pervasive: adverse.
? Shared administrator logins, no access reviews and no logs, in all systems. The evidence is clear. Which opinion fits?
+ Adverse
- Qualified :: The problem isn't limited to one area
- Disclaimer :: The auditor has the evidence
- Unmodified with a note :: Several criteria aren't met
= Material and pervasive failures, with proof, lead to an adverse opinion.
? A control isn't suitably designed to meet its criterion. Should the auditor test whether it worked?
+ No, it couldn't meet the criterion even if done each time
- Yes, with a larger sample :: More tests don't cure a weak design
- Yes, a good record cures the design :: It doesn't
- No, and it need not be reported :: The design problem must be reported
= Design comes first. A badly designed control can't meet the criterion.
? Which part of a SOC 2 Type 2 report isn't covered by the auditor's opinion?
+ Section 5, other information from management
- The system description :: The opinion covers it
- The design of controls :: The opinion covers it
- The operation of controls :: The opinion covers it in a Type 2
= Management's replies to exceptions and its plans are usually in the last section, marked as not examined.
? A client's year is the calendar year. The payroll firm's SOC 1 Type 2 covers November 1 to October 31. How many months of the client's year does it cover, and what about the rest?
+ 10 months. Get more evidence for November and December
- 12 months. Nothing more is needed :: The last two months of the client's year aren't covered
- 2 months. The report is of no use :: January to October are covered
- 10 months. Ignore the rest :: The gap needs a look
= Ask about changes, get a bridge letter or test the client's own controls for the gap.
? Which phrase is found in a SOC 1 Type 1 report but not in a Type 2?
+ "As of December 31"
- "Throughout the period January 1 to December 31" :: That's Type 2
- "Tests of controls and results" :: Those are in Type 2
- "Operated effectively" :: That's in the Type 2 opinion
= A Type 1 report speaks of one date. A Type 2 report speaks of a period.
`);
