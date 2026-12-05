// Follow-up: safe backup restore and direct linking from a fresh installation.
import fs from 'node:fs';
import crypto from 'node:crypto';
import vm from 'node:vm';
const file='public/planner-h7m4q9x2/index.html';
let page=fs.readFileSync(file,'utf8');
const edits=[
["if(a==='restore-confirm'){if(window._morrowRestore){undo=","if(a==='restore-confirm'){if(window._morrowRestore){cloud.disconnect();undo="],
["${btn('Restore my backup','restore','ghost')}</div>","${btn('Restore my backup','restore','ghost')}${CONFIG.cloudEnabled?btn('Link my other device','cloud-sync','ghost'):''}</div>"],
["function cloudModal(kind='sync'){if(state.example","function cloudModal(kind='sync'){if(!state.setup&&kind==='sync'&&CONFIG.cloudEnabled){openModal('Bring your budget with you.',`<div id=\"cloud-content\"><p class=\"intro\">Copy a device code from Settings &gt; Link devices on your existing device. You do not need to set up another budget.</p>${btn('I have a device code','cloud-join')}</div>`);return;}if(state.example"],
['"version":"1.2.0"','"version":"1.2.1"']
];
for(const [before,after] of edits){if(!page.includes(before))throw Error('Expected source missing: '+before);page=page.replace(before,after);}
for(const s of page.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(s[1]);
fs.writeFileSync(file,page);
const hash=crypto.createHash('sha256').update(page).digest('hex').slice(0,12);
const sw='public/planner-h7m4q9x2/sw.js';
fs.writeFileSync(sw,fs.readFileSync(sw,'utf8').replace(/morrow-full-[a-f0-9]{12}/,'morrow-full-'+hash));
const worker='public/_worker.js';
fs.writeFileSync(worker,fs.readFileSync(worker,'utf8').replaceAll("version:'1.2.0'","version:'1.2.1'"));
console.log('Budget Bloom v1.2.1 prepared. Other listing routes preserved.');
