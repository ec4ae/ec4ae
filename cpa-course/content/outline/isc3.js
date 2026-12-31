/* ISC study outline, Area III: SOC engagements. */
COURSE.outline('ISC',String.raw`
T soctypes | SOC 1, 2, 3 and Cybersecurity | isc-7 | SOC 1¦SOC 2¦SOC 3¦SOC for¦Type 1¦Type 2¦general use¦restricted | 3 | Four reports. Choose by the reader and the question.
## The reports
| Report | About | Readers |
| **SOC 1** | Controls that matter to customers' **financial statements** | Management, customers, **their auditors** |
| **SOC 2** | Security, availability, processing integrity, confidentiality, privacy | People who **know enough** about the service |
| **SOC 3** | Same topics as SOC 2, **short**, no test details | **Anyone**: general use |
| **SOC for Cybersecurity** | A firm's **whole** cyber risk program | **Anyone**: boards, investors |
~ 1 = **money** in the statements. 2 = **systems**, in detail. 3 = systems, for the **public**.
## Type 1 or Type 2?
| | Type 1 | Type 2 |
| Time | **One date** | A **period**, often 6 to 12 months |
| Design | Yes | Yes |
| Did it **work**? | No | **Yes** |
| Test results shown | No | **Yes** |
~ Type **1**: **one** day. Type **2**: **two** questions, design and operation.
$ A payroll processor's customers' auditors want to rely on its controls for the year. // **SOC 1 Type 2**
$ A web host wants a badge on its public page. // **SOC 3**
$ A hospital asks a cloud vendor how it guards data, with details of tests. // **SOC 2 Type 2**
$ A maker of tractors, not a service firm, wants to show investors its cyber program. // **SOC for Cybersecurity**
## Under which rules?
All are **examinations** under the attestation standards, with an opinion. SOC 1 also has its own section, AT-C 320.
! A **Type 1** report can't support reliance on controls through a year. It only says they were in place on one day.
T tsc | The Trust Services Criteria | isc-7 | Trust Services¦common criteria¦criteria¦category¦categories¦CC[1-9]¦availability¦processing integrity | 3 | Five topics, nine common groups, and COSO underneath.
## Five categories
| Category | Asks |
| **Security** | Is it guarded against unapproved access? **Always needed** in SOC 2 |
| **Availability** | Is it up as promised? |
| **Processing integrity** | Complete, valid, accurate, on time, authorized? |
| **Confidentiality** | Is secret data guarded? |
| **Privacy** | Is personal data handled properly? |
Management picks the others, by its promises.
## Common criteria: CC1 to CC9
| Group | About | From |
| CC1 | Control environment | **COSO** |
| CC2 | Communication, information | **COSO** |
| CC3 | Risk assessment | **COSO** |
| CC4 | Monitoring | **COSO** |
| CC5 | Control activities | **COSO** |
| CC6 | **Access**, logical and physical | Supplement |
| CC7 | System **operations** | Supplement |
| CC8 | **Change** management | Supplement |
| CC9 | Risk **mitigation**, vendors | Supplement |
~ 1 to 5 are COSO's five parts, with its **17 principles**. 6 to 9: **A**ccess, **O**perations, **C**hange, **M**itigation.
## How they fit together
F Security = common criteria. Any other category = common criteria + its own
| Category | Own criteria |
| Availability | A1 |
| Processing integrity | PI1 |
| Confidentiality | C1 |
| Privacy | P1 to P8 |
$ A SOC 2 on security and availability uses **CC1 to CC9 and A1**
## Points of focus
Examples that help you apply a criterion. They were updated in 2022. You **don't** have to meet each one.
## What can be reported on?
A system at a service firm, a firm's whole cyber program, a supply chain, or a single unit or function, for one or more categories.
! Security has **no extra** criteria of its own: the common criteria are all it needs.
T svccommit | Service commitments and system requirements | isc-7 isc-2 | commitment¦system requirement¦promise¦service level¦objective | 3 | The promise, what it takes to keep it, and how the criteria use both.
## The words
| Word | Means | Example |
| **Service commitment** | A **promise** to customers | "Up 99.9% of each month" |
| **System requirement** | How the system must work **to keep it** | Two sites, failover in 5 minutes |
| **Objective** | What the firm wants to reach | Keep its promises |
* Promises sit in contracts, service level agreements, web pages and privacy notices.
* Requirements come from promises, **laws** and the firm's own policies.
~ Commitment: what you **say**. Requirement: what you must **do**.
## Why it matters
The criteria speak of "the entity's **objectives**". In SOC 2, those objectives are the service commitments and system requirements. So controls are judged against the firm's **own promises**.
F Criterion + promise -> control -> test
$ Criterion: recover from trouble (A1). Promise: back within 4 hours. Control: a yearly drill. Result: 6.5 hours. // The drill **ran**, but shows the promise can't be kept
$ Two hosts have the same nightly backup. One promises "lose at most 24 hours", the other "at most 1 hour". // Same control. Suitable for the **first**, not for the second
## Principal ones only
The system description lists the **principal** commitments: those that matter to most customers. A special deal with one customer needn't be there.
## Clear or not?
| Vague | Clear |
| "We take security seriously" | "Data is encrypted at rest with AES-256" |
| "Fast support" | "First answer within 2 hours" |
! "Industry best practice" isn't the yardstick. The yardstick is what the firm **promised**.
T socassert | What management must say | isc-7 | assertion¦management must¦management's¦management states¦responsib | 3 | No assertion, no engagement. What it covers depends on the report.
## By report
| Report | Management asserts that |
| **SOC 1 Type 1** | Description is fair, and controls were **suitably designed** at a date |
| **SOC 1 Type 2** | Same through the **period**, and controls **worked** |
| **SOC 2 Type 1** | Description follows the **description criteria**, controls suitably designed at a date |
| **SOC 2 Type 2** | Same through the period, and controls **worked** |
| **SOC 3** | Controls worked to give reasonable assurance on the promises. **No** detailed description |
| **SOC for Cybersecurity** | Description follows its criteria, and controls **worked** to reach the cyber goals |
~ Each type 2 adds one verb: **operated**.
## Which measuring stick?
| Report | Criteria |
| SOC 1 | **Control objectives** set by management |
| SOC 2, SOC 3 | **Trust Services Criteria** |
| SOC 2 description | **Description criteria** (DC) |
$ Payroll control objective: "Controls give reasonable assurance that pay rates are entered as approved." // SOC **1** language
$ "System is available as committed, based on the availability criteria." // SOC **2** language
## Management also must
* Write the **description**
* Find the **risks**, and design controls for them
* Have a **reasonable basis** for its assertion: its own monitoring, not the auditor's tests
* Give written statements at the end
## If they refuse
| Refuses | Then |
| The written **assertion** | Withdraw, if law allows |
| Vendor's assertion, inclusive method | Can't use the inclusive method: carve it out |
! The auditor's test work isn't management's **basis**. Management needs its own.
T socindep | Independence and accepting the work | isc-7 | independen¦accept¦engagement letter¦prior year¦threat¦service auditor | 3 | Independent of whom? Not of everyone.
## Independent of whom?
| Party | Must be independent? |
| **Service organization** | **Yes** |
| Subservice firm, **inclusive** | **Yes**: it's also a responsible party |
| Subservice firm, **carve-out** | No |
| **User entities** (customers) | No |
$ A CPA firm examines a payroll processor. One of the processor's 900 customers employs the partner's spouse. // Fine: customers aren't the subject
$ The same firm keeps the books of the data center that the processor uses, reported **inclusive**. // **Not** independent. Carve it out, or someone else does the work
## What breaks it
* Designing or running the controls you'll test
* Money interest in the service firm
* Making management's choices
## May you help?
| Allowed, with care | Not allowed |
| A readiness check, with advice | Writing and running the control |
| Explaining criteria | Choosing management's controls for it |
| Help to put the description in order | Making its assertion for it |
## Before you say yes
1. Independent and **competent**: IT skills, or a specialist
2. The subject fits, and the **criteria** suit it
3. Management takes on its duties
4. You expect enough **evidence**
5. The scope isn't chosen to **mislead**
6. Written terms: an **engagement letter**
$ The processor wants its backup center left out, as "it has problems". // A scope that hides trouble isn't **appropriate**. Don't accept it so
## Changes on the way
A wish to drop a category after exceptions appear needs a **good reason**. Otherwise refuse.
! The auditor of a **customer** and the auditor of the **service firm** are different roles. Don't mix up who must be independent of whom.
T socmat | Materiality in SOC work | isc-7 | material¦tolera¦threshold¦significan¦qualitative | 3 | No profit figure to take 5% of. So think about the readers' needs.
## How it differs
| Statement audit | SOC engagement |
| Money amounts | **Description, design and operation** of controls |
| A figure, such as 5% of income | Mostly **judgment** |
| Users of statements | **Report** users |
## Look at three things
| For | Material when |
| **Description** | A gap or error could change what readers decide |
| **Design** | A control objective or criterion wouldn't be met |
| **Operation** | Deviations are above what you can accept, or serious in kind |
## Two views
| Amounts | Kind |
| Tolerable rate, seen rate | How important is the control? |
| Number of customers hit | Was it on **purpose**? |
| How long | Does another control catch it? |
$ 30 tested, 1 late review, found in two days by a second control. // Probably not material alone
$ 30 tested, 1 exception: an administrator read customers' data and wiped the log. // Rate 3.3%, but **serious in kind**
## Several users
SOC 1 materiality looks at the **common** needs of many customers and their auditors. Not at one customer's special wish.
* You **don't** set a money amount for a customer's statements. You don't know it.
## When?
Set it in **planning**. Look again when facts change, and when you weigh results.
## Small ones
* List **all** exceptions found in tests of controls in a Type 2 report, even those that don't change the opinion.
! In a SOC report the reader sees **every** test exception. Materiality decides the **opinion**, not whether to show it.
T socrisk | Risk in a SOC engagement | isc-7 | risk assess¦risk¦internal audit¦understand¦inquir | 3 | Two different risk assessments, by two different people.
## Whose risk assessment?
| Service firm | Service auditor |
| What could stop us keeping our **promises**? | Where could the description be wrong, or a control weak? |
| Designs **controls** | Designs **tests** |
| COSO part, CC3 | Attestation standards |
## The service firm must
1. Set clear objectives
2. Find risks: outside, inside, vendors, **fraud**, new technology
3. Rate them: chance and harm
4. Answer: avoid, reduce, share, accept
5. Look again after **changes**
$ The firm bought a smaller rival in May. Its risk list is from January. // Deficiency: a big **change** wasn't assessed
## The auditor must
* Get to know the **system**, its borders, people, software, data
* Read the description, contracts, prior reports, **internal audit** reports
* Ask, watch, look at papers, walk through
* Find where a material error could be, and aim tests there
F More risk -> stronger evidence, larger samples, closer to period end
| More risk when |
| New system, much manual work, staff changes, last year's exceptions, many vendors |
## Finding the borders of the system
| Inside | Outside |
| What delivers the service: people, software, data, procedures | Marketing site, office canteen, a customer's own network |
$ A payroll service's borders start where the customer's file **arrives**, and end where the pay file **leaves** for the bank.
## Can people report trouble?
Look for a way for staff **and customers** to report failures and complaints: a page, a phone line, contracts. Then follow a few reports to the answer.
$ A help page exists. A test message got no reply in 10 days. // Design is there. **Operation** failed
## Use of internal audit
You may use its work, or its people under your direction. You keep the judgment and the **whole** responsibility.
! "Management asked nobody" about risk isn't cured by a good control. The **risk assessment** criterion fails by itself.
T subserv | Vendor or subservice organization? | isc-7 | subservice¦vendor¦data center¦outsourc¦third part | 3 | Three questions decide, and the answer changes the report.
## The test
A vendor is a **subservice organization** when its controls are **needed, together with** the service firm's controls, to reach the control objectives (SOC 1) or the promises (SOC 2).
| Ask | If yes |
| Is its service part of what **customers** get? | Go on |
| Are its **controls** needed to meet a criterion? | Go on |
| Can the service firm's **own** controls do without them? | Then only a **vendor** |
## Sort them
| Vendor | What is it? |
| Data center that hosts the live system | **Subservice** |
| Firm that prints and mails pay slips with personal data | **Subservice** |
| Office cleaner | Vendor |
| Maker of the laptops | Vendor |
| Software tool, fully checked by own controls each day | Vendor |
$ A bank data supplier gives tax tables. The payroll firm checks every table before use. // Own controls are enough: a **vendor**
$ The same firm uses a host and can't see who enters the machine room. // The host's door control is **needed**: **subservice**
## Then what?
| For a subservice firm | For a vendor |
| Name the service in the description | Nothing special |
| Choose **carve-out** or **inclusive** | |
| List the controls you count on (**CSOCs**) | |
| **Watch** it: read its SOC report, visits, calls | Normal vendor checks |
## Watching a subservice firm
* Read its report: opinion, exceptions, **period**, its own user controls
* Follow up on problems
* Compare service reports with the promise
* **Gap** in time between reports? Ask for a bridge letter
$ The host's report ends September 30. Your year ends December 31. // Ask for a **bridge letter** for 3 months. It's management's word, **not** audited
! Size and price don't decide. A **tiny** vendor can be a subservice organization.
T carveincl | Carve-out or inclusive? | isc-7 | carve¦inclusive¦CSOC¦subservice | 3 | Leave the vendor's controls out and say so, or take them in and test them.
## Side by side
| | Carve-out | Inclusive |
| Vendor's **service** described | Yes | Yes |
| Vendor's **controls** described | **No** | **Yes** |
| Tested by your auditor | No | **Yes** |
| Vendor's **assertion** and statements | No | **Yes** |
| Auditor independent of vendor | No | **Yes** |
| How common | **Very** | Rare |
| Work | Less | More |
~ Carve = **cut it off** the roast. The plate shows a gap, and tells you so.
## Choose
| Carve-out fits | Inclusive fits |
| Vendor has its **own** SOC report | Vendor has none |
| Vendor won't work with you | Vendor is ready to, or is a sister company |
| Many customers know the vendor | Customers want all in one report |
$ The firm hosts at a giant cloud provider with its own SOC 2. // **Carve-out**. The giant won't sign your assertion
## CSOCs
**Complementary subservice organization controls**: controls that management **assumed**, in its design, the vendor would have. Used with **carve-out**.
$ "Our design assumes the data center limits entry to approved people." // A **CSOC**
The service firm's own duty stays: **watch** the vendor.
## In the report
| Place | Carve-out says |
| Description | Name the service and the CSOCs, by criterion |
| Scope paragraph | "Excludes the controls of the subservice organization" |
| Opinion | Holds "if the subservice organization **applied** those controls" |
| Reader | Must get the **vendor's** report too |
$ Two vendors: one carved out, one inclusive. // **Allowed**, if the description is clear
! Carve-out **isn't** a scope limitation, and doesn't by itself change the opinion.
T sysdesc | The system description | isc-7 | system description¦description criteria¦description¦boundar¦omit¦section 3 | 3 | Management writes it. You compare it with a list, and with real life.
## What is it for?
It tells readers what the service is, how it works and which controls it has. Without it, the test results mean little. **Management** owns it.
## Usual parts
| SOC 1 | SOC 2 (description criteria) |
| Services, kinds of transactions | Services |
| Steps from start to report | **Principal commitments and requirements** |
| Records and reports | Parts: **infrastructure, software, people, procedures, data** |
| **Control objectives** and controls | **Incidents** that mattered |
| Subservice firms, CSOCs, user controls | **Criteria** and controls |
| Other COSO parts | Subservice firms, CSOCs, user controls |
| Changes in the period (Type 2) | Criteria that **don't apply**, and why. Changes (Type 2) |
~ Five parts of a system: "**I** **S**ee **P**eople **P**rocess **D**ata".
## Compare
1. Take the list of criteria
2. Mark where the description covers each one
3. Look at **real life**: does it match?
4. List what is missing, wrong or misleading
$ Description: "all changes are approved by two people". Walkthrough: one. // **Misstated**. Correct the description, or change the opinion
$ A break-in in March shut the service for two days. The description says nothing. // **Omission**: an incident that mattered must be there
## Too much talk
A claim such as "world's safest platform" can't be tested. Ask management to take it out.
## Other information
Management may add a section the auditor **didn't** examine, such as plans or replies to exceptions. It must be marked so. You **read** it for conflicts.
## Cybersecurity description
Its own criteria, for a **whole firm**: business, data at risk, goals, risk factors, governance, assessment, communication, monitoring, control processes.
! A description can leave things out that only a **few** readers would want. It can't leave out what **most** need.
T cuecs | Controls the customer must have | isc-7 | CUEC¦complementary user¦user entit¦customer must¦customer's own | 3 | Half of the lock is on the customer's side of the door.
## What are they?
**Complementary user entity controls** (CUECs): controls that management **assumed** customers would have, and that are **needed** to reach the objectives or promises.
$ The payroll service computes what it's told. // CUEC: "Customers approve hours and pay rates **before** sending them"
$ The cloud ledger gives each customer an administrator. // CUEC: "Customers remove users who leave"
## CUEC, CSOC or duty?
| Term | On whose side? |
| **CUEC** | The **customer** |
| **CSOC** | The **vendor's vendor** |
| **User responsibility** | The customer, but **not** needed for the promise, such as paying on time |
~ C**U**EC: **U**ser. C**S**OC: **S**ubservice.
## Effect on the report
| Part | Says |
| Description | Lists them, by objective or criterion |
| Scope | "We did **not** test them" |
| Opinion | Controls work "**if** user entities applied the complementary controls" |
| Opinion type | **Not** changed by them |
## What a customer's auditor does
1. List the CUECs in the report
2. Which ones matter for our client?
3. Does the client **have** that control?
4. **Test** it, if you want to rely on it
$ The service report is clean. The client sends hours nobody approved. // The missing CUEC means you **can't** rely on the payroll total
## A warning sign
A list of 60 user controls may mean the service firm is pushing **its own** duties to customers. Ask whether each is really needed.
$ "Customers must check that our servers are patched." // Not possible for customers. It's the service firm's **own** control
! A clean SOC report doesn't cover a customer that ignores its CUECs. **Both** halves of the lock are needed.
T socreps | Written statements from management | isc-7 | represent¦written statement¦letter¦refus¦sign | 3 | What must be in the letter, its date, and what to do when they won't sign.
## The letter says
* We take responsibility for the description, the assertion, the controls and the criteria
* We gave you **all** records and access
* We told you about: broken laws, **fraud**, errors not corrected, **weak design**, controls that **didn't work**, later events
* We have a **reasonable basis** for our assertion
* In SOC 2: incidents that hurt our promises
~ "We're responsible, we gave you all, we told you all."
## The facts about it
| Point | Rule |
| Form | A **letter**, to the service auditor |
| Date | The **date of the report**. Not before, and not after |
| Covers | All matters and the whole **period** |
| Signed by | People with the right duty and knowledge |
| **Inclusive** method | The **subservice** firm signs one too |
$ Report date: February 14. Letter: January 31. // Wrong: two weeks **not** covered. Get a new one
## Not enough alone
The letter supports other evidence. It never **replaces** a test.
$ The letter says all backups worked. The log shows 9 failed. // Believe the **log**. Then ask how far you can trust the rest
## If they won't
| Case | Do |
| One statement refused | Talk, think again about their honesty, look for other evidence. Then **scope limitation** |
| None at all, or can't be trusted | **Disclaim** or **withdraw** |
| Assertion refused | **Withdraw**, if allowed |
## Assertion or letter?
| | Assertion | Representation letter |
| For | **Readers** | The **auditor** |
| Where | In the report | In the workpapers |
! The assertion is **published** with the report. The letter isn't. They're two documents.
T laterev | Later events and facts found afterwards | isc-7 | subsequent¦after the (report¦period¦end)¦later¦discovered¦report date¦already (issued¦sent) | 3 | One line in time, three zones, three duties.
## The line
| Zone | What happens | Your duty |
| **In the period** | Tests | Report exceptions |
| **Period end to report date** | A **subsequent event** | **Ask**, and act if it matters |
| **After the report date** | A fact comes to light | No duty to look. If you **learn** of it, act |
## Before the report date
Ask management, read minutes, incident lists and internal audit reports.
| Event | Do |
| It shows a control was **already** broken in the period | Weigh it in the **results and opinion** |
| Something new, that readers need to know | Management **discloses** it in the description or assertion |
| Management won't | **Change** the opinion, or tell it in the report |
$ Period ends June 30. On July 20 you learn that a manager's stolen login was used since **May**. Report date: August 10. // The weakness was there **in the period**. It affects the opinion
$ On July 25 a fire closes the data center. // A **new** event. Disclose, as readers would be misled without it. It doesn't change how controls worked by June 30
## After the report date
Ask two questions:
1. Was it **true at the report date**, and would it have changed the report?
2. Are people **still using** the report?
Both yes:
* Talk to management and lawyers
* **Revise** the report, and tell users
* Management won't? Tell them you'll take steps so that the report is **no longer relied on**
$ In October you find that the test sample left out half of the servers. The report from August is in use. // Fix the work, and revise if the result changes
## Dates on papers
Report date: when you have **enough evidence**, not before. Same date for the letter.
! The question is always "**when** was the weakness there?", not "when did we find it?".
T soctest | Testing controls and writing the results | isc-7 isc-5 | exception¦deviation¦tests? of controls¦sample¦tested¦no exceptions¦result | 3 | What you did, how many, what you found. No opinion in this part.
## Four ways to test
| Way | Example |
| **Inquiry** | Ask. Never enough alone |
| **Observation** | Watch the badge check |
| **Inspection** | Look at 25 signed forms |
| **Reperformance** | Compute the total again |
## How many?
| Control runs | Common sample |
| Yearly | 1 |
| Quarterly | 2 |
| Monthly | 2 to 5 |
| Weekly | 5 to 15 |
| Daily | 20 to 40 |
| Many times a day | 25 to 60 |
| **Automatic** | 1 of each kind, if change controls are good |
These are common practice. No standard fixes them.
## Is your list complete?
First prove that the list you sample from is **whole**. Compare the leavers list with HR and payroll.
## Write the result
| Column | Good wording |
| Control | "Rights of leavers are removed within 1 business day" |
| Test | "**Inspected** the removal record for a sample of 25 of 212 leavers" |
| Result | "For **2 of 25**, rights were removed after 9 and 16 days" |
$ Bad: "Mostly works fine." Good: control, test, **number tested, number and kind of exceptions**
* No exceptions? Write "**No exceptions noted**".
* Each exception goes in, even a **small** one.
* You may add the **cause**, if known. Management's reply goes in the part that isn't examined.
## After an exception
1. Is it real?
2. Why? One person, one month or all?
3. Is there **another control** that covers it?
4. Test more, if one-off seems likely and more tests can show it
5. Does the criterion still hold?
$ 2 of 25 late. Another control: a **monthly** check of logins against HR. Tested, no exceptions, and nobody used the old logins. // Criterion may still be **met**. The exceptions stay in the report
## Nothing happened?
A control that had **no chance** to work in the period, such as recovery with no disaster, can't be tested for operation. Say so.
! In section 4 give **facts**. Words like "effective" or "satisfactory" belong in the opinion.
T socopin | Opinions in SOC reports | isc-7 | opinion¦unmodified¦qualified¦adverse¦disclaim¦except for¦scope limitation¦modif | 3 | Two questions: what's the problem, and how far does it reach?
## The grid
| Problem | Material | Material **and pervasive** |
| Description wrong, design weak, controls didn't work | **Qualified** | **Adverse** |
| Can't get evidence | **Qualified** | **Disclaimer** |
Not material: **unmodified**, exceptions still listed.
~ Qualified says "**except for**". Adverse says "**not**". Disclaimer says "**we can't say**".
## Up to three things to give an opinion on
| Part | Type 1 | Type 2 |
| Description | Yes | Yes |
| **Design** | Yes | Yes |
| **Operation** | | Yes |
One can fail while the others pass.
$ Change control was well designed but didn't run for 4 of 12 months. No other control. The other criteria are met. // **Qualified**, for operation, on that criterion
$ No access reviews, shared administrator logins, no logs, in all systems. // Pervasive: **adverse**
$ A system crash destroyed the logs for one of 9 areas. // Scope limit, not pervasive: **qualified**
$ Management lets you see one of 9 areas. // **Disclaim** or withdraw
## Design comes first
If a control isn't suitably **designed**, don't test whether it worked. It can't have met the criterion.
## Does it change the opinion?
| Fact | Changed? |
| Carve-out | **No** |
| CUECs listed | **No** |
| Exceptions, but criterion met by other controls | **No** |
| Description leaves out a serious incident | **Yes**, if not fixed |
| Criterion not met | **Yes** |
## A separate paragraph
A changed opinion needs a paragraph **before** it that tells the reason. In SOC 3 as well: no clean SOC 3 when the SOC 2 has a changed opinion on the same matter.
! One or two exceptions don't make a qualified opinion. The test is whether the **objective or criterion** was met.
T socform | What's in the report | isc-7 | section¦report (contain¦include)¦in the report¦user auditor¦read¦part of the report¦restricted use¦period | 3 | Five sections, the right words, and how a customer's auditor reads them.
## Five sections of a SOC 2 Type 2
| No. | Section | From |
| 1 | Auditor's **report**, the opinion | Auditor |
| 2 | **Assertion** | Management |
| 3 | System **description** | Management |
| 4 | **Criteria, controls, tests, results** | Both |
| 5 | **Other information**, not examined | Management |
~ "**O**ur **A**uditor **D**escribes **T**ests **O**penly": Opinion, Assertion, Description, Tests, Other.
## In the auditor's report
* Title with "**independent**", and who it's for
* **Scope**, with vendors and user controls
* Duties of management, and of the auditor
* **Limits** of any control
* Tests: see section 4 (Type 2)
* **Opinion**
* **Restricted use** (SOC 1 and 2)
* Firm's name, city, **date**
## What changes
| | Type 1 | Type 2 | SOC 3 |
| Time | One date | Period | Period |
| Test results | No | **Yes** | No |
| Readers | Limited | Limited | **Anyone** |
| Description | Full | Full | Short |
A Type 1 says "as of" a date. Type 2 says "throughout" a period.
## Reading one as a customer's auditor
1. Right **service**, right **type**?
2. Does the **period** cover our year? Gap?
3. Opinion?
4. **Exceptions** that touch us?
5. **Carved-out** vendors: get their reports
6. **CUECs**: do we have them?
7. Is the CPA firm **able and independent**?
$ Client's year: January to December. SOC 1 Type 2: October 1 to September 30. // Covers **9** of 12 months. For October to December: ask, look for changes, bridge letter, own tests
* Don't name the service auditor in a **clean** opinion on the client. In a changed one you may, if it explains, but **your** duty stays whole.
! Section 5 looks official. It's **not** covered by the opinion.
`);
COURSE.reading.ISC={name:'Maxwell CPA Review ISC textbook',url:'https://textbook.maxwellstudy.com/isc?page=',p:{itarch:4,netlayers:5,cloudmod:6,cloudresp:8,erpsys:14,procimp:16,procint:16,resil:17,biaplan:21,uptime:22,backupt:23,changewhy:25,envtests:27,cutover:28,patching:29,cicd:26,extractd:36,stores:38,dlife:39,relmodel:40,normalz:41,sqlbase:42,sqlagg:42,sqljoin:44,procmodel:45,hipaa:52,gdpr:53,pcidss:54,nistcsf:55,nist853:58,ciscon:60,cobit:62,agents:70,attacks:72,webattack:73,killchain:74,cloudiot:75,threatmod:77,netdef:78,vulnmgt:80,layers:81,auppol:84,cosocyber:85,authn:89,authz:90,sectest:92,encrypt:102,confpriv:103,hidedata:105,breachcost:108,privsafe:109,incident:116,soctypes:129,tsc:127,svccommit:141,socassert:129,socindep:133,socmat:134,socrisk:135,subserv:137,carveincl:163,sysdesc:146,cuecs:153,socreps:155,laterev:144,soctest:95,socopin:166,socform:160}};
