COURSE.guide('ISC',String.raw`
& ISC is about technology: how systems and data work, how they are kept safe, and how a CPA reports on a service company's controls in a SOC engagement.
+ Choose ISC if you like technology or want to work in IT audit or advisory. More than half of it tests what you remember and understand, and questions count for 60% of the score, more than in any other section.
% Learn the words. Many questions are a short description, and you name the thing.
% For every control, ask two things: what risk does it stop, and does it prevent, detect or correct?
% Take ISC after AUD. The ideas about controls and evidence carry over.
@1 Area I explains the systems a company runs on and the data inside them. You need to read simple SQL and follow a process diagram.
T IT infrastructure and cloud
> The machines, networks and rented services behind the business.
- Recognize the parts and what they do
- Decide who is responsible for what in the cloud
* IaaS: you rent machines. PaaS: a place to build. SaaS: a finished app
* Public, private, hybrid and community clouds
! The customer always stays responsible for its own data and who can see it.
T ERP and accounting systems
> One system that joins sales, purchasing, payroll and the ledger.
- Compare the real process with the documented one
- Suggest a better process, such as using software robots
* Processing integrity: complete, valid, accurate, on time and authorized
* Blockchain and electronic data interchange can feed an ERP
! A software robot copies the steps it is given. It repeats a bad process faster.
T Availability and recovery
> Keeping systems running, and getting them back.
- Choose a backup plan and judge recovery
* RTO: how long you can be down. RPO: how much data you can lose
* Full copies everything. Incremental: since the last backup. Differential: since the last full one
! Restore from incremental needs the full backup and every one since.
T Change management
> Making changes to systems without breaking them.
- Test whether changes were approved, tested and moved safely
* Development, then test, then staging, then production
* Switch methods: direct, parallel, pilot, phased
! The person who writes the code should not move it into production.
T Extraction, storage and life cycle
> Where data is kept and what happens to it from start to end.
- Match a kind of storage with a need
* Warehouse: cleaned and organized. Lake: raw. Mart: one team's slice
* Life cycle: create, store, use, share, keep, destroy
! A star schema is simple. A snowflake splits the side tables further.
T Database structure and integrity
> Tables, keys and rules that keep data correct.
- Check whether a database is set up well
* First normal form: one value per cell. Second: depends on the whole key. Third: on nothing but the key
* A foreign key must match a real primary key
! A data dictionary describes the data. It does not hold it.
T SQL queries
> A language to ask a database questions.
- Read a query and decide whether it gets the right records
* SELECT columns, FROM table, WHERE rows, GROUP BY groups, HAVING on groups, ORDER BY sort
* COUNT, SUM, AVG, MIN and MAX work on groups
! WHERE filters rows before grouping. HAVING filters groups after.
T Joining sources and process models
> Putting data together, and drawing how work flows.
- Choose the join that keeps the right records
- Improve a process from its diagram
* Inner join: only matches. Left join: all of the first table
* Diamond means a decision. Lanes show who does what
! An inner join silently drops records with no match.
@2 Area II is security and privacy. Learn each framework's purpose and parts, then the attacks, then the defenses.
T HIPAA, GDPR and PCI DSS
> Rules for health data, for people in the EU, and for payment cards.
- Decide which rule applies and what it asks for
* HIPAA: health plans, clearinghouses, providers and their business associates
* GDPR reaches companies anywhere that sell to or watch people in the EU
* PCI DSS is an industry standard, not a law
! GDPR gives 72 hours to report a breach to the regulator. HIPAA gives up to 60 days.
T NIST, CIS and COBIT
> Guides for managing security and technology.
- Match a framework with its parts
* NIST Cybersecurity Framework: Govern, Identify, Protect, Detect, Respond, Recover
* CIS: 18 controls in three groups by company size
* COBIT splits governance, by the board, from management
! On COBIT, the tested version changes during 2027. Check the dates in Reference.
T Threats and attacks
> Who attacks, how, and in what order.
- Name the attack in a story
- Find the risks in cloud, phones and smart devices
* Stages: look around, get in, gain power, stay, cover tracks
* SQL injection hits a database. Cross-site scripting hits another user's browser
! Phishing is broad. Spear phishing picks one person. Whaling picks a boss.
T Access, network and other defenses
> Layers that keep attackers out and limit the damage.
- Choose the control or access model that fits
* Role-based: by job. Mandatory: by label. Discretionary: by the owner
* Least privilege: only what the job needs. Zero trust: check every time
! Two passwords are not multifactor. You need two different kinds.
T Testing security
> Finding out whether the defenses work.
- Compare what people do with the policy
- Write up a finding
* A scan lists weak spots. A penetration test tries to use them
* A finding needs what should be, what is, why, and what it could cost
! Finding no incident does not prove the control works.
T Confidentiality and privacy
> Confidential data is any secret the company agreed to protect. Privacy is about people's personal data.
- Choose a way to protect data through its life
* Same key both ways: symmetric, and fast. A public and a private key: asymmetric
* Tokenization swaps data for a stand-in. Masking hides part of it
! Hashing cannot be undone. Encryption can.
T Incident response
> What to do when something goes wrong.
- Check whether the company followed its plan
* Prepare, detect, contain, remove, recover, learn
* An event is something that happened. An incident harms or threatens security
! Insurance pays for some of the loss. It does not lower the chance of an attack.
@3 Area III is the CPA's part: planning, doing and reporting on SOC engagements. It feels like AUD with a service company as the client.
T Kinds of SOC reports and their users
> Three main reports, each for a different reader.
- Choose the report for a client's need
* SOC 1: financial reporting, for the customer and its auditor. SOC 2: security and more, for informed users. SOC 3: short, for anyone
* Type 1: on a date. Type 2: over a period, with tests
! Only a Type 2 report shows whether the controls worked.
T Trust Services Criteria and commitments
> The yardstick for SOC 2.
- Link a promise to customers with the criteria
* Security, availability, processing integrity, confidentiality, privacy
* Security uses the common criteria, and every SOC 2 has it
! The criteria are built on the COSO internal control framework.
T Planning: independence, risk, materiality and vendors
> What to settle before the work starts.
- Decide how to treat a vendor
* Stay independent of the service company, and of a vendor if you include its controls
* Inclusive: the vendor's controls are in. Carve-out: they are left out and named
! A vendor is a subservice organization only if its controls are needed to meet the goals.
T System description and assertion
> Management describes its system and states that it is fair.
- Decide whether the description is complete
* The description covers services, parts, limits, controls and incidents
* Management writes both, not the auditor
! Controls the customer must do itself are listed too.
T Reporting: opinions, exceptions and later events
> From test results to the opinion.
- Decide what an exception does to the opinion
* An exception is reported even if the opinion stays clean
* Get a signed letter from management
! One failed test does not by itself mean a qualified opinion. Look for other controls and the effect on the goal.
`);
