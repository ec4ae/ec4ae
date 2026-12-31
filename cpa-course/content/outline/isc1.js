/* ISC study outline, Area I: information systems and data management. Same text format as the lessons. */
COURSE.outline('ISC',String.raw`
T itarch | The parts of an IT system | isc-1 | operating system¦server¦end-user¦hypervisor¦infrastructure¦database¦middleware¦firmware¦thin client | 1 | What each part does, and who relies on it.
## The parts
| Part | Job | Example |
| **End-user device** | Where people work | Laptop, phone, tablet |
| **Operating system** | Runs the hardware, and lets programs use it | Windows, Linux |
| **Server** | Gives a service to many devices | File, web, mail, database server |
| **Network** | Moves data between devices | Switches, routers, cables, wifi |
| **Application** | Does the business task | Payroll, billing |
| **Database** | Holds the data | Customer and order tables |
## Kinds of server
| Server | Gives |
| **Web** | Pages to a browser |
| **Application** | The business logic between page and data |
| **Database** | Stored records |
| **File** | Shared documents |
| **Mail** | Email |
| **Proxy** | A middle point that asks for you, filters and hides you |
## Virtual machines
* A **hypervisor** lets one physical machine run many virtual ones.
* Good: less hardware, fast to add. Bad: if the hypervisor is broken into, **all** of its machines are at risk.
* A **container** is lighter: it shares one operating system.
## Why an auditor cares
A control in an application is only as good as the layers below it. If anyone can change the database directly, the approval screen means little.
$ Payables needs two approvals above $10,000. But 4 IT staff can edit the payment table in the database. // The approval control can be **passed by** at a lower layer // Fix: limit and log direct database access
Q If this part fails or is broken into, who is hurt and what stops?
! A **server** is a role, not a size. A small computer that gives a service to others is a server.
T netlayers | Networks and the seven layers | isc-1 isc-5 | router¦switch¦OSI¦layer¦gateway¦network¦DMZ¦screened¦protocol¦IP address | 1 | How data travels, and which device works at which level.
## The devices
| Device | Passes data by | Between |
| **Switch** | Hardware (MAC) address | Devices in one network |
| **Router** | **IP** address | Different networks |
| **Gateway** | Translates | Networks with different rules |
| **Firewall** | Allow and block **rules** | Trusted and untrusted |
| **Modem** | Turns signals into data | You and your provider |
| **Access point** | Wifi | Wireless devices and the network |
## The seven OSI layers
| Layer | Does | Think of |
| 7 **Application** | Talks to programs | Web, email |
| 6 **Presentation** | Format, encryption | File types |
| 5 **Session** | Opens and closes talks | Login session |
| 4 **Transport** | Delivery in pieces, whole or fast | TCP, UDP |
| 3 **Network** | Finds the path | **Router**, IP |
| 2 **Data link** | Next hop on the local network | **Switch**, MAC |
| 1 **Physical** | Signals | Cables, plugs |
~ From 7 down: "**A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing".
## Kinds of network
* **LAN**: one site. **WAN**: many sites. **VPN**: a private tunnel over the public internet.
* **DMZ** (screened subnet): a middle zone for public servers. If one is broken into, the inside network is still behind a second firewall.
$ A shop's web server must be open to the public. Its customer database must not. // Web server: **DMZ**. Database: **inside**, reached only by the web application
! A plain **firewall** reads addresses and ports. A **next-generation** or web application firewall reads the content too.
T cloudmod | Cloud: service and deployment models | isc-1 isc-5 | IaaS¦PaaS¦SaaS¦cloud | 1 | How much you rent, and who you share it with.
## What do you rent?
| Model | Provider runs | You run |
| **IaaS**: infrastructure | Buildings, hardware, virtual machines | Operating system, applications, data |
| **PaaS**: platform | All that, plus operating system and tools | Your applications and data |
| **SaaS**: software | All that, plus the application | Users, settings, your data |
~ Pizza: IaaS rents you a **kitchen**. PaaS gives you the **dough**. SaaS **delivers** the pizza.
$ A firm uses online payroll in a browser: **SaaS** // Its developers write an app on a provider's ready platform: **PaaS** // It rents bare virtual servers and installs all else: **IaaS**
## Who shares it?
| Model | For | Best when |
| **Public** | Anyone who pays | Low cost and quick growth matter |
| **Private** | One organization | Strict control or law |
| **Community** | Several with the same needs | Hospitals under the same rules |
| **Hybrid** | A mix, linked | Private data inside, busy website outside |
## Good and bad
| Good | Bad |
| Pay for what you use | Less control |
| Grow in minutes | Depends on the provider and the internet |
| Provider's skills | Hard to leave (**lock-in**) |
| Backup sites included | Data may sit in another country |
! **Hybrid** joins two kinds of cloud, such as private and public. Using three public providers is **multi-cloud**.
T cloudresp | Who is responsible in the cloud? | isc-1 isc-5 | cloud¦provider¦shared responsibility¦COSO | 1 | You can hand over the work. You can't hand over the responsibility.
## Shared responsibility
| Task | IaaS | PaaS | SaaS |
| Buildings, hardware | Provider | Provider | Provider |
| Operating system patches | **You** | Provider | Provider |
| Application code | **You** | **You** | Provider |
| Who gets access | **You** | **You** | **You** |
| Your data | **You** | **You** | **You** |
$ A flaw in Windows is used to break into a rented IaaS server. // Patching the operating system was the **customer's** job
$ A former worker still logs in to a SaaS ledger. // Removing users was the **customer's** job
## What the provider should give you
* A contract with service levels: uptime, support, notice of breaches
* Proof of controls: usually a **SOC 2 Type 2** report
* Where data is kept, how it comes back, how it's deleted
## COSO and the cloud
| COSO part | Ask |
| **Control environment** | Who owns cloud decisions? |
| **Risk assessment** | What if it stops, leaks or closes down? |
| **Control activities** | Who does each control: us or them? |
| **Information, communication** | Will they tell us about incidents? |
| **Monitoring** | Do we read the SOC report and act? |
* Decide the **strategy and the risk appetite** first. Then choose the provider.
* Watch for **shadow IT**: teams that buy cloud tools without telling IT.
! A SOC report isn't the end. Read the exceptions, the carved-out vendors and the controls it expects from **you**.
T erpsys | ERP, accounting systems and what they connect to | isc-1 | ERP¦electronic data¦EDI¦blockchain¦accounting information¦general ledger¦interface¦ledger¦block | 1 | One system for the whole company, and the links to others.
## Accounting information systems
| System | Handles |
| **Transaction processing** | Daily sales, purchases, pay |
| **Financial reporting** | The ledger and statements |
| **Management reporting** | Reports for decisions |
Each keeps an **audit trail** from first document to final report.
## ERP
* One **shared database** for sales, purchasing, stock, people and accounting.
* Good: enter once, the same data for all, faster close.
* Bad: costly, hard to change, one failure hits all, wide access is a risk.
$ A sale is entered once. Stock drops, a bill goes out and the ledger is updated. // No retyping between systems, so fewer errors
## Links to other systems
| Link | What it does | Key control |
| **EDI** | Sends orders and bills between companies in a set format | Partner agreement, encryption, check that all arrived |
| **Interface** | Moves data between two systems | **Control totals** at both ends |
| **API** | Lets programs ask each other for data | Access keys, limits |
$ The sales system sends 1,204 invoices totaling $386,500. The ledger shows 1,203 and $385,900. // One invoice for **$600** is missing. The total check finds it
## Blockchain in short
* A shared ledger held by many computers. New blocks link to old ones, so a change shows at once.
* Useful for COSO: strong **record** of what was entered. It doesn't prove that what was entered is **true**.
* Risks: lost private keys, wrong data going in, weak code in **smart contracts**.
! Blockchain makes a record hard to change. It doesn't make the first entry correct.
T procimp | Better processes: robots, outsourcing and checking the flow | isc-1 isc-3 | robotic¦outsourc¦flowchart¦narrative¦process¦bot\b¦sequence | 1 | What to change, and does the real work match the document?
## Ways to improve
| Idea | Best for | Watch |
| **Robotic process automation** (RPA) | High volume, clear rules, stable screens | Bot's access rights, changes to screens |
| **Outsourcing** | Work others do better | You still own the risk. Get a SOC report |
| **System change** | Old or missing functions | Cost, testing, training |
| **AI tools** | Reading, sorting, forecasting | Check results, protect the data |
$ Three clerks copy figures from emailed bills to the ledger. // Good for **RPA**: many, regular, rule-based // Deciding whether a customer's complaint is fair: **not**
* Treat a bot as a **user**: its own login, only the rights it needs, a named owner, a log.
## Does the real work match the document?
1. Get the flowchart or narrative
2. Watch the work and follow **one item** from start to end
3. List each gap: a step skipped, added, out of order, done by another person
4. Ask why, and find the risk
$ Document: receive, count, match to the order, pay. Real: bills under $500 are paid with no match. // Gap: a skipped **match**. Risk: paying for goods never received
## The usual steps by cycle
| Cycle | Order |
| **Sales** | Order, credit check, ship, bill, collect |
| **Purchasing** | Request, order, receive, match, pay |
| **Payroll** | Hire, record time, approve, compute, pay |
! Automating a **bad** process only makes errors faster. Fix it first.
T procint | Processing integrity controls | isc-1 isc-2 isc-7 | processing integrity¦hash¦batch¦edit check¦control total¦reject¦limit check¦check digit¦validity¦quantity¦record count | 1 | Is processing complete, valid, accurate, on time and authorized?
## Controls on input
| Check | Asks |
| **Field** | Right type? Letters in a number box fail |
| **Limit** or **range** | Within bounds? Hours at most 80 |
| **Validity** | Is this code on the list? |
| **Completeness** | Is any required box empty? |
| **Check digit** | Does the extra digit prove the number was typed right? |
| **Reasonableness** | Does it fit with other data? |
| **Sign** | Positive or negative as expected? |
## Batch totals
| Total | Adds |
| **Control total** | Money amounts |
| **Hash total** | Numbers with no meaning when added, such as IDs |
| **Record count** | How many |
$ Batch: 40 invoices, $62,000. After processing: 40 and $61,100. // Count agrees, money doesn't. An **amount** was changed or mistyped
## Processing and output
* **Run-to-run totals** between steps. Error logs that someone clears. Reports sent only to the right people.
## In a SOC 2 report
Compare the **promise** with the control and its test.
$ Promise: "orders are processed within 1 hour". Control: a weekly look at the queue. // **Design** problem: weekly is too slow for a promise of one hour
$ The control is a daily error review. In 25 days tested, 3 had no review. // **Operation** problem: 3 deviations of 25, **12%**
! Design first: *could* it work? Then operation: *did* it work?
T resil | Plans for the bad day | isc-2 | continuity¦disaster¦hot site¦warm¦cold¦recovery site¦resilien¦no computers¦tabletop | 1 | Three plans with three jobs, and where to go when the building is gone.
## Three plans
| Plan | Keeps going |
| **Business resiliency** | The whole company, before, during and after any shock |
| **Business continuity** | The **key business work**, during the trouble |
| **Disaster recovery** | The **IT systems**, back after the trouble |
~ Continuity is the business. Disaster recovery is the **computers**. Resiliency is both, plus being ready.
## What's in a plan?
* Who decides, who acts, how to reach them
* Which systems come first, and how fast
* Backup place, suppliers, copies of data
* Steps to go back to normal
* A date for the next **test**
## Where to go
| Site | Has | Ready in | Cost |
| **Hot** | Equipment, live or fresh data | Minutes to hours | High |
| **Warm** | Some equipment, no fresh data | Hours to days | Middle |
| **Cold** | Space, power, network lines | Days to weeks | Low |
$ A bank can be down for 1 hour at most. A museum shop can wait a week. // Bank: **hot**. Shop: **cold**
## Testing the plan
| Test | How real? |
| **Checklist** or **tabletop** talk | Low: walk through it on paper |
| **Simulation** | Middle: act out a case |
| **Parallel** | High: run the backup site next to the main one |
| **Full interruption** | Highest: shut the main site. Risky |
! A plan never tested isn't a control you can rely on. Look for the date and results of the last **test**.
T biaplan | Business impact analysis and recovery targets | isc-2 | impact analysis¦RTO¦RPO¦recovery point¦recovery time¦lose no more¦tolera | 1 | What matters most, how long can it stop and how much data can you lose?
## Steps
1. List the **business functions**
2. Rank them: what hurts most if it stops?
3. Find what each needs: people, systems, suppliers
4. Set how long it can stop, and how much data it can lose
5. Set the **order** of recovery, and report
* The effect can be money, law, customers, safety or name.
## The measures
| Measure | Question |
| **RPO**, recovery point | How much **data** can we lose? Looks **back** |
| **RTO**, recovery time | How soon must it **run** again? Looks **forward** |
| **MTD**, maximum tolerable downtime | When is the harm too great to survive? |
| **MTTR**, mean time to repair | How long do repairs take on average? |
| **MTBF**, mean time between failures | How long does it run between failures? |
~ RP**O**: how **O**ld may the data be? RT**O**: **T**ime to be back.
F RTO must be shorter than MTD
$ Backups run at 2:00 am. The system fails at 3:00 pm and is back at 8:00 pm. // Data lost: **13 hours**. Time down: **5 hours** // With RPO 4 hours and RTO 6 hours: RPO **missed**, RTO **met**
## From target to tool
| RPO | Backup |
| Near zero | Mirroring or constant replication |
| 1 hour | Hourly copies |
| 1 day | A nightly backup |
! A short RTO doesn't give a short RPO. A hot site with old data is back fast, with a lot **lost**.
T uptime | Measuring and testing availability | isc-2 isc-7 | uptime¦agreed service¦availability¦downtime¦capacity¦hours a month¦service level | 1 | Turn hours into a percentage, and check the promise.
## The sum
F Availability = (agreed service time - downtime) / agreed service time
$ The service is promised 12 hours a day for 30 days: 360 hours. It was down for 9 hours in that time. // (360 - 9) / 360 = **97.5%**
* Count only downtime **inside** the agreed hours. Planned work at night, outside them, doesn't count.
$ Promise: 99.5% of 600 hours. // Allowed downtime: 0.5% x 600 = **3 hours**
## Controls that keep it up
| Control | Example |
| **Capacity** planning | Watch use, add before it's full |
| **Extra parts** | Two power lines, two servers, spare disks |
| **Environment** | Cooling, smoke alarms, battery power, generator |
| **Backups and a tested plan** | Recovery test every year |
| **Monitoring** | Alarm when a server stops |
## The availability criteria in SOC 2
1. Watch and plan **capacity**
2. Protect the **environment**, and make **backups**
3. **Test** recovery
$ Promise: "daily backups, tested each quarter". Backup logs are complete. Only 2 restore tests took place in the year. // Exception: **2 of 4** tests missing // The backup control worked. The test control didn't
! 99.9% sounds perfect. In a full year it still allows about **8.8 hours** down.
T backupt | Backups, mirroring and replication | isc-2 | backup¦incremental¦differential¦mirror¦replicat¦tapes?\b¦restore | 1 | What each copy holds, and what you need to get back.
## Three kinds
| Kind | Copies | To make | To restore |
| **Full** | All | Slowest | **1** set |
| **Differential** | Changes since the last **full** | Grows each day | **2** sets: full + last differential |
| **Incremental** | Changes since the last backup **of any kind** | **Fastest** | Full + **every** incremental since |
~ Differential: **D**istance from the full. Incremental: one step at a time.
$ Full on Sunday. Failure on Thursday morning, after Wednesday night's backup. // Differential: Sunday + Wednesday = **2** sets // Incremental: Sunday + Mon + Tue + Wed = **4** sets
$ 500 GB full, 20 GB changes each day, none twice. Wednesday night's copy: // Incremental **20 GB**. Differential 3 x 20 = **60 GB**
## Copies that never stop
| | Mirroring | Replication |
| Copy | Exact, at the **same moment** | To another place, at once or with a small delay |
| Distance | Usually near | Often far |
| Good for | A broken disk or server | Losing a whole site |
Neither protects you from **bad changes**: a deleted table or ransomware is copied too.
## Good habits
* **3-2-1**: 3 copies, 2 kinds of storage, 1 away from the site
* One copy **offline** or unchangeable, against ransomware
* Encrypt copies, and **try a restore** on a schedule
! A backup that was never restored is only a hope. Ask for the last restore **test**.
T changewhy | Change management: why, who and the papers | isc-2 | change¦ticket¦rollback¦baseline¦approv¦version control¦emergency | 1 | No change reaches the live system without a request, a test and a yes.
## The risks
Systems stop, wrong results, security holes, fraud hidden in code.
## The path of a change
1. **Request**, with a reason
2. **Assess** risk and effect
3. **Approve**
4. **Build** in development
5. **Test**, and the user accepts
6. **Approve** for release
7. **Move** to live, by someone else
8. **Watch**, and write it down
## Who does what?
| Role | Must not |
| **Developer** | Move own code to live |
| **Tester** | Approve own code |
| **Release person** | Change the code |
| **Business owner** | Skip testing |
## Tools and papers
| Item | Shows |
| **Ticket**, change request | Who asked, why, who said yes |
| **Version control** | Every change to code, by whom, and how to go back |
| **Component inventory** | What systems we have |
| **Baseline configuration** | The approved settings |
| **Rollback plan** | How to undo it |
| **Logs, monitoring** | What really happened |
| **Build automation** | Same steps each time |
## Emergencies
Fix first is fine, if there is an **emergency** procedure: limited access, a log, and full approval and testing **right after**.
$ A sample of 40 changes: 3 have no approval, 1 was moved by its own developer. // Exceptions: **4 of 40** if all are different changes. Two different controls failed
! To test for changes nobody approved, start from the **live system's** list of changes and look for tickets. Not the other way round.
T envtests | Environments and kinds of tests | isc-2 | staging¦unit test¦integration test¦acceptance¦regression¦sandbox¦development environment¦near-exact¦code review | 1 | Build here, try there, and only then go live.
## The places
| Place | Used for |
| **Development** | Writing code |
| **Test** | Finding errors |
| **Staging** | A near copy of live, for the last rehearsal |
| **Production** | The live system, with real users |
Keep them **apart**. Never use real customer data in the first three, unless it's masked.
## The tests, in order
| Test | Asks | By |
| **Unit** | Does this one piece work? | Developer |
| **Integration** | Do the pieces work together? | Developers, testers |
| **System** | Does the whole thing meet the needs? | Testers |
| **Acceptance** | Does it do what the **user** needs? | Users |
Others:
| Test | Asks |
| **Regression** | Do the **old** functions still work? |
| **Performance**, stress | What about 10,000 users at once? |
| **Security** | Can it be broken into? |
~ "**U** **I**nvite **S**ome **A**unts": Unit, Integration, System, Acceptance.
$ A new tax screen works alone. Linked to payroll, the total is wrong. // Unit test passed. **Integration** test failed
$ After adding a discount box, printing stops working. // A **regression** test would have found it
* **Code review**: another person reads the code before it moves on.
* **Acceptance criteria** are written **before** the work, so that "done" is clear.
! **Users** do acceptance testing, not developers. A developer's OK isn't a user's OK.
T cutover | Moving to the new system | isc-2 | cutover¦parallel¦pilot¦phased¦direct¦old and new¦one branch¦turns on¦go live | 1 | Four ways to switch, from risky and cheap to safe and costly.
## The four ways
| Way | How | Risk | Cost |
| **Direct** | Old off, new on, same day | **Highest** | Lowest |
| **Parallel** | Both run, compare results | **Lowest** | Highest: double work |
| **Pilot** | New system in **one group** or place first | Low | Middle |
| **Phased** | One **part** of the system at a time | Middle | Middle |
~ Pilot: *who* goes first. Phased: *what* goes first.
$ New payroll. The company runs both systems for two months and compares each pay slip: **parallel** // It starts with the Denver office alone: **pilot** // It moves time cards in March and tax in June: **phased**
## Before you switch
* **Clean** and convert the data
* **Compare** old and new: record counts and totals
* Train users
* Have a way **back**
* Get a written yes from the business owner
$ The old ledger has 18,420 customers owing $2,910,000. The new one has 18,420 owing $2,901,000. // Count agrees, money is **$9,000** short. Don't sign off yet
## After
Look back in a few weeks: does it work, what broke, were rights set up right?
## Which one?
| Fact | Fits |
| An error could hurt someone or stop pay | **Parallel** |
| Old system is dead already | **Direct** |
| Many alike branches | **Pilot** |
| Separate modules | **Phased** |
! Parallel is safest but isn't always possible. If old and new work in very different ways, there's nothing to **compare**.
T patching | Patch management | isc-2 isc-5 | patch¦vendor announces¦serious flaw¦vulnerab¦zero.day | 1 | Close known holes fast, without breaking what works.
## The steps
1. **Know** what you have: an inventory
2. **Watch** for new patches
3. **Rank** by danger
4. **Schedule**
5. **Test** in a safe place
6. **Deploy**, with a way back
7. **Check** it went on
8. **Watch** and report
## What goes first?
| Patch | How fast |
| Flaw **attackers use now**, on a machine open to the internet | At once: emergency path |
| Serious, not used yet | Days |
| Small, inside only | Next normal date |
* Rank by three things: how bad, how likely, and how important the **machine** is.
* No patch yet? That's a **zero-day**. Use another control: block the port, cut the machine off, watch it closely.
$ Policy: critical patches within 14 days. Test of 50 machines: 44 in time, 4 late, 2 not patched. // Deviations: 6 of 50 = **12%** // Say what it means: 6 machines were open to a known attack
## Old systems
No more patches from the vendor? Replace it, or **separate** it from the network and write down who accepted the risk.
## Who runs it in the cloud?
| | Operating system patches |
| IaaS | **You** |
| PaaS, SaaS | Provider |
! Quick doesn't mean untested. Even an **emergency** patch gets a short test and a record.
T cicd | Automated releases and configuration | isc-2 | pipeline¦continuous¦configur¦ten times¦automat¦baseline¦drift¦hardening | 1 | When code goes live many times a day, the control moves into the pipeline.
## The words
| Word | Meaning |
| **Continuous integration** (CI) | Code is joined and tested automatically, many times a day |
| **Continuous delivery** | Always ready to go live. A person presses the button |
| **Continuous deployment** (CD) | Goes live by itself if all tests pass |
## Where the controls went
| Old way | In a pipeline |
| Signed form | A second person must approve the code before it can join |
| Tester's checklist | Automatic tests that **stop** the release |
| Release person | The pipeline, with limited rights |
| Paper file | Logs of who, what and when |
## What an auditor tests
* Who can change the **pipeline** itself, or switch off its tests?
* Can one person write, approve **and** release?
* Do failed tests really stop the release? Try one
* Are logs kept safe from change?
$ 1,200 releases in a quarter. The rule for two people is a system setting. // Test the **setting**, who can change it, and whether it changed. Then follow a small sample
## Configuration
* **Baseline**: the approved settings for each kind of machine.
* **Hardening**: turn off what isn't needed, change default passwords.
* **Drift**: settings slip away from the baseline. Scan, compare and fix.
$ Baseline: lock the screen after 10 minutes. Scan of 200 laptops: 14 have no lock. // Drift of **7%**. Ask who changed it and how
! In a pipeline the most powerful person is the one who can **edit the pipeline**. Test that access first.
T extractd | Getting data out, whole and right | isc-3 | extract¦ELT¦ETL¦complete¦export¦validat¦report from a system¦rows¦9,840 | 1 | How data is collected, and how you prove that none is missing.
## Ways to get data
| Way | Example |
| **ETL**: extract, **transform**, load | Clean first, then store. Classic warehouse |
| **ELT**: extract, load, **transform** | Store raw first, clean later. Data lake |
| **Query** or report | Ask the database |
| **API** | Program asks program |
| **Export file** | A CSV from the ledger |
| **Scraping** | Reads a screen or web page |
| **Forms, sensors, surveys** | New data at the source |
| **Full** extract | All rows each time |
| **Incremental** extract | Only rows changed since the last one |
## Is it complete and correct?
| Check | Finds |
| Record **count** at both ends | Lost rows |
| Money **total** at both ends | Changed amounts |
| First and last date and number | Cut-off periods, gaps |
| Duplicates | Double loads |
| Read the **query or filter** | Wrong rows chosen |
$ Source: 12,500 rows, $4,300,000. Extract: 12,460 rows, $4,288,000. // Missing **40** rows and **$12,000**. Find them before you use the data
## Cleaning
* Fix formats: dates, currency, spaces, upper and lower case
* Decide what a **blank** means: zero, unknown or not needed
* Keep a record of each change
## Joining sources
Match on a clean **key**. Check how many rows didn't match on **each** side.
! A report made by the client's system isn't proof by itself. Test **completeness and accuracy** first.
T stores | Warehouses, lakes, marts and schemas | isc-3 | warehouse¦lake¦mart\b¦schema¦star\b¦snowflake¦fact table¦dimension¦raw | 1 | Where data lives, and how its tables are shaped.
## Kinds of storage
| Store | Holds | For |
| **Operational** database | Today's transactions | Running the business |
| **Data warehouse** | Cleaned, structured history from many systems | Reports and analysis |
| **Data mart** | A small part of it for **one team** | Sales or finance |
| **Data lake** | **Raw** data of every kind, form set later | Data science |
| **Lakehouse** | Lake with warehouse order on top | Both |
~ Warehouse: goods on labeled shelves. Mart: the corner shop. Lake: all water flows in.
$ A finance team wants clean sales figures for its own reports: **data mart** // Engineers save years of sensor files, not sure how they'll use them: **data lake**
* A lake nobody labels becomes a **swamp**. Keep a catalog.
## Schemas
| | Star | Snowflake |
| Center | **Fact** table: numbers and keys | Same |
| Around it | **Dimension** tables, one level | Dimensions **split** into more tables |
| Joins | Few: **fast**, simple | More: slower |
| Repeated data | More | **Less** |
$ Facts: quantity, amount, date key, store key, product key. Dimensions: date, store, product. // One product table: **star** // Product points to a separate category table: **snowflake**
## Fact or dimension?
| Fact: what is measured | Dimension: how you look at it |
| Amount, units, cost | Date, store, customer, product |
! "Raw", "any form", "decide later" means **lake**. "Clean", "structured", "history" means **warehouse**.
T dlife | The life of data | isc-3 isc-6 | life cycle¦dispos¦retention¦archiv¦destroy¦deleted¦last stage | 1 | From birth to safe disposal, with a control at each stage.
## The stages
| Stage | What happens | Control |
| 1 **Define** | What do we need, and why? | Name an owner |
| 2 **Create or capture** | Typed, scanned, received | Input checks, consent |
| 3 **Prepare** | Cleaned, labeled | Record what changed |
| 4 **Use** and share | Reports, decisions | Access by need |
| 5 **Store** and archive | Kept, moved to cheap storage | Backup, encryption |
| 6 **Dispose** | Deleted for good | Proof of deletion |
Lists differ between books. The order doesn't: **created, used, stored, removed**.
## Keep or delete?
* A **retention policy** gives each kind of data a time, from law and business need.
* Too short: you break a law. Too long: more to **lose** in a breach.
* A lawsuit starts a **legal hold**: stop deleting anything linked to it.
$ Policy: job applications kept 2 years. The file holds some from 6 years ago. // Exception: the **deletion** control didn't work. Risk: privacy law, bigger breach
## How to destroy
| Method | For |
| **Overwrite** | Disks you will use again |
| **Degauss** (strong magnet) | Magnetic disks and tapes, not flash |
| **Shred**, burn | Paper, disks at the end |
| **Destroy the key** (crypto-shred) | Encrypted data, the cloud |
* Also think of **copies**: backups, test systems, spreadsheets, vendors.
! Pressing delete removes the **pointer**, not the data. It can still be brought back.
T relmodel | Tables, keys and integrity rules | isc-3 | primary key¦foreign key¦integrity¦data dictionary¦does not exist¦attribute¦relational¦refers to | 1 | How tables connect, and the rules that keep them honest.
## The words
| Word | Meaning |
| **Table** | One kind of thing: vendors |
| **Row**, record | One vendor |
| **Column**, attribute, field | One fact: city |
| **Primary key** | The column that picks out **one** row. Unique, never blank |
| **Foreign key** | A column that holds another table's primary key |
| **Composite key** | Two or more columns together as the key |
$ Vendors: **VendorID** (key), Name. Invoices: **InvoiceID** (key), VendorID (foreign key), Amount. // The foreign key links each invoice to one vendor
## The rules
| Rule | Says | Broken by |
| **Entity integrity** | A primary key is never blank or repeated | Two vendors with ID 88 |
| **Referential integrity** | A foreign key must exist in the other table | An invoice for vendor 999, who isn't there |
| **Domain integrity** | A value must be of the right kind | "Blue" in a date field |
* A row that points to nothing is an **orphan**. In payables it may be a fake vendor or a deleted one.
## How many?
| Link | Example |
| One to one | Worker and badge |
| One to many | Customer and orders |
| Many to many | Orders and products. Needs a table **in between** |
## Data dictionary
**Data about data**: each field's name, type, size, meaning, allowed values and owner. Read it **before** you query.
$ The dictionary says: status 3 = void. An auditor adds up all payments and includes status 3. // The total is **too high**
! A foreign key may repeat, and may be blank if allowed. A **primary** key never.
T normalz | Normal forms | isc-3 | normal form¦normaliz¦Phone1¦depends on¦repeat¦ProductName¦every invoice line | 1 | Store each fact once.
## Why?
A fact stored in ten rows must be changed in ten rows. Miss one, and the data disagrees with itself.
## Three steps
| Form | Rule | Broken by |
| **1NF** | One value in each box, no repeating columns | Phone1, Phone2, Phone3 |
| **2NF** | 1NF, and every fact depends on the **whole** key | ProductName in a table with the key Order + Product |
| **3NF** | 2NF, and no fact depends on a **non-key** fact | Customer city in an invoice table |
~ Every fact depends on "**the key** (1), **the whole key** (2) and **nothing but the key** (3)".
## Watch one table improve
Start: OrderID, ProductID, ProductName, Quantity, CustomerID, CustomerCity
| Problem | Fix |
| ProductName depends only on ProductID | Move to **Products** |
| CustomerCity depends on CustomerID | Move to **Customers** |
| Quantity depends on both keys | **Stays** in the order lines |
$ Result: Orders (OrderID, CustomerID), Lines (OrderID, ProductID, Quantity), Products (ProductID, ProductName), Customers (CustomerID, City). // Each fact now lives in **one** place
## What goes wrong without it?
| Problem | Example |
| **Update** | City changed in some rows only |
| **Insert** | Can't add a product until someone orders it |
| **Delete** | Remove the last order, lose the customer |
* More tables means more **joins**, so slower reports. That's why a **warehouse** often repeats data on purpose.
! 2NF can only be broken when the key has **two or more** columns.
T sqlbase | SQL: choosing rows and columns | isc-3 | SELECT¦WHERE¦ORDER BY¦sorts?¦LIKE¦DISTINCT¦BETWEEN¦sale_date¦function gives¦NULL¦substring | 1 | Read a query aloud and say which rows come back.
## The parts, in writing order
| Part | Does |
| **SELECT** | Which columns |
| **FROM** | Which table |
| **JOIN ... ON** | Add another table |
| **WHERE** | Which **rows** |
| **GROUP BY** | Put rows in groups |
| **HAVING** | Which **groups** |
| **ORDER BY** | Sort. **DESC** = largest first |
F SELECT VendorID, Amount FROM Payments WHERE Amount > 5000 ORDER BY Amount DESC
## Conditions
| Write | Means |
| = , <> | Equal, not equal |
| BETWEEN 1 AND 5 | 1 and 5 **included** |
| IN ('NY','NJ') | One of the list |
| LIKE 'A%' | Starts with A. % is any text |
| IS NULL | Blank. Never write = NULL |
| AND, OR, NOT | Join them. Use brackets |
$ WHERE State = 'NY' OR State = 'NJ' AND Amount > 1000 // AND goes first: **all** of NY, and only large NJ // Fix: (State = 'NY' OR State = 'NJ') AND Amount > 1000
## Text functions
| Function | Example | Gives |
| SUBSTRING(x, start, length) | ('NY-4471',1,2) | NY |
| LEN or LENGTH | ('Audit') | 5 |
| UPPER, LOWER | ('ny') | NY |
| TRIM | (' ab ') | ab |
| CONCAT | ('A','-1') | A-1 |
* **DISTINCT** removes repeated rows from the result.
## Is the result complete?
$ Wanted: all of 2026. Query: WHERE SaleDate > '2026-01-01' AND SaleDate < '2026-12-31' // Leaves out **January 1 and December 31**. Use >= and <=
! Other commands **change** data: INSERT, UPDATE, DELETE. An auditor should have read-only rights.
T sqlagg | SQL: counting and grouping | isc-3 | COUNT¦SUM\(¦GROUP BY¦HAVING¦AVG¦total orders¦paid more than¦aggregate | 1 | Totals for each group, and the filter that works on totals.
## The five functions
| Function | Gives | Blanks |
| **COUNT(*)** | Number of rows | Counted |
| **COUNT(column)** | Rows with a **value** there | **Skipped** |
| **SUM** | Total | Skipped |
| **AVG** | Average | Skipped, so it isn't the same as zero |
| **MIN, MAX** | Smallest, largest | Skipped |
$ 100 customers, 12 with no phone. // COUNT(*) = **100**. COUNT(Phone) = **88**
$ Scores 10, 20, blank. // AVG = 30 / 2 = **15**, not 10
## Groups
F SELECT VendorID, SUM(Amount) FROM Payments GROUP BY VendorID HAVING SUM(Amount) > 100000
* One result row for **each** vendor.
* Every column in SELECT must be in GROUP BY or inside a function.
## WHERE or HAVING?
| | WHERE | HAVING |
| Filters | **Rows** | **Groups** |
| Works | **Before** grouping | **After** grouping |
| Can use SUM? | No | Yes |
$ Payments: A 600, A 700, B 1,200, C 400. // WHERE Amount > 500, then group: A 1,300, B 1,200 // HAVING SUM(Amount) > 1250: only **A**
## Order in which it runs
FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
$ Find possible double payments: // GROUP BY VendorID, InvoiceNo, Amount HAVING COUNT(*) > **1**
! "Vendors with **payments** over $1,000" is WHERE. "Vendors with a **total** over $1,000" is HAVING.
T sqljoin | SQL: joining tables | isc-3 | join¦no matching¦joined¦Table A¦tables? of¦match | 1 | Which rows survive when two tables meet?
## The joins
| Join | Keeps |
| **INNER** | Only rows that match on **both** sides |
| **LEFT** | All of the **first** table, with blanks where nothing matches |
| **RIGHT** | All of the **second** |
| **FULL** | All of both |
$ 10 customers. 7 have one order each, 3 have none. 2 orders have no known customer. // INNER: **7**. LEFT from customers: **10**. RIGHT to orders: **9**. FULL: **12**
## Find what is missing
F SELECT P.PayID FROM Payments P LEFT JOIN Orders O ON P.OrderID = O.OrderID WHERE O.OrderID IS NULL
This lists payments with **no** purchase order.
~ Left join, then "**is null**": the hunt for things with no partner.
## When rows grow
If a key repeats in the second table, each match makes a new row.
$ 1,000 payments joined to a vendor table give 1,015 rows. // Some vendor IDs are in the vendor table **twice**. Totals are now too high
* Compare the row count **before and after** every join.
## Audit uses
| Look for | Join |
| Workers with a vendor's bank account | Employees to vendors on **bank account** |
| Shipments never billed | Shipments LEFT JOIN invoices, invoice is null |
| Pay to people who left | Payroll to staff list, where the end date is earlier than the pay date |
| Bills never paid | Invoices LEFT JOIN payments |
! A condition on the second table in WHERE turns a LEFT join into an inner one. Put it in the **ON** part, or test for null.
T procmodel | Reading a process diagram | isc-3 isc-1 | flowchart¦BPMN¦diamond¦lane¦data flow¦diagram¦create vendor¦bottleneck¦narrative | 1 | The symbols, and the weak spots to look for.
## Three kinds
| Diagram | Shows |
| **Flowchart** | Steps, papers and decisions in order |
| **Data flow diagram** | Where data comes from, goes and rests. No timing, no decisions |
| **BPMN** | Business steps in **lanes**, one for each person or team |
## Symbols
| Shape | Flowchart | BPMN |
| Rectangle | A step | A task (round corners) |
| **Diamond** | A decision | A gateway: split or join |
| Circle | Link to another place | Start (thin), end (thick) |
| Sheet with a wavy foot | A document | |
| Cylinder | A database | A data store |
| Solid arrow | Next step | Next step in the same company |
| **Dashed** arrow | | A message between companies |
* A **pool** is a company. A **lane** is a person or team in it.
## Look for
| Weak spot | On the diagram |
| Duties not split | Two clashing steps in **one lane** |
| Missing check | An arrow to payment with no approval |
| Waiting | Many arrows into one person |
| Double work | The same data typed twice |
| Dead end | A "no" from a diamond that leads nowhere |
$ The lane "Buyer" holds: add vendor, place order, approve bill. // One person can invent a vendor and pay it. **Split** the steps
$ A "no match" arrow from the invoice check goes to "pay". // The check has no effect
! A diagram shows how work **should** go. Watch the real work before you trust it.
`);
