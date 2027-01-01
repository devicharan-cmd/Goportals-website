export const serviceDecisionGuides = [
  {
    question: 'What should a seller prepare for onboarding?',
    steps: [
      'Choose the marketplace and product category. Check eligibility and identify the business, tax and bank documents the platform currently requests.',
      'Prepare a product sheet with identifiers, pack sizes, prices and approved images. Flag missing documents before submitting.',
      'Confirm who owns each application step and record the platform’s response. Approval remains with the marketplace.',
    ],
  },
  {
    question: 'How do you prioritise listing corrections?',
    steps: [
      'Compare the live title, images and attributes with the approved product sheet. Check variations for the correct size and pack count.',
      'Prioritise unavailable or inaccurate listings, then review search terms and missing information for the remaining products.',
      'Keep a change log by SKU and compare visits, orders and returns over equivalent periods after changes.',
    ],
  },
  {
    question: 'What should an account management review cover?',
    steps: [
      'Review account alerts, stock availability, listing issues and unresolved returns for each marketplace.',
      'Assign an owner and next action to each issue. Separate platform decisions from changes your team can approve.',
      'Compare sales, advertising spend and contribution by SKU before deciding where to focus the next review.',
    ],
  },
  {
    question: 'How should a seller review marketplace advertising?',
    steps: [
      'Check stock and listing readiness before sending paid traffic to a product.',
      'Compare spend, attributed sales, ACOS and ROAS using the same attribution window. Review search terms and targeting alongside the totals.',
      'Estimate contribution after advertising and marketplace fees before raising a budget. Record changes so the next review can assess them.',
    ],
  },
  {
    question: 'When is a focused marketplace task useful?',
    steps: [
      'Define the problem, affected SKUs or accounts and the evidence available for review.',
      'Agree on the deliverable, such as a catalogue correction list or a competitor research brief, and identify who approves changes.',
      'Review the completed handoff against the agreed scope and record any actions that still require platform approval.',
    ],
  },
  {
    question: 'What does a marketplace consultation examine?',
    steps: [
      'Share the channels, categories and business decisions you are evaluating, along with available sales and account data.',
      'Compare readiness, fees, fulfilment requirements and operational capacity for each option.',
      'Prioritise the decisions by expected impact and effort. Document assumptions and identify what needs verification with the platform.',
    ],
  },
  {
    question: 'How can a team plan marketplace training?',
    steps: [
      'Identify the roles and tasks that need practice, such as catalogue updates, account reviews or advertising reporting.',
      'Prepare a sample product record and reporting period for exercises. Remove sensitive account details from shared examples.',
      'Agree on a checklist the team can use after training and review which tasks still need support.',
    ],
  },
] as const;
