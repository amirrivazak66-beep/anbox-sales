/* Single sales-stage vocabulary used by collaboration forms, reporting and exports. */
(function(global){
'use strict';
const STAGES=Object.freeze([
 {code:1,label:'لیدسازی'},
 {code:2,label:'تماس اولیه و امکان‌سنجی'},
 {code:3,label:'ارسال نرخ‌نامه'},
 {code:4,label:'جلسه مذاکره'},
 {code:5,label:'ارسال پروپوزال'},
 {code:6,label:'عقد قرارداد'}
].map(Object.freeze));
const UNKNOWN='نیازمند بررسی مرحله';
function normalize(value){
 return String(value??'').normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک')
  .replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632))
  .replace(/[\u200c\u200d]/g,' ').replace(/\s+/g,' ').trim();
}
function parseCode(value){
 if(value===null||value===undefined||value==='')return null;
 const s=normalize(value);
 return /^[1-6]$/.test(s)?Number(s):null;
}
const aliases=new Map();
const add=(code,items)=>items.forEach(a=>aliases.set(normalize(a),code));
STAGES.forEach(({code,label})=>add(code,[String(code),label]));
add(1,['لید سازی']);add(2,['تماس اولیه','نیازسنجی','نیاز سنجی','تماس اولیه و امکان سنجی']);
add(3,['ارسال تعرفه','ارسال نرخنامه','ارسال نرخ نامه']);add(4,['مذاکره']);add(6,['قرارداد منعقد شد']);
const terminalStatuses=new Set(['تکمیل شده','ردشده','رد شده','بسته شده','ارجاع به منابع انسانی'].map(normalize));
const activeStatuses=new Set(['جدید','در حال بررسی','نیازمند اطلاعات','در حال پیگیری','در انتظار پاسخ','جلسه/مذاکره'].map(normalize));
const rejectedStatuses=new Set(['ردشده','رد شده'].map(normalize));
const isTerminal=status=>terminalStatuses.has(normalize(status));
const isRejected=status=>rejectedStatuses.has(normalize(status));
function result(code,source,reason=''){return {code,label:STAGES.find(s=>s.code===code)?.label||UNKNOWN,source,reason};}
function classifyLegacy(raw,status){
 const v=normalize(raw);
 if(!v)return result(null,'review','empty');
 if(v==='جدید')return activeStatuses.has(normalize(status))?result(1,'provisional','legacy_new_nonterminal'):result(null,'review',isTerminal(status)?'terminal_new_conflict':'unknown_status_new');
 if(aliases.has(v))return result(aliases.get(v),'legacy_exact');
 // Only numbered labels with a matching full known alias are accepted, not arbitrary prefixed text.
 const numbered=v.match(/^([1-6])[.)،\-]\s*(.+)$/);
 if(numbered&&aliases.get(numbered[2])===Number(numbered[1]))return result(Number(numbered[1]),'legacy_exact');
 return result(null,'review',
  /^(ارسال قرارداد|ساخت پنل|قرارداد نهایی|معرفی خدمات)$/.test(v)?'ambiguous_alias':'raw_not_stage');
}
function classify(record){
 if(record?.request_type!=='commercial')return result(null,'excluded','not_commercial');
 const manual=record.commercial_stage_code;
 if(manual!==null&&manual!==undefined&&manual!==''){
  const code=parseCode(manual);
  return code===null?result(null,'review','invalid_manual_code'):result(code,'manual');
 }
 return classifyLegacy(record.sales_stage,record.request_status);
}
function recordedContract(record){
 return classify(record).code===6&&!isRejected(record?.request_status);
}
function summarize(rows){
 const commercial=rows.filter(r=>r.request_type==='commercial');
 const counts=new Map(STAGES.map(s=>[s.code,0]));
 let unknown=0,provisional=0,manual=0,contracted=0,conflicts=0,active=0,terminal=0;
 const reasons={};
 commercial.forEach(r=>{
  const c=classify(r);const ended=isTerminal(r.request_status);
  if(ended)terminal++;else active++;
  if(c.code===null){unknown++;reasons[c.reason]=(reasons[c.reason]||0)+1;}
  else counts.set(c.code,counts.get(c.code)+1);
  if(c.source==='provisional')provisional++;
  if(c.source==='manual')manual++;
  if(recordedContract(r))contracted++;
  if(c.code===6&&isRejected(r.request_status))conflicts++;
 });
 return {total:commercial.length,stages:STAGES.map(s=>({...s,count:counts.get(s.code)})),unknown,provisional,manual,active,terminal,contracted,conflicts,reasons};
}
global.OnboxSalesStage=Object.freeze({STAGES,UNKNOWN,normalize,parseCode,classifyLegacy,classify,recordedContract,summarize,isTerminal});
})(window);
