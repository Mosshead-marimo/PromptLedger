export const TASK_RULES=[
  {type:"summarization",regex:/summari(z|s)e|summary/i},
  {type:"analysis",regex:/analy(se|ze)/i},
  {type:"classification",regex:/classif(y|ication)/i}
];

export const HARD_CONSTRAINT_RULES=[
  {name:"JSON output",regex:/\bjson\b/i},
  {name:"No markdown",regex:/no markdown/i}
];

export const OUTPUT_LENGTH_RULES=[
  {value:"short",regex:/short|brief/i},
  {value:"long",regex:/long|detailed/i}
];