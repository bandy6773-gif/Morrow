import fs from 'node:fs';
import crypto from 'node:crypto';
const folder='public/planner-h7m4q9x2/';
let page=fs.readFileSync(folder+'index.html','utf8');
const edits=[
 ['${markers}<div class="hero-inner">','<div class="bill-marker-layer" role="group" aria-label="Upcoming bills">${markers}</div><div class="hero-inner">'],
 ['<div class="hero-label">Your spending room today <button','<div class="hero-label"><span>Your spending room today</span><button'],
 ['"version":"1.2.2"','"version":"1.2.4"']
];
edits.push(...[["Your spending room today</span>","Room to spend today</span>"],["Your essentials have their own space. This little part is yours.",""],["<span>free until payday</span>","<span>Free</span>"],["<span>gently set aside</span>","<span>Set aside</span>"]]);
for(const [before,after] of edits){if(!page.includes(before))throw Error('Expected source missing: '+before);page=page.replace(before,after);}
const css=String.raw`
/* Keep mobile bill controls in their own row, above the daily figure. */
.bill-marker-layer{display:contents}
@media(max-width:600px){
 .bloom-hero .bill-marker-layer{display:flex;align-items:center;justify-content:center;gap:10px;position:absolute;top:22px;left:14px;right:14px;min-height:44px;z-index:7}
 .bloom-hero .bill-marker-layer .bill-orbit{position:relative;left:auto;top:auto;transform:none;flex:0 0 44px;width:44px;height:44px}
 .bloom-hero .hero-label{max-width:100%;flex-wrap:wrap;justify-content:center;line-height:1.3}
 .bloom-hero .hero-label>span{min-width:0;overflow-wrap:break-word}
 .bloom-hero .hero-label>button{flex-shrink:0}
 .bloom-hero .bill-marker-layer .orbit-tooltip{bottom:auto;top:calc(100% + 7px)}
}
`;
page=page.replace('</style>',css+"\n/* Clear hierarchy inside the mobile arc. */\n.bloom-hero .hero-message:empty{display:none}\n@media(max-width:600px){\n .bloom-hero .hero-inner{top:134px;width:86%;left:7%}\n .bloom-hero .hero-label{font-size:.84rem;gap:5px}\n .bloom-hero .hero-amount{font-size:clamp(4.3rem,17vw,5.2rem);line-height:1.06;padding:3px 0 0}\n .bloom-hero .hero-payday-note{font-size:.72rem;margin-top:6px;font-weight:700}\n .bloom-hero .hero-message:not(:empty){font-size:.7rem;min-height:0;line-height:1.25;margin:3px auto;max-width:240px}\n .bloom-hero .hero-footer{gap:10px}\n .bloom-hero .hero-check{grid-row:2;min-height:30px;margin:0;padding:3px 0}\n .bloom-hero .hero-stat{order:0;min-height:67px}\n}\n"+'</style>');
fs.writeFileSync(folder+'index.html',page);
const hash=crypto.createHash('sha256').update(page).digest('hex').slice(0,12);
const sw=folder+'sw.js';
fs.writeFileSync(sw,fs.readFileSync(sw,'utf8').replace(/bloom-full-h7m4q9x2-[a-f0-9]{12}/,'bloom-full-h7m4q9x2-'+hash));
console.log('Budget Bloom v1.2.4: calmer daily card with clearer spacing.');

