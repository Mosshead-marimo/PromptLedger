import {
TASK_RULES,
HARD_CONSTRAINT_RULES,
OUTPUT_LENGTH_RULES
} from "./rules.js";

export function detectIntent(prompt){

const text=prompt.toLowerCase();

let task="generation";

for(const rule of TASK_RULES){
 if(rule.regex.test(text)){
  task=rule.type;
  break;
 }
}

const hardConstraints=HARD_CONSTRAINT_RULES
.filter(r=>r.regex.test(text))
.map(r=>r.name);

let outputLength="medium";

for(const rule of OUTPUT_LENGTH_RULES){
 if(rule.regex.test(text)){
  outputLength=rule.value;
  break;
 }
}

return{
 task,
 hardConstraints,
 outputLength
};

}