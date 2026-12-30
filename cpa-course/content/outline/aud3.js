/* AUD study outline, accounts, closing and reports. Our own words and numbers */
COURSE.outline('AUD',String.raw`
T audcash | Auditing cash | aud-7 aud-4 aud-5 | cash¦kiting¦bank¦lapping¦deposit in transit¦outstanding check¦cutoff statement¦transfer | 3 | Bank confirmations, the reconciliation, and two classic tricks.
## Main worries
Cash that isn't there (**existence**), limits on its use, and theft. Risk of fraud is high because cash moves easily.
## Steps
1. **Confirm** balances and loans with each bank, even closed accounts. Control the request yourself.
2. **Test the reconciliation**: add it up, agree the bank side to the confirmation and the book side to the ledger.
3. Get a **cutoff bank statement** straight from the bank, for 7 to 15 days after year-end.
4. Make a **schedule of transfers** between banks.
| Item in the reconciliation | Where to look |
| Deposit in transit | Clears in the first days of January |
| Outstanding check | Clears in January, dated **before** year-end |
| Check cleared in January, dated December, **not** on the list | Unrecorded payment: cash is too high |
| Very old check | Ask why |
$ Bank balance $48,000, deposits in transit $6,500, outstanding checks $9,200. // Book cash should be 48,000 + 6,500 - 9,200 = **$45,300**. The ledger says 49,300: find the **4,000**
## Kiting
Cash counted in **two** banks. The money is recorded in at bank B before year-end, but out of bank A **after**.
| Transfer | Out: books | In: books | Problem? |
| 1 | Dec 31 | Dec 31 | No |
| 2 | **Jan 3** | **Dec 30** | **Kiting** |
| 3 | Dec 29 | Dec 29, bank shows Jan 2 | No, a deposit in transit |
## Lapping
Stealing customer A's payment, then using B's to cover A.
* Signs: payments posted **late**, or a deposit slip that lists different names from the ledger.
* Stops it: a **lockbox**, split duties, forced vacations.
## Disclosure
Restricted cash, and **compensating balances** that a bank requires.
* For issuers, AS 2310 calls for confirming cash held by others, or getting equal evidence directly.
! Kiting **overstates** cash and hits **existence**. Lapping hides **theft** of receivables payments.

T audar | Auditing receivables and revenue | aud-7 aud-6 aud-5 | receivable¦confirm¦allowance¦aging¦collect¦nonresponse¦positive¦negative¦blank¦sales¦revenue | 3 | Confirmations, what to do with no reply, the allowance, and sales cutoff.
## Main worries
Sales that are false or **early** (occurrence, cutoff), and customers who won't pay (**valuation**).
## Confirmations
Expected for receivables, unless they are not material, would not work, or risk is low and other tests do the job.
| Form | The customer | Use |
| **Positive** | Replies either way | High risk, large balances |
| **Blank** (a positive form) | Fills in the amount | Best evidence, fewer replies |
| **Negative** | Replies only if wrong | Low risk, **many small** balances, few errors expected, careful readers |
* The **auditor** picks, sends and receives. Check email and web replies for authenticity.
| Reply | Do |
| Agrees | Done |
| Differs | Timing (payment or goods in the mail)? Error? Fraud? |
| None | Second request, then **later cash receipts** and **shipping papers** |
| Spoken only | Ask for it in writing |
$ A customer says "We paid $7,200 on December 30." Your client recorded it on January 3. // Likely **timing**. Check the envelope, deposit and bank statement
## Will they pay? The allowance
1. Test the **aging**: agree to the ledger, check invoice dates.
2. Recompute the rates and test them with history and forecasts.
3. Read later payments, and talk with the credit manager.
$ Current $500,000 at 1%, 31-60 days $120,000 at 6%, over 60 days $40,000 at 35%. // 5,000 + 7,200 + 14,000 = **$26,200**. Books show 15,000: **11,200** short
## Sales cutoff
Look at shipping papers a few days each side of year-end, with the **terms**.
| Shipped Dec 30, arrives Jan 4 | December sale? |
| FOB shipping point | Yes |
| FOB destination | **No** |
* Read credits and **returns** in January: they can reveal false December sales.
* Watch for **side letters** and bill-and-hold deals.
! A confirmation shows that the debt **exists**. It does not show that the customer can **pay**.

T audinv | Auditing inventory | aud-7 | inventor¦count¦obsolete¦consign¦warehouse¦observ¦cost of sales¦slow-moving | 3 | The count, goods held by others, cost and write-downs.
## Watch the count
Required when inventory is material and it can be done. The **client** counts. You watch and test.
| Before | During | After |
| Read the count plan | Follow the plan? | Trace tests to the final list |
| Visit sites, learn risks | Test counts **both ways** | Check prices and math |
| Ask who else holds goods | Last receiving and shipping numbers | Test changes to year-end |
* Which way you count matters:
| Test count | Shows |
| **Floor to sheet** | Completeness |
| **Sheet to floor** | Existence |
* **Missed the count?** (hired late): count some now and work back, and test the records between. If that satisfies you, the opinion can be **clean**.
* **Can't get evidence** by any route: scope limitation.
## Whose goods?
| Goods | Count them? |
| Sent to a dealer on **consignment** | Yes, in the client's stock |
| Held **for** someone else | No |
| In transit, bought FOB shipping point | Yes |
| In transit, bought FOB destination | No |
* **At a warehouse**: confirm. If large, also visit, get a report on its controls, or read its receipts.
* **Pledged** goods: read loans, disclose.
## Cost and value
* Vouch unit costs to invoices. Test the FIFO or average math, and overhead for makers.
* **Write-down**: compare cost with later selling prices less selling cost. Look for dust, damage, slow turnover.
$ 400 lamps cost $35 each. In January they sell for $30, with $2 of selling cost. // Value 28, below 35: write down 400 x 7 = **$2,800**
$ Count 2,150 units, listed at 2,510. Cost $12. // The digits were switched: overstated by 360 x 12 = **$4,320**
! Overstated ending inventory makes cost of sales too **low** and profit too **high**.

T longterm | Auditing investments and fixed assets | aud-7 | investment¦securit¦equipment¦fixed asset¦depreciation¦repairs¦custodian¦fair value¦addition¦retire¦PP&E | 3 | Long-lived items: prove what's new, what's gone, and what it's worth.
## Investments
| Claim | Test |
| Existence, rights | **Confirm** with the custodian, or inspect certificates |
| Valuation | Prices on year-end market, or test the model |
| Income | Recalculate interest. Check dividends in published records |
| Classification | Trading, for sale, or held to maturity: ask about **intent and ability** |
| Significant influence (often 20% to 50%) | Get the other company's statements for the **equity method** |
* **Fair value levels**: 1, quoted price for the same item. 2, other market data. 3, the company's own inputs, with the **most** audit risk.
* Prices from a service: learn how it gets them. Compare two sources.
$ Bonds: face $300,000, 5% rate, paid twice a year, held all year, bought at face. // Expected interest **$15,000**. Books show 12,500. The missing **2,500** is two months: 300,000 x 5% x 2/12. Look for interest not accrued
## Fixed assets
Balances carry over, so test the **changes**.
F Beginning + additions - disposals = ending
| Risk | Test |
| Repairs put in the asset account | **Vouch additions** to invoices |
| Assets put in **repairs expense** | Read large items in repairs expense |
| Sold but still on the books | Pick from the list, go **look**. Ask about scrap income and insurance cuts |
| New but not on the books | Pick from the **floor**, trace to the list |
| Wrong depreciation | Recalculate. Compare lives with others' |
| Lost value | Look for idle plants: impairment |
$ Start $820,000, bought $145,000, sold items that cost $60,000. // Ending should be **$905,000** // Sold for $22,000 with book value 25,000: loss **$3,000**
* Rights: read deeds, titles, tax bills, leases.
! To find **unrecorded** disposals, start from the **records** and look for the asset.

T audpay | Auditing payables, debt, payroll and equity | aud-7 aud-4 | payable¦unrecorded¦debt¦payroll¦equity¦stock¦transfer agent¦covenant¦dividend¦liabilit¦vendor¦accru | 3 | Where the danger is what's missing.
## Payables: search for what isn't there
1. Read **payments after year-end**. When did the goods or service arrive?
2. Match open **receiving reports** with no invoice.
3. Read unpaid invoices and **vendor statements**.
4. Confirm with main vendors, even those with small or **zero** balances.
$ January payments: $8,300 December electricity, $5,000 January rent, $19,400 for goods received December 28. // Belongs in December: 8,300 + 19,400 = **$27,700**
## Debt
| Claim | Test |
| Complete | Confirm with lenders, read **minutes**, compare interest with debt |
| Right amount | Recalculate interest, agree to the loan schedule |
| Current or long-term | Read due dates and **covenants** |
| Disclosed | Collateral, five years of payments |
$ Loan $240,000 at 7%, first year's payment $58,533. // Interest 16,800, principal 41,733, ending balance **$198,267**. A common error takes the whole payment off the principal
* A broken covenant with no **waiver** can move the whole loan to **current**.
## Payroll
* **Fake employees**: pick from the payroll list and match to **human resources** files, or watch a payout.
* **Rates and hours**: agree to files and approved time records.
* **Analytics**: average staff x average pay. **Accrual**: days worked but unpaid at year-end.
$ Weekly payroll for 5 days is $90,000. Year-end falls on a Wednesday. // Accrue 3/5 = **$54,000**
## Equity
* Few, large entries, so check **each**. Read minutes and the charter.
* Shares **issued and outstanding**: confirm with the **transfer agent or registrar**. If the company does this itself, look at the stock book.
* Treasury shares: inspect or confirm. Issued - treasury = **outstanding**.
* Retained earnings: start + income - dividends.
! For liabilities, starting from the **recorded** list can't find what was left out. Start outside the books.

T estimates | Auditing estimates and fair values | aud-7 aud-5 aud-3 | estimate¦fair value¦assumption¦bias¦allowance¦range¦model¦retrospective¦look-back | 3 | Numbers built on judgment: how to test them and spot bias.
## Why they are risky
**Uncertainty, complexity and subjectivity**. A small change in one assumption can move profit a lot.
| Lower risk | Higher risk |
| Straight-line depreciation | Value of a private company's shares |
| Accrued electricity | Expected credit losses in a new market |
| Warranty with ten years of data | Outcome of a large lawsuit |
## Three ways to test
1. **Test how management did it**: method, assumptions, data, math.
2. **Make your own** number or range, then compare.
3. Use **events after year-end** up to the report date.
Use one or a mix.
## What to ask of each assumption
* Does it fit the market, history, and the company's own plans?
* Does it agree with assumptions used elsewhere in the statements?
* What evidence **contradicts** it?
* Can management carry out the plan it relies on?
$ Management's warranty reserve is $70,000. Your range is $92,000 to $110,000. // The nearest point in the range is 92,000. // Misstatement: at least **$22,000** (judgmental)
## Bias
* Look back: how did last year's estimates turn out? A miss is not always an error. A **pattern** in one direction is a sign.
* Each number may be reasonable alone, while **all** lean toward more profit.
$ Asset lives stretched, warranty cut, and bad debts cut, all in a year when profit just meets the bonus target. // Look at them **together**
## Disclosures
Say how the number was made and how uncertain it is. For fair value, show the level.
! Your job is not to predict the future. It is to judge if the estimate is **reasonable** and well supported.

T lawsuits | Lawsuits and claims | aud-7 aud-9 | litigation¦lawyer¦attorney¦legal¦claim¦inquiry letter¦unasserted¦lawsuit | 3 | How to find legal trouble and what a lawyer's letter is for.
## Steps
1. **Ask management** for a list with facts and likely results. It is the **main** source.
2. Read minutes, contracts, letters from regulators, and **legal bills**.
3. **Letter of inquiry**: management asks its lawyers to write **straight to you**. It **backs up** management's list.
## What the letter covers
* Pending or threatened cases: nature, progress, what the company plans, chance and size of loss.
* Unasserted claims likely to be made.
* Where the lawyer **disagrees** with management.
* A request to explain any **limits** on the reply.
| The reply | Effect |
| Agrees | Fine |
| Covers only matters given substantial attention | Normal. Not a scope problem |
| Can't predict the result | An uncertainty. Check the disclosure, maybe add an emphasis paragraph |
| **Refuses** to answer | **Scope limitation** |
| Client won't let you ask | Scope limitation: likely **disclaimer** or withdrawal |
## Link to the accounting
| Loss is | Do |
| Probable, and can be estimated | **Record** it |
| Probable but can't be estimated, or reasonably possible | **Disclose** |
| Remote | Usually nothing |
$ Range of $80,000 to $200,000, probable, no better figure. // U.S. GAAP: record the low end, **$80,000**, and disclose up to 120,000 more
* The effective date of the lawyer's reply should be **close to** your report date.
! The letter is **signed by the client** and **answered to the auditor**. The lawyer is not the first source.

T goingc | Going concern | aud-9 | going concern¦substantial doubt¦alleviat | 3 | Can the company last another year, and what the report says.
## Time frame
Management looks **one year after the statements are issued** (or ready to be issued). The auditor uses the same period.
## Warning signs
| Money | Business | Outside |
| Repeated losses | Loss of a key customer | A large lawsuit |
| Negative operating cash flow | Key people leave | New law ends the product |
| Missed loan payments | Strikes | Storm with no insurance |
## Steps
1. Stay alert **throughout** the audit. No special search is needed at first.
2. If there are signs: get management's **plan**.
3. Test it: **will it likely be carried out**, and **will it likely work**?
4. Decide if **substantial doubt** remains.
5. Check the notes, and get written representations.
| Plan | What to check |
| Sell a building | Is there a buyer? Is it pledged? |
| Borrow | Is there a signed offer? |
| Cut costs | Are they real and possible? |
| Owner support | Is it in **writing**, and can the owner pay? |
## Report
| Facts | Report |
| Doubt remains, well disclosed | **Unmodified** + separate going concern section |
| Doubt remains, poorly disclosed | Qualified or **adverse** |
| Doubt was there, but the plan removes it | Unmodified. Notes tell the story. Emphasis paragraph is optional |
| The going concern basis is wrong (being closed down) | Needs the liquidation basis, or **adverse** |
$ Cash $400,000. Expected cash use next year $900,000. Bank gives a signed line of $700,000 to 18 months from now. // 400,000 + 700,000 - 900,000 = **200,000** left. The plan is likely to work: doubt is **alleviated**
* For issuers, the paragraph is called **explanatory**.
! The section does **not** change the opinion. Use the words "**substantial doubt**".

T summing | Summing up errors and control problems | aud-3 aud-4 aud-8 aud-9 | uncorrected¦misstatement¦material weakness¦significant deficienc¦deficienc¦projected¦factual¦judgmental¦aggregate | 3 | The list of misstatements, and how bad a control weakness is.
## Three kinds of misstatement
| Kind | Example |
| **Factual** | An invoice left out |
| **Judgmental** | An estimate outside your range |
| **Projected** | A sample's error spread over the whole |
## The summary
| Item | Income too high (too low) |
| Unrecorded repairs bill | 18,000 |
| Allowance too small | 25,000 |
| Sale booked in January that belongs in December | (11,000) |
| **Net** | **32,000** |
* List all except clearly trivial ones. Ask management to correct **all**.
* Judge each **alone** and **together**, by size and by nature. Think of last year's uncorrected items too.
* Do not net away a large error in one account with one in another before you look at each.
$ Materiality $40,000. Net effect this year 32,000. Last year's uncorrected overstatement of inventory was 15,000, and is now 24,000. // Look at **this year's income** and at the **balance sheet** total. Neither view alone is enough
## Tell people
Governance hears about the **uncorrected** ones and their effect. Management states in its letter that it thinks they are immaterial.
## Control problems
| Level | Test |
| **Material weakness** | **Reasonable possibility** of a **material** misstatement getting through |
| **Significant deficiency** | Less severe, but governance should know |
| **Deficiency** | Anything else |
* Judge what **could** happen, not only what did.
* Signs of a material weakness: fraud by **senior** managers, a restatement, a material error found by the **auditor** first, a weak audit committee.
* A **compensating** control can lower the level.
$ No one reviews entries to a $5 million account; materiality is $300,000. No error was found this year. // A large error could get through: a **material weakness** even with **no** error
! No misstatement doesn't mean no weakness. Severity is about the **chance and size**.

T finish | Finishing: later events, the management letter, review | aud-9 aud-10 aud-7 | subsequent¦representation¦dual dat¦after the report¦report date¦omitted procedure¦discovered¦issued | 3 | From year-end to the signature, and facts that show up afterward.
## Two kinds of later events
| | The cause existed at year-end? | Do |
| Type 1 | **Yes**: a lawsuit from last year is settled | **Adjust** |
| Type 2 | **No**: a fire in February | **Disclose** if material |
$ Year-end December 31. On February 9 a customer goes bankrupt after months of trouble, owing $75,000. On February 20 the company sells $2 million of shares. // First: **adjust**. Second: **disclose**
## The auditor's duty by time
| Period | Duty |
| Year-end to report date | **Search**: read minutes, later statements, ask management and lawyers |
| Report date to release | No search. Act on what you **learn** |
| After release | Act only if you learn of facts that **existed** at the report date and could have changed it |
* New note after the work is done: **dual-date** ("March 4, except for Note 9, March 15") or move the whole date.
## Facts found after release
1. Talk with management. Would the report have changed? Do people still rely on it?
2. Management **revises** and tells users.
3. If it refuses: tell governance, then act to stop reliance: the client, **regulators**, known users.
* **Left-out procedure**: does other work cover it? If not, and people rely on the report, do it now.
## Representation letter
* **Required**, from the chief executive and finance officer, dated **as of the report date**, covering **all periods** in the report.
* Says: they made the statements properly, gave all records, told you of fraud, lawbreaking, lawsuits, related parties and later events, and that uncorrected errors are immaterial.
* New managers sign for **all** periods, even those before they came.
* It **supports** other evidence and never replaces it.
| Problem | Result |
| Refuse to sign, or you can't trust them | **Disclaimer** or withdraw |
| Letter conflicts with other evidence | Look deeper, rethink trust |
## Last look
Final analytics, all review notes cleared, disclosures checked, the quality review finished. Then date and release.
! Date the report when you have **enough evidence**, not at year-end or on the day you print it.

T report | The standard audit report | aud-9 | unmodified¦basis for opinion¦audit report¦report date¦tenure¦addressed¦present fairly¦unqualified¦section of the report | 4 | What a clean report says, in order, for private and public companies.
## Private company report (GAAS), in order
1. Title with the word **"Independent"**. Addressee.
2. **Opinion**: names the company, the statements, the dates and the framework.
3. **Basis for Opinion**: GAAS, independence, enough evidence.
4. Going concern section, if needed. Key audit matters, if hired to add them.
5. **Responsibilities of Management**: the statements, internal control, going concern.
6. **Auditor's Responsibilities**: reasonable assurance, skepticism, risk, controls (**no opinion on them**), talks with governance.
7. Other reports required by law, other information.
8. Firm's signature, **city and state**, date.
## Public company report (PCAOB)
| | Private | Public |
| Name for a clean opinion | Unmodified | **Unqualified** |
| Title | Independent Auditor's Report | Report of Independent **Registered Public Accounting Firm** |
| Addressed to | As the job requires, often the board | **Shareholders and the board** |
| Tenure (year the audits began) | No | **Yes** |
| Critical audit matters | No | **Yes**, for most |
| Standards | GAAS | PCAOB |
* Both name **GAAP** as the accounting framework. A lead partner of an issuer audit is named on **Form AP**.
## When can it be clean?
* Statements follow the framework in all material ways, with full disclosure.
* Enough good evidence.
* The auditor is independent.
$ Fieldwork ends March 6, the final evidence and partner review finish March 12, release is March 18. // Date the report **March 12**
Q Does the sentence belong in Opinion, Basis, Management's part or the Auditor's part?
! The report gives an opinion on the **statements**. It says plainly that it gives **none** on internal control, unless hired for that.

T opinions | Picking the right opinion | aud-9 | qualified¦adverse¦disclaim¦pervasive¦except for¦scope limitation¦departure¦opinion | 4 | Two questions lead to the answer: what is wrong, and how far does it spread?
## The grid
| | Material, not pervasive | Material **and** pervasive |
| **Wrong** under GAAP (you know it) | Qualified | **Adverse** |
| **Can't tell** (no evidence) | Qualified | **Disclaimer** |
* **Not material**: clean.
* **Pervasive**: not limited to certain accounts, or a large part of the statements, or a disclosure that users can't do without.
## The words
| Opinion | Key words |
| Qualified | "**except for** the effects (or possible effects) of the matter" |
| Adverse | "do **not** present fairly" |
| Disclaimer | "we do **not** express an opinion" |
* The section names change to match: "Basis for Adverse Opinion".
* GAAP problem: state the **amounts** if you can. Scope problem: say **why** the evidence is missing.
## Practice
| Facts | Report |
| Inventory overstated, limited to that account | Qualified |
| A large subsidiary was not included | Adverse |
| Fire destroyed most records | Disclaimer |
| One foreign investment can't be checked | Qualified |
| No cash flow statement | Qualified |
| Management won't sign the letter | Disclaimer or withdraw |
| The auditor isn't independent | Disclaimer. Don't list what was done |
| Missed the count, but other tests worked | **Clean** |
$ Materiality $50,000. Leases of $2.1 million were left off, and total assets are $3 million. // Wrong under GAAP, and it changes assets, debt and ratios: **adverse**
## Mixing opinions
* **Allowed**: clean on the balance sheet, disclaimer on income (new client, no opening inventory).
* **Not allowed**: an adverse opinion with praise for single accounts (**piecemeal**).
! "Except for" belongs only to a **qualified** opinion. "Subject to" is never used.

T extras | Added paragraphs and key matters | aud-9 | emphasis¦other-matter¦critical audit matter¦key audit matter¦explanatory¦paragraph¦\bCAMs?\b | 4 | Ways to say more without changing the opinion.
## Inside or outside the statements?
| | Emphasis-of-matter | Other-matter |
| About something | **In** the statements or notes | **Not in** them |
| Must use for | Justified change in principle, special purpose framework, restated statements | Restricted use, last year audited by someone else, some reports on extra information |
| May use for | Major lawsuit, big related party deals, a disaster | Anything useful about the audit |
* The paragraph points to the **note**, and an emphasis paragraph says that the opinion is **not modified**.
* It never makes up for a **missing** disclosure.
* **Public companies**: both are called **explanatory** paragraphs.
## Critical audit matters (public)
Told, or due to be told, to the audit committee, **and**:
1. About accounts or disclosures that are **material**, and
2. Involving **especially challenging, subjective or complex** judgment.
* For each: what it is, why it was critical, how you handled it, and where to find it.
* None? Say so.
* Not required for brokers and dealers, most investment companies, employee stock plans, and **emerging growth companies**.
## Key audit matters (private)
Only if **hired** to include them: the matters of **most significance**. Not with a disclaimer.
$ An issuer's goodwill test uses a forecast with much judgment. Goodwill is 40% of assets. The team spent many hours and used an appraiser. // Material + hard judgment + told to the committee = **CAM**
! A key or critical matter never replaces a **qualified** or **adverse** opinion, or a going concern section.

T icfr | Audits of internal control (integrated audits) | aud-9 aud-4 | internal control over financial¦integrated¦ICFR¦404¦material weakness¦adverse opinion on | 4 | Two opinions from one audit, for larger public companies.
## Who and what
* Larger issuers (accelerated filers) need an auditor's opinion on **internal control over financial reporting**. Smaller ones and emerging growth companies need only **management's** report.
* Two opinions: the **statements** (for the period) and **controls** (**as of year-end**).
* One report or two. Same date.
## Top-down approach
1. Start with the statements as a whole and **entity-level** controls.
2. Move to significant accounts and **relevant assertions**.
3. Pick the controls that matter most.
4. Test **design and operation**. More risk, more evidence.
* Use the same framework as management, usually **COSO**. Use the same materiality as in the statement audit.
## The opinion on controls
| Facts | Opinion |
| No material weakness | Unqualified |
| **One** or more material weaknesses at year-end | **Adverse** |
| Scope limited | Disclaim or withdraw |
* There is **no qualified** opinion for a weakness.
* A weakness **fixed and tested** before year-end doesn't count. Fixed in January does.
| | Statements | Controls |
| Weakness found, all errors corrected | Can be **clean** | **Adverse** |
$ In October the auditor finds that one person can post and approve entries. The client splits the job on November 5 and it works for 8 weeks. // If tests show that it worked: no weakness **as of December 31**
* Private clients can ask for this too, under AICPA standards (AU-C 940).
! A clean opinion on the statements does **not** mean that controls were effective.

T compare | Two years, other information and special frameworks | aud-9 aud-10 | comparativ¦consisten¦other information¦supplementary¦predecessor¦special purpose¦cash basis¦tax basis¦annual report¦change in principle¦reissu | 4 | Prior years, papers around the statements, and bases other than GAAP.
## Two years side by side
* A **continuing** auditor reports on both years, and may **change** last year's opinion if facts changed. Say why.
| Last year was audited by someone else | Then |
| They **reissue** their report | They read the new statements, compare, and get letters from **management and the new auditor** |
| They don't | You add an **other-matter** paragraph: another auditor, date, type of opinion, reasons if modified |
* Don't name them, unless they joined your firm.
## Consistency
| Change | Paragraph? |
| New accounting **principle**, justified | **Yes** |
| **Error** corrected in past statements | **Yes** |
| **Estimate** (such as a useful life) | No |
| Not justified, or not disclosed | Qualified or adverse |
## Papers around the statements
| Item | Work | In the report |
| **Other information** (annual report text) | **Read**, compare | A section, **no opinion** |
| **Supplementary** (extra schedules), if hired | Audit it with the statements | Fairly stated "**in relation to**" the whole |
| **Required supplementary** | Ask, compare, get a letter | A section, **no opinion** |
* If other information is materially wrong and the client won't fix it: tell governance, say so in the report, withhold it, or withdraw.
## Special purpose frameworks
**Cash, tax, regulatory, contractual**.
* Full audit, same opinions. Titles must fit, such as "Statement of Assets and Liabilities, Tax Basis".
* **Emphasis** paragraph: not GAAP, see the note.
| Basis | Limit who may use the report? |
| Cash or tax | No |
| Contract | **Yes** |
| Regulatory | **Yes**, unless meant for the public |
$ A dentist's tax-basis statements call themselves "Balance Sheet" and "Net Income" with no other words. // Titles that sound like GAAP mislead: ask for a change, or **modify**
! A change in **estimate** needs no paragraph on consistency.

T ssars | Preparation, compilation, review and interim work | aud-10 | compil¦preparation¦review¦SSARS¦interim¦accountant¦limited assurance¦legend | 4 | Lower-level services on statements for private companies, step by step.
## Side by side
| | Preparation | Compilation | Review |
| Signed letter | Yes | Yes | Yes |
| Know the framework | Yes | Yes | Yes |
| Know the industry | No | No | Yes |
| Inquiry and analytics | No | No | **Yes** |
| Set materiality | No | No | **Yes** |
| Representation letter | No | No | **Yes** |
| Independent | Not needed | Not needed: **disclose** | **Required** |
| Report | **No** | Yes | Yes |
| Assurance | None | None | **Limited** |
* None of them tests controls, confirms balances or assesses fraud risk.
## Preparation
Each page says "**No assurance is provided**". If the client won't allow that, issue a disclaimer or change the job.
* Missing notes or a known departure: tell readers on the statements.
## Compilation
Read the statements for obvious mistakes. The report says that you did **not** audit or review, and give **no** opinion, conclusion or assurance.
* Nearly **all notes** may be left out, if the report says so and no one is meant to be misled.
## Review
Ask, compare, and follow up odd items. Statements must agree with the records.
F Conclusion: "We are **not aware of any material modifications** that should be made"
| Problem | Do |
| GAAP departure, material | **Qualified** conclusion |
| Material and pervasive | **Adverse** conclusion |
| Can't finish the work | Usually **withdraw**. No conclusion |
| Going concern doubt | Check notes, separate section |
## Interim statements
* Public: quarterly reviews are **required**, under PCAOB AS 4105. Private: if you also audit the yearly statements, AU-C 930.
* Inquiry and analytics, plus enough knowledge of internal control to ask the right questions. Mark the pages **unaudited**.
$ A CPA's brother owns the client. It asks for a review. // Not independent: **no review**. A compilation that discloses it is fine
! A lack of independence stops a **review**. It does not stop a **compilation**.

T attest | Attestation: examinations, reviews and agreed-upon procedures | aud-10 | attest¦examination¦agreed-upon¦forecast¦projection¦pro forma¦criteria¦SSAE¦prospective¦findings | 4 | Reports on things other than past financial statements.
## What you need first
* **Independence**, a responsible party, **suitable criteria** that users can see, and a subject that can be measured.
* Suitable criteria: **relevant, objective, measurable, complete**.
## Three levels
| | Examination | Review | Agreed-upon procedures |
| Work | Broad tests | Inquiry, analytics | Only the steps agreed |
| Result | **Opinion** | **Conclusion** | **Findings** |
| Assurance | Reasonable | Limited | None |
* **No review** for forecasts and projections, internal control, or compliance with laws.
## Two forms of examination
* **Assertion-based**: they measure, you check.
* **Direct**: **you** measure and give an opinion. No written claim from them is needed.
## Agreed-upon procedures
* The hiring party agrees that the steps **fit the purpose**. Others may agree too.
* Steps must be exact. Good: "Compare the 30 invoices with purchase orders." Bad: "**Review**" or "**evaluate** the invoices".
* List every step and result, including all exceptions. No opinion, no "nothing came to our attention".
* General use is allowed, or you may limit it.
## Looking ahead
| **Forecast** | **Projection** |
| What they **expect** | What **would** happen if... |
| Anyone may use it | **Limited** to those who can ask questions |
* Work allowed: preparation or compilation (SSARS), examination, agreed-upon procedures. Say that results **may differ**, and that you won't update.
* **Pro forma**: past results as if a deal had **already** happened. Examination or review.
$ A company asks for a report on "what if we open 6 more stores", to put on its public website. // A **projection** is for limited use: **no**. A forecast would be fine
! "Independent" is in the title and is required at **all three** levels, even for agreed-upon procedures.

T yellow | Government audits, single audits and compliance | aud-10 aud-1 aud-9 | single audit¦federal award¦major program¦questioned cost¦Government Audit¦Yellow¦compliance¦Uniform Guidance¦governmental¦grant | 4 | Three layers of standards, which programs to test, and what to report.
## Three layers
| Layer | On controls | On compliance |
| GAAS | Tell governance of serious weaknesses | |
| **+ Yellow Book** | Written report, **no opinion** | Written report, **no opinion** |
| **+ Single audit** | Report on controls over **major programs**, **no opinion** | **Opinion** for each major program |
## When is a single audit needed?
The entity **spends $1,000,000 or more** of federal awards in the year (years starting on or after October 1, 2024). The old line was $750,000.
* It counts what is **spent**, not received. Add direct awards and money **passed through** others.
## Picking major programs
1. **Large (Type A)** line: **$1,000,000** when total spending is up to $34 million, then 3% of spending up to $100 million.
2. A Type A is **low-risk** if it was audited as major in one of the last two years, with no serious finding in the latest.
3. Look for **high-risk** smaller (Type B) programs, only those above 25% of the Type A line.
4. Test all Type A that aren't low-risk, plus those Type B.
5. Reach **40%** of spending, or **20%** for a **low-risk** auditee.
$ Spending: A $2,600,000, B $1,300,000, C $700,000, D $400,000: total 5,000,000. Not a low-risk auditee, so 40% = **$2,000,000**. // A and B are Type A. If only B is low-risk, test A: 2,600,000 is **52%**. Enough, unless C or D is high-risk
## What to test and report
Allowed cost, eligibility, cash timing, matching, period, buying rules, reporting, and watching those who get passed-through money.
* **Questioned costs** above **$25,000** for a type of requirement in a major program go in the findings.
* Each finding: **criteria, condition, cause, effect**, and advice.
* **Schedule of findings and questioned costs**: summary, statement findings, award findings.
* Due the earlier of **30 days** after the report is received or **9 months** after year-end.
## Compliance reports in a normal audit
$ A bank wants word on the client's loan covenants, with the audit. // If you found no breach: "**nothing came to our attention**" (**negative** assurance), limited use, only on terms you covered in the audit
* Hired to give an **opinion** on compliance alone: an SSAE **examination**.
! Single audits look at **spending**. A city that received $3 million but spent $600,000 doesn't need one this year.
`);
/* Free online textbook with matching pages: opened in a new tab, never copied */
COURSE.reading.AUD={name:'Maxwell CPA Review AUD textbook',url:'https://textbook.maxwellstudy.com/aud?page=',p:{code:148,indep:149,conduct:152,secrules:153,gaodol:131,kinds:135,accept:18,workpapers:9,talkgov:104,quality:14,planwork:15,economy:156,client:16,coso:171,itcontrols:172,cycles:177,socrep:95,material:37,riskmodel:26,fraud:35,riskresp:34,others:20,lawsrel:145,assertions:39,evidence:10,analytic:32,testctl:33,attrib:90,dollars:85,audcash:46,audar:52,audinv:68,longterm:71,audpay:76,estimates:42,lawsuits:100,goingc:117,summing:104,finish:100,report:112,opinions:112,extras:116,icfr:124,compare:118,ssars:136,attest:141,yellow:133}};
