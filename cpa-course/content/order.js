/* The order of every lesson. Line format:  module: part name = section numbers, in reading order | next part ...
   Numbers count the '## ' headings of the module in the order the files load. The content test fails if one is left out. */
COURSE.lessonOrder={};
for(const l of String.raw`
far-1: The accounting rule book = 1 10 | Income statement = 2 5 11 12 | Foreign currency = 8 15 | Discontinued operations = 3 6 13 | Comprehensive income = 4 7 14 | Statement of changes in equity = 9
far-2: Balance sheet = 1 8 9 | Changes in accounting = 2 10 5 | Errors = 6 11 | After year-end and going concern = 3 12 4 | Notes to the statements = 7 13
far-3: The three sections = 1 4 9 7 | Indirect method = 2 5 8 | Direct method = 3 6 | Fixing it and disclosing it = 10 11
far-4: Consolidation = 1 9 2 10 11 7 | Earnings per share = 3 5 6 12 | SEC filings and segments = 4 8 13
far-5: Not-for-profit statements = 1 9 10 7 13 14 8 | Gifts and pledges = 2 5 6 11 3 12 | State and local governments = 4 15 16
far-15: Ratios = 1 2 3 9 10 | Performance metrics = 4 5 11 6 14 | Special purpose frameworks = 7 13 8 12
far-6: Cash = 5 1 11 | Receivables and credit losses = 2 6 12 13 10 16 | Turning receivables into cash = 3 8 9 14 | Notes receivable = 4 7 15
far-7: What counts as inventory = 1 5 9 | Cost flow = 2 6 10 | Writing inventory down = 3 11 8 | Estimating inventory = 4 12 7 | Checking the balance = 13
far-8: What goes into cost = 1 13 6 7 14 | Depreciation = 2 8 15 | Impairment = 3 16 | Exchanges = 4 9 17 | Clean-up duties = 10 18 | Intangibles, goodwill and software = 5 11 12 19 | Checking the balance = 20
far-9: Sorting investments = 9 | Debt securities = 1 5 10 6 11 | Equity securities = 2 12 | Equity method = 3 7 13 | Fair value = 4 8 14
far-10: Bonds = 1 2 7 16 8 | Paying off or changing debt = 3 9 14 17 | Convertible bonds and warrants = 4 10 | Troubled debt = 5 11 18 | Loan covenants = 15 22 | Payables and accruals = 6 12 13 19 20 21
far-11: Contingencies = 1 11 5 12 | Warranties = 2 6 13 | Stock = 3 14 7 15 | Dividends and retained earnings = 4 16 8 9 | Pass-through owners = 10 17
far-12: The five steps = 1 11 12 6 13 | Changing contracts = 5 15 | Contract balances and costs = 2 10 | Special arrangements = 3 7 9 17 | Revenue over time = 14 4 8 16
far-13: Which kind of lease? = 1 8 | Recording the lease = 2 5 12 | Finance leases = 3 6 9 | Operating leases = 4 10 7 11 | Changes after the start = 13
far-14: Current and deferred tax = 1 12 6 13 14 7 8 | Losses and the valuation allowance = 3 9 2 15 | Uncertain positions = 4 10 16 | Presentation = 5 11 17
aud-1: Rulebooks and the AICPA framework = 1 2 8 | Independence = 3 7 4 | Issuers, governments and benefit plans = 5 11 10 12 | Other AICPA rules = 6 9 14 | Skepticism = 13
aud-2: Accepting the client = 1 5 | The engagement letter = 2 9 | Talking with those in charge = 6 10 | Documentation = 4 7 | Quality management = 3 8
aud-3: Audit risk = 1 5 6 | Materiality = 2 7 | Planning the work = 3 8 | Using the work of others = 4
aud-4: The COSO framework = 1 6 | The auditor's job = 2 11 10 | Duties and transaction cycles = 3 4 7 8 | Technology controls = 9 | Deficiencies = 5
aud-5: Fraud = 1 6 8 7 | What to do when you find it = 2 9 | Laws and regulations = 3 12 10 | Related parties = 4 11 | Responding to risk = 5
aud-11: Supply, demand and output = 1 2 3 | Business cycles = 4 | From the economy to audit risk = 5 6
aud-6: Assertions = 1 2 6 | Quality of evidence = 3 7 | Data and technology = 4 9 10 11 12 | Analytical procedures = 5 8 13
aud-7: Cash = 1 7 | Receivables = 2 8 13 | Inventory = 3 9 14 | Investments, fixed assets and estimates = 4 11 | Lawsuits = 5 12 | Payables and equity = 6 10
aud-8: The language of sampling = 1 | Testing controls = 2 5 6 | Testing dollar amounts = 3 7 9 | Dollar-unit sampling = 4 8
aud-9: The standard report = 1 7 | Choosing the opinion = 2 8 | Added paragraphs and key matters = 3 11 | Going concern and later facts = 4 12 | Other reports = 5 6 9 10 13
aud-10: Preparation, compilation and review = 1 5 9 | Attestation = 2 6 | Government audits = 3 7 10 | Closing the audit = 4 8
reg-1: Circular 230 = 1 4 | Return positions and preparer penalties = 7 2 3 5 | State boards and the AICPA = 6 | Legal duties to clients and others = 8 9 | Privileged communications = 10
reg-2: Audits, appeals and time limits = 1 2 7 | Tax authority, proof and disclosure = 8 9 11 10 | Penalties = 3 6 5 4
reg-3: Forming a contract = 1 2 6 7 3 11 | Performance, defenses and remedies = 9 4 | Sales of goods = 8 | Agency = 5 10
reg-4: Secured creditors and sureties = 1 6 2 7 | Bankruptcy = 3 8 | Employment, health and anti-bribery laws = 4 11 12 10 13 | Business structures = 5 9
reg-5: Basis = 1 5 | Gain, loss and its character = 2 3 7 6 | Putting off the gain = 4 9 8 | Related parties = 10
reg-6: MACRS = 1 6 8 | Bonus and section 179 = 2 3 5 | Intangibles and start-up costs = 4 7 9 | Checking a schedule = 10
reg-7: Filing status and dependents = 1 5 2 | Gross income = 3 6 7 10 | Business and rental income = 4 9 8 | Checking a return = 11
reg-8: Adjusted gross income and deductions = 1 2 3 8 4 | Business income deduction = 5 9 | Loss limits = 12 | Tax, credits and payments = 7 6 11 10 13
reg-9: Starting a corporation = 1 5 | Taxable income = 2 6 10 7 11 | Distributions and closing down = 3 8 9 | Penalty taxes = 4 | State taxes = 12
reg-10: Who can be an S corporation = 1 10 | Income and the return = 2 6 11 | Shareholder basis = 3 7 12 | Distributions = 4 8 | Taxes on the company = 5 9
reg-11: Forming a partnership = 1 11 | Income and basis = 2 7 8 | Distributions = 3 9 | Selling an interest = 4 10 | LLCs and entity choice = 13 6 | Exempt organizations and trusts = 5 14 12
bar-1: Ratios = 1 10 4 6 5 | Explaining changes = 2 9 8 | Data and forecasts = 3 7
bar-2: How costs behave = 1 7 | Costing methods = 3 11 8 2 6 | Variances = 4 9 | Special decisions = 5 10
bar-3: Judging a project = 1 6 | Financing the business = 2 7 14 | Working capital = 3 8 | Risk = 4 11 9 12 13 | Economics = 5 10
bar-4: Recording the purchase = 1 4 | After the purchase = 2 9 | Consolidating = 5 6 7 | Changes in ownership and special entities = 3 8
bar-5: Derivatives and hedges = 1 9 4 5 7 | Foreign currency = 2 10 6 | Stock compensation = 3 8
bar-6: Leases for the lessor = 1 6 | Sale and leaseback = 2 7 | Research and development = 3 8 | Software = 4 9 | Harder revenue cases = 10 | Breaking down expenses = 5
bar-9: SEC reporting = 1 2 | Segments = 3 | Benefit plan statements = 4
bar-7: Funds = 1 9 12 | When to record = 2 | Budgets and encumbrances = 3 13 | Entries through the year = 4 7 8 11 14 | Nonexchange revenue = 5 15 10 | Fund balance = 6
bar-8: The annual report = 1 14 3 | The government-wide statements = 10 9 | From funds to government-wide = 2 8 16 | Component units = 4 11 15 | Utilities, pensions and infrastructure = 5 12 6 13 | New standards = 7
isc-1: Building blocks and networks = 1 7 | Cloud computing = 2 6 | Governance frameworks = 3 8 11 | Accounting systems = 4 9 12 | Automation = 5 10
isc-2: Staying available = 1 8 4 5 | Change management = 2 9 6 | Processing integrity = 3 7
isc-3: Data life cycle and quality = 1 8 | Databases = 2 5 | SQL and joining data = 3 6 7 10 | Process diagrams = 4 9
isc-4: NIST frameworks = 1 4 10 8 | CIS Controls = 3 9 | Privacy and payment rules = 2 5 6 11 7
isc-5: Threats and attacks = 1 5 9 10 | Access control = 2 6 11 | Encryption = 3 7 | Layers of defense and testing = 4 8 12
isc-6: Privacy and confidentiality = 1 4 5 | Protecting data = 9 | Incident response = 2 10 6 7 | Testing = 3 8
isc-7: Choosing the report = 1 7 13 | Trust services criteria = 2 9 12 | What the report holds = 3 14 | Vendors and roles = 4 15 8 | Doing the work = 6 16 11 10 | For the user's auditor = 5
tcp-1: Equity awards = 1 4 5 | Retirement and pre-tax accounts = 2 6 9 7 | Foreign pay and cheap loans = 8 10 | Timing and estimated tax = 3 11
tcp-2: The four gates for losses = 1 6 | Passive activities = 2 7 8 | Excess business losses = 3 | Investment income = 4 9 | Alternative minimum tax = 5 10
tcp-3: Gift tax = 1 5 | Estate tax = 2 6 | Which asset, and when? = 3 7 | Personal financial planning = 4 8 9 10 11 12
tcp-4: Consolidated returns = 1 4 | Limits on losses and interest = 2 5 6 | Shareholders and their corporation = 9 10 | International and state = 3 11 7 8
tcp-5: S corporations = 1 8 9 | Partnerships = 2 5 6 7 10 | Trusts and estates = 3 4 | Exempt organizations = 11
tcp-6: Choosing an entity = 1 7 4 | Closing or selling = 2 3 5 | S corporation planning = 8 9 | Timing income and tax payments = 6 10
tcp-7: Installment sales = 1 6 | Related parties = 2 9 12 | Exchanges, disasters and homes = 3 7 8 | Divisions and gifts = 4 | Character of the gain = 13 5 10 11
`.trim().split('\n')){const[id,rest]=l.split(': ');COURSE.lessonOrder[id]=rest.split(' | ').map(p=>{const[t,n]=p.split(' = ');return{t,n:n.split(' ').map(Number)}})}
/* Put every lesson in that order. '# ' starts a part and '## ' a section inside it. */
for(const m of COURSE.mods){
 const secs=[],body=[];let c=body;
 for(const l of m.body){if(l.startsWith('## '))secs.push(c=[l.replace(/^## (Deep dive|Blueprint focus): (.)/,(x,a,b)=>'## '+b.toUpperCase())]);else c.push(l)}
 m.sections=secs.length;m.parts=COURSE.lessonOrder[m.id].map(p=>p.t);
 for(const p of COURSE.lessonOrder[m.id]){body.push('# '+p.t);for(const n of p.n)body.push(...secs[n-1])}
 m.body=body;m.min=Math.max(m.min,Math.round(body.join(' ').split(/\s+/).length/130/5)*5);
}
