/* More ISC questions, Area I: information systems and data management. Every wrong answer has its own reason. */
COURSE.add('ISC',String.raw`#+ isc-1
? Which server passes staff web requests on to the internet, hides their addresses and can block sites?
+ A proxy server
- A database server :: It stores and returns records
- A file server :: It shares documents inside the company
- A print server :: It lines up print jobs
= A proxy server stands in the middle. It asks for the page for the user, so the outside sees only the proxy, and it can filter.
? Payment approval is enforced in the payables application. Two IT staff can also edit the payment table directly in the database. What is the main concern?
+ The application control can be bypassed at a lower layer
- The application will run more slowly :: Speed isn't the control problem here
- The approval control has the wrong design in the application :: On the screen it works. The gap lies below it
- The server needs a new operating system :: Nothing points to the operating system
= Controls in an application rely on the layers under it. Direct changes in the database skip the approval, so that access must be limited and logged.
? What is the main security worry when 30 virtual servers run under one hypervisor?
+ A break-in to the hypervisor could expose all 30
- Virtual servers can't be backed up :: They can, often more easily than physical ones
- Each virtual server needs its own building :: They share one machine
- Virtual servers can't use passwords :: They work like any other server
= The hypervisor controls every machine on it. One failure or break-in there reaches all of them.
? Which device connects computers inside one local network by their hardware (MAC) addresses?
+ A switch
- A router :: It joins different networks by IP address
- A modem :: It turns signals from the provider into data
- A gateway :: It translates between networks with different rules
= A switch works at the data link layer and passes data to the right MAC address in the same network.
? Encryption and the format of data belong to which layer of the OSI model?
+ Presentation
- Physical :: That layer is cables and signals
- Session :: That layer opens and closes a talk between two programs
- Transport :: That layer delivers the pieces in order
= Layer 6, presentation, makes sure both sides read the data the same way, including encryption and compression.
? A developer needs a ready place to build and run an app, with no wish to manage an operating system. Which cloud model fits best?
+ PaaS
- IaaS :: Then the developer must install and patch the operating system
- SaaS :: That gives a finished application, not a place to build one
- A private data center :: Then the firm must run all of it
= Platform as a service gives the operating system and the tools. The customer brings the application and the data.
? A law firm must keep case files on equipment that no one else uses. It accepts a higher cost. Which cloud fits?
+ Private cloud
- Public cloud :: Its machines are shared among many customers
- Community cloud :: It's shared among several organizations
- Multi-cloud with two public providers :: Both would still be shared
= A private cloud serves one organization. It gives the most control and costs the most.
? Which is the clearest example of a hybrid cloud?
+ Private servers for client data, linked to a public cloud for busy days
- Three different public clouds :: That's multi-cloud, as all are public
- One SaaS product used in two countries :: It's still one public service
- Two offices that share one private cloud :: It's one private cloud
= Hybrid means two or more kinds of cloud, such as private and public, that work together.
? Under IaaS, attackers use a known flaw in the operating system of a rented server. Whose control failed?
+ The customer's patching
- The provider's patching :: The provider patches the operating system only in PaaS and SaaS
- The provider's building security :: No one entered the building
- No one's, as clouds can't be patched :: They can, and under IaaS the customer does it
= With IaaS the provider stops at the virtual machine. The operating system and everything above it belong to the customer.
? A company moves its ledger to a cloud provider. Which statement is right?
+ The work moves, but management stays responsible for the controls
- The provider becomes responsible for the financial statements :: They stay management's
- No controls are left for the company :: Access, settings and review stay with it
- COSO no longer applies :: Its five parts apply in the cloud too
= Outsourcing moves tasks, not responsibility. Management must still know, check and act.
? Which finding shows a weak control environment for cloud use, in COSO terms?
+ No one has been given the ownership of cloud decisions
- The provider had a one-hour outage :: That is an event, not the tone or structure at the top
- Encryption is turned on by default :: That's a good control activity
- The contract lasts three years :: The length alone shows no weakness
= The control environment is about oversight, structure and responsibility. If nobody owns the cloud, that part is weak.
? Teams buy cloud tools with company cards and don't tell IT. What is the main risk of this "shadow IT"?
+ Company data sits where no one checks access or backups
- The tools are always more expensive :: They may be cheap. Cost isn't the key risk
- The general ledger stops :: It isn't linked to those tools
- The company loses its ERP license :: Buying other tools has no effect on it
= You can't protect what you don't know you have. Unknown cloud tools escape access reviews, backup and contracts.
? In an ERP system, one sale entry updates stock, billing and the ledger. What is the related risk?
+ One wrong entry spreads to every module at once
- Data must be typed again in each module :: That is what an ERP removes
- No audit trail can be kept :: ERP systems log entries
- Each department has its own version of the data :: The database is shared
= One entry, many effects. That saves work, but input controls and access rights matter more.
? A supplier and a customer connect by EDI. Which control best shows that every order sent was received?
+ Automatic acknowledgments matched to orders sent
- A strong password on the customer's laptops :: That limits access. It doesn't prove receipt
- A yearly contract review :: It checks terms, not single orders
- Printing each order :: A print shows it was made, not that it arrived
= In electronic data interchange, the receiver's system sends back an acknowledgment. Matching it to what was sent finds lost orders.
? The billing system sends 860 invoices of $412,300 to the ledger. The ledger shows 860 and $411,400. What does this suggest?
+ An amount changed in the interface
- An invoice was lost :: Then the count would be 859
- An invoice was sent twice :: Then the count would be 861
- Nothing, as the counts agree :: The totals differ by $900
= The record count agrees, but the ledger total is $900 lower. So at least one invoice's amount was altered on the way.
? How could a company use the COSO framework for a blockchain that records shipments?
+ To assess risks such as lost keys and wrong entries, and design controls for them
- To prove that every entry is true :: No framework or chain can prove that
- To replace the audit of the ledger :: The audit is still needed
- To choose the fastest blockchain :: COSO is about control, not speed
= COSO helps find and answer the risks to reporting: who may write to the chain, who holds the keys, and how first entries are checked.
? Which system produces the records behind the daily sales entries in the general ledger?
+ The transaction processing system
- The management reporting system :: It turns results into reports for decisions
- The firewall :: It guards the network
- The disaster recovery site :: It's used only when the main site fails
= Transaction processing systems capture sales, purchases and pay as they happen, then pass them to the ledger.
? A robot (bot) logs in with a clerk's own user name to post journal entries. What is the best fix?
+ Give the bot its own login with only the rights it needs
- Let every clerk use the bot's password :: Then no one can tell who did what
- Give the bot administrator rights so it never stops :: Far more than the job needs
- Stop logging the bot, as it makes no mistakes :: Logs matter more when work is automatic
= A bot is a user. It needs its own identity, least privilege, an owner and a log.
? Which process is the worst fit for robotic process automation?
+ Judging whether a customer deserves a goodwill refund
- Downloading bank statements each morning :: Regular and rule-based, so a good fit
- Copying order data between two old systems :: Many copies and clear rules fit well
- Matching invoice numbers to purchase orders :: A simple rule, so a good fit
= Robots follow fixed rules. Work that needs judgment, or that changes each time, isn't a fit.
? The narrative says a supervisor approves each credit memo. In a walkthrough, the clerk uses the supervisor's saved login to approve them. What did the auditor find?
+ The real process differs from the document, and duties aren't split
- A good shortcut to add to the narrative :: It removes the control
- A design flaw only, as the narrative is wrong :: The narrative's design is fine. The practice isn't
- Nothing, as the system shows an approval :: The approval isn't the supervisor's own
= Compare the documented sequence with the real one. Here the same person makes and approves the credit memo.
? A company outsources payroll to save money. What must it still do?
+ Check the provider's controls and its own data sent
- Nothing, as the provider now bears the risk :: Management stays responsible for its payroll
- Recompute each pay slip by hand :: That would undo the saving. Checks can be targeted
- Take over the provider's payroll staff :: They work for the provider
= After outsourcing, read the SOC report, review the input and the results, and follow up on problems.
? Which edit check would stop a clerk from entering department code 7731 when no such department exists?
+ Validity check
- Limit check :: It tests if a number is above or below a bound
- Field check :: 7731 is numeric, so the type is fine
- Sign check :: It tests plus or minus
= A validity check compares the entry with a list of allowed codes.
? What is the difference between COBIT's governance and management?
+ Governance sets direction and monitors. Management plans and runs
- Governance runs the help desk. Management sets the strategy :: It's the other way round
- Governance is for private companies only :: Both apply to any kind of organization
- There is no difference in COBIT 2019 :: Keeping them apart is one of its principles
= Governance is evaluate, direct and monitor, done by the board. Management is plan, build, run and monitor.
? A candidate takes ISC in September 2027. What COBIT content can be tested?
+ Only what COBIT 2019 and COBIT 7 have in common
- COBIT 7 alone :: That starts January 1, 2028
- COBIT 2019 in full :: That ends June 30, 2027
- No COBIT at all :: Shared content stays testable
= The AICPA set a change-over period from July 1 to December 31, 2027, in which only shared content is tested.
? "Change one part, and look at how it affects the rest." Which COBIT 2019 governance system principle is this?
+ A dynamic governance system
- Tailored to enterprise needs :: That's about fitting the system to the firm
- End-to-end coverage :: That's about covering the whole firm, not only IT
- Open and flexible :: That's a principle of the framework, not of the system
= A dynamic system means that when a design factor changes, its effect on the governance system is considered.
? Which list holds only COBIT components of a governance system?
+ Processes, information, and organizational structures
- Identify, protect and detect :: Those are functions in the NIST framework
- Notice, choice and consent :: Those belong to the privacy criteria
- Full, differential and incremental :: Those are kinds of backup
= The seven COBIT components also include policies, culture, people and skills, and services, infrastructure and applications.
? Which COBIT domain holds the board's own governance objectives?
+ Evaluate, direct and monitor
- Build, acquire and implement :: Management objectives for projects and changes
- Deliver, service and support :: Management objectives for daily work
- Align, plan and organize :: Management objectives for strategy and vendors
= EDM is COBIT's one governance domain. The other four belong to management.
? In a flowchart, an arrow leads from "invoice doesn't match" straight to "pay invoice". What is the improvement?
+ Send unmatched invoices to a person who clears the difference first
- Remove the diamond, as the flowchart is too long :: Then no check is left at all
- Pay unmatched invoices faster :: It makes the risk larger
- Move the payment box to a new page :: Layout doesn't change the process
= The check has no effect if both paths lead to payment. An exception path must hold the payment until someone resolves it.
? Which diagram shows where data comes from, where it goes and where it's stored, without timing or decisions?
+ A data flow diagram
- A BPMN diagram :: It shows steps, lanes and gateways
- An organization chart :: It shows who reports to whom
- A Gantt chart :: It shows tasks over time
= A data flow diagram has sources, processes, flows and stores. It has no decision diamonds.
? In a BPMN diagram, what does a dashed arrow between two pools usually show?
+ A message between two organizations
- The next step for the same person :: That's a solid arrow
- A step that is no longer used :: Unused steps are simply left out
- An error in the diagram :: It's a normal symbol
= Solid arrows show the order of work in one organization. Dashed arrows show messages between pools.
? A process diagram shows five teams that all wait for one manager's approval, even for items under $50. What is the best improvement?
+ Let team leads approve small items, up to a set limit
- Add a second manager's approval :: That makes the bottleneck worse
- Remove approval for all items :: Large items still need it
- Redraw the diagram without the manager :: The real wait stays the same
= One person is a bottleneck. A limit keeps control over large items and lets small ones move.
#+ isc-2
? What is the main aim of a business continuity plan?
+ To keep key business work going during a disruption
- To restore servers after a disaster :: That's the disaster recovery plan
- To raise the share price :: It's not a purpose of the plan
- To test new software :: That's part of change management
= Business continuity is about the business as a whole: people, places, suppliers. Disaster recovery is the part for IT.
? Which site has equipment and network ready but needs recent data to be loaded first?
+ Warm site
- Hot site :: It has live or nearly live data
- Cold site :: It has only space, power and network lines
- Mirror site :: It holds an exact, current copy
= A warm site sits in the middle. It is quicker than a cold site and cheaper than a hot one.
? A stock exchange can't be down for more than a few minutes. Which recovery site does it need?
+ Hot site
- Warm site :: It takes hours or days to load data
- Cold site :: It takes days or weeks to equip
- No site, only tapes in a safe :: Tapes need machines to run on
= When minutes matter, only a site with running equipment and current data will do.
? A team sits around a table and talks through what each person would do in a flood. Which test of the disaster plan is this?
+ A tabletop exercise
- A full interruption test :: That one shuts the main site down
- A parallel test :: That one runs the backup site next to the main one
- A penetration test :: That one tries to break into systems
= A tabletop exercise is cheap and safe. It finds gaps in roles and contacts, but doesn't prove that systems come back.
? Which test of a disaster recovery plan is the most convincing and also the riskiest?
+ Full interruption
- Checklist review :: Safe, but gives the least proof
- Simulation :: It plays a case without stopping real work
- Tabletop talk :: Nothing is really switched
= A full interruption test shuts down the main site and moves work to the backup site. If it fails, the business really stops.
? A company wrote its disaster recovery plan four years ago and never tested it. It has since moved to the cloud. What should the auditor conclude?
+ The plan may not work, as it's old and untested
- The plan is fine, as it's in writing :: Paper doesn't restore systems
- The cloud makes any plan needless :: Cloud services fail too, and data can be lost
- The plan covers business continuity, not recovery :: Nothing says so
= Plans must be tested and updated after major changes. A move to the cloud changes almost every step.
? What does business resiliency add to disaster recovery and business continuity?
+ The ability to prepare for, adapt to and come through any shock
- A second firewall :: That's one single control
- A list of software licenses :: That's part of an inventory
- A promise that no disaster will happen :: Nobody can promise that
= Resiliency is the widest idea. It covers readiness before, action during and adapting after the event.
? Which item belongs in a disaster recovery plan?
+ The order in which systems are restored, and who does it
- The yearly sales budget :: It has no role in restoring systems
- The names of all shareholders :: They don't restore systems
- The price list for customers :: It's sales data
= The recovery plan holds roles, contacts, the order of recovery, backup places and steps to return to normal.
? A flood closes the main office. Staff work from home by laptop and the systems never stop. Which plan did the company mainly use?
+ Business continuity
- Disaster recovery :: The IT systems didn't fail
- Change management :: Nothing was changed in the software
- Patch management :: No updates were needed
= The work went on in another way while the place was closed. That's business continuity.
? After a disaster, the backup site runs well for a month. What should the plan say about the end of that time?
+ How to move back to normal work safely, and check the data
- Nothing, as recovery is complete :: Going back can lose data if it isn't planned
- That the main site must be sold :: The plan is about systems, not property sales
- That backups can stop :: Backups must go on at both sites
= A good recovery plan covers the way back too: move, compare data, then switch off the backup site.
? A database fails at 4:00 pm. The last good copy was made at 1:00 pm, and service is back at 6:30 pm. What data was lost, and how long was the outage?
+ 3 hours of data, 2.5 hours down
- 2.5 hours of data, 3 hours down :: The two are switched
- 5.5 hours of data, 2.5 hours down :: 1:00 to 6:30 mixes both measures
- No data, 2.5 hours down :: Work from 1:00 to 4:00 wasn't copied
= Data loss looks back from the failure to the last copy, the recovery point. Outage looks forward from the failure to the return.
? The RPO for an order system is 30 minutes. Which backup plan meets it?
+ Copy the data every 20 minutes
- A nightly full backup :: Up to 24 hours could be lost
- A backup every 2 hours :: Up to 2 hours could be lost
- A hot site with last week's data :: It starts fast, but a week is lost
= The recovery point objective limits lost data. The time between copies must not be longer than 30 minutes.
? The business can survive without its billing system for 48 hours at most. What does this set?
+ The maximum tolerable downtime, so the RTO must be shorter
- The RPO, so backups must run every 48 hours :: RPO is about lost data, not time down
- The mean time between failures :: That measures how long it runs between failures
- The agreed service time :: That's when the service is promised to be up
= The recovery time objective is a target inside the limit. If recovery takes longer than the maximum tolerable downtime, the harm is too great.
? In a business impact analysis, which process should be restored first?
+ Emergency calls at a hospital
- The staff newsletter :: A delay hurts nobody
- The yearly report archive :: It can wait for days
- The office parking booking :: A small inconvenience
= Rank by harm: safety first, then law, money, customers and name.
? Which question does a business impact analysis answer?
+ How much harm does each hour of downtime cause?
- Which attacker is most likely? :: That's threat modeling
- Who may change the code? :: That's access control in change management
- Which vendor is cheapest? :: That's purchasing
= The impact analysis links each business process to the effect of losing it, and so to its recovery targets.
? A service is promised 720 hours in a month. It was down 4 hours in an unplanned outage and 5 hours in planned work outside the agreed hours. What was availability?
+ 99.4%
- 98.8% :: This counts the planned work too, which was outside the agreed time
- 99.3% :: This uses only the 5 hours of planned work
- 100% :: The 4-hour outage counts
= (720 - 4) / 720 = 99.4%. Only downtime inside the agreed service time counts.
? A host promises 99.9% uptime over 1,000 agreed hours. How much downtime is allowed?
+ 1 hour
- 9 hours :: That would be about 99.1%
- 10 hours :: That would be 99.0%
- 6 minutes :: That would be 99.99%
= 0.1% x 1,000 hours = 1 hour of downtime.
? A full backup is 800 GB, made on Sunday. Each day 25 GB of new data is added. How large is the differential backup on Thursday night?
+ 100 GB
- 25 GB :: That's the incremental backup
- 800 GB :: That's the full backup
- 125 GB :: That's five days. Monday to Thursday is four
= A differential backup holds all changes since the last full one: 4 days x 25 = 100 GB.
? Ransomware locks a company's servers and also its backups, which sat on the same network. What would have helped most?
+ An offline or unchangeable copy
- Real-time replication to a second server :: The locked files would be copied too
- More frequent backups on the same network :: They'd be locked as well
- A larger backup server :: Size isn't the problem
= Keep at least one copy that attackers can't reach or change. That's part of the 3-2-1 habit.
? What must happen to every change before it's built?
+ It must be requested and approved, with its risk considered
- It must be installed in production :: That's near the end
- It must be deleted from the log :: Logs must be kept
- It must be tested by users :: They can only test it after it's built
= The path starts with a request, an assessment and an approval. Only then does work begin.
? A test of 60 changes finds 5 with no test record and 2 of the same 5 with no approval. How many changes have at least one exception?
+ 5
- 7 :: This counts two changes twice
- 3 :: This takes the 2 away from the 5
- 2 :: This counts only the missing approvals
= The 2 without approval are among the 5. So 5 changes have an exception, and two different controls failed.
? A developer runs a test on one small function of the code. Which test is this?
+ A unit test
- An integration test :: It checks that parts work together
- An acceptance test :: Users do it at the end
- A system test :: It checks the whole system
= Unit testing looks at the smallest piece, on its own, and is done by the developer.
? The tax module works by itself, but wrong figures arrive when it's linked to payroll. Which test should have found this?
+ Integration testing
- Unit testing :: Each piece works alone, so it passed
- Penetration testing :: It looks for ways to break in
- A code spelling check :: The figures are wrong, not the words
= Integration testing checks how pieces pass data to each other.
? Who should carry out user acceptance testing?
+ The people who will use the system
- The developers who wrote it :: They test their own pieces earlier
- The external auditor :: That would harm independence
- The hardware supplier :: It doesn't know the business need
= Acceptance testing asks whether the system does what the business needs. Only its users can say so.
? What is the right order of tests?
+ Unit, integration, system, acceptance
- Acceptance, system, integration, unit :: This is backwards
- System, unit, acceptance, integration :: The whole can't be tested before its parts
- Integration, unit, system, acceptance :: Pieces are tested before their links
= Testing goes from the smallest piece to the whole system, and then to the users.
? Why is a staging environment kept nearly the same as production?
+ So a test there shows how the change will act in live use
- So customers can use it when they like :: Only the live system is for customers
- So developers can write code in it :: That's the development environment
- So no approval is needed :: Approval is needed either way
= Staging is the last rehearsal. The closer it is to live, the more the test means.
? A company tests with a full copy of live customer data in its development environment. What is the main problem?
+ Many people without a need can see personal data
- The tests will run too fast :: Speed isn't a risk here
- The data is too old to be of use :: A fresh copy isn't old, and that isn't the risk
- Unit tests become impossible :: They can still be done
= Development has weaker controls and more users. Use masked or made-up data.
? Why should the acceptance criteria for a change be written before the work starts?
+ So everyone agrees in advance what "done" means
- So testing can be skipped :: They're what testing is measured against
- So developers can approve their own work :: Someone else must approve it
- So the rollback plan isn't needed :: It's needed if the change fails
= Criteria set in advance keep people from lowering the bar later to make a test pass.
? What does a second person look for in a code review?
+ Errors, security holes and unapproved functions
- The number of users online :: That's monitoring
- The size of the backup :: That's backup management
- The end date of the lease on the server :: That's a contract matter
= A code review by someone other than the writer finds mistakes and hidden code before it moves on.
? A company switches off its old system on Friday and starts the new one on Monday, with nothing in between. Which cutover is this, and what is its main risk?
+ Direct, with no old system to fall back on
- Parallel, with double work :: Both systems would run together
- Pilot, with one group first :: Everyone switches here
- Phased, with links between old and new parts :: All parts switch at once
= A direct cutover is cheap and quick, but it has the highest risk.
? A chain replaces stock control in May, billing in July and payroll in October, in all stores each time. Which cutover is this?
+ Phased
- Pilot :: A pilot starts with one place, not one part
- Direct :: Then all parts would switch together
- Parallel :: Nothing says that both run side by side
= Phased means one part of the system at a time. Pilot means one group of users first.
? What is the main drawback of a parallel cutover?
+ Staff must do the work twice and compare the results
- There is no way back if the new system fails :: The old one is still running
- Errors in the new system can't be seen :: Comparing is how they are seen
- It can be used in one branch only :: That's a pilot
= Parallel running is the safest way and the most costly in time.
? The old ledger lists 5,210 suppliers owed $1,840,000. After conversion the new one lists 5,204 owed $1,840,000. What should happen before cutover?
+ Find the 6 missing suppliers, though the money agrees
- Go live, as the total owed agrees :: Six records are gone. They may have zero balances but still matter
- Go live and add suppliers when they complain :: That leaves an unexplained loss of data
- Delete 6 suppliers from the old ledger :: That hides the difference
= Check both the count and the total. A missing record with a zero balance still holds history and bank details.
? When is a direct cutover the sensible choice?
+ When the old system has already stopped working
- When an error could harm patients :: Then the safest way is needed
- When the staff aren't trained :: Then no cutover should happen yet
- When the results must be compared for a month :: That's a parallel run
= If the old system is gone, there's nothing to run in parallel. Testing and a backup plan matter all the more.
? Who should give the final yes for the new system to go live?
+ The business owner, after seeing the test results
- The developer who wrote most of it :: That person isn't independent of the work
- The software seller :: The seller has an interest in going live
- Nobody, if the date was fixed long ago :: A date is no proof of quality
= The business owner takes on the result, so that person signs off on tests, data checks and the way back.
? What comes first in patch management?
+ Knowing which systems and software you have
- Installing every patch the day it comes out :: Patches must be ranked and tested
- Telling users to restart :: That's near the end
- Buying new servers :: It isn't part of patching
= You can't patch what you don't know about. An inventory comes first, then ranking, testing, deploying and checking.
? A patch was sent to 400 laptops. What proves that the work is done?
+ A scan that shows which laptops now have the patch
- The email that announced the patch :: It shows a plan, not a result
- The vendor's web page :: It describes the patch
- The approval form :: It shows permission, not installation
= Checking comes after deploying. Some laptops were off or failed, and only a scan shows it.
? A serious flaw is being used by attackers, and the vendor has no patch yet. What should the company do?
+ Block or isolate the weak system and watch it closely
- Wait for the patch and do nothing else :: The attackers aren't waiting
- Turn off the logs to save space :: Logs are needed more than ever
- Write its own patch for the vendor's product :: Rarely possible, and it may break support
= A zero-day flaw has no patch. Use other controls until one comes.
? A policy requires critical patches within 10 days. Of 80 servers tested, 6 were late and 2 of those have a signed exception that the policy allows. What is the deviation rate?
+ 5%
- 7.5% :: This counts the 2 allowed exceptions
- 2.5% :: This counts only the allowed exceptions
- 10% :: This adds 6 and 2
= 4 real deviations out of 80 = 5%. Allowed and approved exceptions follow the policy.
? Which patch should go first?
+ A serious flaw on the public web server that attackers use now
- A serious flaw on a test machine with no network :: Nobody can reach it
- A small display error in the calendar app :: It isn't a security risk
- A new color theme for the intranet :: It's a feature, not a fix
= Rank by how bad, how likely, and how important and exposed the machine is.
? An old machine controls a factory line, and its software gets no more patches. What is the best step while it stays in use?
+ Separate it from the rest of the network and record who accepted the risk
- Connect it to the internet to look for patches :: There are none, and it adds risk
- Take it off the inventory :: Then it's forgotten, but still there
- Give all staff administrator rights on it :: That makes it weaker
= When a weakness can't be fixed, reduce the ways to reach it and have the right person accept what is left.
? In continuous integration, what happens each time a developer adds code?
+ The code is joined with the rest and tested automatically
- The code goes to customers with no test :: Even full automation stops on a failed test
- A yearly review takes place :: The point is speed, many times a day
- The old version is deleted for good :: Version control keeps it
= Continuous integration finds errors early, as each small change is joined and tested at once.
? What is the difference between continuous delivery and continuous deployment?
+ With delivery a person still approves the release. With deployment it's automatic
- With delivery there are no tests :: Both rely on automatic tests
- With deployment a person signs each release :: That's the other one
- There is no difference :: The last step differs
= Both keep the code ready to go. Only continuous deployment sends it live by itself if all tests pass.
? A pipeline is set so that no code goes live without a second person's approval. 900 releases went out in the year. What should the auditor test?
+ The setting, who could change it, and whether it was changed
- All 900 releases, one by one :: Not needed if the automatic control is reliable
- Nothing, as the control is automatic :: Automatic controls can be switched off
- The developers' school grades :: They say nothing about the control
= For an automatic control, test that it works, and that nobody could change it without approval.
? What is "configuration drift"?
+ Settings move away from the approved baseline over time
- A server is moved to another room :: That's a physical move
- A patch arrives late from the vendor :: That's a patching matter
- A user forgets a password :: That's an access matter
= Small changes add up. Regular scans compare real settings with the baseline and find the drift.
? A baseline says that servers must block remote login for administrators. A scan of 120 servers finds it open on 9. How should this be reported?
+ A deviation of 7.5% from the approved configuration
- A design problem, as the baseline is wrong :: The baseline is sound. It wasn't followed
- No issue, as over 90% comply :: Nine open doors matter
- A deviation of 9% :: 9 is the number, not the rate
= 9 / 120 = 7.5%. Then ask who opened them, why, and whether anyone used them.
? Which step is part of hardening a server's configuration?
+ Turning off services it doesn't need
- Adding all staff as administrators :: That weakens it
- Keeping the vendor's default password :: Attackers know those
- Turning off the logs :: Then nobody can see an attack
= Hardening removes ways in: unused services, open ports, default passwords and needless rights.
? In a pipeline, one engineer can write code, approve it and change the pipeline's rules. What is the main risk?
+ The engineer can send unapproved code live with no one noticing
- Releases will take longer :: They'd be faster, which isn't the risk
- The tests will use too much power :: That isn't a control concern
- The code can't be backed up :: Version control keeps copies
= Duties must be split in an automated process too. The right to edit the pipeline is the strongest right of all.
#+ isc-3
? An auditor extracts all 2026 journal entries. Which check best shows the extract is complete?
+ Compare the row count and total debits with the ledger
- Sort the rows by date :: Sorting doesn't show what is missing
- Ask the clerk if all entries are there :: Asking alone is weak
- Look at the largest entry :: One row says nothing about the rest
= Compare the count and the total with the source. Then look for gaps in dates and numbers.
? In an ETL process, when is the data cleaned?
+ Before it's loaded into the warehouse
- After it's loaded :: That's ELT
- Never, it's stored raw :: That's a data lake's way
- Only when a user complains :: Cleaning is a planned step
= ETL is extract, transform, load. ELT loads the raw data first and cleans it later.
? An extract from two systems shows the same customer as "Smith Co", "SMITH CO." and "Smith Company". What should the analyst do before joining?
+ Clean the names to one form, or match on a customer number
- Join on the names as they are :: The three won't match
- Delete all three rows :: Real data would be lost
- Add up the three as different customers :: The totals by customer would be wrong
= A join needs a clean, common key. A customer number is better than a name.
? A nightly job extracts only rows changed since the night before. On Tuesday the job failed. What is the risk on Wednesday?
+ Tuesday's changes could be missing from the data
- All rows from the year are gone :: Earlier loads are still there
- The source system lost its data :: The extract only reads it
- Each row is now stored three times :: A failed job doesn't create copies
= An incremental extract must know where it last stopped. After a failure, check that the gap was picked up.
? A finance team asks for five years of clean sales, stock and payroll data from all systems, for reports. Which store fits best?
+ A data warehouse
- A data lake :: It keeps raw data with no fixed form
- The operational database :: It serves today's transactions and may slow down
- A shared folder of spreadsheets :: No common form and weak controls
= A warehouse holds cleaned, structured history from many systems.
? In a star schema, which column belongs in the fact table?
+ Units sold
- Store city :: It describes the store, so it's in a dimension
- Product color :: It describes the product, so it's in a dimension
- Customer birth date :: It describes the customer, so it's in a dimension
= Facts are what you measure, such as units and amounts, plus keys to the dimensions.
? Why might reports run more slowly on a snowflake schema than on a star schema?
+ More tables must be joined
- It holds more repeated data :: It holds less. That's its advantage
- It has no fact table :: Both have one
- It can't be used with SQL :: Both can
= The snowflake splits dimensions into further tables. This saves space but needs more joins.
? What is a common problem of a data lake that nobody labels or manages?
+ Nobody knows what is in it or if it can be trusted
- It can only hold numbers :: It holds data of every kind
- It must be emptied each month :: There's no such rule
- It can't grow :: Growing cheaply is its strength
= Without a catalog and owners, a lake turns into a "swamp" of unknown data.
? A store wants its raw data kept in any form, but with the order and controls of a warehouse on top. What is this called?
+ A data lakehouse
- A data mart :: That's a small, clean set for one team
- A data dictionary :: That describes fields
- A snowflake schema :: That's a way to shape tables
= A lakehouse adds structure, quality and access control to lake storage.
? Which order fits the data life cycle?
+ Create, use, archive, dispose
- Archive, create, dispose, use :: Data can't be stored before it exists
- Use, dispose, create, archive :: Nothing is used after disposal
- Create, dispose, archive, use :: Disposal comes last
= Data is created, used, stored or archived, and in the end destroyed.
? A company is sued. Its policy says to delete emails after 90 days. What should it do now?
+ Stop deleting anything linked to the case
- Go on deleting, since the policy came first :: It would destroy evidence
- Delete faster, to have less to hand over :: That could be a crime
- Give all emails to the other side at once :: Only what the court process asks for
= A legal hold comes before the normal retention schedule.
? A firm gives away old laptops after emptying the recycle bin. What is the flaw in its disposal?
+ Deleted files can still be recovered from the disk
- The recycle bin should have been encrypted :: It's the whole disk that matters
- Laptops can't be given away :: They can, once wiped properly
- The files should have been archived on the laptop :: Then the new owner would have them
= Deleting removes the pointer, not the data. Overwrite the disk, destroy its key or shred it.
? Which control belongs to the "create or capture" stage of data's life?
+ Input checks on a form
- Shredding of paper :: That's disposal
- Moving old files to cheap storage :: That's archiving
- A proof of deletion :: That's disposal
= Quality starts where data enters: input checks, required fields and consent.
? A company keeps every customer file "for ever, just in case". What is the main effect?
+ A breach would expose far more data, and retention rules may be broken
- Its data becomes more accurate :: Old data grows less accurate
- Its backups become smaller :: They grow
- Its reports become complete :: Old files don't make reports complete
= Data that is no longer needed is only a risk. A retention policy sets a time for each kind.
? Which column could be the primary key of an employee table?
+ Employee number, unique and never blank
- Last name :: Two people may share it
- Department :: Many people share it
- Phone number, which some people don't have :: A primary key can't be blank
= A primary key must identify one row: unique, never blank and best never changed.
? Students can take many courses, and a course has many students. How is this stored in a relational database?
+ With a third table that holds pairs of student and course keys
- With one column of courses in the student table, separated by commas :: Many values in one box break the first normal form
- With a copy of the student table for each course :: Repeats data and grows out of control
- It can't be stored :: It's a common case
= A many-to-many link needs a table in between. Its key is usually the two foreign keys together.
? The data dictionary says that status "9" means "canceled". An analyst sums all orders and doesn't read it. What is the likely result?
+ Sales are overstated by canceled orders
- Sales are understated :: Extra orders make the total larger
- The query won't run :: It runs, and gives a wrong answer
- The orders are deleted :: A query to read data deletes nothing
= The data dictionary gives the meaning of each field and code. Read it before you query.
? A date field accepts the text "next week". Which kind of integrity is missing?
+ Domain integrity
- Referential integrity :: That's about foreign keys
- Entity integrity :: That's about primary keys
- Backup integrity :: Not a rule of table design
= Domain integrity makes sure that values are of the right type, form and range.
? A table's key is InvoiceID. It stores VendorID and VendorCity, and the city depends on VendorID. Which normal form is broken?
+ Third normal form
- First normal form :: Each box holds one value
- Second normal form :: The key is a single column, so nothing depends on part of it
- None :: The city depends on a column that isn't the key
= In third normal form no fact depends on a non-key column. Move VendorCity to the vendor table.
? Why might a warehouse keep repeated data on purpose?
+ To need fewer joins and answer faster
- To save disk space :: Repeating uses more
- To make updates easier :: Updates get harder
- To break referential integrity :: That's never an aim
= Normal forms suit systems with many updates. Reports mostly read, so some repeated data is accepted for speed.
? What does this query return? SELECT Name FROM Vendors WHERE State IN ('TX','OK') AND Active = 'N'
+ Inactive vendors in Texas or Oklahoma
- All vendors in Texas and Oklahoma :: The second condition drops the active ones
- Inactive vendors in all states :: The first condition limits the states
- Vendors in Texas that are active :: Active = 'N' means not active
= IN means one of the list, and AND adds a second condition that must hold too.
? WHERE Region = 'East' OR Region = 'West' AND Amount > 5000. Which rows come back?
+ All East rows, and West rows above 5,000
- East and West rows above 5,000 :: That needs brackets around the OR part
- Only West rows above 5,000 :: The East rows aren't limited
- All rows above 5,000 :: Other regions aren't included
= AND is worked out before OR. Use brackets: (Region = 'East' OR Region = 'West') AND Amount > 5000.
? An analyst needs sales from March 1 to March 31. The query says SaleDate > '2026-03-01' AND SaleDate < '2026-03-31'. What is wrong?
+ Sales on March 1 and March 31 are left out
- Sales in April are included :: The second condition stops before March 31
- Nothing is wrong :: The two end days are missing
- The query sorts in the wrong order :: It doesn't sort at all
= Greater than and less than leave out the end days. Use >= and <=, or BETWEEN.
? Which condition finds vendors with no tax number on file?
+ WHERE TaxNo IS NULL
- WHERE TaxNo = NULL :: Nothing equals a blank in SQL, so no rows come back
- WHERE TaxNo = 0 :: Zero is a value, not a blank
- WHERE TaxNo LIKE 'NULL' :: It looks for the word NULL
= A blank is tested with IS NULL.
? A payment table has these amounts: 200, 400, blank, 600. What does AVG(Amount) return?
+ 400
- 300 :: This divides 1,200 by 4 and treats the blank as zero
- 600 :: That's the largest value, MAX
- An error :: Blanks are skipped with no error
= The function AVG skips blanks: 1,200 / 3 = 400.
? Payments: Vendor A 3,000 and 4,000. Vendor B 6,500. Vendor C 2,000 and 2,500. Which vendors come back? GROUP BY Vendor HAVING SUM(Amount) > 5000
+ A and B
- B only :: A's two payments add up to 7,000
- A, B and C :: C adds up to 4,500
- A only :: B's single payment of 6,500 is over 5,000 too
= HAVING works on the group totals: A 7,000, B 6,500, C 4,500.
? Which query helps find invoices that may have been paid twice?
+ GROUP BY Vendor, InvoiceNo HAVING COUNT(*) > 1
- ORDER BY Amount DESC :: It only sorts
- WHERE Amount > 0 :: Every payment passes
- SELECT DISTINCT Vendor :: It removes repeats, which are what you look for
= Group on what should be unique, then keep the groups with more than one row.
? What does COUNT(DISTINCT CustomerID) return for an order table with 500 orders from 120 customers?
+ 120
- 500 :: That's COUNT(*)
- 620 :: The two aren't added
- 380 :: That isn't a count of anything here
= DISTINCT counts each customer once.
? A query has WHERE SUM(Amount) > 10000 and gives an error. Why?
+ Totals can only be tested in HAVING, after grouping
- SUM works only on dates :: It works on numbers
- The amount is too large :: The size doesn't matter
- WHERE must come before FROM :: It comes after FROM
= WHERE works on rows before they are grouped. The total doesn't exist yet at that point.
? An auditor looks for shipments that were never billed. Which query does this?
+ Shipments LEFT JOIN Invoices, WHERE Invoices.ShipID IS NULL
- Shipments INNER JOIN Invoices :: It returns only shipments that were billed
- Invoices LEFT JOIN Shipments, WHERE Shipments.ShipID IS NULL :: It finds invoices with no shipment, the opposite
- SELECT * FROM Invoices :: It shows nothing about shipments
= Keep all shipments, then keep those with no matching invoice.
? Employees and vendors are joined on bank account number, and 3 rows match. What does this suggest?
+ Employees may be paying themselves through fake vendors
- Three employees have left the company :: Nothing here shows an end date
- The vendor table has no primary key :: The join doesn't test that
- The payroll is complete :: The join doesn't test completeness
= A match on bank account between staff and vendors is a warning sign. Each match needs a look, as it may have a good reason.
? Table X has 8 rows and table Y has 5. Four rows in X match exactly one row each in Y, and one Y row matches nothing. How many rows does a FULL OUTER JOIN return?
+ 9
- 13 :: Matching rows are joined, not listed twice
- 4 :: That's the INNER JOIN
- 8 :: That's the LEFT JOIN. The lonely Y row is missing
= 4 matched + 4 only in X + 1 only in Y = 9.
? Where on a process diagram would you see that duties aren't split?
+ Two clashing steps sit in the same person's lane
- An arrow points to the left :: Direction on the page means nothing
- There are two diamonds :: Decisions are normal
- The start circle is thin :: That's its normal look
= In a diagram with lanes, each lane is a person or team. Buying and approving in the same lane is a warning sign.
? What does a flowchart's sheet with a wavy bottom edge stand for?
+ A document
- A decision :: That's a diamond
- A database :: That's a cylinder
- A link to another page :: That's a small circle or a five-sided shape
= The wavy sheet is a paper or electronic document, such as an invoice.
`);
