export const normalize = s => String(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,'').replace(/[-‐‑–—]/g,' ').trim().replace(/\s+/g,' ');
const check=(ok,msg)=>{if(!ok)throw new Error(msg)};
const str=x=>typeof x==='string'&&x.trim().length>0;
const int=x=>Number.isSafeInteger(x)&&x>=0;
const dateOK=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
export const today=()=>new Date().toISOString().slice(0,10);
export function validateBase(s,r,z,calendar){
 check(s&&str(s.title)&&str(s.tagline)&&str(s.intro),'settings: missing title, tagline or intro');check(s.questionsPerDive===7,'settings: exactly seven questions required');check(int(s.metresPerPoint)&&s.metresPerPoint>0,'settings: invalid metresPerPoint');check(typeof s.allowReplay==='boolean'&&str(s.shareTemplate)&&str(s.shareRow),'settings: invalid replay/share settings');
 check(Array.isArray(r)&&r.length,'rarities: empty');const ids=new Set();for(const t of r){check(str(t.id)&&!ids.has(t.id)&&str(t.name)&&int(t.points)&&t.points>0&&int(t.order)&&str(t.description)&&/^#[0-9a-f]{6}$/i.test(t.colour)&&['quiet','glow','burst','spectacular'].includes(t.effect),'rarities: invalid or duplicate tier '+t.id);ids.add(t.id)}
 check(Number.isSafeInteger(Math.max(...r.map(t=>t.points))*7*s.metresPerPoint),'settings: maximum depth too large');
 check(Array.isArray(z)&&z.length&&z[0].depth===0,'depth zones must begin at 0');z.forEach((v,i)=>check(int(v.depth)&&str(v.name)&&/^#[0-9a-f]{6}$/i.test(v.colour)&&(!i||v.depth>z[i-1].depth),'invalid depth zone'));
 check(Array.isArray(calendar)&&calendar.length&&calendar.every(dateOK)&&new Set(calendar).size===calendar.length,'calendar: invalid or duplicate date');return new Map(r.map(t=>[t.id,t]));
}
export function validateDive(d,date,tiers){check(d?.date===date&&dateOK(date)&&Array.isArray(d.questions)&&d.questions.length===7,'challenge '+date+': expected date and seven questions');const ids=new Set();for(const q of d.questions){check(str(q.id)&&!ids.has(q.id)&&str(q.prompt)&&str(q.category)&&Array.isArray(q.answers)&&q.answers.length&&Array.isArray(q.rejected),'invalid question '+q.id);ids.add(q.id);const seen=new Set();for(const a of q.answers){check(str(a.text)&&tiers.has(a.rarity)&&Array.isArray(a.aliases)&&a.aliases.every(str),'invalid answer in '+q.id);for(const v of [a.text,...a.aliases]){const n=normalize(v);check(n&&!seen.has(n),'duplicate answer/alias in '+q.id+': '+v);seen.add(n)}}for(const v of q.rejected){check(str(v)&&!seen.has(normalize(v)),'invalid or conflicting rejected answer in '+q.id);seen.add(normalize(v))}}return d;}
export function evaluate(q,input,tiers){const n=normalize(input);const raw=String(input).slice(0,160);if(!n)return {status:'skip',input:raw,points:0};if(q.rejected.some(a=>normalize(a)===n))return {status:'incorrect',input:raw,points:0};const a=q.answers.find(a=>[a.text,...a.aliases].some(v=>normalize(v)===n));if(!a)return {status:'unlisted',input:raw,points:0};const t=tiers.get(a.rarity);return {status:'correct',input:raw,answer:a.text,rarity:t.id,points:t.points};}
export const total=rows=>rows.reduce((s,r)=>s+r.points,0);
export const fill=(template,values)=>template.replace(/\{(\w+)\}/g,(m,k)=>Object.hasOwn(values,k)?String(values[k]):m);
export function restore(raw,d,tiers){if(!Array.isArray(raw)||raw.length>7)return [];return raw.every(r=>r&&typeof r.input==='string'&&r.input.length<=160)?raw.map((r,i)=>evaluate(d.questions[i],r.input,tiers)):[];}
