/* Deep dives for ISC: added to the end of each lesson, with extra questions and cards. */
COURSE.add('ISC',String.raw`
#+ isc-1
## Deep dive: who does what in the cloud
| Task | On your own site | IaaS | PaaS | SaaS |
| Building, power, cooling | You | Provider | Provider | Provider |
| Servers and virtualization | You | Provider | Provider | Provider |
| Operating system patches | You | **You** | Provider | Provider |
| Application code | You | You | **You** | Provider |
| User access and data | You | You | You | **You** |
$ A company rents virtual servers and forgets to patch the operating system. An attacker gets in. // This is IaaS, so patching was the **customer's** job
* **Why go cloud**: pay for use, grow fast, less hardware. **Why worry**: shared space, dependence on one provider, data in other countries, outages you cannot fix.
* Ask before you sign: who owns the data, where it sits, how you get it back, what uptime is promised in the **service level agreement**, and whether there is a SOC 2 report.
* **Community** cloud: shared by organizations with a common need, such as hospitals. **Hybrid**: private and public linked together.
## Deep dive: network pieces and where they sit
| Item | OSI layer |
| Cable, hub | 1 Physical |
| Switch, MAC address | 2 Data link |
| Router, IP address | 3 Network |
| TCP, ports | 4 Transport |
| Browser traffic, email | 7 Application |
* A **demilitarized zone** (DMZ) holds public servers, such as the website, apart from the inner network.
* A **virtual private network** (VPN) makes a private, encrypted path over the internet.
* **Segmentation** splits a network so that trouble in one part cannot spread.
* **Edge** computing handles data near where it is made. **IoT** devices, such as sensors, often have weak security.
## Deep dive: three layers of COBIT
* **Governance** sets direction: the board. **Management** plans, builds, runs and checks.
* Six principles for the system: stakeholder value, holistic, dynamic, governance apart from management, fits the enterprise, covers end to end.
* **Design factors**, such as strategy, size, risk and rules, shape which objectives matter most.
## Deep dive: how transactions flow in an ERP
1. An order is entered once.
2. Inventory, shipping, billing and the ledger all update from it.
3. Reports come from one database.
* **Benefit**: no typing twice, one version of the truth. **Risk**: one bad entry spreads everywhere, and one user may hold too many rights. Check roles for **conflicts**.
* Read a flow for gaps: does anything get lost between two systems? An **interface** control compares counts and totals sent and received.
## Deep dive: automation risks
| Tool | Good for | Risk | Control |
| Rule-based robot | Copying invoices | Screen changes break it | Monitor failures, own the robot's login |
| Machine learning | Flagging odd payments | Learns old bias, drifts | Test results, retrain |
| Generative AI | Drafts and summaries | Confident errors, data leaks | Human check, limits on data |
| Smart contract | Paying when terms are met | Bug cannot be undone | Code review |
! Moving to the cloud moves the work, not the accountability. Management still answers for its controls.
? A company uses a platform as a service to run software it wrote. A flaw in that software exposes data. Who was responsible for the flaw?
+ The company
- The cloud provider
- Both equally
- The internet provider
= In PaaS, the customer keeps responsibility for its own applications and data.
? Where should a public web server usually be placed?
+ In a demilitarized zone
- On the same segment as the payroll database
- Directly on the internal network
- Outside all firewalls
= A DMZ lets the public reach the server, and keeps the internal network behind another barrier.
? At which OSI layer do routers mainly work?
+ Network
- Data link
- Transport
- Physical
= Routers send packets between networks by IP address, which is layer 3.
? What is the best control over data passed between a sales system and the general ledger?
+ Comparing record counts and totals sent and received
- Encrypting the sales system's disk
- Training users on phishing
- Adding a second router
= Reconciling the two sides shows whether anything was lost, added or changed on the way.
% Operating system patches in IaaS :: The customer's job
% DMZ :: A network zone for public-facing servers, apart from the internal network
% Service level agreement :: The provider's promise on uptime, support and remedies
% Router versus switch :: Router: layer 3, between networks. Switch: layer 2, within one
#+ isc-2
## Deep dive: working out the recovery plan
$ An online store fails at 2:00 pm Tuesday. The last good backup was at 10:00 am. It is back at 5:00 pm. // Data lost: **4 hours**. Downtime: **3 hours** // If RPO is 2 hours and RTO is 4 hours: RTO was met, **RPO was missed**. Back up more often
| Need | Fit |
| Almost no downtime or data loss | Hot site with mirroring |
| Back within a day or so | Warm site |
| Can wait for days, low cost | Cold site |
* **Business continuity plan**: keeps the whole business going. **Disaster recovery plan**: restores the systems. **Crisis plan**: who speaks and decides.
* Test plans by **checklist**, **walkthrough** (tabletop), **simulation**, **parallel** test, and **full interruption**. The last is the strongest and the riskiest.
* **3-2-1 rule**: three copies, on two kinds of media, one away from the site. A backup that was never test-restored is only a hope.
* **Redundancy**: extra servers, power supplies and network lines. **RAID** spreads data over disks. **UPS** gives short-term power, a **generator** long-term.
## Deep dive: availability numbers
$ A service promises 99.9% uptime. // 0.1% x 8,760 hours = **8.76 hours** of downtime allowed a year. 99.99% allows about 53 minutes
## Deep dive: testing change control
Choose a sample of changes from the **system's own log**, not from the list of tickets. Why? A change made without a ticket would never be on the list of tickets.
| Check | Evidence |
| Asked for and approved | Ticket with business owner's name |
| Tested | Test plan and results, signed by users |
| Approved to go live | Change board minutes |
| Built and moved by different people | Access list of who can deploy |
| Can be undone | Back-out plan |
* **Version control** keeps every edit, with who and when. A **baseline** is the approved setting to compare against.
* Kinds of testing: **unit** (one piece), **integration** (pieces together), **system**, **user acceptance**, and **regression** (old features still work).
## Deep dive: which control catches it?
| Mistake | Control |
| Pay rate typed as $250 and not $25.0 | Reasonableness or limit check |
| Letter in a date field | Field check |
| Blank customer name | Completeness check |
| Two digits of an account swapped | Check digit |
| One invoice missing from a batch of 60 | Record count |
| Right count, but wrong employee | Hash total |
* **Batch** processing waits and runs in groups. **Real-time** runs at once.
* Error reports should go to someone who can **fix and resubmit**, and be followed until cleared.
! A full backup every night gives the quickest restore, yet takes the most time and space to make.
? Backups run at midnight. The system fails at 6:00 pm and is restored by 9:00 pm. The RPO is 24 hours and the RTO is 2 hours. Which target was missed?
+ RTO only
- RPO only
- Both
- Neither
= Data loss is 18 hours, within 24. Downtime was 3 hours, over 2.
? An auditor wants to find changes put in production without approval. Which population should be sampled?
+ The system-generated log of production changes
- The list of approved tickets
- The minutes of the change board
- The list of planned projects
= Only the system log would include a change that skipped the process.
? Full backup on Sunday, differential each night. The system fails on Friday morning. Which are needed to restore?
+ Sunday's full and Thursday's differential
- Sunday's full and all four differentials
- Thursday's differential only
- Sunday's full only
= Each differential holds all changes since the last full backup.
? After a change, old features are tested again to see that they still work. What is this called?
+ Regression testing
- Unit testing
- User acceptance testing
- Penetration testing
= Regression testing checks that a new change did not break what worked before.
% 99.9% uptime allows how much downtime a year? :: About 8.8 hours
% Sample changes from :: The system's log, so that unapproved changes can be found
% Strongest and riskiest recovery test :: Full interruption
% Check digit catches :: Mistyped or swapped digits in an account number
#+ isc-3
## Deep dive: fixing a messy table
**Before**: OrderID, Customer, CustomerPhone, Item1, Item2, ItemPrice.
1. **First form**: Item1 and Item2 repeat. Give each item its own row.
2. **Second form**: the key is now OrderID plus ItemID. Price depends only on the item. Move it to an **Items** table.
3. **Third form**: the phone depends on the customer, not the order. Move it to a **Customers** table.
**Why bother?** A changed phone number is then fixed in one place. Without this, you get **update**, **insert** and **delete** problems.
## Deep dive: reading queries line by line
| customers.id | name | | orders.cust_id | amount |
| 1 | Ana | | 1 | 500 |
| 2 | Ben | | 1 | 300 |
| 3 | Cy | | 3 | 200 |
$ SELECT name, SUM(amount) FROM customers LEFT JOIN orders ON id = cust_id GROUP BY name // Ana 800, Ben **null**, Cy 200. An INNER JOIN would leave Ben out
$ ... WHERE amount > 250 GROUP BY name // Rows first: Ana 800 only. Cy's 200 is dropped
$ ... GROUP BY name HAVING SUM(amount) > 250 // Groups last: Ana 800
| Word | Job |
| DISTINCT | Remove repeats |
| LIKE 'A%' | Starts with A |
| BETWEEN 1 AND 9 | Includes both ends |
| IN ('NY', 'NJ') | Any on the list |
| ORDER BY x DESC | Largest first |
| INSERT, UPDATE, DELETE | Change data |
| CREATE, ALTER, DROP | Change tables |
* An UPDATE or DELETE with no WHERE changes **every** row.
## Deep dive: audit queries
$ **Duplicate payments**: SELECT vendor, invoice_no, COUNT(*) FROM payments GROUP BY vendor, invoice_no HAVING COUNT(*) > 1
$ **Employee who is also a vendor**: SELECT e.name, v.name FROM employees e JOIN vendors v ON e.bank_acct = v.bank_acct
$ **Gaps**: compare the lowest and highest check numbers with the count. // Checks 101 to 200 should be 100 rows. 97 rows means **3 missing**
## Deep dive: is the data any good?
* **Complete**: all rows arrived. Compare counts and totals with the source.
* **Accurate**: trace a sample to the source.
* **Valid**: fits the format. **Consistent**: means the same across systems. **Timely**: up to date.
* When you pull data, keep the **query**, the date, who ran it, and the totals. A changed filter can quietly drop records.
* **Types**: structured (tables), semi-structured (XML, JSON), unstructured (emails, pictures).
* **Metadata** is data about data. **Lineage** shows where data came from and how it changed.
## Deep dive: reading a flowchart
| Symbol | Meaning |
| Rectangle | Process |
| Diamond | Decision |
| Page with a wavy bottom | Document |
| Slanted box | Input or output |
| Cylinder | Database |
In a **data flow diagram**: circles process, arrows move data, open boxes store it, squares are outside parties. **Lanes** show who does each step. Look for one person in two lanes that should be apart.
! WHERE cannot use SUM or COUNT. Those belong in HAVING.
? Table A has 10 customers. 6 of them have exactly one order each in table B. How many rows does A LEFT JOIN B return?
+ 10
- 6
- 4
- 16
= A left join keeps every row of the left table, matched or not.
? A table's key is OrderID plus ProductID. It also stores ProductName, which depends on ProductID alone. Which rule is broken?
+ Second normal form
- First normal form
- Third normal form
- Referential integrity
= Second normal form says that each field must depend on the whole key, not a part of it.
? Which query finds vendors paid more than $100,000 in total?
+ GROUP BY vendor HAVING SUM(amount) > 100000
- WHERE SUM(amount) > 100000 GROUP BY vendor
- WHERE amount > 100000
- ORDER BY SUM(amount) > 100000
= A condition on a group total goes in HAVING. WHERE amount > 100000 would test single payments.
? An extract holds 9,840 rows. The source system shows 10,000 for the same period. What should the analyst do first?
+ Find out why 160 rows are missing
- Go on, since 98% is enough
- Add 160 average rows
- Sample the 9,840 rows
= Completeness must be settled before use. A filter or a failed load may have dropped rows.
% DELETE with no WHERE :: Removes every row
% Three problems that normalization prevents :: Update, insert and delete anomalies
% HAVING versus WHERE :: HAVING tests groups, WHERE tests rows
% Data lineage :: Where data came from and how it was changed on the way
#+ isc-4
## Deep dive: what each CSF function looks like
| Function | Example |
| Govern | The board sets risk appetite and roles; supplier risk policy |
| Identify | List of all devices, data and weaknesses |
| Protect | Access control, training, encryption |
| Detect | Log monitoring, alerts |
| Respond | Contain the attack, tell those who need to know |
| Recover | Restore from backup, learn |
* A **profile** compares today (current) with the goal (target). The gap becomes the plan.
* **Tiers** describe how rigorous risk practice is. They are not grades, and not everyone needs Tier 4.
* The framework is **voluntary** for private companies.
## Deep dive: HIPAA in practice
| Safeguard | Examples |
| Administrative | Risk analysis, security officer, training, contracts with business associates |
| Physical | Locked server room, device disposal |
| Technical | Unique logins, audit logs, encryption, automatic logoff |
* **Required** items must be done. **Addressable** ones must be done, or the entity writes down why not and what it does in its place.
* A **covered entity** is a health plan, a clearinghouse or a provider that bills electronically. A **business associate** handles the data for them, such as a billing company.
* **Minimum necessary**: use only what the task needs. Treatment is an exception.
$ A clinic loses a laptop with 700 patient records that were not encrypted. // Tell patients within **60 days**, tell HHS and the local media too. If the disk had been properly **encrypted**, no notice would be needed
## Deep dive: GDPR for a US company
It applies if the company offers goods or services to people in the EU, or watches their behavior, even with no office there.
* **Lawful reasons**: consent, contract, legal duty, vital interest, public task, legitimate interest.
* **Rights**: to see, correct, erase, move and object. Answer within about **one month**.
* The **controller** decides why and how. The **processor** acts for it.
* Collect less, keep it for less time, and design privacy in from the start.
## Deep dive: PCI DSS goals
~ Six goals: build a secure **network**, protect **card data**, manage **weaknesses**, control **access**, **monitor and test**, keep a **policy**.
| Data | May it be stored? |
| Card number | Yes, if unreadable (encrypted, cut short or tokenized) |
| Name, expiry date | Yes, protected |
| Full stripe, security code, PIN | **Never** after approval |
* Version **4.0.1** is the current one. Its later requirements became mandatory on March 31, 2025.
## Deep dive: control catalogs
* **NIST SP 800-53** has 20 families, such as access control and incident response. It covers **federal** systems, and their contractors by agreement.
* Ways to put a control in place: **common** (shared), **system-specific**, **hybrid**.
* **CIS Controls** begin with: 1 list of devices, 2 list of software, 3 data protection. You cannot protect what you do not know you have.
* **IG1** has 56 safeguards for small firms, **IG2** adds more for those with an IT staff, **IG3** covers all.
! Encrypting the security code does not make it legal under PCI DSS to keep it. It must not be stored at all.
? A billing company processes patient claims for several clinics. What is it under HIPAA?
+ A business associate
- A covered entity only
- Not subject to HIPAA
- A data controller
= It handles protected health information for covered entities, so it must follow the Security Rule and sign an agreement.
? A US online shop with no office in the EU sells to and ships to people in France. Does GDPR apply?
+ Yes, because it offers goods to people in the EU
- No, because it has no office there
- Only if it takes payment in euros
- Only for more than 500 customers
= The rule follows the people whose data is used, not the location of the company.
? Which card data may a store keep after a sale is approved, if it is made unreadable?
+ The card number
- The security code
- The PIN
- The full magnetic stripe data
= Sensitive authentication data may never be kept. The card number may be, if protected.
? In NIST's framework, a company compares where it is now with where it wants to be. Which tool is this?
+ Current and target profiles
- Implementation tiers
- Implementation groups
- Control baselines
= Profiles show the present and the goal. The gap drives the action plan.
% Addressable HIPAA safeguard :: Do it, or document why not and use an alternative
% GDPR controller versus processor :: Controller decides why and how; processor acts for it
% First two CIS Controls :: Inventory of devices, inventory of software
% Encrypted health data is lost :: Generally no breach notice needed
#+ isc-5
## Deep dive: name the attack
| Story | Attack |
| An email to all staff asks them to log in at a fake site | Phishing |
| An email to the controller, with real project names, asks for a wire | Spear phishing |
| A caller says he is from IT and needs a password | Pretexting (by voice: vishing) |
| Someone follows an employee through a locked door | Tailgating |
| Typing ' OR 1=1 in a login box | SQL injection |
| Thousands of machines flood a website | Distributed denial of service |
| Trying one common password on many accounts | Password spraying |
| Using passwords stolen from another site | Credential stuffing |
| Files locked, with a demand for payment | Ransomware |
| A flaw used before a fix exists | Zero-day |
* **How attacks unfold**: scout, get in, gain higher rights, move sideways, take data or lock it, hide the traces. Each step is a chance to stop it.
## Deep dive: access control, tested
1. **Hire**: access by request, approved by the manager, and matched to the job.
2. **Move**: take away the old rights. Otherwise rights pile up (**privilege creep**).
3. **Review**: owners confirm the list, often each quarter.
4. **Leave**: remove at once. Compare HR's list of leavers with the active user list.
$ 40 people left this year. The auditor compares leave dates with the dates that access was removed. Three were removed after 30 days. Policy says 24 hours. // Three **deviations**. Next: did anyone use those accounts after leaving?
* **Privileged** accounts need extra care: separate logins, a password vault, session logging.
* **Single sign-on**: one login for many systems. Easy, but one stolen password opens much, so add multifactor.
* **Biometrics**: a **false rejection** annoys a real user. A **false acceptance** lets in the wrong one, which is worse.
| Factor | Example |
| Know | Password, PIN |
| Have | Phone app, smart card |
| Are | Fingerprint, face |
| Where | Location |
## Deep dive: encryption, step by step
$ Ann sends Bob a signed secret. // 1 She hashes the message and encrypts the hash with **her private** key: the signature // 2 She encrypts the message with a one-time symmetric key // 3 She encrypts that key with **Bob's public** key // Bob reverses it with **his private** key and checks the signature with **Ann's public** key
* This gives **confidentiality**, **integrity**, **authentication** and **nonrepudiation**.
* A **certificate authority** vouches that a public key belongs to its owner.
* **TLS** protects data on the move. **AES-256** protects stored data. **Salt** is random data added to a password before hashing.
* Key care: store keys apart from the data, rotate them, limit who has them.
## Deep dive: watching and hardening
* **SIEM** collects logs and raises alerts. **Endpoint detection** watches each device.
* **Hardening**: remove unused services, change default passwords, patch.
* **Allowlist**: only approved programs run. **Honeypot**: a fake target to study attackers.
* **Preventive** (firewall), **detective** (log review), **corrective** (restore from backup), **deterrent** (warning banner), **compensating** (extra review where duties cannot be split).
* **Threat modeling** with **STRIDE**: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.
! An intrusion detection system only tells you. An intrusion prevention system acts.
? An employee moved from payables to purchasing two years ago and can still approve payments. What is this?
+ Privilege creep
- Tailgating
- Least privilege
- Single sign-on
= Old rights were never removed. Purchasing with payment approval breaks segregation of duties.
? Attackers use a list of names and passwords stolen from a shopping site to log in to a bank's site. What is the attack?
+ Credential stuffing
- SQL injection
- Password spraying
- Tailgating
= It relies on people using the same password on several sites. Spraying tries a few common passwords on many accounts.
? Bob gets a message signed by Ann. Which key checks the signature?
+ Ann's public key
- Ann's private key
- Bob's public key
- Bob's private key
= Ann signed with her private key, so anyone with her public key can check it.
? A small firm cannot split two duties, so the owner reviews every transaction by that employee. What type of control is this?
+ Compensating
- Preventive
- Deterrent
- Corrective
= It makes up for a control that cannot be put in place.
% Privilege creep :: Old access rights pile up as people change jobs
% Credential stuffing versus password spraying :: Stolen pairs on other sites, versus one common password on many accounts
% Signature is made with :: The sender's private key
% Worse biometric error :: False acceptance
#+ isc-6
## Deep dive: classify, then protect
| Class | Example | Handling |
| Public | Press release | None |
| Internal | Phone list | Staff only |
| Confidential | Contracts, plans | Need to know, encrypt |
| Restricted | Health data, card data | Strict access, log every view |
* **Data loss prevention** can watch the network, devices and stored files.
* **Tokenized** data can be turned back only through a secure vault. **Hashed** data cannot be turned back. **Masked** data shows only part, such as the last four digits.
$ A team tests new software with a copy of real customer records. // Risk: test systems are less protected. Fix: use **masked or made-up** data
## Deep dive: checking privacy practices
1. Is there a notice, and does it match what the company does?
2. Is consent recorded, and can it be withdrawn?
3. Is only needed data collected?
4. Is it deleted when the time is up? Pick old records and see if they are gone.
5. Do vendors that get the data have contracts and reviews?
* A **privacy impact assessment** comes **before** a new use of personal data.
## Deep dive: a ransomware weekend
| Time | Action | Phase |
| Months before | Backups off the network, plan rehearsed | Preparation |
| Saturday 2:00 am | Alert: many files being renamed | Detection |
| 2:20 am | Cut the infected server from the network, keep it powered for evidence | Containment |
| Sunday | Remove the malware, reset passwords, close the hole | Eradication |
| Monday | Restore clean backups, watch closely | Recovery |
| Next week | What failed? Update the plan | Lessons |
* Do not wipe machines before evidence is copied. Keep a **log** of who did what and when.
* **Communication**: one spokesperson. Legal decides on notices to customers, regulators and police.
* **Playbooks** give steps for each type of attack. **Tabletop** exercises practice them.
## Deep dive: clocks to remember
| Rule | Clock |
| SEC Form 8-K | 4 business days after deciding it is material |
| GDPR regulator | 72 hours after becoming aware |
| HIPAA individuals | Without delay, within 60 days of discovery |
$ Found Monday, June 1. Judged material on Friday, June 5. // Form 8-K is due by **Thursday, June 11**: June 8, 9, 10, 11
* The yearly **10-K** also describes how a company manages cyber risk and how its board oversees it.
## Deep dive: what the auditor tests
* Pick incidents from the log. Were they ranked, handled and closed on time?
* Ask for the last exercise and what changed after it.
* Check training records and phishing test results.
* **Vulnerability management**: scan, rank by risk, fix within set days, scan again.
* **Insurance** pays for some loss. It does not lower the chance of an attack.
! Pseudonymized data is still personal data. Truly anonymous data is not.
? A developer copies real customer data to a test system. What is the best improvement?
+ Use masked or synthetic data
- Ask the developer to sign a privacy policy
- Back up the test system
- Move the test system to the cloud
= Test systems rarely have full protection. Removing real personal data removes the risk.
? A company finds an attack on March 2 and decides on Tuesday, March 10 that it is material. By when is Form 8-K due, with no holidays?
+ March 16
- March 6
- March 14
- March 10
= Four business days after the decision: March 11, 12, 13 and 16.
? What should come first when a server is found to be spreading malware?
+ Isolate it from the network
- Wipe and rebuild it
- Issue a press release
- Hold a lessons-learned meeting
= Contain the spread first. Wiping at once could destroy evidence.
? How can an auditor best test that records are deleted as the retention policy requires?
+ Pick records past their limit and check whether they still exist
- Read the policy
- Ask the privacy officer
- Count the servers
= Searching for data that should be gone tests whether the control really operates.
% Test data best practice :: Masked or synthetic, never raw customer data
% SEC cyber deadline starts at :: The decision that the incident is material
% First action when malware spreads :: Contain: isolate the system
% Hash versus token :: A hash cannot be reversed; a token can, through the vault
#+ isc-7
## Deep dive: which report do they need?
| Request | Report |
| Our auditor needs comfort on the payroll processor's controls for the full year | SOC 1 Type 2 |
| A big customer asks about security and uptime at our data center | SOC 2, security and availability |
| We want a seal for our website | SOC 3 |
| We just launched, and have only designed our controls | Type 1 |
| The board wants a view on our whole cyber program | SOC for Cybersecurity |
| A buyer wants assurance over how we make our product | SOC for Supply Chain |
## Deep dive: roles
* **Service organization**: does the work, such as a payroll company. It writes the description and the assertion.
* **Service auditor**: examines it and gives the opinion.
* **User entity**: the customer. **User auditor**: audits the customer's statements.
* **Subservice organization**: helps the service organization, such as its cloud host.
$ PayCo runs payroll for Acme and hosts its servers at CloudBig. // PayCo = service organization, Acme = user entity, CloudBig = **subservice** organization
## Deep dive: the trust services criteria
The common criteria follow COSO's components (**CC1 to CC5**) and then add four:
| Series | Topic |
| CC6 | Logical and physical access |
| CC7 | System operations: watching and responding |
| CC8 | Change management |
| CC9 | Risk mitigation, vendors |
* **Availability**: backups, capacity, recovery tests. **Processing integrity**: complete, valid, accurate, timely. **Confidentiality**: protect and destroy. **Privacy**: notice, choice, collection, use, access, disclosure, quality, monitoring.
* The system is described by its **infrastructure, software, people, procedures and data**.
* **Principal service commitments**: what was promised to customers. Controls are judged against these.
## Deep dive: an exception in the tests
$ Control: managers approve all new users. The auditor tested 25 and 2 had no approval. Management says that these were vendor accounts. // 1 Report the exception **with** the numbers tested // 2 Look at the cause and other controls that cover the risk // 3 Decide if the objective or criterion was still met. If not, **qualify** the opinion
* Report exceptions even if the opinion is unmodified. Management's reply sits in a section that is **not** covered by the opinion.
| Problem | Opinion |
| One objective not met | Qualified |
| Most not met | Adverse |
| Could not get evidence, pervasive | Disclaimer |
## Deep dive: timing
* **Complementary controls** for users are listed in the report. If a user does not do them, the objective may fail for **that user**.
* **Subsequent events**: ask management, and get a letter dated with the report. If facts would change the report, they must be disclosed.
* **Gap**: report covers January 1 to September 30, and the user's year ends December 31. Ask for a **bridge letter**. It comes from management, **not** from the auditor, and gives little evidence. For a long gap, do your own tests.
* **Carve-out**: read the subservice organization's own SOC report. **Inclusive**: it must give its own assertion and letter.
* In a **SOC 2+**, other criteria, such as HIPAA, are added.
! A Type 1 report never supports lower control risk. It has no tests of operation.
? PayCo processes payroll for Acme. PayCo's servers are run by HostCo. In PayCo's SOC 1 report, what is HostCo?
+ A subservice organization
- A user entity
- A service auditor
- A user auditor
= HostCo performs part of the service on which PayCo's control objectives depend.
? A SOC 2 report shows 3 exceptions in 40 tests of a control, but other controls meet the criterion. What should the service auditor do?
+ Report the exceptions and may still give an unmodified opinion
- Leave the exceptions out
- Give an adverse opinion
- Turn it into a Type 1 report
= Exceptions are always described in the tests. The opinion depends on whether the criteria were met overall.
? Acme's SOC 1 report covers through September 30. Who writes the bridge letter for October to December?
+ The service organization's management
- The service auditor
- Acme's controller
- The user auditor
= A gap or bridge letter is a statement by the service organization's management. It is not audited.
? Which category must be in every SOC 2 report?
+ Security
- Availability
- Privacy
- Processing integrity
= The common criteria for security are the base. The other four are added when they matter.
% Bridge letter comes from :: The service organization's management; unaudited
% CC6, CC7, CC8, CC9 :: Access, operations, change management, risk mitigation
% Exception found, criterion still met :: Report it; opinion can stay unmodified
% System description covers :: Infrastructure, software, people, procedures, data
`);
