import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
try {
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 await page.setContent('<main id="mount"></main>');
 await page.addScriptTag({content:readFileSync('scripts/sales-stage-standard.js','utf8')});
 await page.addScriptTag({content:readFileSync('scripts/collaboration-requests.js','utf8')});
 await page.evaluate(()=>{
  const row=(id,owner,type,extra={})=>({id,external_id:id,owner_auth_id:owner,request_type:type,company:id,phone:'000',province:'تهران',request_status:'جدید',call_count:1,expert_name:'نام تاریخی مشترک',...extra});
  const rows=[row('A-commercial','a','commercial'),row('A-employment','a','employment'),row('A-agency','a','agency'),row('A-referral','a','referral',{referral_department:'support'}),row('A-unclassified','a','unclassified'),row('B-commercial','b','commercial'),row('B-employment','b','employment'),row('B-referral','b','referral',{referral_department:'operations'}),row('M-agency','manager','agency')];
  const f=(id,request_id,completed)=>({id,request_id,interaction_type:'call',created_at:new Date().toISOString(),due_at:new Date().toISOString(),completed_at:completed?new Date().toISOString():null,next_action:'تماس مجدد'});
  const followups=[f('fa','A-commercial',false),f('fa2','A-referral',true),f('fb','B-commercial',false),f('fm','M-agency',true)];
  const profiles=[{id:'a',display_name:'کارشناس اول',role:'sales'},{id:'b',display_name:'کارشناس دوم',role:'sales'},{id:'empty',display_name:'کارشناس بدون درخواست',role:'sales'}];
  window.writes=[];window.reads=[];window.exports=[];
  window.db={from(table){let filters=[];const q={select(){return q},eq(k,v){filters.push([k,v]);return q},order(){return q},limit(){return q},update(v){writes.push({table,v});return q},insert(v){writes.push({table,v});return q},then(resolve,reject){reads.push({table,filters});const source=table==='profiles'?profiles:table==='collaboration_requests'?rows:table==='collaboration_request_followups'?followups:[];return Promise.resolve({error:null,data:source.filter(r=>filters.every(([k,v])=>r[k]===v))}).then(resolve,reject)}};return q}};
  const XLSX={utils:{json_to_sheet(rows){return rows},book_new(){return {}},book_append_sheet(w,s,n){w.sheet=s;w.name=n}},writeFile(w,n){exports.push({name:n,rows:w.sheet})}};
  window.mount=(isManager)=>OnboxCollaborationRequests.mount(document.querySelector('#mount'),{supabase:db,userId:isManager?'manager':'a',isManager,XLSX}); mount(true);
 });
 await page.locator('[data-edit="A-commercial"]').waitFor();
 const table=page.locator('#cr-table tbody tr'), owner=page.locator('#cr-owner-filter'),imp=page.locator('#cr-import-owner'),kpi=()=>page.locator('#cr-kpis strong').allTextContents(),followupKpi=()=>page.locator('#cr-followup-kpis strong').allTextContents();
 assert.equal(await table.count(),9);
 assert.deepEqual(await kpi(),['۲','۲','۲','۲','۱','۲']);
 const beforeReads=await page.evaluate(()=>reads.length);
 await owner.selectOption('a');
 assert.equal(await table.count(),5);assert.deepEqual(await kpi(),['۱','۱','۱','۱','۱','۱']);
 assert.match(await page.locator('#cr-owner-count').innerText(),/۵ از ۵/);
 assert.match(await page.locator('#cr-table').innerText(),/A-commercial/); assert.doesNotMatch(await page.locator('#cr-table').innerText(),/B-commercial/);
 // Both records share the historical expert_name. Actual owner_auth_id is decisive.
 assert.equal(await page.locator('#cr-followup-list [data-complete-followup]').count(),1);
 assert.equal((await followupKpi())[3],'۱');
 assert.match(await page.locator('#cr-expert-report').innerText(),/کارشناس اول/); assert.doesNotMatch(await page.locator('#cr-expert-report').innerText(),/کارشناس دوم/);
 assert.equal(await page.locator('#cr-followup-expert').isDisabled(),true);
 assert.equal(await imp.inputValue(),'');
 await imp.selectOption('b'); assert.equal(await table.count(),5);assert.equal(await owner.inputValue(),'a');
 await page.locator('#cr-export-employment').click();
 await page.locator('#cr-export-daily').click();
 const exported=await page.evaluate(()=>exports);
 assert.deepEqual(exported[0].rows.map(r=>r.شناسه),['A-employment']);
 assert.deepEqual(exported[1].rows.map(r=>r.شناسه).sort(),['A-commercial','A-referral']);
 assert.equal(await page.evaluate(()=>reads.length),beforeReads);assert.equal(await page.evaluate(()=>writes.length),0);
 await page.locator('#cr-reload').click();
 await page.waitForFunction(()=>window.reads.length>=6&&document.querySelector('#cr-owner-filter')?.value==='a'&&document.querySelector('#cr-import-owner')?.value==='b');
 assert.equal(await table.count(),5);
 await owner.selectOption('b');assert.equal(await table.count(),3);assert.deepEqual(await kpi(),['۱','۱','۰','۱','۰','۱']);
 await page.locator('#cr-type').selectOption('referral');assert.equal(await table.count(),1);assert.match(await table.innerText(),/B-referral/);
 await page.locator('#cr-type').selectOption('');
 await owner.selectOption('manager');assert.equal(await table.count(),1);assert.match(await table.innerText(),/M-agency/);
 await owner.selectOption('empty');assert.equal(await table.count(),0);assert.deepEqual(await kpi(),['۰','۰','۰','۰','۰','۰']);
 await owner.selectOption('');assert.equal(await table.count(),9);assert.equal(await page.locator('#cr-followup-expert').isDisabled(),false);
 assert.equal(await page.evaluate(()=>writes.length),0);
 // Staff sessions continue to fetch only the authenticated user's own records.
 await page.evaluate(()=>mount(false));await page.locator('[data-edit="A-commercial"]').waitFor();
 assert.equal(await table.count(),5);assert.equal(await owner.count(),0);assert.equal(await imp.inputValue(),'a');
 assert.equal(await page.evaluate(()=>reads.filter(r=>r.table==='collaboration_requests').at(-1).filters.some(([k,v])=>k==='owner_auth_id'&&v==='a')),true);
 assert.equal(await page.evaluate(()=>writes.length),0);
 console.log('PASS owner-filter UI: independent Excel import ownership, scoped categories/rows/gauges/followups/exports, count, refresh persistence, exact id, manager/no rows/all, staff restriction, zero writes');
} finally { await browser.close(); }
