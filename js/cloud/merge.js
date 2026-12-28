// joins two copies of the same player: best record and unlocked skins add up, coins and trees
// come from whichever copy changed last (the larger ones when neither was ever stamped)
export function merge(local,other){
 const mine=local.at||0,theirs=other.at||0;
 for(const field of ['coins','trees'])
  local[field]=theirs>mine?other[field]||0:theirs<mine?local[field]||0:Math.max(local[field]||0,other[field]||0);
 local.best=Math.max(local.best||0,other.best||0);
 local.owned=[...new Set([...local.owned||[],...other.owned||[]])];
 local.at=Math.max(mine,theirs);
 return local}
