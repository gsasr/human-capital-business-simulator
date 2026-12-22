'use strict';
const TEXT={
pt:{
kicker:'Laboratório autoral',hero:'Se a demanda crescer, qual decisão de pessoas preserva o atendimento e a margem? Compare um plano com a operação atual da fictícia Aurora Serviços, mês a mês.',tag:'12 meses · Dados sintéticos · Sem coleta de dados',
inputs:'Mesa de decisão',same:'As premissas de mercado valem para o plano e para a base. Os ajustes de pessoas só mudam o plano.',lever:'Estratégia do plano',market:'Cenário de mercado',common:'Premissas compartilhadas',policy:'Ajustes do plano',run:'Simular',reset:'Restaurar padrão',summary:'Impacto em 12 meses',drivers:'O que explica a diferença?',bridgeHelp:'Variação do resultado operacional do plano versus a base. Custos maiores aparecem como contribuição negativa.',sensitivity:'Se o mercado mudar',sensHelp:'Mesmo plano sob três combinações de demanda e absenteísmo. São testes de estresse, não probabilidades.',timeline:'Dados de cada mês',csv:'Baixar CSV',method:'Como o modelo calcula',footer:'Projeto pessoal de Gabriel Santa Rosa. Exercício didático com premissas fictícias, sem inferência causal ou recomendação de contratação.',
baseline:'Operação atual',retention:'Programa de retenção',productivity:'Ganho de produtividade',hiring:'Contratação acelerada',down:'Demanda −10%, ausência +2 pp',base:'Mercado de referência',up:'Demanda +10%, ausência −1 pp',demand:'Demanda no mês 1 (pedidos)',growth:'Crescimento até mês 12 (%)',attrition:'Saídas mensais na base (%)',absence:'Absenteísmo na base (%)',target:'Contratações por mês',retentionPP:'Redução de saídas (pp)',productivityPct:'Ganho de produtividade (%)',program:'Programa mensal (R$)',start:'Investimento inicial (R$)',
vs:'vs. operação atual, no mesmo mercado',revenue:'Receita do plano',margin:'Margem do plano',profit:'Resultado do plano',coverage:'Demanda atendida',unmet:'Pedidos não atendidos',ending:'Pessoas no mês 12',baseLabel:'Base',delta:'Variação',rows:['Receita','Folha','Custos não laborais','Transição e programa'],sensCols:['Mercado','Margem base','Margem plano','Pedidos não atendidos · plano','Variação do resultado'],months:['Mês','Demanda','Atendidos · base','Atendidos · plano','Pessoas · plano','Resultado · base','Resultado · plano'],
error:'Revise as premissas e use os valores dentro dos limites indicados.',upProfit:'O plano gera mais resultado operacional do que a base neste cenário.',downProfit:'O plano gera menos resultado operacional do que a base neste cenário.',sameProfit:'O resultado operacional coincide com o da base neste cenário.',more:'O plano atende mais pedidos.',less:'O plano atende menos pedidos.',equal:'O volume atendido não muda.',rules:'Modelo determinístico, sem IA generativa. São 120 pessoas no início, 160 horas por pessoa/mês, 2,4 horas de referência por pedido, receita de R$ 180 e custo não laboral de R$ 48 por pedido atendido. A folha mensal é R$ 5.800 por pessoa, mais custos fixos não laborais de R$ 130 mil/mês.',
ramp:'Saídas são estimadas no início do mês e distribuídas entre as coortes. Pessoas novas entregam 50% no 1º mês e 80% no 2º; o ganho de produtividade chega ao patamar escolhido no 3º mês. Saída custa R$ 4.200 e contratação R$ 2.400, separados da folha. Frações de pessoas são expectativas do modelo.',
finance:'Atendimento = menor valor entre demanda e capacidade. Pedidos não atendidos não passam ao mês seguinte. Resultado operacional = receita menos folha, outros custos e programa. A margem é ponderada pela receita; não é fluxo de caixa nem EBITDA observado. Em todos os cenários aplica-se o mesmo preço e a mesma sazonalidade sintética.'
},
en:{
kicker:'Personal lab',hero:'If demand grows, which workforce decision protects service levels and margin? Compare a plan with business as usual at fictional Aurora Services, month by month.',tag:'12 months · Synthetic data · No data collection',
inputs:'Decision inputs',same:'Market assumptions apply to both the plan and baseline. Workforce changes apply only to the plan.',lever:'Workforce plan',market:'Market scenario',common:'Shared assumptions',policy:'Plan levers',run:'Simulate',reset:'Restore defaults',summary:'12-month impact',drivers:'What explains the difference?',bridgeHelp:'Change in operating profit versus baseline. Higher costs are negative contributions.',sensitivity:'When the market shifts',sensHelp:'The same plan under three demand and absence combinations. Stress cases, not probabilities.',timeline:'Monthly results',csv:'Download CSV',method:'How the model works',footer:'Personal project by Gabriel Santa Rosa. A fictional teaching exercise, not a causal estimate or a hiring recommendation.',
baseline:'Business as usual',retention:'Retention program',productivity:'Productivity improvement',hiring:'Accelerated hiring',down:'Demand −10%, absence +2 pp',base:'Reference market',up:'Demand +10%, absence −1 pp',demand:'Month 1 demand (orders)',growth:'Growth to month 12 (%)',attrition:'Baseline monthly exits (%)',absence:'Baseline absence (%)',target:'Hires per month',retentionPP:'Reduction in exits (pp)',productivityPct:'Productivity gain (%)',program:'Monthly program cost (BRL)',start:'Upfront cost (BRL)',
vs:'vs. business as usual in the same market',revenue:'Plan revenue',margin:'Plan margin',profit:'Plan operating profit',coverage:'Demand served',unmet:'Unserved orders',ending:'Month 12 headcount',baseLabel:'Baseline',delta:'Change',rows:['Revenue','Payroll','Non-labor costs','Transition and program'],sensCols:['Market','Baseline margin','Plan margin','Unserved orders · plan','Profit change'],months:['Month','Demand','Served · baseline','Served · plan','Headcount · plan','Profit · baseline','Profit · plan'],
error:'Check the assumptions and use values within the limits shown.',upProfit:'The plan delivers higher operating profit than baseline in this scenario.',downProfit:'The plan delivers lower operating profit than baseline in this scenario.',sameProfit:'Operating profit matches baseline in this scenario.',more:'The plan serves more orders.',less:'The plan serves fewer orders.',equal:'Orders served are unchanged.',rules:'Deterministic model, no generative AI. Starts with 120 people, 160 hours per person per month, 2.4 reference hours per order, BRL 180 revenue and BRL 48 non-labor cost per order served. Monthly payroll is BRL 5,800 per person and fixed non-labor cost is BRL 130,000.',
ramp:'Expected exits occur at the beginning of the month, proportionately across cohorts. New hires deliver 50% in month 1 and 80% in month 2; productivity improvement reaches its full value in month 3. Exits cost BRL 4,200 and hires BRL 2,400, outside payroll. Fractional headcount represents expected values.',
finance:'Orders served are the smaller of demand and capacity. Unserved orders do not carry over. Operating profit is revenue minus payroll, other costs and program costs. Margin is revenue-weighted, not observed EBITDA or cash flow. Prices and hypothetical seasonality are held constant across comparisons.'
}};
const keysA=[['demand',4000,12000,100],['growth',-10,35,1],['attrition',0,8,.1],['absence',0,22,.1]];
const keysP=[['target',0,15,1],['retention',0,4,.1,'retentionPP'],['productivity',0,30,1,'productivityPct'],['program',0,100000,500],['start',0,500000,500]];
const el=id=>document.getElementById(id);
let locale='pt', selected='retention', condition='base', a={...BASE}, policy={...PRESETS[selected]}, results;
const fmt=(x,d=0)=>new Intl.NumberFormat(locale==='pt'?'pt-BR':'en-US',{maximumFractionDigits:d,minimumFractionDigits:d}).format(x);
const cash=x=>new Intl.NumberFormat(locale==='pt'?'pt-BR':'en-US',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(x);
const pct=x=>fmt(100*x,1)+'%';
const signed=(x,f)=>Math.abs(x)<1e-7?f(0):(x>0?'+':'−')+f(Math.abs(x));
const makeFields=(group,keys,obj)=>{el(group).innerHTML=keys.map(([k,min,max,step,label])=>'<div><label for="'+group+'-'+k+'">'+TEXT[locale][label||k]+'</label><input id="'+group+'-'+k+'" type="number" inputmode="decimal" min="'+min+'" max="'+max+'" step="'+step+'" required value="'+obj[k]+'"></div>').join('');};
function init() {
 const tr=TEXT[locale];
 document.documentElement.lang=locale==='pt'?'pt-BR':'en';
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=tr[n.dataset.t]);
 el('lang').textContent=locale==='pt'?'EN':'PT'; el('lang').setAttribute('aria-label',locale==='pt'?'English':'Português');
 el('preset').innerHTML=Object.keys(PRESETS).map(k=>'<option value="'+k+'">'+tr[k]+'</option>').join('');
 el('market').innerHTML=Object.keys(MARKET).map(k=>'<option value="'+k+'">'+tr[k]+'</option>').join('');
 el('preset').value=selected; el('market').value=condition;
 el('monthRegion').setAttribute('aria-label',tr.timeline);el('sensRegion').setAttribute('aria-label',tr.sensitivity);
 makeFields('common',keysA,a);makeFields('policy',keysP,policy);
 el('method').innerHTML=[tr.rules,tr.ramp,tr.finance].map(s=>'<p>'+s+'</p>').join('');
 render();
}
function table(id,heads,rows,active=-1){
 el(id).innerHTML='<thead><tr>'+heads.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map((row,i)=>'<tr'+(i===active?' class="selected"':'')+'>'+row.map((v,j)=>j===0?'<th scope="row">'+v+'</th>':'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody>';
}
// Hold program costs fixed while varying delivery of the assumed productivity gain.
function renderStress() {
 const pt=locale==='pt', tr=TEXT[locale];
 let box=el('stressBox');
 if(!box){
   box=document.createElement('div');
   box.id='stressBox';
   box.innerHTML='<h3 id="stressTitle"></h3><p id="stressNote" class="small"></p><div class="tablebox" role="region" tabindex="0" aria-labelledby="stressTitle"><table id="stress"></table></div><p id="stressResult"></p>';
   el('gridHelp').after(box);
 }
 const gains=[...new Set([Math.max(0,policy.productivity-3),policy.productivity,Math.min(30,policy.productivity+3)])];
 const markets=Object.keys(MARKET), target=Number(el('goal').value);
 let passes=0, worst=Infinity;
 const rows=gains.map(g=>[fmt(g,1)+'%',...markets.map(m=>{
   const base=simulate(a,PRESETS.baseline,m).totals;
   const plan=simulate(a,{...policy,productivity:g},m).totals;
   const change=plan.profit-base.profit;
   const pass=change>0.005 && plan.served*100>=target*plan.demand;
   if(pass)passes++;
   worst=Math.min(worst,change);
   return signed(change,cash)+' · '+pct(plan.coverage)+(pass?(pt?' · atende':' · meets both'):'');
 })]);
 el('stressTitle').textContent=pt?'O plano resiste a uma mudança de demanda?':'Does the plan withstand a demand shift?';
 el('stressNote').textContent=pt?'Variação no resultado anual frente à base do mesmo mercado e percentual de pedidos atendidos. Variamos o ganho em até 3 pontos percentuais, entre 0% e 30%, mantendo o custo do plano. A linha destacada usa o ganho informado.':'Annual profit change vs. the same market baseline and orders served. Gain shifts by up to 3 percentage points within 0–30%, holding plan costs fixed. Highlighted row uses the selected gain.';
 table('stress',[pt?'Ganho':'Gain',...markets.map(m=>tr[m])],rows,gains.indexOf(policy.productivity));
 el('stressResult').textContent=passes+' / '+(gains.length*markets.length)+(pt?' combinações melhoram o resultado e atingem a meta de ':' combinations improve profit and meet the target of ')+target+'%. '+(pt?'Pior variação do resultado: ':'Worst profit change: ')+signed(worst,cash)+(pt?'. Os cenários não têm probabilidades atribuídas.':'. No probabilities assigned.');
}
function renderThreshold() {
 renderStress();
 const pt=locale==='pt';
 const hit=serviceThreshold(a,policy,condition,Number(el('goal').value));
 el('goalTitle').textContent=pt?'Qual ganho de produtividade supera a base?':'What productivity gain beats the baseline?';
 el('goalLabel').textContent=pt?'Atendimento mínimo em 12 meses (%)':'Minimum service over 12 months (%)';
 el('minimum').textContent=hit
   ? (pt?'Primeiro ganho viável de ':'First feasible gain of ')+hit.gain+'% · '+pct(hit.coverage)+(pt?' de atendimento · ':' served · ')+signed(hit.delta,cash)+(pt?' de resultado frente à base.':' in profit vs. baseline.')
   : (pt?'Nenhum ganho testado cumpre a meta e melhora o resultado.':'No tested gain meets the target and raises profit.');
 el('gridHelp').textContent=pt?
 'Varia apenas o ganho de produtividade do último plano simulado, de 0% a 30% em passos de 1 ponto percentual. O custo do programa fica fixo. A meta usa valores sem arredondamento. É um teste de premissas, sem alterar o plano.':
 'Only productivity varies in the last simulated plan, from 0% to 30% in one percentage point steps. Program cost stays fixed. The target uses unrounded service. This sensitivity test leaves the plan unchanged.';
}
el('goal').addEventListener('change',renderThreshold);
function render(){
 renderThreshold();
 const tr=TEXT[locale], base=simulate(a,PRESETS.baseline,condition), plan=simulate(a,policy,condition);
 results={base,plan};
 const b=base.totals,p=plan.totals,change=bridge(base,plan);
 el('comparison').textContent=tr[condition]+' · '+tr.vs;
 const metrics=[['revenue',p.revenue,b.revenue,cash],['profit',p.profit,b.profit,cash],['margin',p.margin,b.margin,pct],['coverage',p.coverage,b.coverage,pct],['unmet',p.unmet,b.unmet,fmt],['ending',p.endHeadcount,b.endHeadcount,n=>fmt(n,1)]];
 el('kpis').innerHTML=metrics.map(([label,v,baseval,f])=>'<div class="kpi"><span>'+tr[label]+'</span><strong>'+f(v)+'</strong><span>'+tr.baseLabel+': '+f(baseval)+'</span></div>').join('');
 el('interpretation').textContent=(Math.abs(change.delta)<.01?tr.sameProfit:change.delta>0?tr.upProfit:tr.downProfit)+' '+(p.served>b.served?tr.more:p.served<b.served?tr.less:tr.equal);
 const max=Math.max(1,...change.parts.map(Math.abs));
 el('bridge').innerHTML=change.parts.map((v,i)=>'<div class="bar"><span>'+tr.rows[i]+'</span><span class="track" aria-hidden="true"><i class="'+(v<0?'neg':'')+'" style="width:'+100*Math.abs(v)/max+'%"></i></span><strong>'+signed(v,cash)+'</strong></div>').join('')+'<p><strong>'+tr.delta+': <span class="'+(change.delta<0?'bad':'good')+'">'+signed(change.delta,cash)+'</span></strong></p>';
 const markets=Object.keys(MARKET);
 table('sensitivity',tr.sensCols,markets.map(key=>{const x=simulate(a,PRESETS.baseline,key),y=simulate(a,policy,key);return [tr[key],pct(x.totals.margin),pct(y.totals.margin),fmt(y.totals.unmet),signed(bridge(x,y).delta,cash)];}),markets.indexOf(condition));
 table('monthly',tr.months,plan.rows.map((r,i)=>[r.month,fmt(r.demand),fmt(base.rows[i].served),fmt(r.served),fmt(r.headcount,1),cash(base.rows[i].profit),cash(r.profit)]));
}
function read(group,keys){return Object.fromEntries(keys.map(([k])=>[k,el(group+'-'+k).valueAsNumber]));}
el('preset').addEventListener('change',e=>{selected=e.target.value;policy={...PRESETS[selected]};makeFields('policy',keysP,policy);el('error').textContent='';el('controls').requestSubmit();});
el('market').addEventListener('change',()=>el('controls').requestSubmit());
el('controls').addEventListener('submit',e=>{e.preventDefault();try{const x=read('common',keysA),y=read('policy',keysP),key=el('market').value;simulate(x,y,key);a=x;policy=y;condition=key;el('error').textContent='';render();}catch{el('error').textContent=TEXT[locale].error;}});
el('reset').addEventListener('click',()=>{el('goal').value='98';selected='retention';condition='base';a={...BASE};policy={...PRESETS[selected]};el('error').textContent='';init();});
el('lang').addEventListener('click',()=>{const f=el('controls');if(f.checkValidity())f.requestSubmit();locale=locale==='pt'?'en':'pt';el('error').textContent='';init();});
el('export').addEventListener('click',()=>{
 const fields=Object.keys(results.plan.rows[0]);
 const lines=[['model','market','case',...fields,...Object.keys(a).map(k=>'shared_'+k),...Object.keys(policy).map(k=>'policy_'+k)].join(',')];
 for(const [kind,out] of Object.entries(results))for(const row of out.rows)lines.push([VERSION,condition,kind,...fields.map(k=>Number(row[k].toFixed(5))),...Object.values(a),...Object.values(kind==='plan'?policy:PRESETS.baseline)].join(','));
 const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download='aurora-cenarios.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
});
init();
