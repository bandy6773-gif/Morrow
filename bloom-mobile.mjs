import fs from 'node:fs';
import crypto from 'node:crypto';
const folder='public/planner-h7m4q9x2/';
let page=fs.readFileSync(folder+'index.html','utf8');
const edits=[
 ['${markers}<div class="hero-inner">','<div class="bill-marker-layer" role="group" aria-label="Upcoming bills">${markers}</div><div class="hero-inner">'],
 ['<div class="hero-label">Your spending room today <button','<div class="hero-label"><span>Your spending room today</span><button'],
 ['"version":"1.2.2"','"version":"1.2.6"']
];
edits.push(...[["Your spending room today</span>","Room to spend today</span>"],["Your essentials have their own space. This little part is yours.",""],["<span>free until payday</span>","<span>Free</span>"],["<span>gently set aside</span>","<span>Set aside</span>"]]);
edits.push(["style=\"--orbit-x:${pos.x/11}%;--orbit-y:${pos.y/4.6}%\"","style=\"--orbit-x:${pos.x/11}%;--orbit-y:${pos.y/4.6}%;--mobile-x:${50-41*Math.cos(Math.PI*t)}%;--mobile-y:${65-41*Math.sin(Math.PI*t)}%\""]);
edits.push(["${paydayTrail(progress)}</div>","${paydayTrail(progress)}<svg class=\"mobile-payday-arc\" viewBox=\"0 0 400 400\" preserveAspectRatio=\"none\" fill=\"none\" aria-hidden=\"true\"><path d=\"M36 260 A164 164 0 0 1 364 260\" stroke=\"#fff8e8\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M36 260 A164 164 0 0 1 364 260\" pathLength=\"100\" stroke=\"var(--gold)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"${progress*100} 100\"/></svg></div>"]);
edits.push(["style=\"left:${sun.x/11}%;top:${sun.y/4.6}%\"","style=\"left:${sun.x/11}%;top:${sun.y/4.6}%;--mobile-x:${50-41*Math.cos(Math.PI*progress)}%;--mobile-y:${65-41*Math.sin(Math.PI*progress)}%\""]);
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
page=page.replace('</style>',"\n/* A clean mobile header and a circular payday journey. */\n.bloom-hero .payday-trail>.mobile-payday-arc{display:none}\n@media(max-width:600px){\n .mobile-brand{display:none!important}\n .app:has(.bloom-hero) .topbar h1{display:none}\n .app:has(.bloom-hero) .topbar{align-items:center;min-height:44px;margin-bottom:22px}\n .app:has(.bloom-hero) .welcome{font-size:.95rem;font-weight:600;margin:0}\n .top-actions .status,.top-actions [data-action=\"install\"],.top-actions .add-main{display:none!important}\n .top-actions{padding-top:0}\n .top-actions .icon-btn{width:42px;height:42px;background:transparent;border:0}\n .top-actions .icon-btn svg{width:23px;height:23px}\n .bloom-hero .payday-trail>svg:not(.mobile-payday-arc){display:none}\n .bloom-hero .payday-trail>.mobile-payday-arc{display:block}\n .bloom-hero .bill-marker-layer{display:contents}\n .bloom-hero .bill-marker-layer .bill-orbit{position:absolute;left:var(--mobile-x);top:var(--mobile-y);transform:translate(-50%,-50%);width:34px;height:34px;padding:4px;z-index:7}\n .bloom-hero .day-sun{left:var(--mobile-x)!important;top:var(--mobile-y)!important}\n .bloom-hero .hero-inner{top:142px}\n .bloom-hero .hero-label{font-size:.82rem}\n .bloom-hero .hero-amount{font-size:clamp(4rem,16vw,5rem)}\n .bloom-hero .bill-marker-layer .orbit-tooltip{top:auto;bottom:calc(100% + 7px)}\n}\n"+'</style>');

const formCss=String.raw`/* Native date/select controls must fit their grid track, including on iOS. */
.field-grid,.category-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.field,.field-grid,.category-grid,.modal,.modal form,.onboard-content{min-width:0}
.field input,.field select,.field textarea,.link-box{min-width:0;max-width:100%;box-sizing:border-box}
.link-box{display:block;width:100%;overflow-wrap:anywhere}
.field label,.field small{overflow-wrap:anywhere}
.modal-head h2{min-width:0;overflow-wrap:anywhere}
.modal-head>.icon-btn{flex-shrink:0;align-self:flex-start}
.category-btn{min-width:0;max-width:100%}
.category-btn>span{min-width:0;overflow-wrap:anywhere}
.check-label{align-items:flex-start;overflow-wrap:anywhere}
.check-label input{flex:0 0 18px;margin-top:4px}
.modal .btn,.onboard-content .btn{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.modal .form-actions{flex-wrap:wrap}
.modal .calc-row>span,.modal .calc-row>strong{min-width:0;overflow-wrap:anywhere}
@media(max-width:600px){
 .field-grid{grid-template-columns:minmax(0,1fr);gap:17px}
 .modal .category-grid{grid-template-columns:minmax(0,1fr)}
 .modal .row{flex-wrap:wrap}
 .modal .form-actions{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
 .modal .form-actions .btn{width:100%;min-height:44px}
 .modal .list-row{flex-wrap:wrap;gap:10px}
 .modal .list-row>.grow{flex:1 1 120px}
 .field input[type="date"]{display:block;width:100%;min-inline-size:0}
 .field input[type="date"]::-webkit-date-and-time-value{min-width:0;text-align:left}
}
`;
page=page.replace('</style>',formCss+'</style>');
fs.writeFileSync(folder+'index.html',page);
const hash=crypto.createHash('sha256').update(page).digest('hex').slice(0,12);
const sw=folder+'sw.js';
fs.writeFileSync(sw,fs.readFileSync(sw,'utf8').replace(/bloom-full-h7m4q9x2-[a-f0-9]{12}/,'bloom-full-h7m4q9x2-'+hash));
console.log('Budget Bloom mobile header and circular payday arc prepared.');
const demoFolder='public/demo/';
let demo=fs.readFileSync(demoFolder+'index.html','utf8');
demo=demo.replace('</style>',formCss+'</style>');
fs.writeFileSync(demoFolder+'index.html',demo);
const demoHash=crypto.createHash('sha256').update(demo).digest('hex').slice(0,12);
fs.writeFileSync(demoFolder+'sw.js',fs.readFileSync(demoFolder+'sw.js','utf8').replace(/bloom-demo-[a-f0-9]{12}/,'bloom-demo-'+demoHash));
console.log('Budget Bloom v1.2.6: responsive forms, controls and dialogs prepared.');

// The responsive review harness is built only on the isolated QA branch.
if((process.env.CF_PAGES_BRANCH||'').endsWith('-qa')){
 fs.writeFileSync('public/bloom-form-qa.html',"<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex,nofollow\"><title>Budget Bloom · Responsive QA</title><style>body{font:16px system-ui;background:#dce6e5;margin:0;padding:16px}header{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:16px}button{padding:10px;border:1px solid #859b91;background:white;border-radius:8px;cursor:pointer}iframe{display:block;border:1px solid #859b91;background:white;width:390px;height:820px;max-width:none}</style><header><strong>Responsive form review</strong><button data-width=\"320\">320 px</button><button data-width=\"375\">375 px</button><button data-width=\"390\">390 px</button><button data-width=\"414\">414 px</button><button data-width=\"768\">768 px</button><button data-width=\"1024\">1024 px</button></header><iframe id=\"preview\" title=\"Budget Bloom review\" src=\"./planner-h7m4q9x2/\"></iframe><script>document.querySelectorAll(\"[data-width]\").forEach(b=>b.onclick=()=>{document.querySelector(\"iframe\").style.width=b.dataset.width+\"px\"})</script></html>");
}

await import('./bloom-pairing.mjs');
