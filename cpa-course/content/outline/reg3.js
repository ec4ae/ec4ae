/* REG study outline, Area V: how businesses and other entities are taxed. Own words and examples. Tax year 2026. */
COURSE.outline('REG',String.raw`
T booktax | From book income to taxable income | reg-9 | book (income|and tax)¦M-1¦M-3¦schedule M¦permanent¦temporary¦per books¦reconcil¦M-2 | 5 | The bridge on Schedule M-1, line by line.
## Two sets of rules
* Books follow GAAP. The return follows the tax law. Schedule **M-1** explains the gap.
* **Permanent** gaps never turn around. **Temporary** gaps do, in a later year.
Q Start from book income. Did the books take off **too much**, or count **too little**? Add it back. The other way round? Take it off.
## Add to book income
| Item | Kind |
| **Federal income tax** expense | Permanent |
| Half of **meals**, all **entertainment** | Permanent |
| Fines paid to a government | Permanent |
| Cost of **life insurance** when the company collects | Permanent |
| Interest on a loan to buy municipal bonds | Permanent |
| Estimated bad debts, warranties, lawsuits | Temporary |
| **Capital losses** above capital gains | Temporary |
| **Charity** over the limit | Temporary, if it carries forward |
| Rent received in advance | Temporary |
| Book depreciation above tax | Temporary |
## Take off book income
| Item | Kind |
| **Municipal** interest | Permanent |
| **Life insurance** paid to the company at a death | Permanent |
| Dividends-received deduction (below line 28) | Permanent |
| Tax depreciation above book | Temporary |
| Tax goodwill write-off above book | Temporary |
$ Book income after tax $310,000. Federal tax expense $80,000, meals $12,000, municipal interest $7,000, tax depreciation $25,000 above book, warranty estimate $9,000 above what was paid. // 310,000 + 80,000 + 6,000 + 9,000 = 405,000 // 405,000 - 7,000 - 25,000 = **$373,000**
## Which schedule?
| Schedule | What it does | Who |
| **M-1** | Short bridge | Total assets under **$10 million** |
| **M-3** | Long bridge, with temporary and permanent columns | **$10 million** or more |
| **M-2** | Explains the change in **retained earnings** | Most corporations |
| **L** | Balance sheet per books | Most corporations |
* L, M-1 and M-2 can be skipped if **both** receipts and assets are under **$250,000**.
F M-2: ending = opening + book net income + other increases - dividends - other decreases
! M-1 ends at taxable income **before** the net operating loss and the dividends-received deduction, line 28 of the return.
T ccorp | C corporation taxable income | reg-9 | corporat¦21%¦dividends.received¦DRD¦charitable¦351¦capital loss¦163¦accrual | 5 | Starting the company, then income, the special limits and their order.
## Putting property in: section 351
* No gain or loss if the people putting in **property** own at least **80%** right after, and get stock.
* **Services** aren't property. The worker has **wages** equal to the stock's value.
| | Basis |
| Owner's **stock** | Basis of property + gain taxed - boot received - **debt** taken over |
| Corporation's **property** | Owner's basis + gain taxed |
* **Boot** is taxed up to the gain. Debt counts as boot only if it is over the **basis** or has no business reason.
$ Ro and Sam start a company. Ro puts in land with a basis of $40,000, worth $100,000, with a $55,000 loan the company takes over. // Loan over basis: 15,000 of **gain** // Ro's stock basis: 40,000 + 15,000 - 55,000 = **zero** // Company's land basis: **$55,000**
## Income and tax
* Flat **21%**. No lower rate for capital gains, no standard deduction, no owner's personal deductions.
* Capital losses only against capital gains: back **3**, forward **5**.
* Accrued **bonuses** are deducted now if paid within **2½ months** after year-end.
* Pay to the chief executive and other top people of a **public** company: over **$1 million** each isn't deductible.
* **Business interest**: up to **30%** of adjusted taxable income, plus interest income. The rest carries forward **forever**. Average receipts to **$32 million**: no limit.
* **Cash basis** is allowed up to the same $32 million.
## Limits to work out last
1. Income and all normal deductions.
2. **Charity**.
3. **Dividends-received** deduction.
4. **Net operating loss** from earlier years: up to **80%** of what is left.
## Charity
* 2026 on: only the part above **1%**, up to **10%**, of taxable income before charity, the dividends-received deduction and capital loss carrybacks.
* Above 10%: carry forward **5 years**. The 1% part is lost, **unless** the gifts also pass 10% that year.
* Approved by the board this year and paid by **April 15**? It can count this year on accrual.
$ Income for the test is $500,000 and gifts are $30,000. // Floor 5,000. Ceiling 50,000 // Deduct 30,000 - 5,000 = **$25,000**. The 5,000 is gone
$ The same company gives $64,000. // Deduct 50,000 - 5,000 = **$45,000** // Carry forward 14,000 over the ceiling, and the 5,000 floor too: **$19,000**
## Dividends-received deduction
| Owns | Deduct |
| Under **20%** | **50%** |
| 20% to under 80% | **65%** |
| **80%** or more, same group | **100%** |
* Held over **45 days**, from a taxed US corporation.
* The 50% and 65% are also capped at the same percent of **taxable income**, **unless** the full deduction makes or adds to a loss.
$ Dividends $100,000 from a 10% holding, and a business loss of $20,000. // Income 80,000. 50% x 100,000 = 50,000. Cap 50% x 80,000 = 40,000 // Full deduction leaves 30,000, no loss, so the cap holds: **$40,000**
$ The same, with a business loss of $60,000. // Income 40,000. Full deduction 50,000 makes a **loss**, so take the full **$50,000**
! Test for a loss **before** you apply the income cap. That is the step most people miss.
T corpdist | Corporate payouts, losses, credits and penalty taxes | reg-9 | distribut¦earnings and profits¦E&P¦redemption¦liquidat¦accumulated earnings¦personal holding¦general business credit¦research credit¦penalty tax¦NOL¦net operating | 5 | What owners pay tax on, how a company closes, and two taxes for holding money back.
## Where a payout comes from
1. **Earnings and profits**, this year's and then earlier years': a **dividend**.
2. Then the owner's **basis**: tax-free, and it lowers basis.
3. Then: **capital gain**.
$ A company has $30,000 of this year's E&P and $20,000 from before, and pays its only owner $65,000. The stock basis is $9,000. // Dividend 50,000. Tax-free 9,000. Capital gain **$6,000**
* E&P this year positive, older years negative? Payouts are **still dividends** up to this year's.
* A payout can't make E&P negative.
## Working out E&P
| Add to taxable income | Take off |
| Municipal interest | Federal income tax |
| Dividends-received deduction | Fines, half of meals |
| Life insurance received | Charity and capital losses over the limit |
| Fast depreciation above slow | |
## Paying out property
* Growth in value: the **company** has a gain. A drop: **no loss** allowed.
* The owner has income, and a basis, of the **market value**, less debt taken over in the income part.
$ A company gives its owner land with a basis of $20,000, worth $75,000. // Company gain **$55,000**. Owner: payout of $75,000, basis $75,000
## Buying back shares
* It is a **sale** if the owner's share really falls: to under **80%** of the old percent and under **half** of the votes, or all shares go, or it isn't in effect a dividend. If not, it is a **dividend**.
* Shares held by family count as yours.
$ Uma owns 60 of 100 shares and sells 30 back. No relatives. // 30/70 = 42.9%. That is under 80% x 60% = 48%, and under half // **Sale**
## Closing down
| | Company | Owner |
| Normal closing | Gain **and** loss, as if sold | Capital gain or loss |
| Closing into an **80%** parent | Nothing | Nothing. Old basis goes on |
## Losses and credits
* **Net operating loss**: forward without limit, up to **80%** of taxable income.
* **General business credit** limit: tax less **25%** of regular tax above **$25,000**. Extra goes back **1** year, forward **20**.
* The **research** credit is still here. The hiring credit for certain groups (WOTC) isn't available for people who started after **2025**, unless Congress brings it back.
$ Tax is $125,000. // 125,000 - 25% x 100,000 = **$100,000** of credit at most
## Penalties for keeping money in
| | Accumulated earnings tax | Personal holding company tax |
| Rate | **20%** | **20%** |
| Hits | Money kept with **no business need** | **5 or fewer** people own over **50%**, and **60%** of income is passive |
| Who finds it | The IRS | The company, on its own return |
| Free amount | **$250,000**, or $150,000 for service firms | None |
| Way out | Pay dividends | Pay dividends |
* They never both apply. Neither hits S corporations.
## Dates
* C corporation returns: April 15 for a calendar year, six more months on request.
* Estimated tax: needed if **$500** or more is owed.
! No dividends-received deduction for a company with E&P of zero: that payout is not a dividend.
T state | State tax: nexus and apportionment | reg-9 | nexus¦apportion¦allocat¦state (and local¦income¦tax)¦multistate¦sales factor¦86-272 | 5 | Which states can tax a business, and on how much.
## May the state tax you?
* **Nexus** is a strong enough link with the state.
| Physical link | Economic link |
| Office, stock, workers there | **Sales** above a line, with nobody there |
| For income and sales tax | Allowed since the Supreme Court's **Wayfair** case of 2018 |
* A common sales tax line is **$100,000** of sales into the state. Each state sets its own.
* **Public Law 86-272**: a state can't take **income** tax if you only **ask for orders** there for **goods**, approved and shipped from outside.
| Protected | Not protected |
| Sending people to get orders for goods | Selling **services** |
| Samples and brochures | Repairs, installing, collecting debts |
| | An office or stock in the state |
| | **Sales tax**, or a tax on receipts |
## Splitting income
1. Start with federal taxable income. Make the state's changes: often **add** state income tax and other states' bond interest, **take off** US Treasury interest.
2. **Allocate** nonbusiness income, such as rent on idle land, to one state.
3. **Apportion** business income by formula.
* Most states now use **sales only**. Some use sales, property and payroll.
F Three-factor share = (sales % + property % + payroll %) / 3
$ In State A: 40% of sales, 20% of property and 30% of pay. Business income is $600,000. // Three factors: 30% = **$180,000** // Sales only: 40% = **$240,000**
* Goods count where they are **delivered**. Services: often where the customer gets the benefit.
$ A firm has $500,000 of business income and $30,000 of rent from idle land in State B. State B has 25% of sales and uses only sales. // 25% x 500,000 + 30,000 = **$155,000**
! P.L. 86-272 is about **net income** tax on **goods**. It never protects services or sales tax.
T scorp | S corporations: election, income and special taxes | reg-10 | S corporation¦S elect¦eligib¦2553¦built-in¦terminat¦separately¦per.share¦AAA¦one class¦100 shareholders | 5 | Who may elect, what flows out, and when the company itself pays.
## Who can be one
~ **S** for **S**mall and **S**imple: 100 owners, one class of stock, no foreigners, no companies as owners.
| Allowed owners | Not allowed |
| US citizens and residents | **Nonresident aliens** |
| Estates, some trusts, charities | **Corporations, partnerships** |
* At most **100**. A **family** counts as one.
* **One class** of stock. Different **voting** rights are fine. Different rights to money aren't.
## Electing
* Form **2553**, signed by **every** owner, by the **15th day of the third month** to work this year. Later: next year.
* **Ends** if holders of **over half** the shares choose to, if a rule is broken (that same day), or if old C earnings remain and over **25%** of receipts are passive for **3 years**.
* Then wait **5 years** to elect again, unless the IRS agrees.
$ On June 10 an owner sells shares to a partnership. // Not an allowed owner. S status ends **June 10**. The rest of the year is a C corporation
## What flows to owners
| In ordinary income (Schedule K-1, box 1) | Shown separately |
| Sales and cost of goods | Capital and 1231 gains |
| Wages, also of owners | Interest, dividends |
| Rent, depreciation, repairs | **Charity**, **section 179** |
| 1245 recapture | Rental income, credits, municipal interest |
Q Could an item be limited or taxed differently on some owner's return? Then show it separately.
* Shared by **percent of shares** and by **day**.
$ Income is $73,000 for a 365-day year. Lu owns 40% through March 14, 73 days, then sells. // 200 a day x 73 x 40% = **$5,840**
* Owners pay tax on their share, **paid out or not**. It isn't self-employment income, so owners who work need fair **wages**.
* Health insurance for an owner of **more than 2%** is added to wages. The owner then deducts it before AGI.
## Payouts
| Company **never** had C earnings | Company **has** C earnings |
| 1. Basis: tax-free | 1. **AAA** (S profits already taxed): tax-free, down to basis |
| 2. Capital gain | 2. **C earnings**: dividend |
| | 3. Rest of basis: tax-free |
| | 4. Capital gain |
* AAA can go below zero from **losses**, never from payouts. Municipal interest isn't in AAA.
$ AAA $25,000, C earnings $12,000, stock basis $40,000, payout $50,000. // 25,000 free, basis 15,000 // 12,000 dividend // 13,000 free, basis **$2,000**
## When the company pays
| Tax | When |
| **Built-in gains**, 21% | Was a C corporation, and sells within **5 years** something that had grown before |
| Too much **passive** income, 21% | C earnings remain, and over 25% of receipts are passive |
| **LIFO** recapture | A C corporation using LIFO elects S |
* Return: Form **1120-S**, due **March 15**. Late: **$260** a month for each owner, up to 12 months, for returns due in 2027.
! One wrong owner ends S status for **everyone**, on that day.
T sbasis | S corporation owner's basis | reg-10 | basis¦debt basis¦loan¦shareholder.{0,40}loss¦deduct.{0,40}loss¦suspended | 5 | The running total that decides how much loss counts and which payouts are free.
## The order each year
1. Opening basis, plus money or property put in.
2. **Add** all income, also municipal interest.
3. **Take off payouts**.
4. Take off costs that can't be deducted.
5. **Take off losses** and deductions.
~ **I**ncome, **D**istributions, **N**ondeductible, **L**osses: "**I** **D**o **N**ot **L**ose".
F Closing = opening + put in + income - payouts - nondeductible costs - losses, never below zero
$ Opening basis $20,000. Share of ordinary loss $26,000, municipal interest $3,000, payout $10,000. // 20,000 + 3,000 = 23,000. Less payout 10,000 = 13,000 // Loss: use **$13,000**, hold **$13,000**. Basis **zero**
## Loans you make to the company
* A loan **from you** to the company gives **debt basis**. It lets you use more loss.
* **Guaranteeing** a bank loan gives nothing, until you really pay.
* Payouts use **stock** basis only.
$ Stock basis $8,000 and a $15,000 loan to the company. Share of loss $20,000. // 8,000 against stock, 12,000 against the loan // Debt basis left **$3,000**
* Next year's income builds **debt** basis back first, up to the loan, then stock.
* If the company pays back a loan with a **reduced** basis, part of it is income: **capital gain** if there is a written note.
$ That $15,000 loan has a basis of $3,000 and all is paid back. // Gain 15,000 - 3,000 = **$12,000**
## Losses on hold
* They wait for more basis, **forever**, for that owner only. Sell all the shares and they are gone.
* After basis come the at-risk and passive tests.
! The company's bank loans never give an S owner basis. In a partnership they do. This is the exam's favorite contrast.
T partner | Partnerships: starting up, income and pay to partners | reg-11 | partnership¦guaranteed payment¦721¦contribut¦profits interest¦capital interest¦built-in gain¦1065¦separately stated¦partner.{0,30}income | 5 | What goes in, what flows out, and how partners are paid.
## Putting something in
| Partner gives | Taxed? | Partner's basis | Holding period |
| **Cash** | No | Cash | New |
| **Property** | No, no 80% test | Old basis, less debt others take on | Carries over |
| **Services** for a share of **capital** | **Yes**, as pay at value | That value | New |
| Services for a share of **future profit** | Usually no | Zero | New |
* The partnership keeps the partner's **old basis** (**inside** basis).
* Gain that was there **before** belongs to the partner who brought the property, if it is later sold.
$ Ivy puts in land with a basis of $30,000, worth $50,000. The firm sells it for $62,000. Ivy and Jon share equally. // Gain 32,000. First 20,000 to Ivy. Rest 12,000 split // Ivy **$26,000**, Jon **$6,000**
## Income
* Return: Form **1065**, due **March 15**. The firm pays no income tax. Each partner gets a Schedule **K-1**.
* Shown separately: capital gains, charity, 179, rent, interest, dividends, guaranteed payments.
* Shares follow the **agreement**, if it has real money effect. If not, each partner's true interest.
* A partner is taxed in the year in which the **partnership's** year ends.
* The firm's year must match partners with over **50%**. If none, all main partners (**5%** or more). If none, the year with the least delay.
## Guaranteed payments
* Pay for work or capital, whatever the profit. **Not wages**: no W-2, nothing withheld.
* The firm deducts it. The partner has ordinary income and, for services, **self-employment** income.
$ Profit before pay is $90,000. Kai gets a $30,000 guaranteed payment and 50% of the rest. // Rest 60,000, half is 30,000 // Kai's income **$60,000**
## Deals with the firm
* A partner with **over 50%**: a loss on a sale to the firm is **refused**. A gain on property the buyer will depreciate, or not hold as a capital asset, is **ordinary**.
## Start-up costs
* Organization and start-up costs: $5,000 each now, the rest over 180 months. Costs of **selling interests**: never deducted.
! General partners pay self-employment tax on their share. Limited partners pay it only on guaranteed payments for services.
T pbasis | Partner's basis, payouts and leaving | reg-11 | outside basis¦partner.{0,40}basis¦liabilit¦distribut¦recourse¦hot asset¦sale of.{0,25}interest¦liquidat | 5 | The most tested sum in Area V, step by step.
## The yearly sum
1. Opening basis, plus money or property put in.
2. Add share of **income**, taxed or not.
3. Add or take off the change in share of **debts**.
4. Take off **payouts**.
5. Take off share of **losses** and other costs, never below zero.
$ Opening $18,000. Income share $12,000, municipal interest $1,000. Share of bank debt grew $9,000. Cash paid out $15,000. // 18,000 + 12,000 + 1,000 + 9,000 - 15,000 = **$25,000**
## Debts
| Debt | Shared by |
| **Recourse**: somebody must pay | Who bears the loss. **General** partners |
| **Nonrecourse**: only the property is behind it | Mostly by share of profit, **limited** partners too |
* More debt is like putting cash in. Less debt is like taking cash **out**.
$ Bea puts in a building with a basis of $80,000 and a $50,000 loan, for a one-third share. The loan becomes the firm's, shared by thirds. // The others take on 2/3 x 50,000 = 33,333 // Basis 80,000 - 33,333 = **$46,667**
## Payouts while the firm goes on
* **Cash** first. Taxed only if it is **more than basis**: capital gain. **Never a loss**.
* **Property**: no gain. Take the firm's basis, but no more than your basis that is left.
$ Basis $22,000. Kit gets $9,000 cash and land with a basis of $17,000 to the firm, worth $25,000. // After cash, 13,000 // Land's basis **$13,000**, Kit's basis zero, no gain
## Payouts that end your share
* Your whole basis moves to what you get.
* **Loss** only if you get nothing but **cash, receivables and inventory**, and their basis is less than yours.
## Selling your share
F Amount received = cash + share of debts you leave behind
* **Capital** gain or loss, but **ordinary** for your part of **receivables not yet taxed and inventory** ("hot assets").
$ Max sells a share with a basis of $35,000 for $40,000 cash. His debts of $10,000 pass to the buyer. His part of untaxed receivables is $6,000. // 50,000 - 35,000 = 15,000 gain // **$6,000** ordinary, **$9,000** capital
* **Section 754** election: the firm can adjust its inside basis for the new partner.
* The firm ends for tax only when it **stops** doing business, or has one owner left.
! Forgetting the debt is the top error. It counts in basis when you hold a share and in the price when you sell.
T llcs | LLCs and choosing a tax form | reg-11 reg-4 | LLC¦limited liability¦check.the.box¦disregarded¦8832¦single.member¦entity (choice¦classif)¦tax form | 5 | A state-law shell with a tax choice inside.
## How an LLC is taxed
| Owners | If you do nothing | You may choose |
| **One** person | **Ignored**: Schedule C | Corporation |
| One company | Ignored: a branch of the owner | Corporation |
| **Two or more** | **Partnership** | Corporation |
* Choose on Form **8832**. It may start up to **75 days** before filing or 12 months after. Then usually no change for **60 months**.
* An LLC that wants to be an **S corporation** files Form 2553. That one form is enough.
* An ignored LLC still pays its own **payroll tax**.
* A state-law **corporation** can't choose to be a partnership.
## Side by side
| | C corporation | S corporation | Partnership or LLC |
| Taxed | Company **and** owner | Owner | Owner |
| Property in, tax-free | Needs **80%** | Needs **80%** | **Always**, nearly |
| Firm's debts in owner's basis | No | **No** | **Yes** |
| Split profit any way | By class of stock | **No**, by shares | **Yes**, with real effect |
| Growth on property paid out | Taxed | **Taxed** | Usually waits |
| Owner's work | Wages | Wages | Self-employment |
| Special rate or deduction | 21% | 20% deduction | 20% deduction |
$ Two founders expect early losses and a large bank loan. // Partnership or LLC: losses flow out, and the loan **adds to basis** // S corporation: losses flow out, but the bank loan adds nothing
$ A firm plans to keep all its profit and grow. Its owners pay 37%. // A C corporation pays **21%** now. The second tax waits for a payout
## Changing form
* Partnership to corporation: usually tax-free if the 80% test is met.
* Corporation to partnership or LLC: treated as **closing down**. Tax at both levels.
! "LLC" isn't a tax form. Always ask how many owners it has and what it chose.
T exempt | Tax-exempt organizations | reg-11 | exempt¦501¦charity¦foundation¦unrelated business¦990¦UBTI¦church | 5 | Who is exempt, what they still pay and how they lose it.
## Kinds
| Kind | Who | Gifts deductible? |
| **501(c)(3)** | Charity, church, school, science | **Yes** |
| 501(c)(4) | Social welfare | Usually no |
| 501(c)(5) | Unions, farm groups | No |
| 501(c)(6) | Trade groups, chambers of commerce | No, but dues may be a business cost |
| 501(c)(7) | Social clubs | No |
## Getting and keeping it
* Apply on Form **1023** within **27 months** of starting. **Churches** and groups with receipts to **$5,000** needn't.
* A 501(c)(3) must be organized and run for its purpose, give **no private person** the profit, do **little lobbying** and **no campaigning** for candidates at all.
* **Public charity** or **private foundation**? A foundation gets its money from a few sources, and has stricter rules: a tax of **1.39%** on investment income, and it must give away about **5%** a year.
## Yearly forms
| Receipts | Form |
| Up to **$50,000** | **990-N**, an online postcard |
| Under $200,000, and assets under $500,000 | 990-EZ |
| More | **990** |
| Any private foundation | **990-PF** |
* Churches don't file. Miss **3 years** in a row and the exemption is **lost**.
* Due the **15th day of the 5th month**: May 15 for a calendar year.
## Unrelated business income
Q Is it a **trade or business**, done **regularly**, and **not related** to the purpose? Three yes answers mean tax.
| Taxed | Not taxed |
| A museum's public car park, run daily | Interest, dividends, royalties, most rent |
| Ads in a magazine | Work done by **volunteers** |
| | Sale of **donated** goods |
| | A yearly fair |
* First **$1,000** free. Then corporate rates of 21%, on Form **990-T** if gross income is **$1,000** or more. Spending the money on charity doesn't help.
$ A college earns $60,000 from a public gym, with costs of $35,000. // 25,000 - 1,000 = 24,000 x 21% = **$5,040**
! The question isn't how the money is **spent**. It is how it is **earned**.
`);
