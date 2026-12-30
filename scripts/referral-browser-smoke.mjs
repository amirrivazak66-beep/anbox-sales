import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
try {
 const page=await browser.newPage();
 await page.setContent('<main id="mount"></main>');
 await page.addScriptTag({content:readFileSync('scripts/sales-stage-standard.js','utf8')});
 await page.addScriptTag({content:readFileSync('scripts/collaboration-requests.js','utf8')});
 await page.evaluate(()=>{
  const rows=[{id:'one',owner_auth_id:'expert',company:'نمونه اول',request_type:'commercial',request_status:'جدید',call_count:1,province:'تهران',city:'تهران'},{id:'two',owner_auth_id:'other',company:'نمونه دوم',request_type:'employment',request_status:'جدید',call_count:2}];
  window.rows=rows;window.writes=[];
  window.db={from(table){
   let filters=[],pending;
   const q={select(){return q},eq(k,v){filters.push([k,v]);return q},order(){return q},limit(){return q},update(v){pending=v;return q},then(resolve,reject){
    const records=table==='collaboration_requests'?rows:table==='profiles'?[{id:'expert',role:'sales',display_name:'کارشناس'},{id:'other',role:'sales',display_name:'کارشناس دوم'}]:[];
    const matched=records.filter(r=>filters.every(([k,v])=>r[k]===v));
    if(pending){window.writes.push({filters,payload:pending});matched.forEach(r=>Object.assign(r,pending))}
    return Promise.resolve({data:matched,error:null}).then(resolve,reject);
   }};return q;
  }};
  window.mount=(isManager)=>OnboxCollaborationRequests.mount(document.querySelector('#mount'),{supabase:db,userId:isManager?'manager':'expert',isManager});
  mount(false);
 });
 await page.locator('[data-edit="one"]').waitFor();
 assert.equal(await page.locator('[data-edit="two"]').count(),0);
 await page.locator('[data-edit="one"]').click();
 const type=page.locator('dialog select[name="request_type"]'),department=page.locator('dialog select[name="referral_department"]');
 assert.equal(await department.isVisible(),false);
 await type.selectOption('referral');
 assert.equal(await department.isVisible(),true);
 assert.equal(await department.getAttribute('required'),'');
 await page.locator('dialog button[value="save"]').click();
 assert.equal(await page.evaluate(()=>writes.length),0,'blank required department must not save');
 await department.selectOption('support');
 await page.locator('dialog button[value="save"]').click();
 await page.locator('dialog').waitFor({state:'detached'});
 assert.equal(await page.evaluate(()=>rows[0].referral_department),'support');
 assert.equal(await page.evaluate(()=>writes[0].filters.some(([k,v])=>k==='owner_auth_id'&&v==='expert')),true);
 assert.match(await page.locator('#cr-table').innerText(),/ارجاعی · پشتیبانی/);
 await page.locator('#cr-referral-department').selectOption('operations');
 assert.equal(await page.locator('[data-edit="one"]').count(),0);
 await page.locator('#cr-referral-department').selectOption('support');
 await page.locator('[data-edit="one"]').click();
 assert.equal(await department.inputValue(),'support');
 await department.selectOption('operations');
 await page.locator('dialog button[value="save"]').click();
 await page.locator('dialog').waitFor({state:'detached'});
 assert.equal(await page.evaluate(()=>rows[0].referral_department),'operations');
 await page.locator('#cr-referral-department').selectOption('');
 await page.locator('[data-edit="one"]').click();
 await type.selectOption('agency');
 assert.equal(await department.isVisible(),false);
 await page.locator('dialog button[value="save"]').click();
 await page.locator('dialog').waitFor({state:'detached'});
 assert.equal(await page.evaluate(()=>rows[0].referral_department),null);
 assert.equal(await page.evaluate(()=>rows[0].request_type),'agency');
 assert.equal(await page.evaluate(()=>rows[1].request_type),'employment');
 await page.evaluate(()=>mount(true));
 await page.locator('[data-edit="two"]').waitFor();
 await page.locator('[data-edit="two"]').click();
 await type.selectOption('referral');
 await department.selectOption('operations');
 await page.locator('dialog button[value="save"]').click();
 await page.locator('dialog').waitFor({state:'detached'});
 assert.equal(await page.evaluate(()=>rows[1].referral_department),'operations');
 assert.equal(await page.evaluate(()=>rows[1].owner_auth_id),'other');
 console.log('PASS referral UI: permission scope, required selection, both departments, persisted edit, filter, clear on type change, manager edit');
}finally{await browser.close()}
