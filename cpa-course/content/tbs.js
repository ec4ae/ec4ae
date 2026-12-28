/* Task-based simulations. Part types:
   n = number, s = select (options, index of the right one), j = journal entry, r = research citation */
{
const n=(q,a,why,tol=1)=>({t:'n',q,a,why,tol}), s=(q,o,a,why)=>({t:'s',q,o,a,why}),
 j=(q,accts,lines,why)=>({t:'j',q,accts,lines,why}), r=(q,a,why,hint)=>({t:'r',q,a,why,hint});
const T=(id,sec,mod,kind,title,task,ex,parts)=>COURSE.tbs.push({id,sec,mod,kind,title,task,ex,parts});

T('far-t1','FAR','far-3','Calculation','Build operating cash flow, indirect method','Harlow Supply Co. prepares its cash flow statement for Year 2 with the indirect method. Use the exhibits to fill in each amount. Enter decreases as negative numbers.',
[['Income statement, Year 2','|Item|Amount|\n|Sales|$1,840,000|\n|Cost of goods sold|(1,104,000)|\n|Depreciation expense|(92,000)|\n|Other operating expenses|(388,000)|\n|Gain on sale of equipment|14,000|\n|Interest expense|(30,000)|\n|Income tax expense|(50,000)|\n|Net income|$190,000|'],
 ['Comparative balances','|Account|Year 2|Year 1|\n|Accounts receivable, net|$210,000|$178,000|\n|Inventory|265,000|281,000|\n|Prepaid insurance|9,000|12,000|\n|Accounts payable|134,000|149,000|\n|Income taxes payable|18,000|11,000|\n|Bonds payable|400,000|450,000|'],
 ['Memo from the controller','Equipment with a cost of $80,000 and accumulated depreciation of $58,000 was sold for cash. New equipment of $120,000 was bought for cash. Dividends of $45,000 were declared, of which $40,000 was paid in Year 2. Bonds were retired at face value.']],
[n('Adjustment for depreciation',92000,'A noncash expense is added back.'),
 n('Adjustment for the equipment sale',-14000,'The gain is subtracted, because the full proceeds go in investing.'),
 n('Change in accounts receivable',-(210000-178000),'Receivables rose 32,000, so less cash came in.'),
 n('Change in inventory',281000-265000,'Inventory fell 16,000, which adds to cash flow.'),
 n('Change in accounts payable',134000-149000,'Payables fell 15,000, which uses cash.'),
 n('Net cash from operating activities',190000+92000-14000-32000+16000+3000-15000+7000,'190,000 + 92,000 - 14,000 - 32,000 + 16,000 + 3,000 prepaid - 15,000 + 7,000 taxes payable = 247,000.'),
 n('Net cash from investing activities',(80000-58000+14000)-120000,'Proceeds = carrying amount 22,000 + gain 14,000 = 36,000. Less 120,000 of purchases = (84,000).'),
 n('Net cash from financing activities',-50000-40000,'Bonds retired 50,000 and dividends paid 40,000. Only dividends paid count, not those declared.')]);

T('far-t2','FAR','far-13','Journal entries','Record a finance lease','On January 1, Year 1, Orchard Labs leases a scanner for 4 years. Payments of $25,000 are due each December 31. The rate implicit in the lease is 6% and is known to Orchard. Title passes to Orchard at the end. The scanner has a useful life of 6 years and no salvage value. Round to the nearest dollar.',
[['Present value factors, 6%','|Periods|Single sum|Ordinary annuity|Annuity due|\n|4|0.79209|3.46511|3.67301|\n|6|0.70496|4.91732|5.21236|'],
 ['Lease terms','Fair value of the scanner is $110,000. There are no initial direct costs, incentives or residual guarantees. Payments are fixed. Orchard uses straight-line amortization.']],
[s('How does Orchard classify the lease?',['Finance lease','Operating lease','Short-term lease','Sales-type lease'],0,'Title transfers, so one of the finance tests is met. Sales-type is a lessor class.'),
 j('Entry at commencement, January 1, Year 1',['Right-of-use asset','Lease liability','Cash','Lease expense','Interest expense','Equipment'],[['Right-of-use asset','d',86628],['Lease liability','c',86628]],'25,000 x 3.46511 = 86,628. Payments come at year-end, so use the ordinary annuity.'),
 n('Interest expense, Year 1',5198,'86,628 x 6% = 5,198.',2),
 n('Amortization of the right-of-use asset, Year 1',14438,'86,628 / 6 = 14,438. Title transfers, so use the useful life, not the lease term.',2),
 j('Entry for the payment on December 31, Year 1, including interest',['Lease liability','Interest expense','Cash','Lease expense','Right-of-use asset'],[['Interest expense','d',5198],['Lease liability','d',19802],['Cash','c',25000]],'The payment is 5,198 of interest and 19,802 of principal.'),
 n('Lease liability after the first payment',66826,'86,628 - 19,802 = 66,826.',3),
 s('Where does the principal part of the payment go in the cash flow statement?',['Operating','Investing','Financing','Noncash disclosure'],2,'Principal on finance leases is financing. Interest is operating.')]);

T('far-t3','FAR','far-2','Document review','Review a draft footnote on subsequent events','You review a draft note for Tamsin Retail, a calendar-year SEC registrant. The Year 1 statements will be issued on March 4, Year 2. For each marked statement, pick the best treatment using the exhibits.',
[['Draft note 14','**[1]** On January 20, Year 2, a customer owing $310,000 filed for bankruptcy after a long decline. The event took place after year-end and is disclosed only.\n\n**[2]** On February 2, Year 2, a storm destroyed a distribution center with a carrying amount of $2,400,000. The Company recorded an impairment in Year 1.\n\n**[3]** On February 15, Year 2, the Company settled a Year 1 patent suit for $900,000. An accrual of $600,000 was recorded at December 31, Year 1.\n\n**[4]** The Company evaluated subsequent events through March 4, Year 2, the date the statements were available to be issued.'],
 ['Email from the credit manager','"The customer has missed payments since August of Year 1. We expected a filing sooner or later. We had only reserved 10% of the balance in the year-end allowance. Counsel now tells us to expect nothing."'],
 ['Email from the general counsel','"The $900,000 patent settlement is final. The infringement was alleged to have happened from March to October of Year 1."']],
[s('Statement [1]',['Keep as written','Adjust Year 1: raise the allowance to cover the full $310,000','Adjust Year 1: raise the allowance by $310,000','Delete the note, with no accounting'],1,'The customer was failing at year-end, so the bankruptcy is a recognized event. 31,000 is already reserved, so the increase is 279,000, not 310,000.'),
 s('Statement [2]',['Keep as written','Reverse the Year 1 impairment and disclose the event','Reverse the impairment with no disclosure','Report the loss in Year 1 OCI'],1,'The storm arose after the balance sheet date. It is disclosed, not recorded, in Year 1.'),
 s('Statement [3]',['Keep the $600,000 accrual and disclose the settlement','Raise the Year 1 accrual to $900,000','Remove the accrual and expense $900,000 in Year 2','Expense the extra $300,000 in Year 2'],1,'The settlement confirms the amount of a Year 1 obligation, so adjust Year 1 by 300,000.'),
 s('Statement [4]',['Keep as written','Remove the date: SEC filers need not disclose it','Change to December 31, Year 1','Change to one year after the balance sheet date'],1,'SEC filers evaluate events through issuance but are not required to disclose the date.'),
 n('Total increase in Year 1 pretax expense from [1] and [3]',310000*.9+300000,'279,000 of credit loss + 300,000 of settlement cost = 579,000. The reversal in [2] is a separate decrease.'),
 r('Which FASB ASC topic covers subsequent events?','ASC 855','ASC 855, Subsequent Events. ASC 855-10-25 covers recognition.','Format: ASC and three digits')]);

T('aud-t1','AUD','aud-9','Document review','Pick the right opinion','You are the manager on five nonissuer audits. For each case, pick the opinion. All amounts are material.',
[['Case notes','|Client|Situation|\n|Alder|Management will not record a needed inventory write-down. Only inventory and cost of sales are affected.|\n|Birch|The firm was hired after the count. Alternative procedures gave enough evidence on inventory.|\n|Cedar|The client will not consolidate a large subsidiary that drives most of the group results.|\n|Dogwood|Accounting records for eight months were destroyed and cannot be rebuilt.|\n|Elm|Substantial doubt about going concern is fully and clearly disclosed.|']],
[s('Alder',['Unmodified','Qualified','Adverse','Disclaimer'],1,'A GAAP departure that is material but confined.'),
 s('Birch',['Unmodified','Qualified','Adverse','Disclaimer'],0,'Alternative procedures removed the scope limitation.'),
 s('Cedar',['Unmodified','Qualified','Adverse','Disclaimer'],2,'Failing to consolidate a dominant subsidiary affects the statements pervasively.'),
 s('Dogwood',['Unmodified','Qualified','Adverse','Disclaimer'],3,'The auditor cannot get evidence and the possible effects are pervasive.'),
 s('Elm',['Unmodified','Qualified','Adverse','Disclaimer'],0,'Disclosure is adequate, so the opinion is not modified. A separate going concern section is added.'),
 s('What must be added to the Alder report?',['An emphasis-of-matter paragraph','A Basis for Qualified Opinion section describing the departure and its effects','A critical audit matter','A restriction on use'],1,'A modified opinion needs a renamed basis section that explains the matter and, if practicable, its dollar effect.')]);

T('aud-t2','AUD','aud-6','Evidence matching','Evaluate an AI-generated schedule','Your client, Novak Freight, used a generative AI tool to read 4,200 customer contracts and produce a schedule of variable discounts. The schedule supports a $1,900,000 contract liability. Performance materiality is $150,000.',
[['Client memo','The tool was set up in October by one analyst. It gives a confidence score for each contract. Contracts under a score of 70 (310 in all) were dropped from the schedule and "will be looked at next year". The prompt was changed twice in December, with no record of the old versions.'],
 ['Your reperformance','You read 60 contracts chosen at random from those **in** the schedule. The tool was right in 57. In 3, it missed a discount tier. Total understated discount in the sample was $2,700. The 3,890 contracts in the schedule have similar values.']],
[s('The dropped contracts mainly threaten which assertion for the liability?',['Existence','Completeness','Rights and obligations','Presentation'],1,'Leaving out 310 contracts may understate the liability.'),
 s('What is the best response to the two undocumented prompt changes?',['Accept them, as the output looks reasonable','Test change controls over the tool, or test the final output directly without relying on them','Ask the tool to describe the changes','Reduce the sample size'],1,'Without evidence of controlled changes, the auditor cannot rely on the process and must test the final output.'),
 n('Projected misstatement of the contracts in the schedule, by difference projection',2700/60*3890,'2,700 / 60 = 45 a contract x 3,890 = 175,050.'),
 s('Compared with performance materiality, the projected misstatement:',['Is lower, so no more work is needed','Is higher, so expand testing and ask management to investigate','Is irrelevant for a random sample','Requires an adverse opinion'],1,'175,050 is above 150,000 before counting the 310 omitted contracts or sampling risk.'),
 s('Who is responsible for the conclusion on the reliability of the schedule?',['The tool vendor','The client analyst','The auditor','The audit committee'],2,'Technology does not shift the auditor\'s responsibility for evidence.'),
 r('Which clarified AU-C section covers audit evidence?','AU-C 500','AU-C 500, Audit Evidence, as revised by SAS 142.','Format: AU-C and three digits')]);

T('aud-t3','AUD','aud-8','Calculation','Evaluate sampling results','An auditor tested controls over disbursements and then the balance of accounts receivable. Complete the evaluation.',
[['Test of controls','Sample size: 120 vouchers. Vouchers without approval: 3. Allowance for sampling risk: 3.6%. Tolerable rate: 6%.'],
 ['Test of details','|Item|Amount|\n|Population book value|$2,400,000|\n|Number of accounts|1,600|\n|Sample size|80|\n|Sample book value|$130,000|\n|Sample audited value|$126,750|\n|Tolerable misstatement|$100,000|']],
[n('Sample deviation rate, in percent',2.5,'3 / 120 = 2.5%.',.01),
 n('Upper deviation rate, in percent',6.1,'2.5% + 3.6% = 6.1%.',.01),
 s('Conclusion on the control',['Rely as planned','Do not rely as planned; raise assessed control risk','Report a material weakness in all cases','Take no action'],1,'6.1% is over the tolerable 6%.'),
 n('Estimated audited value by the ratio method',2400000*126750/130000,'2,400,000 x 126,750/130,000 = 2,340,000.'),
 n('Projected misstatement by the ratio method',60000,'2,400,000 - 2,340,000 = 60,000.'),
 n('Projected misstatement by the difference method',3250/80*1600,'3,250 / 80 x 1,600 = 65,000.'),
 s('Which error risk threatens audit effectiveness in the test of details?',['Incorrect acceptance','Incorrect rejection','Nonresponse','Assessing control risk too high'],0,'Accepting a misstated balance leads to a wrong opinion.')]);

T('reg-t1','REG','reg-8','Tax return','Compute taxable income for a joint return, 2026','Dana and Lee Ruiz, both age 45, file jointly for 2026 with two children aged 9 and 12. Neither is a tipped worker nor paid overtime. Compute each amount.',
[['Income documents','|Item|Amount|\n|Dana, Form W-2 wages|$96,000|\n|Lee, Schedule C net profit|$60,000|\n|Interest on corporate bonds|$2,400|\n|Interest on city bonds|$1,800|\n|Stock sales: long-term loss|($9,000)|\n|Stock sales: short-term gain|$2,000|'],
 ['Payments made','|Item|Amount|\n|State income and property taxes|$14,000|\n|Mortgage interest on $320,000 of acquisition debt|$13,500|\n|Cash to public charities|$6,000|\n|Medical costs, not reimbursed|$7,000|'],
 ['2026 amounts','Joint standard deduction $32,200. State and local tax cap $40,400. Medical floor 7.5% of AGI. Charitable floor 0.5% of AGI.']],
[n('Capital loss deducted this year (enter as a positive number)',3000,'Net loss 7,000, of which 3,000 is allowed. 4,000 is carried forward.'),
 n('Self-employment tax',Math.round(60000*.9235*.153),'60,000 x 0.9235 x 0.153 = 8,478.',2),
 n('Adjusted gross income',96000+60000+2400-3000-4239,'96,000 + 60,000 + 2,400 - 3,000 - half of SE tax 4,239 = 151,161. City bond interest is excluded.',3),
 n('Deductible charitable contribution if itemizing',Math.round(6000-.005*151161),'6,000 - 0.5% x 151,161 = 5,244.',3),
 n('Total itemized deductions',14000+13500+5244,'14,000 + 13,500 + 5,244 = 32,744. Medical costs are under the 11,337 floor.',4),
 s('Should they itemize?',['Yes','No'],0,'32,744 is more than the 32,200 standard deduction.'),
 n('QBI deduction, before any taxable income limit',Math.round((60000-4239)*.2),'QBI = 60,000 - 4,239 = 55,761 x 20% = 11,152.',2),
 n('Child tax credit',4400,'2 x 2,200. Income is far under 400,000.')]);

T('reg-t2','REG','reg-9','Reconciliation','Schedule M-1 for a corporation, 2026','Brightwell Inc., a calendar-year C corporation, has book net income after tax of $812,000. Use the ledger to reach taxable income. Enter each adjustment with a sign: positive if added to book income, negative if subtracted.',
[['Ledger extracts','|Account|Book amount|\n|Federal income tax expense|$214,000|\n|Meals with clients|$24,000|\n|Client entertainment (concert tickets)|$9,000|\n|Interest income, city bonds|$16,000|\n|Life insurance premiums, corporation is beneficiary|$7,000|\n|Depreciation expense|$130,000|\n|Warranty expense accrued|$48,000|\n|Net capital loss|$11,000|'],
 ['Tax notes','Tax depreciation is $205,000. Warranty costs paid were $31,000. No charitable gifts were made. No DRD applies.']],
[n('Federal income tax',214000,'Not deductible, so add it back.'),
 n('Meals and entertainment, combined',12000+9000,'Half of the meals (12,000) and all entertainment (9,000).'),
 n('City bond interest',-16000,'Excluded from gross income.'),
 n('Life insurance premiums',7000,'Not deductible, because the corporation is the beneficiary.'),
 n('Depreciation',130000-205000,'Tax is 75,000 higher than book.'),
 n('Warranty',48000-31000,'Deductible only when paid: add back 17,000.'),
 n('Net capital loss',11000,'Corporations cannot deduct a net capital loss.'),
 n('Taxable income',812000+214000+21000-16000+7000-75000+17000+11000,'The sum is 991,000.'),
 n('Federal income tax at the flat rate',991000*.21,'991,000 x 21% = 208,110.')]);

T('reg-t3','REG','reg-11','Calculation','Track a partner\'s basis','Mina joined the MNO partnership on January 1 for a 30% interest in profits, losses and liabilities. All debt is recourse and shared by those percentages.',
[['Contribution','Mina gave land with an adjusted basis of $70,000 and an FMV of $120,000, subject to a $40,000 mortgage the partnership assumed. The partnership had no other debt then.'],
 ['Year 1 activity','|Item|Partnership total|\n|Ordinary income|$90,000|\n|Tax-exempt interest|$10,000|\n|Charitable gifts|$5,000|\n|Increase in bank debt during the year|$50,000|\n|Cash distributed to Mina|$20,000|']],
[n('Gain Mina recognizes on contribution',0,'Net debt relief of 28,000 is under her 70,000 basis, and section 721 gives nonrecognition.'),
 n('Outside basis right after contribution',70000-40000+.3*40000,'70,000 - 40,000 + 12,000 = 42,000.'),
 n('Partnership\'s basis in the land',70000,'Carryover basis.'),
 n('Increase in basis from Year 1 income items',30000,'30% x (90,000 + 10,000). Tax-exempt income also raises basis.'),
 n('Increase in basis from debt',15000,'30% x 50,000 is treated as a cash contribution.'),
 n('Outside basis at December 31',42000+30000+15000-20000-1500,'42,000 + 30,000 + 15,000 - 20,000 - 1,500 of charity = 65,500.'),
 n('Built-in gain that belongs only to Mina if the land is sold',50000,'120,000 - 70,000 under section 704(c).'),
 r('Which Code section gives nonrecognition on contributions to a partnership?','IRC 721','IRC section 721(a).','Format: IRC and the section number')]);

T('bar-t1','BAR','bar-2','Calculation','Prepare a variance report','Kestrel Cycles made 4,000 frames in May. Compute each variance. Enter favorable variances as positive and unfavorable as negative.',
[['Standard cost card, per frame','|Input|Standard quantity|Standard price|\n|Steel tube|6 pounds|$5.00|\n|Direct labor|1.5 hours|$24.00|\n|Fixed overhead|1.5 hours|$10.00|'],
 ['Actual results, May','|Input|Quantity|Cost|\n|Steel bought and used|25,000 pounds|$121,250|\n|Direct labor|5,800 hours|$142,100|\n|Fixed overhead|-|$63,500|\n\nBudgeted fixed overhead was $66,000, on 6,600 hours.']],
[n('Material price variance',(5-121250/25000)*25000,'Actual price 4.85. (5.00 - 4.85) x 25,000 = 3,750 favorable.'),
 n('Material usage variance',(24000-25000)*5,'Allowed 24,000 pounds. 1,000 extra x 5 = 5,000 unfavorable.'),
 n('Labor rate variance',(24-24.5)*5800,'Actual rate 24.50. 0.50 x 5,800 = 2,900 unfavorable.'),
 n('Labor efficiency variance',(6000-5800)*24,'200 hours saved x 24 = 4,800 favorable.'),
 n('Fixed overhead budget (spending) variance',66000-63500,'2,500 favorable.'),
 n('Fixed overhead volume variance',6000*10-66000,'Applied 60,000 against a 66,000 budget = 6,000 unfavorable.'),
 s('The mix of a favorable price and unfavorable usage variance for steel suggests what to look at first?',['Cheaper, lower-quality steel causing waste','A rise in customer demand','An error in fixed overhead','A pay increase'],0,'A lower price with more waste is the usual sign of poorer material.')]);

T('bar-t2','BAR','bar-4','Consolidation','Consolidate at the acquisition date','On July 1, Pell Corp. acquired 80% of Sorrel Inc. for $2,400,000 in cash. The fair value of the noncontrolling interest was $560,000.',
[['Sorrel at July 1','|Item|Book value|Fair value|\n|Cash and receivables|$300,000|$300,000|\n|Inventory|400,000|450,000|\n|Equipment, 10 years left|900,000|1,100,000|\n|Customer list, not recorded, 5 years|0|350,000|\n|Liabilities|(250,000)|(250,000)|'],
 ['Other facts','Pell paid $75,000 to its lawyers and $20,000 to register stock for an unrelated plan. Sorrel sold all of the July 1 inventory by year-end. Sorrel earned $260,000 on its own books from July 1 to December 31.']],
[n('Fair value of identifiable net assets',300000+450000+1100000+350000-250000,'The sum is 1,950,000, including the unrecorded customer list.'),
 n('Goodwill',2400000+560000-1950000,'2,400,000 + 560,000 - 1,950,000 = 1,010,000.'),
 n('Acquisition cost expensed from the legal fees',75000,'Acquisition-related costs are expensed as incurred.'),
 n('Extra cost of goods sold in consolidation by year-end',50000,'The inventory step-up goes to cost of sales when sold.'),
 n('Extra depreciation and amortization, July to December',200000/10/2+350000/5/2,'Equipment 10,000 + customer list 35,000 = 45,000 for six months.'),
 n('Noncontrolling interest in net income',(260000-50000-45000)*.2,'(260,000 - 95,000) x 20% = 33,000.')]);

T('bar-t3','BAR','bar-8','Reconciliation','Reconcile fund balance to net position','The City of Marlow reports total governmental fund balances of $6,200,000 at June 30. Find net position of governmental activities.',
[['Information from the finance director','|Item|Amount|\n|Capital assets, cost|$48,000,000|\n|Accumulated depreciation|$17,500,000|\n|General obligation bonds payable|$21,000,000|\n|Accrued interest on bonds|$260,000|\n|Compensated absences, long-term|$940,000|\n|Net pension liability|$5,300,000|\n|Property taxes earned but unavailable|$410,000|\n|Net position of the motor pool (internal service fund, serves governmental departments)|$780,000|\n|Net position of the water fund (enterprise)|$9,900,000|']],
[n('Adjustment for capital assets',30500000,'48,000,000 - 17,500,000. Funds do not report them.'),
 n('Adjustment for long-term liabilities, including accrued interest (enter as negative)',-(21000000+260000+940000+5300000),'The total is 27,500,000.'),
 n('Adjustment for unavailable revenue',410000,'It is revenue already under full accrual.'),
 n('Adjustment for the motor pool',780000,'Internal service funds that serve governmental departments fold into governmental activities.'),
 n('Adjustment for the water fund',0,'Enterprise funds are business-type activities.'),
 n('Net position of governmental activities',6200000+30500000-27500000+410000+780000,'The total is 10,390,000.')]);

T('isc-t1','ISC','isc-3','Data query','Find exceptions with SQL','You test purchasing at Larkin Foods with two tables. Pick the query part or result that fits each test.',
[['VENDORS','|vendor_id|name|status|\n|V1|Acme Dairy|Active|\n|V2|Birch Farms|Active|\n|V3|Cole Oils|Inactive|'],
 ['PAYMENTS','|pay_id|vendor_id|amount|approver|\n|1|V1|4,000|Kim|\n|2|V2|12,500|Kim|\n|3|V3|3,200|Lou|\n|4|V9|7,700|Lou|\n|5|V1|9,000|NULL|\n|6|V2|12,500|Kim|']],
[s('Which join finds payments to vendors not on the master file?',['PAYMENTS LEFT JOIN VENDORS ... WHERE VENDORS.vendor_id IS NULL','PAYMENTS INNER JOIN VENDORS','VENDORS LEFT JOIN PAYMENTS ... WHERE PAYMENTS.pay_id IS NULL','PAYMENTS CROSS JOIN VENDORS'],0,'Keep all payments and look for no match. The third option finds vendors with no payments.'),
 n('How many payments does that query return?',1,'Only payment 4, to V9.',0),
 n('Total paid to inactive vendors',3200,'Payment 3, to V3.'),
 s('Which clause finds vendors paid more than $10,000 in total?',['WHERE SUM(amount) > 10000','GROUP BY vendor_id HAVING SUM(amount) > 10000','ORDER BY amount DESC','WHERE amount > 10000'],1,'A condition on a total goes in HAVING.'),
 n('How many vendors does it return?',2,'V1: 13,000. V2: 25,000.',0),
 s('Payments 2 and 6 are an example of what?',['A possible duplicate payment','A segregation of duties conflict','An unapproved payment','A cutoff error'],0,'Same vendor, amount and approver.'),
 n('What does COUNT(approver) return for PAYMENTS?',5,'COUNT(column) skips the null in payment 5.',0)]);

T('isc-t2','ISC','isc-7','Document review','Read a SOC report as a user auditor','You audit Fenwick Corp. for the year ended December 31. Fenwick uses PayRight for payroll. Decide how each part of PayRight\'s report affects your audit.',
[['Report extract','**Type:** SOC 1 Type 2. **Period:** October 1 of last year to September 30 of this year.\n\n**Subservice organization:** CloudHost runs the data center. The carve-out method is used.\n\n**Opinion:** Qualified. "Controls over access to change pay rates did not operate effectively from February 1 to April 30."\n\n**User entity controls assumed:** user entities approve new employees; user entities review the payroll register each pay period.'],
 ['Fenwick notes','HR approves new employees in writing. The payroll manager says she reviews the register "when there is time". Payroll cost is $18,000,000, against materiality of $400,000.']],
[s('Does the report type give evidence of operating effectiveness?',['Yes','No'],0,'Type 2 includes tests of operation over a period.'),
 n('How many months of Fenwick\'s year are not covered?',3,'October, November and December.',0),
 s('What is the best response to the uncovered period?',['Ignore it','Get a bridge letter and inquire about changes, then decide on more tests','Issue a disclaimer','Ask for a SOC 3 report'],1,'Consider the risk and length of the gap, then add evidence. A SOC 3 is not about financial reporting.'),
 s('What does the qualification mean for your audit?',['Nothing, as only an adverse opinion matters','Evaluate its effect and add procedures on pay rate changes from February to April','Withdraw from the audit','Qualify the opinion on Fenwick'],1,'The exception touches payroll accuracy. More substantive work, such as testing pay rate changes, can respond to it.'),
 s('Which finding is a problem in Fenwick\'s own controls?',['New employee approval','Register review not done consistently','CloudHost\'s data center','The report period'],1,'It is a complementary user entity control that is not operating reliably.'),
 s('How should CloudHost\'s controls be treated?',['As tested by PayRight\'s auditor','As not tested in this report; consider if they matter and get evidence','As Fenwick\'s own controls','As covered by the user entity controls'],1,'Under carve-out, the subservice organization\'s controls are outside the report.')]);

T('isc-t3','ISC','isc-6','Case study','Respond to a ransomware attack','Sable Health, an SEC registrant and HIPAA covered entity, had an attack. Use the timeline to answer.',
[['Timeline','|When|What|\n|Mon June 1, 02:00|Last good backup of the patient database finished|\n|Mon June 1, 09:30|A worker opens a file from a false invoice email|\n|Mon June 1, 14:00|Files are encrypted; the database goes down|\n|Mon June 1, 14:20|Security isolates the affected network segment|\n|Tue June 2, 08:00|Database restored from backup|\n|Thu June 4|Forensics: records of 2,300 patients were copied|\n|Mon June 8|Management concludes that the incident is material|'],
 ['Policy','Patient database: RTO 12 hours, RPO 8 hours.']],
[n('Hours of data lost at the time of the outage',12,'From 02:00 to 14:00.',0),
 s('Was the RPO met?',['Yes','No'],1,'12 hours lost against 8 allowed. Backups must run at least every 8 hours.'),
 n('Hours of downtime',18,'From 14:00 Monday to 08:00 Tuesday.',0),
 s('Was the RTO met?',['Yes','No'],1,'18 hours against 12.'),
 s('What did security do at 14:20?',['Containment','Eradication','Recovery','Post-incident activity'],0,'Isolating the segment limits the spread.'),
 s('When is Form 8-K, Item 1.05, due?',['Friday June 5','Friday June 12','Monday July 6','Within 60 days of June 1'],1,'Four business days after the materiality decision on Monday June 8.'),
 s('Who must be told under HIPAA?',['The affected individuals only','Individuals, HHS and, if over 500 in one state are affected, the media, within 60 days','No one, as the data was restored','Only the SEC'],1,'With 500 or more affected, HHS is told at the same time as individuals. Media notice applies to more than 500 residents of one state.')]);

T('tcp-t1','TCP','tcp-2','Calculation','Work through the loss limits','Omar, single, owns three activities in 2026. His only other income is $310,000 of salary and $18,000 of interest and dividends. Find what he can deduct.',
[['Activities','|Activity|His share of income or loss|Basis|At-risk|Participation|\n|A: limited partnership, equipment leasing|($60,000)|$45,000|$38,000|None|\n|B: limited partnership, storage units|$22,000|$90,000|$90,000|None|\n|C: S corporation, bakery|($25,000)|$70,000|$70,000|900 hours|'],
 ['Rates','Net investment income tax 3.8%. Threshold $200,000 for single filers. Excess business loss threshold $256,000.']],
[n('Activity A: loss suspended by basis',15000,'60,000 - 45,000.'),
 n('Activity A: loss suspended by at-risk',7000,'45,000 - 38,000.'),
 n('Activity A: loss that reaches the passive test',38000,'The lowest of the first two limits.'),
 n('Activity A: loss deductible this year',22000,'Limited to passive income from B.'),
 n('Activity A: loss suspended as passive',16000,'38,000 - 22,000.'),
 n('Activity C: loss deductible this year',25000,'He materially participates with 900 hours, basis is enough and the loss is under the excess business loss threshold.'),
 n('Net investment income tax (B\'s income is offset by A)',18000*.038,'NII is 18,000, lower than MAGI of 303,000 - 200,000. 18,000 x 3.8% = 684.')]);

T('tcp-t2','TCP','tcp-3','Planning memo','Plan gifts for a family, 2026','Ruth, a widow aged 78, has an estate of $9,000,000 and made no taxable gifts before. She wants to help her grandson Eli, and her favorite charity. Advise her.',
[['Assets she may use','|Asset|Basis|FMV|Held|\n|Cash|$400,000|$400,000|-|\n|Tech stock|$15,000|$110,000|11 years|\n|Energy stock|$80,000|$52,000|6 years|\n|Traditional IRA|$0|$900,000|-|'],
 ['Plans for 2026','Pay Eli\'s college $44,000 of tuition directly. Give Eli $35,000 in cash. Give the charity about $50,000. Ruth takes the standard deduction and must take an RMD of $41,000.']],
[n('Taxable gift from the cash to Eli',35000-19000,'The annual exclusion is 19,000.'),
 n('Taxable gift from the tuition',0,'Direct tuition payments are not gifts.'),
 s('Must Ruth file Form 709?',['Yes, because a gift is over the annual exclusion','No, because no tax is due'],0,'A return is due although the lifetime exclusion covers the tax.'),
 n('Gift tax due',0,'Her 15,000,000 basic exclusion covers it.'),
 s('What is the best way to fund the charity?',['Cash from savings','A qualified charitable distribution from the IRA, which also counts toward the RMD','The energy stock','A gift from Eli'],1,'She is over 70 1/2. A QCD keeps the income out of AGI, which beats a deduction she would not itemize.'),
 s('What should she do with the energy stock?',['Give it to Eli now','Sell it, use the loss, then give cash','Hold it until death','Give it to charity'],1,'A gift or death would waste the 28,000 loss.'),
 s('If Eli will sell the tech stock at once, which plan gives the family the lowest income tax?',['Give it to him now','Leave it to him at death','Sell it now and give cash'],1,'At death the basis steps up to FMV. The estate is under the exclusion, so there is no estate tax cost.')]);

T('tcp-t3','TCP','tcp-7','Calculation','Installment sale with recapture','In 2026 Vera sold a warehouse machine line and land together. Compute the parts of the sale. Vera is not a dealer and the buyer is unrelated.',
[['Sale terms','|Asset|Price|Original cost|Depreciation taken|\n|Machine line|$180,000|$240,000|$150,000|\n|Land|$320,000|$200,000|-|\n\nFor each asset, the buyer paid 25% at closing in 2026. The rest is due in equal parts in 2027, 2028 and 2029, with market interest.']],
[n('Total gain on the machines',180000-90000,'Adjusted basis 90,000.'),
 n('Machine gain recognized in 2026',90000,'All of the gain is section 1245 recapture (150,000 of depreciation), which is recognized at once.'),
 n('Total gain on the land',120000,'320,000 - 200,000.'),
 n('Gross profit percentage on the land, in percent',37.5,'120,000 / 320,000.',.01),
 n('Land gain recognized in 2026',30000,'80,000 received x 37.5%.'),
 n('Land gain recognized in 2027',30000,'80,000 received x 37.5%.'),
 s('What is the character of the land gain if it was used in Vera\'s business for 6 years?',['Section 1231','Ordinary under section 1245','Short-term capital','Section 1239 ordinary'],0,'Land has no depreciation to recapture, and business land held over one year is section 1231 property.'),
 r('Which Code section covers the installment method?','IRC 453','IRC section 453.','Format: IRC and the section number')]);
}
