const {test}=require('node:test');
const assert=require('node:assert/strict');
const {COMPANY,BASE,PRESETS,MARKET,simulate,bridge}=require('./model.cjs');
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('baseline reproduces the hand-calculated first month',()=>{
 const first=simulate(BASE,PRESETS.baseline).rows[0];
 near(first.opening,120);near(first.leaving,3);near(first.headcount,120);
 near(first.productiveHours,17822.4);assert.equal(first.capacity,7426);
 assert.equal(first.served,7200);near(first.revenue,1296000);
 near(first.cost,1191400);near(first.profit,104600);
});
test('annual baseline fixture, including weighted margin',()=>{
 const t=simulate(BASE,PRESETS.baseline).totals;
 assert.equal(t.unmet,6803);near(t.profit,1529628);
 near(t.margin,t.profit/t.revenue);near(t.coverage,t.served/t.demand);
});
test('identity scenario has no effects',()=>{
 const r=simulate(BASE,PRESETS.baseline); assert.deepEqual(bridge(r,r),{parts:[0,0,0,0],delta:0});
});
test('all market-policy combinations reconcile monthly and annually',()=>{
 for(const m of Object.keys(MARKET))for(const p of Object.values(PRESETS)){
  const a=simulate(BASE,PRESETS.baseline,m),b=simulate(BASE,p,m),d=bridge(a,b);
  assert.equal(b.rows.length,12); near(d.parts.reduce((x,y)=>x+y,0),d.delta);
  for(const r of b.rows){
   near(r.opening-r.leaving+r.hire,r.headcount);near(r.profit,r.revenue-r.cost);
   near(r.cost,r.payroll+r.nonLabor+r.transition);near(r.demand,r.unmet+r.served);
   assert.ok(r.served<=r.capacity&&r.served<=r.demand&&r.headcount>=0);
  }
  near(b.totals.profit,b.totals.revenue-b.totals.cost);
 }
});
test('retention trades cost for improved service at preset assumptions',()=>{
 const a=simulate(BASE,PRESETS.baseline).totals,b=simulate(BASE,PRESETS.retention).totals;
 assert.ok(b.served>a.served);assert.ok(b.leaving<a.leaving);assert.ok(b.profit<a.profit);
});
test('productivity ramps, and saturated demand caps revenue',()=>{
 const a=simulate({...BASE,demand:4000},PRESETS.baseline), b=simulate({...BASE,demand:4000},PRESETS.productivity);
 for(let t=0;t<3;t++){
  assert.ok(Math.abs(b.rows[t].capacity-Math.floor(a.rows[t].productiveHours*(1+.09*(t+1)/3)/COMPANY.hoursPerOrder))<1);
  assert.equal(a.rows[t].revenue,b.rows[t].revenue);
 }
});
test('hiring responds with a ramp, not 100% new-hire delivery',()=>{
 const r=simulate(BASE,PRESETS.hiring).rows[0];
 near(r.productiveHours,(117+7*.5)*160*.94);
});
test('startup is accounted for once; higher absence reduces capacity',()=>{
 const p={...PRESETS.baseline,start:12500},a=simulate(BASE,PRESETS.baseline),b=simulate(BASE,p);
 near(bridge(a,b).delta,-12500);
 assert.ok(simulate({...BASE,absence:10},p).totals.capacity<b.totals.capacity);
});
test('low attrition and low absence never produce negative people rates',()=>{
 const r=simulate({...BASE,attrition:0,absence:0},PRESETS.retention,'up');
 near(r.totals.leaving,0);near(r.rows[0].absence,0);
});
test('invalid and non-finite inputs reject explicitly',()=>{
 for(const [a,p,m] of [[{...BASE,demand:NaN},PRESETS.baseline,'base'],[BASE,{...PRESETS.baseline,target:3.5},'base'],[BASE,PRESETS.baseline,'toString'],[BASE,{...PRESETS.baseline,program:-1},'base'],[{...BASE,attrition:'2.5'},PRESETS.baseline,'base']])assert.throws(()=>simulate(a,p,m),RangeError);
});

const {serviceThreshold}=require('./model.cjs');
test('first profitable service target matches a full grid across plans and markets',()=>{
 for(const market of Object.keys(MARKET)) for(const p of Object.values(PRESETS)){
  const base=simulate(BASE,PRESETS.baseline,market).totals.profit;
  const grid=Array.from({length:31},(_,gain)=>simulate(BASE,{...p,productivity:gain},market).totals);
  for(const target of [90,95,98,99,100]){
   const i=grid.findIndex(t=>t.coverage>=target/100 && t.profit-base>.005);
   const result=serviceThreshold(BASE,p,market,target);
   assert.equal(result?.gain??-1,i);
   if(result) near(result.delta,grid[i].profit-base);
  }
 }
});
test('zero upside at saturation and invalid targets',()=>{
 assert.equal(serviceThreshold({...BASE,demand:4000},PRESETS.baseline,'base',90),null);
 for(const n of [-1,101,NaN])assert.throws(()=>serviceThreshold(BASE,PRESETS.retention,'base',n),RangeError);
});
