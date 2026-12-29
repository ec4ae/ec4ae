COURSE.add('BAR', String.raw`
@ 1|40-50|Business analysis
@ 2|35-45|Technical accounting and reporting
@ 3|10-20|State and local governments

#M bar-1|1|Financial statement analysis|50
## Core ratios
| Ratio | Formula | Tells you |
| Current | Current assets / current liabilities | Short-term liquidity |
| Quick | (Cash + marketable securities + net receivables) / current liabilities | Liquidity without inventory |
| Receivable turnover | Net credit sales / average net receivables | Collection speed |
| Inventory turnover | COGS / average inventory | Stock movement |
| Debt to equity | Total liabilities / total equity | Leverage |
| Times interest earned | EBIT / interest expense | Ability to pay interest |
| Return on assets | Net income / average total assets | Use of assets |
| Return on equity | Net income / average equity | Return to owners |
* **Days** = **ending** balance / (sales or cost of goods sold / 365). **Cash conversion cycle** = days inventory + days receivables - days payables.
* **DuPont ROE** = profit margin x asset turnover x equity multiplier (assets / equity).
$ Net income $60,000, sales $1,000,000, average assets $500,000, average equity $200,000. // 6% x 2.0 x 2.5 = **30%**
## Reading movements
When the current ratio is **above 1**, paying a current liability with cash raises it. When it is **below 1**, the same payment lowers it.
* Faster turnover with falling margin can mean discounting. Rising days in receivables with rising sales can mean weak collection or early revenue recognition.
* **Common-size**: each line as a percentage of sales (income statement) or total assets (balance sheet).
* Non-GAAP measures such as EBITDA must be reconciled to the nearest GAAP measure in SEC filings.
## Data for decisions
Descriptive analytics (what happened), diagnostic (why), predictive (what will), prescriptive (what to do). **R-squared** is the share of variation explained by a regression; **correlation** runs from -1 to +1 and does not prove cause.
! On the AICPA formula sheet, **turnover** uses the **average** balance and **days** uses the **ending** balance. Inventory uses COGS, not sales.
? A company has a current ratio of 2.0 and pays $50,000 of accounts payable in cash. What happens?
+ The current ratio rises and working capital does not change
- The current ratio falls and working capital falls
- Both stay the same
- The current ratio rises and working capital rises
= Subtracting equal amounts from both parts of a ratio above 1 raises it. Working capital is a difference, so it does not change.
? Net income is $90,000, sales $1,500,000, average total assets $750,000 and average equity $300,000. What is ROE by the DuPont method?
+ 30%
- 12%
- 6%
- 20%
= 6% margin x 2.0 turnover x 2.5 multiplier = 30%. 12% is ROA.
? Days in inventory are 60, days in receivables 45 and days payable 35. What is the cash conversion cycle?
+ 70 days
- 140 days
- 50 days
- 20 days
= 60 + 45 - 35 = 70. Supplier credit shortens the cycle.
? Income before tax is $240,000 and interest expense is $60,000. What is times interest earned?
+ 5.0
- 4.0
- 3.0
- 6.0
= EBIT = 300,000. 300,000/60,000 = 5. $240,000 is already after interest.
? A regression of overhead on machine hours has an R-squared of 0.81. What does this mean?
+ Machine hours explain 81% of the variation in overhead
- Overhead rises $0.81 for each machine hour
- There is an 81% chance the relationship is causal
- The correlation is 0.81
= R-squared measures explained variation. The correlation would be 0.9 in size. The slope is a separate number.
% DuPont ROE :: Profit margin x asset turnover x equity multiplier
% Cash conversion cycle :: Days inventory + days receivables - days payables
% Inventory turnover :: COGS / average inventory
% Quick ratio leaves out :: Inventory and prepaids
% Times interest earned :: EBIT / interest expense
% R-squared :: Share of the variation in the dependent variable explained by the regression

#M bar-2|1|Cost, CVP and variance analysis|60
## Cost behavior
**Contribution margin (CM)** = sales - all variable costs. Break-even units = fixed costs / CM per unit. For a target profit, add it to fixed costs (gross up after-tax profit by dividing by 1 - tax rate).
* **Margin of safety** = sales - break-even sales. **Operating leverage** = CM / operating income.
$ Price $50, variable $30, fixed $200,000, target pretax profit $100,000. // CM $20; break-even 10,000 units; target **15,000 units**
## Absorption against variable costing
Absorption treats fixed manufacturing overhead as a product cost (GAAP). Variable costing expenses it.
* Production over sales: absorption income is **higher**, by fixed overhead per unit x increase in units.
## Product costing
Overhead applied = predetermined rate x **actual** activity. Process costing: weighted average uses completed units + equivalent units in ending WIP; FIFO also subtracts the equivalent units in beginning WIP. **Activity-based costing** uses many cost drivers. Joint costs up to split-off are sunk for the decision to process further.
## Variances
~ Price variance uses **actual** quantity; quantity variance uses **standard** price.
| Variance | Formula |
| Material price | (Actual price - standard price) x actual quantity |
| Material usage | (Actual quantity - standard quantity allowed) x standard price |
| Labor rate | (Actual rate - standard rate) x actual hours |
| Labor efficiency | (Actual hours - standard hours allowed) x standard rate |
| Fixed overhead volume | Budgeted fixed - (standard rate x standard hours) |
* A **flexible budget** is restated to actual volume, so it separates volume effects from efficiency.
* Sales volume variance = (actual units - budgeted units) x standard CM.
## Special decisions
Consider only **relevant** costs: future and different between options. Special order: accept with idle capacity if price is over incremental cost. Make or buy: compare the price with avoidable costs plus opportunity cost.
! Standard quantity **allowed** is for actual output, not budgeted output.
? Sales price is $80, variable cost $48 and fixed costs are $256,000. How many units are needed for after-tax income of $72,000 at a 25% tax rate?
+ 11,000
- 10,250
- 8,000
- 9,000
= Pretax target = 72,000/0.75 = 96,000. (256,000 + 96,000)/32 = 11,000. 10,250 does not gross up for tax.
? A company used 5,200 pounds of material at an actual price of $4.10. The standard is 5 pounds a unit at $4.00, and 1,000 units were made. What is the usage variance?
+ $800 unfavorable
- $820 unfavorable
- $520 unfavorable
- $1,320 unfavorable
= (5,200 - 5,000) x 4.00 = 800 U. $820 uses the actual price. $520 is the price variance.
? Production was 10,000 units and sales 8,000. Fixed manufacturing overhead was $50,000. How does absorption income compare with variable costing income? There was no opening inventory.
+ $10,000 higher
- $10,000 lower
- $50,000 higher
- The same
= Fixed overhead per unit is 5. 2,000 units in ending inventory carry 10,000 of fixed overhead forward.
? A company with idle capacity is offered $14 a unit for a special order. Variable manufacturing cost is $11, fixed overhead applied is $4 a unit, and normal price is $20. What should it do?
+ Accept, as each unit adds $3
- Reject, as each unit loses $1
- Reject, as the price is below normal
- Accept only at $15 or more
= Fixed overhead does not change with the order, so it is irrelevant. 14 - 11 = 3 more profit a unit.
? In process costing with weighted average, 9,000 units were completed and 2,000 were in ending WIP, 40% complete for conversion. Opening WIP was 1,000 units, 50% complete. What are the equivalent units for conversion?
+ 9,800
- 9,300
- 11,000
- 10,300
= Weighted average ignores opening WIP: 9,000 + 800 = 9,800. FIFO would subtract 500 to get 9,300.
% Break-even units :: Fixed costs / contribution margin per unit
% Target after-tax profit: convert how? :: Divide by (1 - tax rate) and add to fixed costs
% Material usage variance :: (Actual quantity - standard quantity allowed) x standard price
% Production over sales: which method shows higher income? :: Absorption costing
% Degree of operating leverage :: Contribution margin / operating income
% Special order rule with idle capacity :: Accept if price exceeds incremental cost

#M bar-3|1|Capital budgeting, financing and risk|60
## Project evaluation
| Method | Decision rule | Weakness |
| Net present value | Accept if above 0 | Needs a discount rate |
| Internal rate of return | Accept if above the hurdle rate | Misleads for mutually exclusive projects |
| Payback | Shorter is better | Ignores time value and later cash flows |
| Profitability index | PV of inflows / investment above 1 | Useful for rationing capital |
* Use **after-tax cash flows**. Depreciation matters only for its **tax shield** = depreciation x tax rate. Leave out sunk costs and financing costs; put in opportunity costs and working capital.
$ Cash savings before tax $50,000; depreciation $20,000; tax 25%. // 50,000 x 0.75 + 20,000 x 0.25 = **$42,500** a year
~ If NPV and IRR disagree on mutually exclusive projects, follow **NPV**.
## Cost of capital
WACC = weight of debt x rate x (1 - tax) + weight of preferred x its cost + weight of equity x its cost. Use **market** values.
* Preferred: dividend / net price. **CAPM**: risk-free + beta x (market return - risk-free). Dividend growth: next dividend / price + growth.
$ 40% debt at 6% pretax, 60% equity, beta 1.2, risk-free 4%, market 9%, tax 25%. // Equity = 4 + 1.2 x 5 = 10% // WACC = 0.4 x 4.5% + 0.6 x 10% = **7.8%**
## Working capital
* Cost of skipping a discount of 2/10, net 30: (2/98) x (365/20) = about **37%** a year.
* Economic order quantity = square root of (2 x annual demand x order cost / carrying cost per unit). Reorder point = lead time demand + safety stock.
## Enterprise risk management
COSO ERM (2017) has five components: Governance and Culture; Strategy and Objective-Setting; Performance; Review and Revision; Information, Communication and Reporting.
* **Risk appetite** is how much risk an entity will accept in pursuit of value. **Inherent** risk is before responses, **residual** risk after.
* Responses: accept, avoid, pursue, reduce, share.
## Economics
A price below equilibrium creates a shortage. Elastic demand (over 1): raising the price lowers revenue. Higher real interest rates lower investment and strengthen the currency.
! Interest is left out of project cash flows because WACC already includes it.
? A project costs $200,000 and yields after-tax cash flows of $60,000 a year for 5 years. The annuity factor at 10% is 3.791. What is the NPV?
+ $27,460
- $100,000
- $227,460
- ($27,460)
= 60,000 x 3.791 = 227,460 - 200,000 = 27,460.
? Equipment gives annual pretax cash savings of $80,000 and depreciation of $30,000. The tax rate is 30%. What is the annual after-tax cash flow?
+ $65,000
- $56,000
- $35,000
- $86,000
= 80,000 x 0.70 + 30,000 x 0.30 = 65,000. $35,000 is after-tax income, which leaves out adding back depreciation.
? The risk-free rate is 3%, the expected market return is 8% and a share has a beta of 1.4. What is the cost of equity under CAPM?
+ 10.0%
- 11.2%
- 14.2%
- 7.0%
= 3 + 1.4 x (8 - 3) = 10.0%. 11.2% multiplies the whole market return by beta.
? NPV and IRR rank two mutually exclusive projects differently. Which should guide the choice?
+ NPV, as it measures the dollars added to value
- IRR, as it is a percentage
- Payback, as a tie-breaker
- The accounting rate of return
= NPV assumes reinvestment at the cost of capital and measures added wealth. IRR may favor a small project with a high rate.
? Buying insurance against a warehouse fire is which risk response?
+ Sharing
- Avoidance
- Acceptance
- Pursuit
= Insurance transfers part of the loss to another party. Avoidance would be leaving the activity.
% Depreciation tax shield :: Depreciation x tax rate
% CAPM :: Risk-free rate + beta x (market return - risk-free rate)
% WACC uses which weights? :: Market values
% COSO ERM components :: Governance and culture; strategy and objective-setting; performance; review and revision; information, communication and reporting
% Conflict between NPV and IRR :: Follow NPV
% Residual risk :: Risk left after management's responses

#M bar-4|2|Business combinations and consolidation|60
## Acquisition method (ASC 805)
1. Identify the acquirer. 2. Set the acquisition date. 3. Recognize identifiable assets, liabilities and any noncontrolling interest (NCI) at **fair value**. 4. Recognize goodwill or a bargain purchase gain.
**Goodwill** = consideration + FV of NCI + FV of any earlier interest - FV of identifiable net assets.
* If negative after reassessment: **gain** in income.
* **Acquisition costs** (legal, due diligence): expensed. Stock issue costs reduce APIC. Debt issue costs reduce the debt.
* **Contingent consideration**: at fair value on day one. Changes later go through income if a liability; none if equity.
* In-process R&D is capitalized as indefinite-lived until finished or dropped.
* Contract assets and liabilities acquired are measured under ASC 606 (ASU 2021-08).
* **Measurement period**: up to one year, for facts that existed at the acquisition date.
$ Pay $900,000 for 80%. NCI fair value $200,000. Net assets book value $700,000; land is worth $150,000 more. // Goodwill = 900 + 200 - 850 = **$250,000**
## After acquisition
Consolidated net income = parent's own income + subsidiary's income - amortization of fair value differences - unrealized intercompany profit. Split between the parent and NCI.
* Subsidiary's results are included only **from the acquisition date**.
* **Upstream** sales (subsidiary to parent): unrealized profit is shared with NCI. **Downstream**: all to the parent.
* Intercompany sale of a depreciable asset: eliminate the gain, then reduce depreciation each year.
$ Parent sells a machine to its subsidiary: gain $30,000, 5 years left. // Year 1: remove $30,000 gain and $6,000 of depreciation, net **$24,000** lower income
* **Intercompany bonds**: bought from outsiders by an affiliate are treated as retired. Recognize a gain or loss in consolidation.
## Changes in ownership
While control is kept, changes are **equity transactions**: no gain or loss. On losing control, remeasure what is left at fair value and recognize a gain or loss.
! Under US GAAP, NCI is at **full fair value**. The proportionate share option exists only in IFRS.
? P pays $1,200,000 for 75% of S. NCI fair value is $380,000. Identifiable net assets have a fair value of $1,400,000. P paid $50,000 of legal fees. What goodwill is recognized?
+ $180,000
- $230,000
- $150,000
- $0
= 1,200,000 + 380,000 - 1,400,000 = 180,000. The legal fees are expensed. $150,000 ignores the NCI's fair value and uses only P's share.
? Net identifiable assets have a fair value of $500,000 and are bought for $440,000 in full. After reassessment, what is recognized?
+ $60,000 gain in earnings
- $60,000 in OCI
- $60,000 reduction of noncurrent assets
- $60,000 negative goodwill liability
= A bargain purchase gives an immediate gain to the acquirer. Reducing noncurrent assets is an old, superseded method.
? A contingent payment classified as a liability had a fair value of $100,000 at acquisition. Six months later, because the target beat its earnings goal after the acquisition, it is worth $130,000. How is the change recorded?
+ $30,000 loss in earnings
- $30,000 added to goodwill
- $30,000 in OCI
- Ignored until paid
= The change comes from events after the acquisition, so it is not a measurement period adjustment. Liability-classified consideration is remeasured through income.
? A parent sells inventory costing $70,000 to its 90% subsidiary for $100,000. The subsidiary has 40% of it left at year-end. What is the NCI's share of the unrealized profit elimination?
+ $0
- $1,200
- $12,000
- $3,000
= It is a downstream sale, so the parent, as seller, bears the full 12,000 elimination.
? A parent raises its ownership in a subsidiary from 70% to 85%. How is the difference between price paid and NCI carrying amount recorded?
+ In additional paid-in capital
- As goodwill
- As a gain or loss
- In OCI
= Control is kept, so it is an equity transaction with owners. No new goodwill or gain arises.
% Goodwill formula :: Consideration + FV of NCI + FV of prior interest - FV of identifiable net assets
% Acquisition-related costs :: Expense as incurred
% Bargain purchase :: Gain in earnings after reassessment
% Measurement period :: Up to one year; only facts existing at the acquisition date
% Upstream unrealized profit :: Shared between parent and NCI
% Change in ownership while keeping control :: Equity transaction, no gain or loss

#M bar-5|2|Derivatives, foreign currency and stock compensation|60
## Derivatives and hedges
A derivative has an underlying and notional amount, little or no initial investment, and net settlement. Always carried at **fair value**.
| Use | Gains and losses on the derivative |
| No hedge | Net income |
| **Fair value hedge** (recognized item or firm commitment) | Net income, with the offset on the hedged item |
| **Cash flow hedge** (forecast transaction, variable rate) | **OCI**, then income when the hedged item affects income |
| Net investment hedge | OCI, as translation adjustment |
* Hedges need formal documentation at the start and must be highly effective.
~ Fixed to variable swap protects **fair value**. Variable to fixed protects **cash flows**.
## Foreign currency
**Transactions**: record at the spot rate. Remeasure monetary items at each balance sheet date. Gain or loss in **net income**.
$ Bought goods for 100,000 euros at $1.10; year-end $1.14; paid at $1.12. // Year-end loss **$4,000**; payment gain **$2,000**
**Financial statements** of a foreign unit:
| | Translation (local currency is functional) | Remeasurement (dollar is functional) |
| Assets and liabilities | Current rate | Monetary: current. Nonmonetary: historical |
| Income statement | Average rate | Average; historical for COGS and depreciation |
| Difference | **OCI** | **Net income** |
* Highly inflationary economy (about 100% over 3 years): remeasure.
## Share-based payment (ASC 718)
* **Equity awards**: measure at **grant-date fair value**; expense over the service period. Do not remeasure.
* **Liability awards** (cash-settled SARs): remeasure at each reporting date.
* Market conditions are built into fair value, so the expense is not reversed if missed. Performance conditions: expense only if probable.
* Forfeitures: estimate, or account for as they occur.
$ 10,000 options with grant-date fair value $6 vest over 3 years. // Expense **$20,000** a year. A later share price does not change it.
! Intrinsic value (market less exercise price) is not the measure for public company options. Fair value is.
? A company enters an interest rate swap to change variable-rate debt into fixed. It qualifies for hedge accounting. Where is the change in the swap's fair value first reported?
+ Other comprehensive income
- Net income
- Additional paid-in capital
- Only in the notes
= It locks variable cash flows, so it is a cash flow hedge. Amounts move from OCI to income as interest affects earnings.
? A US company sold goods for 200,000 pounds when the rate was $1.25. At year-end it is $1.22, and on collection $1.27. What is recognized in the second year?
+ $10,000 gain
- $4,000 gain
- $6,000 loss
- $10,000 in OCI
= Year 1 loss = 200,000 x 0.03 = 6,000. Year 2 gain = 200,000 x (1.27 - 1.22) = 10,000, in net income.
? A foreign subsidiary keeps its books in its functional currency, the peso. How is translation done?
+ Assets and liabilities at the current rate, with the adjustment in OCI
- All items at historical rates, with the adjustment in net income
- Monetary items at current rates, with the adjustment in net income
- Equity at the current rate, with no adjustment
= When the local currency is functional, use the current rate method. Remeasurement applies when books are not in the functional currency.
? On January 1, 9,000 options with a grant-date fair value of $8 were granted. They vest after 4 years. At the end of Year 1 their fair value is $11. What is Year 1 expense?
+ $18,000
- $24,750
- $72,000
- $0
= 9,000 x 8/4 = 18,000. Equity awards are not remeasured.
? Cash-settled stock appreciation rights are accounted for as:
+ A liability remeasured to fair value each reporting date
- Equity measured at the grant date only
- An expense only when paid
- A reduction of common stock
= The entity must pay cash, so the award is a liability and compensation cost is adjusted until settlement.
% Cash flow hedge gains and losses :: OCI, then reclassified when the hedged item affects income
% Fair value hedge gains and losses :: Net income, with the offset on the hedged item
% Translation adjustment :: OCI
% Remeasurement gain or loss :: Net income
% Equity-classified stock options measured at :: Grant-date fair value over the service period
% Cash-settled SARs :: Liability, remeasured each period

#M bar-6|2|Lessor leases, R&D, software and advanced revenue|50
## Lessor accounting
A lease is **sales-type** if it meets any one of the five finance tests. If not, it is a **direct financing** lease when the PV of payments plus any **third-party** residual guarantee is substantially all of fair value and collection is probable. Otherwise **operating**.
| Type | Day one | Later |
| Sales-type | Remove the asset; selling profit recognized now | Interest income |
| Direct financing | Remove the asset; profit **deferred** | Interest income |
| Operating | Keep the asset | Straight-line rent and depreciation |
$ Asset cost $80,000, PV of payments $100,000 = fair value; sales-type; no residual. // Selling profit **$20,000** now, then interest on $100,000
* Lessors expense initial direct costs for sales-type leases with selling profit; defer them for operating leases.
## Sale and leaseback
A sale only if control passes under ASC 606 and the leaseback is not a finance lease. If it fails, it is a **financing**: keep the asset, record a liability.
## Research and development
Expense as incurred, including equipment with **no alternative future use**. Contract R&D done for others is not R&D expense.
~ Not R&D: routine changes, quality control in production, market research, legal work on patents.
## Software
| Purpose | Expense | Capitalize |
| To be sold | Until **technological feasibility** | From feasibility to general release |
| Internal use | Preliminary and post-implementation work, training | Application development |
* Software to be sold: amortize by the **greater** of the revenue ratio or straight-line. Report at the lower of unamortized cost or NRV.
* **ASU 2025-06** removes the project stages for internal-use software; it is effective for years beginning after December 15, 2027, with early adoption allowed.
## Expense disaggregation
ASU 2024-03 requires public companies to disclose, in the notes, amounts of inventory purchases, employee compensation, depreciation and amortization within each expense line. Annual periods beginning after December 15, 2026.
! Direct financing and sales-type leases both take the asset off the lessor's books. The difference is when **selling profit** is recognized.
? A manufacturer leases equipment that cost $300,000 and has a fair value of $360,000. The PV of payments is $360,000 and title passes at the end. What does the lessor recognize at commencement?
+ $60,000 selling profit
- $0, deferring the profit
- $360,000 of rental income
- $60,000 in OCI
= Transfer of ownership makes it a sales-type lease. Selling profit is recognized at once.
? During the year a company spent $200,000 on lab salaries, $150,000 on equipment for one project with no other use, and $40,000 on market research. What is R&D expense?
+ $350,000
- $390,000
- $200,000
- $240,000
= Equipment without an alternative use is expensed in full as R&D. Market research is a selling expense.
? A company sells its own software. Costs: $500,000 before technological feasibility, $300,000 after feasibility and before release, $50,000 for support after release. How much is capitalized?
+ $300,000
- $350,000
- $800,000
- $850,000
= Only costs between feasibility and general release are capitalized.
? Capitalized software cost is $400,000 with a 4-year life. First-year revenue is $300,000 of an estimated total of $1,000,000. What is first-year amortization?
+ $120,000
- $100,000
- $300,000
- $400,000
= Revenue ratio 30% = 120,000. Straight-line 25% = 100,000. Use the greater.
? A sale-leaseback has a leaseback that is a finance lease for the seller. How is it reported by the seller?
+ As a financing, with the asset kept and a liability recorded
- As a sale with the full gain recognized
- As a sale with the gain deferred
- As an operating lease only
= A leaseback classified as a finance lease means control did not pass, so there is no sale.
% Sales-type lease selling profit :: Recognized at commencement
% Direct financing lease selling profit :: Deferred and recognized over the lease
% R&D equipment without alternative future use :: Expense at once
% Software to be sold: capitalize from :: Technological feasibility to general release
% Amortization of software to be sold :: Greater of revenue ratio or straight-line
% Failed sale-leaseback :: Financing: keep the asset, record a liability

#M bar-7|3|Governmental funds and entries|60
## Funds
| Category | Funds | Basis |
| Governmental | General, special revenue, debt service, capital projects, permanent | Modified accrual |
| Proprietary | Enterprise, internal service | Accrual |
| Fiduciary | Pension trust, investment trust, private-purpose trust, custodial | Accrual |
## Modified accrual
Revenue when **measurable and available**. Property tax is available if collected within the year or **60 days** after. Expenditures when the liability is incurred, except principal and interest on long-term debt: when **due**.
## Budget and encumbrances
Open the budget: debit estimated revenues, credit appropriations, balance to budgetary fund balance. Ordering goods records an **encumbrance**, which is not an expenditure. When goods arrive, reverse the encumbrance at its **estimate** and record the expenditure at the **actual**.
$ PO of $20,000; invoice comes at $19,500. // Reverse encumbrance 20,000; expenditure **19,500**
## Common entries
* Bond proceeds: **other financing source** in the fund; liability in the government-wide statements.
* Buying a truck: **expenditure** in the fund; asset in the government-wide statements.
* Transfers between funds: other financing sources or uses, not revenue.
## Nonexchange revenue
Derived tax (sales, income): when the underlying exchange occurs. Imposed (property tax): when an enforceable claim arises; revenue in the period **levied for**. Grants: when eligibility requirements are met.
## Fund balance classes
~ **"Never Reveal Company Account Usernames"**: **N**onspendable, **R**estricted, **C**ommitted, **A**ssigned, **U**nassigned.
Restricted comes from outsiders or law; **committed** from the highest level of authority in the government; **assigned** from intent. Only the general fund can have a positive unassigned balance.
! In the governmental funds there is **no** depreciation expense and no gain on sale of assets: just proceeds.
? A city levies $5,000,000 of property tax for the year, with 2% uncollectible. By year-end $4,500,000 is collected, and $150,000 comes in the first 60 days of the next year. What revenue is recognized in the general fund?
+ $4,650,000
- $4,900,000
- $4,500,000
- $5,000,000
= Modified accrual needs availability: collected in the year plus within 60 days. Government-wide revenue would be 4,900,000.
? A purchase order for $8,000 is filled at an invoice price of $8,300. What is recorded in the general fund when the goods arrive?
+ Reverse encumbrances of $8,000 and record expenditures of $8,300
- Reverse encumbrances of $8,300 and record expenditures of $8,300
- Record expenditures of $8,000 only
- Record encumbrances of $300
= Encumbrances are reversed at the amount first recorded. Expenditures use the actual cost.
? A city issues $10,000,000 of general obligation bonds at par to build a library. What does the capital projects fund record?
+ An other financing source of $10,000,000
- Revenue of $10,000,000
- A long-term liability of $10,000,000
- Nothing
= Funds with a current financial resources focus do not carry long-term debt. The liability is in the government-wide statements.
? A city council, the highest decision-making authority, passes an ordinance to set aside money for a park. How is the fund balance classified?
+ Committed
- Restricted
- Assigned
- Nonspendable
= Formal action by the highest authority gives committed. Outside parties or enabling law give restricted. Mere intent gives assigned.
? Which fund accounts for a city motor pool that bills other departments for vehicles?
+ Internal service fund
- Enterprise fund
- General fund
- Custodial fund
= Services to other departments on a cost-recovery basis go in an internal service fund. Enterprise funds serve the public for a fee.
% Property tax availability period :: 60 days after year-end
% Encumbrance is reversed at :: The original estimated amount
% Bond proceeds in a governmental fund :: Other financing source
% Fund balance classes :: Nonspendable, restricted, committed, assigned, unassigned
% Interest on general long-term debt in funds: recognized :: When due
% Internal service fund serves :: Other departments of the government

#M bar-8|3|Government-wide statements and reconciliation|50
## The annual comprehensive financial report
Introductory, financial and statistical sections. The financial section holds the auditor's report, **MD&A** (required supplementary information), basic statements, notes, and other RSI.
* **Statement of net position**: assets + deferred outflows - liabilities - deferred inflows = net position: **net investment in capital assets, restricted, unrestricted**.
* **Statement of activities**: expenses by function less **program revenues** (charges for services, operating grants, capital grants) = net cost. Taxes are **general** revenue.
* Governmental and business-type activities have separate columns. **Fiduciary funds are left out** of government-wide statements.
## Fund to government-wide
| Adjust fund balance to net position | Direction |
| Capital assets, net of depreciation | Add |
| Long-term debt and accrued interest | Subtract |
| Internal service fund net position | Usually add |
| Unavailable revenue (deferred inflow) | Add |
$ Change in fund balance $100,000. Capital outlay $300,000, depreciation $120,000, bonds issued $200,000, principal repaid $50,000. // 100 + 300 - 120 - 200 + 50 = **$130,000** change in net position
## Major funds
The general fund is always major. Others if they are at least **10%** of their category **and 5%** of governmental and enterprise funds combined, for the same element.
## Component units
**Discretely presented** (separate column) by default. **Blended** if the boards are substantively the same with a financial tie, or it serves the primary government almost only.
## Proprietary fund cash flows
**Four** categories: operating, noncapital financing, capital and related financing, investing. The **direct method** is required. Interest paid is financing; interest received is investing.
## Pensions and OPEB
Report the net pension liability: total liability less plan net position. For other postemployment benefits (OPEB), a plan without a qualifying trust has no assets to offset, so the liability is the **total** OPEB liability. The 2027 BAR blueprint says "an OPEB liability" to cover both.
## Recent GASB standards
* **GASB 101**: compensated absences, including leave **more likely than not** to be used or paid.
* **GASB 102**: disclosure of certain risks from concentrations or constraints.
* **GASB 103**: reporting model changes, for fiscal years beginning after June 15, 2025. It focuses MD&A, separates **unusual or infrequent items**, and defines nonoperating revenue and expense for proprietary funds.
* **GASB 104**: separate disclosure of certain capital assets, for years beginning after June 15, 2025.
! Capital outlay is an expenditure in funds but not an expense government-wide, so it is **added** back in the reconciliation.
? Total governmental fund balances rose $400,000. Capital outlay was $900,000, depreciation $350,000, and bond principal repaid $200,000. There were no other differences. What is the change in net position of governmental activities?
+ $1,150,000
- $750,000
- $950,000
- $1,450,000
= 400 + 900 - 350 + 200 = 1,150. Capital outlay and principal are uses of current resources but do not reduce net position.
? Which activity is excluded from the government-wide statements?
+ A pension trust fund
- An enterprise fund
- The general fund
- An internal service fund
= Fiduciary resources do not belong to the government, so they cannot support its programs.
? In a proprietary fund cash flow statement, interest paid on bonds issued to build a water plant is:
+ Capital and related financing
- Operating
- Noncapital financing
- Investing
= GASB follows the purpose of the debt. Under FASB, interest paid is operating, which is the usual trap.
? A grant that may be used only for buying police cars is reported in the statement of activities as:
+ Program revenue: capital grants
- General revenue
- Program revenue: charges for services
- An other financing source
= It is restricted to capital purchases for one function. Taxes and unrestricted items are general revenue.
? A city sells land with a carrying amount of $60,000 for $100,000. What does the general fund report, compared with the statement of activities?
+ $100,000 of proceeds; $40,000 gain
- $40,000 gain in both
- $100,000 of proceeds in both
- Nothing in the fund; $100,000 gain
= The fund records only the inflow of current resources. The accrual statements remove the asset and show the gain.
% Government-wide statements exclude :: Fiduciary funds
% Net position components :: Net investment in capital assets, restricted, unrestricted
% Major fund test :: 10% of its category and 5% of governmental plus enterprise combined
% Proprietary cash flow categories :: Operating, noncapital financing, capital and related financing, investing
% Capital outlay in the reconciliation :: Added back (less depreciation)
% GASB 101 recognition threshold for leave :: More likely than not to be used or paid
`);
