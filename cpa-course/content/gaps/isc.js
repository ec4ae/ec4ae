/* ISC: topics in the 2027 blueprint that needed more room, and more practice. Same format as the lessons. */
COURSE.add('ISC',String.raw`
#+ isc-1
## Blueprint focus: COBIT, and the 2027 change-over
ISACA released **COBIT 7** in November 2026. The AICPA set these dates:
| Exam taken | What is tested |
| Through June 30, 2027 | COBIT **2019** |
| July 1 to December 31, 2027 | Only what **both** versions share |
| From January 1, 2028 | COBIT **7** |
The blueprint asks for three lists. Learn these, not the names of all 40 objectives.
**Six principles of a governance system:** (1) gives **value** to stakeholders; (2) **holistic**: parts work together; (3) **dynamic**: change one thing, look at the rest; (4) **governance apart from management**; (5) **tailored** to the business; (6) covers the business **end to end**.
**Three principles of the framework:** built on a **conceptual model**; **open and flexible**; **aligned** to major standards.
**Seven components:** processes; organizational structures; principles, policies and frameworks; information; culture, ethics and behavior; people, skills and competencies; services, infrastructure and applications.
## Blueprint focus: does the real process match the document?
1. Get the flowchart or narrative.
2. Watch the work, and follow one item through.
3. List each gap: a step skipped, a step added, a different person, a different form.
4. Ask why, and what risk it creates.
$ The chart says: order, credit check, ship, bill. In practice the warehouse ships first when a sales manager calls. // Gap: goods leave with **no credit check**. Risk: bad debts, and a control that is not operating
* **Improve** a process by removing repeat typing, letting a robot do rule-based steps, outsourcing what others do better, and moving checks **earlier**.
? Which is one of the COBIT principles for a governance system?
+ Governance is kept distinct from management
- Every company uses the same design
- IT works apart from the rest of the business
- Controls never change once set
= The six principles include separating governance from management. The other choices are opposites of real principles.
? Which is a component of a governance system under COBIT?
+ Culture, ethics and behavior
- Risk appetite
- Audit opinion
- Market share
= The seven components are processes, structures, policies, information, culture, people, and services.
? Which is a principle for a governance framework, as opposed to a governance system?
+ It should be open and flexible
- It should create value for stakeholders
- It should be tailored to the business
- It should be dynamic
= Framework principles: based on a conceptual model, open and flexible, aligned to major standards.
? A flowchart shows that receiving staff count goods before seeing the quantity ordered. In fact they copy the quantity from the order. What is the result?
+ The control does not operate as designed, and short deliveries may be missed
- The process is faster, so the chart should be ignored
- There is no risk, since the quantity is correct
- The control is automated
= A blind count gives an independent check. Copying the number removes it.
? Which task is best suited to robotic process automation?
+ Copying invoice fields from emails into the ERP system by fixed rules
- Judging if a new customer is honest
- Setting next year's strategy
- Negotiating with a supplier
= Robots do well with repeated, rule-based steps on structured data.
? What does an operating system do?
+ Manages the hardware and runs applications
- Routes traffic between networks
- Stores data for analysis
- Filters network traffic
= Routers route, firewalls filter, and data warehouses store data for analysis.
? Which device is an end-user device?
+ A laptop
- A router
- A database server
- A load balancer
= End-user devices are the ones that people work on directly.
? A hospital uses its own private cloud for patient data and a public cloud for its website, linked together. This is:
+ A hybrid cloud
- A community cloud
- Software as a service
- A private cloud
= Hybrid means that private and public environments work together.
? How do two companies' systems exchange purchase orders and invoices in a set format with no paper?
+ Electronic data interchange
- A hypervisor
- A data lake
- A virtual private network
= Electronic data interchange passes standard documents from computer to computer.
? Under COSO guidance on cloud computing, what comes first?
+ Decide how much risk is acceptable and how the cloud fits the strategy
- Sign with the cheapest provider
- Move all data, then write policies
- Ask the provider to accept all the risk
= Governance and risk appetite come before choosing a provider or model.
% COBIT versions: exam through June 30, 2027 :: COBIT 2019
% COBIT versions: exam from July to December 2027 :: Only content common to 2019 and 7
% Seven COBIT components :: Processes; structures; policies; information; culture; people; services and infrastructure

#+ isc-2
## Blueprint focus: business impact analysis, step by step
1. List the business **processes** and the systems they need.
2. Ask what happens if each one stops: money, customers, law, safety. By hour and by day.
3. Set the longest outage (**RTO**) and data loss (**RPO**) that is bearable.
4. Find what each needs: people, sites, vendors, data.
5. **Rank** them, and get management's approval.
* **Mirroring**: an exact copy, at once, usually near. **Replication**: copies to another place, at once or on a schedule. Neither replaces a **backup**: a bad change or deletion is copied too.
$ **Availability** = (agreed service time - downtime) ÷ agreed service time. Agreed 720 hours, down 9. // 711 / 720 = **98.75%**
## Blueprint focus: moving a change safely
| Environment | Used for |
| **Development** | Writing code |
| **Test** | Trying it, with made-up or masked data |
| **Staging** | Last rehearsal on a copy of production |
| **Production** | Real work |
| Tool or record | What it does |
| **Ticket** | Holds the request, approval and history |
| **Version control** | Keeps every edit |
| **Test library** | Saved tests to run again |
| **Build automation** | Puts code together the same way each time |
| **Component inventory** and **baseline** | What we have, and the approved settings |
| **Rollback plan** | How to go back |
* **Continuous integration and deployment**: small changes flow to production many times a day. Approval is built into the **pipeline**: a second person's code review, automatic tests that must pass, and no way to go around it. Test the **pipeline's settings** and who can change them.
* **Patching**: find, **rank by risk**, test, schedule, deploy, check that it worked, and watch.
? What is the first step of a business impact analysis?
+ Identify the business processes and the systems that support them
- Buy backup hardware
- Restore a backup as a test
- Write a press statement
= You cannot rank what you have not listed. Impact, limits and ranking follow.
? A clerk deletes a customer table by mistake. The database is mirrored in real time. What is the result?
+ The deletion is copied to the mirror, so a backup is needed
- The mirror still has the table
- The mirror blocks the deletion
- No data is lost
= A mirror repeats every change, good or bad. It guards against hardware failure and not against mistakes.
? Agreed service time is 500 hours a month and the system was down for 6 hours. What was availability?
+ 98.8%
- 99.4%
- 94.0%
- 98.2%
= (500 - 6) / 500 = 98.8%.
? Before go-live, where should a change be tried on a near-exact copy of the live system?
+ Staging environment
- Development environment
- Production environment
- Data warehouse
= Staging mirrors production so that the last test is realistic.
? An update made the payroll system fail on Friday night. Which document should tell the team how to go back to the old version?
+ Rollback plan
- Business impact analysis
- Service level agreement
- Data dictionary
= A rollback, or back-out, plan is prepared before a change goes live.
? A company releases code ten times a day through an automated pipeline. Which control best replaces a weekly change board?
+ The pipeline requires another person's review and passing tests before release
- Developers email the manager after each release
- Developers have full access to production
- Changes are reviewed once a year
= A preventive control in the pipeline works for every change, at any speed.
? In that kind of pipeline, what should an auditor check with special care?
+ Who can change the pipeline's settings or skip its checks
- The color of the dashboard
- The number of developers
- The cost of the software
= If someone can turn off the review, the control does not protect production.
? A vendor announces a serious flaw that is being used by attackers. What should happen to the patch?
+ Move it to the front, test it quickly and deploy it
- Wait for the usual quarterly cycle
- Deploy it to production with no test at all
- Ignore it if the system runs well
= Patches are ranked by risk. Speed matters, but a short test still guards against outages.
? A bank turns on a new system in one branch, and in the others only after it works well. Which approach is this?
+ Pilot
- Direct
- Parallel
- Rollback
= One group goes first. In a parallel approach, everyone runs old and new together.
? An approved baseline says that logging must be on. A scan finds it off on 3 of 50 servers. This is:
+ A deviation in the operation of a configuration control
- A design deficiency in the baseline
- A business impact
- A normal difference
= The rule was well designed, but it was not followed on three servers.
% Availability formula :: (Agreed service time - downtime) / agreed service time
% Does mirroring replace backups? :: No. Mistakes are copied too

#+ isc-3
## Blueprint focus: getting data out and joining it
| Way to extract | Use |
| **Full** extract | First load, or small tables |
| **Incremental** | Only what changed since last time |
| **Query** or report | A set question |
| **API** | Program to program |
| **Web scraping** | Data on a page, if allowed |
* **Star schema**: one fact table, simple dimension tables. Fast to query, with repeated data. **Snowflake**: dimensions are split further. Less repetition, more joins.
* **Joining sources**: agree the **key**, format, dates, units and currency. Compare **row counts before and after**. More rows than you began with means a key that is not unique.
| Text function | Result |
| UPPER('abc') | ABC |
| TRIM('  abc ') | abc |
| LENGTH('abc') | 3 |
| SUBSTRING('INV-2027', 5, 4) | 2027 |
| CONCAT('A', 'B') | AB |
$ SELECT dept, COUNT(*) FROM staff WHERE SUBSTRING(hire_code, 1, 2) = '26' GROUP BY dept // Counts staff by department whose code begins with 26
? A table of 1,000 payments is joined to a vendor table and returns 1,040 rows. What is the likely cause?
+ Some vendor numbers appear more than once in the vendor table
- Some payments have no vendor
- The WHERE clause is too strict
- Payments were deleted
= A repeated key makes extra matches. Missing vendors would lower the count in an inner join.
? What is the main difference between a star and a snowflake schema?
+ A snowflake splits dimension tables into further related tables
- A star has no fact table
- A snowflake has no keys
- A star is used only for text
= Both have a fact table in the middle. The snowflake's dimensions are normalized.
? A field holds codes such as 'NY-4471'. Which function gives 'NY'?
+ SUBSTRING(code, 1, 2)
- LENGTH(code)
- UPPER(code)
- COUNT(code)
= It takes two characters, starting from the first.
? The auditor asks for all 2026 sales. The query used was: WHERE sale_date >= '2026-01-01' AND region <> 'WEST'. What is the problem?
+ West region sales are missing, so the set is not complete
- It has sales of 2025
- It has duplicate rows
- Nothing is wrong
= The second condition removes a whole region. Always read the filter before using the data.
? A marketing team needs a small set of cleaned sales data for its own reports. What fits best?
+ Data mart
- Data lake
- Operational database
- Backup tape
= A data mart is a subset of the warehouse for one team or topic.
? A company keeps raw sensor files, emails and images until it decides how to use them. Where?
+ Data lake
- Data mart
- Relational database in third normal form
- Data dictionary
= A lake takes any format with no set structure at the start.
? What does a data dictionary hold?
+ The name, type, meaning and rules of each field
- A copy of all the data
- The list of users
- Customer passwords
= It is the reference for what each field means and what values are allowed.
? In a process diagram, the same lane has "create vendor", "approve invoice" and "release payment". What improvement is most needed?
+ Give these steps to different people
- Add more diamonds
- Combine the steps to save time
- Remove the lane
= One person can invent a vendor and pay it. The duties must be split.
? An order table has a customer number that does not exist in the customer table. Which rule is broken?
+ Referential integrity
- First normal form
- Encryption
- Availability
= Each foreign key must match a primary key in the related table.
? A table stores three phone numbers in Phone1, Phone2 and Phone3 columns. Which rule does it break?
+ First normal form
- Second normal form only
- Third normal form only
- None
= Repeating groups break first normal form. Each number should have its own row in a related table.
? What is the last stage of the data life cycle?
+ Secure disposal
- Analysis
- Storage
- Creation
= Data is kept only as long as law and business need, and is then destroyed safely.
% More rows after a join than before :: The key is repeated in the other table
% Star or snowflake: fewer joins :: Star

#+ isc-4
## Blueprint focus: all 18 CIS Controls
| No. | Control | Why it matters |
| 1, 2 | List of **devices**, list of **software** | You cannot protect what you do not know |
| 3 | Data protection | Know, sort and guard data |
| 4 | Secure settings | Default settings are weak |
| 5, 6 | **Accounts**, **access** | Attackers use valid logins |
| 7 | Continuous **vulnerability** management | Find holes before others do |
| 8 | Audit **logs** | To see and rebuild an attack |
| 9, 10 | **Email and browser**, **malware** | Main ways in |
| 11 | Data **recovery** | Backups beat ransomware |
| 12, 13 | Network devices, network **monitoring** | Weak gear, unseen moves |
| 14 | **Training** | People are targets |
| 15 | Service **providers** | Their breach is your breach |
| 16 | Application security | Bugs in code |
| 17 | **Incident response** | Be ready |
| 18 | **Penetration testing** | Try it like an attacker |
## Blueprint focus: the NIST family
| | Parts | Purpose |
| **Cybersecurity Framework** | Core (functions, categories, subcategories), Tiers, Profiles | Manage cyber risk, any size |
| **Privacy Framework** | Core, Profiles, Tiers | Manage risk to **people** from data use, even with no breach |
| **SP 800-53** | Catalog of security **and** privacy controls | Protect operations, assets and people. Needed for federal systems |
* **Data processing risk** in the Privacy Framework: harm can come from **normal, allowed** use, such as tracking, and not only from hackers.
## Blueprint focus: HIPAA and GDPR words
* **Protected health information**: health data that points to a person, in any form. The **Privacy** Rule covers all forms. The **Security** Rule covers **electronic** only.
* **Use or give out with no written permission** for **treatment, payment and operations**. Marketing needs permission.
* **GDPR principles**: lawful, fair and open; set purpose; no more data than needed; accurate; kept only as long as needed; secure. The controller must also **show** that it complies.
? Why does CIS list hardware and software inventory first?
+ An organization cannot defend assets that it does not know about
- Because it is needed for depreciation
- Because it is the most expensive
- Because the law requires it
= Unknown devices are not patched or watched. Every later control depends on the list.
? Which CIS Control most directly helps a company recover from ransomware without paying?
+ Data recovery
- Email and browser protection
- Audit log management
- Penetration testing
= Tested backups, kept away from the network, let the company restore its data.
? How does the NIST Privacy Framework differ from the Cybersecurity Framework?
+ It also covers harm to people from authorized uses of their data
- It is required by law for all companies
- It covers only federal agencies
- It has no profiles
= Privacy risk can come from ordinary processing. Both are voluntary and use a core, profiles and tiers.
? What is NIST SP 800-53?
+ A catalog of security and privacy controls
- A law on health data
- A contract standard for card payments
- A type of SOC report
= Federal systems must use it. Others may choose to.
? A clinic faxes a patient's record to a specialist who will treat the patient. Is written permission needed under HIPAA?
+ No, since sharing for treatment is allowed
- Yes, always
- Yes, since a fax is not electronic
- No, since faxes are not covered
= Treatment, payment and health care operations do not need authorization.
? The HIPAA Security Rule applies to:
+ Electronic protected health information
- Paper charts only
- All business data of a hospital
- Spoken words between doctors
= The Privacy Rule covers all forms. The Security Rule deals with the electronic form.
? A shop collects birth dates from EU customers "in case they are useful later." Which GDPR principle does this break?
+ Data minimization
- Accuracy
- Portability
- Accountability only
= Collect only what is needed for a stated purpose.
? A US company with no office in Europe sells to customers in Spain, in euros and Spanish. Does GDPR apply?
+ Yes, since it offers goods to people in the EU
- No, since it has no EU office
- No, since it is a US company
- Only if it has 250 employees
= The law reaches companies outside the EU that aim at people inside it.
? A company compares where its security is now with where it wants to be. Which part of the NIST Cybersecurity Framework does it use?
+ Profiles
- Tiers
- Informative references
- Baselines
= A current and a target profile show the gap.
? Which goal belongs to PCI DSS?
+ Regularly monitor and test networks
- Publish all security incidents
- Give customers the right to erase data
- Rate risk tiers from 1 to 4
= It is one of the six goals. The right to erase is from GDPR, and tiers are from NIST.
% NIST Privacy Framework functions :: Identify-P, Govern-P, Control-P, Communicate-P, Protect-P
% HIPAA uses allowed with no written permission :: Treatment, payment, health care operations
% Three parts of both NIST frameworks :: Core, profiles, tiers

#+ isc-5
## Blueprint focus: attacks the exam names
| Attack | In one line |
| **Buffer overflow** | Sends more data than the space holds, to run its own code |
| **Race condition** | Slips in between the check and the use |
| **Covert channel** | Hides data in a path not meant for it |
| **Replay** | Records a valid message and sends it again |
| **Return-oriented** | Strings together bits of the program's **own** code |
| **Mobile code** | Harmful code that arrives with a web page or file |
| **Cross-site scripting** | Puts a script in a trusted page, and runs in **visitors'** browsers |
| **On-path** | Sits between two parties |
| **Spoofing** | Pretends to be another address or person |
**Who attacks?** Insider, outsider, criminal, **nation-state**, activist. Ask about their skill, money and motive.
**Stages:** (1) **reconnaissance**; (2) gain access; (3) **escalate** rights; (4) keep access; (5) exploit the network; (6) **cover tracks**.
## Blueprint focus: risks by place
| Place | Risks | First defenses |
| **Cloud** | Wrong settings, shared space, weak logins, provider outage | Check settings, multifactor, contract |
| **Internet of Things** | Default passwords, no patches, left on for years | Separate network, change passwords |
| **Phones and tablets** | Loss, public Wi-Fi, bad apps, mixed private use | Device management, remote wipe, encryption |
| **Partners** | Their weak access is a door to you | Limit access, review SOC reports |
* **Threat landscape**: all the threats you face now. **Threat modeling**: work through a system, ask what could go wrong, and what to do.
* **Acceptable use policy**: what staff may do with company devices and data. For **own devices**: which are allowed, required locks, right to **wipe** company data, what happens on leaving. Staff sign it.
## Blueprint focus: who decides on access?
| Model | Who decides | Fits |
| **Discretionary** | The **owner** of the file | Small office |
| **Role-based** | The **job** | Most companies |
| **Mandatory** | **Labels** set by the system | Military |
* An **access control list** states who may do what to a file. A **smart card** is something you have. A **PIN** opens it.
* **Zero trust**: check every request, even from inside. **Allowlist**: only named programs may run. **Need to know**: your rank does not matter if your task does not need it.
## Blueprint focus: testing security
A finding in a **security assessment report** has: the rule, what was found, why it matters, the cause, and what to do. Rank findings by risk.
? An attacker captures a valid login message and sends it again later to get in. What attack is it?
+ Replay
- Buffer overflow
- Covert channel
- Phishing
= Time stamps and one-time tokens stop old messages from working again.
? A program checks that a file is safe and opens it a moment later. An attacker swaps the file in between. This is a:
+ Race condition
- Buffer overflow
- Denial of service
- Replay attack
= The attack uses the gap between the check and the use.
? A web form accepts far more text than the space set aside for it, and the extra text runs as code. This is:
+ A buffer overflow
- Cross-site scripting
- A covert channel
- Password spraying
= The input spills past its space in memory. Checking input length prevents it.
? An attacker posts a comment with a hidden script on a shop's site. The script runs in other visitors' browsers. This is:
+ Cross-site scripting
- SQL injection
- Spoofing
- A worm
= The script uses the visitors' trust in the site. SQL injection would attack the database.
? In which stage does an attacker study staff names and open network ports before trying anything?
+ Reconnaissance
- Escalation of privileges
- Covering tracks
- Maintaining access
= Gathering information comes first.
? An attacker with a normal user's login finds a way to become an administrator. This stage is:
+ Escalation of privileges
- Reconnaissance
- Covering tracks
- Network exploitation
= The attacker moves from low to high rights.
? A factory adds 300 smart sensors. Which step best limits the risk they bring?
+ Put them on a separate network segment and change the default passwords
- Give them administrator rights
- Connect them to the finance network
- Turn off logging to save space
= These devices are often weak, so keep them away from important systems.
? What should a policy for employees' own phones include?
+ The company's right to remove its data from the phone, and required screen locks
- A ban on all screen locks
- A right for staff to share logins
- A duty to use public Wi-Fi
= The policy must protect company data on devices that the company does not own.
? In an agency, files are labeled secret or top secret, and the system compares labels with each person's clearance. Owners cannot change this. Which model is it?
+ Mandatory access control
- Discretionary access control
- Role-based access control
- Allowlisting
= Labels and system rules decide, and not the owner.
? A file's creator decides who may read it. Which model is it?
+ Discretionary
- Mandatory
- Role-based
- Zero trust
= The owner has discretion over access.
? A director asks for access to a payroll file that has nothing to do with the director's work. Which principle says no?
+ Need to know
- Defense in depth
- Nonrepudiation
- Availability
= Rank alone is not a reason. Access follows the task.
? Which control is corrective?
+ Quarantining an infected file
- A firewall
- A review of logs
- A warning banner
= It limits damage after the event. Firewalls prevent, log reviews detect and banners deter.
? What is the purpose of vulnerability management?
+ To find, rank, fix and recheck weaknesses, again and again
- To train staff once a year
- To insure against losses
- To encrypt backups
= It is a continuous cycle and not a one-time scan.
? A policy says that all new staff take security training within 30 days. In a sample of 25, 4 took it after 60 to 90 days. What should the report say?
+ The control is suitably designed but did not operate effectively for 4 of 25
- The control is badly designed
- There is no exception, since all took it in the end
- The policy should be deleted
= The rule makes sense. The deviation is in how it was carried out.
? Which vendor connection carries the most risk?
+ A heating contractor with a standing login to the main company network
- A supplier that mails paper invoices
- A courier that picks up at the desk
- A customer who reads the public website
= Outside parties with network access are a common way in. Limit and watch such logins.
% Six stages of an attack :: Reconnaissance, gain access, escalate, maintain access, exploit, cover tracks
% Access decided by labels :: Mandatory access control
% Access decided by the owner :: Discretionary access control

#+ isc-6
## Blueprint focus: guarding data, and the cost of a breach
* **Data loss prevention** looks at data **in use** (copying to a USB stick), **in motion** (email) and **at rest** (shared drives). It can warn, block or encrypt.
* **During design**: use only the data you need, **mask** or **tokenize** it in test systems, and check code before release.
| Cost of a breach | Examples |
| **Money, now** | Investigators, notices, credit monitoring, fines |
| **Money, later** | Lawsuits, higher insurance, lost customers |
| **Operations** | Systems down, staff pulled away, rushed fixes |
* **Cyber insurance** moves part of the **money** risk to the insurer. It does not fix controls or reputation. Look at the limit, the deductible, and what is **left out**: unpatched systems, acts of war, late notice.
## Blueprint focus: event or incident? And did we follow the plan?
| | Meaning | Example |
| **Event** | Anything that can be seen | A user logs in; a firewall blocks one probe |
| **Incident** | Harms, or could soon harm, security | Malware on a server |
**A plan holds**: what counts as an incident, **roles** and phone numbers, steps, **deadlines**, who to tell, how to keep evidence, and how to learn from it.
**To test**: pick incidents from the **log**, and compare each with the plan. Who was told, when, what was done, and was there a review after?
$ Plan: tell the security head within 1 hour, contain within 4, review within 10 days. Log: found 9:00, told 9:40, contained 14:30, reviewed on day 8. // Containment took **5.5 hours**: a deviation. The others were met
? A tool stops an employee from emailing a file with 400 Social Security numbers. What is this tool?
+ Data loss prevention
- An intrusion detection system
- A load balancer
- A honeypot
= It spots sensitive content and blocks it from leaving.
? Which is an event but not an incident?
+ A user logs in from the usual office at the usual time
- Ransomware on a file server
- A stolen laptop with customer data
- An unknown person using an administrator account
= Events are normal observable happenings. Incidents harm or threaten security.
? What does cyber insurance do for a company?
+ Shares the financial cost of an incident
- Prevents attacks
- Removes the duty to notify customers
- Replaces an incident response plan
= Insurance shares risk. The company still has its duties and its reputation to protect.
? Which is an operational effect of a breach, not a direct financial one?
+ Order processing stops for three days
- A fine from a regulator
- Fees for investigators
- Cost of credit monitoring
= Downtime disrupts operations, although it leads to lost money later.
? A plan requires notice to the legal team within 2 hours. The log shows an incident found at 10:15 and legal told at 13:05. What does the tester report?
+ A deviation: notice took 2 hours and 50 minutes
- No deviation, since it was the same day
- A design deficiency
- No finding, as legal was told
= The plan sets the measure. 10:15 to 13:05 is over the 2-hour limit.
? Which item should always be in an incident response plan?
+ Roles, contact details and escalation steps
- The company's marketing strategy
- Employee pay rates
- The external auditor's fee
= People must know who acts, whom to call and when.
? A trade secret formula is best described as:
+ Confidential information, not personal information
- Personal information
- Public information
- Protected health information
= Privacy covers people's data. Confidentiality covers any information meant to be kept limited.
? Developers want realistic test data. Which approach protects customers best?
+ Mask the names and numbers before copying
- Copy the live data and delete it later
- Use live data on laptops only
- Ask developers to be careful
= Masking keeps the shape of the data without exposing real people.
% Data loss prevention covers data in :: Use, motion and rest
% Test incident response against :: The plan's own steps and deadlines, using the incident log

#+ isc-7
## Blueprint focus: how the Trust Services Criteria are built
* **Common criteria** (CC1 to CC9) = **security**. Used in every SOC 2.
| Series | Topic |
| CC1 to CC5 | The five **COSO** parts: environment, communication, risk, monitoring, control activities |
| CC6 | Logical and physical **access** |
| CC7 | System **operations** |
| CC8 | **Change** management |
| CC9 | Risk **mitigation**, vendors |
* Then **extra criteria** for availability (A), processing integrity (PI), confidentiality (C) and privacy (P).
* **Points of focus** help to judge. They are **not** a checklist that must be met.
* **Service commitments** are what the company **promises** customers. **System requirements** are what the system must do to keep the promises. Together they are the objectives.
$ "Our service is up 99.9% of the time" is a **commitment**. "Fail over within 5 minutes" is a **requirement**
## Blueprint focus: which report, for whom?
| Report | About | Readers |
| **SOC 1** | Controls that matter to customers' **financial reporting** | Customers and their auditors. **Restricted** |
| **SOC 2** | Security and the other four topics | People with enough knowledge. **Restricted** |
| **SOC 3** | Same topics, short, **no tests or results** | **Anyone** |
| **SOC for Cybersecurity** | A whole company's **cyber risk program**, not only a service provider's | **Anyone** |
## Blueprint focus: what goes in a system description?
SOC 2 **description criteria** ask for: services given; main commitments and requirements; **parts** of the system (infrastructure, software, people, procedures, data); incidents that mattered; the criteria and controls; **customer controls** assumed; **subservice** organizations; criteria that do not apply and why; and, for type 2, **big changes** in the period.
* **Boundary**: which parts are in and out. State it clearly.
## Blueprint focus: subservice organizations
A **vendor** is a **subservice organization** only if its controls are **needed**, with the company's own, to meet the objectives or commitments.
| | **Carve-out** | **Inclusive** |
| Vendor's controls | Left out, described | Included and tested |
| Assertion from the vendor | No | **Yes** |
| Independence from the vendor | Not needed | **Needed** |
| Common? | Very | Rare. Needs the vendor's help |
* **CSOCs**: controls that the company assumes its **vendor** has. **CUECs**: controls that it assumes its **customers** have.
## Blueprint focus: planning to report
* **Independence**: from the service organization. **Not** needed from its customers.
* **Materiality**: SOC 1 looks at whether things matter to customers' financial reporting. SOC 2 looks at whether they affect commitments, by nature as well as size.
* **Assertion**: management states that the description is fair, and that controls were suitably **designed**; for **type 2**, that they **operated effectively** for the period.
* **Written representations**: signed by management, dated **the same as the report**. A refusal is a **scope limitation**.
* **After the period**: ask about later events. If a fact turns up **after** release that would have changed the report, talk to management and consider telling users.
| Opinion | When |
| Unqualified | All good |
| **Qualified** | One or more criteria or objectives not met, but limited |
| **Adverse** | Problems are widespread |
| **Disclaimer** | Not enough evidence |
* An **exception** in one test does not by itself change the opinion. Ask if other controls still meet the objective.
? A public company wants a report on its whole cyber risk management program for investors. Which report fits?
+ SOC for Cybersecurity
- SOC 1 Type 2
- SOC 2 Type 1
- SOC 3
= It is for any organization, covers the entire program and can be used by anyone.
? A cloud provider wants a report to post on its public website. Which one fits?
+ SOC 3
- SOC 2 Type 2
- SOC 1 Type 1
- SOC 1 Type 2
= SOC 3 is for general use. It leaves out detailed tests and results.
? Which criteria are used in every SOC 2 engagement?
+ The common criteria for security
- Availability criteria
- Privacy criteria
- Processing integrity criteria
= Security is always in scope. The others are added when they fit the commitments.
? To which framework do common criteria CC1 to CC5 line up?
+ COSO Internal Control - Integrated Framework
- NIST Cybersecurity Framework
- COBIT
- PCI DSS
= The first five series match the five COSO components.
? A company says that points of focus for one criterion were not all met. What does this mean for its SOC 2 report?
+ The criterion can still be met, since points of focus are only guidance
- The opinion must be qualified
- The opinion must be adverse
- The criterion must be left out
= The practitioner judges if the criterion is met. Points of focus help in that judgment.
? "We will notify you of a breach within 48 hours," says a contract with customers. In a SOC 2 this is a:
+ Service commitment
- Complementary user entity control
- Subservice organization
- Point of focus
= It is a promise made to users about the system.
? A payroll company rents space from a landlord and uses a data center firm to host its servers. Which is likely a subservice organization?
+ The data center firm, since its controls are needed to meet the commitments
- The landlord
- Both
- Neither
= Physical security and power controls at the host are needed. Office rent has no link to the criteria.
? Under the inclusive method, what is required from the subservice organization?
+ A written assertion and independence of the auditor from it
- Nothing
- Only a contract
- A SOC 3 report
= Its controls are part of the examination, so it takes on duties much like the service organization's.
? A SOC 2 report assumes that customers remove access for people who leave. This is a:
+ Complementary user entity control
- Complementary subservice organization control
- Service commitment
- Common criterion
= The service organization's controls work only if customers do their part.
? A SOC 2 uses the carve-out method for a hosting vendor. How are the vendor's assumed controls shown?
+ As complementary subservice organization controls
- They are tested by the service auditor
- As user entity controls
- They are not mentioned
= The description names the vendor and the kinds of controls expected of it, but they are not tested.
? With whom must a service auditor be independent in a SOC 2 with a carved-out vendor?
+ The service organization
- The service organization and all its customers
- The carved-out vendor only
- No one, as it is not an audit
= Independence is needed from the responsible party. Customers and a carved-out vendor are not.
? What does management's assertion in a type 2 report include that a type 1 assertion does not?
+ That controls operated effectively throughout the period
- That the description is fairly presented
- That controls were suitably designed
- That the auditor is independent
= Both types cover the description and design. Only type 2 covers operation over time.
? Management refuses to sign the written representations in a SOC 1 engagement. What is the likely result?
+ A scope limitation that leads to a disclaimer or withdrawal
- No effect
- An unqualified opinion with a note
- A switch to SOC 3
= Representations are required evidence. Without them the auditor lacks a sufficient basis.
? How should written representations be dated in a SOC engagement?
+ As of the date of the service auditor's report
- The first day of the period
- The last day of the period
- The date of the engagement letter
= They must cover everything up to the date of the opinion.
? In a sample of 40, one access review was late. Two other controls that worked well meet the same criterion. What is the likely effect on the opinion?
+ None, but the exception is described in the test results
- Adverse opinion
- Disclaimer of opinion
- The report may not be issued
= An exception is always reported. The opinion depends on whether the criterion is still met.
? Controls for change management failed across the whole period, so that one criterion was not met. Everything else was met. Which opinion fits?
+ Qualified
- Unqualified
- Adverse
- Disclaimer
= The problem is material but limited to one area, so it is "except for".
? A month after a SOC 2 report is issued, the auditor learns of a large breach inside the period that management hid. What should the auditor do first?
+ Discuss it with management and decide if the report needs to be changed or users told
- Nothing, since the report is final
- Tell the newspapers
- Issue a SOC 3
= These are subsequently discovered facts. If they would have changed the report, users must not keep relying on it.
? Which belongs in a SOC 2 system description?
+ The infrastructure, software, people, procedures and data of the system
- The company's income statement
- The auditor's test results
- The fee for the engagement
= These five parts make up a system. Test results are in the auditor's section.
? How does a service auditor judge materiality for controls that cannot be measured in numbers?
+ By their nature and how they affect users' decisions
- As 5% of revenue
- It does not apply
- As the number of controls
= Qualitative factors matter, such as which commitment could fail and who would be harmed.
? What must a service organization do as part of its risk assessment for a SOC 2?
+ Identify risks that threaten its commitments and link controls to them
- Buy cyber insurance
- Hire the auditor to design its controls
- Copy the customer's risk register
= Controls must respond to risks to the commitments and system requirements. The auditor then makes an assessment too.
% Common criteria CC1 to CC5 :: Match the five COSO components
% SOC reports for general use :: SOC 3 and SOC for Cybersecurity
% CUEC or CSOC: controls assumed at customers :: CUEC
% Inclusive method needs :: Vendor's assertion, and auditor's independence from the vendor
% Date of written representations :: Same as the auditor's report
`);
