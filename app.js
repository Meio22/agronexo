const I = {
  home:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.3 3.3 0 0 1 0 6.5M18.5 14.5c1.6.8 2.6 2.6 3 5.5"/>',
  leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 13 11"/>',
  plan:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3M13 17h3"/>',
  doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  truck:'<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v6M18 9v6"/>',
  nfe:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  basket:'<path d="M4 10h16l-1.5 10h-13z"/><path d="m8 10 4-6 4 6"/>',
  radar:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 18 6"/>',
  folder:'<path d="M3 6h6l2 2h10v11H3z"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  store:'<path d="M3 9 5 4h14l2 5M4 9v11h16V9M3 9h18"/><path d="M9 20v-6h6v6"/>',
};
const SYMBOL = `<svg class="sym" viewBox="4 72 146 146" role="img" aria-label="Símbolo do Instituto Meio"><path fill-rule="evenodd" fill="#A5027D" d="M 56.335938 208.933594 C 47.265625 208.199219 37.933594 207.074219 26.761719 206.964844 C 17.414062 206.867188 8.96875 193.902344 6.996094 187.578125 C 6.5 185.980469 6.191406 183.21875 6.023438 179.632812 C 30.578125 179.808594 21.539062 178.988281 49.648438 177.585938 C 52.007812 177.46875 54.359375 177.386719 56.710938 177.328125 C 57.285156 187.761719 57.242188 197.546875 56.335938 208.933594 "/><path fill-rule="evenodd" fill="#A5027D" d="M 92.304688 209.40625 C 83.191406 209.488281 75.265625 209.742188 67.617188 209.558594 C 66.0625 198.878906 65.253906 188.011719 64.820312 177.238281 C 74.652344 177.242188 84.546875 177.621094 94.867188 177.964844 C 94.214844 187.640625 93.347656 197.9375 92.304688 209.40625 "/><path fill-rule="evenodd" fill="#A5027D" d="M 138.648438 178.171875 C 137.683594 183.472656 136.417969 188.421875 134.8125 192.824219 C 129.648438 206.984375 109.5 209.398438 102.648438 209.402344 L 104.464844 178.253906 C 110.160156 178.40625 116.355469 177.148438 122.414062 177.140625 C 127.765625 177.136719 132.933594 178.398438 138.648438 178.171875 "/><path fill-rule="evenodd" fill="#A5027D" d="M 56.109375 168.570312 L 32.117188 166.941406 L 5.871094 169.414062 C 5.957031 157.84375 5.304688 144.320312 6.007812 131.214844 C 12.679688 130.890625 22.09375 129.414062 30.683594 129.359375 C 37.363281 129.316406 44.386719 129.308594 51.378906 129.261719 C 52.875 144.367188 54.386719 150.660156 54.914062 155.8125 C 55.378906 160.316406 55.78125 164.527344 56.109375 168.570312 "/><path fill-rule="evenodd" fill="#F6AA42" d="M 95.46875 168.027344 C 91.261719 168.066406 87.808594 167.09375 83.808594 167.144531 C 77.132812 167.226562 70.148438 168.339844 64.542969 168.429688 C 64.339844 159.816406 64.332031 151.3125 63.710938 143.066406 C 63.570312 141.164062 63.445312 139.273438 63.363281 137.402344 C 63.238281 134.605469 62.796875 131.839844 62.75 129.117188 C 64.640625 129.085938 67.898438 128.4375 69.734375 128.320312 L 79.070312 127.722656 L 96.023438 128.324219 C 96.300781 137.839844 95.222656 147.359375 94.914062 156.863281 C 94.792969 160.589844 95.667969 164.308594 95.46875 168.027344 "/><path fill-rule="evenodd" fill="#A5027D" d="M 140.542969 128.847656 C 141.46875 141.609375 141.472656 155.363281 140.109375 167.972656 C 134.34375 167.914062 128.207031 166.527344 121.917969 166.53125 C 116.371094 166.53125 110.699219 167.914062 105.066406 167.949219 L 105.117188 167.113281 L 106.042969 128.132812 L 117.40625 128.699219 Z M 140.542969 128.847656 "/><path fill-rule="evenodd" fill="#A5027D" d="M 109.53125 76.265625 C 119.074219 77.445312 130.320312 79.382812 133.417969 82.484375 C 137.5 86.574219 138.828125 100.609375 139.515625 118.039062 C 134.515625 118.027344 125.386719 119.277344 116.4375 119.492188 C 112.933594 119.574219 109.457031 118.640625 106.269531 118.703125 L 106.3125 116.832031 C 106.59375 105.050781 106.03125 98.242188 107.476562 86.933594 C 107.933594 83.371094 108.769531 79.3125 109.53125 76.265625 "/><path fill-rule="evenodd" fill="#A5027D" d="M 58.496094 74.710938 C 71.007812 74.496094 85.355469 74.457031 97.984375 75.234375 C 94.648438 91.214844 95.085938 102.890625 95.6875 118.835938 C 95.410156 118.835938 95.140625 118.832031 94.886719 118.832031 C 87.097656 118.75 79.816406 117.917969 72.25 117.769531 C 69.285156 117.710938 65.984375 118.335938 63.035156 118.28125 C 61.625 108.601562 59.367188 96.421875 59.433594 90.152344 C 59.46875 86.761719 58.355469 79.617188 58.496094 74.710938 "/><path fill-rule="evenodd" fill="#A5027D" d="M 30.699219 75.222656 C 34.628906 75.261719 41.082031 75.085938 48.871094 74.90625 C 48.925781 78.050781 48.890625 81.34375 48.902344 81.550781 C 49.222656 88.707031 49.417969 102.816406 49.875 110.167969 C 50.046875 113 50.230469 115.640625 50.414062 118.109375 C 36.632812 117.992188 21.667969 118.8125 6.941406 119.703125 C 7.359375 112.019531 6.988281 105.078125 7.023438 101.6875 C 7.136719 90.960938 16.816406 75.046875 30.699219 75.222656 "/></svg>`;
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

const MODULES = [
  {g:'Produtores', items:[{id:'cooperados',l:'Cooperados',i:'users'},{id:'producao',l:'Produtos e produção',i:'leaf'},{id:'resumo-produtores',l:'Resumo produtores',i:'chart'}]},
  {g:'Vendas', items:[{id:'vendas',l:'Vendas',i:'doc',c:2},{id:'clientes',l:'Clientes',i:'users'},{id:'entregas',l:'Entregas',i:'truck'},{id:'financeiro',l:'Financeiro',i:'cash'},{id:'nfe',l:'NF-e',i:'nfe'},{id:'resumo-vendas',l:'Resumo vendas',i:'chart'}]},
  {g:'Compras', items:[{id:'compras',l:'Compras coletivas',i:'basket'},{id:'orcamentos',l:'Orçamentos',i:'list'}]},
  {g:'Inteligência de mercado', items:[{id:'radar-pnae',l:'Radar PNAE',i:'radar'},{id:'radar-comercial',l:'Radar comercial',i:'store'}]},
  {g:'Cooperativa', items:[{id:'documentos',l:'Documentos',i:'folder'},{id:'notificacoes',l:'Notificações e avisos',i:'bell'}]},
  {g:'Gerencial', items:[{id:'gerencial',l:'Configurações e usuários',i:'gear'},{id:'app-cooperado',l:'App do cooperado',i:'phone'},{id:'automacoes',l:'Automações',i:'bolt'}]},
];
const FLAT = MODULES.flatMap(m=>m.items.map(it=>({...it,g:m.g})));

/* ---------- Dados de exemplo ---------- */
const brl = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const n0 = v => v.toLocaleString('pt-BR');
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const NOW=10;
const EX='dados de exemplo do protótipo';

const PRODUTOS=[
 {n:'Alface crespa',u:'kg',dem:1800,off:2150,pr:6.8,season:[1,1,.9,.9,1,1,1,1,1,.95,1,1]},
 {n:'Mandioca de mesa',u:'kg',dem:3200,off:2400,pr:3.9,season:[.8,.7,.8,1,1.1,1.2,1.2,1.1,.9,.8,.75,.8]},
 {n:'Banana prata',u:'kg',dem:2600,off:2900,pr:4.6,season:[1,1,1.1,1.1,1,.9,.8,.8,.9,1,1.1,1.1]},
 {n:'Feijão carioca',u:'kg',dem:1500,off:600,pr:9.2,season:[.2,1.6,1.4,.6,.3,.2,1.2,1.3,.5,.2,.4,.3]},
 {n:'Ovos caipira',u:'dz',dem:900,off:860,pr:14,season:[1,1,1,.95,.9,.85,.85,.9,1,1,.95,1]},
 {n:'Polpa de fruta',u:'kg',dem:700,off:1200,pr:16.5,season:[1.4,1.3,1.1,.9,.7,.6,.6,.7,.9,1.1,1.7,1.6]},
 {n:'Abóbora cabotiá',u:'kg',dem:1100,off:1050,pr:3.4,season:[.8,1,1.2,1.2,1.1,.9,.8,.7,.8,.9,.95,.9]},
 {n:'Mel',u:'kg',dem:240,off:410,pr:38,season:[.4,.3,.3,.6,1,1.4,1.5,1.3,1.2,1.1,1.7,.8]},
 {n:'Farinha de mandioca',u:'kg',dem:800,off:420,pr:11,season:[.7,.6,.7,1,1.2,1.3,1.3,1.2,.9,.7,.52,.6]},
];
const DMD=[.6,1,1,1,1,1,1,1,1,1,1,.5];
const monthly = (p,m) => ({dem:Math.round(p.dem*DMD[m]), off:Math.round(p.off/p.season[NOW]*p.season[m])});

/* ---------- Produtores: cadastro e produção (dados de exemplo, ficam só na memória da página) ---------- */
const CAT={'Alface crespa':'Hortaliça','Mandioca de mesa':'Raiz','Banana prata':'Fruta','Feijão carioca':'Grão','Ovos caipira':'Origem animal','Polpa de fruta':'Processado','Abóbora cabotiá':'Hortaliça','Mel':'Origem animal','Farinha de mandioca':'Processado'};
PRODUTOS.forEach(p=>{p.cat=CAT[p.n]});
const COMUNIDADES=['Córrego Fundo','Serra Alta','Vila Nova','Assentamento 17 de Abril','Lagoa Seca'];
/* nome, propriedade, comunidade, CAF, usa app, cooperado desde, área (ha), [produto, base mensal] */
const COOP_RAW=[
 ['Maria Aparecida Souza','Sítio Boa Esperança','Córrego Fundo','ok',1,2015,4.5,[['Alface crespa',90],['Ovos caipira',40]]],
 ['José Ribamar Lima','Lote 32','Assentamento 17 de Abril','ok',1,2015,12,[['Mandioca de mesa',220],['Farinha de mandioca',60]]],
 ['Ana Cláudia Pereira','Chácara Ipê','Vila Nova','vence',1,2017,3,[['Polpa de fruta',70],['Banana prata',150]]],
 ['Antônio Carlos Ferreira','Sítio Três Irmãos','Córrego Fundo','ok',0,2015,18,[['Feijão carioca',180],['Abóbora cabotiá',120]]],
 ['Rosilene Batista','Sítio Recanto','Serra Alta','pend',1,2024,2,[['Mel',25]]],
 ['Francisco das Chagas','Lote 8','Assentamento 17 de Abril','ok',0,2016,10,[['Banana prata',260],['Mandioca de mesa',180]]],
 ['Luzia Gomes da Silva','Sítio Pé de Serra','Serra Alta','ok',1,2018,5,[['Alface crespa',120],['Abóbora cabotiá',80]]],
 ['Raimundo Nonato Alves','Sítio Santa Luzia','Vila Nova','vence',1,2016,6,[['Ovos caipira',70],['Mel',18]]],
 ['Joana Rodrigues','Sítio Pau-Brasil','Lagoa Seca','ok',1,2019,7,[['Banana prata',200],['Polpa de fruta',40]]],
 ['Sebastião Moreira','Lote 14','Assentamento 17 de Abril','ok',1,2016,15,[['Mandioca de mesa',300],['Feijão carioca',90]]],
 ['Cícera Maria dos Santos','Sítio Alegria','Córrego Fundo','ok',1,2020,3.5,[['Alface crespa',100]]],
 ['Valdemar Costa','Sítio Bom Jesus','Serra Alta','ok',0,2017,20,[['Feijão carioca',220],['Farinha de mandioca',80]]],
 ['Elisângela Ribeiro','Chácara Sol Nascente','Lagoa Seca','ok',1,2021,2.5,[['Ovos caipira',55]]],
 ['Pedro Henrique Araújo','Lote 41','Assentamento 17 de Abril','vence',1,2022,9,[['Abóbora cabotiá',140],['Mandioca de mesa',120]]],
 ['Terezinha de Jesus Lopes','Sítio Cachoeira','Vila Nova','ok',1,2015,4,[['Polpa de fruta',90],['Mel',15]]],
 ['Manoel Messias Freitas','Sítio Canaã','Lagoa Seca','ok',0,2018,11,[['Banana prata',180]]],
 ['Francisca Oliveira','Sítio Riacho Doce','Córrego Fundo','pend',0,2025,3,[['Alface crespa',60],['Ovos caipira',30]]],
 ['Gilberto Nascimento','Lote 3','Assentamento 17 de Abril','ok',1,2016,14,[['Farinha de mandioca',110]]],
 ['Lucineide Barros','Sítio Flor do Campo','Serra Alta','ok',1,2019,5,[['Mel',30],['Polpa de fruta',35]]],
 ['Adailton Souza Melo','Sítio Primavera','Vila Nova','ok',1,2020,8,[['Abóbora cabotiá',100],['Feijão carioca',70]]],
];
const pad3=i=>String(i).padStart(3,'0');
const PRODUCAO={};
const COOP=COOP_RAW.map((r,i)=>{
  const mat=pad3(i+1); PRODUCAO[mat]={};
  r[7].forEach(([n,b])=>{const p=PRODUTOS.find(x=>x.n===n); PRODUCAO[mat][n]=p.season.map(s=>Math.round(b*s/5)*5)});
  return {mat,n:r[0],c:r[1],com:r[2],caf:r[3],app:!!r[4],desde:r[5],area:r[6],lim:((i*37)%88+8)/100,prod:r[7].map(x=>x[0])};
});
const sum=a=>a.reduce((x,y)=>x+y,0);
const pByN=n=>PRODUTOS.find(p=>p.n===n);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const slug=s=>norm(s).replace(/[^a-z0-9]/g,'');
const UNID={kg:['quilo','kg'],dz:['dúzia','dúzias'],un:['unidade','unidades']};
const unNome=u=>(UNID[u]||[u,u])[0], unPl=u=>(UNID[u]||[u,u])[1];
const fq=(v,u)=>u==='dz'?n0(Math.round(v))+' dz':(!u||u==='kg')?(v>=1000?(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+' t':n0(Math.round(v))+' kg'):n0(Math.round(v))+' '+u;
const fqShort=(v,u)=>!v?'–':u==='kg'&&v>=1000?(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+' t':n0(v);
const nextMat=()=>pad3(COOP.length+1);
const cafPill=c=>({ok:['CAF ativa','p-ok'],vence:['CAF vence em 60 dias','p-warn'],pend:['CAF pendente','p-bad']}[c]);
const ST={q:'',com:'Todas',sel:null,novo:false,flash:null,keep:false,pc:'001',ptab:0,novoProd:false,mes:NOW};
function syncProd(mat){const c=COOP.find(x=>x.mat===mat); if(c) c.prod=Object.keys(PRODUCAO[mat]);}
/* ---------- Vendas: demandas, pedidos, contratos e alocação (dados de exemplo, só na memória da página) ---------- */
const ETAPAS=[['demanda','Demandas','Demanda cadastrada','Cliente e itens'],['pedido','Pedidos','Pedido confirmado','Cliente aceitou'],['contrato','Contratos a alocar','Contrato anexado','Documento assinado'],['alocado','Em execução','Produtores alocados','Quem entrega o quê']];
const etapaIdx=e=>ETAPAS.findIndex(x=>x[0]===e);
const REGULADO=['PNAE','PAA'];
const mkItem=(p,q,a,b)=>({p,pr:pByN(p).pr,q:MESES.map((_,m)=>m>=a&&m<=b?q:0)});
const VENDAS=[
 {id:'V001',ref:'PNAE 012/2026',tipo:'PNAE',forma:'Contrato',cli:'Prefeitura de Município A',mun:'Município A',ano:2026,ini:1,fim:11,etapa:'alocado',doc:{num:'012/2026',data:'2026-02-03',arq:'contrato_pnae_012_2026.pdf'},
  itens:[mkItem('Alface crespa',200,1,11),mkItem('Banana prata',400,1,11),mkItem('Mandioca de mesa',250,1,11),mkItem('Ovos caipira',120,1,11)]},
 {id:'V002',ref:'PAA-CDS 044/2026',tipo:'PAA',forma:'Contrato',cli:'Conab, superintendência regional',mun:'Sede',ano:2026,ini:4,fim:11,etapa:'alocado',doc:{num:'CDS 044/2026',data:'2026-04-22',arq:'paa_cds_044_2026.pdf'},
  itens:[mkItem('Mandioca de mesa',350,4,11),mkItem('Farinha de mandioca',120,4,11),mkItem('Feijão carioca',300,6,7)]},
 {id:'V003',ref:'PNAE 031/2026',tipo:'PNAE',forma:'Contrato',cli:'Secretaria Estadual de Educação',mun:'Regional sul',ano:2026,ini:2,fim:11,etapa:'alocado',doc:{num:'031/2026',data:'2026-02-27',arq:'contrato_see_031_2026.pdf'},
  itens:[mkItem('Polpa de fruta',100,2,11),mkItem('Mel',30,2,11),mkItem('Abóbora cabotiá',150,2,11)]},
 {id:'V004',ref:'PNAE 007/2026',tipo:'PNAE',forma:'Contrato',cli:'Prefeitura de Município B',mun:'Município B',ano:2026,ini:10,fim:11,etapa:'contrato',doc:{num:'007/2026',data:'2026-10-28',arq:'contrato_pnae_007_2026.pdf'},
  itens:[mkItem('Alface crespa',100,10,11),mkItem('Abóbora cabotiá',120,10,11),mkItem('Ovos caipira',50,10,11)]},
 {id:'V005',ref:'OS 2026-09',tipo:'Privado',forma:'Ordem de serviço',cli:'Rede de Mercados Bom Preço',mun:'Sede',ano:2026,ini:10,fim:11,etapa:'pedido',doc:null,
  itens:[mkItem('Banana prata',200,10,11),mkItem('Ovos caipira',40,10,11)]},
 {id:'V006',ref:'RES-2026-03',tipo:'Institucional',forma:'Contrato',cli:'Restaurante Universitário',mun:'Sede',ano:2026,ini:10,fim:11,etapa:'pedido',doc:null,
  itens:[mkItem('Alface crespa',40,10,11),mkItem('Polpa de fruta',30,10,11)]},
 {id:'V007',ref:'Chamada pública 03/2026',tipo:'PNAE',forma:'Contrato',cli:'Prefeitura de Município C',mun:'Município C',ano:2027,ini:1,fim:5,etapa:'demanda',doc:null,
  itens:[mkItem('Banana prata',150,1,5),mkItem('Alface crespa',80,1,5),mkItem('Polpa de fruta',60,1,5),mkItem('Mel',20,1,5)]},
 {id:'V008',ref:'Chamada pública 11/2026',tipo:'PNAE',forma:'Contrato',cli:'Prefeitura de Município D',mun:'Município D',ano:2027,ini:1,fim:5,etapa:'demanda',doc:null,
  itens:[mkItem('Mandioca de mesa',200,1,5),mkItem('Feijão carioca',100,1,2),mkItem('Ovos caipira',60,1,5)]},
];
VENDAS.forEach(v=>{v.aloc={}});
Object.assign(ST,{vsel:null,vitem:0,vf:'todas',novaV:false,draft:null,emes:NOW});

const per=v=>`${MESES[v.ini]} a ${MESES[v.fim]}/${v.ano}`;
const vTot=v=>sum(v.itens.map(it=>sum(it.q)*it.pr));
const allocOf=(v,p,mat)=>(v.aloc[p]&&v.aloc[p][mat])||Array(12).fill(0);
const allocMonth=(v,p,m)=>sum(Object.values(v.aloc[p]||{}).map(a=>a[m]));
/* produção do cooperado no mês, menos o que já está alocado a outras vendas do mesmo ano */
function usedElsewhere(v,mat,p,m){return sum(VENDAS.filter(x=>x!==v&&x.ano===v.ano&&x.aloc[p]&&x.aloc[p][mat]).map(x=>x.aloc[p][mat][m]))}
const avail=(v,mat,p,m)=>Math.max(0,((PRODUCAO[mat]&&PRODUCAO[mat][p])||[])[m]-usedElsewhere(v,mat,p,m)||0);
const podeVender=(v,c)=>!(REGULADO.includes(v.tipo)&&c.caf==='pend');
function coverV(v){let d=0,a=0;v.itens.forEach(it=>it.q.forEach((q,m)=>{if(q){d+=q;a+=Math.min(q,allocMonth(v,it.p,m))}}));return d?a/d:0}
function coverItem(v,it){let d=0,a=0;it.q.forEach((q,m)=>{if(q){d+=q;a+=Math.min(q,allocMonth(v,it.p,m))}});return d?a/d:0}
/* quanto da demanda a produção cadastrada consegue cobrir, antes de alocar */
function potencial(v){let d=0,a=0;v.itens.forEach(it=>it.q.forEach((q,m)=>{if(q){d+=q;a+=Math.min(q,sum(COOP.filter(c=>podeVender(v,c)).map(c=>avail(v,c.mat,it.p,m))))}}));return d?a/d:0}
/* sugestão: divide a demanda do mês na proporção do que cada cooperado tem disponível */
function autoAloc(v,k){
  const it=v.itens[k]; v.aloc[it.p]={};
  it.q.forEach((need,m)=>{
    if(!need) return;
    const cs=COOP.filter(c=>podeVender(v,c)&&PRODUCAO[c.mat][it.p]).map(c=>({mat:c.mat,a:avail(v,c.mat,it.p,m)})).filter(x=>x.a>0);
    const tot=sum(cs.map(x=>x.a)); if(!tot) return;
    cs.forEach(x=>{x.g=tot<=need?x.a:Math.floor(need*x.a/tot)});
    let rest=Math.min(need,tot)-sum(cs.map(x=>x.g));
    cs.sort((a,b)=>(b.a-b.g)-(a.a-a.g)).forEach(x=>{const add=Math.min(rest,x.a-x.g);x.g+=add;rest-=add});
    cs.forEach(x=>{if(!x.g)return;(v.aloc[it.p][x.mat]=v.aloc[it.p][x.mat]||Array(12).fill(0))[m]=x.g});
  });
}
VENDAS.filter(v=>v.etapa==='alocado').forEach(v=>v.itens.forEach((_,k)=>autoAloc(v,k)));
/* entregue = alocado nos meses que já passaram, limitado à demanda */
function entregues(){const out=[];VENDAS.forEach(v=>{if(v.etapa!=='alocado'||v.ano!==2026)return;v.itens.forEach(it=>{for(let m=0;m<NOW;m++){const q=Math.min(it.q[m],allocMonth(v,it.p,m));if(q>0)out.push({v,p:it.p,u:pByN(it.p).u,m,q,val:q*it.pr})}})});return out}
function repasses(m){const R={};VENDAS.forEach(v=>{if(v.etapa!=='alocado'||v.ano!==2026)return;v.itens.forEach(it=>{Object.entries(v.aloc[it.p]||{}).forEach(([mat,a])=>{if(!a[m])return;const r=R[mat]=R[mat]||{mat,n:COOP.find(c=>c.mat===mat).n,bruto:0,itens:[]};r.bruto+=a[m]*it.pr;r.itens.push(it.p)})})});
  return Object.values(R).map(r=>({...r,liq:r.bruto*(1-CONF.taxa),itens:[...new Set(r.itens)].join(', ')})).sort((a,b)=>b.liq-a.liq)}
const MUNIC=[
 {m:'Município A',rep:2900000,af:.47,coop:3},{m:'Município B',rep:1350000,af:.31,coop:2},{m:'Município C',rep:860000,af:.22,coop:1},{m:'Município D',rep:2100000,af:.38,coop:4},{m:'Município E',rep:410000,af:.51,coop:1},
];

/* ---------- auxiliares ---------- */
const status = (dem,off) => { const r=off/dem; if(r<.85) return ['Falta','p-bad']; if(r>1.2) return ['Sobra','p-warn']; return ['Atendido','p-ok']; };
const pct = v => Math.round(v*100)+'%';
const TRACO = `<svg class="traco" viewBox="0 0 340 150" aria-hidden="true"><path d="M340 34 C 250 40, 210 120, 120 118 S 30 150, 10 150" fill="none" stroke="#F6AA42" stroke-width="3" stroke-linecap="round"/></svg>`;
const ph = (eb,h,p,btns='') => `<section class="band">${TRACO}<div class="in"><div class="eb">${eb}</div><h1>${h}</h1>${p?`<p>${p}</p>`:''}${btns?`<div class="btns">${btns}</div>`:''}</div></section><!--/band-->`;
const tag = s => ({ok:['Em dia','p-ok'],warn:['Atenção','p-warn'],bad:['Atrasado','p-bad']}[s]);
const pill = ([t,c]) => `<span class="pill ${c}">${t}</span>`;
const src = t => `<p class="src">Fonte: ${t}.</p>`;
const bar = (v,cls='') => `<div style="display:flex;gap:8px;align-items:center"><div class="bar ${cls}" style="flex:1"><i style="width:${Math.min(1,v)*100}%"></i></div><span class="num small">${pct(v)}</span></div>`;
const entregaPill = s => pill(s==='Falta produto'?[s,'p-bad']:s==='Programada'?[s,'']:[s,'p-brand']);

const V = {};

/* ---------- Produtores · passo 1: cooperados ---------- */
V.cooperados = () => {
  if(ST.imp) return impView();
  if(ST.novo) return coopForm();
  const sel=ST.sel&&COOP.find(c=>c.mat===ST.sel); if(sel) return coopDetail(sel);
  const ven=COOP.filter(c=>c.caf==='vence').length, pend=COOP.filter(c=>c.caf==='pend').length, semProd=COOP.filter(c=>!c.prod.length).length;
  const fl=ST.flash&&COOP.find(c=>c.mat===ST.flash);
  return ph('Produtores · passo 1','Cooperados','Cadastro dos cooperados produtores. Cada um recebe uma matrícula sequencial, a partir de 001.','<button class="btn pri" onclick="ST.novo=true;ST.fc=fcNovo();render();scrollTo(0,0)">Novo cooperado</button><button class="btn" onclick="ST.imp={fase:\'upload\'};ST.expMsg=null;render();scrollTo(0,0)">Importar planilha</button><button class="btn" onclick="baixarPlanilha(false)">Exportar planilha</button>')
  +(ST.expMsg?`<div class="note row" style="align-items:center"><div>${pill(ST.expMsg)}</div><button class="btn sm" onclick="ST.expMsg=null;render()">Fechar</button></div>`:'')
  +(fl?`<div class="note row" style="align-items:center"><div><b>Cooperado ${fl.mat} cadastrado: ${esc(fl.n)}.</b> ${fl.prod.length?'Produção de '+fl.prod.length+' '+(fl.prod.length===1?'produto cadastrada':'produtos cadastrada')+'.':'Próximo passo: informar o que produz e em que meses.'}</div><div class="btns"><button class="btn sm pri" onclick="ST.pc='${fl.mat}';ST.ptab=0;ST.flash=null;go('producao')">Cadastrar produção</button><button class="btn sm" onclick="ST.flash=null;render()">Fechar</button></div></div>`:'')
  +`<div class="grid g4">
    <button class="panel kpi click" onclick="coopFiltro('mat','')"><span class="l">Cooperados ativos</span><span class="v">${COOP.length}</span><span class="d">matrículas 001 a ${pad3(COOP.length)}</span></button>
    <button class="panel kpi click" onclick="coopFiltro('caf','reg')"><span class="l">CAF a regularizar</span><span class="v">${ven+pend}</span><span class="d">${ven} vencem em 60 dias, ${pend} pendentes</span></button>
    <button class="panel kpi click" onclick="coopFiltro('cota','atr')"><span class="l">Cota atrasada</span><span class="v">${COOP.filter(cotaAtrasada).length}</span><span class="d">ver em Financeiro, aba Cotas</span></button>
    <button class="panel kpi click" onclick="coopFiltro('prod','__sem')"><span class="l">Sem produção cadastrada</span><span class="v">${semProd}</span><span class="d">${semProd?'próximo passo: produtos e produção':'todos já informaram o que produzem'}</span></button></div>
  <section class="panel"><div class="row"><h2>Lista de cooperados</h2><button class="btn sm" onclick="ST.fl=FL0();render()">Limpar filtros</button></div><p class="sub">Use a linha de filtros abaixo dos títulos para combinar critérios em qualquer coluna.</p>
  <div class="tbl-wrap" style="margin-top:10px"><table class="ftbl"><thead><tr><th>Matrícula</th><th>Cooperado</th><th>Comunidade</th><th>Posse</th><th class="r">Área plantada</th><th>Produz</th><th>CAF</th><th>Cota</th><th>Limite anual usado</th><th>App</th></tr>${coopFiltros()}</thead><tbody id="coopBody"></tbody></table></div><p class="src" id="coopCount"></p></section>`;
};
function coopRows(){
  const b=document.getElementById('coopBody'); if(!b) return;
  const L=COOP.filter(coopFiltra);
  b.innerHTML=L.map(c=>`<tr class="click" tabindex="0" onclick="openCoop('${c.mat}')" onkeydown="if(event.key==='Enter')openCoop('${c.mat}')"><td class="code">${c.mat}</td><td><b>${esc(c.n)}</b><div class="small muted">${esc(c.c)}</div></td><td>${esc(c.com)}</td><td>${posseTxt(c.posse)}</td><td class="r num">${c.areaPl?c.areaPl.toLocaleString('pt-BR')+' ha':'–'}</td><td class="small">${c.prod.length?c.prod.map(esc).join(', '):'<span class="muted">nada cadastrado ainda</span>'}</td><td>${pill(cafPill(c.caf))}</td><td>${pill(cotaPill(c))}</td><td>${bar(limUso(c),limUso(c)>.85?'warn':'')}</td><td>${c.app?pill(['Ativo','p-ok']):pill(['Sem acesso',''])}</td></tr>`).join('')
    ||`<tr><td colspan="10" class="muted">Nenhum cooperado com esses filtros. Use Limpar filtros.</td></tr>`;
  document.getElementById('coopCount').textContent=`Mostrando ${L.length} de ${COOP.length} cooperados · clique em uma linha para ver o cadastro · ${EX}`;
}
function openCoop(m){ST.sel=m;ST.keep=true;if(route()==='cooperados'){render()}else{go('cooperados')}scrollTo(0,0)}
const spark=q=>{const mx=Math.max(1,...q);return `<svg viewBox="0 0 120 26" width="120" height="26" role="img" aria-label="Produção de janeiro a dezembro">${q.map((v,i)=>`<rect x="${i*10+1}" y="${25-v/mx*24}" width="8" height="${Math.max(v?1:0,v/mx*24)}" rx="1" fill="${i===NOW?'var(--amarelo)':'var(--s2)'}"/>`).join('')}</svg>`};
function coopDetail(c){
  const P=PRODUCAO[c.mat];
  const rows=c.prod.map(n=>{const p=pByN(n)||{u:'kg'},q=P[n];
    return `<tr><td><b>${esc(n)}</b><div class="small muted">em ${unPl(p.u)}</div></td><td class="r num"><b>${fq(sum(q),p.u)}</b></td>${q.map((v,m)=>`<td class="r num ${m===NOW?'cur':''}">${v?n0(v):'<span class="muted">0</span>'}</td>`).join('')}</tr>`}).join('');
  const nome1=esc(c.n.split(' ')[0]);
  return ph('Produtores · cooperado '+c.mat,esc(c.n),`${esc(c.c)} · ${esc(c.com)}`,`<button class="btn pri" onclick="ST.pc='${c.mat}';ST.ptab=0;go('producao')">Editar produção</button><button class="btn" onclick="ST.sel=null;render()">Voltar à lista</button>`)
  +`<section class="panel"><h2>O que produz</h2><p class="sub">Produção prevista de cada produto, mês a mês. A coluna No ano é a soma dos meses. Em destaque, o mês atual.</p>
   ${c.prod.length?`<div class="tbl-wrap"><table class="qtbl mtbl"><thead><tr><th>Produto</th><th class="r">No ano</th>${MESES.map((m,i)=>`<th class="r ${i===NOW?'cur':''}">${m}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`
   :`<div class="note">Ainda não informamos o que ${nome1} produz. <button class="btn sm pri" onclick="ST.pc='${c.mat}';ST.ptab=0;go('producao')">Cadastrar produção</button></div>`}</section>
  <section class="panel"><h2>Cadastro</h2><dl class="kv" style="margin-top:10px"><dt>Matrícula</dt><dd>${c.mat}</dd><dt>Propriedade</dt><dd>${esc(c.c)}</dd><dt>Comunidade</dt><dd>${esc(c.com)}</dd><dt>Cooperado desde</dt><dd>${c.desde}</dd><dt>Posse da terra</dt><dd>${posseTxt(c.posse)}</dd><dt>Área produtiva</dt><dd>${c.area?c.area.toLocaleString('pt-BR')+' ha':'não informada'}</dd><dt>Área plantada</dt><dd>${c.areaPl?c.areaPl.toLocaleString('pt-BR')+' ha':'não informada'}</dd><dt>Cota-parte</dt><dd>${pill(cotaPill(c))}</dd><dt>CAF</dt><dd>${pill(cafPill(c.caf))}</dd><dt>App do cooperado</dt><dd>${c.app?'Ativo':'Sem acesso'}</dd></dl>
   <div style="margin-top:12px">${cotaStrip(c)} <span class="small muted">cota de janeiro a dezembro</span></div><div style="margin-top:16px;max-width:420px"><div class="small muted" style="margin-bottom:4px">Limite anual de venda institucional usado</div>${bar(limUso(c),limUso(c)>.85?'warn':'')}</div></section>`;
}
function coopForm(){
  const m=nextMat(), f=ST.fc||(ST.fc=fcNovo()), opt=(a,v)=>a.map(([k,t])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(t)}</option>`).join('');
  const inp=(id,lab,k,extra='')=>`<div class="field"><label for="${id}">${lab}</label><input class="inp" id="${id}" value="${esc(f[k])}" oninput="ST.fc.${k}=this.value" ${extra}></div>`;
  return ph('Produtores · passo 1','Novo cooperado',`A matrícula ${m} é atribuída automaticamente, na ordem do cadastro.`)
  +`<form class="panel" id="fCoop" onsubmit="return saveCoop(event)" novalidate><h2 style="font-size:16px">Cadastro</h2><div class="form" style="margin-top:10px">
    <div class="field"><label for="fMat">Matrícula</label><input class="inp" id="fMat" value="${m}" disabled></div>
    ${inp('fNome','Nome completo','n','autocomplete="off"')}${inp('fProp','Propriedade','prop','placeholder="Sítio, chácara ou lote"')}
    <div class="field"><label for="fCom">Comunidade</label><select class="inp" id="fCom" onchange="ST.fc.com=this.value">${opt(COMUNIDADES.map(x=>[x,x]),f.com)}</select></div>
    <div class="field"><label for="fCaf">Situação da CAF</label><select class="inp" id="fCaf" onchange="ST.fc.caf=this.value">${opt([['ok','Ativa'],['vence','Vence em até 60 dias'],['pend','Pendente']],f.caf)}</select></div>
    <div class="field"><label for="fPos">Posse da terra</label><select class="inp" id="fPos" onchange="ST.fc.posse=this.value">${opt(POSSE,f.posse)}</select></div>
    ${inp('fCafN','Número da CAF','cafn','placeholder="Opcional"')}${inp('fArea','Área produtiva (ha)','area','type="number" min="0" step="0.5"')}${inp('fAreaPl','Área plantada (ha)','areaPl','type="number" min="0" step="0.5"')}
    <div class="field"><label for="fApp">Vai usar o app do cooperado?</label><select class="inp" id="fApp" onchange="ST.fc.app=this.value">${opt([['sim','Sim, enviar convite'],['nao','Não por enquanto']],f.app)}</select></div>
  </div>${fcProdHtml()}<p class="small" id="fErr" role="alert" style="margin:12px 0 0"></p>
  <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Salvar cooperado</button><button class="btn" type="button" onclick="ST.novo=false;ST.fc=null;render()">Cancelar</button></div></form>`;
}
function saveCoop(e){
  e.preventDefault();
  const f=ST.fc, nome=sanNome(f.n), err=t=>{document.getElementById('fErr').innerHTML=pill([t,'p-bad']);return false};
  if(nome.length<3){err('Informe o nome completo para salvar o cadastro');document.getElementById('fNome').focus();return false;}
  const vazio=f.prod.find(r=>!sum(r.q)); if(vazio) return err(`Informe a produção mês a mês de ${vazio.p} ou remova a linha`);
  const mat=nextMat(); PRODUCAO[mat]={}; f.prod.forEach(r=>{PRODUCAO[mat][r.p]=r.q.slice()});
  COOP.push({mat,n:nome,c:sanNome(f.prop)||'Propriedade não informada',com:f.com,caf:f.caf,posse:f.posse,app:f.app==='sim',desde:HOJE.getFullYear(),area:parseFloat(f.area)||0,areaPl:parseFloat(f.areaPl)||0,cota:cotaNova(),lim:0,prod:[]});
  syncProd(mat);ST.novo=false;ST.fc=null;ST.flash=mat;ST.q='';ST.com='Todas';ST.fl=FL0();render();scrollTo(0,0);return false;
}

/* ---------- Produtores · passo 2: produtos e produção ---------- */
V.producao = () => {
  const tabs=['Produção por cooperado','Produtos cadastrados'];
  return ph('Produtores · passo 2','Produtos e produção','O que cada cooperado produz, quanto e em que meses. Essa é a base do resumo e da alocação de produtores nas vendas.',ST.ptab===1?'<button class="btn pri" onclick="ST.novoProd=true;render()">Novo produto</button>':'')
  +`<div class="tabs">${tabs.map((t,i)=>`<button class="tab ${i===ST.ptab?'on':''}" onclick="ST.ptab=${i};render()">${t}</button>`).join('')}</div>`
  +(ST.ptab===0?prodGrid():prodCatalog());
};
function prodGrid(){
  if(ST.pmode==='prod') return prodByProduct();
  const c=COOP.find(x=>x.mat===ST.pc)||COOP[0], P=PRODUCAO[c.mat], faltam=PRODUTOS.filter(p=>!P[p.n]);
  const rows=Object.keys(P).map(n=>{const p=pByN(n);
    return `<tr><td><b>${esc(n)}</b><div class="small muted">${'em '+unPl(p.u)}</div></td><td class="r num"><b id="tot-${slug(n)}">${fq(sum(P[n]),p.u)}</b></td>${P[n].map((v,m)=>`<td><input class="inp qty" type="number" min="0" step="5" value="${v}" aria-label="${esc(n)}, ${MESES[m]}" oninput="setQ('${c.mat}','${n}',${m},this.value)"></td>`).join('')}<td><button class="btn sm" onclick="delProd('${c.mat}','${n}')" aria-label="Remover ${esc(n)}">Remover</button></td></tr>`}).join('');
  return `<section class="panel"><div class="toolbar">
    <div class="field" style="width:200px"><label for="pmSel">Ver por</label><select class="inp" id="pmSel" onchange="ST.pmode=this.value;render()"><option value="coop" selected>Cooperado</option><option value="prod">Produto</option></select></div>
    <div class="field" style="flex:1 1 280px;max-width:420px"><label for="pcSel">Cooperado</label><select class="inp" id="pcSel" onchange="ST.pc=this.value;render()">${COOP.map(x=>`<option value="${x.mat}" ${x.mat===c.mat?'selected':''}>${x.mat} · ${esc(x.n)}</option>`).join('')}</select></div>
    ${faltam.length?`<div class="field" style="flex:1 1 280px;max-width:420px"><label for="addSel">Adicionar produto</label><div style="display:flex;gap:8px"><select class="inp" id="addSel">${faltam.map(p=>`<option>${esc(p.n)}</option>`).join('')}</select><button class="btn" type="button" onclick="addProd('${c.mat}',document.getElementById('addSel').value)">Adicionar</button></div></div>`:''}
    <button class="btn" type="button" onclick="openCoop('${c.mat}')">Ver cadastro</button></div>
  <p class="sub" style="margin-top:14px">Quantidade que ${esc(c.n.split(' ')[0])} espera colher em cada mês. O resumo dos produtores atualiza na hora.</p>
  ${Object.keys(P).length?`<div class="tbl-wrap"><table class="qtbl"><thead><tr><th>Produto</th><th class="r">No ano</th>${MESES.map(m=>`<th class="r">${m}</th>`).join('')}<th></th></tr></thead><tbody>${rows}</tbody></table></div>`
  :`<div class="note">Nenhum produto cadastrado para este cooperado. Escolha um produto acima e clique em Adicionar.</div>`}
  ${src('informado pelo cooperado ou pela equipe técnica, safra 2026/27 · '+EX)}</section>`;
}
function setQ(mat,n,m,v){PRODUCAO[mat][n][m]=Math.max(0,parseInt(v,10)||0);const el=document.getElementById('tot-'+slug(n));if(el)el.textContent=fq(sum(PRODUCAO[mat][n]),pByN(n).u);}
function addProd(mat,n){if(!n||PRODUCAO[mat][n])return;PRODUCAO[mat][n]=Array(12).fill(0);syncProd(mat);render();}
function delProd(mat,n){delete PRODUCAO[mat][n];syncProd(mat);render();}
function prodCatalog(){
  const rows=PRODUTOS.map(p=>{const cs=COOP.filter(c=>PRODUCAO[c.mat][p.n]);const t=sum(cs.map(c=>sum(PRODUCAO[c.mat][p.n])));
    return `<tr><td><b>${esc(p.n)}</b></td><td>${esc(p.cat||'Outro')}</td><td>${unNome(p.u)}</td><td class="r num">${p.pr.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</td><td class="r num">${cs.length}</td><td class="r num">${t?fq(t,p.u):'–'}</td></tr>`}).join('');
  return (ST.novoProd?prodForm():'')+`<section class="panel"><div class="tbl-wrap"><table><thead><tr><th>Produto</th><th>Categoria</th><th>Unidade</th><th class="r">Preço de referência</th><th class="r">Cooperados que produzem</th><th class="r">Previsto no ano</th></tr></thead><tbody>${rows}</tbody></table></div>${src('cadastro de produção dos cooperados, safra 2026/27 · '+EX)}</section>`;
}
function prodForm(){
  const cats=['Hortaliça','Fruta','Raiz','Grão','Origem animal','Processado','Outro'];
  return `<form class="panel" id="fProd" onsubmit="return saveProd(event)" novalidate><h2>Novo produto</h2><p class="sub">Depois de salvar, ele aparece na lista para adicionar à produção dos cooperados.</p><div class="form">
   <div class="field"><label for="fPN">Nome do produto</label><input class="inp" id="fPN" placeholder="Ex.: Quiabo"></div>
   <div class="field"><label for="fPC">Categoria</label><select class="inp" id="fPC">${cats.map(x=>`<option>${x}</option>`).join('')}</select></div>
   <div class="field"><label for="fPU">Unidade</label><select class="inp" id="fPU"><option value="kg">Quilo (kg)</option><option value="dz">Dúzia</option><option value="un">Unidade ou maço (un)</option></select></div>
   <div class="field"><label for="fPP">Preço de referência (R$ por unidade)</label><input class="inp" id="fPP" type="number" min="0" step="0.1"></div></div>
   <p class="small" id="fPErr" role="alert" style="margin:12px 0 0"></p>
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Salvar produto</button><button class="btn" type="button" onclick="ST.novoProd=false;render()">Cancelar</button></div></form>`;
}
function saveProd(e){
  e.preventDefault();
  const g=id=>document.getElementById(id).value.trim(), n=g('fPN').replace(/['"<>\\`]/g,'');
  if(n.length<2||pByN(n)){document.getElementById('fPErr').innerHTML=pill([n.length<2?'Informe o nome do produto':'Esse produto já está cadastrado','p-bad']);document.getElementById('fPN').focus();return false;}
  PRODUTOS.push({n,u:g('fPU'),pr:parseFloat(g('fPP'))||0,cat:g('fPC'),season:Array(12).fill(1),dem:0,off:0});
  ST.novoProd=false;render();return false;
}

/* ---------- Produtores: resumo ---------- */
V['resumo-produtores'] = () => {
  const PS=PRODUTOS.map(p=>{const cs=COOP.filter(c=>PRODUCAO[c.mat][p.n]);const mes=MESES.map((_,m)=>sum(cs.map(c=>PRODUCAO[c.mat][p.n][m])));return {...p,cs:cs.length,mes,t:sum(mes)}}).filter(p=>p.t>0);
  const kg=PS.filter(p=>p.u==='kg').sort((a,b)=>b.t-a.t), dz=PS.filter(p=>p.u!=='kg');
  const kgTot=sum(kg.map(p=>p.t)), dzTot=sum(dz.filter(p=>p.u==='dz').map(p=>p.t)), kmax=kg.length?kg[0].t:1;
  const CS=COOP.map(c=>{const it=c.prod.map(n=>{const p=pByN(n),t=sum(PRODUCAO[c.mat][n]);return {n,u:p.u,t,v:t*p.pr}}).sort((a,b)=>b.v-a.v);
    return {mat:c.mat,n:c.n,kg:sum(it.filter(x=>x.u==='kg').map(x=>x.t)),dz:sum(it.filter(x=>x.u==='dz').map(x=>x.t)),v:sum(it.map(x=>x.v)),main:it[0]}}).filter(c=>c.v>0).sort((a,b)=>b.v-a.v).slice(0,10);
  const lvl=(v,mx)=>!v?'a0':v<mx*.4?'a1':v<mx*.75?'a2':'a3';
  const disp=PS.map(p=>({...p,q:p.mes[ST.mes],np:COOP.filter(c=>PRODUCAO[c.mat][p.n]&&PRODUCAO[c.mat][p.n][ST.mes]>0).length})).filter(p=>p.q>0).sort((a,b)=>b.q*b.pr-a.q*a.pr);
  const mesNome=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][ST.mes];
  return ph('Produtores · resumo','Resumo produtores','O que os cooperados produzem, quem produz mais e o que temos disponível em cada mês.','<button class="btn">Exportar</button>')
  +`<div class="grid g4">
    <div class="panel kpi"><span class="l">Cooperados ativos</span><span class="v">${COOP.length}</span><span class="d">${COOP.filter(c=>c.prod.length).length} com produção cadastrada</span></div>
    <div class="panel kpi"><span class="l">Produtos em produção</span><span class="v">${PS.length}</span><span class="d">de ${PRODUTOS.length} cadastrados</span></div>
    <div class="panel kpi"><span class="l">Volume previsto no ano</span><span class="v">${fq(kgTot,'kg')}</span><span class="d">mais ${n0(dzTot)} dúzias de ovos</span></div>
    <div class="panel kpi"><span class="l">Disponível em ${mesNome}</span><span class="v">${disp.length} produtos</span><span class="d">${fq(sum(disp.filter(p=>p.u==='kg').map(p=>p.q)),'kg')} no mês</span></div></div>
  <div class="grid g2">
   <section class="panel"><h2>Produtos por volume</h2><p class="sub">Previsto para o ano, do maior para o menor</p><div class="list">
    ${kg.map(p=>`<div class="li" style="align-items:center"><div style="flex:1;min-width:0"><div class="row"><span class="t">${esc(p.n)}</span><span class="num small"><b>${fq(p.t,p.u)}</b></span></div><div class="bar" style="margin-top:5px"><i style="width:${p.t/kmax*100}%"></i></div><div class="s">${p.cs} ${p.cs===1?'cooperado':'cooperados'}</div></div></div>`).join('')}
    ${dz.map(p=>`<div class="li" style="align-items:center"><div style="flex:1"><div class="row"><span class="t">${esc(p.n)}</span><span class="num small"><b>${fq(p.t,p.u)}</b></span></div><div class="s">${p.cs} cooperados · em ${unPl(p.u)}, fora da comparação em kg</div></div></div>`).join('')}</div>
    ${src('cadastro de produção dos cooperados, safra 2026/27 · '+EX)}</section>
   <section class="panel"><h2>Maiores produtores</h2><p class="sub">Por valor estimado: volume previsto × preço de referência</p><div class="tbl-wrap"><table><thead><tr><th class="r">#</th><th>Cooperado</th><th>Principal produto</th><th class="r">Volume</th><th class="r">Valor estimado</th></tr></thead><tbody>
    ${CS.map((c,i)=>`<tr class="click" tabindex="0" onclick="openCoop('${c.mat}')" onkeydown="if(event.key==='Enter')openCoop('${c.mat}')"><td class="r num muted">${i+1}</td><td><b>${esc(c.n)}</b><div class="small muted">matrícula ${c.mat}</div></td><td class="small">${esc(c.main.n)}</td><td class="r num">${c.kg?fq(c.kg,'kg'):''}${c.kg&&c.dz?'<br>':''}${c.dz?fq(c.dz,'dz'):''}</td><td class="r num"><b>${brl(c.v)}</b></td></tr>`).join('')}
    </tbody></table></div>${src('cadastro de produção e preços de referência, safra 2026/27 · '+EX)}</section></div>
  <div class="grid g21">
   <section class="panel"><div class="row"><h2>Produtos disponíveis por mês</h2><div class="legend"><span><i class="a1"></i>pouco</span><span><i class="a2"></i>médio</span><span><i class="a3"></i>pico do produto</span></div></div>
    <p class="sub">Volume previsto somando todos os cooperados. Clique em um mês para ver o detalhe. Em kg (t = toneladas); ovos em dúzias.</p>
    <div class="tbl-wrap"><div class="av"><div></div>${MESES.map((m,i)=>`<button class="mb ${i===ST.mes?'on':''}" onclick="ST.mes=${i};render()">${m}</button>`).join('')}
    ${PS.map(p=>{const mx=Math.max(...p.mes);return `<div class="hn">${esc(p.n)}</div>${p.mes.map((v,i)=>`<div class="c ${lvl(v,mx)} ${i===ST.mes?'sel':''}" title="${esc(p.n)}, ${MESES[i]}: ${fq(v,p.u)}">${fqShort(v,p.u)}</div>`).join('')}`}).join('')}</div></div>
    ${src('cadastro de produção dos cooperados, safra 2026/27 · '+EX)}</section>
   <section class="panel"><h2>Disponível em ${mesNome}</h2><p class="sub">O que podemos oferecer neste mês</p><div class="list">
    ${disp.map(p=>`<div class="li" style="align-items:center"><div><div class="t">${esc(p.n)}</div><div class="s">${p.np} ${p.np===1?'cooperado':'cooperados'}</div></div><div class="r num"><b>${fq(p.q,p.u)}</b></div></div>`).join('')||'<p class="muted">Nenhum produto previsto para este mês.</p>'}</div></section></div>`;
};

/* ---------- Vendas · passos 3 a 6 ---------- */
const etapaPill=v=>{if(v.forma==='Cotação')return pill(['Cotação','']);const i=etapaIdx(v.etapa);return pill([['Demanda','Pedido','Contrato · alocar','Em execução'][i],['','p-brand','p-warn','p-ok'][i]])};
const dataBR=s=>s?s.split('-').reverse().join('/'):'não informada';
function openV(id){ST.vsel=id;ST.vitem=0;ST.novaV=false;ST.keep=true;if(route()==='vendas'){render()}else{go('vendas')}scrollTo(0,0)}

V.vendas = () => {
  if(ST.ct) return ctView();
  const v=ST.vsel&&VENDAS.find(x=>x.id===ST.vsel); if(v) return vendaDetail(v);
  const L=VENDAS.filter(x=>ST.vf==='todas'||x.etapa===ST.vf);
  return ph('Vendas · passos 3 a 6','Vendas','Cada demanda comercial vira pedido, recebe o contrato ou a ordem de serviço e, por fim, os produtores que vão entregar.','<button class="btn pri" onclick="ST.ct={fase:\'upload\',forma:\'Contrato\'};render();scrollTo(0,0)">Nova demanda</button>')
  +`<div class="stages">${ETAPAS.map((e,i)=>{const vs=VENDAS.filter(x=>x.etapa===e[0]);return `<button class="stage ${ST.vf===e[0]?'on':''}" onclick="ST.vf=ST.vf==='${e[0]}'?'todas':'${e[0]}';render()" aria-pressed="${ST.vf===e[0]}"><span class="n">${i+3}</span><span class="l">${e[1]}</span><span class="v">${vs.length}</span><span class="d">${brl(sum(vs.map(vTot)))}</span></button>`}).join('')}</div>
  <section class="panel"><div class="row"><h2>${ST.vf==='todas'?'Todas as vendas':ETAPAS[etapaIdx(ST.vf)][1]}</h2>${ST.vf!=='todas'?'<button class="btn sm" onclick="ST.vf=\'todas\';render()">Ver todas</button>':''}</div>
  <p class="sub">Clique em uma venda para avançar de etapa</p>
  <div class="tbl-wrap"><table><thead><tr><th>Referência</th><th>Cliente</th><th>Canal</th><th>Período</th><th class="r">Valor</th><th>Etapa</th><th>Produtores alocados</th></tr></thead><tbody>
  ${L.map(x=>{const i=etapaIdx(x.etapa),cv=coverV(x);return `<tr class="click" tabindex="0" onclick="openV('${x.id}')" onkeydown="if(event.key==='Enter')openV('${x.id}')"><td><b>${esc(x.ref)}</b><div class="small muted">${x.forma}</div></td><td>${esc(x.cli)}</td><td>${x.tipo}</td><td class="num">${per(x)}</td><td class="r num">${brl(vTot(x))}</td><td>${etapaPill(x)}</td><td>${x.forma==='Cotação'?'<span class="small muted">cotação não reserva produção</span>':i>=2?bar(cv,cv>=.95?'ok':'warn'):'<span class="small muted">depois do contrato</span>'}</td></tr>`}).join('')||'<tr><td colspan="7" class="muted">Nenhuma venda nesta etapa.</td></tr>'}
  </tbody></table></div>${src('vendas cadastradas na cooperativa · '+EX)}</section>`;
};

function vendaDetail(v){
  if(v.forma==='Cotação') return cotacaoDetail(v);
  const i=etapaIdx(v.etapa), fim=v.etapa==='alocado';
  const steps=`<div class="steps">${ETAPAS.map((e,k)=>{const st=(k<i||(fim&&k===i))?'done':k===i?'cur':'';return `<div class="step ${st}"><span class="sn">${st==='done'?'✓':k+3}</span><div><b>${e[2]}</b><div class="small muted">${e[3]}</div></div></div>`}).join('')}</div>`;
  const pot=potencial(v), docNome=v.forma==='Contrato'?'contrato':'ordem de serviço';
  let next='';
  if(v.etapa==='demanda') next=`<div class="note row" style="align-items:center"><div><b>Próximo passo: confirmar o pedido</b> quando o cliente aceitar a proposta. Com a produção cadastrada hoje, conseguimos cobrir <b>${pct(pot)}</b> desta demanda.</div><button class="btn pri" onclick="advV('${v.id}')">Confirmar pedido</button></div>`;
  if(v.etapa==='pedido') next=`<form class="panel" onsubmit="return saveDoc(event,'${v.id}')" novalidate><h2>Próximo passo: anexar o ${docNome}</h2><p class="sub">Depois de salvar, a venda segue para a alocação de produtores.</p><div class="form">
    <div class="field"><label for="fDocN">Número do ${docNome}</label><input class="inp" id="fDocN" placeholder="${v.forma==='Contrato'?'Ex.: 015/2026':'Ex.: OS 2026-10'}"></div>
    <div class="field"><label for="fDocD">Data de assinatura</label><input class="inp" id="fDocD" type="date" value="2026-11-25"></div>
    <div class="field"><label for="fDocF">Arquivo (PDF ou imagem)</label><input class="inp" id="fDocF" type="file" accept=".pdf,.jpg,.jpeg,.png"></div></div>
    <p class="small" id="fDocErr" role="alert" style="margin:12px 0 0"></p><div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Salvar e alocar produtores</button></div></form>`;
  if(v.etapa==='contrato') next=`<div class="note"><b>Próximo passo: alocar os produtores.</b> Use a sugestão ou ajuste à mão, item por item, e depois confirme a alocação.</div>`;
  if(fim) next=`<div class="note"><b>Em execução.</b> ${pct(coverV(v))} da demanda tem produtor alocado. As entregas do mês aparecem em Entregas.</div>`;
  const itens=v.itens.map(it=>{const p=pByN(it.p),ms=it.q.filter(x=>x>0).length,t=sum(it.q);return `<tr><td><b>${esc(it.p)}</b></td><td class="r num">${fq(Math.max(...it.q),p.u)}</td><td class="r num">${ms}</td><td class="r num">${fq(t,p.u)}</td><td class="r num">${it.pr.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</td><td class="r num"><b>${brl(t*it.pr)}</b></td></tr>`}).join('');
  return ph('Vendas · '+esc(v.ref),esc(v.cli),`${v.tipo} · ${v.forma} · ${esc(v.mun)} · ${per(v)}`,`<button class="btn" onclick="ST.vsel=null;render()">Voltar às vendas</button>`)
  +steps+next
  +`<div class="grid ${i>=2?'g21':''}"><section class="panel"><h2>Itens</h2><p class="sub">Quantidade pedida por mês, de ${per(v)}</p><div class="tbl-wrap"><table><thead><tr><th>Produto</th><th class="r">Por mês</th><th class="r">Meses</th><th class="r">Total</th><th class="r">Preço</th><th class="r">Valor</th></tr></thead><tbody>${itens}</tbody>
   <tfoot><tr><td colspan="5">Total da venda</td><td class="r num">${brl(vTot(v))}</td></tr></tfoot></table></div></section>
   ${i>=2?`<section class="panel"><h2>${v.forma==='Contrato'?'Contrato':'Ordem de serviço'}</h2><dl class="kv" style="margin-top:10px"><dt>Número</dt><dd>${esc(v.doc.num)}</dd><dt>Assinado em</dt><dd>${dataBR(v.doc.data)}</dd><dt>Arquivo</dt><dd>${v.doc.asset?`<a href="/_blob/${encodeURIComponent(v.doc.asset)}" target="_blank" rel="noopener">${esc(v.doc.arq)}</a>`:esc(v.doc.arq)}${v.doc.arqErro?`<div class="small muted">${esc(v.doc.arqErro)}</div>`:''}</dd></dl></section>`:''}</div>`
  +(i>=2?alocSection(v):'');
}
function advV(id){const v=VENDAS.find(x=>x.id===id);const i=etapaIdx(v.etapa);if(i<3)v.etapa=ETAPAS[i+1][0];render();scrollTo(0,0)}
function saveDoc(e,id){
  e.preventDefault();const v=VENDAS.find(x=>x.id===id),num=document.getElementById('fDocN').value.trim(),f=document.getElementById('fDocF');
  if(!num){document.getElementById('fDocErr').innerHTML=pill(['Informe o número do documento para seguir','p-bad']);document.getElementById('fDocN').focus();return false;}
  v.doc={num,data:document.getElementById('fDocD').value,arq:f.files&&f.files[0]?f.files[0].name:'sem arquivo anexado'};v.etapa='contrato';ST.vitem=0;render();scrollTo(0,0);if(f.files&&f.files[0]&&ASSETS){const fl=f.files[0];ASSETS.upload(fl,{type:fl.type||'application/pdf'}).then(r=>{v.doc.asset=r.id;dbSchedule();if(route()==='vendas')render()}).catch(()=>{v.doc.arqErro='O arquivo não foi guardado';dbSchedule()})}return false;
}

function alocSection(v){
  const k=Math.min(ST.vitem,v.itens.length-1), it=v.itens[k], u=pByN(it.p).u;
  const M=MESES.map((_,m)=>m).filter(m=>it.q[m]>0);
  const cs=COOP.filter(c=>PRODUCAO[c.mat][it.p]||(v.aloc[it.p]&&v.aloc[it.p][c.mat]));
  const rows=cs.map(c=>{const ok=podeVender(v,c),a=allocOf(v,it.p,c.mat);
    return `<tr><td><b>${c.mat} · ${esc(c.n)}</b>${!ok?`<div>${pill(['CAF pendente: não pode vender ao '+v.tipo,'p-bad'])}</div>`:limUso(c)>.85?`<div>${pill(['Perto do limite anual','p-warn'])}</div>`:''}</td>
    ${M.map(m=>{const d=avail(v,c.mat,it.p,m);return `<td><input class="inp qty ${a[m]>d?'over':''}" type="number" min="0" step="5" value="${a[m]}" ${ok?'':'disabled'} aria-label="${esc(c.n)}, ${MESES[m]}" oninput="setA('${v.id}',${k},'${c.mat}',${m},this,${d})"><div class="hint">disp. ${n0(d)}</div></td>`}).join('')}
    <td class="r num" id="at-${c.mat}">${fq(sum(a),u)}</td></tr>`}).join('');
  const alCell=m=>{const al=allocMonth(v,it.p,m),d=it.q[m];return pill([n0(al),al>=d?'p-ok':'p-bad'])};
  return `<section class="panel"><div class="row"><h2>Alocação de produtores</h2><span class="small muted" id="covV">${pct(coverV(v))} da venda alocada</span></div>
   <p class="sub">A sugestão divide a demanda de cada mês entre os cooperados, na proporção do que cada um tem disponível depois de descontar outras vendas do mesmo ano. ${REGULADO.includes(v.tipo)?'Cooperados com CAF pendente ficam de fora de vendas ao '+v.tipo+'.':''}</p>
   <div class="tabs">${v.itens.map((x,j)=>`<button class="tab ${j===k?'on':''}" onclick="ST.vitem=${j};render()">${esc(x.p)} · ${pct(coverItem(v,x))}</button>`).join('')}</div>
   <div class="btns" style="margin:14px 0"><button class="btn pri" onclick="autoAloc(VENDAS.find(x=>x.id==='${v.id}'),${k});render()">Sugerir alocação de ${esc(it.p.toLowerCase())}</button><button class="btn" onclick="delete VENDAS.find(x=>x.id==='${v.id}').aloc['${it.p}'];render()">Limpar</button></div>
   ${cs.length?`<div class="tbl-wrap"><table class="qtbl"><thead><tr><th>Cooperado</th>${M.map(m=>`<th class="r">${MESES[m]}</th>`).join('')}<th class="r">Total</th></tr></thead><tbody>${rows}</tbody>
   <tfoot><tr><td>Pedido pelo cliente</td>${M.map(m=>`<td class="r num">${n0(it.q[m])}</td>`).join('')}<td class="r num">${fq(sum(it.q),u)}</td></tr>
   <tr><td>Alocado</td>${M.map(m=>`<td class="r" id="al-${m}">${alCell(m)}</td>`).join('')}<td class="r num" id="alT">${fq(sum(M.map(m=>allocMonth(v,it.p,m))),u)}</td></tr></tfoot></table></div>`
   :`<div class="note">Nenhum cooperado tem ${esc(it.p.toLowerCase())} na produção cadastrada. Cadastre em Produtos e produção antes de alocar.</div>`}
   <p class="src">Quantidades ${'em '+unPl(u)}. Contorno laranja: acima do disponível do cooperado no mês.</p>
   ${v.etapa==='contrato'?`<div class="btns" style="margin-top:14px"><button class="btn pri" onclick="advV('${v.id}')">Confirmar alocação</button><span class="small muted" style="align-self:center">Dá para ajustar depois, se algo mudar.</span></div>`:''}
  </section>`;
}
function setA(id,k,mat,m,el,d){
  const v=VENDAS.find(x=>x.id===id),it=v.itens[k],u=pByN(it.p).u,val=Math.max(0,parseInt(el.value,10)||0);
  (v.aloc[it.p]=v.aloc[it.p]||{}); (v.aloc[it.p][mat]=v.aloc[it.p][mat]||Array(12).fill(0))[m]=val;
  el.classList.toggle('over',val>d);
  const set=(i,h)=>{const e=document.getElementById(i);if(e)e.innerHTML=h};
  set('at-'+mat,fq(sum(v.aloc[it.p][mat]),u));
  const al=allocMonth(v,it.p,m); set('al-'+m,pill([n0(al),al>=it.q[m]?'p-ok':'p-bad']));
  set('alT',fq(sum(it.q.map((q,j)=>q?allocMonth(v,it.p,j):0)),u)); set('covV',pct(coverV(v))+' da venda alocada');
}

/* ---------- Entregas: calculadas a partir da alocação ---------- */
V.entregas = () => {
  const m=ST.emes, rows=[], porCoop={};
  VENDAS.filter(v=>etapaIdx(v.etapa)>=2&&v.ano===2026).forEach(v=>v.itens.forEach(it=>{
    if(!it.q[m]) return; const al=allocMonth(v,it.p,m), u=pByN(it.p).u;
    const cs=Object.entries(v.aloc[it.p]||{}).filter(([,a])=>a[m]>0);
    cs.forEach(([mat,a])=>{(porCoop[mat]=porCoop[mat]||[]).push({p:it.p,q:a[m],u,ref:v.ref})});
    rows.push({v,it,u,d:it.q[m],al,cs});
  }));
  const st=r=>r.al<r.d?(m<NOW?['Entregue em parte','p-bad']:['Falta '+fq(r.d-r.al,r.u),'p-bad']):m<NOW?['Entregue','p-ok']:m===NOW?['Programada','p-brand']:['Prevista',''];
  const faltas=rows.filter(r=>r.al<r.d).length, kg=sum(rows.filter(r=>r.u==='kg').map(r=>Math.min(r.al,r.d))), dz=sum(rows.filter(r=>r.u==='dz').map(r=>Math.min(r.al,r.d)));
  const mesNome=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][m];
  return ph('Vendas','Entregas','O que cada venda recebe no mês e quem entrega, a partir da alocação de produtores.','<button class="btn pri">Montar rota</button><button class="btn" onclick="avisoEntregas()">Avisar cooperados do mês</button><button class="btn">Romaneio em PDF</button>')
  +`<div class="filters" role="group" aria-label="Mês">${MESES.map((x,i)=>`<button class="chip ${i===m?'on':''}" onclick="ST.emes=${i};render()">${x}</button>`).join('')}</div>
  <div class="grid g4">
   <div class="panel kpi"><span class="l">Entregas em ${mesNome}</span><span class="v">${rows.length}</span><span class="d">produto por venda</span></div>
   <div class="panel kpi"><span class="l">Volume alocado</span><span class="v">${fq(kg,'kg')}</span><span class="d">${dz?'mais '+n0(dz)+' dúzias de ovos':'sem ovos no mês'}</span></div>
   <div class="panel kpi"><span class="l">Cooperados entregando</span><span class="v">${Object.keys(porCoop).length}</span><span class="d">de ${COOP.length} cooperados</span></div>
   <div class="panel kpi"><span class="l">Itens com falta</span><span class="v">${faltas}</span><span class="d">${faltas?'precisam de mais produtores':'tudo alocado'}</span></div></div>
  <section class="panel"><h2>Por venda e produto</h2><p class="sub">${mesNome[0].toUpperCase()+mesNome.slice(1)} de 2026</p><div class="tbl-wrap"><table><thead><tr><th>Venda</th><th>Produto</th><th class="r">Pedido</th><th class="r">Alocado</th><th>Quem entrega</th><th>Situação</th></tr></thead><tbody>
  ${rows.map(r=>`<tr class="click" tabindex="0" onclick="openV('${r.v.id}')" onkeydown="if(event.key==='Enter')openV('${r.v.id}')"><td><b>${esc(r.v.ref)}</b><div class="small muted">${esc(r.v.cli)}</div></td><td>${esc(r.it.p)}</td><td class="r num">${fq(r.d,r.u)}</td><td class="r num">${fq(r.al,r.u)}</td><td class="small">${r.cs.length?r.cs.map(([mat])=>mat).join(', '):'<span class="muted">ninguém alocado</span>'}</td><td>${pill(st(r))}</td></tr>`).join('')||'<tr><td colspan="6" class="muted">Nenhuma entrega prevista neste mês.</td></tr>'}
  </tbody></table></div>${src('alocação de produtores nas vendas com contrato · '+EX)}</section>
  <section class="panel"><h2>Por cooperado</h2><p class="sub">O que cada cooperado entrega em ${mesNome}. Vai para o app do cooperado e para o aviso de véspera.</p><div class="tbl-wrap"><table><thead><tr><th>Matrícula</th><th>Cooperado</th><th>Entrega</th></tr></thead><tbody>
  ${Object.entries(porCoop).sort((a,b)=>a[0]<b[0]?-1:1).map(([mat,l])=>`<tr class="click" tabindex="0" onclick="openCoop('${mat}')" onkeydown="if(event.key==='Enter')openCoop('${mat}')"><td class="code">${mat}</td><td><b>${esc(COOP.find(c=>c.mat===mat).n)}</b></td><td class="small">${l.map(x=>`${fq(x.q,x.u)} de ${esc(x.p.toLowerCase())} (${esc(x.ref)})`).join('<br>')}</td></tr>`).join('')||'<tr><td colspan="3" class="muted">Nenhum cooperado alocado neste mês.</td></tr>'}
  </tbody></table></div></section>`;
};

/* ---------- Resumo vendas: calculado a partir das vendas ---------- */
V['resumo-vendas'] = () => {
  const ativos=VENDAS.filter(v=>etapaIdx(v.etapa)>=2), neg=VENDAS.filter(v=>etapaIdx(v.etapa)<2), dl=entregues();
  const fat=sum(dl.map(x=>x.val)), kg=sum(dl.filter(x=>x.u==='kg').map(x=>x.q)), dz=sum(dl.filter(x=>x.u==='dz').map(x=>x.q));
  const mes=MESES.slice(0,NOW).map((_,m)=>sum(dl.filter(x=>x.m===m).map(x=>x.val)));
  const top=Math.max(1000,Math.ceil(Math.max(...mes)/5000)*5000), H=170, Y=v=>190-v/top*H;
  const canais=['PNAE','PAA','Institucional','Privado'].map(c=>[c,sum(dl.filter(x=>x.v.tipo===c).map(x=>x.val))]).sort((a,b)=>b[1]-a[1]);
  const P={};dl.forEach(x=>{const r=P[x.p]=P[x.p]||{p:x.p,u:x.u,q:0,val:0,c:{}};r.q+=x.q;r.val+=x.val;r.c[x.v.tipo]=(r.c[x.v.tipo]||0)+x.val});
  const prods=Object.values(P).sort((a,b)=>b.val-a.val), pmax=prods.length?prods[0].val:1;
  const entV=v=>sum(dl.filter(x=>x.v===v).map(x=>x.val));
  return ph('Vendas · resumo','Resumo vendas','Contratos ativos, volume vendido, produtos mais vendidos e vendas por canal, de janeiro a outubro de 2026.','<button class="btn">Exportar</button>')
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Contratos ativos</span><span class="v">${ativos.length}</span><span class="d">${brl(sum(ativos.map(vTot)))} contratados</span></div>
   <div class="panel kpi"><span class="l">Faturado no ano</span><span class="v">${brl(fat)}</span><span class="d">entregas de janeiro a outubro</span></div>
   <div class="panel kpi"><span class="l">Volume vendido</span><span class="v">${fq(kg,'kg')}</span><span class="d">mais ${n0(dz)} dúzias de ovos</span></div>
   <div class="panel kpi"><span class="l">Em negociação</span><span class="v">${neg.length}</span><span class="d">${brl(sum(neg.map(vTot)))} em demandas e pedidos</span></div></div>
  <div class="grid g21"><section class="panel"><h2>Faturamento mensal em 2026</h2><p class="sub">Em mil reais. Outubro em destaque; novembro ainda em andamento.</p>
   <svg viewBox="0 0 560 220" style="width:100%;height:auto" role="img" aria-label="Faturamento mensal de janeiro a outubro de 2026">
    ${[0,.25,.5,.75,1].map(f=>`<line x1="40" x2="556" y1="${Y(top*f)}" y2="${Y(top*f)}" stroke="var(--line)"/><text x="34" y="${Y(top*f)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="Urbanist,Arial">${n0(Math.round(top*f/1000))}</text>`).join('')}
    ${mes.map((v,i)=>`<rect x="${50+i*50}" y="${Y(v)}" width="32" height="${190-Y(v)}" rx="3" fill="${i===NOW-1?'var(--s2)':'var(--s-gray)'}"><title>${MESES[i]}: ${brl(v)}</title></rect><text x="${66+i*50}" y="207" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="Urbanist,Arial">${MESES[i]}</text>`).join('')}
    <text x="${66+(NOW-1)*50}" y="${Y(mes[NOW-1])-6}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)" font-family="Urbanist,Arial">${n0(Math.round(mes[NOW-1]/1000))}</text>
   </svg>${src('entregas das vendas em execução, jan a out/2026 · '+EX)}</section>
   <section class="panel"><h2>Vendas por canal</h2><p class="sub">Faturado de janeiro a outubro</p><div class="list">
    ${canais.map(([c,v])=>`<div class="li" style="align-items:center"><div style="flex:1;min-width:0"><div class="row"><span class="t">${c}</span><span class="num small"><b>${fat?pct(v/fat):'0%'}</b></span></div><div class="bar" style="margin-top:5px"><i style="width:${canais[0][1]?v/canais[0][1]*100:0}%"></i></div><div class="s num">${v?brl(v):'sem entregas ainda'}</div></div></div>`).join('')}</div></section></div>
  <section class="panel"><h2>Contratos ativos</h2><p class="sub">Quanto de cada contrato já foi entregue</p><div class="tbl-wrap"><table><thead><tr><th>Referência</th><th>Cliente</th><th>Canal</th><th class="r">Valor</th><th>Entregue</th><th>Etapa</th></tr></thead><tbody>
   ${ativos.map(v=>`<tr class="click" tabindex="0" onclick="openV('${v.id}')" onkeydown="if(event.key==='Enter')openV('${v.id}')"><td><b>${esc(v.ref)}</b></td><td>${esc(v.cli)}</td><td>${v.tipo}</td><td class="r num">${brl(vTot(v))}</td><td>${bar(entV(v)/vTot(v))}</td><td>${etapaPill(v)}</td></tr>`).join('')}
  </tbody></table></div></section>
  <section class="panel"><h2>Produtos mais vendidos</h2><p class="sub">Por valor faturado de janeiro a outubro</p><div class="tbl-wrap"><table><thead><tr><th>Produto</th><th style="width:34%">Faturado</th><th class="r">Valor</th><th class="r">Volume</th><th>Principal canal</th></tr></thead><tbody>
   ${prods.map(r=>`<tr><td><b>${esc(r.p)}</b></td><td><div class="bar"><i style="width:${r.val/pmax*100}%"></i></div></td><td class="r num">${brl(r.val)}</td><td class="r num">${fq(r.q,r.u)}</td><td>${Object.entries(r.c).sort((a,b)=>b[1]-a[1])[0][0]}</td></tr>`).join('')}
  </tbody></table></div>${src('entregas das vendas em execução, jan a out/2026 · '+EX)}</section>`;
};

V.financeiro = () => {const tabs=['Visão geral','Cotas dos cooperados','Compras coletivas'],t=ST.ftab||0;
 return ph('Vendas','Financeiro','Fluxo de caixa, contas a pagar e a receber, repasses, cota-parte e compras coletivas dos cooperados.','<button class="btn pri">Novo lançamento</button><button class="btn">Conciliação bancária</button>')
 +`<div class="tabs">${tabs.map((x,i)=>`<button class="tab ${i===t?'on':''}" onclick="ST.ftab=${i};ST.finMsg=null;render()">${x}${i===1&&COOP.filter(cotaAtrasada).length?` · ${COOP.filter(cotaAtrasada).length} em atraso`:''}${i===2&&comprasDevidas().filter(r=>!r.a.pg).length?` · ${comprasDevidas().filter(r=>!r.a.pg).length} em aberto`:''}</button>`).join('')}</div>`
 +(ST.finMsg?`<div class="note row" style="align-items:center"><div>${pill(ST.finMsg)}</div><button class="btn sm" onclick="ST.finMsg=null;render()">Fechar</button></div>`:'')
 +(t===1?cotasPanel():t===2?comprasFinPanel():finGeral());};
const finGeral=()=>`<div class="grid g4">
  <div class="panel kpi"><span class="l">Saldo em contas</span><span class="v">${brl(184320)}</span><span class="d">2 contas bancárias</span></div>
  <div class="panel kpi"><span class="l">A receber em 30 dias</span><span class="v">${brl(262400)}</span><span class="d">7 notas em aberto</span></div>
  <div class="panel kpi"><span class="l">A pagar em 30 dias</span><span class="v">${brl(41800)}</span><span class="d">12 contas</span></div>
  <div class="panel kpi"><span class="l">Repasses de outubro</span><span class="v">${brl(sum(repasses(NOW-1).map(r=>r.liq)))}</span><span class="d">${repasses(NOW-1).length} cooperados, a pagar em 05/12</span></div></div>
 <div class="grid g2"><section class="panel"><h2>Repasses aos cooperados</h2><p class="sub">Entregas de outubro, já descontada a taxa administrativa de ${pct(CONF.taxa)} (valor de exemplo)</p><div class="list">
  ${repasses(NOW-1).slice(0,6).map(r=>`<div class="li click" style="align-items:center;cursor:pointer" onclick="openCoop('${r.mat}')"><div><div class="t">${r.mat} · ${esc(r.n)}</div><div class="s">${esc(r.itens)}</div></div><div class="r num" style="text-align:right"><b>${brl(r.liq)}</b><div class="small muted">bruto ${brl(r.bruto)}</div></div></div>`).join('')}</div></section>
 <section class="panel"><h2>Próximos vencimentos</h2><p class="sub">Contas a pagar e a receber</p><div class="list">
  ${[['Prefeitura de Município A','A receber · NF 2291',84600,'28/11',1],['Conab','A receber · CDS 044, parcela 3',52000,'02/12',1],['Combustível da frota','A pagar',6200,'30/11',0],['Contabilidade','A pagar · mensalidade',2900,'05/12',0]].map(r=>`<div class="li" style="align-items:center"><div><div class="t">${r[0]}</div><div class="s">${r[1]}</div></div><div class="r num" style="text-align:right"><b>${r[4]?'+ ':'− '}${brl(r[2])}</b><div class="small muted">${r[3]}</div></div></div>`).join('')}</div></section></div>
 <div class="grid g2"><button class="panel kpi click" onclick="ST.ftab=1;render()"><span class="l">Cota-parte em atraso</span><span class="v">${brl(sum(COOP.map(c=>cotaInfo(c).late.length))*CONF.cotaV)}</span><span class="d">${COOP.filter(cotaAtrasada).length} cooperados · ver aba Cotas</span></button>
 <button class="panel kpi click" onclick="ST.ftab=2;render()"><span class="l">Compras coletivas a receber</span><span class="v">${brl(sum(comprasDevidas().filter(r=>!r.a.pg).map(r=>r.val)))}</span><span class="d">dos cooperados · ver aba Compras coletivas</span></button></div>`;

V.nfe = () => ph('Vendas','NF-e','Emissão e acompanhamento das notas fiscais eletrônicas.','<button class="btn pri">Emitir NF-e</button><button class="btn">Dados fiscais</button>')
 +`<section class="panel"><div class="tbl-wrap"><table><thead><tr><th>Número</th><th>Destinatário</th><th>Emissão</th><th class="r">Valor</th><th>Situação</th><th></th></tr></thead><tbody>
 ${[['000.002.291','Prefeitura de Município A','21/11/2026',84600,'Autorizada'],['000.002.290','Conab','19/11/2026',52000,'Autorizada'],['000.002.289','Mercado Central','18/11/2026',2310,'Autorizada'],['000.002.288','Prefeitura de Município B','14/11/2026',18240,'Rejeitada'],['sem número','Restaurante Universitário','rascunho',6120,'Rascunho']].map(r=>`<tr><td class="code">${r[0]}</td><td>${r[1]}</td><td class="num">${r[2]}</td><td class="r num">${brl(r[3])}</td><td>${pill([r[4],r[4]==='Autorizada'?'p-ok':r[4]==='Rejeitada'?'p-bad':''])}</td><td><button class="btn sm">${r[4]==='Rejeitada'?'Corrigir':r[4]==='Rascunho'?'Emitir':'PDF e XML'}</button></td></tr>`).join('')}
 </tbody></table></div></section>`;

/* ---------- Compras coletivas e orçamentos (dados de exemplo, só na memória da página) ---------- */
const CSTATUS=[['aberta','Coletando adesões','Cooperados informam quanto querem'],['fechada','Lote fechado','Pedir e comparar orçamentos'],['definida','Fornecedor definido','Pedido e rateio entre cooperados']];
const cIdx=s=>CSTATUS.findIndex(x=>x[0]===s);
const mkAd=arr=>arr.map(([mat,q])=>({mat,q}));
const COMPRAS=[
 {id:'C001',item:'Calcário dolomítico',spec:'PRNT mínimo de 80%, entregue a granel na sede',un:'t',varejo:240,meta:120,max:15,fim:'2026-12-05',status:'aberta',orc:[],venc:null,
  ad:mkAd([['004',15],['006',10],['010',12],['012',14],['014',8],['020',9],['002',10],['016',6],['007',4],['009',5]])},
 {id:'C002',item:'Sementes de feijão carioca',spec:'Certificadas, safra 2027, saco de 20 kg',un:'kg',varejo:14,meta:1500,fim:'2026-12-15',status:'aberta',orc:[],venc:null,
  ad:mkAd([['004',400],['010',200],['012',460],['020',120]])},
 {id:'C003',item:'Ração para aves caipiras',spec:'Saco de 40 kg, fase de postura',un:'sacos',varejo:128,meta:300,fim:'2026-11-20',status:'fechada',venc:null,
  ad:mkAd([['001',80],['008',120],['013',95],['017',45]]),
  orc:[{f:'Agropecuária A',pr:112,frete:600,prazo:7,pag:'30 dias',arq:'orcamento_racao_a.pdf'},{f:'Distribuidora B',pr:108,frete:1200,prazo:12,pag:'à vista',arq:'orcamento_racao_b.pdf'}]},
 {id:'C004',item:'Caixas plásticas para hortaliças',spec:'Caixa vazada de 50 × 30 × 25 cm, empilhável',un:'un',varejo:42,meta:400,fim:'2026-11-18',status:'fechada',venc:null,orc:[],
  ad:mkAd([['001',80],['007',120],['011',100],['014',60],['017',50]])},
 {id:'C005',item:'Embalagens para polpa de 1 kg',spec:'Saco plástico atóxico com a marca da cooperativa',un:'mil un.',varejo:380,meta:40,fim:'2026-10-30',status:'definida',venc:0,motivo:'Prazo de 20 dias, antes da safra de caju, e pagamento em 28 dias.',
  ad:mkAd([['003',14],['009',8],['015',14],['019',6]]),
  orc:[{f:'Embalagens C',pr:300,frete:350,prazo:20,pag:'28 dias',arq:'orcamento_embalagens_c.pdf'},{f:'Embalagens D',pr:285,frete:900,prazo:30,pag:'à vista',arq:'orcamento_embalagens_d.pdf'},{f:'Embalagens E',pr:310,frete:0,prazo:15,pag:'30/60 dias',arq:'orcamento_embalagens_e.pdf'}]},
];
Object.assign(ST,{csel:null,cf:'todas',novaC:false,osel:null,novoOrc:false});
const cVol=c=>sum(c.ad.map(a=>a.q));
const orcTot=(c,o)=>o.pr*cVol(c)+o.frete;
const orcUnit=(c,o)=>orcTot(c,o)/Math.max(1,cVol(c));
const bestOrc=c=>c.orc.length?c.orc.reduce((b,o,i)=>orcTot(c,o)<orcTot(c,c.orc[b])?i:b,0):-1;
const economia=(c,o)=>c.varejo*cVol(c)-orcTot(c,o);
const fu=(v,un)=>n0(v)+' '+un;
const money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const cPill=c=>pill([CSTATUS[cIdx(c.status)][1],['p-warn','p-brand','p-ok'][cIdx(c.status)]]);
const CNT={vendas:()=>VENDAS.filter(v=>v.etapa!=='alocado').length,compras:()=>COMPRAS.filter(c=>c.status==='aberta').length,orcamentos:()=>COMPRAS.filter(c=>c.status==='fechada').length};
function openC(id){ST.csel=id;ST.novaC=false;ST.keep=true;if(route()==='compras'){render()}else{go('compras')}scrollTo(0,0)}
function openOrc(id){ST.osel=id;ST.novoOrc=false;ST.keep=true;if(route()==='orcamentos'){render()}else{go('orcamentos')}scrollTo(0,0)}

V.compras = () => {
  if(ST.novaC) return compraForm();
  const c=ST.csel&&COMPRAS.find(x=>x.id===ST.csel); if(c) return compraDetail(c);
  const L=COMPRAS.filter(x=>ST.cf==='todas'||x.status===ST.cf);
  const eco=sum(COMPRAS.filter(x=>x.status==='definida').map(x=>economia(x,x.orc[x.venc])));
  const desc=s=>{const cs=COMPRAS.filter(x=>x.status===s);return s==='aberta'?`${sum(cs.map(x=>x.ad.length))} adesões até agora`:s==='fechada'?'aguardando orçamentos ou escolha':`economia de ${brl(eco)}`};
  return ph('Compras','Compras coletivas','Juntamos a demanda de insumos dos cooperados para comprar em volume e pagar menos.','<button class="btn pri" onclick="ST.novaC=true;render();scrollTo(0,0)">Nova compra coletiva</button>')
  +`<div class="stages s3">${CSTATUS.map((s,i)=>`<button class="stage ${ST.cf===s[0]?'on':''}" aria-pressed="${ST.cf===s[0]}" onclick="ST.cf=ST.cf==='${s[0]}'?'todas':'${s[0]}';render()"><span class="n">${i+1}</span><span class="l">${s[1]}</span><span class="v">${COMPRAS.filter(x=>x.status===s[0]).length}</span><span class="d">${desc(s[0])}</span></button>`).join('')}</div>
  <div class="cards">${L.map(x=>{const v=cVol(x),o=x.status==='definida'?x.orc[x.venc]:null;return `<div class="card click" tabindex="0" onclick="openC('${x.id}')" onkeydown="if(event.key==='Enter')openC('${x.id}')">
   <div class="row"><h3>${esc(x.item)}</h3>${cPill(x)}</div><div class="small muted">${esc(x.spec)}</div>
   <div><div class="row small"><span>Volume somado</span><b class="num">${fu(v,x.un)} de ${fu(x.meta,x.un)}</b></div><div class="bar ${v>=x.meta?'ok':''}" style="margin-top:5px"><i style="width:${Math.min(1,v/x.meta)*100}%"></i></div></div>
   <dl class="kv"><dt>Cooperados</dt><dd class="num">${x.ad.length}</dd>${x.max?`<dt>Máximo por cooperado</dt><dd class="num">${fu(x.max,x.un)}</dd>`:''}<dt>${x.status==='aberta'?'Encerra em':'Encerrou em'}</dt><dd>${dataBR(x.fim)}</dd>
   <dt>${o?'Economia':'Orçamentos'}</dt><dd class="num">${o?brl(economia(x,o)):x.orc.length}</dd></dl></div>`}).join('')||'<p class="muted">Nenhuma compra nesta etapa.</p>'}</div>`;
};

function compraDetail(c){
  const i=cIdx(c.status), v=cVol(c), o=c.status==='definida'?c.orc[c.venc]:null;
  const steps=`<div class="steps s3">${CSTATUS.map((s,k)=>{const st=(k<i||(o&&k===i))?'done':k===i?'cur':'';return `<div class="step ${st}"><span class="sn">${st==='done'?'✓':k+1}</span><div><b>${s[1]}</b><div class="small muted">${s[2]}</div></div></div>`}).join('')}</div>`;
  const fora=COOP.filter(x=>!c.ad.some(a=>a.mat===x.mat));
  let next='';
  if(c.status==='aberta') next=`<div class="note row" style="align-items:center"><div><b>Próximo passo: fechar o lote</b> quando terminarem as adesões, para pedir orçamentos com o volume definido.${v<c.meta?` O volume ainda está abaixo da meta, mas dá para fechar assim mesmo.`:''}</div><button class="btn pri" onclick="fecharLote('${c.id}')">Fechar lote</button></div>`;
  if(c.status==='fechada') next=`<div class="note row" style="align-items:center"><div><b>Próximo passo: orçamentos.</b> ${c.orc.length?`Temos ${c.orc.length} ${c.orc.length===1?'orçamento':'orçamentos'}; falta escolher o fornecedor.`:'Ainda não recebemos orçamentos para este lote.'}</div><button class="btn pri" onclick="openOrc('${c.id}')">Ir para orçamentos</button></div>`;
  if(o) next=`<div class="note"><b>Fornecedor definido: ${esc(o.f)}.</b> ${fu(v,c.un)} a ${money(o.pr)} por ${c.un==='mil un.'?'milheiro':c.un.replace(/s$/,'')}, economia de <b>${brl(economia(c,o))}</b> em relação ao varejo.</div>`;
  const fr=o?o.frete/Math.max(1,v):0;
  const rows=c.ad.map(a=>{const co=COOP.find(x=>x.mat===a.mat);const pay=o?a.q*(o.pr+fr):0;
    return `<tr><td class="code">${a.mat}</td><td><b>${esc(co.n)}</b></td><td class="r num">${c.status==='aberta'?`<input class="inp qty" style="width:90px" type="number" min="0" value="${a.q}" aria-label="Quantidade de ${esc(co.n)}" ${c.max?`max="${c.max}"`:''} oninput="setAd('${c.id}','${a.mat}',this.value,this)">`:fu(a.q,c.un)}</td>
    ${o?`<td class="r num">${brl(pay)}</td><td class="r num">${brl(a.q*c.varejo-pay)}</td><td>${pill(PGTXT[a.pg||''])}</td>`:''}
    ${c.status==='aberta'?`<td><button class="btn sm" onclick="delAd('${c.id}','${a.mat}')">Remover</button></td>`:''}</tr>`}).join('');
  return ph('Compras · '+CSTATUS[i][1].toLowerCase(),esc(c.item),esc(c.spec),`${c.status!=='aberta'?`<button class="btn pri" onclick="openOrc('${c.id}')">Ver orçamentos</button>`:''}<button class="btn" onclick="ST.csel=null;render()">Voltar às compras</button>`)
  +steps+next
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Cooperados que aderiram</span><span class="v">${c.ad.length}</span><span class="d">de ${COOP.length} cooperados</span></div>
   <div class="panel kpi"><span class="l">Volume somado</span><span class="v" id="cVolK">${fu(v,c.un)}</span><span class="d">meta de ${fu(c.meta,c.un)}</span></div>
   <div class="panel kpi"><span class="l">Preço no varejo</span><span class="v">${money(c.varejo)}</span><span class="d">por unidade, informado na abertura</span></div>
   <div class="panel kpi"><span class="l">${c.status==='aberta'?'Encerra em':'Encerrou em'}</span><span class="v">${dataBR(c.fim)}</span><span class="d">${c.status==='aberta'?'prazo para aderir':'lote fechado'}</span></div></div>
  <section class="panel"><h2>${o?'Rateio entre os cooperados':'Adesões'}</h2><p class="sub">${o?`Cada um paga a quantidade × ${money(o.pr)} mais a parte do frete (${money(fr)} por unidade)`:c.status==='aberta'?'Quem quer participar e quanto. Dá para ajustar a quantidade até fechar o lote.'+(c.max?` Cada cooperado pede no máximo ${fu(c.max,c.un)}, para que mais gente participe.`:''):'Volume fechado do lote'}</p>
   ${c.status==='aberta'?`<div class="toolbar" style="margin-bottom:14px">${fora.length?`<div class="field" style="flex:1 1 260px;max-width:380px"><label for="adSel">Cooperado</label><select class="inp" id="adSel">${fora.map(x=>`<option value="${x.mat}">${x.mat} · ${esc(x.n)}</option>`).join('')}</select></div>
    <div class="field" style="width:140px"><label for="adQ">Quantidade (${c.un})</label><input class="inp" id="adQ" type="number" min="0" ${c.max?`max="${c.max}"`:''}></div><button class="btn" onclick="addAd('${c.id}')">Adicionar adesão</button>`:'<span class="muted">Todos os cooperados já aderiram.</span>'}
    <div class="field" style="width:220px"><label for="adMax">Pedido máximo por cooperado (opcional)</label><input class="inp" id="adMax" type="number" min="0" value="${c.max||''}" placeholder="sem limite" onchange="setMax('${c.id}',this.value)"></div><span class="small" id="adErr" role="alert"></span></div>`:''}
   <div class="tbl-wrap"><table><thead><tr><th>Matrícula</th><th>Cooperado</th><th class="r">Quantidade</th>${o?'<th class="r">Valor a pagar</th><th class="r">Economia</th><th>Pagamento</th>':''}${c.status==='aberta'?'<th></th>':''}</tr></thead><tbody>${rows||'<tr><td colspan="4" class="muted">Nenhuma adesão ainda.</td></tr>'}</tbody>
   ${o?`<tfoot><tr><td colspan="2">Total do lote</td><td class="r num">${fu(v,c.un)}</td><td class="r num">${brl(orcTot(c,o))}</td><td class="r num">${brl(economia(c,o))}</td><td></td></tr></tfoot>`:''}</table></div>
   ${src('adesões registradas pela cooperativa · '+EX)}</section>`;
}
function addAd(id){const c=COMPRAS.find(x=>x.id===id),q=parseFloat(document.getElementById('adQ').value)||0;
  if(q<=0){document.getElementById('adErr').innerHTML=pill(['Informe a quantidade','p-bad']);return}
  if(c.max&&q>c.max){document.getElementById('adErr').innerHTML=pill([`O máximo por cooperado é ${fu(c.max,c.un)}`,'p-bad']);return}
  c.ad.push({mat:document.getElementById('adSel').value,q});render()}
function setAd(id,mat,val,el){const c=COMPRAS.find(x=>x.id===id);let q=Math.max(0,parseFloat(val)||0);
  if(c.max&&q>c.max){q=c.max;if(el)el.value=q;const e=document.getElementById('adErr');if(e)e.innerHTML=pill([`O máximo por cooperado é ${fu(c.max,c.un)}`,'p-warn'])}
  c.ad.find(a=>a.mat===mat).q=q;const e=document.getElementById('cVolK');if(e)e.textContent=fu(cVol(c),c.un)}
function setMax(id,v){const c=COMPRAS.find(x=>x.id===id),m=parseFloat(v)>0?parseFloat(v):null;c.max=m;const acima=m?c.ad.filter(a=>a.q>m):[];render();
  if(acima.length){const e=document.getElementById('adErr');if(e)e.innerHTML=pill([`${acima.length} ${acima.length===1?'adesão está':'adesões estão'} acima do novo máximo. Ajuste ou mantenha.`,'p-warn'])}}
function delAd(id,mat){const c=COMPRAS.find(x=>x.id===id);c.ad=c.ad.filter(a=>a.mat!==mat);render()}
function fecharLote(id){const c=COMPRAS.find(x=>x.id===id);c.ad=c.ad.filter(a=>a.q>0);c.status='fechada';render();scrollTo(0,0)}

function compraForm(){
  return ph('Compras','Nova compra coletiva','Abra uma compra para os cooperados aderirem com a quantidade que precisam.')
  +`<form class="panel" onsubmit="return saveCompra(event)" novalidate><div class="form">
   <div class="field"><label for="cItem">Insumo ou produto</label><input class="inp" id="cItem" placeholder="Ex.: Adubo orgânico"></div>
   <div class="field"><label for="cSpec">Especificação</label><input class="inp" id="cSpec" placeholder="Tipo, embalagem, local de entrega"></div>
   <div class="field"><label for="cUn">Unidade</label><select class="inp" id="cUn">${['kg','t','sacos','un','mil un.','L'].map(x=>`<option>${x}</option>`).join('')}</select></div>
   <div class="field"><label for="cVar">Preço no varejo, por unidade (R$)</label><input class="inp" id="cVar" type="number" min="0" step="0.01"></div>
   <div class="field"><label for="cMeta">Meta de volume</label><input class="inp" id="cMeta" type="number" min="0"></div>
   <div class="field"><label for="cMax">Pedido máximo por cooperado (opcional)</label><input class="inp" id="cMax" type="number" min="0" placeholder="sem limite"></div>
   <div class="field"><label for="cFim">Prazo para aderir</label><input class="inp" id="cFim" type="date" value="2026-12-10"></div></div>
   <p class="small" id="cErr" role="alert" style="margin:12px 0 0"></p>
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Abrir compra coletiva</button><button class="btn" type="button" onclick="ST.novaC=false;render()">Cancelar</button></div></form>`;
}
function saveCompra(e){e.preventDefault();const g=id=>document.getElementById(id).value.trim(),err=t=>{document.getElementById('cErr').innerHTML=pill([t,'p-bad']);return false};
  if(g('cItem').length<2) return err('Informe o insumo ou produto');
  if(!(parseFloat(g('cMeta'))>0)) return err('Informe a meta de volume');
  const id='C'+pad3(COMPRAS.length+1);
  COMPRAS.push({id,item:g('cItem'),spec:g('cSpec')||'sem especificação',un:g('cUn'),varejo:parseFloat(g('cVar'))||0,meta:parseFloat(g('cMeta')),fim:g('cFim'),status:'aberta',max:parseFloat(g('cMax'))>0?parseFloat(g('cMax')):null,ad:[],orc:[],venc:null});
  ST.novaC=false;ST.csel=id;ST.cf='todas';render();scrollTo(0,0);return false}

/* ---------- Orçamentos ---------- */
V.orcamentos = () => {
  const lotes=COMPRAS.filter(x=>x.status!=='aberta');
  const c=lotes.find(x=>x.id===ST.osel)||lotes.find(x=>x.status==='fechada')||lotes[0];
  const head=ph('Compras','Orçamentos','Quando um lote fecha, juntamos os orçamentos dos fornecedores, comparamos e escolhemos quem vai vender.',c&&c.status==='fechada'?'<button class="btn pri" onclick="ST.novoOrc=true;render()">Adicionar orçamento</button>':'');
  if(!c) return head+`<div class="note">Nenhum lote fechado ainda. Feche um lote em Compras coletivas para pedir orçamentos.</div>`;
  const v=cVol(c), b=bestOrc(c);
  const rows=c.orc.map((o,i)=>`<tr class="${c.venc===i?'win':''}"><td><b>${esc(o.f)}</b><div>${i===b?pill(['Menor custo total','p-brand']):''}${c.venc===i?' '+pill(['Escolhido','p-ok']):''}</div></td>
   <td class="r num">${money(o.pr)}</td><td class="r num">${o.frete?brl(o.frete):'grátis'}</td><td class="r num"><b>${brl(orcTot(c,o))}</b></td><td class="r num">${money(orcUnit(c,o))}</td>
   <td class="r num">${o.prazo} dias</td><td>${esc(o.pag)}</td><td class="small">${esc(o.arq)}</td><td class="r num">${brl(economia(c,o))}</td>
   <td>${c.status==='fechada'?`<button class="btn sm ${i===b?'pri':''}" onclick="escolher('${c.id}',${i})">Escolher</button>`:''}</td></tr>`).join('');
  const o=c.status==='definida'?c.orc[c.venc]:null;
  return head
  +`<div class="tabs">${lotes.map(x=>`<button class="tab ${x===c?'on':''}" onclick="ST.osel='${x.id}';ST.novoOrc=false;render()">${esc(x.item)} · ${x.status==='definida'?'definido':x.orc.length+' orç.'}</button>`).join('')}</div>
  <div class="grid g4">
   <div class="panel kpi"><span class="l">Volume do lote</span><span class="v">${fu(v,c.un)}</span><span class="d">${c.ad.length} cooperados</span></div>
   <div class="panel kpi"><span class="l">Custo no varejo</span><span class="v">${brl(v*c.varejo)}</span><span class="d">${money(c.varejo)} por unidade</span></div>
   <div class="panel kpi"><span class="l">Orçamentos recebidos</span><span class="v">${c.orc.length}</span><span class="d">${c.orc.length<3?'recomendamos pelo menos 3':'base boa para comparar'}</span></div>
   <div class="panel kpi"><span class="l">${o?'Economia com o escolhido':'Melhor economia possível'}</span><span class="v">${o?brl(economia(c,o)):b>=0?brl(economia(c,c.orc[b])):'–'}</span><span class="d">${o?esc(o.f):b>=0?esc(c.orc[b].f):'sem orçamentos'}</span></div></div>
  ${ST.novoOrc&&c.status==='fechada'?orcForm(c):''}
  <section class="panel"><div class="row"><h2>Comparação · ${esc(c.item)}</h2>${cPill(c)}</div><p class="sub">Total = preço × ${fu(v,c.un)} + frete. O custo por unidade já inclui o frete.</p>
   ${c.orc.length?`<div class="tbl-wrap"><table><thead><tr><th>Fornecedor</th><th class="r">Preço</th><th class="r">Frete</th><th class="r">Total</th><th class="r">Por unidade</th><th class="r">Prazo</th><th>Pagamento</th><th>Arquivo</th><th class="r">Economia</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
   :`<div class="note">Nenhum orçamento para este lote. Peça aos fornecedores e use <b>Adicionar orçamento</b>. Recomendamos juntar pelo menos três antes de escolher.</div>`}
   ${src('orçamentos enviados pelos fornecedores · '+EX)}</section>
  ${o?`<section class="panel"><div class="row"><h2>Fornecedor definido</h2><div class="btns"><button class="btn sm pri" onclick="avisoCompra('${c.id}')">Avisar cooperados</button><button class="btn sm" onclick="openC('${c.id}')">Ver rateio entre cooperados</button><button class="btn sm" onclick="reabrir('${c.id}')">Trocar fornecedor</button></div></div>
   <dl class="kv" style="margin-top:10px;max-width:560px"><dt>Fornecedor</dt><dd>${esc(o.f)}</dd><dt>Total do pedido</dt><dd>${brl(orcTot(c,o))}</dd><dt>Prazo de entrega</dt><dd>${o.prazo} dias</dd><dt>Pagamento</dt><dd>${esc(o.pag)}</dd></dl>
   ${c.venc!==b?`<div class="field" style="margin-top:14px;max-width:560px"><label for="oMot">Motivo da escolha (não é o menor custo total)</label><input class="inp" id="oMot" value="${esc(c.motivo||'')}" placeholder="Ex.: prazo menor, condição de pagamento" oninput="COMPRAS.find(x=>x.id==='${c.id}').motivo=this.value"></div>`:''}</section>`:''}`;
};
function orcForm(c){
  return `<form class="panel" onsubmit="return saveOrc(event,'${c.id}')" novalidate><h2>Novo orçamento</h2><p class="sub">Para ${fu(cVol(c),c.un)} de ${esc(c.item.toLowerCase())}</p><div class="form">
   <div class="field"><label for="oF">Fornecedor</label><input class="inp" id="oF"></div>
   <div class="field"><label for="oP">Preço por unidade (R$)</label><input class="inp" id="oP" type="number" min="0" step="0.01"></div>
   <div class="field"><label for="oFr">Frete total (R$)</label><input class="inp" id="oFr" type="number" min="0" step="0.01" value="0"></div>
   <div class="field"><label for="oPz">Prazo de entrega (dias)</label><input class="inp" id="oPz" type="number" min="0" value="10"></div>
   <div class="field"><label for="oPg">Pagamento</label><select class="inp" id="oPg">${['à vista','28 dias','30 dias','30/60 dias'].map(x=>`<option>${x}</option>`).join('')}</select></div>
   <div class="field"><label for="oA">Arquivo do orçamento</label><input class="inp" id="oA" type="file" accept=".pdf,.jpg,.jpeg,.png,.xlsx"></div></div>
   <p class="small" id="oErr" role="alert" style="margin:12px 0 0"></p>
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Salvar orçamento</button><button class="btn" type="button" onclick="ST.novoOrc=false;render()">Cancelar</button></div></form>`;
}
function saveOrc(e,id){e.preventDefault();const g=x=>document.getElementById(x),c=COMPRAS.find(x=>x.id===id),err=t=>{g('oErr').innerHTML=pill([t,'p-bad']);return false};
  const f=g('oF').value.trim(),pr=parseFloat(g('oP').value);
  if(f.length<2) return err('Informe o fornecedor');
  if(!(pr>0)) return err('Informe o preço por unidade');
  c.orc.push({f,pr,frete:parseFloat(g('oFr').value)||0,prazo:parseInt(g('oPz').value,10)||0,pag:g('oPg').value,arq:g('oA').files&&g('oA').files[0]?g('oA').files[0].name:'sem arquivo anexado'});
  ST.novoOrc=false;render();return false}
function escolher(id,i){const c=COMPRAS.find(x=>x.id===id);c.venc=i;c.status='definida';render();scrollTo(0,0)}
function reabrir(id){const c=COMPRAS.find(x=>x.id===id);c.venc=null;c.motivo='';c.status='fechada';render()}

/* ---------- Inteligência de mercado: Radar PNAE (chamadas de exemplo) ---------- */
const HOJE=new Date(2026,10,25);
const dias=iso=>Math.round((new Date(iso+'T00:00:00')-HOJE)/864e5);
/* itens: [produto, quantidade por mês, preço, unidade se não for do nosso catálogo] */
const RADAR=[
 {id:'R01',prog:'PNAE',ref:'Chamada pública 03/2026',mun:'Município C',org:'Prefeitura de Município C',obj:'Gêneros da agricultura familiar para a alimentação escolar',prazo:'2026-12-05',ano:2027,ini:1,fim:5,fonte:'Diário oficial do município',venda:'V007',
  itens:[['Banana prata',150,4.6],['Alface crespa',80,6.8],['Polpa de fruta',60,16.5],['Mel',20,38],['Tomate',120,7.2,'kg']]},
 {id:'R02',prog:'PNAE',ref:'Chamada pública 11/2026',mun:'Município D',org:'Prefeitura de Município D',obj:'Alimentação escolar 2027',prazo:'2026-12-12',ano:2027,ini:1,fim:5,fonte:'Portal da prefeitura',venda:'V008',
  itens:[['Mandioca de mesa',200,3.9],['Feijão carioca',100,9.2],['Ovos caipira',60,14],['Leite pasteurizado',300,5.5,'L']]},
 {id:'R03',prog:'PNAE',ref:'Chamada pública 02/2026',mun:'Município E',org:'Prefeitura de Município E',obj:'Hortifrúti para as escolas municipais',prazo:'2026-11-28',ano:2027,ini:1,fim:11,fonte:'Diário oficial do município',venda:null,
  itens:[['Alface crespa',60,6.8],['Abóbora cabotiá',80,3.4],['Cheiro-verde',40,3,'maço']]},
 {id:'R04',prog:'PAA',ref:'PAA Compra com Doação Simultânea 2027',mun:'Sede',org:'Conab, superintendência regional',obj:'Compra com doação simultânea para a rede socioassistencial',prazo:'2027-01-20',ano:2027,ini:2,fim:8,fonte:'Site da Conab',venda:null,
  itens:[['Mandioca de mesa',300,3.9],['Banana prata',300,4.6],['Farinha de mandioca',100,11],['Polpa de fruta',80,16.5]]},
 {id:'R05',prog:'PNAE',ref:'Chamada pública 20/2026',mun:'Estado, regional sul',org:'Secretaria Estadual de Educação',obj:'Programa estadual de alimentação escolar',prazo:'2027-01-20',ano:2027,ini:1,fim:11,fonte:'Diário oficial do estado',venda:null,
  itens:[['Feijão carioca',300,9.2],['Farinha de mandioca',150,11],['Ovos caipira',100,14],['Arroz',400,6.1,'kg']]},
 {id:'R06',prog:'PAA',ref:'PAA municipal, termo de adesão 2027',mun:'Município A',org:'Prefeitura de Município A',obj:'PAA municipal para o banco de alimentos',prazo:'2026-12-12',ano:2027,ini:2,fim:7,fonte:'Portal da prefeitura',venda:null,
  itens:[['Alface crespa',50,6.8],['Abóbora cabotiá',60,3.4],['Mel',15,38]]},
 {id:'R07',prog:'PNAE',ref:'Chamada pública 05/2026',mun:'Município F',org:'Prefeitura de Município F',obj:'Gêneros alimentícios para as escolas',prazo:'2026-12-18',ano:2027,ini:1,fim:11,fonte:'Diário oficial do município',venda:null,
  itens:[['Banana prata',100,4.6],['Ovos caipira',40,14],['Frango caipira',150,24,'kg']]},
 {id:'R08',prog:'PNAE',ref:'Chamada pública 09/2026',mun:'Município B',org:'Prefeitura de Município B',obj:'Complemento da alimentação escolar 2027',prazo:'2026-12-02',ano:2027,ini:1,fim:11,fonte:'Diário oficial do município',venda:null,
  itens:[['Polpa de fruta',50,16.5],['Mel',10,38],['Abóbora cabotiá',40,3.4]]},
];
Object.assign(ST,{rtab:0,rsel:null,rf:{mun:'todos',prog:'todos',val:0,prazo:'todas',fit:0,ord:'prazo'}});
/* encaixe: quanto da chamada a produção cadastrada cobre, mês a mês, sem cooperados com CAF pendente */
function encaixe(r){
  const fake={ano:r.ano,aloc:{}}, ms=MESES.map((_,m)=>m).filter(m=>m>=r.ini&&m<=r.fim);let tot=0,ok=0;
  const itens=r.itens.map(([p,q,pr,u])=>{const P=pByN(p);let cov=0;
    if(P) ms.forEach(m=>{cov+=Math.min(q,sum(COOP.filter(c=>c.caf!=='pend').map(c=>avail(fake,c.mat,p,m))))});
    const dem=q*ms.length;tot+=dem*pr;ok+=cov*pr;return {p,q,pr,u:P?P.u:u,ms:ms.length,dem,cov,nosso:!!P}});
  return {itens,val:tot,podemos:ok,fit:tot?ok/tot:0};
}
const prazoPill=iso=>{const d=dias(iso);return d<0?pill(['Encerrada','']):d<=7?pill([d===0?'Encerra hoje':d===1?'Encerra amanhã':'Encerra em '+d+' dias','p-bad']):pill(['Até '+dataBR(iso),''])};
CNT['radar-pnae']=()=>RADAR.filter(r=>dias(r.prazo)>=0&&dias(r.prazo)<=7).length;
function openR(id){ST.rsel=id;ST.keep=true;if(route()==='radar-pnae'){render()}else{go('radar-pnae')}scrollTo(0,0)}

V['radar-pnae'] = () => {
  const r=ST.rsel&&RADAR.find(x=>x.id===ST.rsel); if(r) return radarDetail(r);
  const tabs=['Chamadas abertas','Municípios','Fontes monitoradas'];
  const head=ph('Inteligência de mercado','Radar PNAE','Chamadas públicas do PNAE e do PAA abertas na região, com o quanto a nossa produção consegue atender cada uma.','<button class="btn">Configurar alertas</button>')
   +`<div class="tabs">${tabs.map((t,i)=>`<button class="tab ${i===ST.rtab?'on':''}" onclick="ST.rtab=${i};render()">${t}</button>`).join('')}</div>`;
  if(ST.rtab===1) return head+radarMunic();
  if(ST.rtab===2) return head+`<section class="panel"><h2>Fontes monitoradas</h2><p class="sub">Onde o radar procura chamadas novas. A busca automática roda no servidor; aqui mostramos a configuração.</p><div class="tbl-wrap"><table><thead><tr><th>Fonte</th><th>Cobertura</th><th>Última verificação</th><th>Situação</th></tr></thead><tbody>
    ${[['Diários oficiais dos municípios','6 municípios da região','hoje, 06:00','p-ok','Ativa'],['Portais das prefeituras','4 municípios','hoje, 06:10','p-ok','Ativa'],['Diário oficial do estado','Secretaria de Educação','hoje, 06:20','p-ok','Ativa'],['Site da Conab','Superintendência regional','ontem, 18:00','p-warn','Verificar acesso']].map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td><td>${x[2]}</td><td>${pill([x[4],x[3]])}</td></tr>`).join('')}
    </tbody></table></div>${src(EX)}</section>`;
  const f=ST.rf, all=RADAR.filter(x=>dias(x.prazo)>=0).map(x=>({...x,e:encaixe(x),d:dias(x.prazo)}));
  let L=all.filter(x=>(f.mun==='todos'||x.mun===f.mun)&&(f.prog==='todos'||x.prog===f.prog)&&x.e.val>=f.val&&(f.prazo==='todas'||x.d<=7)&&x.e.fit>=f.fit);
  L.sort(f.ord==='valor'?(a,b)=>b.e.val-a.e.val:f.ord==='encaixe'?(a,b)=>b.e.fit-a.e.fit:(a,b)=>a.d-b.d);
  const muns=[...new Set(RADAR.map(x=>x.mun))].sort();
  const sel=(id,opts,val,key,num)=>`<select class="inp" id="${id}" onchange="ST.rf.${key}=${num?'+this.value':'this.value'};render()">${opts.map(([v,t])=>`<option value="${v}" ${String(v)===String(val)?'selected':''}>${t}</option>`).join('')}</select>`;
  return head
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Chamadas abertas</span><span class="v">${L.length}</span><span class="d">${L.length===all.length?'todas da região':'de '+all.length+' com estes filtros'}</span></div>
   <div class="panel kpi"><span class="l">Valor das chamadas</span><span class="v">${brl(sum(L.map(x=>x.e.val)))}</span><span class="d">estimado pelos editais</span></div>
   <div class="panel kpi"><span class="l">Podemos atender</span><span class="v">${brl(sum(L.map(x=>x.e.podemos)))}</span><span class="d">com a produção cadastrada</span></div>
   <div class="panel kpi"><span class="l">Encerram em 7 dias</span><span class="v">${L.filter(x=>x.d<=7).length}</span><span class="d">priorize a proposta</span></div></div>
  <section class="panel"><div class="toolbar">
   <div class="field" style="flex:1 1 170px"><label for="rfMun">Município</label>${sel('rfMun',[['todos','Todos'],...muns.map(m=>[m,m])],f.mun,'mun')}</div>
   <div class="field" style="flex:1 1 130px"><label for="rfProg">Programa</label>${sel('rfProg',[['todos','PNAE e PAA'],['PNAE','PNAE'],['PAA','PAA']],f.prog,'prog')}</div>
   <div class="field" style="flex:1 1 150px"><label for="rfVal">Valor da chamada</label>${sel('rfVal',[[0,'Qualquer valor'],[20000,'A partir de R$ 20 mil'],[50000,'A partir de R$ 50 mil'],[100000,'A partir de R$ 100 mil']],f.val,'val',1)}</div>
   <div class="field" style="flex:1 1 140px"><label for="rfFit">Encaixe</label>${sel('rfFit',[[0,'Qualquer'],[0.5,'50% ou mais'],[0.75,'75% ou mais']],f.fit,'fit',1)}</div>
   <div class="field" style="flex:1 1 140px"><label for="rfPz">Prazo</label>${sel('rfPz',[['todas','Todas abertas'],['7','Encerram em 7 dias']],f.prazo,'prazo')}</div>
   <div class="field" style="flex:1 1 150px"><label for="rfOrd">Ordenar por</label>${sel('rfOrd',[['prazo','Prazo mais próximo'],['valor','Maior valor'],['encaixe','Maior encaixe']],f.ord,'ord')}</div></div>
  <div class="tbl-wrap" style="margin-top:14px"><table><thead><tr><th>Chamada</th><th>Programa</th><th class="r">Valor</th><th>Prazo</th><th>Encaixe</th><th>Em Vendas</th></tr></thead><tbody>
  ${L.map(x=>`<tr class="click" tabindex="0" onclick="openR('${x.id}')" onkeydown="if(event.key==='Enter')openR('${x.id}')"><td><b>${esc(x.mun)}</b> · ${esc(x.ref)}<div class="small muted">${esc(x.obj)}</div></td><td>${x.prog}</td><td class="r num">${brl(x.e.val)}</td><td>${prazoPill(x.prazo)}</td><td>${bar(x.e.fit,x.e.fit>=.75?'ok':'')}</td><td>${x.venda?pill(['Demanda criada','p-ok']):'<span class="small muted">ainda não</span>'}</td></tr>`).join('')||'<tr><td colspan="6" class="muted">Nenhuma chamada com estes filtros. Tente ampliar o valor, o prazo ou o município.</td></tr>'}
  </tbody></table></div>${src('chamadas publicadas nas fontes monitoradas, consulta de 25/11/2026 · '+EX)}</section>`;
};
function radarDetail(r){
  const e=encaixe(r), v=r.venda&&VENDAS.find(x=>x.id===r.venda);
  return ph('Radar PNAE · '+r.prog,esc(r.ref),`${esc(r.org)} · ${esc(r.obj)}`,`${v?`<button class="btn pri" onclick="openV('${v.id}')">Ver demanda em Vendas</button>`:`<button class="btn pri" onclick="radarParaVenda('${r.id}')">Criar demanda em Vendas</button>`}<button class="btn" onclick="ST.rsel=null;render()">Voltar ao radar</button>`)
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Valor estimado</span><span class="v">${brl(e.val)}</span><span class="d">${MESES[r.ini]} a ${MESES[r.fim]}/${r.ano}</span></div>
   <div class="panel kpi"><span class="l">Podemos atender</span><span class="v">${brl(e.podemos)}</span><span class="d">${pct(e.fit)} do valor</span></div>
   <div class="panel kpi"><span class="l">Prazo para a proposta</span><span class="v">${dataBR(r.prazo)}</span><span class="d">${prazoPill(r.prazo)}</span></div>
   <div class="panel kpi"><span class="l">Fonte</span><span class="v" style="font-size:20px">${esc(r.fonte)}</span><span class="d">${esc(r.mun)}</span></div></div>
  <section class="panel"><h2>Itens da chamada</h2><p class="sub">Cobertura calculada com a produção cadastrada dos cooperados com CAF válida, descontado o que já está comprometido em outras vendas de ${r.ano}</p>
   <div class="tbl-wrap"><table><thead><tr><th>Produto</th><th class="r">Por mês</th><th class="r">Meses</th><th class="r">Preço</th><th class="r">Valor</th><th>Nossa cobertura</th></tr></thead><tbody>
   ${e.itens.map(it=>`<tr><td><b>${esc(it.p)}</b>${it.nosso?'':`<div>${pill(['Fora do nosso catálogo',''])}</div>`}</td><td class="r num">${n0(it.q)} ${esc(it.u)}</td><td class="r num">${it.ms}</td><td class="r num">${money(it.pr)}</td><td class="r num">${brl(it.dem*it.pr)}</td><td>${it.nosso?bar(it.dem?it.cov/it.dem:0,it.cov>=it.dem?'ok':'warn'):'<span class="small muted">não produzimos</span>'}</td></tr>`).join('')}
   </tbody></table></div>${src(esc(r.fonte)+', consulta de 25/11/2026 · '+EX)}</section>
  ${v?'':`<div class="note">Ao criar a demanda, levamos para Vendas só os itens que produzimos, com as quantidades e preços da chamada. De lá ela segue o fluxo: pedido, contrato e alocação de produtores.</div>`}`;
}
function radarParaVenda(id){
  const r=RADAR.find(x=>x.id===id), its=r.itens.filter(([p])=>pByN(p));
  if(!its.length) return;
  const vid='V'+pad3(VENDAS.length+1);
  VENDAS.push({id:vid,ref:r.ref,tipo:r.prog,forma:'Contrato',cli:r.org,mun:r.mun,ano:r.ano,ini:r.ini,fim:r.fim,etapa:'demanda',doc:null,aloc:{},
    itens:its.map(([p,q,pr])=>({p,pr,q:MESES.map((_,m)=>m>=r.ini&&m<=r.fim?q:0)}))});
  r.venda=vid; ST.rsel=null; openV(vid);
}
function radarMunic(){
  const ab=m=>RADAR.filter(x=>x.mun===m&&dias(x.prazo)>=0).length;
  return `<section class="panel"><h2>Compra da agricultura familiar por município</h2><p class="sub">Parte do repasse federal do PNAE gasta com a agricultura familiar. O mínimo legal é 45%.</p>
  <div class="tbl-wrap"><table><thead><tr><th>Município</th><th class="r">Repasse anual</th><th>Agricultura familiar</th><th class="r">Cooperativas fornecendo</th><th class="r">Chamadas abertas</th><th></th></tr></thead><tbody>
  ${MUNIC.map(m=>`<tr><td><b>${m.m}</b></td><td class="r num">${brl(m.rep)}</td><td>${bar(m.af,m.af>=.45?'ok':'warn')}</td><td class="r num">${m.coop}</td><td class="r num">${ab(m.m)?`<button class="btn sm" onclick="ST.rtab=0;ST.rf.mun='${m.m}';render()">${ab(m.m)} ver</button>`:'0'}</td><td>${m.af<.45?pill(['Espaço de '+brl(m.rep*(.45-m.af)),'p-warn']):pill(['Cumpre o mínimo','p-ok'])}</td></tr>`).join('')}
  </tbody></table></div>${src('dados de execução do PNAE por município, exercício 2025 · '+EX)}</section>`;
}

/* ---------- Radar comercial: compradores B2B, com apoio de IA ---------- */
const PROSP=[
 {id:'P01',n:'Supermercado de bairro (exemplo)',tipo:'Supermercado',mun:'Sede',contato:'Gerente de hortifrúti',prods:['Banana prata','Alface crespa','Ovos caipira'],vol:'cerca de 300 kg por semana',etapa:'Contatado',prox:'Levar amostras na quinta-feira'},
 {id:'P02',n:'Restaurante self-service (exemplo)',tipo:'Restaurante',mun:'Município A',contato:'Proprietária',prods:['Alface crespa','Abóbora cabotiá','Mandioca de mesa'],vol:'cerca de 120 kg por semana',etapa:'Interessado',prox:'Enviar tabela de preços'},
 {id:'P03',n:'Hortifrúti do centro (exemplo)',tipo:'Hortifrúti',mun:'Município D',contato:'Comprador',prods:['Banana prata','Polpa de fruta','Mel'],vol:'a confirmar',etapa:'Identificado',prox:'Primeiro contato'},
 {id:'P04',n:'Hotel (exemplo)',tipo:'Hotel e pousada',mun:'Município C',contato:'Chef de cozinha',prods:['Ovos caipira','Mel','Polpa de fruta'],vol:'cerca de 40 dúzias de ovos por semana',etapa:'Identificado',prox:'Primeiro contato'},
 {id:'P05',n:'Rede de Mercados Bom Preço',tipo:'Supermercado',mun:'Sede',contato:'Compras de perecíveis',prods:['Banana prata','Ovos caipira'],vol:'pedido mensal por ordem de serviço',etapa:'Cliente',prox:'Renovar a ordem de serviço em janeiro',venda:'V005'},
];
const PETAPAS=['Identificado','Contatado','Interessado','Cliente'];
const TIPOS=['Supermercado','Mercado de bairro','Hortifrúti','Restaurante','Hotel e pousada','Padaria e confeitaria','Distribuidor e atacado'];
Object.assign(ST,{aiTipos:['Supermercado','Restaurante','Hortifrúti'],aiReg:'Sede e municípios vizinhos',aiProds:null,aiSeg:null,aiBusy:false,aiErr:'',novoP:false,pTipo:'Supermercado',msgFor:null,msgText:'',msgBusy:false,msgErr:''});
let SAMPLE=null, aiCtl=null, msgCtl=null;
(async()=>{await 0;try{SAMPLE=window.claude&&window.claude.use?await window.claude.use('sample'):null}catch(e){SAMPLE=null}ST.aiChecked=true;if(route()==='radar-comercial'&&!ST.aiBusy&&!ST.msgBusy)render()})();
const aiErro=c=>({not_granted:'A IA não foi liberada nesta visualização.',sampling_disabled:'A IA não está disponível para esta conta.',rate_limited:'Muitas consultas seguidas. Tente de novo em alguns minutos.',refused:'A IA não respondeu a este pedido. Ajuste os dados e tente de novo.',invalid_json:'A resposta veio fora do formato esperado. Tente de novo.',session_expired:'Sua sessão expirou. Entre de novo no Claude.',cancelled:''}[c]??'Não foi possível falar com a IA agora. Tente de novo.');
/* o que sobra para vender: produção do mês menos o que já está alocado em vendas */
function sobraMes(m){const fake={ano:2026,aloc:{}};return PRODUTOS.map(p=>({p:p.n,u:p.u,pr:p.pr,q:sum(COOP.map(c=>avail(fake,c.mat,p.n,m)))})).filter(x=>x.q>0).sort((a,b)=>b.q*b.pr-a.q*a.pr)}
const EX_SEG=[
 {segmento:'Supermercados de bairro',por_que:'Compram hortifrúti várias vezes por semana e valorizam produto local com origem.',produtos:['Banana prata','Alface crespa','Ovos caipira'],volume:'200 a 400 kg por semana por loja',exigencias:'Nota fiscal, entrega regular, embalagem padronizada',como_encontrar:'Visitar o gerente de hortifrúti; associação comercial do município',primeira_abordagem:'Levar amostras e uma tabela com preço e calendário de oferta'},
 {segmento:'Restaurantes de comida por quilo',por_que:'Usam muita folha, raiz e abóbora todos os dias e preferem fornecedor fixo.',produtos:['Alface crespa','Mandioca de mesa','Abóbora cabotiá'],volume:'80 a 150 kg por semana',exigencias:'Entrega cedo, constância e preço estável no mês',como_encontrar:'Sindicato de bares e restaurantes, indicação de clientes atuais',primeira_abordagem:'Propor um teste de duas semanas com entrega fixa'},
 {segmento:'Hotéis e pousadas',por_que:'O café da manhã pede ovos, mel e polpa com apelo regional.',produtos:['Ovos caipira','Mel','Polpa de fruta'],volume:'30 a 60 dúzias de ovos por semana',exigencias:'Nota fiscal, rótulo e registro sanitário da polpa e do mel',como_encontrar:'Secretaria de turismo, roteiros e associações de hotelaria',primeira_abordagem:'Apresentar a história dos cooperados e oferecer cesta de degustação'},
];

V['radar-comercial'] = () => {
  const sob=sobraMes(NOW); if(!ST.aiProds) ST.aiProds=sob.slice(0,5).map(x=>x.p);
  const mesNome=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][NOW];
  const ia=!!SAMPLE, seg=ST.aiSeg||(!ia&&ST.aiChecked?EX_SEG:null);
  const L=PROSP;
  return ph('Inteligência de mercado','Radar comercial','Com apoio de IA, encontramos tipos de compradores B2B para o que sobra da nossa produção e preparamos a abordagem de cada um.',`<button class="btn pri" onclick="ST.novoP=true;render()">Cadastrar comprador</button>`)
  +opsPanel()+`<div class="grid g21">
   <section class="panel"><h2>Pesquisa de compradores com IA</h2><p class="sub">A IA cruza o que temos para vender com o tipo de comprador e a região. Ela sugere perfis e caminhos; não inventa nomes de empresas.</p>
    <div class="form" style="grid-template-columns:minmax(0,1fr)">
     <div class="field"><label for="aiReg">Região</label><input class="inp" id="aiReg" value="${esc(ST.aiReg)}" oninput="ST.aiReg=this.value"></div>
     <div class="field"><label>Tipos de comprador</label><div class="filters" style="margin:0">${TIPOS.map(t=>`<button class="chip ${ST.aiTipos.includes(t)?'on':''}" aria-pressed="${ST.aiTipos.includes(t)}" onclick="togArr('aiTipos','${t}')">${t}</button>`).join('')}</div></div>
     <div class="field"><label>Produtos para oferecer</label><div class="filters" style="margin:0">${sob.map(x=>`<button class="chip ${ST.aiProds.includes(x.p)?'on':''}" aria-pressed="${ST.aiProds.includes(x.p)}" onclick="togArr('aiProds','${x.p}')">${esc(x.p)}</button>`).join('')}</div></div></div>
    <div class="btns" style="margin-top:16px">${ia?`<button class="btn pri" id="aiBtn" onclick="gerarSegmentos()" ${ST.aiBusy?'disabled':''}>${ST.aiBusy?'Pesquisando…':'Gerar perfis de compradores'}</button>${ST.aiBusy?'<button class="btn" onclick="aiCtl&&aiCtl.abort()">Parar</button>':''}`
      :`<span class="small muted">${ST.aiChecked?'A pesquisa com IA funciona quando a página está aberta no Claude, com a sua conta. Abaixo, um resultado de exemplo.':'Verificando se a IA está disponível…'}</span>`}</div>
    ${ST.aiErr?`<p style="margin:12px 0 0">${pill([ST.aiErr,'p-bad'])}</p>`:''}
    ${ST.aiBusy?`<p class="small muted" style="margin-top:12px">A IA está pensando. Isso pode levar até um minuto.</p>`:''}</section>
   <section class="panel"><h2>Para vender em ${mesNome}</h2><p class="sub">Produção cadastrada que ainda não tem venda</p><div class="list">
    ${sob.slice(0,7).map(x=>`<div class="li" style="align-items:center"><div><div class="t">${esc(x.p)}</div><div class="s">${money(x.pr)} por ${unNome(x.u)}</div></div><div class="r num"><b>${fq(x.q,x.u)}</b></div></div>`).join('')||'<p class="muted">Toda a produção do mês já tem venda.</p>'}</div>${src('produção cadastrada menos alocações em vendas · '+EX)}</section></div>
  ${seg?`<section class="panel"><div class="row"><h2>Perfis de compradores</h2>${ST.aiSeg?pill(['Gerado pela IA agora','p-brand']):pill(['Exemplo',''])}</div><p class="sub">Confira antes de usar. Para cada perfil, cadastre os compradores reais que a equipe encontrar.</p>
   <div class="cards">${seg.map(s=>`<div class="card"><h3>${esc(s.segmento)}</h3><div class="small">${esc(s.por_que)}</div>
    <dl class="kv" style="grid-template-columns:minmax(0,1fr)"><dt>Produtos</dt><dd style="text-align:left;font-weight:400">${(s.produtos||[]).map(esc).join(', ')}</dd><dt>Volume típico</dt><dd style="text-align:left;font-weight:400">${esc(s.volume)}</dd><dt>O que costumam exigir</dt><dd style="text-align:left;font-weight:400">${esc(s.exigencias)}</dd><dt>Onde encontrar</dt><dd style="text-align:left;font-weight:400">${esc(s.como_encontrar)}</dd><dt>Primeira abordagem</dt><dd style="text-align:left;font-weight:400">${esc(s.primeira_abordagem)}</dd></dl>
    <button class="btn sm" onclick="ST.novoP=true;ST.pTipo='${esc(tipoDe(s.segmento))}';render();scrollTo(0,0)">Cadastrar comprador deste perfil</button></div>`).join('')}</div></section>`:''}
  ${ST.novoP?prospForm():''}
  <section class="panel"><h2>Lista de prospecção</h2><p class="sub">Compradores que a equipe identificou. Avance a etapa conforme a conversa anda.</p>
   <div class="tbl-wrap"><table><thead><tr><th>Comprador</th><th>Tipo</th><th>Interesse</th><th>Etapa</th><th>Próximo passo</th><th></th></tr></thead><tbody>
   ${L.map(p=>`<tr><td><b>${esc(p.n)}</b><div class="small muted">${esc(p.mun)} · ${esc(p.contato)}</div></td><td>${esc(p.tipo)}</td><td class="small">${p.prods.map(esc).join(', ')}<div class="muted">${esc(p.vol)}</div></td>
    <td><select class="inp" style="min-width:130px" aria-label="Etapa de ${esc(p.n)}" onchange="PROSP.find(x=>x.id==='${p.id}').etapa=this.value;render()">${PETAPAS.map(e=>`<option ${e===p.etapa?'selected':''}>${e}</option>`).join('')}</select></td>
    <td class="small">${esc(p.prox)}</td>
    <td><div class="btns" style="flex-wrap:nowrap">${ia?`<button class="btn sm" onclick="escreverMsg('${p.id}')" ${ST.msgBusy?'disabled':''}>Mensagem com IA</button>`:''}${p.venda?`<button class="btn sm" onclick="openV('${p.venda}')">Ver venda</button>`:p.etapa==='Interessado'||p.etapa==='Cliente'?`<button class="btn sm pri" onclick="prospParaVenda('${p.id}')">Criar demanda</button>`:''}</div></td></tr>
    ${ST.msgFor===p.id?`<tr><td colspan="6"><div class="msg"><div class="row"><b>Mensagem para ${esc(p.n)}</b><div class="btns">${ST.msgBusy?'<button class="btn sm" onclick="msgCtl&&msgCtl.abort()">Parar</button>':`<button class="btn sm pri" onclick="copiarMsg()">Copiar</button><button class="btn sm" onclick="escreverMsg('${p.id}',true)">Escrever outra</button>`}<button class="btn sm" onclick="ST.msgFor=null;render()">Fechar</button></div></div>
     <div id="msgOut" class="msgtxt">${esc(ST.msgText||'A IA está escrevendo…')}</div>${ST.msgErr?pill([ST.msgErr,'p-bad']):''}<p class="src" id="msgNote">Revise antes de enviar. A IA usa só os dados desta página.</p></div></td></tr>`:''}`).join('')}
   </tbody></table></div>${src('cadastro da equipe comercial · '+EX)}</section>`;
};
function togArr(k,v){const a=ST[k];const i=a.indexOf(v);i>=0?a.splice(i,1):a.push(v);render()}
function tipoDe(seg){const s=norm(seg);return TIPOS.find(t=>s.includes(norm(t.split(' ')[0])))||'Supermercado'}
async function gerarSegmentos(){
  if(!SAMPLE||ST.aiBusy) return;
  if(!ST.aiProds) ST.aiProds=sobraMes(NOW).slice(0,5).map(x=>x.p);
  if(!ST.aiTipos.length||!ST.aiProds.length){ST.aiErr='Escolha ao menos um tipo de comprador e um produto.';render();return}
  const sob=sobraMes(NOW).filter(x=>ST.aiProds.includes(x.p));
  const prompt=`Você assessora a área comercial de uma cooperativa da agricultura familiar no Brasil.
Região de atuação: ${ST.aiReg}.
Produtos disponíveis para vender este mês (volume mensal e preço de referência):
${sob.map(x=>`- ${x.p}: ${fq(x.q,x.u)} por mês, ${money(x.pr)} por ${unNome(x.u)}`).join('\n')}
Tipos de comprador B2B a considerar: ${ST.aiTipos.join(', ')}.

Tarefa: descreva até 5 perfis de compradores B2B com boa chance de comprar esses produtos, do mais promissor ao menos.
Regras: não invente nomes de empresas, pessoas, telefones ou endereços. Não cite certificações que a cooperativa não informou. Escreva em português do Brasil, claro e direto, frases curtas.
Responda só com um array JSON, sem texto antes ou depois, neste formato:
[{"segmento":"...","por_que":"...","produtos":["..."],"volume":"volume típico por semana","exigencias":"o que costumam exigir do fornecedor","como_encontrar":"onde e como achar esses compradores na região","primeira_abordagem":"como abrir a conversa"}]`;
  aiCtl=new AbortController();ST.aiBusy=true;ST.aiErr='';render();
  try{const r=await SAMPLE.json(prompt,{signal:aiCtl.signal});ST.aiSeg=Array.isArray(r)?r.filter(s=>s&&s.segmento).slice(0,5):null;if(!ST.aiSeg||!ST.aiSeg.length){ST.aiSeg=null;ST.aiErr='A resposta veio vazia. Tente de novo.'}}
  catch(e){ST.aiErr=aiErro(e&&e.code);if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e&&e.code))SAMPLE=null}
  finally{ST.aiBusy=false;if(route()==='radar-comercial')render()}
}
async function escreverMsg(id,nova){
  if(!SAMPLE||ST.msgBusy) return;
  const p=PROSP.find(x=>x.id===id), sob=sobraMes(NOW).filter(x=>p.prods.includes(x.p));
  const prompt=`Escreva uma mensagem de WhatsApp de primeiro contato comercial, em português do Brasil.
Quem escreve: a equipe comercial da Cooperativa Agrofamiliar Vale Verde, uma cooperativa da agricultura familiar com 20 famílias cooperadas.
Para: ${p.contato} de ${p.n} (${p.tipo}, ${p.mun}).
Etapa da conversa: ${p.etapa}. Próximo passo combinado: ${p.prox}.
Produtos de interesse e o que temos disponível por mês:
${sob.length?sob.map(x=>`- ${x.p}: ${fq(x.q,x.u)}, ${money(x.pr)} por ${unNome(x.u)}`).join('\n'):p.prods.map(x=>'- '+x).join('\n')}
Tom: claro, próximo e confiante; primeira pessoa do plural ("nós"); sem gírias; sem exageros.
Regras: até 600 caracteres; não invente certificações, prêmios ou números além dos informados; termine com uma pergunta que proponha o próximo passo. Responda só com o texto da mensagem.`;
  msgCtl=new AbortController();ST.msgFor=id;ST.msgText='';ST.msgErr='';ST.msgBusy=true;render();
  try{const r=await SAMPLE(prompt,{signal:msgCtl.signal,modelTier:'quick',cache:nova?false:true,onText:({text})=>{ST.msgText=text;const el=document.getElementById('msgOut');if(el)el.textContent=text}});ST.msgText=r.text}
  catch(e){ST.msgText=e&&e.text||'';ST.msgErr=aiErro(e&&e.code);if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e&&e.code))SAMPLE=null}
  finally{ST.msgBusy=false;if(route()==='radar-comercial')render()}
}
function copiarMsg(){const t=ST.msgText,n=document.getElementById('msgNote');
  const sel=()=>{const el=document.getElementById('msgOut');if(!el)return;const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);if(n)n.textContent='Texto selecionado. Use Ctrl+C ou Cmd+C para copiar.'};
  try{navigator.clipboard.writeText(t).then(()=>{if(n)n.textContent='Mensagem copiada.'},sel)}catch(e){sel()}}
function prospForm(){
  const pr=sobraMes(NOW).map(x=>x.p);
  return `<form class="panel" onsubmit="return saveProsp(event)" novalidate><h2>Cadastrar comprador</h2><p class="sub">Um comprador real que a equipe encontrou</p><div class="form">
   <div class="field"><label for="pN">Nome do estabelecimento</label><input class="inp" id="pN"></div>
   <div class="field"><label for="pT">Tipo</label><select class="inp" id="pT">${TIPOS.map(t=>`<option ${t===ST.pTipo?'selected':''}>${t}</option>`).join('')}</select></div>
   <div class="field"><label for="pM">Município</label><input class="inp" id="pM"></div>
   <div class="field"><label for="pC">Contato</label><input class="inp" id="pC" placeholder="Cargo ou função de quem compra"></div>
   <div class="field"><label for="pV">Volume estimado</label><input class="inp" id="pV" placeholder="Ex.: 100 kg por semana"></div>
   <div class="field"><label for="pX">Próximo passo</label><input class="inp" id="pX" value="Primeiro contato"></div></div>
   <div class="field" style="margin-top:14px"><label>Produtos de interesse</label><div class="filters" style="margin:0" id="pP">${PRODUTOS.map(p=>`<label class="chip"><input type="checkbox" value="${esc(p.n)}" ${pr.slice(0,2).includes(p.n)?'checked':''}> ${esc(p.n)}</label>`).join('')}</div></div>
   <p class="small" id="pErr" role="alert" style="margin:12px 0 0"></p>
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Salvar comprador</button><button class="btn" type="button" onclick="ST.novoP=false;render()">Cancelar</button></div></form>`;
}
function saveProsp(e){e.preventDefault();const g=id=>document.getElementById(id).value.trim();
  if(g('pN').length<2){document.getElementById('pErr').innerHTML=pill(['Informe o nome do estabelecimento','p-bad']);return false}
  const prods=[...document.querySelectorAll('#pP input:checked')].map(x=>x.value);
  PROSP.push({id:'P'+pad3(PROSP.length+1),n:g('pN'),tipo:g('pT'),mun:g('pM')||'não informado',contato:g('pC')||'a definir',prods,vol:g('pV')||'a confirmar',etapa:'Identificado',prox:g('pX')||'Primeiro contato'});
  ST.novoP=false;render();return false}
function prospParaVenda(id){
  const p=PROSP.find(x=>x.id===id);
  const d=ctNovoDraft({itens:[]},'','Cotação');Object.assign(d,{programa:'Privado',meses:ctMesesPadrao('Privado','',''),cli:p.n,mun:p.mun==='não informado'?'':p.mun,
    itens:(p.prods.length?p.prods:[PRODUTOS[0].n]).filter(n=>pByN(n)).map(n=>({nome:n,u:pByN(n).u,q:0,pr:pByN(n).pr,tot:0,map:n,novo:n,cat:'Outro'}))});
  ST.ct={fase:'revisar',forma:'Cotação',lida:'manual',d};ST.vsel=null;ST.keep=true;go('vendas');scrollTo(0,0);
}

/* ---------- Cooperativa: documentos (exemplo, só na memória da página) ---------- */
const DCATS=['Institucional','Regularidade fiscal','Cadastros','Sanitário','Declarações'];
const DOCS=[
 {id:'D01',n:'Estatuto social consolidado',cat:'Institucional',d:'2024-03-12',v:null,arq:'estatuto_2024.pdf',ver:2},
 {id:'D02',n:'Regimento interno',cat:'Institucional',d:'2023-08-05',v:null,arq:'regimento_interno.pdf',ver:1},
 {id:'D03',n:'Ata da AGO 2026',cat:'Institucional',d:'2026-03-28',v:null,arq:'ata_ago_2026.pdf',ver:1},
 {id:'D04',n:'Ata de posse da diretoria 2025–2029',cat:'Institucional',d:'2025-04-10',v:'2029-04-10',arq:'ata_posse_diretoria.pdf',ver:1},
 {id:'D05',n:'Comprovante de inscrição no CNPJ',cat:'Cadastros',d:'2026-01-08',v:null,arq:'cartao_cnpj.pdf',ver:3},
 {id:'D06',n:'CAF jurídica da cooperativa',cat:'Cadastros',d:'2026-01-10',v:'2028-01-10',arq:'caf_juridica.pdf',ver:2},
 {id:'D07',n:'Certidão negativa de débitos federais',cat:'Regularidade fiscal',d:'2026-09-02',v:'2027-03-01',arq:'cnd_federal.pdf',ver:4},
 {id:'D08',n:'Certificado de regularidade do FGTS',cat:'Regularidade fiscal',d:'2026-11-14',v:'2026-12-13',arq:'crf_fgts.pdf',ver:6},
 {id:'D09',n:'Certidão negativa estadual',cat:'Regularidade fiscal',d:'2026-10-20',v:'2026-11-19',arq:'cnd_estadual.pdf',ver:3},
 {id:'D10',n:'Certidão negativa municipal',cat:'Regularidade fiscal',d:'2026-10-02',v:'2026-12-31',arq:'cnd_municipal.pdf',ver:2},
 {id:'D11',n:'Certidão negativa de débitos trabalhistas',cat:'Regularidade fiscal',d:'2026-08-15',v:'2027-02-11',arq:'cndt.pdf',ver:2},
 {id:'D12',n:'Alvará sanitário da agroindústria de polpas',cat:'Sanitário',d:'2026-02-05',v:'2027-02-05',arq:'alvara_sanitario_polpas.pdf',ver:2},
 {id:'D13',n:'Declaração de produção própria dos cooperados',cat:'Declarações',d:'2026-02-01',v:null,arq:'declaracao_producao_propria.pdf',ver:1},
];
/* habilitação de grupo formal no PNAE e no PAA: lista de referência, confirme sempre no edital */
const HABIL=[
 {n:'Comprovante de inscrição no CNPJ',doc:'D05'},
 {n:'CAF jurídica da cooperativa',doc:'D06'},
 {n:'Certidão negativa de débitos federais',doc:'D07',obs:'Receita Federal e Dívida Ativa da União, inclui o INSS'},
 {n:'Certificado de regularidade do FGTS',doc:'D08'},
 {n:'Estatuto social e ata de posse da diretoria atual',doc:['D01','D04']},
 {n:'Declaração de produção própria dos cooperados',doc:'D13'},
 {n:'Declaração de controle do limite individual de venda',doc:null,obs:'Assinada pelo representante legal'},
 {n:'Documentos sanitários dos produtos processados',doc:'D12',obs:'Quando a chamada pede polpa, mel ou outros processados'},
 {n:'Projeto de venda',doc:'venda',obs:'Feito para cada chamada, a partir da demanda em Vendas'},
];
Object.assign(ST,{dtab:0,dcat:'Todas',dst:'todos',novoDoc:false,docPre:null});
const docSt=d=>{if(!d.v) return ['Sem validade','',9999];const n=dias(d.v);return n<0?['Vencido há '+(-n)+(n===-1?' dia':' dias'),'p-bad',n]:n<=45?['Vence em '+n+(n===1?' dia':' dias'),'p-warn',n]:['Válido até '+dataBR(d.v),'p-ok',n]};
CNT.documentos=()=>DOCS.filter(d=>d.v&&dias(d.v)<=45).length;

V.documentos = () => {
  const tabs=['Documentos','Habilitação PNAE e PAA'];
  const head=ph('Cooperativa','Documentos','Estatuto, atas, certidões e licenças em um só lugar, com aviso antes de vencer. Os mesmos arquivos servem para a habilitação nas chamadas públicas.','<button class="btn pri" onclick="ST.novoDoc=true;ST.docPre=null;render()">Enviar documento</button>')
   +`<div class="tabs">${tabs.map((t,i)=>`<button class="tab ${i===ST.dtab?'on':''}" onclick="ST.dtab=${i};render()">${t}</button>`).join('')}</div>`;
  const form=ST.novoDoc?docForm():'';
  if(ST.dtab===1) return head+form+habilView();
  const venc=DOCS.filter(d=>d.v&&dias(d.v)<0), prox=DOCS.filter(d=>d.v&&dias(d.v)>=0&&dias(d.v)<=45);
  const L=DOCS.filter(d=>(ST.dcat==='Todas'||d.cat===ST.dcat)&&(ST.dst==='todos'||(ST.dst==='vencidos'&&d.v&&dias(d.v)<0)||(ST.dst==='vencem'&&d.v&&dias(d.v)>=0&&dias(d.v)<=45))).sort((a,b)=>docSt(a)[2]-docSt(b)[2]);
  return head+form
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Documentos</span><span class="v">${DOCS.length}</span><span class="d">em ${DCATS.length} categorias</span></div>
   <div class="panel kpi"><span class="l">Vencidos</span><span class="v">${venc.length}</span><span class="d">${venc.length?'renove antes da próxima chamada':'nenhum vencido'}</span></div>
   <div class="panel kpi"><span class="l">Vencem em 45 dias</span><span class="v">${prox.length}</span><span class="d">aviso automático para a diretoria</span></div>
   <div class="panel kpi"><span class="l">Habilitação PNAE e PAA</span><span class="v">${habilResumo().ok} de ${HABIL.length}</span><span class="d">itens prontos hoje</span></div></div>
  <section class="panel"><div class="toolbar">
   <div class="filters">${['Todas',...DCATS].map(c=>`<button class="chip ${c===ST.dcat?'on':''}" onclick="ST.dcat='${c}';render()">${c==='Todas'?'Todas as categorias':c}</button>`).join('')}</div>
   <div class="filters">${[['todos','Qualquer situação'],['vencidos','Vencidos'],['vencem','Vencem em 45 dias']].map(([k,t])=>`<button class="chip ${k===ST.dst?'on':''}" onclick="ST.dst='${k}';render()">${t}</button>`).join('')}</div></div>
  <div class="tbl-wrap" style="margin-top:14px"><table><thead><tr><th>Documento</th><th>Categoria</th><th>Enviado em</th><th>Validade</th><th class="r">Versão</th><th></th></tr></thead><tbody>
  ${L.map(d=>{const s=docSt(d);return `<tr><td><b>${esc(d.n)}</b><div class="small muted">${esc(d.arq)}</div></td><td>${esc(d.cat)}</td><td class="num">${dataBR(d.d)}</td><td>${pill(s)}</td><td class="r num">${d.ver}</td><td><div class="btns" style="flex-wrap:nowrap"><button class="btn sm" disabled title="No protótipo os arquivos não ficam guardados">Abrir</button>${d.v&&dias(d.v)<=45?`<button class="btn sm pri" onclick="renovarDoc('${d.id}')">Renovar</button>`:''}</div></td></tr>`}).join('')||'<tr><td colspan="6" class="muted">Nenhum documento com estes filtros.</td></tr>'}
  </tbody></table></div>${src('arquivo de documentos da cooperativa, consulta de 25/11/2026 · '+EX)}</section>`;
};
function habilStatus(h){
  if(h.doc==='venda') return ['Feito por chamada','p-brand','venda'];
  if(!h.doc) return ['Falta enviar','p-bad','falta'];
  const ids=[].concat(h.doc), ds=ids.map(id=>DOCS.find(d=>d.id===id));
  if(ds.some(d=>!d)) return ['Falta enviar','p-bad','falta'];
  if(ds.some(d=>d.v&&dias(d.v)<0)) return ['Vencido','p-bad','vencido'];
  if(ds.some(d=>d.v&&dias(d.v)<=45)) return ['Vence em breve','p-warn','ok'];
  return ['Pronto','p-ok','ok'];
}
const habilResumo=()=>({ok:HABIL.filter(h=>['ok','venda'].includes(habilStatus(h)[2])).length});
function habilView(){
  const r=habilResumo(), pend=HABIL.length-r.ok;
  const abertas=VENDAS.filter(v=>REGULADO.includes(v.tipo)&&etapaIdx(v.etapa)<2);
  return `<div class="note">${pend?`<b>Faltam ${pend} ${pend===1?'item':'itens'} para a cooperativa se habilitar.</b> Resolva antes de enviar a próxima proposta.`:'<b>Habilitação completa.</b> A cooperativa pode enviar propostas para chamadas do PNAE e do PAA.'}</div>
  <div class="grid g21"><section class="panel"><h2>Documentos de habilitação</h2><p class="sub">Lista de referência para cooperativas e associações (grupo formal). Confirme sempre a lista do edital de cada chamada.</p>
   <div class="list">${HABIL.map(h=>{const s=habilStatus(h);return `<div class="li" style="align-items:center"><div style="flex:1;min-width:0"><div class="t">${esc(h.n)}</div>${h.obs?`<div class="s">${esc(h.obs)}</div>`:''}</div><div class="r btns" style="flex-wrap:nowrap;align-items:center">${pill(s)}${s[2]==='falta'||s[2]==='vencido'?`<button class="btn sm pri" onclick="${s[2]==='vencido'?`renovarDoc('${[].concat(h.doc).find(id=>{const d=DOCS.find(x=>x.id===id);return d&&d.v&&dias(d.v)<0})}')`:`ST.novoDoc=true;ST.docPre={n:'${esc(h.n)}',cat:'Declarações'};render();scrollTo(0,0)`}">${s[2]==='vencido'?'Renovar':'Enviar'}</button>`:''}</div></div>`}).join('')}</div>
   ${src('lista de referência baseada nas regras do PNAE para grupos formais; confirme no edital · '+EX)}</section>
   <section class="panel"><h2>Chamadas em preparação</h2><p class="sub">Demandas do PNAE e do PAA que ainda vão receber proposta</p><div class="list">
   ${abertas.map(v=>`<div class="li click" style="align-items:center;cursor:pointer" onclick="openV('${v.id}')"><div><div class="t">${esc(v.ref)}</div><div class="s">${esc(v.cli)} · ${v.tipo}</div></div><div class="r">${etapaPill(v)}</div></div>`).join('')||'<p class="muted">Nenhuma demanda do PNAE ou do PAA em preparação.</p>'}</div></section></div>`;
}
function renovarDoc(id){const d=DOCS.find(x=>x.id===id);ST.novoDoc=true;ST.docPre={id:d.id,n:d.n,cat:d.cat};render();scrollTo(0,0)}
function docForm(){
  const p=ST.docPre||{}, ren=!!p.id;
  return `<form class="panel" onsubmit="return saveDoc2(event)" novalidate><h2>${ren?'Renovar: '+esc(p.n):'Enviar documento'}</h2><p class="sub">${ren?'A nova versão substitui a atual. As anteriores ficam no histórico.':'O documento entra na lista e passa a ser acompanhado pela validade.'}</p><div class="form">
   <div class="field"><label for="dN">Nome do documento</label><input class="inp" id="dN" value="${esc(p.n||'')}" ${ren?'disabled':''}></div>
   <div class="field"><label for="dC">Categoria</label><select class="inp" id="dC" ${ren?'disabled':''}>${DCATS.map(c=>`<option ${c===(p.cat||'Institucional')?'selected':''}>${c}</option>`).join('')}</select></div>
   <div class="field"><label for="dE">Data de emissão</label><input class="inp" id="dE" type="date" value="2026-11-25"></div>
   <div class="field"><label for="dV">Validade (deixe vazio se não vence)</label><input class="inp" id="dV" type="date"></div>
   <div class="field"><label for="dF">Arquivo</label><input class="inp" id="dF" type="file" accept=".pdf,.jpg,.jpeg,.png"></div></div>
   <p class="small" id="dDErr" role="alert" style="margin:12px 0 0"></p>
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">${ren?'Salvar nova versão':'Salvar documento'}</button><button class="btn" type="button" onclick="ST.novoDoc=false;ST.docPre=null;render()">Cancelar</button></div></form>`;
}
function saveDoc2(e){e.preventDefault();const g=id=>document.getElementById(id),p=ST.docPre||{};
  const f=g('dF'),arq=f.files&&f.files[0]?f.files[0].name:'sem arquivo anexado',v=g('dV').value||null;
  if(v&&v<g('dE').value){g('dDErr').innerHTML=pill(['A validade vem antes da data de emissão','p-bad']);return false}
  if(p.id){const d=DOCS.find(x=>x.id===p.id);Object.assign(d,{d:g('dE').value,v,arq,ver:d.ver+1})}
  else{const n=g('dN').value.trim();if(n.length<3){g('dDErr').innerHTML=pill(['Informe o nome do documento','p-bad']);return false}
    const id='D'+String(DOCS.length+1).padStart(2,'0');DOCS.push({id,n,cat:g('dC').value,d:g('dE').value,v,arq,ver:1});
    const h=HABIL.find(x=>x.doc===null&&norm(x.n)===norm(n));if(h)h.doc=id}
  ST.novoDoc=false;ST.docPre=null;render();return false}

/* ---------- Cooperativa: notificações e avisos ---------- */
const DTIPOS=[['todos','Todos os cooperados'],['comunidade','Uma comunidade'],['produto','Quem produz um produto'],['venda','Quem entrega em uma venda'],['compra','Quem aderiu a uma compra coletiva'],['mes','Quem entrega este mês'],['caf','CAF a renovar ou pendente'],['semprod','Sem produção cadastrada'],['semapp','Sem o app do cooperado'],['um','Um cooperado']];
function destList(d){const ms=new Set();
  switch(d.tipo){
   case 'comunidade': return COOP.filter(c=>c.com===d.val);
   case 'produto': return COOP.filter(c=>PRODUCAO[c.mat][d.val]);
   case 'venda': {const v=VENDAS.find(x=>x.id===d.val);if(v)Object.values(v.aloc).forEach(o=>Object.keys(o).forEach(m=>ms.add(m)));return COOP.filter(c=>ms.has(c.mat))}
   case 'compra': {const c0=COMPRAS.find(x=>x.id===d.val);return c0?COOP.filter(c=>c0.ad.some(a=>a.mat===c.mat)):[]}
   case 'mes': VENDAS.filter(v=>v.ano===2026&&etapaIdx(v.etapa)>=2).forEach(v=>Object.values(v.aloc).forEach(o=>Object.entries(o).forEach(([m,a])=>{if(a[NOW]>0)ms.add(m)})));return COOP.filter(c=>ms.has(c.mat));
   case 'caf': return COOP.filter(c=>c.caf!=='ok');
   case 'semprod': return COOP.filter(c=>!c.prod.length);
   case 'semapp': return COOP.filter(c=>!c.app);
   case 'um': return COOP.filter(c=>c.mat===d.val);
   default: return COOP;
  }}
function destLabel(d){const t=DTIPOS.find(x=>x[0]===d.tipo)[1];
  if(d.tipo==='venda'){const v=VENDAS.find(x=>x.id===d.val);return 'Quem entrega em '+(v?v.ref:'uma venda')}
  if(d.tipo==='compra'){const c=COMPRAS.find(x=>x.id===d.val);return 'Quem aderiu: '+(c?c.item.toLowerCase():'compra')}
  if(d.tipo==='um'){const c=COOP.find(x=>x.mat===d.val);return c?c.mat+' · '+c.n:'Um cooperado'}
  return d.val&&['comunidade','produto'].includes(d.tipo)?t+': '+d.val:t}
const AVISOS=[
 {id:'A04',titulo:'Entrega do PNAE 012 na terça',texto:'Bom dia! Na terça, 25/11, a coleta da alface e da banana passa a partir das 6h. Deixem o produto separado e pesado. Qualquer dúvida, falem com a equipe.',dest:{tipo:'venda',val:'V001'},app:true,wa:true,data:'2026-11-24',lidos:.55},
 {id:'A03',titulo:'Assembleia geral ordinária',texto:'Convocamos todos os cooperados para a assembleia no dia 06/12, às 9h, na sede. Pauta: prestação de contas, planejamento da safra 2027 e compras coletivas.',dest:{tipo:'todos'},app:true,wa:true,data:'2026-11-20',lidos:.75},
 {id:'A02',titulo:'Compra coletiva de calcário aberta',texto:'Abrimos a compra coletiva de calcário. Quem tiver interesse, informe a quantidade até 05/12 pelo app ou com a equipe técnica.',dest:{tipo:'todos'},app:true,wa:false,data:'2026-11-18',lidos:.6},
 {id:'A01',titulo:'Renove sua CAF',texto:'Sua CAF vence nos próximos meses ou está pendente. Sem ela, não conseguimos incluir sua produção nas vendas ao PNAE e ao PAA. Procure a equipe para agendar.',dest:{tipo:'caf'},app:true,wa:true,data:'2026-11-10',lidos:.8},
];
Object.assign(ST,{ntab:0,av:null,avBusy:false,avErr:'',avOk:null});
function novoAviso(titulo,texto,dest){ST.av={titulo,texto,dest,app:true,wa:true};ST.ntab=2;ST.avOk=null;ST.keep=true;if(route()==='notificacoes'){render()}else{go('notificacoes')}scrollTo(0,0)}
function alertas(){
  const A=[];
  DOCS.filter(d=>d.v&&dias(d.v)<0).forEach(d=>A.push({k:'docs',sev:'p-bad',s:'Vencido',t:d.n+' vencida',d:'Venceu em '+dataBR(d.v)+'. Bloqueia a habilitação em chamadas públicas.',go:'documentos',btn:'Renovar',fn:`renovarDoc('${d.id}');go('documentos')`}));
  DOCS.filter(d=>d.v&&dias(d.v)>=0&&dias(d.v)<=45).forEach(d=>A.push({k:'docs',sev:'p-warn',s:'Vence em breve',t:d.n,d:'Vence em '+dataBR(d.v)+'.',go:'documentos',btn:'Renovar',fn:`renovarDoc('${d.id}');go('documentos')`}));
  const caf=COOP.filter(c=>c.caf!=='ok');if(caf.length)A.push({k:'caf',sev:'p-warn',s:'Cooperados',t:caf.length+' cooperados com CAF a renovar ou pendente',d:caf.map(c=>c.mat).join(', ')+'. Sem CAF válida não entram em vendas ao PNAE e ao PAA.',btn:'Avisar',fn:`novoAviso('Renove sua CAF','Sua CAF vence em breve ou está pendente. Sem ela, não conseguimos incluir sua produção nas vendas ao PNAE e ao PAA. Procure a equipe para agendar.',{tipo:'caf'})`});
  VENDAS.filter(v=>v.etapa==='contrato').forEach(v=>A.push({k:'vendas',sev:'p-warn',s:'Vendas',t:v.ref+' sem produtores alocados',d:v.cli+'. '+pct(coverV(v))+' alocado.',btn:'Alocar',fn:`openV('${v.id}')`}));
  const mes=destList({tipo:'mes'});if(mes.length)A.push({k:'entregas',sev:'p-brand',s:'Entregas',t:mes.length+' cooperados entregam em novembro',d:'Confirme a coleta com quem vai entregar.',btn:'Avisar',fn:`novoAviso('Entregas de novembro','Você tem entregas programadas em novembro. Confira no app as quantidades e os dias de coleta. Qualquer dúvida, fale com a equipe.',{tipo:'mes'})`});
  COMPRAS.filter(c=>c.status==='aberta'&&dias(c.fim)<=14).forEach(c=>A.push({k:'compras',sev:'p-brand',s:'Compras',t:'Compra de '+c.item.toLowerCase()+' encerra em '+dias(c.fim)+' dias',d:c.ad.length+' adesões, '+fu(cVol(c),c.un)+' de '+fu(c.meta,c.un)+'.',btn:'Avisar todos',fn:`avisoCompra('${c.id}','aberta')`}));
  COMPRAS.filter(c=>c.status==='fechada').forEach(c=>A.push({k:'compras',sev:'p-brand',s:'Compras',t:'Lote de '+c.item.toLowerCase()+' aguarda fornecedor',d:c.orc.length+' orçamentos recebidos.',btn:'Ver orçamentos',fn:`openOrc('${c.id}')`}));
  RADAR.filter(r=>dias(r.prazo)>=0&&dias(r.prazo)<=7&&!r.venda).forEach(r=>A.push({k:'radar',sev:'p-bad',s:'Radar PNAE',t:r.ref+' encerra em '+dias(r.prazo)+' dias',d:r.org+'. Encaixe de '+pct(encaixe(r).fit)+'.',btn:'Ver chamada',fn:`openR('${r.id}')`}));
  const sem=COOP.filter(c=>!c.prod.length);if(sem.length)A.push({k:'producao',sev:'',s:'Cooperados',t:sem.length+' cooperados sem produção cadastrada',d:'Ficam de fora da alocação nas vendas.',btn:'Ver',fn:`go('cooperados')`});
  return A.filter(a=>CONF.alertas[a.k]!==false);
}
function avisoCompra(id,modo){const c=COMPRAS.find(x=>x.id===id);if(!c)return;
  if(modo==='aberta') return novoAviso('Últimos dias: '+c.item,'A compra coletiva de '+c.item.toLowerCase()+' encerra em '+dataBR(c.fim)+'. Quem ainda quiser participar, informe a quantidade pelo app ou com a equipe.',{tipo:'todos'});
  const o=c.orc[c.venc];
  novoAviso('Compra de '+c.item.toLowerCase()+' fechada','Fechamos a compra coletiva de '+c.item.toLowerCase()+' com '+o.f+', a '+money(o.pr)+' por '+(c.un==='mil un.'?'milheiro':c.un.replace(/s$/,''))+' mais a parte do frete. A entrega está prevista em até '+o.prazo+' dias. O valor de cada um está no app.',{tipo:'compra',val:c.id})}
function avisoEntregas(){novoAviso('Entregas do mês','Você tem entregas programadas este mês. Confira no app as quantidades e os dias de coleta. Qualquer dúvida, fale com a equipe.',{tipo:'mes'})}
CNT.notificacoes=()=>alertas().filter(a=>a.sev==='p-bad').length;

V.notificacoes = () => {
  const tabs=['Alertas','Avisos enviados','Novo aviso'], A=alertas();
  const lidos=sum(AVISOS.map(a=>Math.round(a.lidos*destList(a.dest).length))), env=sum(AVISOS.map(a=>destList(a.dest).length));
  const head=ph('Cooperativa','Notificações e avisos','Alertas que o sistema encontra nos outros módulos e os avisos que a cooperativa manda aos cooperados.','<button class="btn pri" onclick="ST.av=null;ST.ntab=2;ST.avOk=null;render()">Novo aviso</button>')
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Alertas abertos</span><span class="v">${A.length}</span><span class="d">${A.filter(a=>a.sev==='p-bad').length} urgentes</span></div>
   <div class="panel kpi"><span class="l">Avisos em novembro</span><span class="v">${AVISOS.length}</span><span class="d">${env} mensagens entregues</span></div>
   <div class="panel kpi"><span class="l">Leitura</span><span class="v">${env?pct(lidos/env):'–'}</span><span class="d">abriram o aviso no app</span></div>
   <div class="panel kpi"><span class="l">Só por WhatsApp</span><span class="v">${COOP.filter(c=>!c.app).length}</span><span class="d">cooperados sem o app</span></div></div>
  <div class="tabs">${tabs.map((t,i)=>`<button class="tab ${i===ST.ntab?'on':''}" onclick="ST.ntab=${i};render()">${t}${i===0&&A.length?` · ${A.length}`:''}</button>`).join('')}</div>`;
  if(ST.ntab===1) return head+`<section class="panel"><h2>Avisos enviados</h2><p class="sub">Do mais recente para o mais antigo</p><div class="list">
   ${AVISOS.map(a=>{const n=destList(a.dest).length,l=Math.round(a.lidos*n);return `<div class="li"><div style="flex:1;min-width:0"><div class="row"><span class="t">${esc(a.titulo)}</span><span class="small muted">${dataBR(a.data)}</span></div><div class="s" style="margin:4px 0 8px">${esc(a.texto)}</div>
    <div class="row small"><span>${esc(destLabel(a.dest))} · ${n} ${n===1?'cooperado':'cooperados'} · ${[a.app?'app':'',a.wa?'WhatsApp':''].filter(Boolean).join(' e ')}</span><span class="num">${a.lidos?`${l} de ${n} leram`:'acabou de ser enviado'}</span></div>${a.lidos?`<div class="bar" style="margin-top:5px"><i style="width:${a.lidos*100}%"></i></div>`:''}</div></div>`}).join('')}</div>${src('registro de avisos da cooperativa · '+EX)}</section>`;
  if(ST.ntab===2) return head+avisoForm();
  return head+`<section class="panel"><h2>Alertas</h2><p class="sub">Calculados agora a partir de documentos, cooperados, vendas, compras e radar</p><div class="list">
   ${A.map(a=>`<div class="li" style="align-items:center"><div style="flex:none">${pill([a.s,a.sev])}</div><div style="flex:1;min-width:0"><div class="t">${esc(a.t)}</div><div class="s">${esc(a.d)}</div></div><div class="r"><button class="btn sm ${a.sev==='p-bad'?'pri':''}" onclick="${a.fn}">${a.btn}</button></div></div>`).join('')||'<p class="muted">Nenhum alerta agora.</p>'}</div></section>`;
};
function avisoForm(){
  const a=ST.av||(ST.av={titulo:'',texto:'',dest:{tipo:'todos'},app:true,wa:true});
  const L=destList(a.dest), napp=L.filter(c=>c.app).length;
  const valSel=()=>{const t=a.dest.tipo,o=(arr,on)=>`<select class="inp" id="avV" onchange="ST.av.dest.val=this.value;render()">${arr.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(a.dest.val)?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
    const pick=(arr)=>{if(a.dest.val===undefined||!arr.some(x=>String(x[0])===String(a.dest.val)))a.dest.val=arr.length?arr[0][0]:'';return o(arr)};
    if(t==='comunidade') return pick(COMUNIDADES.map(c=>[c,c]));
    if(t==='produto') return pick(PRODUTOS.map(p=>[p.n,p.n]));
    if(t==='venda') return pick(VENDAS.filter(v=>Object.keys(v.aloc).length).map(v=>[v.id,v.ref+' · '+v.cli]));
    if(t==='compra') return pick(COMPRAS.map(c=>[c.id,c.item]));
    if(t==='um') return pick(COOP.map(c=>[c.mat,c.mat+' · '+c.n]));
    return '';};
  const vs=valSel();
  return `<form class="panel" onsubmit="return enviarAviso(event)" novalidate><h2>Novo aviso</h2><p class="sub">Escreva como a cooperativa fala com os cooperados: claro, próximo e em frases curtas.</p>
   ${ST.avOk?`<div class="note" style="margin-bottom:14px"><b>Aviso registrado para ${ST.avOk} ${ST.avOk===1?'cooperado':'cooperados'}.</b> No protótipo o envio é simulado; ele aparece em Avisos enviados.</div>`:''}
   <div class="form">
    <div class="field"><label for="avT">Título</label><input class="inp" id="avT" value="${esc(a.titulo)}" oninput="ST.av.titulo=this.value"></div>
    <div class="field"><label for="avD">Para quem</label><select class="inp" id="avD" onchange="ST.av.dest={tipo:this.value};render()">${DTIPOS.map(([k,t])=>`<option value="${k}" ${k===a.dest.tipo?'selected':''}>${t}</option>`).join('')}</select></div>
    ${vs?`<div class="field"><label for="avV">Qual</label>${vs}</div>`:''}
    <div class="field"><label>Canais</label><div class="filters" style="margin:0"><label class="chip"><input type="checkbox" ${a.app?'checked':''} onchange="ST.av.app=this.checked;render()"> App do cooperado</label><label class="chip"><input type="checkbox" ${a.wa?'checked':''} onchange="ST.av.wa=this.checked;render()"> WhatsApp</label></div></div></div>
   <div class="field" style="margin-top:14px"><label for="avX">Mensagem</label><textarea class="inp" id="avX" rows="5" maxlength="700" oninput="ST.av.texto=this.value">${esc(a.texto)}</textarea></div>
   <p class="small" style="margin:10px 0 0">Chega para <b>${L.length} ${L.length===1?'cooperado':'cooperados'}</b>${a.app?`: ${napp} pelo app`:''}${a.wa?`${a.app?' e':':'} ${a.app?L.length-napp+' só':L.length} por WhatsApp`:''}.${!a.app&&!a.wa?' Escolha ao menos um canal.':''}</p>
   ${ST.avErr?`<p style="margin:10px 0 0">${pill([ST.avErr,'p-bad'])}</p>`:''}
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit" ${ST.avBusy?'disabled':''}>Enviar aviso</button>${SAMPLE?`<button class="btn" type="button" onclick="revisarAviso()" ${ST.avBusy?'disabled':''}>${ST.avBusy?'Revisando…':'Revisar texto com IA'}</button>`:''}<button class="btn" type="button" onclick="ST.av=null;ST.avOk=null;ST.ntab=0;render()">Cancelar</button></div></form>`;
}
function enviarAviso(e){e.preventDefault();const a=ST.av,L=destList(a.dest);ST.avErr='';
  if(a.titulo.trim().length<3) ST.avErr='Informe um título';else if(a.texto.trim().length<10) ST.avErr='Escreva a mensagem';else if(!a.app&&!a.wa) ST.avErr='Escolha ao menos um canal';else if(!L.length) ST.avErr='Nenhum cooperado neste grupo';
  if(ST.avErr){render();return false}
  AVISOS.unshift({id:'A'+pad3(AVISOS.length+1),titulo:a.titulo.trim(),texto:a.texto.trim(),dest:{...a.dest},app:a.app,wa:a.wa,data:'2026-11-25',lidos:0});
  ST.avOk=L.length;ST.av={titulo:'',texto:'',dest:{tipo:'todos'},app:true,wa:true};render();scrollTo(0,0);return false}
async function revisarAviso(){
  if(!SAMPLE||ST.avBusy) return; const a=ST.av; if(a.texto.trim().length<10){ST.avErr='Escreva a mensagem antes de revisar';render();return}
  ST.avBusy=true;ST.avErr='';render();
  const prompt=`Revise este aviso de uma cooperativa da agricultura familiar para os seus cooperados, que vai pelo app e pelo WhatsApp.
Tom: claro, próximo e respeitoso; primeira pessoa do plural ("nós"); frases curtas; sem gírias; sem jargão técnico.
Regras: mantenha todas as informações, datas, horários e números exatamente como estão; não acrescente fatos; até 500 caracteres. Responda só com o texto revisado.
Título: ${a.titulo}
Aviso:
${a.texto}`;
  try{const r=await SAMPLE(prompt,{modelTier:'quick',cache:false,onText:({text})=>{const el=document.getElementById('avX');if(el)el.value=text}});a.texto=r.text.trim()}
  catch(e){ST.avErr=aiErro(e&&e.code);if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e&&e.code))SAMPLE=null}
  finally{ST.avBusy=false;if(route()==='notificacoes')render()}
}

/* ---------- Gerencial: configurações que valem para o sistema todo (exemplo, só na memória) ---------- */
const CONF={razao:'Cooperativa Agrofamiliar Vale Verde (exemplo)',cnpj:'00.000.000/0001-00',endereco:'Estrada do Córrego Fundo, km 4',mun:'Sede',presid:'Presidência eleita em 2025',
  taxa:0.08,limite:40000,fitMin:0.7,
  alertas:{docs:true,caf:true,vendas:true,entregas:true,compras:true,radar:true,producao:true},
  app:{colheita:true,previsao:true,entregas:true,carteirinha:true,extrato:true,compras:true,avisos:true,cadastro:false},
  auto:{prev:true,vespera:true,radar:true,docs:true,caf:true,compra:true,resumo:true}};
/* limite anual: valor alocado ao cooperado em vendas do PNAE de 2026, sobre o limite configurado */
function limUso(c){let v=0;VENDAS.forEach(x=>{if(x.tipo!=='PNAE'||x.ano!==2026)return;x.itens.forEach(it=>{const a=x.aloc[it.p]&&x.aloc[it.p][c.mat];if(a)v+=sum(a)*it.pr})});return CONF.limite?v/CONF.limite:0}
const MODS=MODULES.map(m=>m.g);
const NIVEIS=[['editar','Ver e editar'],['ver','Só ver'],['nada','Sem acesso']];
const PERFIS={
 'Administrador':{Produtores:'editar',Vendas:'editar',Compras:'editar','Inteligência de mercado':'editar',Cooperativa:'editar',Gerencial:'editar'},
 'Gestão comercial':{Produtores:'ver',Vendas:'editar',Compras:'ver','Inteligência de mercado':'editar',Cooperativa:'ver',Gerencial:'nada'},
 'Técnico de campo':{Produtores:'editar',Vendas:'ver',Compras:'editar','Inteligência de mercado':'ver',Cooperativa:'ver',Gerencial:'nada'},
 'Financeiro':{Produtores:'ver',Vendas:'editar',Compras:'editar','Inteligência de mercado':'nada',Cooperativa:'editar',Gerencial:'nada'},
 'Logística':{Produtores:'ver',Vendas:'editar',Compras:'ver','Inteligência de mercado':'nada',Cooperativa:'ver',Gerencial:'nada'},
 'Consulta':{Produtores:'ver',Vendas:'ver',Compras:'ver','Inteligência de mercado':'ver',Cooperativa:'ver',Gerencial:'nada'},
};
const USERS=[
 {id:'U1',n:'Gestora da cooperativa',email:'gestao@valeverde.exemplo',perfil:'Administrador',ult:'hoje, 08:12',ativo:true},
 {id:'U2',n:'Técnico de campo',email:'tecnico@valeverde.exemplo',perfil:'Técnico de campo',ult:'ontem, 16:30',ativo:true},
 {id:'U3',n:'Tesouraria',email:'financeiro@valeverde.exemplo',perfil:'Financeiro',ult:'hoje, 09:40',ativo:true},
 {id:'U4',n:'Logística',email:'logistica@valeverde.exemplo',perfil:'Logística',ult:'22/11, 07:05',ativo:true},
 {id:'U5',n:'Conselho fiscal',email:'conselho@valeverde.exemplo',perfil:'Consulta',ult:'15/11, 19:20',ativo:true},
];
Object.assign(ST,{gtab:0,novoU:false,uOk:'',appCoop:'001',autoPrev:null,autoOk:''});
const nivelPill=n=>pill([{editar:'Ver e editar',ver:'Só ver',nada:'Sem acesso'}[n],{editar:'p-ok',ver:'p-brand',nada:''}[n]]);

V.gerencial = () => {
  const tabs=['Usuários','Perfis e permissões','Dados da cooperativa','Alertas','Integrações'];
  const head=ph('Gerencial','Configurações e usuários','Quem acessa o quê, os dados da cooperativa e as regras que o sistema usa nos cálculos e nos alertas.',ST.gtab===0?'<button class="btn pri" onclick="ST.novoU=true;ST.uOk=\'\';render()">Convidar usuário</button>':'')
   +`<div class="tabs">${tabs.map((t,i)=>`<button class="tab ${i===ST.gtab?'on':''}" onclick="ST.gtab=${i};render()">${t}</button>`).join('')}</div>`;
  if(ST.gtab===1) return head+`<section class="panel"><h2>Perfis e permissões</h2><p class="sub">O que cada perfil pode fazer em cada módulo. O perfil Administrador tem acesso a tudo e não pode ser alterado.</p>
   <div class="tbl-wrap"><table><thead><tr><th>Perfil</th>${MODS.map(m=>`<th>${m}</th>`).join('')}<th class="r">Usuários</th></tr></thead><tbody>
   ${Object.entries(PERFIS).map(([p,acc])=>`<tr><td><b>${p}</b></td>${MODS.map(m=>`<td>${p==='Administrador'?nivelPill(acc[m]):`<select class="inp" style="min-width:120px" aria-label="${p}, ${m}" onchange="PERFIS['${p}']['${m}']=this.value">${NIVEIS.map(([k,t])=>`<option value="${k}" ${acc[m]===k?'selected':''}>${t}</option>`).join('')}</select>`}</td>`).join('')}<td class="r num">${USERS.filter(u=>u.perfil===p&&u.ativo).length}</td></tr>`).join('')}
   </tbody></table></div><p class="src">As mudanças valem no próximo acesso de cada usuário.</p></section>`;
  if(ST.gtab===2){const inp=(id,lab,key,extra='')=>`<div class="field"><label for="${id}">${lab}</label><input class="inp" id="${id}" value="${esc(CONF[key])}" oninput="CONF.${key}=this.value" ${extra}></div>`;
   return head+`<section class="panel"><h2>Dados da cooperativa</h2><p class="sub">Aparecem nos documentos, nos avisos e nas propostas</p><div class="form">
    ${inp('cfR','Razão social','razao')}${inp('cfC','CNPJ','cnpj')}${inp('cfE','Endereço da sede','endereco')}${inp('cfM','Município','mun')}</div></section>
   <section class="panel"><h2>Regras de cálculo</h2><p class="sub">Usadas em outros módulos. Mudou aqui, muda lá.</p><div class="form">
    <div class="field"><label for="cfT">Taxa administrativa da cooperativa (%)</label><input class="inp" id="cfT" type="number" min="0" max="50" step="0.5" value="${+(CONF.taxa*100).toFixed(2)}" oninput="CONF.taxa=Math.max(0,Math.min(50,+this.value||0))/100;cfNote()"><span class="small muted">Descontada dos repasses aos cooperados em Financeiro</span></div>
    <div class="field"><label for="cfL">Limite anual de venda ao PNAE por CAF (R$)</label><input class="inp" id="cfL" type="number" min="0" step="1000" value="${CONF.limite}" oninput="CONF.limite=Math.max(0,+this.value||0);cfNote()"><span class="small muted">Confirme o valor na resolução do FNDE em vigor</span></div></div>
    <p class="small" id="cfNote" style="margin:14px 0 0">${cfTexto()}</p></section>`;}
  if(ST.gtab===3){const AL=[['docs','Documentos vencidos ou perto de vencer'],['caf','Cooperados com CAF a renovar ou pendente'],['vendas','Vendas com contrato sem produtores alocados'],['entregas','Cooperados que entregam no mês'],['compras','Compras coletivas encerrando e lotes sem fornecedor'],['radar','Chamadas do radar encerrando em até 7 dias'],['producao','Cooperados sem produção cadastrada']];
   return head+`<section class="panel"><h2>Alertas</h2><p class="sub">Escolha o que aparece em Notificações e avisos</p><div class="list">
    ${AL.map(([k,t])=>`<div class="li" style="align-items:center"><div class="t" style="flex:1">${t}</div><div class="r"><button class="toggle ${CONF.alertas[k]?'on':''}" role="switch" aria-checked="${CONF.alertas[k]}" aria-label="${t}" onclick="CONF.alertas['${k}']=!CONF.alertas['${k}'];render()"></button></div></div>`).join('')}</div>
    <p class="src">${alertas().length} alertas abertos com esta configuração. <a href="#notificacoes">Ver alertas</a></p></section>`;}
  if(ST.gtab===4) return head+`<section class="panel"><h2>Integrações</h2><p class="sub">Serviços ligados ao sistema</p><div class="list">${[['Emissor de NF-e','Emissão das notas a partir das entregas','Conectado'],['WhatsApp Business','Avisos e automações para os cooperados','Conectado'],['Banco (extrato OFX)','Conciliação em Financeiro','Manual'],['Portal de compras públicas','Busca de chamadas para o Radar PNAE','Não conectado']].map(r=>`<div class="li" style="align-items:center"><div style="flex:1"><div class="t">${r[0]}</div><div class="s">${r[1]}</div></div><div class="r">${pill([r[2],r[2]==='Conectado'?'p-ok':r[2]==='Manual'?'':'p-warn'])}</div></div>`).join('')}</div>${src(EX)}</section>`;
  return head+(ST.uOk?`<div class="note">${ST.uOk}</div>`:'')+(ST.novoU?userForm():'')
  +`<section class="panel"><h2>Usuários</h2><p class="sub">Equipe que acessa o painel. Os cooperados usam o app, que tem acesso próprio.</p><div class="tbl-wrap"><table><thead><tr><th>Usuário</th><th>Perfil</th><th>Último acesso</th><th>Situação</th><th></th></tr></thead><tbody>
  ${USERS.map(u=>`<tr><td><b>${esc(u.n)}</b><div class="small muted">${esc(u.email)}</div></td><td>${u.id==='U1'?pill([u.perfil,'p-brand']):`<select class="inp" style="min-width:160px" aria-label="Perfil de ${esc(u.n)}" onchange="USERS.find(x=>x.id==='${u.id}').perfil=this.value">${Object.keys(PERFIS).map(p=>`<option ${p===u.perfil?'selected':''}>${p}</option>`).join('')}</select>`}</td><td>${esc(u.ult)}</td><td>${u.ativo?pill(['Ativo','p-ok']):pill(['Desativado',''])}</td>
   <td>${u.id==='U1'?'':`<button class="btn sm" onclick="const u=USERS.find(x=>x.id==='${u.id}');u.ativo=!u.ativo;render()">${u.ativo?'Desativar':'Reativar'}</button>`}</td></tr>`).join('')}
  </tbody></table></div>${src(EX)}</section>`;
};
function cfTexto(){const r=repasses(NOW-1),c=COOP.map(limUso),mx=Math.max(...c);
  return `Com estes valores: repasses de outubro somam <b>${brl(sum(r.map(x=>x.liq)))}</b> líquidos para ${r.length} cooperados; o cooperado que mais vendeu ao PNAE usou <b>${pct(mx)}</b> do limite anual.`}
function cfNote(){const e=document.getElementById('cfNote');if(e)e.innerHTML=cfTexto()}
function userForm(){
  return `<form class="panel" onsubmit="return saveUser(event)" novalidate><h2>Convidar usuário</h2><p class="sub">A pessoa recebe um convite por e-mail para criar a senha</p><div class="form">
   <div class="field"><label for="uN">Nome ou função</label><input class="inp" id="uN" placeholder="Ex.: Secretaria"></div>
   <div class="field"><label for="uE">E-mail</label><input class="inp" id="uE" type="email"></div>
   <div class="field"><label for="uP">Perfil</label><select class="inp" id="uP">${Object.keys(PERFIS).filter(p=>p!=='Administrador').map(p=>`<option>${p}</option>`).join('')}</select></div></div>
   <p class="small" id="uErr" role="alert" style="margin:12px 0 0"></p>
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Enviar convite</button><button class="btn" type="button" onclick="ST.novoU=false;render()">Cancelar</button></div></form>`;
}
function saveUser(e){e.preventDefault();const g=id=>document.getElementById(id).value.trim(),err=t=>{document.getElementById('uErr').innerHTML=pill([t,'p-bad']);return false};
  if(g('uN').length<2) return err('Informe o nome ou a função');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g('uE'))) return err('Informe um e-mail válido');
  if(USERS.some(u=>u.email.toLowerCase()===g('uE').toLowerCase())) return err('Esse e-mail já tem acesso');
  USERS.push({id:'U'+(USERS.length+1),n:g('uN'),email:g('uE'),perfil:g('uP'),ult:'convite enviado',ativo:true});
  ST.novoU=false;ST.uOk=`<b>Convite registrado para ${esc(g('uE'))}.</b> No protótipo o e-mail não é enviado.`;render();return false}

/* ---------- App do cooperado ---------- */
const APPF=[['entregas','Ver entregas e contratos'],['colheita','Registrar colheita com foto'],['previsao','Enviar previsão de produção'],['extrato','Extrato de repasses e cota-parte'],['compras','Aderir a compras coletivas'],['avisos','Receber avisos da cooperativa'],['carteirinha','Carteirinha digital'],['cadastro','Atualizar cadastro e documentos']];
V['app-cooperado'] = () => {
  const c=COOP.find(x=>x.mat===ST.appCoop)||COOP[0], semApp=COOP.filter(x=>!x.app), comApp=COOP.length-semApp.length;
  const prevApp=COOP.filter(x=>x.app&&x.prod.length).length;
  return ph('Gerencial','App do cooperado','O que cada cooperado vê no celular, quem já usa e quem falta convidar.',`<button class="btn pri" onclick="novoAviso('Convite para o app do cooperado','Agora você pode acompanhar suas entregas, repasses e avisos pelo celular. Peça o seu acesso à equipe ou responda esta mensagem.',{tipo:'semapp'})" ${semApp.length?'':'disabled'}>Convidar quem não usa</button>`)
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Usam o app</span><span class="v">${comApp} de ${COOP.length}</span><span class="d">${pct(comApp/COOP.length)} dos cooperados</span></div>
   <div class="panel kpi"><span class="l">Sem o app</span><span class="v">${semApp.length}</span><span class="d">recebem avisos só por WhatsApp</span></div>
   <div class="panel kpi"><span class="l">Previsão enviada pelo app</span><span class="v">${prevApp}</span><span class="d">cooperados com produção cadastrada</span></div>
   <div class="panel kpi"><span class="l">Funções ativas</span><span class="v">${APPF.filter(([k])=>CONF.app[k]).length} de ${APPF.length}</span><span class="d">aparecem para todos</span></div></div>
  <div class="grid g21"><div class="grid" style="align-content:start">
   <section class="panel"><h2>Funções do app</h2><p class="sub">Ligue ou desligue para todos os cooperados. A pré-visualização ao lado acompanha.</p><div class="list">
    ${APPF.map(([k,t])=>`<div class="li" style="align-items:center"><div style="flex:1">${t}</div><div class="r"><button class="toggle ${CONF.app[k]?'on':''}" role="switch" aria-checked="${CONF.app[k]}" aria-label="${t}" onclick="CONF.app['${k}']=!CONF.app['${k}'];render()"></button></div></div>`).join('')}</div></section>
   <section class="panel"><h2>Quem ainda não usa</h2><p class="sub">Convide um por um ou todos de uma vez pelo botão no topo</p><div class="list">
    ${semApp.map(x=>`<div class="li" style="align-items:center"><div style="flex:1"><div class="t">${x.mat} · ${esc(x.n)}</div><div class="s">${esc(x.com)}</div></div><div class="r btns" style="flex-wrap:nowrap"><button class="btn sm" onclick="ST.appCoop='${x.mat}';render()">Ver tela</button><button class="btn sm pri" onclick="novoAviso('Convite para o app do cooperado','Agora você pode acompanhar suas entregas, repasses e avisos pelo celular. Peça o seu acesso à equipe ou responda esta mensagem.',{tipo:'um',val:'${x.mat}'})">Convidar</button></div></div>`).join('')||'<p class="muted">Todos os cooperados já usam o app.</p>'}</div></section></div>
   <section class="panel"><h2>Pré-visualização</h2><p class="sub">Tela inicial com os dados reais do cooperado</p>
    <div class="field" style="margin-bottom:14px"><label for="appC">Cooperado</label><select class="inp" id="appC" onchange="ST.appCoop=this.value;render()">${COOP.map(x=>`<option value="${x.mat}" ${x.mat===c.mat?'selected':''}>${x.mat} · ${esc(x.n)}</option>`).join('')}</select></div>
    ${phonePreview(c)}</section></div>`;
};
function phonePreview(c){
  const ent=[];VENDAS.filter(v=>v.ano===2026&&etapaIdx(v.etapa)>=2).forEach(v=>v.itens.forEach(it=>{const a=v.aloc[it.p]&&v.aloc[it.p][c.mat];if(a&&a[NOW]>0)ent.push(`${fq(a[NOW],pByN(it.p).u)} de ${it.p.toLowerCase()}`)}));
  const rep=repasses(NOW-1).find(r=>r.mat===c.mat), av=AVISOS.find(a=>destList(a.dest).some(x=>x.mat===c.mat)), cp=COMPRAS.find(x=>x.status==='aberta');
  const t=[];
  if(CONF.app.entregas) t.push(`<div class="ptile hi">${ent.length?'Entregas em novembro: '+esc(ent.join(', ')):'Nenhuma entrega em novembro'}</div>`);
  if(CONF.app.extrato) t.push(`<div class="ptile">Repasse de outubro: ${rep?brl(rep.liq):'nenhum'}</div>`);
  if(CONF.app.colheita) t.push(`<div class="ptile">Registrar colheita</div>`);
  if(CONF.app.previsao) t.push(`<div class="ptile">${c.prod.length?'Atualizar minha previsão':'Enviar minha previsão de produção'}</div>`);
  if(CONF.app.compras&&cp) t.push(`<div class="ptile">Compra coletiva: ${esc(cp.item.toLowerCase())}</div>`);
  if(CONF.app.avisos&&av) t.push(`<div class="ptile">Aviso: ${esc(av.titulo)}</div>`);
  if(CONF.app.carteirinha) t.push(`<div class="ptile">Carteirinha · matrícula ${c.mat}</div>`);
  if(CONF.app.cadastro) t.push(`<div class="ptile">Meu cadastro e documentos</div>`);
  return `<div class="phone"><div style="display:flex;align-items:center;gap:8px">${SYMBOL}<span class="small">Olá, ${esc(c.n.split(' ')[0])}</span></div>${t.join('')||'<div class="ptile">Nenhuma função ligada</div>'}</div>
  ${c.app?'':`<p class="small muted" style="text-align:center;margin-top:10px">${esc(c.n.split(' ')[0])} ainda não usa o app. É isso que vai ver depois do convite.</p>`}`;
}

/* ---------- Automações ---------- */
const AUTOS=[
 {id:'prev',n:'Lembrete de previsão de produção',quando:'Todo dia 28, às 8h',canal:'WhatsApp e app',prox:'28/11/2026, 8h',dest:()=>({tipo:'semprod'}),
  msg:()=>'Olá! Ainda não recebemos sua previsão de produção para os próximos meses. Informe pelo app ou com a equipe técnica até o fim do mês.'},
 {id:'vespera',n:'Aviso de véspera de entrega',quando:'Um dia antes de cada coleta, às 17h',canal:'WhatsApp e app',prox:'hoje, 17h',dest:()=>({tipo:'mes'}),
  msg:()=>'Amanhã tem coleta. Confira no app o que você vai entregar e deixe o produto separado e pesado. Qualquer dúvida, fale com a equipe.'},
 {id:'caf',n:'Lembrete de CAF a renovar',quando:'Dia 1 de cada mês, às 9h',canal:'WhatsApp e app',prox:'01/12/2026, 9h',dest:()=>({tipo:'caf'}),
  msg:()=>'Sua CAF vence em breve ou está pendente. Sem ela, não conseguimos incluir sua produção nas vendas ao PNAE e ao PAA. Procure a equipe para agendar.'},
 {id:'compra',n:'Últimos dias de compra coletiva',quando:'3 dias antes do encerramento',canal:'WhatsApp e app',prox:()=>{const c=COMPRAS.filter(x=>x.status==='aberta').sort((a,b)=>a.fim<b.fim?-1:1)[0];if(!c)return 'sem compra aberta';const d=new Date(c.fim+'T00:00:00');d.setDate(d.getDate()-3);return d.toLocaleDateString('pt-BR')},dest:()=>({tipo:'todos'}),
  msg:()=>{const c=COMPRAS.filter(x=>x.status==='aberta').sort((a,b)=>a.fim<b.fim?-1:1)[0];return c?`A compra coletiva de ${c.item.toLowerCase()} encerra em ${dataBR(c.fim)}. Quem ainda quiser participar, informe a quantidade pelo app ou com a equipe.`:'Nenhuma compra coletiva aberta agora.'}},
 {id:'radar',n:'Alerta de chamada PNAE',quando:'Quando o radar encontra chamada nova com encaixe acima do mínimo',canal:'E-mail para a equipe',prox:'contínuo, a cada verificação',equipe:'Gestão comercial e diretoria',param:true,
  count:()=>RADAR.filter(r=>dias(r.prazo)>=0&&encaixe(r).fit>=CONF.fitMin).length,
  msg:()=>{const L=RADAR.filter(r=>dias(r.prazo)>=0&&encaixe(r).fit>=CONF.fitMin);return L.length?`${L.length} chamadas abertas com encaixe de ${pct(CONF.fitMin)} ou mais: `+L.map(r=>`${r.mun}, ${r.ref} (${pct(encaixe(r).fit)}, até ${dataBR(r.prazo)})`).join('; ')+'.':'Nenhuma chamada aberta acima do encaixe mínimo.'}},
 {id:'docs',n:'Documento perto de vencer',quando:'Todo dia, 30 dias antes do vencimento',canal:'E-mail para a equipe',prox:'amanhã, 7h',equipe:'Diretoria e tesouraria',
  count:()=>DOCS.filter(d=>d.v&&dias(d.v)<=30).length,
  msg:()=>{const L=DOCS.filter(d=>d.v&&dias(d.v)<=30);return L.length?L.map(d=>`${d.n}: ${docSt(d)[0].toLowerCase()}`).join('; ')+'.':'Nenhum documento vence nos próximos 30 dias.'}},
 {id:'resumo',n:'Resumo semanal para a diretoria',quando:'Segunda-feira, às 7h',canal:'E-mail',prox:'30/11/2026, 7h',equipe:'Diretoria e conselho fiscal',count:()=>USERS.filter(u=>u.ativo&&['Administrador','Consulta'].includes(u.perfil)).length,
  msg:()=>`Semana de 24/11: ${VENDAS.filter(v=>v.etapa==='alocado').length} vendas em execução e ${VENDAS.filter(v=>etapaIdx(v.etapa)<2).length} em negociação; faturado no ano ${brl(sum(entregues().map(x=>x.val)))}; ${destList({tipo:'mes'}).length} cooperados entregam em novembro; ${alertas().length} alertas abertos; ${RADAR.filter(r=>dias(r.prazo)>=0).length} chamadas abertas no radar.`},
];
const RUNS=[
 {data:'24/11, 17h',n:'Aviso de véspera de entrega',para:'12 cooperados',ok:true},
 {data:'24/11, 7h',n:'Resumo semanal para a diretoria',para:'2 pessoas da equipe',ok:true},
 {data:'22/11, 6h',n:'Alerta de chamada PNAE',para:'Gestão comercial e diretoria',ok:true},
 {data:'01/11, 9h',n:'Lembrete de CAF a renovar',para:'5 cooperados',ok:true},
 {data:'28/10, 8h',n:'Lembrete de previsão de produção',para:'1 cooperado',ok:false,obs:'2 números de WhatsApp inválidos'},
];
const autoN=a=>a.dest?destList(a.dest()).length:a.count();
const autoPara=a=>a.dest?`${autoN(a)} ${autoN(a)===1?'cooperado':'cooperados'} · ${(l=>l[0].toLowerCase()+l.slice(1))(destLabel(a.dest()))}`:`${a.equipe}`;
V.automacoes = () => {
  const on=AUTOS.filter(a=>CONF.auto[a.id]).length;
  return ph('Gerencial','Automações','Mensagens e tarefas que rodam sozinhas, pelo WhatsApp, pelo app ou por e-mail, com base nos dados do sistema.')
  +(ST.autoOk?`<div class="note">${ST.autoOk}</div>`:'')
  +`<div class="grid g4">
   <div class="panel kpi"><span class="l">Automações ligadas</span><span class="v">${on} de ${AUTOS.length}</span></div>
   <div class="panel kpi"><span class="l">Próxima execução</span><span class="v" style="font-size:22px">hoje, 17h</span><span class="d">aviso de véspera de entrega</span></div>
   <div class="panel kpi"><span class="l">Execuções em novembro</span><span class="v">${RUNS.filter(r=>/\/11/.test(r.data)).length}</span></div>
   <div class="panel kpi"><span class="l">Com falha</span><span class="v">${RUNS.filter(r=>!r.ok).length}</span><span class="d">veja o histórico</span></div></div>
  <div class="cards">${AUTOS.map(a=>{const ligado=CONF.auto[a.id],prox=typeof a.prox==='function'?a.prox():a.prox;return `<div class="card"><div class="row"><h3>${a.n}</h3><button class="toggle ${ligado?'on':''}" role="switch" aria-checked="${ligado}" aria-label="${a.n}" onclick="CONF.auto['${a.id}']=!CONF.auto['${a.id}'];render()"></button></div>
   <dl class="kv" style="grid-template-columns:auto minmax(0,1fr)"><dt>Quando</dt><dd>${a.quando}</dd><dt>Para quem</dt><dd>${esc(autoPara(a))}</dd><dt>Canal</dt><dd>${a.canal}</dd><dt>Próxima</dt><dd>${ligado?esc(prox):'desligada'}</dd></dl>
   ${a.param?`<div class="field"><label for="fit-${a.id}">Encaixe mínimo</label><select class="inp" id="fit-${a.id}" onchange="CONF.fitMin=+this.value;render()">${[[.5,'50%'],[.7,'70%'],[.9,'90%']].map(([v,t])=>`<option value="${v}" ${v===CONF.fitMin?'selected':''}>${t}</option>`).join('')}</select></div>`:''}
   ${ST.autoPrev===a.id?`<div class="msgtxt small">${esc(a.msg())}</div>`:''}
   <div class="btns"><button class="btn sm" onclick="ST.autoPrev=ST.autoPrev==='${a.id}'?null:'${a.id}';render()">${ST.autoPrev===a.id?'Esconder mensagem':'Ver mensagem'}</button><button class="btn sm pri" onclick="rodarAuto('${a.id}')" ${ligado&&autoN(a)?'':'disabled'}>Executar agora</button></div></div>`}).join('')}</div>
  <section class="panel"><h2>Histórico</h2><p class="sub">Últimas execuções</p><div class="tbl-wrap"><table><thead><tr><th>Quando</th><th>Automação</th><th>Para</th><th>Resultado</th></tr></thead><tbody>
   ${RUNS.map(r=>`<tr><td class="num">${esc(r.data)}</td><td><b>${esc(r.n)}</b></td><td>${esc(r.para)}</td><td>${r.ok?pill(['Enviado','p-ok']):pill(['Falhou: '+r.obs,'p-bad'])}</td></tr>`).join('')}
  </tbody></table></div>${src('registro de execuções · '+EX)}</section>`;
};
function rodarAuto(id){const a=AUTOS.find(x=>x.id===id),n=autoN(a);if(!n)return;
  if(a.dest) AVISOS.unshift({id:'A'+pad3(AVISOS.length+1),titulo:a.n,texto:a.msg(),dest:a.dest(),app:true,wa:true,data:'2026-11-25',lidos:0});
  RUNS.unshift({data:'25/11, agora',n:a.n,para:a.dest?`${n} ${n===1?'cooperado':'cooperados'}`:a.equipe,ok:true});
  ST.autoOk=`<b>${esc(a.n)} executada.</b> ${a.dest?'O aviso aparece em Notificações e avisos.':'O e-mail foi registrado para a equipe.'} No protótipo o envio é simulado.`;render();scrollTo(0,0)}

/* ---------- Vendas: carregar contrato em PDF ---------- */
/* fluxo: enviar PDF -> ler texto (ou imagens, se escaneado) -> IA extrai dados e itens -> revisão com conferências -> cronograma -> salva na etapa "Contrato anexado" */
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let ASSETS=null, ctCtl=null;
(async()=>{await 0;try{ASSETS=window.claude&&window.claude.use?await window.claude.use('assets'):null}catch(e){ASSETS=null}})();
function loadScript(src,msg){return new Promise((ok,no)=>{if([...document.scripts].some(s=>s.src===src))return ok();const s=document.createElement('script');s.src=src;s.onload=()=>ok();s.onerror=()=>no(new Error(msg||'Não foi possível carregar o leitor de PDF'));document.head.appendChild(s)})}
async function pdfLib(){
  if(!window.pdfjsLib){await loadScript(PDFJS+'pdf.worker.min.js');await loadScript(PDFJS+'pdf.min.js')}
  const L=window.pdfjsLib||window['pdfjs-dist/build/pdf'];L.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';return L;
}
async function lerPdf(file,prog){
  const L=await pdfLib(), doc=await L.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;let txt='';
  for(let i=1;i<=doc.numPages;i++){prog(`Lendo a página ${i} de ${doc.numPages}…`);const tc=await (await doc.getPage(i)).getTextContent();tc.items.forEach(it=>{txt+=it.str+(it.hasEOL?'\n':' ')});txt+='\n\n'}
  return {doc,txt,n:doc.numPages};
}
async function paginasImg(doc,max,prog){
  const out=[];for(let i=1;i<=Math.min(doc.numPages,max);i++){prog(`Preparando a imagem da página ${i}…`);const p=await doc.getPage(i),vp=p.getViewport({scale:1.6}),c=document.createElement('canvas');
    c.width=vp.width;c.height=vp.height;await p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;out.push(await new Promise(r=>c.toBlob(r,'image/jpeg',.85)))}
  return out;
}
const ctPrompt=(texto,forma='Contrato')=>`Você recebe ${forma==='Cotação'?'um pedido de cotação (pedido de preço)':forma==='Ordem de serviço'?'uma ordem de serviço (pedido de compra)':'um contrato'} de alimentos da agricultura familiar (PNAE, PAA, comprador institucional ou privado), ${texto?'como texto extraído do PDF':'nas imagens das páginas'}.
Extraia os dados e responda só com um objeto JSON neste formato:
{"programa":"PNAE | PAA | Outro","contratante":"órgão comprador","municipio":"município e UF","numero_contrato":"número do documento (contrato, ordem de serviço ou cotação)","chamada_publica":"número da chamada pública ou edital, se houver","data_assinatura":"AAAA-MM-DD (assinatura, emissão ou data do pedido)","vigencia_fim":"AAAA-MM-DD ou vazio (fim da vigência, prazo de entrega ou de resposta)","contratada":"fornecedor contratado ou destinatário da cotação","valor_total":0,"itens":[{"produto":"","unidade":"kg, un, dz, L, maço...","quantidade":0,"preco_unitario":0,"valor_total":0}] (em cotação, preço e total podem vir vazios: use 0),"cronograma":"se o contrato traz cronograma de entrega por mês, resuma em uma frase; senão, vazio","observacoes":"divergências ou trechos ambíguos que você notou"}
Regras: copie os números exatamente como estão no documento, sem corrigir contas, mesmo que não batam. Nos números do JSON use ponto como separador decimal e nenhum separador de milhar. Se houver tabelas de mais de um fornecedor, extraia só a do fornecedor contratado e cite os outros em observações. Não invente nada: deixe vazio o que não estiver no documento.${texto?'\n\nTexto do documento:\n'+texto.slice(0,60000):''}`;

function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
/* produto do contrato -> produto do catálogo: igual, um começa com o outro, ou até 2 letras de diferença */
function matchProd(nome){const s=slug(nome);if(s.length<3)return null;let best=null,bs=0;
  PRODUTOS.forEach(p=>{const ps=slug(p.n);let sc=0;if(ps===s)sc=3;else if(Math.min(s.length,ps.length)>=4&&(ps.startsWith(s)||s.startsWith(ps)))sc=2;else if(lev(s,ps)<=2)sc=1;if(sc>bs){bs=sc;best=p}});return best}
function normUn(u){const s=norm(u||'');if(!s||/^(kg|quilo|kilo)/.test(s))return 'kg';if(/^(dz|duzia)/.test(s))return 'dz';if(/^(un|und|unid|maco|molho|pe|cabeca)/.test(s))return 'un';if(/^(l|lt|litro)$/.test(s))return 'L';return s.slice(0,6)}
const titulo=s=>{s=String(s||'').trim().toLowerCase();return s?s[0].toUpperCase()+s.slice(1):s};
const numBR=x=>typeof x==='number'?x:parseFloat(String(x||'').replace(/[^\d,.-]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'))||0;
function ctMesesPadrao(prog,data,fim){
  if(prog==='PNAE') return [1,2,3,4,5,7,8,9,10,11];
  const a=data?+data.slice(5,7)-1:0, b=fim&&fim.slice(0,4)===(data||'').slice(0,4)?+fim.slice(5,7)-1:11;
  return MESES.map((_,m)=>m).filter(m=>m>=Math.max(0,a)&&m<=b);
}
function ctNovoDraft(r,fileName,forma='Contrato'){
  r=r||{};const prog=/paa/i.test(r.programa||'')?'PAA':/pnae/i.test(r.programa||'')?'PNAE':(r.programa?'Institucional':'PNAE');
  const data=/^\d{4}-\d{2}-\d{2}$/.test(r.data_assinatura||'')?r.data_assinatura:'', fim=/^\d{4}-\d{2}-\d{2}$/.test(r.vigencia_fim||'')?r.vigencia_fim:'';
  return {forma,programa:prog,cli:r.contratante||'',mun:r.municipio||'',num:r.numero_contrato||'',chamada:r.chamada_publica||'',data,fim,contratada:r.contratada||'',
    valor:numBR(r.valor_total),obs:r.observacoes||'',crono:r.cronograma||'',ano:data?+data.slice(0,4):2026,meses:ctMesesPadrao(prog,data,fim),
    itens:(r.itens||[]).map(x=>{const nome=String(x.produto||'').trim(),m=matchProd(nome);return {nome,u:m?m.u:normUn(x.unidade),q:numBR(x.quantidade),pr:numBR(x.preco_unitario)||(forma==='Cotação'&&m?m.pr:0),tot:numBR(x.valor_total),map:m?m.n:'__novo',novo:titulo(nome),cat:'Outro'}})};
}
const ctLinhaOk=it=>!it.tot||Math.abs(it.q*it.pr-it.tot)<0.01;
const ctImplica=it=>it.pr?it.tot/it.pr:0;

async function ctLer(){
  const c=ST.ct; if(!c||!c.file) return;
  ctCtl=new AbortController(); c.fase='lendo'; c.err=''; c.prog='Abrindo o PDF…'; render();
  const prog=t=>{c.prog=t;const e=document.getElementById('ctProg');if(e)e.textContent=t};
  try{
    const {doc,txt,n}=await lerPdf(c.file,prog), escaneado=txt.replace(/\s/g,'').length<300*Math.min(n,2);
    let r;
    if(!escaneado){prog('A IA está lendo o documento. Isso pode levar até um minuto…');r=await SAMPLE.json(ctPrompt(txt,c.forma),{signal:ctCtl.signal})}
    else{const lim=await SAMPLE.limits().catch(()=>null);if(!lim||!lim.images)throw {code:'scan'};
      const imgs=await paginasImg(doc,Math.min(lim.images.maxCount||4,6),prog);prog('A IA está lendo as páginas escaneadas. Isso pode levar até dois minutos…');
      r=await SAMPLE.json(ctPrompt('',c.forma),{signal:ctCtl.signal,images:imgs})}
    if(!r||!Array.isArray(r.itens)||!r.itens.length) throw {code:'vazio'};
    c.d=ctNovoDraft(r,c.fileName,c.forma); c.fase='revisar'; c.lida=escaneado?'imagem':'texto';
  }catch(e){
    c.fase='upload';
    c.err=e&&e.code==='cancelled'?'':e&&e.code==='scan'?'O PDF parece escaneado e esta visualização não envia imagens para a IA. Preencha à mão.':e&&e.code==='vazio'?'Não encontramos a lista de produtos neste PDF. Confira o arquivo ou preencha à mão.':e&&e.code?aiErro(e.code):(e&&e.message)||'Não foi possível ler o PDF.';
    if(e&&['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e.code))SAMPLE=null;
  }
  if(route()==='vendas') render();
}

function ctView(){
  const c=ST.ct;
  if(c.fase==='lendo') return ph('Vendas · nova demanda','Lendo o documento',esc(c.fileName))+`<section class="panel"><p id="ctProg" role="status" style="margin:0 0 14px">${esc(c.prog)}</p><button class="btn" onclick="ctCtl&&ctCtl.abort()">Parar</button></section>`;
  if(c.fase==='upload'){const F=c.forma||'Contrato';
   return ph('Vendas · passo 3','Nova demanda','Cadastre o que o cliente pede. Envie o documento para a IA ler, ou preencha à mão.')
   +`<section class="panel"><h2>1. Que documento é?</h2><div class="opts" role="radiogroup" aria-label="Tipo de documento">${CTFORMAS.map(([k,t,d])=>`<button class="opt ${k===F?'on':''}" role="radio" aria-checked="${k===F}" onclick="ST.ct.forma='${k}';render()"><b>${t}</b><span>${d}</span></button>`).join('')}</div></section>
   <section class="panel"><h2>2. Como cadastrar</h2><div class="field" style="max-width:520px;margin-top:10px"><label for="ctF">Enviar o documento (PDF)</label><input class="inp" id="ctF" type="file" accept="application/pdf,.pdf" onchange="ctArquivo(this)"></div>
    ${c.fileName?`<p class="small" style="margin:10px 0 0">Selecionado: <b>${esc(c.fileName)}</b></p>`:''}
    ${c.err?`<p style="margin:12px 0 0">${pill([esc(c.err),'p-bad'])}</p>`:''}
    <div class="btns" style="margin-top:16px">${SAMPLE?`<button class="btn pri" onclick="ctLer()" ${c.file?'':'disabled'}>Ler ${FDOC[F].o} com IA</button>`:''}<button class="btn" onclick="ST.ct.d=ctNovoDraft({itens:[{}]},'',ST.ct.forma||'Contrato');ST.ct.fase='revisar';ST.ct.lida='manual';render()">Preencher à mão</button><button class="btn" onclick="ST.ct=null;render()">Cancelar</button></div>
    <div class="list" style="margin-top:16px">
     ${F==='Cotação'?'<div class="li"><div class="s"><b>Cotação não reserva produção.</b> O sistema mostra o que temos disponível e o preço. A capacidade dos cooperados só é usada quando a cotação vira ordem de serviço ou contrato.</div></div>':''}
     ${SAMPLE?'':`<div class="li"><div class="s">A leitura automática funciona com a página aberta no Claude, com a sua conta. Sem ela, você ainda pode preencher à mão e anexar o PDF.</div></div>`}
     <div class="li"><div class="s">${ASSETS?'O PDF fica guardado na venda e pode ser aberto depois.':'Nesta visualização o PDF não pode ser guardado; registramos só o nome do arquivo.'}</div></div>
     <div class="li"><div class="s">PDF escaneado (foto do papel) também funciona: a IA lê as imagens das páginas, o que demora um pouco mais.</div></div></div></section>`;}
  return ctRevisar();
}
function ctArquivo(inp){const f=inp.files&&inp.files[0];if(!f)return;ST.ct.file=f;ST.ct.fileName=f.name;ST.ct.err=f.size>25e6?'Arquivo grande demais (máximo de 25 MB).':'';if(ST.ct.err)ST.ct.file=null;render()}
function ctRevisar(){
  const c=ST.ct,d=c.d, its=d.itens, somaQP=sum(its.map(it=>it.q*it.pr)), somaTot=sum(its.map(it=>it.tot)), div=its.filter(it=>!ctLinhaOk(it));
  const destinos=its.map(it=>it.map==='__novo'?it.novo.trim():it.map), dup=destinos.filter((x,i)=>x&&destinos.indexOf(x)!==i);
  const set=(k,v)=>`oninput="ST.ct.d.${k}=this.value"`;
  const fld=(id,lab,k,type='text')=>`<div class="field"><label for="${id}">${lab}</label><input class="inp" id="${id}" type="${type}" value="${esc(d[k])}" ${set(k)}></div>`;
  const opts=it=>PRODUTOS.map(p=>`<option value="${esc(p.n)}" ${it.map===p.n?'selected':''}>${esc(p.n)}</option>`).join('')+`<option value="__novo" ${it.map==='__novo'?'selected':''}>Criar produto novo</option>`;
  const ms=d.meses.slice().sort((a,b)=>a-b);
  const FD=FDOC[d.forma]||FDOC.Contrato, cot=d.forma==='Cotação', fv={ano:+d.ano,tipo:d.programa,aloc:{}};
  return ph('Vendas · nova demanda','Conferir '+FD.o,`${esc(c.fileName||'Preenchimento manual')}${c.lida==='imagem'?' · lido das imagens das páginas':c.lida==='texto'?' · lido pela IA':''}. Confira cada campo antes de salvar.`)
  +(d.obs||d.crono?`<div class="note">${d.obs?`<b>A IA observou:</b> ${esc(d.obs)}`:''}${d.obs&&d.crono?'<br>':''}${d.crono?`<b>Cronograma no contrato:</b> ${esc(d.crono)}`:''}</div>`:'')
  +`<section class="panel"><h2>1. Dados ${FD.de}</h2><p class="sub">${d.contratada?'Fornecedor no documento: '+esc(d.contratada):'Quem compra, número e datas'}</p><div class="form">
    <div class="field"><label for="ctFo">Tipo de documento</label><select class="inp" id="ctFo" onchange="ST.ct.d.forma=this.value;render()">${CTFORMAS.map(([k,t])=>`<option value="${k}" ${k===d.forma?'selected':''}>${t}</option>`).join('')}</select></div>
    <div class="field"><label for="ctP">Canal</label><select class="inp" id="ctP" onchange="ST.ct.d.programa=this.value">${['PNAE','PAA','Institucional','Privado'].map(x=>`<option ${x===d.programa?'selected':''}>${x}</option>`).join('')}</select></div>
    <div class="field"><label for="ctC">Cliente (quem compra)</label><input class="inp" id="ctC" list="cliList" value="${esc(d.cli)}" oninput="ST.ct.d.cli=this.value" placeholder="Escolha do cadastro ou digite"><datalist id="cliList">${CLIENTES.map(c=>`<option value="${esc(c.n)}">`).join('')}</datalist>${d.cli.trim()&&!CLIENTES.some(c=>norm(c.n)===norm(d.cli.trim()))?'<span class="small muted">Cliente novo: entra no cadastro ao salvar.</span>':''}</div>${fld('ctM','Município','mun')}${fld('ctN',FD.num,'num')}${fld('ctCh','Chamada pública ou edital','chamada')}${fld('ctD',FD.data,'data','date')}${fld('ctV',FD.fim,'fim','date')}
    <div class="field"><label for="ctT">${FD.valor}</label><input class="inp" id="ctT" type="number" step="0.01" value="${d.valor||''}" onchange="ST.ct.d.valor=+this.value||0;render()"></div></div></section>
  <section class="panel"><div class="row"><h2>2. Itens</h2><button class="btn sm" onclick="ST.ct.d.itens.push({nome:'',u:'kg',q:0,pr:0,tot:0,map:'__novo',novo:'',cat:'Outro'});render()">Adicionar item</button></div>
   <p class="sub">Ligue cada item a um produto do catálogo ou crie um novo. A coluna Conferência compara quantidade × preço com o total da linha. Disponível: quanto a produção cadastrada cobre nos meses marcados.${cot?' Em cotação, sem preço no documento, usamos o preço de tabela.':''}</p>
   <div class="tbl-wrap"><table class="qtbl"><thead><tr><th>No documento</th><th>No catálogo</th><th>Unid.</th><th class="r">Quantidade</th><th class="r">Preço (R$)</th><th class="r">Total da linha (R$)</th><th>Conferência</th><th class="r">Disponível</th><th></th></tr></thead><tbody>
   ${its.map((it,i)=>{const ok=ctLinhaOk(it),imp=ctImplica(it);return `<tr><td><input class="inp" style="min-width:150px" value="${esc(it.nome)}" aria-label="Produto no contrato" oninput="ST.ct.d.itens[${i}].nome=this.value"></td>
    <td><select class="inp" style="min-width:170px" aria-label="Produto no catálogo" onchange="ctMap(${i},this.value)">${opts(it)}</select>${it.map==='__novo'?`<div style="display:flex;gap:6px;margin-top:6px"><input class="inp" style="min-width:120px" value="${esc(it.novo)}" placeholder="Nome do produto novo" aria-label="Nome do produto novo" oninput="ST.ct.d.itens[${i}].novo=this.value" onchange="render()"><select class="inp" style="width:auto" aria-label="Categoria" onchange="ST.ct.d.itens[${i}].cat=this.value">${['Hortaliça','Fruta','Raiz','Grão','Origem animal','Processado','Outro'].map(x=>`<option ${x===it.cat?'selected':''}>${x}</option>`).join('')}</select></div>`:''}</td>
    <td><select class="inp" style="width:auto" aria-label="Unidade" onchange="ST.ct.d.itens[${i}].u=this.value" ${it.map!=='__novo'?'disabled title="Unidade do catálogo"':''}>${['kg','dz','un','L'].concat(['kg','dz','un','L'].includes(it.u)?[]:[it.u]).map(x=>`<option ${x===it.u?'selected':''}>${x}</option>`).join('')}</select></td>
    <td><input class="inp qty" style="width:90px" type="number" min="0" step="any" value="${it.q}" aria-label="Quantidade" onchange="ST.ct.d.itens[${i}].q=+this.value||0;render()"></td>
    <td><input class="inp qty" style="width:90px" type="number" min="0" step="0.01" value="${it.pr}" aria-label="Preço" onchange="ST.ct.d.itens[${i}].pr=+this.value||0;render()"></td>
    <td><input class="inp qty" style="width:100px" type="number" min="0" step="0.01" value="${it.tot}" aria-label="Total da linha" onchange="ST.ct.d.itens[${i}].tot=+this.value||0;render()"></td>
    <td class="small">${ok?pill(['Confere','p-ok']):`${pill(['Não confere','p-bad'])}<div class="muted" style="margin-top:4px">${n0(it.q)} × ${money(it.pr)} = ${money(it.q*it.pr)}; a linha diz ${money(it.tot)}${imp>0?` (o total da linha corresponde a ${imp.toLocaleString('pt-BR',{maximumFractionDigits:2})} ${esc(it.u)})`:''}</div>${imp>0&&Math.abs(imp-Math.round(imp))<0.001?`<button class="btn sm" style="margin-top:4px" onclick="ST.ct.d.itens[${i}].q=${Math.round(imp)};render()">Usar ${n0(Math.round(imp))} ${esc(it.u)}</button>`:''}`}</td>
    <td class="r">${it.map!=='__novo'&&it.q>0&&ms.length?(()=>{const x=cotItem(fv,{p:it.map,q:ctSplit(it.q,ms)}),r=x.d?x.a/x.d:0;return pill([pct(r),r>=.95?'p-ok':r>0?'p-warn':'p-bad'])})():'<span class="small muted">–</span>'}</td>
    <td><button class="btn sm" aria-label="Remover item" onclick="ST.ct.d.itens.splice(${i},1);render()">Remover</button></td></tr>`}).join('')}
   </tbody></table></div>
   <div class="list" style="margin-top:10px">
    <div class="li" style="align-items:center"><div style="flex:1">Soma de quantidade × preço</div><div class="r num"><b>${money(somaQP)}</b></div><div>${d.valor?pill(Math.abs(somaQP-d.valor)<0.01?['Igual ao documento','p-ok']:['Diferença de '+money(somaQP-d.valor),'p-bad']):''}</div></div>
    <div class="li" style="align-items:center"><div style="flex:1">Soma dos totais das linhas</div><div class="r num"><b>${money(somaTot)}</b></div><div>${d.valor?pill(Math.abs(somaTot-d.valor)<0.01?['Igual ao documento','p-ok']:['Diferença de '+money(somaTot-d.valor),'p-bad']):''}</div></div></div>
   ${dup.length?`<p style="margin:10px 0 0">${pill(['Mais de um item aponta para '+[...new Set(dup)].join(', ')+'. Junte as linhas ou escolha outro produto.','p-bad'])}</p>`:''}</section>
  <section class="panel"><h2>3. Cronograma de entrega</h2><p class="sub">${d.crono?'O documento traz cronograma: ajuste os meses conforme ele.':'O documento não traz cronograma por mês. Cada item é dividido em partes iguais nos meses marcados.'}</p>
   <div class="toolbar"><div class="field" style="width:120px"><label for="ctA">Ano</label><select class="inp" id="ctA" onchange="ST.ct.d.ano=+this.value;render()">${[2026,2027,2028].map(a=>`<option ${a===d.ano?'selected':''}>${a}</option>`).join('')}</select></div>
    <div class="field"><label>Meses de entrega</label><div class="filters" style="margin:0">${MESES.map((m,i)=>`<button class="chip ${d.meses.includes(i)?'on':''}" aria-pressed="${d.meses.includes(i)}" onclick="ctMes(${i})">${m}</button>`).join('')}</div></div></div>
   <p class="small" style="margin:12px 0 0">${ms.length?`${ms.length} meses, de ${MESES[ms[0]]} a ${MESES[ms[ms.length-1]]}/${d.ano}.${its[0]&&its[0].q?` Exemplo: ${esc(its[0].nome||'1º item')} fica com ${ctSplit(its[0].q,ms).filter(x=>x>0).slice(0,3).map(n0).join(', ')}… por mês.`:''}`:'Marque ao menos um mês.'}</p></section>
  ${c.err?`<p>${pill([c.err,'p-bad'])}</p>`:''}
  <div class="btns"><button class="btn pri" onclick="ctSalvar()" ${c.salvando?'disabled':''}>${c.salvando?'Salvando…':cot?'Salvar cotação':c.file||d.num.trim()?'Salvar com '+FD.o+' anexad'+FD.g:'Salvar pedido'}</button><button class="btn" onclick="ST.ct=null;render()">Cancelar</button>
   ${div.length?`<span class="small muted" style="align-self:center">${div.length} ${div.length===1?'linha não confere':'linhas não conferem'}. O sistema usa quantidade × preço.</span>`:''}</div>`;
}
function ctMap(i,v){const it=ST.ct.d.itens[i];it.map=v;if(v!=='__novo'){const p=pByN(v);if(p)it.u=p.u}render()}
function ctMes(i){const a=ST.ct.d.meses,k=a.indexOf(i);k>=0?a.splice(k,1):a.push(i);render()}
function ctSplit(t,ms){const q=Array(12).fill(0);if(!ms.length)return q;
  if(Number.isInteger(t)){const b=Math.floor(t/ms.length);let r=t-b*ms.length;ms.forEach(m=>{q[m]=b+(r>0?1:0);r--})}
  else{const b=Math.floor(t*100/ms.length)/100;ms.forEach(m=>{q[m]=b});q[ms[ms.length-1]]=Math.round((t-b*(ms.length-1))*100)/100}
  return q}
async function ctSalvar(){
  const c=ST.ct,d=c.d,ms=d.meses.slice().sort((a,b)=>a-b),err=t=>{c.err=t;render();return false};
  if(d.cli.trim().length<2) return err('Informe o cliente (quem compra).');
  const its=d.itens.filter(it=>it.q>0);
  if(!its.length) return err('Informe a quantidade de pelo menos um item.');
  const cot=d.forma==='Cotação';
  if(!cot&&its.some(it=>!(it.pr>0))) return err('Há item sem preço. Preencha ou remova.');
  if(its.some(it=>it.map==='__novo'&&it.novo.trim().length<2)) return err('Dê um nome a cada produto novo.');
  const dest=its.map(it=>it.map==='__novo'?titulo(it.novo.replace(/['"<>\\`]/g,'')):it.map);
  if(new Set(dest.map(norm)).size!==dest.length) return err('Mais de um item aponta para o mesmo produto. Junte as linhas antes de salvar.');
  if(!ms.length) return err('Marque ao menos um mês de entrega.');
  c.err='';c.salvando=true;render();
  const temDoc=!!(c.file||d.num.trim()), doc=temDoc||cot?{num:d.num.trim()||'sem número',data:d.data||'',arq:c.fileName||'sem arquivo anexado'}:null;
  if(c.file&&ASSETS&&doc){try{const r=await ASSETS.upload(c.file,{type:'application/pdf'});doc.asset=r.id}catch(e){doc.arqErro='O PDF não foi guardado ('+((e&&e.code)||'erro')+')'}}
  its.forEach((it,k)=>{const n=dest[k];if(!PRODUTOS.some(p=>norm(p.n)===norm(n)))PRODUTOS.push({n,u:it.u,pr:cot?0:it.pr,cat:it.cat,season:Array(12).fill(1),dem:0,off:0})});
  let id;for(let k=VENDAS.length+1;;k++){id='V'+pad3(k);if(!VENDAS.some(v=>v.id===id))break}
  const pre=cot?'Cotação':d.forma==='Ordem de serviço'?'OS':d.programa;
  VENDAS.push({id,ref:[d.num.trim()?pre+' '+d.num.trim():cot?'Cotação '+d.cli.trim():'',d.chamada.trim()?'Chamada '+d.chamada.trim():''].filter(Boolean).join(' · ')||(pre+' '+d.cli.trim()),
    tipo:d.programa,forma:d.forma||'Contrato',cli:d.cli.trim(),mun:d.mun.trim()||'não informado',ano:+d.ano,ini:ms[0],fim:ms[ms.length-1],etapa:cot?'demanda':temDoc?'contrato':'pedido',doc,aloc:{},
    itens:its.map((it,k)=>{const pp=PRODUTOS.find(p=>norm(p.n)===norm(dest[k]));return {p:pp.n,pr:it.pr||pp.pr||0,q:ctSplit(it.q,ms)}})});
  cliGarante(d.cli.trim(),d.mun.trim(),d.programa);ST.ct=null;openV(id);dbSchedule();
}

const CTFORMAS=[['Contrato','Contrato','PNAE, PAA ou outro contrato assinado. Segue para a alocação de produtores.'],['Ordem de serviço','Ordem de serviço','Pedido firme de um comprador. Segue para a alocação de produtores.'],['Cotação','Cotação','Pedido de preço. Mostra o que temos disponível e o preço, sem reservar produção.']];
const FDOC={Contrato:{o:'contrato',de:'do contrato',g:'o',num:'Número do contrato',data:'Data de assinatura',fim:'Fim da vigência',valor:'Valor total no contrato (R$)'},
 'Ordem de serviço':{o:'ordem de serviço',de:'da ordem de serviço',g:'a',num:'Número da OS',data:'Data da OS',fim:'Entregar até',valor:'Valor total na OS (R$)'},
 'Cotação':{o:'cotação',de:'da cotação',g:'a',num:'Número da cotação',data:'Data do pedido',fim:'Responder até',valor:'Valor total informado (R$), se houver'}};
/* ---------- Cooperados: planilha (exportar e importar) ---------- */
/* mesmo formato nos dois sentidos: aba Cooperados (cadastro) e aba Produção (produto, anual = soma, jan a dez) */
const XLSXSRC='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
let DOWNLOADS=null;
(async()=>{await 0;try{DOWNLOADS=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){DOWNLOADS=null}})();
async function xlsxLib(){if(!window.XLSX)await loadScript(XLSXSRC,'Não foi possível carregar o leitor de planilhas');return window.XLSX}
const CAFTXT={ok:'Ativa',vence:'Vence em até 60 dias',pend:'Pendente'};
const COLC=['Matrícula','Nome','Propriedade','Comunidade','Posse','CAF','Área (ha)','Área plantada (ha)','Usa o app','Cooperado desde'];
const COLP=['Matrícula','Cooperado','Produto','Unidade','Produção anual',...MESES.map(m=>m[0].toUpperCase()+m.slice(1))];
const sanNome=s=>String(s||'').replace(/['"<>\\`]/g,'').replace(/\s+/g,' ').trim();
function planilha(X,modelo){
  const wb=X.utils.book_new(), L=String.fromCharCode;
  const cRows=modelo?[['','Maria da Silva (exemplo)','Sítio Boa Esperança','Córrego Fundo','Proprietário','Ativa',3.5,2,'Sim',2026]]
    :COOP.map(c=>[c.mat,c.n,c.c,c.com,posseTxt(c.posse),CAFTXT[c.caf]||'',c.area||'',c.areaPl||'',c.app?'Sim':'Não',c.desde||'']);
  const pRows=modelo?[['','Maria da Silva (exemplo)','Alface crespa','kg',0,40,40,50,50,60,60,40,40,50,50,60,60]]
    :COOP.flatMap(c=>Object.keys(PRODUCAO[c.mat]||{}).map(n=>{const q=PRODUCAO[c.mat][n];return [c.mat,c.n,n,(pByN(n)||{}).u||'kg',sum(q),...q]}));
  const wc=X.utils.aoa_to_sheet([COLC,...cRows]);wc['!cols']=[8,32,28,22,14,20,10,16,10,14].map(w=>({wch:w}));
  const wp=X.utils.aoa_to_sheet([COLP,...pRows]);wp['!cols']=[10,28,22,9,15,...MESES.map(()=>({wch:7}))].map(w=>typeof w==='number'?{wch:w}:w);
  pRows.forEach((_,i)=>{const r=i+2;wp['E'+r]={t:'n',v:pRows[i][4],f:`SUM(F${r}:Q${r})`}});
  const wi=X.utils.aoa_to_sheet([['Como preencher'],[''],
    ['Aba Cooperados: uma linha por cooperado. Deixe a matrícula vazia para cooperados novos; o sistema dá a próxima matrícula, na ordem da planilha.'],
    ['Para atualizar um cooperado que já existe, mantenha a matrícula dele.'],
    ['CAF: Ativa, Vence em até 60 dias ou Pendente. Posse: Proprietário, Assentado, Arrendatário ou Parceiro. Usa o app: Sim ou Não.'],
    ['Aba Produção: uma linha por cooperado e produto, com a quantidade prevista em cada mês, de janeiro a dezembro.'],
    ['Produção anual é a soma dos meses (a planilha calcula). Só o total anual, sem os meses, não é importado.'],
    ['Unidade: kg, dz (dúzia) ou un (unidade ou maço). Produto que não existe no catálogo é criado na importação.'],
    ['Para ligar a produção ao cooperado, use a matrícula ou o nome igual ao da aba Cooperados.']]);
  wi['!cols']=[{wch:110}];
  X.utils.book_append_sheet(wb,wc,'Cooperados');X.utils.book_append_sheet(wb,wp,'Produção');X.utils.book_append_sheet(wb,wi,'Como preencher');
  return wb;
}
async function baixarPlanilha(modelo){
  const msg=(t,c)=>{ST.expMsg=[t,c];render()};
  if(!DOWNLOADS) return msg('Nesta visualização não é possível baixar arquivos. Abra a página no Claude.','p-warn');
  try{const X=await xlsxLib(),buf=X.write(planilha(X,modelo),{bookType:'xlsx',type:'array'});
    await DOWNLOADS.save({filename:modelo?'agronexo-modelo-cooperados.xlsx':`agronexo-cooperados-${HOJE.toISOString().slice(0,10)}.xlsx`,data:new Blob([buf])});
    msg(modelo?'Modelo baixado.':'Planilha baixada com '+COOP.length+' cooperados e a produção mês a mês.','p-ok');
  }catch(e){if(e&&e.code==='declined')return msg('Download cancelado.','');
    if(e&&['unavailable','not_granted','capability_disabled','capability_removed','host_unavailable'].includes(e.code))DOWNLOADS=e.code==='host_unavailable'?DOWNLOADS:null;
    msg(e&&e.code==='rate_limited'?'Já há um download aguardando confirmação.':e&&e.code==='host_unavailable'?'Este app não salva arquivos. Abra a página no navegador ou no computador.':(e&&e.message)||'Não foi possível gerar a planilha.','p-bad')}
}

/* importação: lê .xlsx ou .csv, monta um plano e mostra antes de gravar */
function hdrIdx(h,test){return h.findIndex(x=>test(norm(String(x||'')).trim()))}
const mesCol=h=>MESES.map(m=>hdrIdx(h,x=>x.slice(0,3)===m&&x.length<=9));
function lerAbas(X,wb){
  const C=[],P=[];
  wb.SheetNames.forEach(sn=>{
    const rows=X.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:'',raw:true});
    const hi=rows.slice(0,6).findIndex(r=>r.some(x=>/^(nome|produto|cooperado|matricula)/.test(norm(String(x)))));if(hi<0)return;
    const h=rows[hi], iP=hdrIdx(h,x=>x.startsWith('produto')), iM=hdrIdx(h,x=>x.startsWith('matric')), iN=hdrIdx(h,x=>x==='nome'||x.startsWith('nome ')||x==='cooperado'||x==='nome do cooperado');
    rows.slice(hi+1).forEach((r,k)=>{
      const line=hi+k+2, v=i=>i>=0?r[i]:'', mat=String(v(iM)).trim().replace(/\.0+$/,''), nome=sanNome(v(iN));
      if(!r.some(x=>String(x).trim()))return;
      if(iP>=0){const ms=mesCol(h);P.push({aba:sn,line,mat,nome,produto:sanNome(v(iP)),unid:String(v(hdrIdx(h,x=>x.startsWith('unid')))).trim(),anual:numBR(v(hdrIdx(h,x=>x.includes('anual')||x==='total'||x==='no ano'))),q:ms.map(i=>Math.max(0,Math.round(numBR(v(i))*100)/100))})}
      else C.push({aba:sn,line,mat,nome,prop:sanNome(v(hdrIdx(h,x=>x.startsWith('propried')))),com:sanNome(v(hdrIdx(h,x=>x.startsWith('comunid')))),caf:norm(String(v(hdrIdx(h,x=>x.startsWith('caf'))))),
        area:numBR(v(hdrIdx(h,x=>x.startsWith('area')&&!x.includes('plant')))),areaPl:numBR(v(hdrIdx(h,x=>x.includes('plantad')))),posse:norm(String(v(hdrIdx(h,x=>x.startsWith('posse'))))),app:norm(String(v(hdrIdx(h,x=>x.includes('app'))))),desde:parseInt(v(hdrIdx(h,x=>x.includes('desde'))),10)||0});
    });
  });
  return {C,P};
}
const posseDe=s=>{s=norm(s||'');return /^propri/.test(s)?'proprietario':/^assent/.test(s)?'assentado':/^arrend/.test(s)?'arrendatario':/^parc/.test(s)?'parceiro':''};
function impPlano({C,P}){
  const pl={novos:[],atual:[],prod:[],prodNovos:[],err:[],warn:[]}, byMat={}, byNome={};
  COOP.forEach(c=>{byMat[c.mat]=c;byNome[norm(c.n)]=c});
  let next=COOP.length;const ref=r=>`${r.aba}, linha ${r.line}`;
  const mapa={};
  C.forEach(r=>{
    if(r.nome.length<3){pl.err.push(ref(r)+': falta o nome do cooperado.');return}
    const m=/^\d+$/.test(r.mat)?pad3(+r.mat):r.mat;
    let alvo=m&&byMat[m]?byMat[m]:null;
    if(!alvo&&byNome[norm(r.nome)]){alvo=byNome[norm(r.nome)];if(m)pl.warn.push(`${ref(r)}: a matrícula ${esc(m)} não existe; ${esc(r.nome)} já é o cooperado ${alvo.mat} e será atualizado.`)}
    const caf=/^(ativ|ok|regular)/.test(r.caf)?'ok':/^venc/.test(r.caf)?'vence':/^pend/.test(r.caf)?'pend':null;
    if(alvo){if(pl.atual.some(x=>x.mat===alvo.mat)){pl.warn.push(`${ref(r)}: ${esc(r.nome)} aparece mais de uma vez; vale a última linha.`);pl.atual=pl.atual.filter(x=>x.mat!==alvo.mat)}
      pl.atual.push({...r,mat:alvo.mat,caf:caf||alvo.caf,posse:posseDe(r.posse)});mapa[norm(r.nome)]=alvo.mat;if(m)mapa['#'+m]=alvo.mat;return}
    if(pl.novos.some(x=>norm(x.nome)===norm(r.nome))){pl.warn.push(`${ref(r)}: ${esc(r.nome)} aparece mais de uma vez; ficou só a primeira linha.`);return}
    const nm=pad3(++next);if(m)pl.warn.push(`${ref(r)}: a matrícula ${esc(m)} não existe; ${esc(r.nome)} recebe a matrícula ${nm}.`);
    if(!caf)pl.warn.push(`${ref(r)}: CAF de ${esc(r.nome)} não informada; fica como pendente até alguém conferir.`);
    pl.novos.push({...r,mat:nm,caf:caf||'pend',posse:posseDe(r.posse)});mapa[norm(r.nome)]=nm;if(m)mapa['#'+m]=nm;
  });
  const vistos={};
  P.forEach(r=>{
    const m=/^\d+$/.test(r.mat)?pad3(+r.mat):r.mat;
    const mat=(m&&(mapa['#'+m]||(byMat[m]&&m)))||mapa[norm(r.nome)]||(byNome[norm(r.nome)]||{}).mat;
    if(!mat){pl.err.push(`${ref(r)}: não encontramos o cooperado ${esc(r.nome||r.mat||'(sem nome)')}. Use a matrícula ou o nome igual ao da aba Cooperados.`);return}
    if(r.produto.length<2){pl.err.push(ref(r)+': falta o produto.');return}
    const s=sum(r.q);
    if(!s){pl.err.push(`${ref(r)}: ${esc(r.produto)} sem quantidade nos meses${r.anual?` (só o total anual, ${n0(r.anual)})`:''}. Informe mês a mês.`);return}
    if(r.anual&&Math.abs(r.anual-s)>0.5)pl.warn.push(`${ref(r)}: ${esc(r.produto)} tem produção anual ${n0(r.anual)}, mas a soma dos meses dá ${n0(s)}. Usamos a soma.`);
    const cat=matchProd(r.produto);let pn=cat?cat.n:titulo(r.produto),u=cat?cat.u:normUn(r.unid||'kg');
    if(!cat){const j=pl.prodNovos.find(x=>norm(x.n)===norm(pn));if(j)pn=j.n;else pl.prodNovos.push({n:pn,u})}
    if(cat&&r.unid&&normUn(r.unid)!==cat.u)pl.warn.push(`${ref(r)}: ${esc(r.produto)} veio em ${esc(r.unid)}, mas o catálogo usa ${unNome(cat.u)}. Confira as quantidades.`);
    const k=mat+'|'+pn;if(vistos[k]){pl.warn.push(`${ref(r)}: ${esc(pn)} do cooperado ${mat} aparece mais de uma vez; vale a última linha.`);pl.prod=pl.prod.filter(x=>x.k!==k)}
    vistos[k]=1;pl.prod.push({k,mat,p:pn,u,q:r.q,line:ref(r)});
  });
  return pl;
}
async function impLer(inp){
  const f=inp.files&&inp.files[0];if(!f)return;
  ST.imp={fase:'lendo',fileName:f.name};render();
  try{const X=await xlsxLib(),wb=X.read(new Uint8Array(await f.arrayBuffer()),{type:'array'}),ab=lerAbas(X,wb);
    if(!ab.C.length&&!ab.P.length)throw new Error('Não encontramos as colunas esperadas (Nome, Produto, meses). Use o modelo.');
    ST.imp={fase:'revisar',fileName:f.name,pl:impPlano(ab)};
  }catch(e){ST.imp={fase:'upload',err:(e&&e.message)||'Não foi possível ler a planilha.'}}
  if(route()==='cooperados')render();
}
function impView(){
  const s=ST.imp;
  const head=ph('Produtores · passo 1','Importar planilha','Cadastre ou atualize vários cooperados de uma vez, com a produção de cada produto mês a mês.');
  if(s.fase==='lendo') return head+`<section class="panel"><p role="status" style="margin:0">Lendo ${esc(s.fileName)}…</p></section>`;
  if(s.fase==='upload') return head+`<section class="panel"><div class="field" style="max-width:520px"><label for="impF">Planilha (.xlsx ou .csv)</label><input class="inp" id="impF" type="file" accept=".xlsx,.xls,.csv" onchange="impLer(this)"></div>
    ${s.err?`<p style="margin:12px 0 0">${pill([esc(s.err),'p-bad'])}</p>`:''}
    <div class="list" style="margin-top:16px"><div class="li"><div class="s"><b>Aba Cooperados:</b> matrícula (vazia para novos), nome, propriedade, comunidade, CAF, área, app e ano de entrada.</div></div>
     <div class="li"><div class="s"><b>Aba Produção:</b> matrícula ou nome, produto, unidade, produção anual (a soma dos meses) e a quantidade de janeiro a dezembro.</div></div>
     <div class="li"><div class="s">Nada é gravado antes de você conferir. A planilha exportada daqui serve de modelo: edite e importe de volta.</div></div></div>
    ${ST.expMsg?`<p style="margin:12px 0 0">${pill(ST.expMsg)}</p>`:''}
    <div class="btns" style="margin-top:16px"><button class="btn" onclick="baixarPlanilha(true)">Baixar modelo</button><button class="btn" onclick="ST.imp=null;ST.expMsg=null;render()">Cancelar</button></div></section>`;
  const pl=s.pl, cn=n=>{const x=pl.novos.find(c=>c.mat===n)||pl.atual.find(c=>c.mat===n)||COOP.find(c=>c.mat===n);return x?(x.nome||x.n):n};
  const ok=pl.novos.length+pl.atual.length+pl.prod.length;
  return head+`<div class="grid g4">
    <div class="panel kpi"><span class="l">Cooperados novos</span><span class="v">${pl.novos.length}</span><span class="d">${pl.novos.length?'matrículas '+pl.novos[0].mat+(pl.novos.length>1?' a '+pl.novos[pl.novos.length-1].mat:''):'nenhum'}</span></div>
    <div class="panel kpi"><span class="l">Cadastros atualizados</span><span class="v">${pl.atual.length}</span><span class="d">pela matrícula ou pelo nome</span></div>
    <div class="panel kpi"><span class="l">Linhas de produção</span><span class="v">${pl.prod.length}</span><span class="d">substituem o que havia para o mesmo produto</span></div>
    <div class="panel kpi"><span class="l">Produtos novos</span><span class="v">${pl.prodNovos.length}</span><span class="d">${pl.prodNovos.length?esc(pl.prodNovos.map(p=>p.n).join(', ')):'todos já estão no catálogo'}</span></div></div>
  ${pl.err.length?`<section class="panel"><h2>Não serão importadas (${pl.err.length})</h2><div class="list" style="margin-top:8px">${pl.err.map(t=>`<div class="li"><div style="flex:1">${pill(['Erro','p-bad'])} ${t}</div></div>`).join('')}</div></section>`:''}
  ${pl.warn.length?`<section class="panel"><h2>Confira (${pl.warn.length})</h2><div class="list" style="margin-top:8px">${pl.warn.map(t=>`<div class="li"><div style="flex:1">${pill(['Atenção','p-warn'])} ${t}</div></div>`).join('')}</div></section>`:''}
  ${pl.novos.length+pl.atual.length?`<section class="panel"><h2>Cooperados</h2><div class="tbl-wrap"><table><thead><tr><th>Matrícula</th><th>Nome</th><th>Comunidade</th><th>CAF</th><th></th></tr></thead><tbody>
   ${[...pl.novos.map(c=>[c,'Novo','p-ok']),...pl.atual.map(c=>[c,'Atualiza','p-brand'])].map(([c,t,k])=>`<tr><td class="code">${c.mat}</td><td><b>${esc(c.nome)}</b></td><td>${esc(c.com||'não informada')}</td><td>${pill(cafPill(c.caf))}</td><td>${pill([t,k])}</td></tr>`).join('')}</tbody></table></div></section>`:''}
  ${pl.prod.length?`<section class="panel"><h2>Produção mês a mês</h2><div class="tbl-wrap"><table class="qtbl"><thead><tr><th>Cooperado</th><th>Produto</th><th class="r">No ano</th>${MESES.map(m=>`<th class="r">${m}</th>`).join('')}</tr></thead><tbody>
   ${pl.prod.map(r=>`<tr><td class="small"><b>${r.mat}</b> ${esc(cn(r.mat))}</td><td>${esc(r.p)}</td><td class="r num"><b>${fq(sum(r.q),r.u)}</b></td>${r.q.map(v=>`<td class="r num small">${v?n0(v):'<span class="muted">0</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`:''}
  <div class="btns"><button class="btn pri" onclick="impAplicar()" ${ok?'':'disabled'}>Importar ${ok?'agora':''}</button><button class="btn" onclick="ST.imp={fase:'upload'};render()">Escolher outra planilha</button><button class="btn" onclick="ST.imp=null;render()">Cancelar</button>
   <span class="small muted" style="align-self:center">${esc(s.fileName)}</span></div>`;
}
function impAplicar(){
  const pl=ST.imp.pl;
  pl.prodNovos.forEach(p=>{if(!PRODUTOS.some(x=>norm(x.n)===norm(p.n)))PRODUTOS.push({n:p.n,u:p.u,pr:0,cat:'Outro',season:Array(12).fill(1),dem:0,off:0})});
  const comu=c=>{if(c&&!COMUNIDADES.includes(c))COMUNIDADES.push(c);return c};
  pl.novos.forEach(r=>{PRODUCAO[r.mat]={};COOP.push({mat:r.mat,n:r.nome,c:r.prop||'Propriedade não informada',com:comu(r.com)||'não informada',caf:r.caf,posse:r.posse||'proprietario',app:/^(s|y)/.test(r.app),desde:r.desde||HOJE.getFullYear(),area:r.area||0,areaPl:r.areaPl||0,cota:cotaNova(),lim:0,prod:[]})});
  pl.atual.forEach(r=>{const c=COOP.find(x=>x.mat===r.mat);c.n=r.nome;if(r.prop)c.c=r.prop;if(r.com)c.com=comu(r.com);c.caf=r.caf;if(r.area)c.area=r.area;if(r.areaPl)c.areaPl=r.areaPl;if(r.posse)c.posse=r.posse;if(r.app)c.app=/^(s|y)/.test(r.app);if(r.desde)c.desde=r.desde});
  pl.prod.forEach(r=>{(PRODUCAO[r.mat]=PRODUCAO[r.mat]||{})[r.p]=r.q.slice()});
  new Set([...pl.novos,...pl.atual,...pl.prod].map(r=>r.mat)).forEach(syncProd);
  ST.imp=null;ST.expMsg=[`Importação concluída: ${pl.novos.length} ${pl.novos.length===1?'cooperado novo':'cooperados novos'}, ${pl.atual.length} ${pl.atual.length===1?'atualizado':'atualizados'} e ${pl.prod.length} ${pl.prod.length===1?'linha':'linhas'} de produção.`,'p-ok'];
  ST.q='';ST.com='Todas';ST.fl=FL0();render();scrollTo(0,0);dbSchedule();
}

/* ---------- Novo cooperado: cadastro + produção mês a mês ---------- */
function fcNovo(){return {n:'',prop:'',com:COMUNIDADES[0],posse:'proprietario',caf:'ok',cafn:'',area:'',areaPl:'',app:'sim',prod:[]}}
function fcTot(i){const r=ST.fc.prod[i],e=document.getElementById('fcT'+i);if(e)e.textContent=fq(sum(r.q),(pByN(r.p)||{}).u)}
function fcProdHtml(){
  const f=ST.fc,usados=f.prod.map(r=>r.p);
  return `<h2 style="font-size:16px;margin-top:22px">O que produz</h2><p class="sub">Quantidade prevista em cada mês. A produção anual é a soma dos meses. Dá para deixar para depois e cadastrar em Produtos e produção.</p>
  ${f.prod.length?`<div class="tbl-wrap"><table class="qtbl"><thead><tr><th>Produto</th><th class="r">No ano</th>${MESES.map(m=>`<th class="r">${m}</th>`).join('')}<th></th></tr></thead><tbody>
  ${f.prod.map((r,i)=>`<tr><td><select class="inp" style="min-width:150px" aria-label="Produto" onchange="ST.fc.prod[${i}].p=this.value;render()">${PRODUTOS.filter(p=>p.n===r.p||!usados.includes(p.n)).map(p=>`<option value="${esc(p.n)}" ${p.n===r.p?'selected':''}>${esc(p.n)} (${p.u})</option>`).join('')}</select></td>
   <td class="r num"><b id="fcT${i}">${fq(sum(r.q),(pByN(r.p)||{}).u)}</b></td>
   ${r.q.map((v,m)=>`<td><input class="inp qty" type="number" min="0" step="5" value="${v||''}" aria-label="${esc(r.p)}, ${MESES[m]}" oninput="ST.fc.prod[${i}].q[${m}]=Math.max(0,+this.value||0);fcTot(${i})"></td>`).join('')}
   <td><button class="btn sm" type="button" onclick="ST.fc.prod.splice(${i},1);render()" aria-label="Remover ${esc(r.p)}">Remover</button></td></tr>`).join('')}</tbody></table></div>`:''}
  ${PRODUTOS.some(p=>!usados.includes(p.n))?`<div class="btns" style="margin-top:10px"><button class="btn sm" type="button" onclick="ST.fc.prod.push({p:PRODUTOS.find(p=>!ST.fc.prod.some(r=>r.p===p.n)).n,q:Array(12).fill(0)});render()">Adicionar produto</button></div>`:''}`;
}

/* ---------- Vendas: cotação ---------- */
/* cotação não reserva produção: não tem alocação, então não entra no que usedElsewhere desconta */
const dispMes=(v,p,m)=>sum(COOP.filter(c=>podeVender(v,c)).map(c=>avail(v,c.mat,p,m)));
function cotItem(v,it){let d=0,a=0;it.q.forEach((q,m)=>{if(q){d+=q;a+=Math.min(q,dispMes(v,it.p,m))}});return {d,a}}
function cotVirou(id,forma){const v=VENDAS.find(x=>x.id===id);v.forma=forma;v.etapa='pedido';v.ref=v.ref.replace(/^Cotação/,forma==='Contrato'?'Contrato':'OS');render();scrollTo(0,0);dbSchedule()}
function cotPreco(id,k,val){const v=VENDAS.find(x=>x.id===id),it=v.itens[k];it.pr=Math.max(0,+val||0);const e=document.getElementById('cv'+k);if(e)e.textContent=brl(sum(it.q)*it.pr);const t=document.getElementById('cvT');if(t)t.textContent=brl(vTot(v))}
function cotacaoDetail(v){
  const ms=MESES.map((_,m)=>m).filter(m=>v.itens.some(it=>it.q[m]>0));
  const tot=v.itens.map(it=>cotItem(v,it)), d=sum(tot.map(x=>x.d)), a=sum(tot.map(x=>x.a));
  return ph('Vendas · cotação',esc(v.cli),`Cotação · ${v.tipo} · ${esc(v.mun)} · ${per(v)}`,`<button class="btn" onclick="ST.vsel=null;render()">Voltar às vendas</button>`)
  +`<div class="note row" style="align-items:center"><div><b>Cotação: não reserva produção.</b> Mostra o que temos disponível e o preço. A capacidade dos cooperados só é usada quando a cotação vira ordem de serviço ou contrato e os produtores são alocados. Hoje conseguimos atender <b>${d?pct(a/d):'0%'}</b> do que foi pedido.</div>
   <div class="btns"><button class="btn pri" onclick="cotVirou('${v.id}','Ordem de serviço')">Virou ordem de serviço</button><button class="btn" onclick="cotVirou('${v.id}','Contrato')">Virou contrato</button></div></div>
  <section class="panel"><h2>Resposta à cotação</h2><p class="sub">Disponível = produção cadastrada no período, menos o que já está alocado a outras vendas do mesmo ano. Ajuste o preço que vamos propor.</p>
   <div class="tbl-wrap"><table><thead><tr><th>Produto</th><th class="r">Pedido</th><th class="r">Disponível</th><th>Atendimento</th><th class="r">Preço de tabela</th><th class="r">Nosso preço (R$)</th><th class="r">Valor</th></tr></thead><tbody>
   ${v.itens.map((it,k)=>{const p=pByN(it.p)||{u:'kg',pr:0},x=tot[k],r=x.d?x.a/x.d:0;return `<tr><td><b>${esc(it.p)}</b></td><td class="r num">${fq(x.d,p.u)}</td><td class="r num">${fq(x.a,p.u)}</td><td style="min-width:140px">${bar(r,r>=.95?'ok':'warn')}</td><td class="r num">${p.pr?money(p.pr):'<span class="muted">sem preço</span>'}</td>
    <td class="r"><input class="inp qty" style="width:90px" type="number" min="0" step="0.01" value="${it.pr||''}" aria-label="Nosso preço para ${esc(it.p)}" oninput="cotPreco('${v.id}',${k},this.value)"></td><td class="r num" id="cv${k}">${brl(sum(it.q)*it.pr)}</td></tr>`}).join('')}</tbody>
   <tfoot><tr><td colspan="6">Valor da proposta</td><td class="r num" id="cvT">${brl(vTot(v))}</td></tr></tfoot></table></div></section>
  <section class="panel"><h2>Disponível mês a mês</h2><p class="sub">Disponível / pedido em cada mês. ${REGULADO.includes(v.tipo)?'Cooperados com CAF pendente ficam de fora, porque a venda é '+v.tipo+'.':''}</p>
   <div class="tbl-wrap"><table class="qtbl"><thead><tr><th>Produto</th>${ms.map(m=>`<th class="r">${MESES[m]}</th>`).join('')}</tr></thead><tbody>
   ${v.itens.map(it=>`<tr><td><b>${esc(it.p)}</b><div class="small muted">em ${unPl((pByN(it.p)||{}).u||'kg')}</div></td>${ms.map(m=>{const q=it.q[m],dm=dispMes(v,it.p,m);return `<td class="r">${q?pill([n0(Math.min(dm,q))+' / '+n0(q),dm>=q?'p-ok':dm>0?'p-warn':'p-bad']):'<span class="muted">–</span>'}</td>`}).join('')}</tr>`).join('')}
   </tbody></table></div>${src('produção cadastrada pelos cooperados · '+EX)}</section>`
  +(v.doc&&v.doc.arq?`<section class="panel"><h2>Documento</h2><dl class="kv" style="margin-top:10px"><dt>Número</dt><dd>${esc(v.doc.num)}</dd><dt>Data do pedido</dt><dd>${dataBR(v.doc.data)}</dd><dt>Arquivo</dt><dd>${v.doc.asset?`<a href="/_blob/${encodeURIComponent(v.doc.asset)}" target="_blank" rel="noopener">${esc(v.doc.arq)}</a>`:esc(v.doc.arq)}</dd></dl></section>`:'');
}

/* ---------- Cooperados: posse, área plantada e cota-parte ---------- */
const POSSE=[['proprietario','Proprietário'],['assentado','Assentado'],['arrendatario','Arrendatário'],['parceiro','Parceiro']];
const posseTxt=k=>(POSSE.find(x=>x[0]===k)||[k,'não informada'])[1];
if(CONF.cotaV==null) CONF.cotaV=30;
/* valores de exemplo, iguais a cada carga, para cooperados que ainda não têm esses campos */
function coopDefaults(c,i){
  if(!c.posse) c.posse=c.com==='Assentamento 17 de Abril'?'assentado':['proprietario','proprietario','arrendatario','proprietario','parceiro'][i%5];
  if(c.areaPl==null) c.areaPl=Math.round((c.area||0)*(0.4+((i*13)%5)/10)*2)/2;
  if(!c.cota){const m=Array(12).fill(''),ini=(c.desde||0)>=2026?NOW:0;
    for(let k=ini;k<=NOW;k++)m[k]=i%3===0?'desc':'pago';
    const atraso=i%6===4?3:i%6===2?1:0;for(let k=1;k<=atraso;k++)if(NOW-k>=ini)m[NOW-k]='';
    if(i%4===1)m[NOW]='';
    c.cota={ini,m};}
  return c;
}
COOP.forEach(coopDefaults);
const cotaNova=()=>({ini:NOW,m:Array(12).fill('')});
/* mensalidade vence todo dia 10; meses antes do atual em aberto contam como atraso */
function cotaInfo(c){
  const t=c.cota||cotaNova(),V=CONF.cotaV,ks=[];for(let k=t.ini;k<=11;k++)ks.push(k);
  const pago=ks.filter(k=>t.m[k]==='pago').length, desc=ks.filter(k=>t.m[k]==='desc').length;
  const late=ks.filter(k=>k<NOW&&!t.m[k]), mes=!t.m[NOW]&&NOW>=t.ini;
  return {ks,pago,desc,late,mes,ano:ks.length*V,vPago:pago*V,vDesc:desc*V,vAberto:(late.length+(mes?1:0))*V};
}
const cotaPill=c=>{const x=cotaInfo(c);return x.late.length?[`Atrasada · ${x.late.length} ${x.late.length===1?'mês':'meses'}`,'p-bad']:x.mes?['Em dia · '+['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][NOW]+' a pagar','p-warn']:['Em dia','p-ok']};
const cotaAtrasada=c=>cotaInfo(c).late.length>0;
function cotaReg(mat,modo){const c=COOP.find(x=>x.mat===mat);c.cota=c.cota||cotaNova();const t=c.cota;
  let k=-1;for(let j=t.ini;j<=11;j++)if(!t.m[j]){k=j;break}
  if(k<0){ST.finMsg=['A cota de '+c.n.split(' ')[0]+' já está paga até dezembro.','p-ok'];render();return}
  t.m[k]=modo;t.ult=k;ST.finMsg=[`${MESES[k]}/2026 de ${c.n.split(' ')[0]} registrada como ${modo==='pago'?'paga':'descontada no repasse'}.`,'p-ok'];render()}
function cotaDesfaz(mat){const c=COOP.find(x=>x.mat===mat),t=c.cota;const ks=t.ult!=null&&t.m[t.ult]?[t.ult]:[...Array(12).keys()].reverse();for(const j of ks)if(j>=t.ini&&t.m[j]){delete t.ult;ST.finMsg=[`Desfeito: ${MESES[j]}/2026 de ${c.n.split(' ')[0]} voltou a ficar em aberto.`,''];t.m[j]='';break}render()}
const cotaStrip=c=>{const t=c.cota||cotaNova();return `<span class="cq" role="img" aria-label="Cota de janeiro a dezembro">${MESES.map((m,k)=>{const s=k<t.ini?'na':t.m[k]==='pago'?'pg':t.m[k]==='desc'?'ds':k<NOW?'at':k===NOW?'ab':'fu';return `<i class="${s}" title="${m}: ${{na:'antes da entrada',pg:'paga',ds:'descontada no repasse',at:'atrasada',ab:'a pagar',fu:'a vencer'}[s]}"></i>`}).join('')}</span>`};

/* ---------- Cooperados: filtros por coluna ---------- */
const FL0=()=>({mat:'',n:'',com:'',posse:'',area:'',prod:'',caf:'',cota:'',lim:'',app:''});
ST.fl=FL0();
const AREAS=[['','Todas'],['a','Até 2 ha'],['b','2 a 5 ha'],['c','5 a 10 ha'],['d','Mais de 10 ha']];
const areaFx=(k,a)=>k==='a'?a<=2:k==='b'?a>2&&a<=5:k==='c'?a>5&&a<=10:k==='d'?a>10:true;
function coopFiltra(c){const f=ST.fl;
  return (!f.mat||c.mat.includes(f.mat.trim()))&&(!f.n||norm(c.n+' '+c.c).includes(norm(f.n.trim())))&&(!f.com||c.com===f.com)&&(!f.posse||c.posse===f.posse)
   &&areaFx(f.area,c.areaPl||0)&&(!f.prod||(f.prod==='__sem'?!c.prod.length:c.prod.includes(f.prod)))&&(!f.caf||(f.caf==='reg'?c.caf!=='ok':c.caf===f.caf))
   &&(!f.cota||(f.cota==='atr')===cotaAtrasada(c))&&(!f.lim||(f.lim==='perto')===(limUso(c)>.85))&&(!f.app||(f.app==='sim')===!!c.app)}
function coopFiltros(){
  const f=ST.fl,sel=(k,opts)=>`<select class="inp fi" aria-label="Filtrar" onchange="ST.fl.${k}=this.value;coopRows()">${opts.map(([v,t])=>`<option value="${esc(v)}" ${f[k]===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
  const txt=(k,ph)=>`<input class="inp fi" aria-label="Filtrar ${ph}" placeholder="${ph}" value="${esc(f[k])}" oninput="ST.fl.${k}=this.value;coopRows()">`;
  return `<tr class="frow"><th>${txt('mat','001')}</th><th>${txt('n','Nome ou propriedade')}</th><th>${sel('com',[['','Todas'],...COMUNIDADES.map(x=>[x,x])])}</th><th>${sel('posse',[['','Todas'],...POSSE])}</th>
   <th>${sel('area',AREAS)}</th><th>${sel('prod',[['','Todos'],['__sem','Sem produção'],...PRODUTOS.map(p=>[p.n,p.n])])}</th><th>${sel('caf',[['','Todas'],['ok','Ativa'],['vence','Vence em 60 dias'],['pend','Pendente'],['reg','A regularizar']])}</th>
   <th>${sel('cota',[['','Todas'],['dia','Em dia'],['atr','Atrasada']])}</th><th>${sel('lim',[['','Todos'],['perto','Perto do limite'],['ok','Com folga']])}</th><th>${sel('app',[['','Todos'],['sim','Ativo'],['nao','Sem acesso']])}</th></tr>`;
}
function coopFiltro(k,v){ST.fl=FL0();ST.fl[k]=v;render()}

/* ---------- Produção por produto: quem produz e quanto, editável ---------- */
function prodByProduct(){
  const p=pByN(ST.pp)||PRODUTOS[0], n=p.n, cs=COOP.filter(c=>PRODUCAO[c.mat]&&PRODUCAO[c.mat][n]), fora=COOP.filter(c=>!cs.includes(c));
  const mt=m=>sum(cs.map(c=>PRODUCAO[c.mat][n][m]));
  return `<section class="panel"><div class="toolbar">
    <div class="field" style="width:200px"><label for="pmSel">Ver por</label><select class="inp" id="pmSel" onchange="ST.pmode=this.value;render()"><option value="coop">Cooperado</option><option value="prod" selected>Produto</option></select></div>
    <div class="field" style="flex:1 1 260px;max-width:380px"><label for="ppSel">Produto</label><select class="inp" id="ppSel" onchange="ST.pp=this.value;render()">${PRODUTOS.map(x=>{const k=COOP.filter(c=>PRODUCAO[c.mat]&&PRODUCAO[c.mat][x.n]).length;return `<option value="${esc(x.n)}" ${x.n===n?'selected':''}>${esc(x.n)} · ${k} ${k===1?'cooperado':'cooperados'}</option>`}).join('')}</select></div>
    ${fora.length?`<div class="field" style="flex:1 1 260px;max-width:420px"><label for="ppAdd">Incluir cooperado</label><div style="display:flex;gap:8px"><select class="inp" id="ppAdd">${fora.map(c=>`<option value="${c.mat}">${c.mat} · ${esc(c.n)}</option>`).join('')}</select><button class="btn" type="button" onclick="addProd(document.getElementById('ppAdd').value,ST.pp||PRODUTOS[0].n)">Incluir</button></div></div>`:''}</div>
  <p class="sub" style="margin-top:14px">Quem produz ${esc(n.toLowerCase())} e quanto, mês a mês, em ${unPl(p.u)}. Edite direto na tabela.</p>
  ${cs.length?`<div class="tbl-wrap"><table class="qtbl"><thead><tr><th>Cooperado</th><th class="r">No ano</th>${MESES.map(m=>`<th class="r">${m}</th>`).join('')}<th></th></tr></thead><tbody>
  ${cs.map(c=>`<tr><td><button class="lnk" onclick="openCoop('${c.mat}')"><b>${c.mat} · ${esc(c.n)}</b></button><div class="small muted">${esc(c.com)}${c.caf==='pend'?' · CAF pendente':''}</div></td><td class="r num"><b id="ppt-${c.mat}">${fq(sum(PRODUCAO[c.mat][n]),p.u)}</b></td>
   ${PRODUCAO[c.mat][n].map((v,m)=>`<td><input class="inp qty" type="number" min="0" step="5" value="${v}" aria-label="${esc(c.n)}, ${MESES[m]}" oninput="setQP('${c.mat}',${m},this.value)"></td>`).join('')}
   <td><button class="btn sm" onclick="delProd('${c.mat}',ST.pp||PRODUTOS[0].n)" aria-label="Tirar ${esc(n)} de ${esc(c.n)}">Remover</button></td></tr>`).join('')}</tbody>
  <tfoot><tr><td>Total da cooperativa</td><td class="r num" id="ppT">${fq(sum(MESES.map((_,m)=>mt(m))),p.u)}</td>${MESES.map((_,m)=>`<td class="r num" id="ppm-${m}">${n0(mt(m))}</td>`).join('')}<td></td></tr></tfoot></table></div>`
  :`<div class="note">Nenhum cooperado tem ${esc(n.toLowerCase())} cadastrado. Use <b>Incluir cooperado</b>.</div>`}
  ${src('informado pelo cooperado ou pela equipe técnica · '+EX)}</section>`;
}
function setQP(mat,m,v){const n=(pByN(ST.pp)||PRODUTOS[0]).n,u=pByN(n).u;PRODUCAO[mat][n][m]=Math.max(0,parseInt(v,10)||0);
  const cs=COOP.filter(c=>PRODUCAO[c.mat]&&PRODUCAO[c.mat][n]),mt=k=>sum(cs.map(c=>PRODUCAO[c.mat][n][k])),set=(i,t)=>{const e=document.getElementById(i);if(e)e.textContent=t};
  set('ppt-'+mat,fq(sum(PRODUCAO[mat][n]),u));set('ppm-'+m,n0(mt(m)));set('ppT',fq(sum(MESES.map((_,k)=>mt(k))),u))}

/* ---------- Financeiro: cota-parte e compras coletivas ---------- */
function cotasPanel(){
  const L=COOP.map(c=>({c,x:cotaInfo(c)})).sort((a,b)=>b.x.late.length-a.x.late.length||a.c.mat.localeCompare(b.c.mat));
  const tot=k=>sum(L.map(r=>r.x[k])), atr=L.filter(r=>r.x.late.length);
  return `<div class="grid g4">
    <div class="panel kpi"><span class="l">Cota mensal</span><span class="v"><input class="inp qty" style="width:110px;font-size:20px" type="number" min="0" step="1" value="${CONF.cotaV}" aria-label="Valor da cota mensal em reais" onchange="CONF.cotaV=Math.max(0,+this.value||0);render()"></span><span class="d">por cooperado, vence todo dia 10</span></div>
    <div class="panel kpi"><span class="l">Recebido no ano</span><span class="v">${brl(tot('vPago'))}</span><span class="d">pago direto pelos cooperados</span></div>
    <div class="panel kpi"><span class="l">Descontado nos repasses</span><span class="v">${brl(tot('vDesc'))}</span><span class="d">retido do valor das entregas</span></div>
    <div class="panel kpi"><span class="l">Em atraso</span><span class="v">${brl(sum(atr.map(r=>r.x.late.length))*CONF.cotaV)}</span><span class="d">${atr.length} ${atr.length===1?'cooperado':'cooperados'} com cota atrasada</span></div></div>
  <section class="panel"><h2>Pagamento da cota por cooperado</h2><p class="sub">Cada quadrado é um mês. Registre o pagamento ou desconte do próximo repasse; o sistema quita o mês mais antigo em aberto.</p>
   <div class="legend small"><span><i class="cqk pg"></i>Paga</span><span><i class="cqk ds"></i>Descontada no repasse</span><span><i class="cqk at"></i>Atrasada</span><span><i class="cqk ab"></i>A pagar este mês</span><span><i class="cqk fu"></i>A vencer</span></div>
   <div class="tbl-wrap"><table><thead><tr><th>Cooperado</th><th>Jan a dez</th><th class="r">Valor no ano</th><th class="r">Pago</th><th class="r">Descontado</th><th class="r">Em aberto</th><th>Situação</th><th></th></tr></thead><tbody>
   ${L.map(({c,x})=>`<tr><td><b>${c.mat} · ${esc(c.n)}</b></td><td>${cotaStrip(c)}</td><td class="r num">${brl(x.ano)}</td><td class="r num">${brl(x.vPago)}</td><td class="r num">${brl(x.vDesc)}</td><td class="r num">${x.vAberto?`<b>${brl(x.vAberto)}</b>`:'–'}</td><td>${pill(cotaPill(c))}</td>
    <td><div class="btns" style="flex-wrap:nowrap"><button class="btn sm ${x.late.length?'pri':''}" onclick="cotaReg('${c.mat}','pago')">Registrar pagamento</button><button class="btn sm" onclick="cotaReg('${c.mat}','desc')">Descontar no repasse</button><button class="btn sm" onclick="cotaDesfaz('${c.mat}')" aria-label="Desfazer o último registro de ${esc(c.n)}">Desfazer</button></div></td></tr>`).join('')}
   </tbody></table></div>${src('registro da tesouraria · '+EX)}</section>`;
}
const PGTXT={'':['Em aberto','p-warn'],pago:['Pago','p-ok'],desc:['Descontado no repasse','p-brand']};
function comprasDevidas(){const R=[];COMPRAS.filter(c=>c.status==='definida').forEach(c=>{const o=c.orc[c.venc],v=cVol(c),fr=o.frete/Math.max(1,v);
  c.ad.forEach(a=>{const co=COOP.find(x=>x.mat===a.mat);if(co)R.push({c,a,co,o,val:a.q*(o.pr+fr)})})});return R}
function compraPg(cid,mat,modo){const c=COMPRAS.find(x=>x.id===cid),a=c.ad.find(x=>x.mat===mat);a.pg=modo;render()}
function comprasFinPanel(){
  const R=comprasDevidas(), ab=R.filter(r=>!r.a.pg), pend=COMPRAS.filter(c=>c.status!=='definida'&&c.ad.length);
  return `<div class="grid g4">
    <div class="panel kpi"><span class="l">A receber dos cooperados</span><span class="v">${brl(sum(ab.map(r=>r.val)))}</span><span class="d">${ab.length} ${ab.length===1?'pedido em aberto':'pedidos em aberto'}</span></div>
    <div class="panel kpi"><span class="l">Pago</span><span class="v">${brl(sum(R.filter(r=>r.a.pg==='pago').map(r=>r.val)))}</span><span class="d">direto pelos cooperados</span></div>
    <div class="panel kpi"><span class="l">Descontado nos repasses</span><span class="v">${brl(sum(R.filter(r=>r.a.pg==='desc').map(r=>r.val)))}</span><span class="d">retido do valor das entregas</span></div>
    <div class="panel kpi"><span class="l">Compras ainda sem valor</span><span class="v">${pend.length}</span><span class="d">coletando adesões ou sem fornecedor</span></div></div>
  <section class="panel"><h2>Quanto cada cooperado deve pagar</h2><p class="sub">Compras coletivas com fornecedor definido. Valor = quantidade pedida × preço do fornecedor + parte do frete.</p>
   ${R.length?`<div class="tbl-wrap"><table><thead><tr><th>Cooperado</th><th>Compra</th><th class="r">Pedido</th><th class="r">Valor</th><th>Situação</th><th></th></tr></thead><tbody>
   ${R.sort((a,b)=>(!!a.a.pg)-(!!b.a.pg)||a.co.mat.localeCompare(b.co.mat)).map(r=>`<tr><td><b>${r.co.mat} · ${esc(r.co.n)}</b></td><td><button class="lnk" onclick="openC('${r.c.id}')">${r.c.id} · ${esc(r.c.item)}</button><div class="small muted">${esc(r.o.f)} · pagamento ${esc(r.o.pag)}</div></td>
    <td class="r num">${fu(r.a.q,r.c.un)}</td><td class="r num"><b>${money(r.val)}</b></td><td>${pill(PGTXT[r.a.pg||''])}</td>
    <td><div class="btns" style="flex-wrap:nowrap">${r.a.pg?`<button class="btn sm" onclick="compraPg('${r.c.id}','${r.a.mat}','')">Desfazer</button>`:`<button class="btn sm pri" onclick="compraPg('${r.c.id}','${r.a.mat}','pago')">Registrar pagamento</button><button class="btn sm" onclick="compraPg('${r.c.id}','${r.a.mat}','desc')">Descontar no repasse</button>`}</div></td></tr>`).join('')}
   </tbody></table></div>`:'<div class="note">Nenhuma compra coletiva com fornecedor definido ainda.</div>'}</section>
  ${pend.length?`<section class="panel"><h2>Ainda sem valor definido</h2><p class="sub">O valor de cada cooperado sai quando o fornecedor for escolhido. Pelo preço de varejo, o teto seria:</p><div class="list">
   ${pend.map(c=>`<div class="li click" style="align-items:center;cursor:pointer" onclick="openC('${c.id}')"><div style="flex:1"><div class="t">${c.id} · ${esc(c.item)}</div><div class="s">${CSTATUS[cIdx(c.status)][1]} · ${c.ad.length} cooperados · ${fu(cVol(c),c.un)}</div></div><div class="r num"><b>até ${brl(cVol(c)*c.varejo)}</b></div></div>`).join('')}</div></section>`:''}
  ${src('rateio das compras coletivas · '+EX)}`;
}

/* ---------- Radar comercial: oportunidades com IA ---------- */
const OPCANAIS=['PNAE','PAA','Compra institucional','Varejo','Atacado e distribuidor','Restaurantes e food service','Feiras e eventos','Outro'];
const EX_OPS=[
 {titulo:'Chamadas públicas do PNAE para o 1º semestre',canal:'PNAE',prioridade:'alta',comprador:'Prefeituras e secretaria estadual de educação da região',produtos:['Banana prata','Alface crespa','Mandioca de mesa'],janela:'Editais costumam sair entre dezembro e março',por_que:'Pelo menos 30% do recurso do PNAE vai para a agricultura familiar, e temos sobra de banana e folhosas no início do ano.',como_acessar:'Acompanhar os sites e o diário oficial das prefeituras vizinhas; manter a documentação de habilitação em dia.',proximo_passo:'Listar as prefeituras num raio de 100 km e conferir os editais abertos.'},
 {titulo:'Compra institucional de hospitais e universidades',canal:'Compra institucional',prioridade:'média',comprador:'Hospitais públicos, universidades e quartéis com restaurante próprio',produtos:['Feijão carioca','Ovos caipira','Abóbora cabotiá'],janela:'Ano todo, com chamadas públicas próprias',por_que:'Órgãos federais e estaduais podem comprar da agricultura familiar sem licitação, por chamada pública.',como_acessar:'Procurar o setor de compras ou nutrição de cada órgão e perguntar sobre chamadas de compra institucional.',proximo_passo:'Ligar para dois órgãos da região e pedir o calendário de compras.'},
 {titulo:'Cestas de fim de ano para empresas',canal:'Feiras e eventos',prioridade:'média',comprador:'Empresas e sindicatos que dão cestas aos funcionários',produtos:['Mel','Polpa de fruta','Farinha de mandioca'],janela:'Pedidos fecham até a primeira quinzena de dezembro',por_que:'Produtos processados com origem na agricultura familiar têm apelo em presentes corporativos.',como_acessar:'Montar uma cesta modelo com preço por unidade e oferecer à associação comercial.',proximo_passo:'Definir 2 modelos de cesta e preço até a próxima semana.'},
];
Object.assign(ST,{opH:6,opBusy:false,opErr:''});
let opCtl=null;
function sobraJanela(h){const out={};for(let k=0;k<h;k++){const m=(NOW+k)%12,ano=2026+Math.floor((NOW+k)/12),fake={ano,aloc:{}};
  PRODUTOS.forEach(p=>{const q=sum(COOP.map(c=>avail(fake,c.mat,p.n,m)));if(q>0)(out[p.n]=out[p.n]||{p:p.n,u:p.u,pr:p.pr,ms:[]}).ms.push([MESES[m]+'/'+String(ano).slice(2),q])})}
  return Object.values(out).sort((a,b)=>sum(b.ms.map(x=>x[1]))*b.pr-sum(a.ms.map(x=>x[1]))*a.pr)}
async function buscarOps(){
  if(!SAMPLE||ST.opBusy) return;
  const sob=sobraJanela(ST.opH), regPNAE=COOP.filter(c=>c.caf!=='pend').length;
  const prompt=`Você assessora a área comercial de uma cooperativa da agricultura familiar no Brasil. Hoje é ${dataBR(HOJE.toISOString().slice(0,10))}.
Região de atuação: ${ST.aiReg}.
Cooperativa: ${COOP.length} cooperados, ${regPNAE} com CAF válida (podem vender ao PNAE e ao PAA).
Clientes atuais: ${[...new Set(VENDAS.map(v=>v.tipo+': '+v.cli))].slice(0,10).join('; ')}.
Produção ainda sem venda nos próximos ${ST.opH} meses (por mês) e preço de referência:
${sob.slice(0,12).map(x=>`- ${x.p} (${money(x.pr)} por ${unNome(x.u)}): ${x.ms.map(([m,q])=>m+' '+n0(q)+' '+x.u).join(', ')}`).join('\n')}

Tarefa: aponte até 6 oportunidades de venda concretas para essa produção nos próximos ${ST.opH} meses, da mais promissora para a menos. Considere programas públicos (PNAE, PAA e compra institucional), datas e safras do calendário, e compradores privados.
Regras: você não tem acesso à internet; use o que sabe sobre como esses mercados e programas funcionam. Não invente nomes de empresas, pessoas, números de edital, datas exatas de chamadas ou valores de recurso: quando algo depender de um edital ou de um comprador específico, diga onde a equipe deve conferir. Escreva em português do Brasil, frases curtas.
Responda só com um array JSON, sem texto antes ou depois, neste formato:
[{"titulo":"...","canal":"${OPCANAIS.join(' | ')}","prioridade":"alta | média | baixa","comprador":"tipo de comprador","produtos":["nomes exatamente como na lista acima"],"janela":"quando agir","por_que":"...","como_acessar":"passos práticos","proximo_passo":"uma ação para esta semana"}]`;
  opCtl=new AbortController();ST.opBusy=true;ST.opErr='';render();
  try{const r=await SAMPLE.json(prompt,{signal:opCtl.signal});const it=Array.isArray(r)?r.filter(o=>o&&o.titulo).slice(0,6):[];
    if(!it.length)ST.opErr='A resposta veio vazia. Tente de novo.';else{CONF.ops={at:new Date().toISOString(),h:ST.opH,itens:it};dbSchedule()}}
  catch(e){ST.opErr=aiErro(e&&e.code);if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e&&e.code))SAMPLE=null}
  finally{ST.opBusy=false;if(route()==='radar-comercial')render()}
}
function opsPanel(){
  const ia=!!SAMPLE, real=CONF.ops&&CONF.ops.itens&&CONF.ops.itens.length, L=real?CONF.ops.itens:(!ia&&ST.aiChecked?EX_OPS:[]);
  const pr={alta:'p-ok','média':'p-warn',media:'p-warn',baixa:''};
  return `<section class="panel"><div class="row"><h2>Oportunidades com IA</h2>${real?pill(['Busca de '+dataBR(CONF.ops.at.slice(0,10)),'p-brand']):L.length?pill(['Exemplo','']):''}</div>
   <p class="sub">A IA cruza a produção que ainda não tem venda com programas públicos, calendário e tipos de comprador, e sugere onde vender. Ela não navega na internet: confirme editais e prazos nos sites oficiais.</p>
   <div class="toolbar"><div class="field" style="flex:1 1 240px;max-width:360px"><label for="opReg">Região</label><input class="inp" id="opReg" value="${esc(ST.aiReg)}" oninput="ST.aiReg=this.value"></div>
    <div class="field"><label>Olhar os próximos</label><div class="filters" style="margin:0">${[3,6,12].map(h=>`<button class="chip ${ST.opH===h?'on':''}" aria-pressed="${ST.opH===h}" onclick="ST.opH=${h};render()">${h} meses</button>`).join('')}</div></div>
    ${ia?`<button class="btn pri" onclick="buscarOps()" ${ST.opBusy?'disabled':''}>${ST.opBusy?'Buscando…':real?'Buscar de novo':'Buscar oportunidades'}</button>${ST.opBusy?'<button class="btn" onclick="opCtl&&opCtl.abort()">Parar</button>':''}`:`<span class="small muted">${ST.aiChecked?'A busca com IA funciona com a página aberta no Claude, com a sua conta.':'Verificando se a IA está disponível…'}</span>`}</div>
   ${ST.opErr?`<p style="margin:12px 0 0">${pill([esc(ST.opErr),'p-bad'])}</p>`:''}${ST.opBusy?'<p class="small muted" style="margin-top:12px">A IA está analisando a produção e os mercados. Isso pode levar até um minuto.</p>':''}
   ${L.length?`<div class="cards" style="margin-top:16px">${L.map((o,i)=>`<div class="card"><div class="row"><h3>${esc(o.titulo)}</h3>${pill([esc(o.prioridade||'média'),pr[norm(o.prioridade||'')]||''])}</div>
    <div class="small">${pill([esc(o.canal||'Outro'),''])} ${esc(o.comprador||'')}</div><div class="small">${esc(o.por_que||'')}</div>
    <dl class="kv" style="grid-template-columns:minmax(0,1fr)"><dt>Produtos</dt><dd style="text-align:left;font-weight:400">${(o.produtos||[]).map(esc).join(', ')}</dd><dt>Quando</dt><dd style="text-align:left;font-weight:400">${esc(o.janela||'')}</dd><dt>Como acessar</dt><dd style="text-align:left;font-weight:400">${esc(o.como_acessar||'')}</dd><dt>Próximo passo</dt><dd style="text-align:left;font-weight:400">${esc(o.proximo_passo||'')}</dd></dl>
    <div class="btns"><button class="btn sm pri" onclick="opCotacao(${i})">Criar cotação</button><button class="btn sm" onclick="ST.novoP=true;ST.pTipo='${esc(tipoDe(o.comprador||''))}';render()">Cadastrar comprador</button></div></div>`).join('')}</div>`:''}</section>`;
}
function opCotacao(i){
  const o=((CONF.ops&&CONF.ops.itens&&CONF.ops.itens.length)?CONF.ops.itens:EX_OPS)[i], ps=[...new Set((o.produtos||[]).map(x=>(matchProd(x)||{}).n).filter(Boolean))];
  const prog=/pnae/i.test(o.canal)?'PNAE':/paa/i.test(o.canal)?'PAA':/institucional/i.test(o.canal)?'Institucional':'Privado';
  const d=ctNovoDraft({itens:[]},'','Cotação');Object.assign(d,{programa:prog,meses:ctMesesPadrao(prog,'',''),cli:'',obs:'Oportunidade sugerida pela IA: '+(o.titulo||''),
    itens:(ps.length?ps:[PRODUTOS[0].n]).map(n=>({nome:n,u:pByN(n).u,q:0,pr:pByN(n).pr,tot:0,map:n,novo:n,cat:'Outro'}))});
  ST.ct={fase:'revisar',forma:'Cotação',lida:'manual',d};ST.vsel=null;ST.keep=true;go('vendas');scrollTo(0,0);
}

/* ---------- Vendas: clientes ---------- */
const CLIENTES=[];
const CLICOLS=[['n','Nome'],['doc','CPF ou CNPJ'],['tipo','Tipo'],['resp','Responsável'],['email','E-mail'],['wa','WhatsApp'],['banco','Banco'],['ag','Agência'],['conta','Conta'],['end','Endereço'],['mun','Município']];
const CLITIPOS=['Prefeitura','Órgão público','Conab','Escola ou universidade','Supermercado','Restaurante','Atacado e distribuidor','Outro'];
function cliSeed(){const m=new Map();VENDAS.forEach(v=>{const k=norm(v.cli);if(!m.has(k))m.set(k,{n:v.cli,mun:v.mun==='não informado'?'':v.mun,tipo:/prefeitura/i.test(v.cli)?'Prefeitura':/conab/i.test(v.cli)?'Conab':/secretaria|fundo/i.test(v.cli)?'Órgão público':/restaurante/i.test(v.cli)?'Restaurante':/mercado/i.test(v.cli)?'Supermercado':'Outro'})});
  return [...m.values()].map((c,i)=>({id:'K'+pad3(i+1),doc:'',resp:'',email:'',wa:'',banco:'',ag:'',conta:'',end:'',...c}))}
CLIENTES.push(...cliSeed());
const soDig=s=>String(s||'').replace(/\D/g,'');
function docOk(s){const d=soDig(s);if(!d)return true;if(/^(\d)\1+$/.test(d))return false;
  const dv=(b,w)=>{const r=sum(b.split('').map((x,i)=>+x*w[i]))%11;return r<2?0:11-r};
  if(d.length===11){const w1=[10,9,8,7,6,5,4,3,2],w2=[11,...w1];return dv(d.slice(0,9),w1)===+d[9]&&dv(d.slice(0,10),w2)===+d[10]}
  if(d.length===14){const w1=[5,4,3,2,9,8,7,6,5,4,3,2],w2=[6,...w1];return dv(d.slice(0,12),w1)===+d[12]&&dv(d.slice(0,13),w2)===+d[13]}
  return false}
const docFmt=s=>{const d=soDig(s);return d.length===14?d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,'$1.$2.$3/$4-$5'):d.length===11?d.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/,'$1.$2.$3-$4'):String(s||'')};
const cliVendas=c=>VENDAS.filter(v=>norm(v.cli)===norm(c.n));
function cliGarante(nome,mun,tipo){if(!nome||CLIENTES.some(c=>norm(c.n)===norm(nome)))return;let k=CLIENTES.length+1,id;do{id='K'+pad3(k++)}while(CLIENTES.some(c=>c.id===id));
  CLIENTES.push({id,n:nome,doc:'',tipo:tipo==='PNAE'?'Prefeitura':tipo==='PAA'?'Conab':'Outro',resp:'',email:'',wa:'',banco:'',ag:'',conta:'',end:'',mun:mun||''})}
Object.assign(ST,{cq:'',cliEd:null,cimp:null,cliMsg:null});
const falta='<span class="muted">a preencher</span>';
V.clientes = () => {
  if(ST.cimp) return cliImpView();
  if(ST.cliEd) return cliForm();
  return ph('Vendas','Clientes','Quem compra da cooperativa: dados de contato, fiscais e bancários. As vendas usam este cadastro.',
    `<button class="btn pri" onclick="ST.cliEd='novo';ST.cf2=null;render();scrollTo(0,0)">Novo cliente</button><button class="btn" onclick="ST.cimp={fase:'upload'};ST.cliMsg=null;render();scrollTo(0,0)">Importar planilha</button><button class="btn" onclick="baixarClientes(false)">Exportar planilha</button>`)
  +(ST.cliMsg?`<div class="note row" style="align-items:center"><div>${pill(ST.cliMsg)}</div><button class="btn sm" onclick="ST.cliMsg=null;render()">Fechar</button></div>`:'')
  +`<div class="grid g4">
    <div class="panel kpi"><span class="l">Clientes</span><span class="v">${CLIENTES.length}</span><span class="d">${CLIENTES.filter(c=>cliVendas(c).length).length} com vendas</span></div>
    <div class="panel kpi"><span class="l">Sem CPF ou CNPJ</span><span class="v">${CLIENTES.filter(c=>!soDig(c.doc)).length}</span><span class="d">necessário para emitir NF-e</span></div>
    <div class="panel kpi"><span class="l">Sem contato</span><span class="v">${CLIENTES.filter(c=>!c.email&&!c.wa).length}</span><span class="d">sem e-mail nem WhatsApp</span></div>
    <div class="panel kpi"><span class="l">Sem dados bancários</span><span class="v">${CLIENTES.filter(c=>!c.banco||!c.conta).length}</span><span class="d">banco e conta</span></div></div>
  <section class="panel"><div class="toolbar"><div class="field" style="flex:1 1 260px;max-width:420px"><label for="cliQ">Buscar</label><input class="inp" id="cliQ" placeholder="Nome, CNPJ, responsável ou município" value="${esc(ST.cq)}" oninput="ST.cq=this.value;cliRows()"></div></div>
   <div class="tbl-wrap" style="margin-top:14px"><table><thead><tr><th>Cliente</th><th>Tipo</th><th>Responsável</th><th>Contato</th><th>Dados bancários</th><th>Endereço</th><th class="r">Vendas</th></tr></thead><tbody id="cliBody"></tbody></table></div><p class="src" id="cliCount"></p></section>`;
};
function cliRows(){
  const b=document.getElementById('cliBody');if(!b)return;const q=norm(ST.cq.trim()),qd=soDig(ST.cq);
  const L=CLIENTES.filter(c=>!q||norm([c.n,c.resp,c.mun,c.tipo].join(' ')).includes(q)||(qd.length>=3&&soDig(c.doc).includes(qd))).sort((a,b)=>a.n.localeCompare(b.n,'pt-BR'));
  b.innerHTML=L.map(c=>{const vs=cliVendas(c);return `<tr class="click" tabindex="0" onclick="ST.cliEd='${c.id}';ST.cf2=null;render();scrollTo(0,0)" onkeydown="if(event.key==='Enter'){ST.cliEd='${c.id}';ST.cf2=null;render()}">
   <td><b>${esc(c.n)}</b><div class="small muted">${c.doc?esc(docFmt(c.doc)):'CPF ou CNPJ a preencher'}</div></td><td>${esc(c.tipo||'Outro')}</td><td>${c.resp?esc(c.resp):falta}</td>
   <td class="small">${c.email||c.wa?[c.email&&esc(c.email),c.wa&&'WhatsApp '+esc(c.wa)].filter(Boolean).join('<br>'):falta}</td>
   <td class="small">${c.banco||c.conta?esc([c.banco,c.ag&&'ag. '+c.ag,c.conta&&'conta '+c.conta].filter(Boolean).join(' · ')):falta}</td>
   <td class="small">${c.end||c.mun?esc([c.end,c.mun].filter(Boolean).join(' · ')):falta}</td><td class="r num">${vs.length?`${vs.length} · ${brl(sum(vs.map(vTot)))}`:'–'}</td></tr>`}).join('')
   ||'<tr><td colspan="7" class="muted">Nenhum cliente encontrado.</td></tr>';
  const e=document.getElementById('cliCount');if(e)e.textContent=`Mostrando ${L.length} de ${CLIENTES.length} clientes · clique em uma linha para editar`;
}
function cliForm(){
  const c=ST.cliEd==='novo'?null:CLIENTES.find(x=>x.id===ST.cliEd), f=ST.cf2||(ST.cf2=c?{...c}:{n:'',doc:'',tipo:'Prefeitura',resp:'',email:'',wa:'',banco:'',ag:'',conta:'',end:'',mun:''});
  const inp=(k,lab,ph='',extra='')=>`<div class="field"><label for="cl_${k}">${lab}</label><input class="inp" id="cl_${k}" value="${esc(f[k]||'')}" placeholder="${ph}" oninput="ST.cf2.${k}=this.value" ${extra}></div>`;
  const vs=c?cliVendas(c):[];
  return ph('Vendas · clientes',c?esc(c.n):'Novo cliente',c?(vs.length?`${vs.length} ${vs.length===1?'venda':'vendas'} · ${brl(sum(vs.map(vTot)))}`:'Ainda sem vendas'):'Cadastre quem compra da cooperativa.')
  +`<form class="panel" onsubmit="return cliSalvar(event)" novalidate><h2 style="font-size:16px">Identificação</h2><div class="form" style="margin-top:10px">
    ${inp('n','Nome ou razão social')}${inp('doc','CPF ou CNPJ','00.000.000/0000-00','inputmode="numeric"')}
    <div class="field"><label for="cl_tipo">Tipo</label><select class="inp" id="cl_tipo" onchange="ST.cf2.tipo=this.value">${CLITIPOS.map(t=>`<option ${t===f.tipo?'selected':''}>${t}</option>`).join('')}</select></div>
    ${inp('resp','Responsável','Nome de quem compra')}</div>
   <h2 style="font-size:16px;margin-top:20px">Contato e endereço</h2><div class="form" style="margin-top:10px">
    ${inp('email','E-mail','','type="email"')}${inp('wa','WhatsApp','(00) 00000-0000','inputmode="tel"')}${inp('end','Endereço','Rua, número, bairro, CEP')}${inp('mun','Município')}</div>
   <h2 style="font-size:16px;margin-top:20px">Dados bancários</h2><div class="form" style="margin-top:10px">${inp('banco','Banco')}${inp('ag','Agência')}${inp('conta','Conta')}</div>
   <p class="small" id="clErr" role="alert" style="margin:12px 0 0"></p>
   <div class="btns" style="margin-top:14px"><button class="btn pri" type="submit">Salvar cliente</button><button class="btn" type="button" onclick="ST.cliEd=null;ST.cf2=null;render()">Cancelar</button>
    ${c&&!vs.length?`<button class="btn" type="button" onclick="cliExcluir('${c.id}',this)">Excluir cliente</button>`:''}</div></form>
  ${vs.length?`<section class="panel"><h2>Vendas deste cliente</h2><div class="list">${vs.map(v=>`<div class="li click" style="align-items:center;cursor:pointer" onclick="openV('${v.id}')"><div style="flex:1"><div class="t">${esc(v.ref)}</div><div class="s">${v.tipo} · ${v.forma} · ${per(v)}</div></div>${etapaPill(v)}<div class="r num" style="margin-left:12px"><b>${brl(vTot(v))}</b></div></div>`).join('')}</div></section>`:''}`;
}
function cliSalvar(e){
  e.preventDefault();const f=ST.cf2,err=t=>{document.getElementById('clErr').innerHTML=pill([t,'p-bad']);return false};
  f.n=sanNome(f.n);if(f.n.length<2)return err('Informe o nome ou a razão social');
  if(!docOk(f.doc))return err('CPF ou CNPJ inválido. Confira os números.');
  if(f.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()))return err('E-mail inválido');
  const dup=CLIENTES.find(c=>c.id!==ST.cliEd&&(norm(c.n)===norm(f.n)||(soDig(f.doc)&&soDig(c.doc)===soDig(f.doc))));if(dup)return err('Já existe um cliente com esse nome ou documento: '+dup.n);
  const rec={...f,doc:docFmt(f.doc),email:(f.email||'').trim()};['resp','wa','banco','ag','conta','end','mun'].forEach(k=>rec[k]=String(rec[k]||'').trim());
  if(ST.cliEd==='novo'){let k=CLIENTES.length+1,id;do{id='K'+pad3(k++)}while(CLIENTES.some(c=>c.id===id));CLIENTES.push({...rec,id})}
  else{const c=CLIENTES.find(x=>x.id===ST.cliEd),old=c.n;Object.assign(c,rec);if(norm(old)!==norm(c.n))VENDAS.forEach(v=>{if(norm(v.cli)===norm(old))v.cli=c.n})}
  ST.cliMsg=['Cliente '+rec.n+' salvo.','p-ok'];ST.cliEd=null;ST.cf2=null;render();scrollTo(0,0);return false;
}
function cliExcluir(id,btn){if(btn.dataset.ok){const i=CLIENTES.findIndex(c=>c.id===id);const n=CLIENTES[i].n;CLIENTES.splice(i,1);ST.cliMsg=['Cliente '+n+' excluído.',''];ST.cliEd=null;ST.cf2=null;render();return}
  btn.dataset.ok=1;btn.textContent='Confirmar exclusão';btn.classList.add('pri')}
async function salvarXlsx(nome,abas,msg){
  if(!DOWNLOADS) return msg('Nesta visualização não é possível baixar arquivos. Abra a página no Claude.','p-warn');
  try{const X=await xlsxLib(),wb=X.utils.book_new();abas.forEach(([n,aoa,w])=>{const ws=X.utils.aoa_to_sheet(aoa);if(w)ws['!cols']=w.map(x=>({wch:x}));X.utils.book_append_sheet(wb,ws,n)});
    await DOWNLOADS.save({filename:nome,data:new Blob([X.write(wb,{bookType:'xlsx',type:'array'})])});return true}
  catch(e){if(e&&e.code==='declined'){msg('Download cancelado.','');return false}
    msg(e&&e.code==='rate_limited'?'Já há um download aguardando confirmação.':(e&&e.message)||'Não foi possível gerar a planilha.','p-bad');return false}
}
async function baixarClientes(modelo){
  const msg=(t,c)=>{ST.cliMsg=[t,c];render()}, H=CLICOLS.map(x=>x[1]);
  const rows=modelo?[['Prefeitura de Exemplo','','Prefeitura','Nutricionista responsável','compras@exemplo.gov.br','(00) 00000-0000','Banco do Brasil','0000','00000-0','Rua Exemplo, 100, Centro','Sede']]:CLIENTES.map(c=>CLICOLS.map(([k])=>c[k]||''));
  if(await salvarXlsx(modelo?'agronexo-modelo-clientes.xlsx':`agronexo-clientes-${HOJE.toISOString().slice(0,10)}.xlsx`,[['Clientes',[H,...rows],[34,20,20,26,30,18,18,9,12,36,18]]],msg))msg(modelo?'Modelo baixado.':'Planilha baixada com '+CLIENTES.length+' clientes.','p-ok');
}
async function cliImpLer(inp){
  const f=inp.files&&inp.files[0];if(!f)return;ST.cimp={fase:'lendo',fileName:f.name};render();
  try{const X=await xlsxLib(),wb=X.read(new Uint8Array(await f.arrayBuffer()),{type:'array'}),R=[];
    wb.SheetNames.forEach(sn=>{const rows=X.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:'',raw:false});const hi=rows.slice(0,6).findIndex(r=>r.some(x=>/^(nome|razao)/.test(norm(String(x)))));if(hi<0)return;
      const h=rows[hi],ix={n:hdrIdx(h,x=>/^(nome|razao)/.test(x)),doc:hdrIdx(h,x=>/(cnpj|cpf)/.test(x)),tipo:hdrIdx(h,x=>x==='tipo'),resp:hdrIdx(h,x=>x.startsWith('respons')),email:hdrIdx(h,x=>/e-?mail/.test(x)),wa:hdrIdx(h,x=>/(whats|telefone|celular)/.test(x)),
        banco:hdrIdx(h,x=>x==='banco'),ag:hdrIdx(h,x=>x.startsWith('agencia')),conta:hdrIdx(h,x=>x.startsWith('conta')),end:hdrIdx(h,x=>x.startsWith('endere')),mun:hdrIdx(h,x=>x.startsWith('munic')||x==='cidade')};
      rows.slice(hi+1).forEach((r,k)=>{if(!r.some(x=>String(x).trim()))return;const o={aba:sn,line:hi+k+2};Object.entries(ix).forEach(([key,i])=>o[key]=i>=0?String(r[i]).trim():'');o.n=sanNome(o.n);R.push(o)})});
    if(!R.length)throw new Error('Não encontramos a coluna Nome. Use o modelo.');
    const pl={novos:[],atual:[],err:[],warn:[]};
    R.forEach(r=>{const ref=`${r.aba}, linha ${r.line}`;if(r.n.length<2){pl.err.push(ref+': falta o nome.');return}
      if(!docOk(r.doc)){pl.warn.push(`${ref}: CPF ou CNPJ de ${esc(r.n)} parece inválido (${esc(r.doc)}). Fica em branco; confira depois.`);r.doc=''}
      if(r.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email)){pl.warn.push(`${ref}: e-mail de ${esc(r.n)} inválido. Fica em branco.`);r.email=''}
      if(r.tipo&&!CLITIPOS.includes(r.tipo)){pl.warn.push(`${ref}: tipo "${esc(r.tipo)}" não está na lista; fica como Outro.`);r.tipo='Outro'}
      const alvo=CLIENTES.find(c=>(soDig(r.doc)&&soDig(c.doc)===soDig(r.doc))||norm(c.n)===norm(r.n));
      if([...pl.novos,...pl.atual].some(x=>norm(x.n)===norm(r.n))){pl.warn.push(`${ref}: ${esc(r.n)} aparece mais de uma vez; ficou a primeira linha.`);return}
      (alvo?pl.atual:pl.novos).push({...r,id:alvo&&alvo.id})});
    ST.cimp={fase:'revisar',fileName:f.name,pl};
  }catch(e){ST.cimp={fase:'upload',err:(e&&e.message)||'Não foi possível ler a planilha.'}}
  if(route()==='clientes')render();
}
function cliImpView(){
  const s=ST.cimp,head=ph('Vendas · clientes','Importar clientes','Cadastre ou atualize vários clientes de uma vez. Nada é gravado antes de você conferir.');
  if(s.fase==='lendo')return head+`<section class="panel"><p role="status" style="margin:0">Lendo ${esc(s.fileName)}…</p></section>`;
  if(s.fase==='upload')return head+`<section class="panel"><div class="field" style="max-width:520px"><label for="cliF">Planilha (.xlsx ou .csv)</label><input class="inp" id="cliF" type="file" accept=".xlsx,.xls,.csv" onchange="cliImpLer(this)"></div>
    ${s.err?`<p style="margin:12px 0 0">${pill([esc(s.err),'p-bad'])}</p>`:''}
    <div class="list" style="margin-top:16px"><div class="li"><div class="s">Colunas: ${CLICOLS.map(x=>x[1]).join(', ')}. Só o nome é obrigatório.</div></div><div class="li"><div class="s">Clientes que já existem são atualizados pelo CPF ou CNPJ, ou pelo nome. Campos vazios na planilha não apagam o que já está cadastrado.</div></div></div>
    ${ST.cliMsg?`<p style="margin:12px 0 0">${pill(ST.cliMsg)}</p>`:''}
    <div class="btns" style="margin-top:16px"><button class="btn" onclick="baixarClientes(true)">Baixar modelo</button><button class="btn" onclick="ST.cimp=null;render()">Cancelar</button></div></section>`;
  const pl=s.pl,ok=pl.novos.length+pl.atual.length;
  return head+`<div class="grid g4"><div class="panel kpi"><span class="l">Clientes novos</span><span class="v">${pl.novos.length}</span></div><div class="panel kpi"><span class="l">Atualizados</span><span class="v">${pl.atual.length}</span></div>
   <div class="panel kpi"><span class="l">Não importados</span><span class="v">${pl.err.length}</span></div><div class="panel kpi"><span class="l">Para conferir</span><span class="v">${pl.warn.length}</span></div></div>
  ${pl.err.length||pl.warn.length?`<section class="panel"><h2>Conferência</h2><div class="list" style="margin-top:8px">${pl.err.map(t=>`<div class="li"><div style="flex:1">${pill(['Erro','p-bad'])} ${t}</div></div>`).join('')}${pl.warn.map(t=>`<div class="li"><div style="flex:1">${pill(['Atenção','p-warn'])} ${t}</div></div>`).join('')}</div></section>`:''}
  ${ok?`<section class="panel"><h2>Clientes</h2><div class="tbl-wrap"><table><thead><tr><th>Nome</th><th>CPF ou CNPJ</th><th>Responsável</th><th>Contato</th><th>Banco</th><th></th></tr></thead><tbody>
   ${[...pl.novos.map(r=>[r,'Novo','p-ok']),...pl.atual.map(r=>[r,'Atualiza','p-brand'])].map(([r,t,k])=>`<tr><td><b>${esc(r.n)}</b></td><td>${esc(docFmt(r.doc))||'–'}</td><td>${esc(r.resp)||'–'}</td><td class="small">${esc([r.email,r.wa].filter(Boolean).join(' · '))||'–'}</td><td class="small">${esc([r.banco,r.ag,r.conta].filter(Boolean).join(' · '))||'–'}</td><td>${pill([t,k])}</td></tr>`).join('')}</tbody></table></div></section>`:''}
  <div class="btns"><button class="btn pri" onclick="cliImpAplicar()" ${ok?'':'disabled'}>Importar agora</button><button class="btn" onclick="ST.cimp={fase:'upload'};render()">Escolher outra planilha</button><button class="btn" onclick="ST.cimp=null;render()">Cancelar</button><span class="small muted" style="align-self:center">${esc(s.fileName)}</span></div>`;
}
function cliImpAplicar(){
  const pl=ST.cimp.pl,campos=CLICOLS.map(x=>x[0]);
  pl.atual.forEach(r=>{const c=CLIENTES.find(x=>x.id===r.id);campos.forEach(k=>{if(r[k])c[k]=k==='doc'?docFmt(r[k]):r[k]})});
  pl.novos.forEach(r=>{let k=CLIENTES.length+1,id;do{id='K'+pad3(k++)}while(CLIENTES.some(c=>c.id===id));const o={id};campos.forEach(f=>o[f]=f==='doc'?docFmt(r[f]):(r[f]||''));if(!o.tipo)o.tipo='Outro';CLIENTES.push(o)});
  ST.cimp=null;ST.cliMsg=[`Importação concluída: ${pl.novos.length} ${pl.novos.length===1?'cliente novo':'clientes novos'} e ${pl.atual.length} ${pl.atual.length===1?'atualizado':'atualizados'}.`,'p-ok'];render();scrollTo(0,0);dbSchedule();
}

/* ---------- Banco de dados: carrega ao abrir e salva cada mudança ---------- */
/* um documento por registro; a página guarda a última versão salva de cada um e só grava o que mudou */
const COLS={
  coops:()=>COOP.map(c=>[c.mat,{c,prod:PRODUCAO[c.mat]||{}}]),
  produtos:()=>PRODUTOS.map((p,i)=>[slug(p.n)||('p'+i),{...p,ord:i}]),
  vendas:()=>VENDAS.map(v=>[v.id,v]),
  compras:()=>COMPRAS.map(c=>[c.id,c]),
  docs:()=>DOCS.map(d=>[d.id,d]),
  avisos:()=>AVISOS.map(a=>[a.id,a]),
  prosp:()=>PROSP.map(p=>[p.id,p]),
  users:()=>USERS.map(u=>[u.id,u]),
  clientes:()=>CLIENTES.map(c=>[c.id,c]),
  conf:()=>[['main',{conf:CONF,perfis:PERFIS,habil:HABIL.map(h=>h.doc),radar:Object.fromEntries(RADAR.map(r=>[r.id,r.venda||null])),runs:RUNS}]],
};
let DB=null, DBW=true, DBOK=false, DBST='verificando', syncT=null, syncing=false, again=false;
const SNAP={};
const idNum=s=>parseInt(String(s).replace(/\D/g,''),10)||0;
const fill=(arr,items)=>arr.splice(0,arr.length,...items);
function dbApply(res){
  fill(COOP,[]);Object.keys(PRODUCAO).forEach(k=>delete PRODUCAO[k]);
  res.coops.sort((a,b)=>idNum(a[0])-idNum(b[0])).forEach(([id,d])=>{COOP.push(d.c);PRODUCAO[id]=d.prod||{}});
  if(res.produtos.length) fill(PRODUTOS,res.produtos.map(x=>x[1]).sort((a,b)=>(a.ord??0)-(b.ord??0)).map(p=>{const q={...p};delete q.ord;return q}));
  fill(VENDAS,res.vendas.map(x=>x[1]).sort((a,b)=>idNum(a.id)-idNum(b.id)));
  fill(COMPRAS,res.compras.map(x=>x[1]).sort((a,b)=>idNum(a.id)-idNum(b.id)));
  fill(DOCS,res.docs.map(x=>x[1]).sort((a,b)=>idNum(a.id)-idNum(b.id)));
  fill(AVISOS,res.avisos.map(x=>x[1]).sort((a,b)=>a.data<b.data?1:a.data>b.data?-1:idNum(b.id)-idNum(a.id)));
  fill(PROSP,res.prosp.map(x=>x[1]).sort((a,b)=>idNum(a.id)-idNum(b.id)));
  fill(USERS,res.users.map(x=>x[1]).sort((a,b)=>idNum(a.id)-idNum(b.id)));
  COOP.forEach(coopDefaults);
  fill(CLIENTES,res.clientes.length?res.clientes.map(x=>x[1]).sort((a,b)=>idNum(a.id)-idNum(b.id)):cliSeed());
  const m=res.conf.find(x=>x[0]==='main');
  if(m){const c=m[1];
    if(c.conf) Object.assign(CONF,c.conf);
    if(c.perfis){Object.keys(PERFIS).forEach(k=>delete PERFIS[k]);Object.assign(PERFIS,c.perfis)}
    if(Array.isArray(c.habil)) c.habil.forEach((d,i)=>{if(HABIL[i])HABIL[i].doc=d});
    if(c.radar) RADAR.forEach(r=>{if(r.id in c.radar)r.venda=c.radar[r.id]});
    if(Array.isArray(c.runs)) fill(RUNS,c.runs);}
}
function dbMark(){Object.keys(SNAP).forEach(k=>delete SNAP[k]);Object.entries(COLS).forEach(([k,f])=>f().forEach(([id,o])=>{SNAP[k+'/'+id]=JSON.stringify(o)}))}
function dbStatus(){
  const el=document.getElementById('dbSt');if(!el)return;
  const M={verificando:['Conectando…',''],carregando:['Carregando dados…',''],salvo:['Tudo salvo','p-ok'],salvando:['Salvando…','p-brand'],
    leitura:['Só leitura: mudanças não são salvas','p-warn'],local:['Sem banco: nada é salvo','p-warn'],vazio:['Banco vazio: mostrando exemplos','p-warn'],erro:['Não foi possível salvar','p-bad']};
  const [t,c]=M[DBST]||M.local; el.className='pill '+c; el.textContent=t;
}
async function dbInit(){
  await 0;
  try{DB=window.claude&&window.claude.use?await window.claude.use('db'):null}catch(e){DB=null}
  if(!DB){DBST='local';dbStatus();return}
  try{const u=await window.claude.use('user');const can=u&&u.can?await u.can('data.write'):null;if(can===false)DBW=false}catch(e){}
  DBST='carregando';dbStatus();
  try{
    const res={};
    for(const k of Object.keys(COLS)){const qs=await DB.collection(k).limit(1000).get();res[k]=qs.docs.filter(d=>d.exists).map(d=>[d.id,JSON.parse(JSON.stringify(d.data()))])}
    if(!res.conf.length){DBST='vazio';dbStatus();return}
    dbApply(res);dbMark();DBOK=true;DBST=DBW?'salvo':'leitura';
  }catch(e){DBST='erro'}
  dbStatus();render();
}
function dbSchedule(){if(!DBOK||!DBW)return;clearTimeout(syncT);syncT=setTimeout(dbSync,700)}
async function dbSync(){
  if(!DBOK||!DBW)return;
  if(syncing){again=true;return}
  syncing=true;DBST='salvando';dbStatus();
  try{
    const seen=new Set();
    for(const [k,f] of Object.entries(COLS)) for(const [id,o] of f()){
      const key=k+'/'+id, j=JSON.stringify(o); seen.add(key);
      if(SNAP[key]!==j){await DB.collection(k).doc(id).set(JSON.parse(j));SNAP[key]=j}
    }
    for(const key of Object.keys(SNAP)) if(!seen.has(key)){const [k,id]=key.split('/');await DB.collection(k).doc(id).delete();delete SNAP[key]}
    DBST='salvo';
  }catch(e){if(e&&e.code==='invalid_argument'){DBW=false;DBST='leitura'}else if(e&&e.code==='revoked'){DBOK=false;DBST='local'}else{DBST='erro'}}
  syncing=false;dbStatus();if(again){again=false;dbSchedule()}
}
['input','change','click','submit'].forEach(t=>document.addEventListener(t,dbSchedule));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&syncT){clearTimeout(syncT);dbSync()}});
dbInit();

/* ---------- estrutura ---------- */
function nav(){
  const cur=route();
  document.getElementById('nav').innerHTML=MODULES.map(m=>`<div>${m.g?`<div class="grp-h">${m.g}</div>`:''}${m.items.map(it=>`<a href="#${it.id}" class="${it.id===cur?'on':''}">${svg(it.i)}<span>${it.l}</span>${(c=>c?`<span class="cnt">${c}</span>`:'')(CNT[it.id]?CNT[it.id]():it.c)}</a>`).join('')}</div>`).join('');
}
function route(){const h=location.hash.slice(1);return FLAT.some(x=>x.id===h)?h:'cooperados'}
function render(){
  const r=route(), it=FLAT.find(x=>x.id===r);
  document.getElementById('crumb').innerHTML=(it.g?`${it.g} / `:'')+`<b>${it.l}</b>`;
  const [band,rest]=V[r]().split('<!--/band-->');
  document.getElementById('view').innerHTML=band+`<div class="body">${rest}<p class="example">Protótipo com dados de exemplo · Agronexo, uma iniciativa do Instituto Meio</p></div>`;
  nav();dbStatus();
  if(r==='cooperados') coopRows();
  if(r==='clientes'&&!ST.cliEd&&!ST.cimp) cliRows();
}
function go(id){location.hash=id}
window.addEventListener('hashchange',()=>{if(!ST.keep){ST.sel=null;ST.novo=false;ST.novoProd=false;ST.vsel=null;ST.novaV=false;ST.cliEd=null;ST.cf2=null;ST.cimp=null;ST.imp=null;ST.expMsg=null;ST.ct=null;ST.fc=null;ST.csel=null;ST.novaC=false;ST.novoOrc=false;ST.rsel=null;ST.novoP=false}ST.keep=false;render();document.getElementById('app').classList.remove('open');scrollTo(0,0)});
document.getElementById('menuBtn').onclick=()=>document.getElementById('app').classList.toggle('open');
document.getElementById('scrim').onclick=()=>document.getElementById('app').classList.remove('open');
render();
