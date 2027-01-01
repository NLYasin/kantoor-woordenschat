// Run: node check-unified-work.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
function fn(name){
 const start=html.indexOf('function '+name+'(');
 assert(start>=0,name);
 const end=html.indexOf('\n}',start);
 assert(end>=0,name);
 return html.slice(start,end+2);
}
const names=['heardEvents67','noteHeard67','goalDays66','workClock67','creditTime67','getTodaySeconds'];
const test=names.map(fn).join('\n')+'\n'+`
const day='2027-01-01', todayStr=()=>day, DEVICE_ID='A';
let rows28={}, heardSession67=new Set(), activityLog={[day]:6},myRehearse={1:{[day]:1}},otherRehearse={};
const state28=(k,v)=>rows28[k]=v;
const prodEvents55=()=>[{id:'p1',day},{id:'p2',day}];
const werkEvents56=()=>[{id:'w1',day}];
for(let i=1;i<=40;i++)for(let j=0;j<3;j++)noteHeard67({id:i});
assert.equal(heardEvents67().length,40);
rows28['heard67:B:'+day]=[{id:'B1',cardId:2,day,at:new Date().toISOString()}];
assert.deepEqual(JSON.parse(JSON.stringify(goalDays66().get(day))),{cards:5,active:2,work:1,said:1,heard:40,audio:40,total:48});
rows28.review_reset_at='9999-01-01T00:00:00Z';
assert.equal(heardEvents67().length,0);
assert.equal(goalDays66().get(day).total,9);
let pageActive67=true,currentScreen='tekrar',listenPlaying=false,listenSetupMode=true,st=null,produceSession55=null,overlay=false;
const document={hidden:false,getElementById:()=>({classList:{contains:()=>overlay}})};
assert.equal(workClock67(),false);
currentScreen='cards';assert.equal(workClock67(),true);
currentScreen='produce55';assert.equal(workClock67(),false);
produceSession55={i:0,queue:[1]};assert.equal(workClock67(),true);
currentScreen='listen';document.hidden=true;listenPlaying=true;assert.equal(workClock67(),true);
listenPlaying=false;assert.equal(workClock67(),false);
document.hidden=false;currentScreen='tekrar';overlay=true;st={i:0,queue:[1]};assert.equal(workClock67(),true);
st.i=1;assert.equal(workClock67(),false);
let myTime={},timeLog={},sessionStart=null;
creditTime67(new Date(2026,11,31,23,59,50).getTime(),new Date(2027,0,1,0,0,20).getTime());
assert.equal(myTime['2026-12-31'],10);assert.equal(myTime[day],20);
timeLog=myTime;assert.equal(getTodaySeconds(),20);
pageActive67=false;assert.equal(workClock67(),false);
`;
vm.runInNewContext(test,{assert,Date,Math});
console.log('PASS: scripts, 40 unique listens, manual overlap, device deduplication, reset, all work clocks, midnight split');
