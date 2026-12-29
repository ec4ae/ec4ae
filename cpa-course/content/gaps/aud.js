/* AUD: topics in the 2027 blueprint that needed more room. Same format as the lessons. */
COURSE.add('AUD',String.raw`
#+ aud-1
## Blueprint focus: employee benefit plan audits (Department of Labor)
The Department of Labor has its own independence rules for auditors of **employee benefit plans** under ERISA. A CPA who follows only the AICPA Code can still break them.
| Not independent if the firm or a member | Example |
| Has a direct, or material indirect, financial interest in the plan or its **sponsor** | An audit partner owns shares of the employer |
| Is a promoter, underwriter, investment advisor, voting trustee, director, officer or employee of the plan or sponsor | A partner sits on the sponsor's board |
| Keeps the **financial records** of the plan | The firm posts the plan's ledger |
* An **actuary** at the same firm may serve the plan without harming independence.
* Most plans with **100 or more** participants with account balances need an audit. Management can choose a **section 103(a)(3)(C)** audit, where a bank or insurer certifies the investment information. The auditor still gives a two-part opinion.
## Blueprint focus: skepticism and the traps in your own head
| Bias | What it sounds like |
| Confirmation | "This supports what I expected, so I'm done" |
| Anchoring | "Management said 5%, so 5.2% must be right" |
| Availability | "Last year's error was in inventory, so look there" |
| Overconfidence | "I know this client" |
| Automation | "The system printed it, so it's correct" |
| Groupthink | "Everyone on the team agrees" |
* **Threats** that weaken skepticism: tight deadlines, fee pressure, long client ties, and being rewarded for finishing on budget.
* **Fixes**: look for evidence that disagrees, write down your own expectation first, ask someone outside the team, rotate staff.
## Blueprint focus: client data and AI tools
The confidentiality rule still applies when a tool is **automated** or run by a **third party**. Before client data goes into an AI tool: get the client's **specific consent**, or have a contract that binds the provider to keep it secret, and check whether the provider may keep or learn from the data.
? An audit firm keeps the general ledger of a 401(k) plan and is asked to audit the plan. Under Department of Labor rules the firm is:
+ Not independent, since it keeps the plan's financial records
- Independent, if the plan administrator takes responsibility
- Independent, if different staff do the two jobs
- Independent, if the fee is immaterial
= The Department of Labor rule has no safeguard for keeping the plan's records. It ends independence.
? Which relationship would NOT by itself impair independence under Department of Labor rules for a plan audit?
+ An actuary in the firm provides services to the plan
- A partner is a director of the plan sponsor
- The firm owns stock of the plan sponsor
- A member is a voting trustee of the plan
= The rules specifically allow an actuary associated with the firm to serve the plan. The others are named as impairments.
? A senior gathers three documents that agree with management's estimate and ignores two that do not. Which bias is this?
+ Confirmation bias
- Anchoring bias
- Availability bias
- Overconfidence bias
= Confirmation bias means seeking or favoring evidence that supports what you already believe.
? An auditor starts from management's number for warranty cost and only nudges it slightly, though independent data points far away. What is the impediment?
+ Anchoring
- Automation bias
- Familiarity with the industry
- Groupthink
= Anchoring gives too much weight to the first number seen. Building your own expectation first is the cure.
? A CPA wants to paste a client's payroll file into a public AI chat tool to summarize it. What should the CPA do first?
+ Get the client's specific consent or confirm the provider is contractually bound to keep it confidential
- Nothing, because software is not a person
- Tell the client afterward in the engagement letter for next year
- Delete the company name and keep the employee details
= The confidentiality rule covers third-party tools. Sharing without consent or a binding agreement can breach it.
% DOL rule: firm keeps the plan's books? :: Not independent, no safeguards
% Bias of trusting whatever a system prints :: Automation bias
% ERISA section 103(a)(3)(C) audit :: A qualified institution certifies investment information, and the auditor gives a two-part opinion

#+ aud-2
## Blueprint focus: when the client wants less
Partway through an audit, a client asks to switch to a **review** or **compilation**. Ask why.
| Reason | Acceptable? |
| The need changed, for example the bank no longer asks for an audit | Yes |
| They misunderstood what an audit is | Yes |
| The auditor found a problem and management wants to hide it | **No** |
| Management blocks evidence, whatever the cause | Consider very carefully; usually no |
* If the change is justified, issue the new report and **do not mention** the first engagement or the work done.
* If it is not justified and the client will not let you go on, **withdraw** and consider whether to tell others.
## Blueprint focus: planning papers
* The **overall strategy** sets scope, timing and direction. The **engagement plan** lists the procedures. Update both when things change.
* To draft a plan from last year's: carry forward procedures that still fit, add ones for new accounts, new systems and changed risks, and drop those with no purpose.
* **Client assistance list**: what you need, from whom, by what date, and in what format.
* **Time budget**: compare with last year's actual hours, and adjust for changes. A budget is a guide. It is never a reason to skip a step.
? Midway through an audit the client's bank drops its demand for audited statements. The client asks for a review instead. The auditor should:
+ Consider the change reasonable and, if agreed, issue a review report with no mention of the audit
- Refuse, since an audit can never be changed
- Issue a review report explaining the audit work done
- Issue a disclaimer of opinion
= A real change in the need for the service is an acceptable reason. The new report does not refer to the original engagement.
? A client asks to step down from an audit to a compilation just after the auditor asks for support for a large sale. The best response is to:
+ Treat it as likely unjustified, and consider withdrawing if not allowed to finish
- Accept, since a client chooses its service
- Accept, and mention the sale in the compilation report
- Finish the audit without telling the client
= A change that seems meant to avoid a finding is not acceptable.
? A new ERP system went live in July. When the team rolls last year's plan forward, what should it do?
+ Add procedures for data conversion and for controls in both the old and the new system
- Use the same plan, since the accounts are the same
- Test only the new system
- Skip control work and cut the time budget
= Transactions ran through two systems, and balances were moved between them. The plan must follow the changed risks.
% Report after an accepted change from audit to review :: A review report, with no mention of the audit

#+ aud-4
## Blueprint focus: walkthroughs and automated controls
A **walkthrough** follows one transaction from start to ledger. At each step ask: what do you do, what do you look at, what happens when it goes wrong? Talk to the person who does the job, not only the manager.
| Control | Type | How to test |
| System blocks payment unless order, receipt and invoice match | Automated | Try **one** mismatch, and check general IT controls |
| Manager reviews the exception list weekly | Manual, relies on a report | Sample weeks, and test that the **report is complete** |
| Bank reconciliation | Manual, detective | Reperform several |
* An automated control works the same way each time, as long as **general controls** hold: access, change control and operations.
* **SOC 1** covers controls that matter to the user's **financial reporting**. **SOC 2** covers security and related topics. For an audit of the financial statements, look for a **SOC 1 Type 2**.
$ The SOC 1 Type 2 report covers January 1 to September 30. The client's year ends December 31. // Gap: three months. Ask management and the service organization about changes, and test the client's own controls for that time (**bridge letter** alone is weak evidence)
? General IT controls over program changes are found to be ineffective. What is the main effect on the audit?
+ The auditor cannot rely on automated controls simply because they worked once
- Substantive tests are no longer needed
- The auditor must issue an adverse opinion on the financial statements
- Only the IT department's costs are affected
= Automated controls may have been changed without approval. Testing them once no longer supports the whole period.
? An auditor of a company that outsources payroll needs evidence that the processor's controls worked all year. Which report helps most?
+ SOC 1 Type 2
- SOC 1 Type 1
- SOC 2 Type 1
- SOC 3
= SOC 1 deals with financial reporting. Type 2 covers operation over a period.
? A payroll processor's SOC 1 Type 2 report ends on September 30, and the client's year ends on December 31. What should the auditor do?
+ Ask about changes in the last three months and get more evidence for that time
- Rely on the report for the full year without more work
- Ignore the report, since it does not reach year-end
- Issue a qualified opinion
= The gap must be covered by inquiry and other evidence, based on its length and the risk.
? During a walkthrough an employee says that the approval step is skipped when the supervisor is out. This tells the auditor that:
+ The control may not be operating as designed, so its effect on risk must be assessed
- Internal control is always ineffective
- The walkthrough failed and must be repeated by someone else
- The control is a general IT control
= The walkthrough did its job. It found a difference between the documented and real process.
% One test of an automated control is enough if... :: General IT controls (access, change, operations) are effective

#+ aud-5
## Blueprint focus: laws, regulations and executive transactions
| Kind of law | Example | Auditor's duty |
| **Direct** effect on amounts | Tax law, pension law | Get sufficient evidence of compliance |
| **Fundamental, indirect** | Operating license, environmental rules | Ask management, read letters from regulators |
* **Related parties and executive officers**: compare the list of known parties with contracts, board minutes, large or odd entries near year-end, and loans at strange interest rates. Read officers' pay agreements.
* A **significant unusual transaction** needs a business reason. Ask: why this, why now, why this price?
* The **Sarbanes-Oxley Act** for issuers: chief executive and chief financial officers **certify** reports (section 302), management reports on internal control (404), most personal loans to executives are banned (402), and the **audit committee** hires and oversees the auditor (301).
? For laws that do not directly affect the financial statements but are fundamental to operations, the auditor should at least:
+ Ask management about compliance and inspect letters from regulators
- Test compliance with every such law in detail
- Obtain a legal opinion on each one
- Do nothing unless fraud is suspected
= These limited procedures can reveal noncompliance that has a material effect, such as losing a license.
? Which step best helps an issuer's auditor find undisclosed transactions with executive officers?
+ Reading employment agreements and expense claims, and comparing them with the ledger
- Confirming receivables with large customers
- Recalculating depreciation
- Counting inventory at year-end
= Work on executive pay and relationships can show arrangements that management has not listed.
? Under the Sarbanes-Oxley Act, who must certify an issuer's annual report to the SEC?
+ The chief executive and chief financial officers
- The external auditor and the board chair
- The audit committee members
- The controller and the internal auditor
= Section 302 puts the certification on the principal executive and financial officers.
% SOX section 402 :: Bans most personal loans to directors and executive officers
% Two groups of laws for an auditor :: Direct effect: obtain evidence. Indirect but fundamental: inquire and read regulator letters

#+ aud-6
## Blueprint focus: how data is measured
| Scale | Meaning | Example | What you may do |
| **Nominal** | Names only | Region, vendor type | Count |
| **Ordinal** | Order, but unequal gaps | Risk low, medium, high | Rank |
| **Interval** | Equal gaps, no true zero | Temperature, calendar date | Add and subtract |
| **Ratio** | Equal gaps and a true zero | Dollars, units | All math, including "twice as much" |
* **Discrete**: counted in whole steps (invoices). **Continuous**: any value (weight, time).
~ **NOIR**: **N**ominal, **O**rdinal, **I**nterval, **R**atio. Each one does more than the last.
## Blueprint focus: asking for data, and cleaning it
1. Decide what question you must answer.
2. List the **fields**, the **dates** and the **filters** needed. Name the system and table.
3. Get the file with its **row count and control total**, and the **query** used.
4. **Check** that it is complete before you use it. Then clean: fix formats, remove real duplicates, handle blanks, split or join fields.
5. Keep the original file untouched. Write down each change.
* A **primary key** marks each row once. A **foreign key** points to another table. Joining on the wrong key makes duplicates or drops rows.
## Blueprint focus: is the population complete?
**Test the data before you analyze it.** A beautiful chart of incomplete data proves nothing.
$ You get the year's invoices and cash receipts to analyze receivables. // Opening ledger balance $2,000,000 + invoices 18,000,000 - receipts 17,400,000 - write-offs 100,000 = **2,500,000** // Ledger says 2,500,000: the file supports completeness. If it said 2,900,000, find the missing 400,000 first
| Data set | Agree it to |
| Sales invoices and receipts | A **rollforward** from last year's audited balance to this year's ledger |
| Employee expense claims | Total travel expense in the ledger |
| Payroll file | Payroll expense and tax filings |
| Inventory listing | The inventory control account |
## Blueprint focus: finding the outlier in a chart
Look for the line that does not behave like the others, then ask what story would explain it.
| What the chart shows | What it may mean |
| Customer's sales fall while days to collect rise past terms | **May not pay**: allowance too low |
| One customer's sales jump every fourth quarter, though its industry is shrinking | **Possible false or early sales**, above all if bonuses depend on sales |
| A salesperson's travel cost rises while that person's sales fall | **Possible false expense claims** |
| Entries posted at 2 am or just under an approval limit | Override or splitting |
$ An outlier is a reason to look, not proof. // Next step: **inspect supporting documents**. For sales: contract, order, shipping papers, later cash receipts. For expenses: receipts, dates and business purpose
! Asking the person who may have done it is weak evidence. So is redoing the chart. Go to documents, best of all from outside.
? A field records customer satisfaction as poor, fair, good or excellent. Which scale is it?
+ Ordinal
- Nominal
- Interval
- Ratio
= The values have an order, but the gaps between them are not equal or known.
? Which field is measured on a ratio scale?
+ Invoice amount in dollars
- Zip code
- Credit rating of A, B or C
- Temperature in Fahrenheit
= Dollars have equal gaps and a true zero, so "twice as much" makes sense.
? An analyst calculates the average of vendor type codes, where 1 = goods, 2 = services and 3 = rent. What is wrong?
+ The codes are nominal, so an average has no meaning
- The codes are ordinal, so only the median works
- The codes should be sorted first
- Nothing, since the codes are numbers
= The numbers are only labels. They can be counted but not averaged.
? Before running analytics on a file of the year's invoices and receipts, what best tests that the receivables data is complete?
+ Roll forward from last year's audited balance using the file, and compare with the general ledger
- Sort the file by customer name
- Ask the controller whether it is complete
- Compare the file with last year's file
= A rollforward uses independent start and end points. If records are missing, it will not reach the ledger balance.
? Opening receivables were $1,200,000. A data file shows billings of $9,500,000 and collections of $9,100,000, with no write-offs. The ledger shows $1,850,000. What should the auditor conclude?
+ $250,000 is unexplained, so the data must be fixed before it is used
- The file is complete, and analysis may begin
- Receivables are overstated by $650,000
- The allowance should rise by $250,000
= 1,200,000 + 9,500,000 - 9,100,000 = 1,600,000. The ledger is 250,000 higher.
? Charts show that sales to one customer fell each quarter while its days in receivables rose from 32 to 95, on 30-day terms. Which risk is highest?
+ The allowance for that customer is too low
- Sales to that customer are understated
- Inventory is overstated
- Accounts payable is incomplete
= Slower payment and falling orders point to trouble paying. That is a valuation risk.
? Sales managers earn a bonus on yearly sales. One customer's purchases triple every December, while its industry is in decline. What should the auditor do next?
+ Inspect contracts, shipping papers and later receipts for the December sales
- Ask the sales manager to explain, and accept the answer
- Raise the allowance for that customer
- Remove the customer from the population
= The pattern suggests false or early revenue. Documents, above all outside ones, give the best evidence.
? Which salesperson's pattern most needs follow-up?
+ Travel claims up 60% while sales fell 25%
- Travel claims up 20% while sales rose 22%
- Travel claims down 10% while sales fell 8%
- Travel claims flat while sales rose 5%
= Travel and sales should move together. An inverse pattern is the outlier.
? A client's analyst gives the auditor a report made with an AI tool. What should the auditor do to rely on it?
+ Trace the data to its source, check the query or prompt used, and recheck key results
- Accept it, since AI has no bias
- Ask the tool whether the report is accurate
- Reject all AI output as evidence
= Technology output can be evidence, but its completeness, accuracy and authenticity must be tested like any other.
? Why does an auditor ask for the query used to produce a listing?
+ A filter could have left out records that belong in the population
- To learn who has a database license
- To see how long the query ran
- To confirm the client's writing style
= Search criteria decide what is included. A wrong filter makes a listing incomplete without any visible sign.
% NOIR :: Nominal, ordinal, interval, ratio
% Test before using a data set :: Completeness: tie it to the ledger or roll it forward
% Best next step after a chart shows an outlier :: Inspect supporting documents
% Sales down, days to collect up :: Risk that the customer cannot pay

#+ aud-7
## Blueprint focus: confirmations today
* Requests may go on paper, by **email**, or through an electronic **intermediary**. The auditor keeps control: check that the address is right and that the intermediary's own controls can be trusted (often through a SOC report).
| Reply | What to do |
| Agrees | Done, if the source is reliable |
| Exception | Find out why: timing, error or fraud |
| No reply | Follow up, then do **alternative procedures**: later cash receipts, shipping papers |
| Incomplete, or oral only | Not a confirmation yet. Ask for a written reply |
* Under PCAOB AS 2310, confirm **cash** and **receivables**, or get other direct outside evidence for receivables if confirming would not work.
* A **negative** request gives weak evidence. Use it only with low risk, many small balances, low expected exceptions, and no reason to think people will ignore it.
## Blueprint focus: inventory, estimates and lawsuits
* **Inventory held by others**: confirm with the custodian. If it matters, also visit, or get a report on the warehouse's controls. Look for goods pledged as security.
* **Condition**: during the count look for dust, damage and old dates. Those are signs for the write-down test.
* **Securities at fair value**: find the level (1, 2 or 3). Compare Level 1 to published prices. For others, understand how the pricing service gets its price, test the assumptions, or build your own range.
* **Lawsuits**: ask management, read **minutes** and legal bills, then send the letter to the lawyer. A lawyer's refusal to answer is a **scope limitation**.
* **Interviews**: ask open questions first, then narrow. Good follow-ups: "How do you know?", "Can you show me?", "What happens when that person is away?"
? A customer does not reply to a second positive confirmation request. What is the best alternative procedure for the receivable?
+ Inspect cash received after year-end and match it to the invoices
- Send a negative request
- Ask the sales manager if the balance is right
- Assume that the balance is correct
= Later payment is strong evidence that the receivable existed. Shipping documents help for unpaid items.
? A customer phones the auditor to agree a balance but will not write. How should the auditor treat it?
+ It is not a confirmation, so ask for a written reply or do alternative procedures
- It is a confirmation, since it came straight from the customer
- It is an exception that must be projected
- It proves that the balance is wrong
= A confirmation is a direct written response, on paper or in electronic form.
? A client keeps 35% of its inventory in an outside warehouse. What should the auditor do first?
+ Confirm the quantity and condition directly with the warehouse
- Rely on the client's shipping list
- Leave it out of the scope
- Ask the client to bring it all back before the count
= Direct confirmation comes first. With material amounts, add a visit or a report on the warehouse's controls.
? Management uses an outside pricing service for bonds that rarely trade. What should the auditor do?
+ Understand the method and inputs, and test them or build an independent estimate
- Accept the price, since the service is independent
- Value the bonds at cost
- Ask management to classify them as Level 1
= Prices for thinly traded securities depend on assumptions. The auditor needs evidence about those.
? A client's lawyer refuses to respond to the letter of inquiry about a large lawsuit. This is:
+ A scope limitation that may lead to a qualified opinion or a disclaimer
- A sign that the case is weak, so no work is needed
- A reason for an adverse opinion
- A subsequent event
= Without the lawyer's reply, the auditor may lack sufficient evidence.
? An employee says that "someone in accounting" approves credits. What is the best follow-up?
+ Who approves them, and can you show me a recent example?
- Is that control effective?
- So the credits are always approved, right?
- Would you like to add anything for the file?
= A good follow-up asks for a name and evidence, and does not suggest an answer.
? In a search for lawsuits, which document is most useful?
+ Minutes of board meetings and invoices from law firms
- Payroll tax filings
- The fixed asset register
- The credit policy
= Boards discuss claims, and lawyers bill for them. Both can show matters that management did not mention.
% No reply to a second confirmation request :: Alternative procedures: later cash receipts, shipping papers
% Lawyer refuses to reply :: Scope limitation

#+ aud-8
? An auditor wants to know how often purchase orders lack approval. Which sampling method fits?
+ Attributes sampling
- Variables sampling
- Difference estimation
- Mean-per-unit estimation
= Attributes sampling estimates a rate of deviation: yes or no for each item. It suits tests of controls.
? An auditor wants to estimate the total dollar misstatement in inventory pricing. Which method fits?
+ Variables sampling
- Attributes sampling
- Discovery sampling
- Stop-or-go sampling
= Variables sampling measures amounts. The other three measure how often something happens.
? To test that all shipments were billed, from which population should the sample be drawn?
+ Shipping documents
- Sales invoices
- The receivables ledger
- Cash receipts
= A missing invoice can only be found by starting from the shipment. This tests completeness.

#+ aud-9
## Blueprint focus: other reports around the audit
| Item | Auditor's work | Report |
| **Other information** in an annual report | **Read** it and compare with the statements and what you know | Separate section. No opinion on it |
| **Supplementary information** | Audit work tied to the statements | Opinion "in relation to the statements **as a whole**" |
| **Required** supplementary information | Limited: ask, compare | No opinion. Say if it is missing |
| **Tax, cash, regulatory or contract basis** | Full audit | Emphasis paragraph names the **basis**. Regulatory and contract basis reports also limit who may use them, with an exception for general-use regulatory reports |
* **Consistency**: a justified change in **accounting principle**, or the correction of a **material misstatement** in past statements, needs an emphasis (explanatory) paragraph if material. A change in **estimate** does not. A change in classification usually does not, unless it corrects an error.
* **Compliance with a contract**, such as loan covenants, during an audit: give **negative assurance** ("nothing came to our attention"), only if no noncompliance was found and the opinion was not adverse or a disclaimer. Limit the use of the report.
* **Group audits**: the lead auditor may take responsibility for the other firm's work, or **refer** to it. Referring shows divided responsibility. It is **not** a qualification.
? An annual report's chairman letter says that sales rose 20%. The audited statements show 12%. What should the auditor do first?
+ Ask management to correct the letter
- Issue an adverse opinion
- Ignore it, since the letter is not audited
- Add the 20% figure to the notes
= The auditor reads other information for material inconsistencies. If management refuses, the auditor describes it in the report or takes stronger steps.
? What does an auditor say about supplementary information it was engaged to report on?
+ Whether it is fairly stated in relation to the financial statements as a whole
- Whether it is fairly stated on its own
- That nothing came to its attention
- Nothing, since it is never audited
= The opinion is tied to the statements as a whole, using the same materiality.
? A company prepares statements on the income tax basis. The auditor's report should:
+ Include an emphasis paragraph that names the basis and says it differs from GAAP
- Be an adverse opinion
- Be limited to use by the IRS
- Omit the opinion
= Tax-basis statements may be fairly presented on that basis. The paragraph alerts readers. No limit on use is needed.
? Which change needs an emphasis or explanatory paragraph on consistency, if material?
+ Switching from LIFO to FIFO
- Changing a machine's useful life
- Changing the estimate of bad debts
- Buying a new subsidiary
= LIFO to FIFO is a change in principle. Changes in estimate and new events do not affect consistency.
? During an audit, no violation of a loan covenant was found, and the opinion is unmodified. How may the auditor report on covenant compliance?
+ Negative assurance, with the use of the report limited
- Positive assurance for general use
- An opinion that all contracts are followed
- No report is ever allowed
= Compliance reports tied to an audit say that nothing came to the auditor's attention, and are for named users.
? A group auditor's report states that another firm audited a subsidiary with 15% of total assets. This is:
+ An unmodified opinion that shows divided responsibility
- A qualified opinion
- A disclaimer on the subsidiary
- A violation of the standards
= Reference to the other auditor explains who did what. It does not modify the opinion.
? After release, the auditor learns of a fact that existed at the report date and would have changed the report. People still rely on the statements. What comes first?
+ Discuss it with management and find out if the statements need revision
- Withdraw the opinion without telling anyone
- Wait for next year's audit
- Notify every shareholder directly
= The auditor first settles the facts with management. If management will not act, the auditor takes steps to stop reliance.
% Required supplementary information: opinion? :: No. Limited procedures, and report if missing
% Reference to another auditor :: Divided responsibility, not a qualification

#+ aud-10
## Blueprint focus: interim reviews and direct examinations
* A **review of interim information** uses **inquiry and analytics** and gives limited assurance. It may lead to "not aware of any material modifications." It does not test controls or get outside confirmations as a routine.
* **Assertion-based examination**: the responsible party measures and the practitioner checks. **Direct examination**: the **practitioner** measures the subject against the criteria, and gives an opinion. No written assertion is needed.
* **Preparation**: no report and no assurance. Each page says "**no assurance is provided**." **Compilation**: a report, no assurance. It must **disclose** any lack of independence.
## Blueprint focus: single audits
1. **Needed?** Federal awards **spent** of **$1,000,000 or more** in the year (years beginning on or after October 1, 2024; it was $750,000 before).
2. **Find** all awards, direct and passed through another body, by assistance listing number.
3. **Pick major programs** by risk, large and small. Cover at least **40%** of federal spending, or **20%** for a low-risk auditee.
4. **Test compliance**: was the cost allowed, was the person eligible, was the time right, was cash drawn too early, were reports sent?
5. **Report**: opinion on compliance for **each major program**, a report on controls over compliance (no opinion), and a **schedule of findings and questioned costs**.
* A **questioned cost** is one that may break the rules, or lacks support. Report known or likely questioned costs over **$25,000** for a type of compliance requirement in a major program.
? A county spent $640,000 of direct federal grants and $420,000 of federal money passed through the state, in its year ended June 30, 2027. Is a single audit required?
+ Yes, since it spent $1,060,000 of federal awards
- No, since direct grants are below $1,000,000
- No, since pass-through money belongs to the state
- Yes, since any federal grant requires one
= Pass-through awards count. The total is over the $1,000,000 threshold.
? In a single audit, on what does the auditor give an opinion about compliance?
+ Each major program
- Every federal award
- Only the largest award
- Internal control over compliance
= The opinion covers each major program. The report on controls over compliance gives no opinion.
? A grant pays for salaries of eligible tutors only. The auditor finds $41,000 paid to an office clerk. How is this reported?
+ As a questioned cost in the schedule of findings
- As a subsequent event
- Only in the management letter
- Not at all, if the total grant was spent
= The cost is not allowed under the award, and it is above the $25,000 reporting level.
? What are the main procedures in a review of interim financial information?
+ Inquiry and analytical procedures
- Confirmations and inventory counts
- Tests of controls and recalculation
- Inspection of all board contracts and appraisals
= An interim review is far smaller than an audit and gives limited assurance.
? In which engagement does the practitioner measure the subject matter, with no assertion from the responsible party?
+ Direct examination
- Assertion-based examination
- Compilation
- Review of interim information
= In a direct examination the practitioner does the measurement and then reports an opinion.
? A CPA prepares financial statements for a client and is not asked for a report. What must be done?
+ State on each page that no assurance is provided
- Issue a compilation report
- Be independent of the client
- Confirm the bank balance
= A preparation engagement has no report. The legend, or a disclaimer, tells readers that no assurance is given.
% Single audit threshold :: $1,000,000 of federal awards spent in the year
% Major program coverage :: 40% of federal spending, 20% for a low-risk auditee

#M aud-11|2|The economy, the industry and the client|40
An auditor cannot judge whether a number makes sense without knowing what is going on around the client. The blueprint asks for basic **economics**, applied to risk.
## Supply and demand
* **Price up, quantity demanded down.** A shift of demand comes from income, tastes, or prices of other goods. A shift of supply comes from costs, technology or the number of sellers.
| Change | Price | Quantity |
| Demand rises | Up | Up |
| Demand falls | Down | Down |
| Supply rises | Down | Up |
| Supply falls | Up | Down |
* **Substitutes** (coffee, tea): one gets dearer, demand for the other rises. **Complements** (printers, ink): one gets dearer, demand for the other falls.
## Elasticity: how much do buyers react?
Price elasticity = **% change in quantity ÷ % change in price**, ignoring the minus sign.
| Result | Name | If price rises, revenue |
| Over 1 | **Elastic** | Falls |
| 1 | Unit elastic | Stays the same |
| Under 1 | **Inelastic** | Rises |
$ Price rises 10% and units sold fall 4%. // Elasticity = 4 / 10 = **0.4**, inelastic. Revenue goes up
* Demand is more elastic with many substitutes, for luxuries, and over a longer time.
## The best quantity to make
Profit is greatest where **marginal revenue = marginal cost**. Marginal means for one more unit.
$ The next unit brings in $50 and costs $42. // Make it: profit rises by **$8**. When the next one costs $55, stop
## Business cycles
Growth to a **peak**, a fall (**recession**), the bottom (**trough**), then **expansion** again.
| Indicator | Examples | Tells you |
| **Leading** | Stock prices, building permits, new orders, gap between long and short interest rates | What is coming |
| **Coincident** | Factory output, personal income, jobs on payrolls | Where we are now |
| **Lagging** | Average time out of work, prime rate, business loans, labor cost per unit | Confirms what happened |
* **Consumer price index**: prices that households pay. **Producer price index**: prices that sellers get, often an early sign of consumer prices.
* **Federal funds rate** up: borrowing costs more, spending slows, and prices of existing **bonds fall**.
~ **L**eading looks ahead, **C**oincident is current, **L**agging looks back.
## Turning news into audit risk
| News | Ask about |
| Interest rates jump | Fair value of bonds, covenants, impairment, demand for homes and cars |
| Recession in the client's industry | Bad debts, slow inventory, impairment, going concern, pressure to inflate sales |
| Producer prices rise fast | LIFO or FIFO effects, contracts sold at fixed prices that now lose money |
| New tariff or supply break | Inventory cost, purchase commitments, missed deadlines |
| New technology | Useful lives, obsolete goods, new systems and their controls |
$ A furniture maker reports sales up 15% in a year when building permits and home sales fell 20%. // The result fights the environment. It may be true, but it raises the **risk of overstated revenue**
## Inside the entity
How is it owned and run? What does it sell, and to whom? How does it borrow? How are managers paid? Which accounting policies does it choose, and where does it use **new technology, such as AI**? Each answer points to accounts that could go wrong.
! A strong economy is not proof of low risk. Fast growth strains controls, credit checks and staff.
? The price of a product rises 5% and units sold fall 10%. Which statement is correct?
+ Demand is elastic, and total revenue falls
- Demand is elastic, and total revenue rises
- Demand is inelastic, and total revenue rises
- Demand is inelastic, and total revenue falls
= Elasticity = 10 / 5 = 2. Above 1, buyers react strongly, so a higher price cuts revenue.
? A drought cuts the coffee harvest. What happens in the coffee market?
+ Price rises and quantity sold falls
- Price falls and quantity sold rises
- Both price and quantity rise
- Both price and quantity fall
= Supply falls. With demand unchanged, the price goes up and less is bought.
? A firm's next unit adds $30 of revenue and $34 of cost. To maximize profit, it should:
+ Produce less
- Produce more
- Keep the same output, since revenue is positive
- Raise output until marginal revenue is zero
= Marginal cost is above marginal revenue, so the last unit loses money. Cut back until they are equal.
? Which is a leading economic indicator?
+ New building permits
- Average length of unemployment
- Industrial production
- The prime rate
= Permits come before building work. Production is coincident; the other two lag.
? Which is a lagging indicator?
+ Average duration of unemployment
- Stock market prices
- Personal income
- New orders for equipment
= Firms rehire late in a recovery, so time out of work changes after the economy does.
? The central bank raises the federal funds rate sharply. Which assertion of a client with many fixed-rate bonds is most affected?
+ Valuation, since the fair value of the bonds falls
- Existence, since bonds are sold
- Completeness of payables
- Cutoff of sales
= Bond prices move opposite to interest rates.
? A home builder shows a 12% rise in receivables turnover while the industry's customers pay more slowly each month. What is the best audit response?
+ Raise the assessed risk for revenue and receivables, and get outside evidence
- Lower the risk, since the ratio improved
- Accept it, since industry data is not evidence
- Give a qualified opinion
= Results that go against the environment need more skepticism and stronger evidence.
? The price of butter rises. What is the effect on margarine, a substitute?
+ Demand rises
- Demand falls
- Supply falls
- Quantity demanded of both rises
= Buyers move to the cheaper substitute, so its demand curve shifts out.
? A recession begins in the industry of an audit client. Which risk is LEAST likely to rise?
+ Understated allowance caused by faster collections
- Overstated inventory
- Impairment of plant assets
- Doubt about going concern
= Collections slow down in a recession, not speed up. The other risks all grow.
? Price rises 8%, and quantity demanded falls 2%. What is the price elasticity of demand?
+ 0.25
- 4.00
- 0.16
- 1.00
= 2% / 8% = 0.25, which is inelastic.
% Profit is greatest where :: Marginal revenue = marginal cost
% Elastic demand and a price rise :: Revenue falls
% Three kinds of indicator :: Leading, coincident, lagging
% Interest rates up, existing bonds :: Prices fall
% Bottom of the business cycle :: Trough
% Complements: price of one rises :: Demand for the other falls
`);
