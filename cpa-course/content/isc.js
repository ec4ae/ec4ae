COURSE.add('ISC', String.raw`
@ 1|35-45|Information systems and data management
@ 2|35-45|Security, confidentiality and privacy
@ 3|15-25|Considerations for System and Organization Controls (SOC) engagements

#M isc-1|1|IT infrastructure and cloud computing|45
## Building blocks
* **Servers** by role: web, application, database, file. **Hypervisors** run several virtual machines on one host; **containers** share the host operating system.
* **Network devices**: switch (inside one network), router (between networks), firewall (filters traffic), load balancer, gateway.
* **OSI model**, bottom to top: physical, data link, network, transport, session, presentation, application.
~ "**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way."
## Cloud service models
| Model | Customer manages | Provider manages | Example |
| IaaS | Operating system, applications, data | Hardware, virtualization, network | Rented virtual servers |
| PaaS | Applications and data | Everything below | App hosting platform |
| SaaS | Data, user access, configuration | Everything else | Online accounting software |
* Deployment: public, private, hybrid, community.
! Under the **shared responsibility** model the customer always keeps responsibility for its data and user access.
## Frameworks for cloud and IT governance
* **COBIT 2019**: 40 objectives in five domains: **EDM** (evaluate, direct, monitor: governance), **APO** (align, plan, organize), **BAI** (build, acquire, implement), **DSS** (deliver, service, support), **MEA** (monitor, evaluate, assess).
* **COSO** guidance applies ERM to cloud choices: decide the risk appetite before choosing the provider.
## Accounting information systems and ERP
An ERP shares one database across modules. Subsystems: revenue, purchasing, payroll, production, general ledger. The 2027 ISC blueprint drops the separate COSO-and-blockchain task. **Blockchain** and **electronic data interchange** now appear as examples of systems that interact with ERP and accounting systems.
* A blockchain is a shared ledger, append-only, secured by hashes and consensus. It does not make sure the data entered was true.
## Automation
Robotic process automation follows rules in steps. Machine learning finds patterns from data. Generative AI makes new content. Each needs change control, access control and output review.
? A company uses a provider's virtual servers but installs and patches its own operating systems. Which model is this?
+ Infrastructure as a service
- Platform as a service
- Software as a service
- On-premises hosting
= With IaaS the customer manages the operating system upward. In PaaS the provider handles the operating system.
? With a SaaS payroll application, which control is always the customer's job?
+ Removing access of terminated employees
- Patching the database server
- Physical security of the data center
- Capacity of the application servers
= Customers manage their users and data in every service model. The provider handles the rest in SaaS.
? Which device passes traffic between different networks based on IP address?
+ Router
- Switch
- Hypervisor
- Modem
= Routers work at the network layer. Switches move frames inside one network.
? Which COBIT 2019 domain belongs to governance rather than management?
+ Evaluate, direct and monitor
- Align, plan and organize
- Build, acquire and implement
- Deliver, service and support
= EDM is the board's governance domain. The other four are management domains.
? What does recording a transaction on a blockchain fail to guarantee?
+ That the real-world facts entered were correct
- That later changes will be evident
- That participants can see the same ledger
- That blocks are linked in order
= Integrity after entry is strong, but wrong data stays wrong. Oracles and input controls still matter.
% IaaS: customer manages :: Operating system, applications, data, access
% SaaS: customer manages :: Data, user access, configuration
% COBIT 2019 governance domain :: EDM: evaluate, direct and monitor
% OSI layers, bottom to top :: Physical, data link, network, transport, session, presentation, application
% Hypervisor :: Software that runs several virtual machines on one physical host

#M isc-2|1|Availability, change management and processing controls|45
## Resilience
| Term | Meaning |
| **Recovery time objective (RTO)** | Longest acceptable downtime |
| **Recovery point objective (RPO)** | Most data loss acceptable, measured in time |
| **Business impact analysis** | Ranks processes and sets RTO and RPO |
| Mean time to repair | Average time to fix |
* **Backups**: full; **incremental** (since the last backup of any kind: fast to make, slow to restore); **differential** (since the last full: grows daily, restore needs two sets).
* **Sites**: cold (space and power only, days), warm (some equipment), hot (ready with live data, minutes to hours).
* **Mirroring** copies in real time; **replication** copies between locations.
$ Full backup Sunday, incremental nightly, failure on Thursday morning. // Restore: Sunday full + Mon + Tue + Wed = **4 sets**. With differentials: Sunday + Wed = **2 sets**.
## Change management
Steps: request, approve, develop, test, approve for release, deploy, review. Keep **development, test and production** environments apart, and developers out of production.
* **Emergency changes** may go first but need approval and records after.
* Waterfall runs in sequence. Agile runs in short sprints. DevOps joins development and operations with continuous integration.
* Cutover: **direct** (risky, cheap), **parallel** (safe, costly), **pilot** (one group first), **phased** (part by part).
* **Patch management** tests and applies vendor updates on time.
## Processing integrity
Input: field, limit, range, validity, completeness and check digit tests. Processing: batch totals, **hash totals** (a meaningless sum, such as invoice numbers) and record counts. Output: reconciliation and distribution.
! RPO looks **back** from the failure to the last good data. RTO looks **forward** to when service returns.
? A bank can lose no more than 15 minutes of data. Which measure is this?
+ Recovery point objective
- Recovery time objective
- Mean time to repair
- Maximum tolerable downtime
= Tolerable data loss is the RPO. RTO deals with time to restore service.
? A full backup is taken Saturday and differential backups Sunday through Friday. The system fails Friday noon, before that night's backup. Which backups are needed?
+ Saturday's full and Thursday's differential
- Saturday's full and every differential from Sunday to Thursday
- Thursday's differential only
- Saturday's full only
= A differential holds all changes since the last full backup, so only the latest is needed. Every set is needed with incrementals.
? Which finding is the most serious change management weakness?
+ Developers can move their own code to production
- Testing is done in a separate environment
- Emergency changes are reviewed the next day
- Users sign off on test results
= One person could write and release unauthorized code. The others are good practice.
? The sum of customer account numbers in a batch is compared before and after processing. What is it?
+ Hash total
- Financial total
- Record count
- Check digit
= The sum has no meaning on its own, but it reveals lost or changed records. A financial total adds dollar amounts.
? Which cutover method runs the old and new systems at the same time?
+ Parallel
- Direct
- Pilot
- Phased
= Results from both systems are compared before the old one is retired. It costs the most and carries the least risk.
% RTO :: Longest acceptable time to restore service
% RPO :: Most data loss acceptable, in time
% Incremental versus differential backup :: Incremental: since last backup. Differential: since last full
% Hot site :: Fully equipped with near-live data, ready in minutes to hours
% Hash total :: Sum with no meaning, used to detect lost or changed records
% Core change control principle :: Developers must not have access to move code to production

#M isc-3|1|Data management and SQL|50
## Data life cycle
Define, capture, prepare, synthesize, analyze and use, publish, archive, purge.
* **ETL**: extract, transform, load. ELT loads first.
* **Data lake** (raw, any format), **data warehouse** (structured, for analysis), **data mart** (one department's subset), **operational data store** (current transactions).
## Relational databases
* **Primary key**: unique, never null. **Foreign key**: points to a primary key in another table. A **composite** key uses more than one field.
* **Normalization**: 1NF, single values with no repeating groups; 2NF, every field depends on the whole key; 3NF, no field depends on another non-key field.
* **Referential integrity**: no orphan foreign keys. **Data dictionary**: definitions of all fields.
* Star schema: a **fact** table in the middle with **dimension** tables around it. Snowflake schema normalizes the dimensions.
## Reading SQL
Order of writing: SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY.
* **WHERE** filters rows before grouping. **HAVING** filters groups.
* **INNER JOIN**: matches only. **LEFT JOIN**: all of the left table, with nulls where nothing matches.
$ SELECT v.name, SUM(i.amount) FROM vendors v JOIN invoices i ON v.id = i.vendor_id WHERE i.year = 2026 GROUP BY v.name HAVING SUM(i.amount) > 50000 // Lists vendors with more than $50,000 invoiced in 2026
* Audit use: a LEFT JOIN from payments to approved vendors, WHERE vendor.id IS NULL, finds payments to **unapproved vendors**.
## Process models
Business Process Model and Notation: circle = event, rounded box = activity, diamond = decision (gateway), solid line = sequence, dashed line = message between parties.
! COUNT(*) counts rows, including nulls. COUNT(column) skips nulls.
? Which query part keeps only customers whose total orders are above $10,000?
+ HAVING SUM(amount) > 10000
- WHERE SUM(amount) > 10000
- ORDER BY SUM(amount) > 10000
- GROUP BY amount > 10000
= Conditions on totals go in HAVING. WHERE acts on single rows before they are grouped and cannot use an aggregate.
? An auditor wants all payments, showing which have no matching purchase order. Which join should be used?
+ LEFT JOIN from payments to purchase orders
- INNER JOIN of payments and purchase orders
- LEFT JOIN from purchase orders to payments
- No join is needed
= A left join keeps every payment and shows nulls where the purchase order is missing. An inner join would hide the exceptions.
? A table stores customer ID, customer name and customer city with every invoice line. Which problem does normalization address here?
+ Redundant data that can become inconsistent
- Missing encryption
- Slow network speed
- Lack of a backup
= Repeating customer data on each line leads to update errors. A separate customer table removes the dependency.
? Which data store holds raw structured and unstructured data in its original form?
+ Data lake
- Data warehouse
- Data mart
- Operational data store
= Lakes keep data raw until it is needed. Warehouses hold structured, processed data.
? A field in the invoice table that refers to the vendor table's primary key is a:
+ Foreign key
- Composite key
- Candidate key
- Hash
= Foreign keys link tables and support referential integrity.
% WHERE versus HAVING :: WHERE filters rows before grouping; HAVING filters groups after
% INNER JOIN returns :: Only rows that match in both tables
% Third normal form :: No non-key field depends on another non-key field
% Data mart :: A subset of a warehouse for one department
% Referential integrity :: Every foreign key matches an existing primary key

#M isc-4|2|Security frameworks and regulations|50
## NIST
* **Cybersecurity Framework 2.0** (2024): six functions: **Govern, Identify, Protect, Detect, Respond, Recover**. Govern is new in 2.0. Tiers 1 to 4: Partial, Risk Informed, Repeatable, Adaptive.
~ "**G**ood **I**T **P**eople **D**eserve **R**eal **R**est."
* **Privacy Framework**: Identify-P, Govern-P, Control-P, Communicate-P, Protect-P.
* **SP 800-53**: catalog of security and privacy controls, required for federal systems. Baselines low, moderate, high.
* **SP 800-207**: zero trust architecture.
## Laws and industry standards
| Rule | Protects | Key points |
| **HIPAA** Security Rule | Electronic protected health information | Administrative, physical and technical safeguards; covered entities and business associates |
| HITECH breach notice | Health information | Tell individuals within 60 days; HHS and media too if 500 or more are affected |
| **GDPR** | Personal data of people in the EU | Tell the authority within 72 hours; fines up to 4% of worldwide revenue or 20 million euros |
| **PCI DSS** | Cardholder data | Contract standard of card brands, not law; 12 requirements |
* GDPR principles: lawfulness, purpose limitation, **data minimization**, accuracy, storage limitation, integrity and confidentiality, accountability.
* PCI DSS: never store the **card verification code** after authorization, even if encrypted.
## CIS Controls
Version 8 has **18 controls** in three implementation groups. IG1 is basic cyber hygiene for every organization. Version 8.1 added a governance function to line up with NIST CSF 2.0.
! PCI DSS is enforced by contract. A question calling it a federal law is wrong.
? Which function was added in NIST Cybersecurity Framework 2.0?
+ Govern
- Identify
- Recover
- Protect
= Govern covers strategy, roles, policy and supply chain oversight. The other functions were in version 1.1.
? A clinic's billing company handles patients' electronic health records. Under HIPAA, it is:
+ A business associate, directly subject to the Security Rule
- Exempt because it does not treat patients
- A covered entity
- Subject only to PCI DSS
= Service providers that handle protected health information for a covered entity are business associates and must meet the Security Rule.
? Under GDPR, how soon must a reportable personal data breach be notified to the supervisory authority?
+ Within 72 hours of becoming aware
- Within 24 hours of the breach
- Within 60 days
- At the next annual filing
= The 72 hours run from awareness. Sixty days is a HIPAA limit.
? Which data may a merchant never store after authorization?
+ The card verification code
- The cardholder's name
- The expiration date
- A truncated card number
= PCI DSS bars storage of sensitive authentication data after authorization, even when encrypted.
? A small company with little security staff wants to start with the CIS Controls. Where should it begin?
+ Implementation Group 1
- Implementation Group 3
- All 18 controls in full
- The NIST high baseline
= IG1 is essential hygiene against common attacks. Groups 2 and 3 build on it.
% NIST CSF 2.0 functions :: Govern, identify, protect, detect, respond, recover
% HIPAA Security Rule safeguards :: Administrative, physical, technical
% GDPR breach notice to authority :: 72 hours from awareness
% HIPAA breach notice to individuals :: No later than 60 days from discovery
% PCI DSS nature :: Contractual industry standard, not law
% CIS Controls v8 :: 18 controls, three implementation groups

#M isc-5|2|Threats, access controls and encryption|55
## Threats and attacks
* **Social engineering**: phishing, spear phishing (targeted), whaling (executives), pretexting, tailgating.
* **Malware**: virus (needs a host file), worm (spreads by itself), trojan (hidden in a normal program), ransomware, rootkit.
* **Application attacks**: SQL injection (input run as code), cross-site scripting, buffer overflow.
* **Network attacks**: denial of service, on-path (man in the middle), spoofing, replay.
* Actors: outsiders, insiders, nation states, hacktivists. **Supply chain** attacks come through a trusted vendor.
## Access control
~ **I-A-A-A**: **I**dentification, **A**uthentication, **A**uthorization, **A**ccounting.
* **Multifactor**: two different types from something you know, have, or are. A password plus a PIN is **one** factor.
* **Least privilege** and **need to know**. **Zero trust**: never trust, always verify.
* Models: **discretionary** (owner decides), **mandatory** (labels), **role-based** (job), **rule-based**, attribute-based.
* Provision on hire, review regularly, remove **at once** on termination.
## Encryption
| Type | Keys | Use |
| **Symmetric** (AES) | One shared key | Fast; large data at rest |
| **Asymmetric** (RSA) | Public and private pair | Key exchange, digital signatures |
| **Hash** (SHA-256) | None, one-way | Integrity, password storage |
* Send a secret: encrypt with the **receiver's public** key. Sign: encrypt the hash with the **sender's private** key.
* **Tokenization** replaces data with a stand-in. **Masking** hides part of it. **Data loss prevention** stops sensitive data from leaving.
## Defense in depth
Layers of preventive, detective and corrective controls. Firewalls, segmentation and hardening prevent. An intrusion **detection** system alerts; an intrusion **prevention** system blocks. A **vulnerability scan** finds known weaknesses; a **penetration test** tries to use them.
? Which login method is true multifactor authentication?
+ A password and a one-time code from a hardware token
- A password and a security question
- A fingerprint and a face scan
- A PIN and a password
= Something you know plus something you have. The others use two items of the same type.
? Alice wants Bob to be sure that a message came from her and was not changed. What should she use?
+ Her private key to sign the message hash
- Bob's public key to encrypt the message
- Bob's private key
- Her public key to sign
= A digital signature uses the sender's private key and anyone can check it with the public key. Encrypting with Bob's public key gives secrecy, not proof of sender.
? An attacker types code into a web form's name field and the database returns every customer record. What is this?
+ SQL injection
- Cross-site scripting
- Denial of service
- Phishing
= Unchecked input was run as a database command. Parameterized queries and input validation prevent it.
? Access that is granted according to a person's job title is:
+ Role-based access control
- Discretionary access control
- Mandatory access control
- Attribute-based masking
= Roles group the rights needed for a job. Discretionary access depends on the owner and mandatory on classification labels.
? What does a penetration test do that a vulnerability scan does not?
+ Attempts to exploit weaknesses
- Lists missing patches
- Runs automatically each week
- Checks for open ports
= A scan identifies and reports. A penetration test shows whether and how far an attacker could get in.
% Factors of authentication :: Something you know, have, or are; MFA needs two different types
% To send a secret with asymmetric encryption :: Encrypt with the receiver's public key
% Digital signature uses :: Sender's private key
% Virus versus worm :: A virus needs a host file; a worm spreads by itself
% IDS versus IPS :: IDS alerts; IPS blocks
% Least privilege :: Only the access needed to do the job

#M isc-6|2|Privacy, confidentiality and incident response|40
## Privacy or confidentiality
**Privacy** is about personal information and the rights of people. **Confidentiality** covers any information agreed to be protected, such as trade secrets.
* Data in three states: at **rest** (disk encryption), in **transit** (TLS), in **use** (access limits).
* **De-identification**: masking, pseudonymization, tokenization, aggregation. Pseudonymized data can be linked back, so it is still personal data under GDPR.
* Life cycle: notice, consent, collection, use, access, disclosure, retention and **disposal**. Destroy media by degaussing, crypto-erasure or shredding.
## Incident response
NIST SP 800-61 phases as commonly tested:
1. **Preparation**: plan, team, tools, training
2. **Detection and analysis**
3. **Containment, eradication and recovery**
4. **Post-incident activity**: lessons learned
* The 2025 revision of SP 800-61 (Rev. 3) maps the work to the CSF 2.0 functions. Contain first, then remove, then restore. Preserve evidence with a **chain of custody**.
* An **event** is anything observable. An **incident** threatens security. A **breach** is confirmed unauthorized access or disclosure.
* Metrics: mean time to detect, to contain, to recover.
* Cyber insurance covers response costs, business interruption and liability; check exclusions.
* SEC registrants disclose a **material** cybersecurity incident on Form 8-K, Item 1.05, within **four business days** after deciding it is material.
## Testing security
Walk through each control: get the policy, compare it to a framework, inspect settings, and sample for operation. Security training and simulated phishing test people.
! The four business days run from the **materiality decision**, not from discovery. That decision must be made without unreasonable delay.
? Ransomware is found on one server. After it is confirmed, what should be done first?
+ Isolate the server from the network
- Restore the server from backup
- Hold a lessons-learned meeting
- Wipe all servers
= Containment stops the spread. Restoring before containing and removing the threat risks reinfection, and wiping destroys evidence.
? A company replaces customer names with codes and keeps a separate table that links them. Under GDPR, the coded data is:
+ Still personal data, as it is pseudonymized
- Anonymous and outside GDPR
- Public data
- Exempt if encrypted
= Because the link table allows identification, the data is still personal. Only truly anonymous data falls outside.
? An SEC registrant finds a cyber incident on March 2 and concludes on March 9 (a Monday) that it is material. When is the Form 8-K due?
+ March 13
- March 6
- March 16
- March 31
= Four business days after the decision: March 10, 11, 12, 13. Counting from discovery gives the wrong March 6.
? Which is an incident response activity in the preparation phase?
+ Training the response team
- Blocking a malicious address
- Rebuilding a server
- Writing the final report on an attack
= Preparation comes before an event. The rest are containment, recovery and post-incident work.
? Which control best protects data in transit?
+ Transport Layer Security
- Full disk encryption
- Data masking on screen
- Media shredding
= TLS encrypts traffic between systems. Disk encryption protects data at rest.
% Privacy versus confidentiality :: Privacy: personal information. Confidentiality: any information agreed to be protected
% Incident response phases :: Preparation; detection and analysis; containment, eradication, recovery; post-incident
% SEC cyber incident 8-K deadline :: Four business days after determining materiality
% Pseudonymized data under GDPR :: Still personal data
% Chain of custody :: Record of who handled evidence, when and how

#M isc-7|3|SOC engagements|60
## Pick the report
| Report | Subject | Users |
| **SOC 1** | Controls relevant to user entities' **financial reporting** | Management, user entities and their auditors (restricted) |
| **SOC 2** | Controls against the **trust services criteria** | Informed parties (restricted) |
| **SOC 3** | Same criteria, short summary | General public |
| SOC for Cybersecurity | Entity-wide risk management program | General |
* **Type 1**: design (and description) **at a date**. **Type 2**: design **and operating effectiveness over a period**, with tests and results.
## Trust services criteria
~ **S-A-P-C-P**: **S**ecurity (common criteria, always included), **A**vailability, **P**rocessing integrity, **C**onfidentiality, **P**rivacy.
## Parts of a report
Management's **assertion**, management's **description of the system**, the service auditor's report, and for Type 2 the tests and results.
* Opinion covers: the description is fairly presented, controls are suitably designed, and (Type 2) operated effectively. A material problem leads to a qualified, adverse or disclaimer opinion as in an audit.
## Other organizations
* **Complementary user entity controls (CUECs)**: controls the user must have for objectives to be met, such as removing its own terminated users.
* **Subservice organization**: **carve-out** leaves its controls out, listing expected **complementary subservice organization controls**; **inclusive** brings them in, with its own assertion.
* A **vendor** is not a subservice organization if its controls are not needed to meet the objectives.
## User auditor's work with SOC 1
Read it for scope, period, opinion, exceptions and CUECs. Only a **Type 2** gives evidence of operating effectiveness. For a gap after the period, get a bridge letter from management or do more work. A user auditor's **unmodified** report does not mention the service auditor.
## Service auditor duties
Independence from the service organization (not from each user entity), a signed assertion from management, written representations, and inquiry about subsequent events.
! SOC 1 is about **financial reporting**. A question on uptime or privacy points to SOC 2.
? A payroll processor's customers' auditors want evidence that its controls over financial reporting worked all year. Which report fits?
+ SOC 1 Type 2
- SOC 1 Type 1
- SOC 2 Type 2
- SOC 3
= Financial reporting means SOC 1. Operation over a period means Type 2.
? Which trust services category must be in every SOC 2 engagement?
+ Security
- Privacy
- Availability
- Processing integrity
= Security holds the common criteria. The others are added as the service calls for them.
? A SOC 2 report says it does not cover controls at the data center host, but names the controls it assumes the host has. Which method is used?
+ Carve-out
- Inclusive
- Complementary user entity
- Bridge letter
= Carve-out leaves out the subservice organization's controls and discloses the ones expected. The inclusive method would test them.
? A SOC 1 report lists a control that user entities must review payroll registers before approval. What is it?
+ A complementary user entity control
- A subservice organization control
- A deficiency
- A subsequent event
= The service organization's control objectives depend on the user doing its part. The user auditor should test it.
? A user auditor relies on a SOC 1 Type 2 covering January to September for a December year-end. What should the auditor do about the last three months?
+ Obtain evidence for the gap, such as inquiry and a bridge letter
- Nothing, as nine months is enough
- Disclaim an opinion
- Refer to the service auditor in the audit report
= The auditor considers the length of the gap, changes and risk, then gets more evidence. An unmodified report may not refer to the service auditor.
? Which opinion elements are in a Type 1 report?
+ Fair presentation of the description and suitability of design at a date
- Operating effectiveness over a period
- Compliance with laws
- Fair presentation of financial statements
= Type 1 stops at description and design. Operating effectiveness needs Type 2.
% SOC 1 subject :: Controls relevant to user entities' internal control over financial reporting
% SOC 2 subject :: Controls against trust services criteria; security always included
% Type 1 versus Type 2 :: Type 1: design at a date. Type 2: design and operation over a period
% Carve-out method :: Leaves out subservice organization controls and lists those assumed
% CUEC :: Control the user entity must have for the service organization's objectives to be met
% General-use SOC report :: SOC 3
`);
