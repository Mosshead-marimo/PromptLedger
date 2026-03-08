export const OUTPUT_TOKEN_RANGES={
 short:{min:0.3,max:0.6},
 medium:{min:0.8,max:1.2},
 long:{min:1.4,max:2.0}
};

export function estimateOutputTokens(inputTokens,length){

const r=OUTPUT_TOKEN_RANGES[length]||OUTPUT_TOKEN_RANGES.medium;

return{
 min:Math.max(0,Math.floor(inputTokens*r.min)),
 max:Math.max(0,Math.floor(inputTokens*r.max))
};

}