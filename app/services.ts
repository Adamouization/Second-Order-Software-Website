export const services = [
  {
    slug: "ai-engineering",
    title: "AI engineering & automation",
    summary:
      "We connect AI agents to your tools and data, automate multi-step workflows and build in checks so people can review exceptions.",
    example:
      "An invoice arrives by email. AI agents can match it to a purchase order, explain any differences and send exceptions to the finance team before payment.",
    icon: "M4 3h10v10H4z M22 21h10v10H22z M14 10h13v6m-4-4 4 4 4-4 M22 26H9v-6m-4 4 4-4 4 4",
    capabilities: [
      [
        "Map the workflow",
        "Walk through a real task from trigger to sign-off. Use rules for predictable steps and reserve language models for work such as interpreting unstructured documents.",
      ],
      [
        "Connect the systems",
        "Build the integrations that retrieve records, extract fields and check them against source data. Give reviewers the evidence behind each flagged result.",
      ],
      [
        "Test failure cases",
        "Replay representative examples after each model change. Measure missed errors and review time, and define when the agent must stop before taking action.",
      ],
    ],
    context: "Professional experience · causaLens",
    work: "Building AI agents for complex workflows",
    evidence:
      "At causaLens, Adam leads a team of AI engineers working with enterprise clients across industries. They build and deploy specialised AI agents that work together to automate business processes from start to finish.",
    article: "When should an invoice go to a reviewer?",
    paragraphs: [
      "A supplier invoices £1,050 for 100 units. The purchase order lists 100 units at £10 each. The finance team needs to know where the extra £50 came from before it can approve the invoice.",
      "One agent reads the invoice. Another retrieves the purchase order from the finance system. A calculation checks the quantities and unit prices, then a third agent explains the difference: the supplier charged £10.50 per unit, 50p above the agreed price.",
      "In this example, an exact match can be posted for payment. A price difference goes to a reviewer with both records and the calculation. If the order is missing, the workflow pauses until someone can confirm what was agreed.",
    ],
    demo: "Try the invoice checks",
  },
  {
    slug: "software-engineering",
    title: "Software engineering",
    summary:
      "We take ideas from prototype to production, building SaaS products, internal tools and APIs around the people who use them.",
    example:
      "A team manages orders in spreadsheets and email. A shared application can show staff what needs attention and let customers track progress themselves.",
    icon: "M3 9 18 2l15 7-15 7z M3 17l15 7 15-7 M3 25l15 7 15-7",
    capabilities: [
      [
        "Prototype the core task",
        "Choose one thing a user needs to accomplish. Build a working version and watch people try it before investing in a full feature set.",
      ],
      [
        "Build the product",
        "Connect the interface to APIs, permissions and persistent storage. Test the paths that matter most, including what happens when an integration fails.",
      ],
      [
        "Deploy and hand over",
        "Set up a repeatable release process, monitoring and a way to roll back changes. Document the decisions your team will need to maintain the application.",
      ],
    ],
    context: "Independent product · GlobeFlix",
    work: "A web app for finding films across borders",
    evidence:
      "Two people in different countries can spend an evening swapping recommendations only to find one of them can’t watch. Adam built GlobeFlix to compare Netflix and Disney+ catalogues and show titles available to both viewers.",
    article: "How to compare two streaming catalogues",
    paragraphs: [
      "The product decision behind GlobeFlix was to start with two countries. With a single-country search, the second viewer still has to check every suggestion. Comparing both catalogues first gives the pair a shortlist.",
      "Here’s a simplified way to build that search. Give each film a stable identifier. Matching on title alone can pair a remake with the original, or miss the same film under a translated title. Keep the country and streaming provider alongside each listing.",
      "Filter each catalogue to the providers the viewer can use, then intersect the two sets of identifiers. Preserve the provider on each side so both viewers know where to go. A useful test: switching the two countries should preserve the shortlist and swap the viewing instructions.",
    ],
    demo: "Find a film both viewers can watch",
  },
  {
    slug: "data-science",
    title: "Data science & machine learning",
    summary:
      "We investigate business questions, build predictive models and test whether acting on their predictions improves your decisions.",
    example:
      "How likely is a borrower to miss a repayment? Which transactions warrant a fraud review? We build predictive models for each question and test them against past outcomes.",
    icon: "M4 3v28h29 M9 24l7-10 6 4 10-13 M24 5h8v8",
    capabilities: [
      [
        "Define the decision",
        "Start with the question and what you would do differently with an answer. Explore the data, identify missing records and check which information is available at decision time.",
      ],
      [
        "Build a baseline",
        "Compare a forecast or classification model with the rule your team uses today. Test on unseen records, keeping future information out of training.",
      ],
      [
        "Explain the trade-offs",
        "Show where errors concentrate and what each kind of mistake costs. Deliver a recommendation, with monitoring for changes in performance if the model goes into use.",
      ],
    ],
    context: "Professional experience · NewDay",
    work: "Modelling credit risk and detecting fraud",
    evidence:
      "At NewDay, Adam worked on predictive models for credit risk and fraud detection. He explained the predictions and monitored how well the models performed in use.",
    article: "What does a wrong prediction cost?",
    paragraphs: [
      "A credit risk model might estimate the chance of a missed repayment over the next year. A fraud model might flag a payment for review in seconds. In both cases, the cost of a mistake depends on what happens next.",
      "Imagine 100 payments, two of them fraudulent. A rule that approves every payment is 98% accurate, yet misses both cases of fraud. A stricter rule could catch one while sending six legitimate payments for unnecessary review.",
      "Compare the loss from missed fraud with the cost of unnecessary reviews. Then check whether the team can handle the alerts and how long genuine customers would have to wait.",
    ],
    demo: "Compare two fraud detection rules",
  },
] as const;
