COURSE.add('TCP', String.raw`
@ 1|30-40|Tax compliance and planning for individuals and personal financial planning
@ 2|30-40|Entity tax compliance
@ 3|10-20|Entity tax planning
@ 4|10-20|Property transactions

#M tcp-1|1|Compensation, equity awards and retirement|50
## Equity awards
| Award | At grant | At exercise or vesting | At sale |
| **Nonqualified option** | No tax (no readily ascertainable value) | Ordinary: FMV - price paid | Capital gain over FMV basis |
| **Incentive option (ISO)** | None | No regular tax; spread is an **AMT** adjustment | Long-term gain if held **2 years from grant and 1 year from exercise** |
| **Restricted stock** | None | Ordinary at vesting on FMV | Capital gain |
| Restricted stock with **83(b)** | Ordinary now, elect within **30 days** | None | Capital gain from grant basis |
* A **disqualifying disposition** of ISO shares turns the spread at exercise into ordinary income (limited to actual gain).
! With an 83(b) election, if the shares are forfeited, there is no deduction for income already taxed.
## Retirement plans, 2026
| | 2026 | 2027 |
| 401(k) deferral | $24,500 | $25,500 |
| Catch-up, age 50 | $8,000 | $8,500 |
| IRA | $7,500 | $7,500 |
| IRA catch-up | $1,100 | $1,100 |
* **Traditional**: deduct now, taxed later. **Roth**: after-tax now, qualified withdrawals tax-free (5 years and age 59 1/2, death, disability, or first home up to $10,000).
* **Early withdrawal**: 10% extra tax, with exceptions such as death, disability, separation at 55 or over (employer plans), and large medical costs.
* **Required minimum distributions** start at age 73 (75 for those born in 1960 or later). The missed-amount excise tax is 25%, or 10% if fixed on time. Roth owners have none in life.
* From 2026, employees whose prior-year wages were over about $150,000 make catch-up contributions as Roth.
## Other timing choices
Interest-free loans over $10,000 give imputed interest. Kiddie tax applies parents' rates to a child's unearned income above the threshold.
? An employee is granted ISOs on January 5, Year 1, exercises on March 1, Year 2 and sells at a gain on April 1, Year 3. How is the gain taxed?
+ Long-term capital gain on the full gain over the exercise price
- Ordinary income on the spread, capital gain on the rest
- All ordinary income
- Short-term capital gain
= The sale is over two years from grant and over one year from exercise. Both holding periods are met.
? An employee exercises NQSOs for 1,000 shares at $10 when FMV is $26, and sells 18 months later for $31. What income arises at exercise?
+ $16,000 ordinary income
- $21,000 capital gain
- $0
- $16,000 capital gain
= (26 - 10) x 1,000 = 16,000 ordinary. The later 5,000 is long-term capital gain.
? An executive receives restricted stock worth $20,000, pays nothing and makes an 83(b) election. At vesting two years later it is worth $90,000. She sells for $100,000 a month after vesting. What is recognized?
+ $20,000 ordinary at grant and $80,000 long-term gain at sale
- $90,000 ordinary at vesting and $10,000 short-term gain
- $20,000 ordinary at grant and $80,000 short-term gain
- $100,000 long-term gain
= The election taxes the value at grant and starts the holding period. Nothing is taxed at vesting.
? Which taxpayer would benefit most from a Roth rather than a traditional contribution?
+ One in a low bracket now who expects a higher bracket in retirement
- One in the top bracket now who expects a low bracket later
- One who needs a deduction this year
- One who plans to withdraw in two years
= Pay tax when the rate is lower. Early withdrawal of earnings within five years would not qualify.
? The exercise of an ISO creates what tax effect in the year of exercise if the shares are kept?
+ An AMT adjustment for the spread
- Ordinary income subject to withholding
- Capital gain
- A deduction for the employer
= No regular tax arises, but the spread enters AMT income. The employer gets no deduction unless there is a disqualifying disposition.
% ISO holding periods for capital gain :: 2 years from grant and 1 year from exercise
% NQSO at exercise :: Ordinary income = FMV - exercise price
% 83(b) election deadline :: 30 days after transfer
% RMD starting age :: 73; 75 for those born in 1960 or later
% ISO spread at exercise :: AMT adjustment, no regular tax

#M tcp-2|1|Loss limits, investment income and AMT|55
## Four gates for losses, in order
1. **Basis** 2. **At-risk** (qualified nonrecourse real estate debt counts) 3. **Passive activity** 4. **Excess business loss**
## Passive activities (section 469)
Passive if no **material participation** (for example, over 500 hours). Rentals are passive by default. Losses offset only passive income; the rest is suspended until income arises or a **fully taxable disposition** to an unrelated party.
* **Active participation** rental exception: up to **$25,000**, reduced by 50% of MAGI over $100,000, gone at $150,000.
* **Real estate professional**: over 750 hours and over half of personal service time in real property trades, plus material participation.
* Portfolio income (interest, dividends) is **not** passive income.
$ MAGI $130,000, rental loss $30,000, active participation. // Allowance = 25,000 - 50% x 30,000 = **$10,000**; suspend $20,000
## Excess business loss
Now permanent. For 2026 the threshold is **$256,000** ($512,000 joint). The excess becomes an NOL carryforward.
## Investment income
* **Net investment income tax**: 3.8% of the lesser of NII or MAGI over $200,000 single, $250,000 joint. Active business income and retirement distributions are excluded.
* **Investment interest** is deductible up to net investment income; the rest carries forward.
* Long-term gain rates 0, 15, 20%. For 2026, 0% applies to taxable income up to $49,450 single, $98,900 joint. Special rates: 28% collectibles, 25% unrecaptured section 1250.
## Alternative minimum tax
Start with taxable income, add preferences: standard deduction, state taxes, ISO spread, private activity bond interest. 2026 exemption **$90,100** single, **$140,200** joint. Under the 2025 act it phases out at **50 cents** per dollar over $500,000 ($1,000,000 joint). Rates 26% and 28%.
! Order matters: a loss that fails basis never gets to the passive test.
? A limited partner has basis of $30,000, at-risk amount of $20,000 and a $35,000 loss share from a passive partnership. There is $12,000 of other passive income. How much of the loss is deductible now?
+ $12,000
- $20,000
- $30,000
- $35,000
= Basis allows 30,000, at-risk 20,000, and passive only 12,000. Suspended: 5,000 basis, 10,000 at-risk, 8,000 passive.
? A taxpayer who actively participates in a rental has MAGI of $120,000 and a rental loss of $22,000. What is deductible against wages?
+ $15,000
- $22,000
- $25,000
- $10,000
= 25,000 - 50% x (120,000 - 100,000) = 15,000. The other 7,000 is suspended.
? A single taxpayer has MAGI of $230,000, including net investment income of $45,000. What is the net investment income tax?
+ $1,140
- $1,710
- $8,740
- $0
= Lesser of 45,000 or 230,000 - 200,000 = 30,000. 30,000 x 3.8% = 1,140.
? A taxpayer sells an entire passive activity to an unrelated buyer in a taxable sale. What happens to its suspended losses?
+ They are fully deductible
- They are lost
- They transfer to the buyer
- They are limited to $3,000 a year
= A complete taxable disposition releases suspended passive losses against any income.
? In 2026 a single taxpayer with no other business has a $400,000 active business loss from a sole proprietorship and large investment income. How much is usable this year?
+ $256,000
- $400,000
- $3,000
- $144,000
= The excess business loss limit applies: 256,000 offsets other income. The remaining 144,000 becomes an NOL carryforward.
% Order of individual loss limits :: Basis, at-risk, passive, excess business loss
% Rental loss allowance :: $25,000, reduced by 50% of MAGI over $100,000
% NIIT rate and thresholds :: 3.8%; $200,000 single, $250,000 joint
% Excess business loss threshold, 2026 :: $256,000 ($512,000 joint)
% AMT exemption, 2026 :: $90,100 single, $140,200 joint; phases out at 50% from $500,000 / $1,000,000
% Suspended passive losses are released on :: Fully taxable disposition of the whole interest to an unrelated party

#M tcp-3|1|Gifts, estates and financial planning|45
## Gift tax
* **Annual exclusion**: **$19,000** a recipient in 2026 ($20,000 in 2027). Only for a **present** interest. **Gift splitting** doubles it; both spouses consent on Form 709.
* Not gifts at all: **tuition paid directly to the school**, **medical bills paid directly**, political gifts. Unlimited marital deduction (US citizen spouse) and charitable deduction.
* 529 plan: may treat a gift as made over 5 years.
$ In 2026 a mother gives $50,000 cash to her son and pays his $30,000 tuition straight to the university. // Taxable gift = 50,000 - 19,000 = **$31,000**
## Estate tax
* **Basic exclusion**: **$15,000,000** for 2026, set by the 2025 act with no expiry, and **$15,480,000** for 2027. Top rate 40%.
* **Portability**: a surviving spouse can use the unused exclusion if a timely Form 706 is filed.
* Gross estate: property owned, life insurance if the decedent held **incidents of ownership** (or gave it away within 3 years), half of property held jointly with a spouse, revocable trusts.
* Deductions: debts, funeral and administration costs, marital, charitable.
## Give now or hold?
| | Gift in life | Transfer at death |
| Basis to recipient | Carryover | FMV (step-up) |
| Future growth | Out of the estate | In the estate |
~ Hold appreciated assets for the step-up. Sell **loss** assets first, then give cash.
## Personal financial planning
* **Education**: 529 plan withdrawals for qualified costs are tax-free. Coordinate with the AOTC: do not use the same expense twice.
* **Insurance**: term for a limited need, permanent for lifelong need. Employer-paid disability premiums make benefits taxable; self-paid after tax make them tax-free.
* **Charity**: give long-term appreciated stock to deduct FMV and skip the gain. **Bunch** gifts in one year to clear the standard deduction and the 0.5% floor. Qualified charitable distributions from an IRA start at age 70 1/2.
* **Investment**: asset allocation, diversification, harvesting losses while watching wash sales.
! A gift of a future interest, such as a trust remainder, gets **no** annual exclusion.
? In 2026 a grandmother pays $40,000 of tuition directly to a college and gives the same grandchild $25,000 in cash. What is the taxable gift?
+ $6,000
- $46,000
- $65,000
- $25,000
= Direct tuition is not a gift. 25,000 - 19,000 = 6,000.
? In 2026 a married couple gives a friend $60,000 from one spouse's account and elects to split. What is the total of taxable gifts?
+ $22,000
- $41,000
- $60,000
- $0
= Each is treated as giving 30,000. Each taxable gift is 11,000, for a total of 22,000.
? An elderly taxpayer has stock with a basis of $10,000 and FMV of $200,000, and an estate far below the exclusion. The goal is lowest tax for the heir, who will sell. What is best?
+ Hold the stock until death
- Give it to the heir now
- Sell it now and give the cash
- Place it in a joint account with the heir now
= At death the basis steps up to FMV and the gain disappears. A gift carries over the 10,000 basis.
? Which transfer qualifies for the gift tax annual exclusion?
+ Cash given outright to a niece
- A remainder interest in a trust
- An income interest that starts in five years
- A trust interest that the trustee may withhold without any withdrawal right
= Only present interests qualify. Withdrawal powers (Crummey) can create one in a trust.
? A decedent owned a $2,000,000 life insurance policy payable to a child. What is included in the gross estate?
+ $2,000,000
- $0
- The cash value just before death
- Premiums paid in the last three years
= Holding incidents of ownership brings the full proceeds in, whoever the beneficiary is.
% Gift annual exclusion :: $19,000 for 2026; $20,000 for 2027; present interests only
% Estate basic exclusion :: $15,000,000 for 2026; $15,480,000 for 2027
% Direct tuition and medical payments :: Not gifts, no limit
% Portability requires :: A timely filed Form 706 for the first spouse to die
% Employer-paid disability premiums: benefits are :: Taxable
% Qualified charitable distribution age :: 70 1/2

#M tcp-4|2|C corporation compliance: consolidated returns, NOLs and international|60
## Affiliated groups
A common parent owns **80% of vote and value** of at least one other, and members own 80% of each of the rest. S corporations, foreign corporations and exempt organizations are left out.
* All consent in the first year; the election binds later years.
* Intercompany gains are **deferred** until the asset leaves the group. Intercompany dividends are eliminated.
* One member's losses offset another's income. **SRLY** rules limit losses from before joining.
* Parent adjusts its **stock basis** in subsidiaries for income, losses and distributions.
## Loss limits
* **NOL**: after 2017, carry forward without limit, 80% of taxable income.
* **Section 382**: after an ownership change of **more than 50 points in 3 years**, yearly use = value of the old loss corporation x long-term tax-exempt rate.
$ Loss corporation worth $4,000,000; rate 3.5%. // Yearly limit = **$140,000**
* **Business interest** (163(j)): 30% of adjusted taxable income, with depreciation added back again after 2024. Unused interest carries forward.
* Research credit users must coordinate the section 280C reduction with research deductions.
## International basics
* **Foreign tax credit**: limited to US tax x foreign-source taxable income / total taxable income. Back 1, forward 10.
* From 2026 the old GILTI is renamed **net CFC tested income (NCTI)**: 40% deduction, 10% return on tangible assets no longer excluded, and 90% of related foreign taxes creditable.
* The old FDII is renamed **foreign-derived deduction eligible income (FDDEI)**: a deduction of 33.34%.
* Effectively connected income is taxed net at normal rates. Passive US income of foreign persons (FDAP): 30% withholding unless a treaty lowers it.
* **Transfer pricing** between related parties must be at arm's length.
* **Nexus**: physical or economic (sales over a threshold, after *Wayfair*). P.L. 86-272 protects mere solicitation of orders for goods from state income tax.
! E&P, not retained earnings, decides if a distribution is a dividend. Tax-exempt interest **increases** E&P; federal tax and nondeductible meals reduce it.
? P owns 85% of A and 40% of B. A owns 45% of B. All are domestic C corporations, with percentages of both vote and value. Who can join the consolidated return?
+ P, A and B
- P and A only
- P only
- A and B only
= P owns at least 80% of A. Group members together own 85% of B, which passes too.
? In Year 1 a parent sells land to its consolidated subsidiary at a $100,000 gain. In Year 3 the subsidiary sells it to an outsider at a further $20,000 gain. What is recognized, and when?
+ $120,000 in Year 3
- $100,000 in Year 1 and $20,000 in Year 3
- $20,000 in Year 3 only
- $120,000 in Year 1
= The intercompany gain is deferred, then recognized with the outside sale.
? A loss corporation worth $10,000,000 undergoes a full ownership change. The long-term tax-exempt rate is 3%. It has an NOL of $2,000,000. How much of the old NOL can be used against ample income in the next full year?
+ $300,000
- $2,000,000
- $60,000
- $1,600,000
= 10,000,000 x 3% = 300,000. Unused limitation carries forward.
? A corporation has $1,000,000 of taxable income, including $200,000 from foreign sources, and paid $50,000 of foreign tax. US tax before credit is $210,000. What is the foreign tax credit?
+ $42,000
- $50,000
- $210,000
- $40,000
= 210,000 x 200/1,000 = 42,000. The excess 8,000 goes back one year or forward ten.
? Which item increases current E&P relative to taxable income?
+ Municipal bond interest
- Federal income tax paid
- Nondeductible part of meals
- Fines paid
= Municipal interest adds to the capacity to pay dividends though it is not taxed. The others reduce E&P.
% Affiliated group ownership :: 80% of vote and value
% Section 382 annual limit :: Value of loss corporation x long-term tax-exempt rate
% Section 382 trigger :: Ownership change of more than 50 percentage points within 3 years
% Foreign tax credit limit :: US tax x (foreign-source taxable income / total taxable income)
% P.L. 86-272 protects :: Solicitation of orders for tangible goods from state income tax
% Post-2025 names of GILTI and FDII :: Net CFC tested income (NCTI) and foreign-derived deduction eligible income (FDDEI)

#M tcp-5|2|Pass-through entities and trusts|60
## S corporation: AAA and E&P
AAA goes up by income (not tax-exempt) and down by losses, nondeductible costs and distributions. It may go negative from **losses**, never from distributions.
$ AAA $30,000, E&P $20,000, shareholder basis $60,000; distribution $70,000. // $30,000 tax-free, $20,000 dividend, then remaining basis 30,000 covers the last $20,000: **tax-free**
## Partnership details
* **Section 704(c)**: built-in gain goes to the contributor. If the property is distributed to another partner within **7 years**, the contributor recognizes it.
* **Special allocations** need **substantial economic effect**: capital accounts kept, liquidation by capital accounts, and a deficit restoration duty.
* **Recourse debt** goes to those bearing the economic risk of loss. **Nonrecourse** goes mostly by profit share. Limited partners do not share recourse debt.
* **Section 754 election**: adjusts **inside** basis after a sale of an interest (743(b)) or certain distributions (734(b)).
$ Buyer pays $100,000 for a 25% interest; share of inside basis is $60,000. // With a 754 election: step-up **$40,000**, for the buyer only
* **Disguised sale**: contribution and cash distribution within 2 years is presumed to be a sale.
* **Terminating**: only when no business is carried on by any partner in partnership form.
* Audit adjustments are collected at the partnership level under the centralized regime unless a small partnership elects out.
## Trusts and estates (Form 1041)
* **Simple** trust: must pay out all income, no charity, no principal distribution. Exemption **$300**. **Complex**: anything else, $100. **Estate**: $600.
* **Distributable net income (DNI)** caps both the trust's distribution deduction and the beneficiaries' income. Capital gains normally stay with principal and are not in DNI.
* **Grantor trust** (revocable): taxed to the grantor.
* Trusts reach the 37% rate at a very low income ($16,000 in 2026), so distribute income when beneficiaries are in lower brackets.
* A trust may treat distributions in the first **65 days** as made in the prior year.
! Beneficiaries of a simple trust are taxed on income **required** to be distributed, even if it was not paid.
? An S corporation has AAA of $25,000 and accumulated E&P of $40,000. Its sole shareholder has a basis of $50,000 and receives $45,000. How is it taxed?
+ $25,000 tax-free and $20,000 dividend
- $45,000 tax-free
- $40,000 dividend and $5,000 tax-free
- $45,000 dividend
= AAA first, tax-free up to basis, then E&P as a dividend.
? A partner contributes land with a basis of $40,000 and an FMV of $100,000 for a 50% interest. The partnership sells it later for $120,000. What gain goes to the contributor?
+ $70,000
- $40,000
- $60,000
- $80,000
= Built-in gain 60,000 all to the contributor, plus half of the later 20,000 gain.
? A buyer pays $150,000 for a one-third partnership interest. The partnership's inside basis is $300,000 and a section 754 election is in effect. There is no debt. What is the section 743(b) adjustment?
+ $50,000
- $150,000
- $0
- $100,000
= 150,000 - 1/3 x 300,000 = 50,000, for the buyer's benefit only.
? A simple trust has $20,000 of taxable interest, $5,000 of dividends and $10,000 of capital gain allocated to principal. Fees are ignored. What is the beneficiary's income?
+ $25,000
- $35,000
- $24,700
- $20,000
= DNI excludes capital gains allocated to principal. All 25,000 must be distributed, so it is taxed to the beneficiary.
? A limited partnership has a $300,000 recourse bank loan. The general partner has a 20% interest. How much of the debt is in the limited partners' basis?
+ $0
- $240,000
- $300,000
- $60,000
= Recourse debt goes to the partner who bears the economic risk of loss: here, the general partner.
% AAA can become negative through :: Losses, never distributions
% Section 743(b) adjustment needs :: A section 754 election (or a substantial built-in loss); benefits only the buyer
% 704(c) gain on distribution to another partner :: Within 7 years of contribution
% Recourse debt goes to :: Partners bearing the economic risk of loss
% Simple trust exemption / complex / estate :: $300 / $100 / $600
% DNI :: Caps the distribution deduction and the beneficiary's income; normally excludes capital gains

#M tcp-6|3|Entity tax planning|45
## Choosing and changing an entity
| Goal | Often favors |
| Losses to owners early | Partnership or S |
| Outside debt for basis | Partnership |
| Cut SE tax for an active owner | S corporation, with **reasonable wages** |
| Keep earnings to grow at 21% | C corporation |
| Tax-free exit for investors | C corporation with section 1202 stock |
| Foreign or corporate owners | C corporation or partnership |
* **C to S**: watch built-in gains tax (5 years), LIFO recapture (paid over 4 years), and E&P with passive income.
* **S or C to partnership**: treated as a taxable liquidation. Usually expensive.
* 20% QBI deduction is permanent for pass-throughs, against a flat 21% plus dividend tax for C corporations.
$ $100,000 earned and paid out. C corp: 21,000 + 79,000 x 20% = 36,800. Owner at 37% with full QBI deduction: 100,000 x 80% x 37% = **29,600**
## Section 1202 stock
Original-issue stock of a domestic C corporation in an active qualified trade.
| Acquired | Hold | Exclude |
| After September 27, 2010 to July 4, 2025 | Over 5 years | 100% |
| After July 4, 2025 | 3 years | 50% |
| | 4 years | 75% |
| | 5 years | 100% |
Newer stock: per-issuer limit **$15 million** (or 10 times basis), and gross assets up to **$75 million**. Older stock: $10 million and $50 million.
## Reorganizations
Type **A** merger (at least about 40% stock for continuity), **B** stock for stock (only voting stock, 80% control), **C** stock for assets, **D** division (spin-off), **E** recapitalization, **F** change of name or place, **G** bankruptcy.
* Needs business purpose, continuity of interest and continuity of business. Gain is recognized up to boot.
## Liquidations
* Regular: corporation recognizes gain or loss as if it sold the assets (336). Shareholder has capital gain or loss; basis is FMV (331).
* **80% subsidiary** (332 and 337): no gain or loss; **carryover** basis.
## Asset or stock sale
Buyers like **assets** (step-up and new 15-year amortization). Sellers like **stock** (one level of capital gain). A **section 338(h)(10)** or 336(e) election treats a stock sale as an asset sale.
! In a type B reorganization, any cash boot spoils the deal, except for fractional shares.
? An investor buys original-issue qualified small business stock on September 1, 2025 and sells it four and a half years later. What part of an eligible gain is excluded?
+ 75%
- 100%
- 50%
- 0%
= Stock acquired after July 4, 2025 has tiers: 50% at three years, 75% at four and 100% at five.
? A parent owns 100% of a subsidiary and liquidates it. The parent's stock basis is $200,000, the subsidiary's assets have a basis of $300,000 and an FMV of $500,000. What is recognized, and what is the parent's basis in the assets?
+ No gain; $300,000
- $300,000 gain; $500,000
- $200,000 gain; $500,000
- No gain; $200,000
= Section 332 bars recognition for an 80% parent, and the assets keep the subsidiary's basis.
? The owner of an S corporation earning $200,000 takes no salary and distributes everything. What is the main risk?
+ The IRS may treat part of the distributions as wages
- The S election ends
- The distributions become dividends
- The corporation owes accumulated earnings tax
= Shareholder-employees must receive reasonable pay. Recharacterizing brings payroll taxes and penalties.
? A calendar-year C corporation elects S status from January 1, 2026. It has land with a built-in gain of $400,000. When can it sell the land without built-in gains tax?
+ After December 31, 2030
- After December 31, 2026
- After December 31, 2035
- At any time
= The recognition period is five years from the first day of the first S year.
? Which acquisition form usually suits a buyer who wants higher depreciation deductions?
+ An asset purchase
- A stock purchase without any election
- A type B reorganization
- A purchase of a minority interest
= Buying assets gives a cost basis at FMV. A plain stock purchase leaves the target's inside basis as it was.
% QSBS exclusion for stock acquired after July 4, 2025 :: 50% at 3 years, 75% at 4, 100% at 5
% QSBS limits after July 4, 2025 :: $15 million per issuer or 10x basis; $75 million gross assets
% Liquidation of an 80% subsidiary :: No gain or loss; carryover basis
% Type B reorganization consideration :: Solely voting stock
% Section 338(h)(10) election :: Treats a stock sale as an asset sale
% Reasonable compensation issue arises for :: S corporation shareholder-employees

#M tcp-7|4|Property transactions in depth|50
## Installment sales
Gain recognized = payments received x **gross profit percentage** (gross profit / contract price). Not for inventory, publicly traded stock or losses.
* **Depreciation recapture is recognized in full in year one**, even without cash.
$ Land: price $500,000, basis $300,000, $100,000 down. // Gross profit 40%; year-one gain **$40,000**
## Related parties
Family (siblings, spouse, ancestors, descendants), and an over-50% owner with their entity.
* **Section 267**: loss disallowed. **Section 1239**: gain on depreciable property sold to a related party is **ordinary**.
* In-laws, aunts, uncles and cousins are **not** related under section 267.
* A related buyer's resale within 2 years speeds up installment gain.
## Exchanges and conversions
* **1031**: debt relief is boot, offset by debt taken on. Related parties must hold for 2 years. US and foreign real property are not like-kind.
* **1033**: loss on business property is always recognized; gain may be deferred to the extent the award is reinvested.
$ Insurance $600,000 on a building with basis $350,000; replacement costs $560,000. // Realized 250,000; recognized **$40,000**; new basis = 560,000 - 210,000 = **$350,000**
## Property divisions and gifts
* **Section 1041**: transfers between spouses or incident to divorce are tax-free with **carryover** basis, even if there is debt.
* Gift tax paid on appreciation is added to the donee's basis.
## Capital asset details
* **Section 1244** small business stock: **ordinary** loss up to $50,000 ($100,000 joint).
* Worthless securities: treated as sold on the **last day of the year**.
* Nonbusiness bad debt: always **short-term** capital loss, only when wholly worthless.
* **Section 1231 lookback**: net gain is ordinary to the extent of net 1231 losses in the last 5 years.
## Opportunity zones
Made permanent, with new zones from January 1, 2027. Gains invested from then are deferred for up to 5 years, with a 10% basis step-up at 5 years (30% for rural funds). After 10 years, growth is excluded.
! Section 1239 looks like a normal 1231 gain but is fully ordinary, because the buyer will depreciate the property.
? Land with a basis of $120,000 is sold for $200,000: $50,000 now and the rest over three years. What gain is recognized this year?
+ $20,000
- $80,000
- $50,000
- $30,000
= Gross profit % = 80/200 = 40%. 50,000 x 40% = 20,000.
? Equipment with a basis of $30,000 and prior depreciation of $50,000 is sold for $60,000 on an installment note, with no payment this year. What gain is recognized this year?
+ $30,000 ordinary
- $0
- $30,000 capital
- $50,000 ordinary
= Gain is 30,000, all section 1245 recapture, which is recognized in the year of sale whatever the payments.
? A taxpayer sells depreciable equipment at a $40,000 gain to a corporation the taxpayer wholly owns. The original cost was exceeded by $10,000. What is the character?
+ $40,000 ordinary
- $30,000 ordinary and $10,000 section 1231
- $40,000 long-term capital gain
- $40,000 deferred
= Section 1239 makes all gain ordinary for depreciable property sold to a controlled entity.
? An individual lent a friend $15,000. The friend is bankrupt and nothing will be recovered. How is the loss treated?
+ Short-term capital loss of $15,000
- Ordinary loss of $15,000
- Long-term capital loss
- Not deductible at all
= Wholly worthless nonbusiness bad debts are short-term capital losses whatever the holding period.
? A joint couple has a $130,000 loss on qualifying section 1244 stock and no other gains or losses. How much reduces other income this year?
+ $103,000
- $100,000
- $130,000
- $3,000
= 100,000 is ordinary. The other 30,000 is a capital loss, with 3,000 usable this year and 27,000 carried forward.
? In a divorce, one spouse transfers stock with a basis of $20,000 and an FMV of $80,000 to the other. What is the recipient's basis?
+ $20,000
- $80,000
- $50,000
- $0
= Section 1041 gives carryover basis with no gain or loss. The receiving spouse bears the future tax.
% Installment gain each year :: Payments received x gross profit percentage
% Recapture in an installment sale :: Recognized in full in the year of sale
% Section 1239 :: Gain on depreciable property sold to a related party is ordinary
% Section 1244 loss limit :: $50,000 ordinary; $100,000 joint
% Nonbusiness bad debt :: Short-term capital loss when wholly worthless
% Section 1041 :: Transfers between spouses or incident to divorce: no gain, carryover basis
`);
