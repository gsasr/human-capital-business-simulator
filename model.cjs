'use strict';
const VERSION = '1.0.0';
const COMPANY = Object.freeze({initial:120, hours:160, hoursPerOrder:2.4, price:180, variable:48, salary:5800, fixed:130000, departure:4200, hire:2400, ramp:[.5,.8], season:[1,1.02,1.02,1.04,1.04,1.06,1.06,1.08,1.08,1.1,1.1,1.12]});
Object.freeze(COMPANY.ramp); Object.freeze(COMPANY.season);
const BASE = Object.freeze({demand:7200, growth:8, attrition:2.5, absence:6});
const PRESETS = Object.freeze({
  baseline:Object.freeze({target:3, retention:0, productivity:0, program:0, start:0}),
  retention:Object.freeze({target:3, retention:1, productivity:0, program:18000, start:36000}),
  productivity:Object.freeze({target:3, retention:0, productivity:9, program:12500, start:72000}),
  hiring:Object.freeze({target:7, retention:0, productivity:0, program:0, start:0})
});
const MARKET = Object.freeze({down:Object.freeze({demand:.9,absence:2}),base:Object.freeze({demand:1,absence:0}),up:Object.freeze({demand:1.1,absence:-1})});
function bounded(obj,key,lo,hi,integer=false) {
  const x=obj[key]; if(typeof x!=='number'||!Number.isFinite(x)||x<lo||x>hi||(integer&&!Number.isInteger(x))) throw new RangeError(key);
  return x;
}
function simulate(assumptions, policy, market='base') {
  const initialDemand=bounded(assumptions,'demand',4000,12000,true);
  const growth=bounded(assumptions,'growth',-10,35)/100;
  const attrition=bounded(assumptions,'attrition',0,8);
  const a=bounded(assumptions,'absence',0,22);
  const hire=bounded(policy,'target',0,15,true);
  const retention=bounded(policy,'retention',0,4);
  const productivity=bounded(policy,'productivity',0,30)/100;
  const program=bounded(policy,'program',0,100000,true);
  const start=bounded(policy,'start',0,500000,true);
  if(!Object.hasOwn(MARKET,market)) throw new RangeError('market');
  const s=MARKET[market], c=COMPANY, rows=[];
  let experienced=c.initial, priorHires=0, secondHires=0;
  const churn=Math.max(0,attrition-retention)/100;
  const absence=Math.max(0,a+s.absence)/100;
  for(let t=0;t<12;t++) {
    const opening=experienced+priorHires+secondHires;
    const leaving=opening*churn;
    // Exits come proportionally from all cohorts at month start. Fractional values are expectations.
    const mature=(experienced+secondHires)*(1-churn);
    const month2=priorHires*(1-churn);
    const headcount=mature+month2+hire;
    const productiveHours=(mature+month2*c.ramp[1]+hire*c.ramp[0])*c.hours*(1-absence);
    const rampedGain=productivity*Math.min(1,(t+1)/3);
    const capacity=Math.floor(productiveHours*(1+rampedGain)/c.hoursPerOrder+1e-9);
    const demand=Math.round(initialDemand*s.demand*c.season[t]*(1+growth)**(t/11));
    const served=Math.min(demand,capacity), unmet=demand-served, revenue=served*c.price;
    const payroll=headcount*c.salary, nonLabor=served*c.variable+c.fixed;
    const transition=leaving*c.departure+hire*c.hire+program+(t===0?start:0);
    const cost=payroll+nonLabor+transition, profit=revenue-cost;
    rows.push({month:t+1,opening,leaving,hire,headcount,absence,productiveHours,capacity,demand,served,unmet,revenue,payroll,nonLabor,transition,cost,profit});
    experienced=mature; secondHires=month2; priorHires=hire;
  }
  const totals={}; for(const k of ['leaving','hire','capacity','demand','served','unmet','revenue','payroll','nonLabor','transition','cost','profit']) totals[k]=rows.reduce((x,row)=>x+row[k],0);
  totals.coverage=totals.served/totals.demand; totals.margin=totals.revenue?totals.profit/totals.revenue:0;
  totals.endHeadcount=rows.at(-1).headcount;
  return {rows,totals};
}
function bridge(base,plan) {
  const a=base.totals, b=plan.totals;
  const parts=[b.revenue-a.revenue,a.payroll-b.payroll,a.nonLabor-b.nonLabor,a.transition-b.transition];
  return {parts,delta:b.profit-a.profit};
}
// Search a discrete grid. Compare service before rounding for display.
function serviceThreshold(assumptions, policy, market, target) {
  bounded({target}, 'target', 0, 100);
  const baseline = simulate(assumptions, PRESETS.baseline, market).totals;
  for (let gain = 0; gain <= 30; gain++) {
    const t = simulate(assumptions, {...policy, productivity: gain}, market).totals;
    const delta = t.profit - baseline.profit;
    if (delta > 0.005 && t.served * 100 >= target * t.demand) {
      return {gain, delta, coverage: t.coverage};
    }
  }
  return null;
}
if (typeof module !== 'undefined') module.exports={VERSION,COMPANY,BASE,PRESETS,MARKET,simulate,bridge,serviceThreshold};
