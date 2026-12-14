// Detail-page copy for each solution. Draft wording built from the approved
// homepage descriptions: review with the product owners before launch.

export const DETAILS = {
  accukount360: {
    headline: 'Your stocktake, handled end to end by experienced professionals.',
    badge: { title: 'Stocktake completed', text: 'Report ready for review' },
    primary: 'Request a Quote',
    challenges: [
      {
        title: 'Counts pull people off the floor',
        text: 'Stocktakes take store and warehouse teams away from customers and day-to-day work.',
      },
      {
        title: 'Results you cannot fully trust',
        text: 'Inconsistent counting methods lead to variances that are hard to explain or defend.',
      },
      {
        title: 'Little traceability',
        text: 'Without a structured record, it is difficult to show how a figure was reached.',
      },
    ],
    capabilities: [
      { icon: 'users', title: 'Experienced counting teams', text: 'Professionals who run stocktakes as their core discipline.' },
      { icon: 'layers', title: 'Proven methodologies', text: 'Structured counting procedures applied consistently at every location.' },
      { icon: 'barcode', title: 'Scanning technology', text: 'Barcode scanning to capture stock quickly and accurately.' },
      { icon: 'refresh', title: 'Variance checks and recounts', text: 'Differences are reviewed and recounted before results are released.' },
      { icon: 'clipboard', title: 'Structured reporting', text: 'Clear reports that summarise counts, variances and exceptions.' },
      { icon: 'shield', title: 'Traceable results', text: 'Every result can be traced back to how and where it was counted.' },
    ],
    steps: [
      { title: 'Plan', text: 'Agree scope, locations, timing and reporting needs with your team.' },
      { title: 'Count', text: 'Our teams scan and count using proven procedures.' },
      { title: 'Verify', text: 'Variances are checked and recounted where needed.' },
      { title: 'Report', text: 'You receive structured, traceable inventory results.' },
      { title: 'Review', text: 'We walk through exceptions so you can act on them.' },
    ],
  },

  accukount: {
    headline: 'Give your own teams the tools to count accurately, on the devices they already use.',
    badge: { title: 'Zone 4 verified', text: 'Supervisor approved' },
    primary: 'Request a Demo',
    challenges: [
      {
        title: 'Specialist hardware is costly',
        text: 'Dedicated scanners for every counter add cost and complexity to each stocktake.',
      },
      {
        title: 'Paper and spreadsheets slow you down',
        text: 'Manual sheets mean re-keying data, errors and late results.',
      },
      {
        title: 'No view of progress',
        text: 'Head office cannot see how a count is going until it is already finished.',
      },
    ],
    capabilities: [
      { icon: 'devices', title: 'Smartphones and existing devices', text: 'Run stocktakes on phones, tablets and handhelds your team already has.' },
      { icon: 'trend', title: 'Real-time visibility', text: 'Follow count progress across zones and locations as it happens.' },
      { icon: 'shield', title: 'Controlled verification', text: 'Review, recount and approve counts before they are finalised.' },
      { icon: 'barcode', title: 'Barcode scanning', text: 'Identify and count items quickly on mobile devices.' },
      { icon: 'clipboard', title: 'Audit-ready reporting', text: 'Reports that show what was counted, by whom and when.' },
      { icon: 'lock', title: 'Role-based access', text: 'Counters, supervisors and managers each see what they need.' },
    ],
    steps: [
      { title: 'Set up', text: 'Load your item data and define the count areas.' },
      { title: 'Assign', text: 'Allocate zones and counters to your own team.' },
      { title: 'Count', text: 'Staff scan and count with their smartphones.' },
      { title: 'Verify', text: 'Supervisors review variances and approve recounts.' },
      { title: 'Report', text: 'Finalise and share audit-ready results.' },
    ],
  },

  'accukount-pharma': {
    headline: 'Purpose-built inventory control for pharmacies, from receipt to expiry.',
    badge: { title: 'Batch verified', text: 'Expiry date checked' },
    primary: 'Discuss a Pilot',
    challenges: [
      {
        title: 'Receiving errors',
        text: 'Incoming supplies that are not checked properly create gaps from day one.',
      },
      {
        title: 'Expiry risk',
        text: 'Short-dated and expired stock is easy to miss without consistent monitoring.',
      },
      {
        title: 'Limited batch visibility',
        text: 'Knowing which batch is where matters when every product must be accounted for.',
      },
    ],
    capabilities: [
      { icon: 'truck', title: 'Receipt verification', text: 'Check incoming supplies against what was ordered and delivered.' },
      { icon: 'box', title: 'Physical inventory', text: 'Count and verify pharmacy stock with guided workflows.' },
      { icon: 'clock', title: 'Expiry monitoring', text: 'Keep track of expiry dates and act on short-dated stock.' },
      { icon: 'layers', title: 'Batch-level visibility', text: 'Strengthen visibility of batches across your pharmacy.' },
      { icon: 'pill', title: 'Pharmacy workflows', text: 'Processes designed around the way pharmacies operate.' },
      { icon: 'clipboard', title: 'Clear records', text: 'Structured records of receipts, counts and exceptions.' },
    ],
    steps: [
      { title: 'Receive', text: 'Verify incoming supplies as they arrive.' },
      { title: 'Count', text: 'Conduct physical inventory with guided workflows.' },
      { title: 'Check expiry', text: 'Identify short-dated and expired products.' },
      { title: 'Resolve', text: 'Act on discrepancies and expiry exceptions.' },
      { title: 'Monitor', text: 'Track batch-level visibility over time.' },
    ],
  },

  assetkount: {
    headline: 'Connect your fixed asset register with physical evidence and clear accountability.',
    badge: { title: 'Asset confirmed', text: 'Location and custodian matched' },
    primary: 'Plan a Pilot',
    challenges: [
      {
        title: 'Registers drift from reality',
        text: 'Assets move, break or disappear while the register stays the same.',
      },
      {
        title: 'Discrepancies go unresolved',
        text: 'Missing and unrecorded assets are found but never properly closed out.',
      },
      {
        title: 'Unclear accountability',
        text: 'Without named custodians, nobody owns the condition or location of an asset.',
      },
    ],
    capabilities: [
      { icon: 'camera', title: 'Physical evidence', text: 'Capture evidence of existence and condition for each asset.' },
      { icon: 'pin', title: 'Location tracking', text: 'Confirm where assets are across sites and departments.' },
      { icon: 'search', title: 'Register reconciliation', text: 'Match physical findings against your fixed asset records.' },
      { icon: 'alert', title: 'Discrepancy management', text: 'Record, assign and resolve missing or unrecorded assets.' },
      { icon: 'users', title: 'Custodian accountability', text: 'Link assets to the people and departments responsible for them.' },
      { icon: 'barcode', title: 'Barcode and RFID tagging', text: 'Identify assets quickly with tags and mobile devices.' },
    ],
    steps: [
      { title: 'Capture', text: 'Scan tagged assets and record physical evidence.' },
      { title: 'Verify', text: 'Confirm existence, location and condition.' },
      { title: 'Reconcile', text: 'Compare findings with the fixed asset register.' },
      { title: 'Act', text: 'Resolve discrepancies and update records.' },
      { title: 'Monitor', text: 'Maintain accountability across custodians.' },
    ],
  },

  'acrebis-ai': {
    headline: 'Connect head office with every store and see what actually gets done.',
    badge: { title: 'Store audit complete', text: 'Tasks on track' },
    primary: 'Request a Demo',
    challenges: [
      {
        title: 'Instructions get lost',
        text: 'Messages from head office reach stores late, partly, or not at all.',
      },
      {
        title: 'Standards vary by store',
        text: 'Without consistent checks, execution differs from one location to the next.',
      },
      {
        title: 'No clear picture of performance',
        text: 'It is hard to see which stores are on track and where help is needed.',
      },
    ],
    capabilities: [
      { icon: 'tasks', title: 'Tasks', text: 'Assign, track and confirm work across your retail network.' },
      { icon: 'clipboard', title: 'Audits', text: 'Run structured store audits and capture findings.' },
      { icon: 'message', title: 'Communication', text: 'Reach frontline teams with clear, targeted messages.' },
      { icon: 'book', title: 'Knowledge', text: 'Keep guides and standards where store teams can find them.' },
      { icon: 'trend', title: 'Operational performance', text: 'See execution across stores, regions and teams.' },
      { icon: 'store', title: 'Head office to frontline', text: 'One connected view from headquarters to the shop floor.' },
    ],
    steps: [
      { title: 'Plan', text: 'Head office sets tasks, audits and priorities.' },
      { title: 'Communicate', text: 'Stores receive clear instructions and guidance.' },
      { title: 'Execute', text: 'Frontline teams complete and confirm their work.' },
      { title: 'Audit', text: 'Checks confirm standards are being met.' },
      { title: 'Improve', text: 'Performance insights guide the next round of action.' },
    ],
  },
};

export const VERTICAL_LABELS = {
  inventory: 'Inventory Verification',
  asset: 'Asset Verification',
  retail: 'Retail Business Execution',
};
