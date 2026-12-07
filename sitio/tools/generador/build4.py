import json,base64,re
m=json.load(open('map2.json'))
import base64 as _b
def du2(k):
    return 'data:image/png;base64,'+_b.b64encode(open('brand/'+k+'.png','rb').read()).decode()
VSVG=open('brand/victron.svg').read().split('<title>Victron Energy</title>')[1].split('</svg>')[0]
import os,shutil
SITE=os.environ.get('SITE')=='1'
def du(n):
    if SITE:
        os.makedirs('site-out/img',exist_ok=True);shutil.copy('img/'+n,'site-out/img/'+n);return '/img/'+n
    return 'data:image/jpeg;base64,'+base64.b64encode(open('img/'+n,'rb').read()).decode()
def dp(n): return 'data:image/png;base64,'+base64.b64encode(open('brand/'+n,'rb').read()).decode()
IMG={k:du(k+'.jpg') for k in ['costa','casa-solar','costa-ancha','monte','hero','hero-mx','rancho','case-sumerca','case-kimball','case-huizache','case-batta','v-bcs1','v-bcs2','bcs3','bcs4','v-crew','v-gan','v-cedis','v-tienda','v-maq','v-hosp','v-torre','v-res']}
BR={k:dp(k+'.png') for k in ['wordmark-white','bolt']}
W,H=m['W'],m['H']
cabos=m['cabos']
PLACES={'cabos':cabos,'mx':tuple(m['cities']['torreon'])}
LG={k:du2(k+'-w') for k in ['pylontech','fronius','solis','hoymiles','solark']}
LG['victron']='data:image/svg+xml;base64,'+_b.b64encode(open('brand/victron-full-w.svg','rb').read()).decode()
BS=set(m['bcsdots']);BJ=set(m['bajadots'])
dots=''.join(f'<circle cx="{x}" cy="{y}" r="2.1" class="d{" b" if i in BS else ""}{" j" if i in BJ else ""}" data-x="{x}" data-y="{y}"/>' for i,(x,y) in enumerate(m['dots']))
LEFT={'cabos'}
LY={}
pins=''.join(f'<g class="pin" data-r="{k}" transform="translate({x:.1f} {y:.1f})" tabindex="0" role="button"><circle class="ring r1" r="9"/><circle class="ring r2" r="9"/><circle class="core" r="5"/><image class="bolt" href="__BOLT__" x="-8" y="-12" width="16" height="23"/><text class="lbl" x="{ -13 if k in LEFT else 11}" y="{LY.get(k,4)}" text-anchor="{ 'end' if k in LEFT else 'start'}" data-lbl="{k}"></text></g>' for k,(x,y) in PLACES.items())
MAP=f'<svg id="map" viewBox="-10 -10 {W+20} {H+20}" aria-label="Mapa de México"><g id="mx">{dots}</g><g id="pins">{pins}</g></svg>'
CSS=open('base.css').read()
CSS+=r'''
#app{min-height:100vh}
.stage{display:grid;grid-template-columns:1fr 1.3fr;gap:36px;align-items:center;padding:34px 0 20px;min-height:calc(100vh - 64px)}
.stage.picked{min-height:auto;padding-top:26px}
.car{position:relative;overflow:hidden;margin-top:28px;border-radius:18px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}.car .trk{display:flex;gap:12px;width:max-content;animation:mq 60s linear infinite}.car:hover .trk{animation-play-state:paused}@keyframes mq{to{transform:translateX(-50%)}}.car .sl{position:relative;flex:none;width:300px;height:190px;border-radius:16px;background-size:cover;background-position:center;display:flex;align-items:flex-end;padding:12px 14px;overflow:hidden;transition:transform .3s}.car .sl:hover{transform:scale(1.03)}.car .sl::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(38,49,65,.85),transparent 55%)}.car .sl span{position:relative;z-index:1;color:#fff;font:700 12px 'Nunito Sans',system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase}.nodeb{cursor:pointer}.nodeb:hover .nd{stroke:#e9ad5b;stroke-width:1.5}.wai{width:20px;height:20px;fill:currentColor;vertical-align:-4px;margin-right:8px}.heroimg{position:absolute;inset:0;z-index:0;background:linear-gradient(90deg,#2c3a50 0%,rgba(44,58,80,.85) 35%,rgba(44,58,80,.15) 100%),var(--h,url(__HERO__)) center right/cover no-repeat;display:none}.heroimg.on{display:block}
.stagewrap{position:relative}.stagewrap>.wrap{position:relative;z-index:1}
.stage h1{font-size:clamp(40px,5.2vw,78px);margin:12px 0 16px}.stage h1 em{font-style:normal;color:var(--amber)}
.stage p.sub{color:#d3dbe5;max-width:480px;font-size:18px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}
.chips button{padding:11px 20px;border-radius:99px;border:1px solid rgba(255,255,255,.28);background:transparent;color:#fff;font:700 14px 'Nunito Sans',system-ui,sans-serif;cursor:pointer;transition:.2s}
.chips button:hover{border-color:var(--amber)}.chips button.on{background:var(--amber);color:#263141;border-color:var(--amber)}
.places{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}
.places button{padding:9px 16px;border-radius:99px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:#e6ecf2;font:700 13px 'Nunito Sans',system-ui,sans-serif;cursor:pointer}
.places button.on,.places button:hover{border-color:var(--amber);color:var(--amber)}
.hint{display:inline-flex;align-items:center;gap:10px;margin-top:26px;color:var(--amber);font:700 13px 'Nunito Sans',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.hint i{width:26px;height:2px;background:var(--amber);display:inline-block;animation:nudge 1.4s infinite}
@keyframes nudge{50%{transform:translateX(8px)}}
.pin{cursor:pointer}.pin .core{fill:rgba(233,173,91,.35)}.pin .bolt{opacity:0;transition:.3s}.pin .ring{stroke:var(--amber);fill:none;stroke-width:1.4;animation:none;opacity:.5;transform-origin:center;transform-box:fill-box}.pin .r2{animation-delay:1.2s}
.pin .lbl{fill:#e6ecf2;font:700 10px 'Nunito Sans',system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase}
.pin.on .bolt{opacity:1}.pin.on .core{fill:rgba(233,173,91,.0)}.pin.on .lbl{fill:#fff;paint-order:stroke;stroke:#2c3a50;stroke-width:3.5px;stroke-linejoin:round}.pin:hover .core{fill:var(--amber)}
.d.hl{fill:var(--amber);opacity:1;r:3.3px;transition:r .3s,fill .3s}.d.hl2{fill:#e9ad5b88}
.d{transition:fill .5s}
#out{display:none}#out.on{display:block}
.who{display:flex;gap:12px;align-items:center;margin-top:14px}.who .mono{color:var(--amber)}
.live2{margin-top:6px}
.ctaBar{position:sticky;bottom:64px;z-index:15}
.fade{animation:in .5s ease}
.bigmap{max-width:760px;margin-left:auto}
#waf .wal{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .25s,margin .25s}#waf:hover .wal{max-width:120px;margin-left:8px}#waf .wai{margin:0}@media(max-width:900px){#hcta{display:none}}
.rv{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s ease}.rv.in{opacity:1;transform:none}.mc{display:grid;grid-template-columns:1fr 1.1fr;gap:48px;align-items:center}.mc .box{border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:28px 30px;background:rgba(255,255,255,.05)}.mc input[type=range]{width:100%;accent-color:#e9ad5b;margin:8px 0 6px}.mcb{height:12px;border-radius:6px;background:rgba(255,255,255,.12);margin-top:8px;overflow:hidden}.mcb i{display:block;height:100%;background:#e9ad5b;border-radius:6px}@media(max-width:900px){.mc{grid-template-columns:1fr;gap:24px}}
.hd nav{margin-left:auto;margin-right:26px}.hd nav a{color:#e6ecf2;font:700 13px 'Nunito Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;padding:8px 2px;border-bottom:2px solid transparent}.hd nav a:hover{border-color:var(--amber)}
.stage.picked .bigmap{display:none}#scene{display:none}.stage.picked #scene{display:block}
.tabs{display:flex;gap:8px;margin-bottom:14px}.tabs button{background:transparent;border:1px solid rgba(255,255,255,.22);color:#e6ecf2;border-radius:999px;padding:9px 18px;font:700 13px 'Nunito Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}.tabs button.on{background:var(--amber);border-color:var(--amber);color:#1f2a3a}
.pane{display:none}.pane.on{display:block;animation:in .5s ease}
.cutL,.okL{transition:opacity .2s}.cut .okL{opacity:0}.okL{opacity:1}.cutL{opacity:0}.cut .cutL{opacity:1}
.cut .gl{opacity:0}.gl{transition:opacity .5s}
.bulb{fill:#e9ad5b;filter:drop-shadow(0 0 8px #e9ad5b)}
.big{font:400 54px 'Contrail One',Impact,sans-serif;color:#fff;line-height:1}.big small{font:700 13px 'Nunito Sans',sans-serif;color:#b9c4d2;letter-spacing:.1em;margin-left:8px}
.brow{margin:14px 0}.brow .sb{height:44px;border-radius:12px;display:flex;align-items:center;padding:0 16px;font:700 15px 'Nunito Sans',sans-serif;color:#fff;transition:width 1.4s cubic-bezier(.2,.8,.2,1)}
.brow .lab{font:700 12px 'Nunito Sans',sans-serif;letter-spacing:.12em;color:#b9c4d2;text-transform:uppercase;margin-bottom:6px}
.chart path.ln{fill:none;stroke:#e9ad5b;stroke-width:3.5;stroke-linecap:round;stroke-dasharray:700;stroke-dashoffset:700}.pane.on .chart path.ln{animation:draw 2.4s .2s forwards}@keyframes draw{to{stroke-dashoffset:0}}
.pane.on .pt{animation:in 1s 2.4s both}
'''
HTML='''<!DOCTYPE html><html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mega Energías: maqueta dinámica con mapa</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Contrail+One&family=Nunito+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>.step h4{font-size:24px}'''+CSS+'''</style></head><body>
<header class="hd"><div class="wrap"><img class="logo" alt="MEGA Energía Solar" src="__WMW__"><nav id="nav"></nav><a class="btn p" id="hcta" style="padding:9px 18px;font-size:13px;margin-right:12px"></a><span class="lsw" role="group"><button data-l="es">ES</button><button data-l="en">EN</button></span></div></header>
<main id="app">
 <section class="hero" style="padding:0;position:relative;overflow:hidden"><div class="heroimg" id="heroimg"></div><div class="wrap" style="position:relative;z-index:1">
  <div class="stage" id="stage">
   <div id="txt"></div>
   <div class="bigmap">__MAP__<div class="mapnote mono" id="mnote"></div></div><div id="scene"></div>
  </div>
 </div></section>
 <div id="out"></div><div id="out2"></div>
</main>
<footer class="foot"><div class="wrap"><div><img alt="MEGA" src="__WMW__" style="height:44px"><span class="disp" style="color:#e9ad5b;letter-spacing:.34em;font-size:13px;display:block;margin:6px 0 0 3px">ENERGÍA SOLAR</span></div><p id="ft"></p></div></footer>
<script>
const WAS={cabos:'14357140712',mx:'528714576162'}, WAT={cabos:'+1 (435) 714 0712',mx:'(871) 457 6162'}, CALC='https://calculadora-mega-energias.vercel.app';
const IMG={'bcs3':'__BCS3__','bcs4':'__BCS4__','v-bcs1':'__V_V_BCS1__','v-bcs2':'__V_V_BCS2__','v-crew':'__V_V_CREW__','v-gan':'__V_V_GAN__','v-cedis':'__V_V_CEDIS__','v-tienda':'__V_V_TIENDA__','v-maq':'__V_V_MAQ__','v-hosp':'__V_V_HOSP__','v-torre':'__V_V_TORRE__','v-res':'__V_V_RES__',hero:'__HERO__',hmx:'__HMX__',rancho:'__RAN__',csu:'__CSU__',cki:'__CKI__',chu:'__CHU__',cba:'__CBA__',casa:'__CASA__',monte:'__MONTE__',costa:'__COSTA__',ancha:'__ANCHA__'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let LANG=window.__LANG||(()=>{let l=null;try{l=localStorage.getItem('mega_lang')}catch(e){}return l||((navigator.language||'es').toLowerCase().startsWith('en')?'en':'es')})();
let REG=null,SEG=null;
const L=o=>o&&typeof o==='object'?(o[LANG]??o.es):o;
const CABOXY=[%CX%,%CY%];
const REGS={
 cabos:{n:{es:'Baja California Sur',en:'Baja California Sur'},ps:{es:'Equipo local en San José del Cabo',en:'Local team in San José del Cabo'},cabo:true},
 mx:{n:{es:'Interior del país',en:'Mainland Mexico'},ps:{es:'Proyectos en todo el país',en:'Projects nationwide'}}};
const SEGS={sinred:{es:'Sin red (off grid)',en:'Off grid'},casa:{es:'Casa',en:'Home'},negocio:{es:'Negocio',en:'Business'},bodega:{es:'Bodega o industria',en:'Warehouse or industry'}};
const defSeg=()=>(LANG==='en'&&REG!=='mx')?'sinred':'casa';
// headlines: [region type][segment]
const H={
 cabo:{casa:{es:'Que se vaya la luz <em>ya no es</em> tu problema.',en:'Power outages <em>are no longer</em> your problem.'},
       negocio:{es:'Que tu negocio <em>no pare</em> cuando falla la red.',en:'Keep your business <em>running</em> when the grid fails.'},
       bodega:{es:'Tu techo ya es un activo. <em>Hazlo producir</em>.',en:'Your roof is already an asset. <em>Put it to work</em>.'},
       sinred:{es:'Luz <em>donde CFE no llega</em>.',en:'Power <em>where CFE doesn\\'t reach</em>.'}},
 mx:{casa:{es:'Tu recibo de luz <em>no tiene que mandar</em>.',en:'Your power bill <em>doesn\\'t have to be the boss</em>.'},
     negocio:{es:'Tu luz es un costo fijo que <em>sí se puede bajar</em>.',en:'Your power is a fixed cost <em>you can cut</em>.'},
     bodega:{es:'Tu techo ya es un activo. <em>Hazlo producir</em>.',en:'Your roof is already an asset. <em>Put it to work</em>.'},
     sinred:{es:'Rancho, pozo o nave <em>sin depender de la red</em>.',en:'Ranch, well or site <em>without relying on the grid</em>.'}}};
const SUB={
 cabo:{casa:{es:'Baterías y paneles diseñados para Los Cabos. Tu casa sigue prendida y tú ves todo desde el celular.',en:'Batteries and panels designed for Los Cabos. Your home stays on and you see it all from your phone.'},
       negocio:{es:'Restaurante, hotel boutique o taller: respaldo con baterías y paneles para que la operación no se detenga.',en:'Restaurant, boutique hotel or shop: battery backup and panels so operations never stop.'},
       bodega:{es:'Naves y bodegas con techo grande: estudio técnico, ingeniería y respaldo.',en:'Large-roof buildings and warehouses: technical study, engineering and backup.'},
       sinred:{es:'Sistemas sin red para casa, rancho, bombeo y obra en Los Cabos.',en:'Off grid systems for homes, ranches, pumping and construction in Los Cabos.'}},
 mx:{casa:{es:'Si tu consumo cae en tarifa alta, cada kWh pesa. Calcula en 2 minutos cuánto bajarías con paneles y si te conviene agregar baterías.',en:'If your usage lands in a high tariff, every kWh counts. Find out in 2 minutes how much panels would cut and whether batteries make sense.'},
     negocio:{es:'Comercios, restaurantes, ranchos y talleres. Un sistema que se paga solo, con estudio de tu consumo y retorno claro.',en:'Shops, restaurants, ranches and workshops. A system that pays for itself, with a usage study and a clear return.'},
     bodega:{es:'Naves, bodegas y cadenas de frío con consumo alto. Estudio técnico, ingeniería y respaldo para que tu operación no dependa de la red.',en:'Industrial buildings, warehouses and cold chains with high usage. Technical study, engineering and backup so your operation doesn\\'t depend on the grid.'},
     sinred:{es:'Sistemas sin red para ranchos, bombeo y sitios remotos.',en:'Off grid systems for ranches, pumping and remote sites.'}}};
const CARDS={
 casa:[[{es:'Recibo alto',en:'High bill'},{es:'Paneles dimensionados a tu consumo real, no a lo que cabe en el techo.',en:'Panels sized to your real usage, not to whatever fits on the roof.'}],[{es:'Cortes de luz',en:'Power cuts'},{es:'Baterías para que el refri, el internet y la bomba no dependan de la red.',en:'Batteries so the fridge, internet and pump don\\'t depend on the grid.'}],[{es:'Trámites',en:'Paperwork'},{es:'Nos encargamos del medidor y los permisos con CFE.',en:'We handle the meter and the CFE permits.'}]],
 negocio:[[{es:'Retorno claro',en:'Clear return'},{es:'Te mostramos cuánto ahorras y en cuánto tiempo se paga, antes de que firmes.',en:'We show what you save and how long it takes to pay off, before you sign.'}],[{es:'Cero paros',en:'No downtime'},{es:'Respaldo con baterías para que tu operación no se detenga cuando falla la red.',en:'Battery backup so your operation doesn\\'t stop when the grid fails.'}],[{es:'Un solo responsable',en:'One accountable team'},{es:'Diseño, instalación, trámites y mantenimiento con la misma gente.',en:'Design, installation, paperwork and maintenance with the same people.'}]],
 bodega:[[{es:'Techo a producción',en:'Roof to production'},{es:'Revisamos estructura, superficie y orientación para sacarle el máximo.',en:'We review structure, surface and orientation to get the most from it.'}],[{es:'Cadena de frío protegida',en:'Protected cold chain'},{es:'Almacenamiento para cargas críticas: refrigeración, cómputo, controles.',en:'Storage for critical loads: refrigeration, computing, controls.'}],[{es:'Llave en mano',en:'Turnkey'},{es:'Ingeniería, instalación, interconexión y monitoreo, con una sola firma.',en:'Engineering, installation, interconnection and monitoring, from one firm.'}]],
 sinred:[[{es:'Luz propia',en:'Your own power'},{es:'Paneles y baterías dimensionados a lo que de verdad consumes.',en:'Panels and batteries sized to what you actually use.'}],[{es:'Para donde sea',en:'Anywhere'},{es:'Casa, rancho, bombeo, obra o bodega remota.',en:'Home, ranch, pumping, construction or remote warehouse.'}],[{es:'Lo ves funcionar',en:'Watch it work'},{es:'Monitoreo en tu celular para saber cómo va sin ir al sitio.',en:'Phone monitoring so you know how it\\'s doing without visiting.'}]]};
const CABOEXTRA={casa:[{es:'Vivo aquí o es casa de descanso',en:'I live here or it\\'s a vacation home'},{es:'Monitoreo desde donde estés y respaldo para que nada se eche a perder cuando no hay nadie.',en:'Monitor from anywhere, with backup so nothing spoils when nobody\\'s home.'}]};
const FORMSEL={casa:[{es:'Casa',en:'Home'},{es:'Casa con alberca o clima pesado',en:'Home with pool or heavy AC use'},{es:'Departamento o fraccionamiento',en:'Apartment or gated community'}],
 negocio:[{es:'Comercio o restaurante',en:'Shop or restaurant'},{es:'Rancho o agrícola',en:'Ranch or agriculture'},{es:'Taller o industria ligera',en:'Workshop or light industry'},{es:'Otro',en:'Other'}],
 bodega:[{es:'Bodega o CEDIS',en:'Warehouse or distribution center'},{es:'Cadena de frío',en:'Cold chain'},{es:'Industria o maquila',en:'Industry or maquiladora'},{es:'Otro',en:'Other'}],
 sinred:[{es:'Casa o rancho',en:'Home or ranch'},{es:'Bombeo o pozo',en:'Pumping or well'},{es:'Obra o sitio remoto',en:'Construction or remote site'}]};
const T={
 all:{es:'Instalamos en todo México, pero cada proyecto funciona distinto según la zona.',en:'We install all across Mexico, but projects work differently depending on where.'},
 where:{es:'¿Dónde está',en:'Where is'},where2:{es:'tu <em>proyecto</em>?',en:'your <em>project</em>?'},
 pick:{es:'Toca tu lugar en el mapa y te mostramos lo que sí te sirve. Un sistema en Los Cabos no se piensa igual que uno en Torreón.',en:'Tap your place on the map and we\\'ll show what fits. A system in Los Cabos isn\\'t designed like one in Torreón.'},
 hint:{es:'Elige en el mapa',en:'Pick on the map'},ptitle:{es:'O elige de la lista',en:'Or pick from the list'},
 what:{es:'¿Qué necesitas?',en:'What do you need?'},
 hcta:{es:'Calcula tu sistema',en:'Size your system'},sub:{es:'Paneles, baterías y respaldo para tu casa o negocio. Local en San José del Cabo y Torreón.',en:'Panels, batteries and backup for your home or business. Local to San José del Cabo and Torreón.'},tl:{es:'Respuesta a fallas en 24 h · Victron · Sol-Ark · Pylontech · Solis · Hoymiles · Fronius',en:'24 h fault response · Victron · Sol-Ark · Pylontech · Solis · Hoymiles · Fronius'},
 c1:{es:'Calcula tu sistema →',en:'Size your system →'},c2:{es:'Escríbenos por WhatsApp',en:'Message us on WhatsApp'},c3:{es:'Agendar estudio técnico →',en:'Book a technical study →'},
 stats:{panels:{es:'paneles instalados',en:'panels installed'},mon:{es:'monitoreo del sistema',en:'system monitoring'}},
 reasons:{es:'Lo que más buscan',en:'What people look for most'},tit2:{es:'Lo que resolvemos.',en:'What we solve.'},
 proof:{es:'Proyectos reales',en:'Real projects'},proofT:{es:'Vistas de Los Cabos',en:'Views of Los Cabos'},proofCap:{es:'Vista de dron · Los Cabos',en:'Drone view · Los Cabos'},proofCap2:{es:'Zona de trabajo: Los Cabos',en:'Work area: Los Cabos'},
 proofMx:{es:'Foto real de este tipo de proyecto: pendiente de Mega',en:'Real photo of this kind of project: pending from Mega'},proofMx2:{es:'Caso: antes y después del recibo',en:'Case: bill before and after'},proofMx3:{es:'Reseña de Google con nombre y zona (pendiente)',en:'Google review with name and area (pending)'},
 form:{es:'Cuéntanos qué necesitas y te contestamos por WhatsApp.',en:'Tell us what you need and we\\'ll reply on WhatsApp.'},name:{es:'Nombre',en:'Name'},phone:{es:'WhatsApp',en:'WhatsApp'},send:{es:'Pedir mi estudio →',en:'Request my study →'},sent:{es:'Solo vista previa: no se envió',en:'Preview only: not sent'},
 ex:{es:'Ejemplo ilustrativo. Tu número real sale del estudio de tu recibo.',en:'Illustrative example. Your real number comes from studying your bill.'},
 lab:{es:'TU SISTEMA · EN VIVO',en:'YOUR SYSTEM · LIVE'},bk:{es:'RESPALDO ACTIVO',en:'BACKUP ACTIVE'},
 pan:{es:'PANELES',en:'PANELS'},grid:{es:'RED CFE',en:'CFE GRID'},nos:{es:'SIN SERVICIO',en:'NO POWER'},inv:{es:'INVERSOR',en:'INVERTER'},bat:{es:'BATERÍAS',en:'BATTERIES'},home:{es:'TU CASA',en:'YOUR SITE'},
 kwh:{es:'kWh hoy',en:'kWh today'},cut:{es:'apagones sentidos',en:'outages felt'},aut:{es:'autonomía',en:'autonomy'},
 before:{es:'ANTES',en:'BEFORE'},after:{es:'CON SOLAR',en:'WITH SOLAR'},offices:{es:'Oficinas: San José del Cabo · Torreón',en:'Offices: San José del Cabo · Torreón'},states:{es:'Instalamos en 9 estados',en:'We install in 9 states'},
 change:{es:'cambiar lugar',en:'change place'},foot:{es:'Los Cabos · Torreón · WhatsApp +1 (435) 714 0712',en:'Los Cabos · Torreón · WhatsApp +1 (435) 714 0712'},
 steps:{es:'Cómo trabajamos',en:'How we work'},stepsT:{es:'De tu recibo a tu sistema funcionando.',en:'From your bill to your system running.'},
 st:[[{es:'Calculas',en:'You calculate'}],[{es:'Aceptas la propuesta',en:'You accept the proposal'}],[{es:'Visita e ingeniería',en:'Site visit and engineering'}],[{es:'Instalación y puesta en marcha',en:'Installation and commissioning'}],[{es:'Enciendes tu sistema',en:'You power on'}]]
};
function waLink(){const r=L(REGS[REG].n),s=L(SEGS[SEG]);const msg=LANG==='es'?`Hola, soy de ${r} y me interesa un sistema solar para ${s.toLowerCase()}.`:`Hi, I'm from ${r} and I'm interested in a solar system for ${s.toLowerCase()}.`;return `https://wa.me/${WAS[REG]}?text=${encodeURIComponent(msg)}&utm_source=sitio&utm_content=${REG}_${SEG}`}
function calcLink(){return `${CALC}/?lang=${LANG}&utm_source=sitio&utm_medium=web&utm_campaign=mapa&utm_content=${REG||'sin'}_${SEG||'sin'}`}
function paintMap(){
 const el=$('#map');$$('#map .pin').forEach(p=>p.classList.toggle('on',p.dataset.r===REG));
 $$('#map .d').forEach(d=>{d.classList.remove('hl','hl2')});
 if(REG){const p=$(`#map .pin[data-r="${REG}"]`).getAttribute('transform').match(/translate\\(([\\d.]+) ([\\d.]+)\\)/);const px=+p[1],py=+p[2];
  
  $$('#map .d').forEach(d=>{const on=REG==='mx'?!d.classList.contains('j'):d.classList.contains('b');if(on)d.classList.add('hl')})}
 $$('#map .lbl').forEach(t=>t.textContent=L(REGS[t.dataset.lbl].n));}

const TS={
 tOut:{es:'Apagón',en:'Outage'},tSave:{es:'Ahorro',en:'Savings'},
 ok:{es:'RED CFE · NORMAL',en:'CFE GRID · NORMAL'},nored:{es:'SIN RED',en:'NO GRID'},
 loadN:{casa:{es:'TU CASA',en:'YOUR HOME'},negocio:{es:'TU NEGOCIO',en:'YOUR BUSINESS'},bodega:{es:'TU OPERACIÓN',en:'YOUR OPERATION'},sinred:{es:'TU SITIO',en:'YOUR SITE'}},
 noap:{es:'apagones sentidos',en:'outages felt'},
 billNo:{es:'Recibo sin solar',en:'Bill without solar'},billSi:{es:'Recibo con solar',en:'Bill with solar'},per:{es:'por bimestre',en:'per bimonth'},
 dies:{es:'Planta de diésel',en:'Diesel generator'},solN:{es:'Solar + baterías',en:'Solar + batteries'},dieC:{es:'combustible y mantenimiento cada mes',en:'fuel and maintenance every month'},solC:{es:'$0 de combustible',en:'$0 fuel'},
 pay:{es:'Recuperas tu inversión',en:'You earn back your investment'},yr:{es:'año 4',en:'year 4'},
 ex2:{es:'Ejemplo ilustrativo',en:'Illustrative example'},go:{es:'Ver más',en:'Learn more'},genL:{es:'Generando ahora',en:'Generating now'},todayL:{es:'kWh generados hoy',en:'kWh generated today'}};
let SCT=null,SCI=null;
function money(n){return '$'+Math.round(n).toLocaleString('en-US')}
function countTo(el,a,b,ms){const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=money(a+(b-a)*e);if(k<1)requestAnimationFrame(f)})(t0)}
function outageSVG(s){
 const ld=L(TS.loadN[s]);const nog=s==='sinred';
 return `<svg class="flow" id="fl" viewBox="0 0 480 270">
 <g class="nodeb" data-g="equipos"><title>${L(TS.go)}</title><rect class="nd" x="20" y="20" width="120" height="64" rx="14"/><text x="34" y="44">${L(T.pan)}</text><text class="v" id="vPVs" x="34" y="68">6.0 kW</text></g>
 <g class="nodeb" data-g="faq"><title>${L(TS.go)}</title><rect class="nd" x="340" y="20" width="120" height="64" rx="14"/><text x="354" y="44">${L(T.grid)}</text>
 ${nog?`<text class="v" x="354" y="68" style="fill:#b9c4d2">${L(TS.nored)}</text>`:`<text class="v okL" x="354" y="68" style="fill:#4ade80">OK</text><text class="v cutL" x="354" y="68" style="fill:#f87171;font-size:15px">${L(T.nos)}</text>`}</g>
 <g class="nodeb" data-g="equipos"><title>${L(TS.go)}</title><rect class="nd" x="180" y="102" width="120" height="64" rx="14"/><text x="194" y="126">${L(T.inv)}</text><text class="v" x="194" y="150">48 V</text></g>
 <g class="nodeb" data-g="equipos"><title>${L(TS.go)}</title><rect class="nd" x="20" y="186" width="120" height="64" rx="14"/><text x="34" y="210">${L(T.bat)}</text><text class="v" x="34" y="234">85 %</text></g>
 <g class="nodeb" data-g="estudio"><title>${L(TS.go)}</title><rect class="nd" x="340" y="186" width="120" height="64" rx="14"/><text x="354" y="210">${ld}</text><circle class="bulb" cx="440" cy="232" r="7"/><text class="v" x="354" y="234">2.1 kW</text></g>
 <path class="fl" d="M140 52 H240 V102"/>${nog?'':'<path class="fl gl" d="M340 52 H260 V102"/>'}<path class="fl" d="M180 134 H80 V186" style="animation-direction:reverse"/><path class="fl" d="M300 134 H400 V186"/></svg>
 <div class="kpis"><div class="kpi"><b>0</b><span>${L(TS.noap)}</span></div><div class="kpi"><b>14 h</b><span>${L(T.aut)}</span></div><div class="kpi"><b class="cutL" style="color:#4ade80;opacity:1">●</b><span>${L(T.bk)}</span></div></div><div class="kpis" style="margin-top:10px"><div class="kpi"><b id="gnow">6.0 kW</b><span>${L(TS.genL)}</span></div><div class="kpi"><b id="gday">18.40</b><span>${L(TS.todayL)}</span></div></div>`}
function saveHTML(s){
 if(s==='bodega')return `<svg class="chart" viewBox="0 0 480 240"><path d="M30 20V200H460" stroke="#52667f" fill="none" stroke-width="1.5"/><path d="M30 150H460" stroke="#52667f" stroke-dasharray="4 5" fill="none"/><path class="ln" d="M30 190 C150 186 230 160 300 120 S420 40 455 28"/><g class="pt"><path d="M262 143V84" stroke="#e9ad5b" stroke-dasharray="3 4"/><circle cx="262" cy="143" r="7" fill="#e9ad5b"/><text x="50" y="60" fill="#fff" font-size="15" font-weight="700">${L(TS.pay)}</text><text x="50" y="86" fill="#e9ad5b" font-size="24" font-family="Contrail One">${L(TS.yr)}</text></g></svg><p class="ex">${L(TS.ex2)}</p>`;
 if(s==='sinred')return `<div class="brow"><div class="lab">${L(TS.dies)}</div><div class="sb" data-w="92" style="width:0;background:#52667f">${L(TS.dieC)}</div></div><div class="brow"><div class="lab">${L(TS.solN)}</div><div class="sb" data-w="26" style="width:0;background:#e9ad5b;color:#1f2a3a">${L(TS.solC)}</div></div><p class="ex">${L(TS.ex2)}</p>`;
 const a=s==='negocio'?24800:9800,b=s==='negocio'?7200:2100;
 return `<div class="brow"><div class="lab">${L(TS.billNo)} · ${L(TS.per)}</div><div class="sb" data-w="100" style="width:0;background:#52667f"><span class="cnt" data-a="0" data-b="${a}">$0</span></div></div><div class="brow"><div class="lab">${L(TS.billSi)} · ${L(TS.per)}</div><div class="sb" data-w="${Math.round(b/a*100)}" style="width:0;background:#e9ad5b;color:#1f2a3a"><span class="cnt" data-a="${a}" data-b="${b}">$${a}</span></div></div><p class="ex">${L(TS.ex2)}</p>`}
function showPane(i){
 $$('#scene .tabs button').forEach((b,k)=>b.classList.toggle('on',k===i));
 $$('#scene .pane').forEach((p,k)=>p.classList.toggle('on',k===i));
 const p=$$('#scene .pane')[i];if(!p)return;
 p.querySelectorAll('.sb').forEach(b=>{b.style.width='0';setTimeout(()=>b.style.width=b.dataset.w+'%',60)});
 p.querySelectorAll('.cnt').forEach(c=>countTo(c,+c.dataset.a,+c.dataset.b,1400));
}

const LOGO={Pylontech:'%PYL%',Fronius:'%FRO%',Solis:'%SOL%',Hoymiles:'%HOY%','Sol-Ark':'%SAR%',Victron:'%VICL%'};
const VIC='%VIC%';
const TR={
 whoMx:{h:{es:'Menos costo de luz, operación sin sobresaltos.',en:'Lower power costs, operations without surprises.'},p:{es:'Estudiamos tu consumo, diseñamos la ingeniería y damos seguimiento a tu proyecto, desde un rancho hasta una nave industrial o un hospital.',en:'We study your usage, engineer the system and follow your project, from a ranch to an industrial plant or a hospital.'},k:[['24,400+',{es:'paneles instalados',en:'panels installed'}],['1.02 MW',{es:'el proyecto más grande, en un rancho avícola',en:'our largest project, on a poultry farm'}],['24 h',{es:'respuesta a fallas',en:'fault response'}]]},
 who:{h:{es:'Tu luz resuelta, sin pendientes.',en:'Your power sorted, nothing pending.'},
  p:{es:'Te ayudamos a resolver tu luz con energía solar: respaldo para los apagones, casas sin red y un recibo más bajo. Somos locales de San José del Cabo y siempre estamos pendientes.',en:'We help you solve your power with solar: backup for outages, homes off the grid and a lower bill. We are local to San José del Cabo and always close by.'},
  k:[['24,400+',{es:'paneles instalados',en:'panels installed'}],['24 h',{es:'respuesta a fallas',en:'fault response'}],['2',{es:'equipos locales: San José del Cabo y Torreón',en:'local teams: San José del Cabo and Torreón'}]]},
 useH:{es:'Lo que instalamos, y por qué.',en:'What we install, and why.'},
 use:[['Victron',{es:'Por qué: es muy robusto y es el estándar en sistemas off grid. Lo bonito: ves tu sistema desde el celular con VRM, estés donde estés.',en:'Why: it is rugged and the standard in off grid systems. The beauty: you watch your system from your phone with VRM, wherever you are.'}],
  ['Sol-Ark',{es:'Por qué: inversor, cargador y control en una sola caja. Lo bonito: una instalación más limpia, con menos piezas que puedan fallar.',en:'Why: inverter, charger and controller in a single box. The beauty: a cleaner install with fewer parts that can fail.'}],
  ['Pylontech',{es:'Por qué: baterías de litio modulares y seguras. Lo bonito: empiezas con lo que necesitas y agregas módulos cuando tu casa o negocio crece.',en:'Why: modular, safe lithium batteries. The beauty: start with what you need and add modules as your home or business grows.'}],
  ['Solis',{es:'Por qué: inversores confiables con muy buen rendimiento por el precio. Lo bonito: ves tu producción en la app SolisCloud.',en:'Why: reliable inverters with great performance for the price. The beauty: you see your production in the SolisCloud app.'}],
  ['Hoymiles',{es:'Por qué: microinversores, un panel no depende del otro. Lo bonito: si una sombra tapa un panel, los demás siguen produciendo, y ves cada uno por separado.',en:'Why: microinverters, no panel depends on another. The beauty: if a shadow covers one panel, the rest keep producing, and you see each one on its own.'}],
  ['Fronius',{es:'Por qué: inversores austriacos pensados para trabajar muchos años. Lo bonito: eficiencia y durabilidad para proyectos comerciales y de negocio.',en:'Why: Austrian inverters built to work for many years. The beauty: efficiency and durability for commercial and business projects.'}]],
difH:{es:'Qué nos hace diferentes.',en:'What sets us apart.'},
 dif:[[{es:'Instalación a tu medida',en:'Built around you'},{es:'Cada sistema se diseña para tu consumo y tu techo.',en:'Every system is designed for your usage and your roof.'}],
  [{es:'Garantías',en:'Warranties'},{es:'Paneles 30 años de rendimiento, baterías 10 años, inversores 5 años. Respuesta a fallas en menos de 24 h.',en:'Panels 30 year performance, batteries 10 years, inverters 5 years. Fault response in under 24 h.'}],
  [{es:'Trámites',en:'Paperwork'},{es:'Medidor bidireccional, UVIE y UI con CFE, los hacemos nosotros.',en:'Bidirectional meter, UVIE and interconnection with CFE, handled by us.'}],
  [{es:'Mantenimiento',en:'Maintenance'},{es:'Limpieza y revisión anual, semestral, bimestral o mensual.',en:'Cleaning and checkups yearly, twice a year, bimonthly or monthly.'}]],
 projH:{es:'Proyectos que hacemos.',en:'Projects we do.'},
 proj:[{es:'Residencial',en:'Residential'},{es:'Off grid',en:'Off grid'},{es:'Rancho ganadero',en:'Cattle ranch'},{es:'Rancho avícola',en:'Poultry farm'},{es:'CEDIS de alimentos',en:'Food distribution center'},{es:'Tienda de abarrotes',en:'Grocery store'},{es:'Industria maquiladora',en:'Maquiladora industry'},{es:'Torre de departamentos',en:'Apartment tower'},{es:'Hospital',en:'Hospital'}]};
const COM={h:{es:'Contigo después de la instalación.',en:'With you after installation.'},p:{es:'Ves tu sistema en el celular y, si algo falla, respondemos en menos de 24 horas.',en:'You see your system on your phone and, if something fails, we respond in under 24 hours.'},k:[[{es:'Monitoreas',en:'You monitor'},{es:'Desde la app ves paneles, inversores y baterías en tiempo real.',en:'From the app you see panels, inverters and batteries in real time.'}],[{es:'Respondemos',en:'We respond'},{es:'Atendemos la falla en menos de 24 horas, con el respaldo de las garantías de tus equipos.',en:'We attend to the fault in under 24 hours, backed by your equipment warranties.'}]],n:{es:'Ver tu sistema en la app requiere internet en el sitio, a cargo del cliente. Las garantías aplican según los términos de cada fabricante.',en:'Viewing your system in the app requires on-site internet, the customer’s responsibility. Warranties apply under each manufacturer’s terms.'}};
const CASIMG=['csu','chu','cba','cki'];
const CAS={h:{es:'Proyectos ya funcionando.',en:'Projects already up and running.'},k:[['1.02 MW',{es:'Supermercados SUMERCA',en:'SUMERCA supermarkets'},{es:'17 tiendas, retorno en 3.2 años',en:'17 stores, 3.2 year payback'}],['1,200 kW',{es:'Agropecuaria Huizache',en:'Agropecuaria Huizache'},{es:'Tarifa GDMTH, retorno en 3.3 años',en:'GDMTH rate, 3.3 year payback'}],['800 kW',{es:'Grupo Batta, B Hermanos',en:'Grupo Batta, B Hermanos'},{es:'Varias sucursales, retorno en 2.7 años',en:'Across branches, 2.7 year payback'}],['197 kW',{es:'Kimball',en:'Kimball'},{es:'Tarifa GDMTH, con Financiamiento MEGA',en:'GDMTH rate, with MEGA Financing'}]]};
const X={
 finH:{es:'Financiamiento MEGA.',en:'MEGA Financing.'},finP:{es:'Pregunta por opciones de financiamiento para tu sistema. Te decimos qué aplica a tu caso.',en:'Ask about financing options for your system. We tell you what applies to your case.'},finB:{es:'Preguntar por financiamiento',en:'Ask about financing'},
 hasH:{es:'¿Ya tienes solar?',en:'Already have solar?'},hasP:{es:'Cuéntanos qué tienes y vemos qué le falta.',en:'Tell us what you have and we will see what it needs.'},
 has:[[{es:'Tu recibo sigue alto',en:'Your bill is still high'},{es:'Revisamos si el sistema produce lo que debería y si conviene ampliarlo.',en:'We check if the system produces what it should and if expanding makes sense.'}],[{es:'Agrega baterías',en:'Add batteries'},{es:'Respaldo para los apagones sobre el sistema que ya tienes, si el inversor lo permite.',en:'Outage backup on top of the system you already have, if the inverter allows it.'}],[{es:'Mantenimiento',en:'Maintenance'},{es:'Limpieza y revisión de paneles, inversor y baterías.',en:'Cleaning and checkups of panels, inverter and batteries.'}]],hasB:{es:'Cuéntanos qué tienes',en:'Tell us what you have'},
 revH:{es:'Lo que dicen nuestros clientes.',en:'What our customers say.'},revPh:{es:'Reseña de Google con nombre y zona: se publica cuando tengamos reseñas verificadas',en:'Google review with name and area: published once we have verified reviews'},
 faqH:{es:'Preguntas frecuentes.',en:'Frequently asked questions.'},
 faq:[[{es:'¿Qué pasa con mi sistema en un apagón?',en:'What happens to my system during an outage?'},{es:'Si tiene inversor híbrido y baterías, tu casa sigue prendida. Un sistema solo con paneles conectado a CFE se apaga cuando se va la red, por seguridad.',en:'With a hybrid inverter and batteries your home stays on. A panels only system tied to the grid shuts down when the grid goes out, for safety.'}],
 [{es:'¿Cuánto dura una batería?',en:'How long does a battery last?'},{es:'Nuestras baterías de litio tienen 10 años de garantía. Cuántas horas te dura en un apagón depende de cuánta capacidad instalemos y qué quieras mantener prendido.',en:'Our lithium batteries carry a 10 year warranty. How many hours you get in an outage depends on the capacity installed and what you want to keep on.'}],
 [{es:'¿Necesito permiso de CFE?',en:'Do I need CFE approval?'},{es:'Si te conectas a la red, sí. Nosotros hacemos los trámites: medidor bidireccional, UVIE y contrato de interconexión.',en:'If you connect to the grid, yes. We handle the paperwork: bidirectional meter, UVIE and interconnection contract.'}],
 [{es:'¿Funciona si no hay CFE en mi terreno?',en:'Does it work if there is no CFE at my site?'},{es:'Sí. Un sistema off grid con paneles y baterías da toda tu energía sin conectarte a la red.',en:'Yes. An off grid system with panels and batteries gives you all your power without connecting to the grid.'}],
 [{es:'¿Cuánto tarda la instalación?',en:'How long does installation take?'},{es:'Depende del tamaño del sistema. En la propuesta te damos fechas claras desde la visita hasta que lo enciendes.',en:'It depends on system size. In the proposal we give you clear dates from the site visit to power on.'}],
 [{es:'¿Cuánto cuesta?',en:'How much does it cost?'},{es:'Depende de tu consumo y de lo que quieras respaldar. Calcula tu sistema en minutos o mándanos una foto de tu recibo y te damos una propuesta.',en:'It depends on your usage and what you want to back up. Size your system in minutes or send us a photo of your bill and we will give you a proposal.'}],
 [{es:'¿Qué garantías tienen los equipos?',en:'What warranties do the equipment have?'},{es:'Paneles 30 años de rendimiento, baterías 10 años e inversores 5 años, según los términos de cada fabricante.',en:'Panels 30 year performance, batteries 10 years and inverters 5 years, under each manufacturer’s terms.'}]],
 priv:{es:'Acepto el aviso de privacidad',en:'I accept the privacy notice'},privL:{es:'Aviso de privacidad',en:'Privacy notice'},
 privT:{es:'Responsable: Mega Energías [razón social por confirmar], San José del Cabo, B.C.S. Usamos tu nombre, teléfono, tipo de proyecto y, si nos lo mandas, tu recibo de luz, solo para contactarte y prepararte una propuesta. No vendemos tus datos. Puedes acceder, rectificar, cancelar u oponerte (derechos ARCO) escribiendo a eduardo@megaenergias.com.mx. Usamos cookies de medición (Google Analytics y Meta) solo si las aceptas. Borrador, pendiente de revisión legal.',en:'Controller: Mega Energías [legal name to confirm], San José del Cabo, B.C.S. We use your name, phone, project type and, if you send it, your power bill, only to contact you and prepare a proposal. We do not sell your data. You can access, correct, delete or object (ARCO rights) by writing to eduardo@megaenergias.com.mx. We use measurement cookies (Google Analytics and Meta) only if you accept. Draft, pending legal review.'},
 ck:{es:'Usamos cookies para medir qué funciona en el sitio.',en:'We use cookies to measure what works on the site.'},ckY:{es:'Aceptar',en:'Accept'},ckN:{es:'Rechazar',en:'Decline'},
 waF:{es:'WhatsApp',en:'WhatsApp'}};
const WAI='<svg class="wai" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
const REVIEWS=[{n:'Kathleen Martin',src:'Facebook',t:'We just had a new install with Eduardo/Mega Energías and I can wholeheartedly recommend him! He’s very knowledgeable and goes above and beyond to make sure you are completely satisfied! He’s professional and responds promptly. His installers are excellent and their work very professional.'},{n:'Amber Thorpe',src:'Facebook',t:'I managed several properties in Shipwrecks and I worked with all the different solar companies. Mega and Eduardo are the very best.'}];
function track(n,p){try{window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:n,region:REG,segment:SEG,lang:LANG},p||{}));if(window.__consent&&window.gtag)window.gtag('event',n,p||{});if(window.__consent&&window.fbq)window.fbq('trackCustom',n,p||{})}catch(e){}}
function waLinkMsg(m){return `https://wa.me/${WAS[REG]}?text=${encodeURIComponent(m)}&utm_source=sitio&utm_content=${REG}_${SEG}`}
function reviewsHTML(){
 const rv=REVIEWS.map(r=>`<div class="card" style="min-height:0"><p>“${r.t}”</p><h3 style="font-size:20px;margin-top:10px">${r.n}</h3><span style="font-size:13px;color:#9fb0c6">${r.src}</span></div>`).join('');
 return `<section class="sx"><div class="wrap"><h2 class="disp">${L(X.revH)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:30px">${rv}</div></div></section>`}
function moreHTML(){
 const hm=LANG==='es'?'Hola, ya tengo un sistema solar y quiero ampliarlo o agregarle baterías.':'Hi, I already have a solar system and want to expand it or add batteries.';
 return `<section class="sx"><div class="wrap"><h2 class="disp">${L(X.hasH)}</h2><p style="color:#d3dbe5;font-size:19px;margin-top:10px">${L(X.hasP)}</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:28px">${X.has.map((d,i)=>`<div class="card" style="min-height:0"><span class="n">0${i+1}</span><h3 style="margin:14px 0 8px;font-size:24px">${L(d[0])}</h3><p>${L(d[1])}</p></div>`).join('')}</div><div class="cta" style="margin-top:24px"><a class="btn p" data-t="wa_ya_tengo_solar" data-wm="${hm}" href="${waLinkMsg(hm)}">${WAI}${L(X.hasB)}</a></div></div></section>
<section class="sx" id="faq"><div class="wrap" style="max-width:860px"><h2 class="disp">${L(X.faqH)}</h2><div style="margin-top:26px">${(REG==='mx'?[0,1,5,6,4,3,2].map(i=>X.faq[i]):X.faq).map(q=>`<details style="border-bottom:1px solid var(--line);padding:16px 0"><summary style="cursor:pointer;font-weight:700;font-size:18px;list-style:none">${L(q[0])}</summary><p style="color:#d3dbe5;margin:10px 0 0">${L(q[1])}</p></details>`).join('')}</div></div></section>`}
function casesHTML(){return REG==='mx'?`<section class="sx"><div class="wrap"><h2 class="disp">${L(CAS.h)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:30px">${CAS.k.map((k,ci)=>`<div class="card" style="min-height:0;overflow:hidden"><img alt="${L(k[1])}" src="${IMG[CASIMG[ci]]}" style="width:calc(100% + 56px);margin:-28px -28px 16px;height:150px;object-fit:cover;display:block"><span class="disp" style="font-size:46px;color:#e9ad5b">${k[0]}</span><h3 style="margin:10px 0 6px;font-size:22px">${L(k[1])}</h3><p>${L(k[2])}</p></div>`).join('')}</div></div></section>`:''}
function trustHTML(){
 const w=REG==='mx'?TR.whoMx:TR.who;
 return `<section class="sx"><div class="wrap" style="display:grid;grid-template-columns:1.2fr 1fr;gap:48px;align-items:center" id="who"><div><h2 class="disp">${L(w.h)}</h2><p style="color:#d3dbe5;font-size:19px;max-width:540px;margin-top:14px">${L(w.p)}</p></div><div style="display:grid;gap:14px">${w.k.map(k=>`<div style="display:flex;gap:18px;align-items:baseline;border-bottom:1px solid var(--line);padding-bottom:12px"><span class="disp" style="font-size:52px;color:#e9ad5b">${k[0]}</span><span style="color:#b9c5d2;font-weight:700">${L(k[1])}</span></div>`).join('')}</div></div></section>
 <section class="sx" id="equipos"><div class="wrap"><h2 class="disp">${L(TR.useH)}</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:34px">${TR.use.map(u=>`<div style="border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:22px 24px;background:rgba(255,255,255,.05)"><div style="height:56px;display:flex;align-items:center;gap:10px;width:fit-content">${LOGO[u[0]]?`<img alt="${u[0]}" src="${LOGO[u[0]]}" style="height:${u[0]==='Fronius'?40:u[0]==='Victron'?32:u[0]==='Pylontech'?30:44}px;width:auto">`:(u[0]==='Victron'?`<svg viewBox="0 0 24 24" style="height:38px;width:38px"><path fill="#0b57a4" d="${VIC}"/></svg><span class="disp" style="font-size:30px;color:#0b57a4">Victron <span style="font-size:20px">Energy</span></span>`:`<span class="disp" style="font-size:32px;color:#394a62">${u[0]}</span>`)}</div><p style="margin:6px 0 0;font-size:15px">${L(u[1])}</p></div>`).join('')}</div></div></section>
 <section class="sx"><div class="wrap"><h2 class="disp">${L(TR.difH)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:30px">${TR.dif.map((d,i)=>`<div class="card" style="min-height:0"><span class="n">0${i+1}</span><h3 style="margin:14px 0 8px;font-size:26px">${L(d[0])}</h3><p>${L(d[1])}</p></div>`).join('')}</div></div></section>
 <section class="sx"><div class="wrap"><h2 class="disp">${L(COM.h)}</h2><p style="color:#d3dbe5;font-size:19px;max-width:620px;margin-top:12px">${L(COM.p)}</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:30px">${COM.k.map((k,i)=>`<div class="card" style="min-height:0"><span class="n">0${i+1}</span><h3 style="margin:14px 0 8px;font-size:26px">${L(k[0])}</h3><p>${L(k[1])}</p></div>`).join('')}</div><p style="font-size:13px;color:#9fb0c6;margin-top:18px">${L(COM.n)}</p></div></section>`}

X.faq=[5,4,0,3,1,2,6].map(i=>X.faq[i]);
const MC={h:{es:'¿Cuánto pagas de luz?',en:'How much is your power bill?'},p:{es:'Mueve la barra y mira cuánto podrías ahorrar con solar.',en:'Slide to see how much you could save with solar.'},now:{es:'Tu recibo hoy, por bimestre',en:'Your bill today, per two months'},after:{es:'Con solar, por bimestre',en:'With solar, per two months'},year:{es:'Ahorro estimado al año',en:'Estimated savings per year'},n:{es:'Montos en pesos mexicanos. Estimado ilustrativo: tu ahorro real depende de tu tarifa, tu techo y tu consumo, y la calculadora lo afina con tu recibo.',en:'Amounts in Mexican pesos. Illustrative estimate: your real savings depend on your rate, roof and usage, and the calculator refines it with your bill.'},b:{es:'Calcula con tu recibo →',en:'Size it with your bill →'}};
const mcCalc=v=>{const a=Math.round(v*.22/10)*10;return[a,Math.round((v-a)*6)]};
const mcFmt=n=>'$'+n.toLocaleString(LANG==='es'?'es-MX':'en-US');
function miniHTML(){if(SEG==='sinred'||SEG==='bodega')return'';const n=SEG==='negocio';const mn=n?5000:1000,mx=n?150000:30000,st=n?1000:500,v=n?30000:9800;const r=mcCalc(v);
 return `<section class="sx" id="mini"><div class="wrap mc"><div><h2 class="disp">${L(MC.h)}</h2><p style="color:#d3dbe5;font-size:19px;margin-top:12px;max-width:460px">${L(MC.p)}</p></div><div class="box"><div class="mono">${L(MC.now)}</div><div class="disp" style="font-size:54px;margin:6px 0 0" id="mcV">${mcFmt(v)}</div><input type="range" id="mcR" min="${mn}" max="${mx}" step="${st}" value="${v}" aria-label="${L(MC.now)}"><div class="mono" style="margin-top:14px">${L(MC.after)}</div><div class="disp" style="font-size:34px;margin-top:4px" id="mcA">${mcFmt(r[0])}</div><div class="mcb"><i style="width:22%"></i></div><div class="mono" style="margin-top:20px">${L(MC.year)}</div><div class="disp" style="font-size:54px;color:#e9ad5b;margin-top:4px" id="mcS">${mcFmt(r[1])}</div><p style="font-size:13px;color:#9fb0c6;margin:14px 0 0">${L(MC.n)}</p><div class="cta" style="margin-top:16px"><a class="btn p" data-t="mini_calc" href="${calcLink()}">${L(MC.b)}</a></div></div></div></section>`}
document.addEventListener('input',e=>{const r=e.target;if(!r||r.id!=='mcR')return;const v=+r.value,x=mcCalc(v);$('#mcV').textContent=mcFmt(v);$('#mcA').textContent=mcFmt(x[0]);$('#mcS').textContent=mcFmt(x[1]);if(!window.__mcT){window.__mcT=1;track('uso_mini_calculadora',{})}});
let RVO=null;
function reveal(){if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
 if(!RVO)RVO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');RVO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 $$('#out section, #out2 section, #seo section').forEach(x=>{if(x.dataset.rv)return;x.dataset.rv=1;if(x.getBoundingClientRect().top<innerHeight*.9)return;x.classList.add('rv');RVO.observe(x)})}
const BL={h:{es:'Blog',en:'Blog'},soon:{es:'Pronto',en:'Soon'},
 p:[{es:'¿Cuánto cuesta un sistema off grid en Los Cabos?',en:'How much does an off grid system cost in Los Cabos?'},{es:'Cómo leer tu recibo de CFE y saber cuántos paneles necesitas',en:'How to read your CFE bill and know how many panels you need'},{es:'Apagones en Los Cabos: qué necesitas para no quedarte sin luz',en:'Outages in Los Cabos: what you need to keep the lights on'},{es:'Off grid, híbrido o interconectado: cuál te conviene',en:'Off grid, hybrid or grid tied: which fits you'}]};
function blogHTML(){return `<section class="sx" id="blog"><div class="wrap"><h2 class="disp">${L(BL.h)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:30px">${BL.p.map(x=>`<div class="card" style="min-height:150px"><span class="n">${L(BL.soon)}</span><h3 style="margin:14px 0 0;font-size:24px;line-height:1.15">${L(x)}</h3></div>`).join('')}</div></div></section>`}
function goto(id){if(!REG&&(!window.__SITE||id==='estudio')){pick('cabos')}setTimeout(()=>{const e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth'})},150)}
function renderScene(){
 clearInterval(SCT);clearInterval(SCI);const box=$('#scene');
 if(!REG){box.innerHTML='';return}
 const s=SEG||defSeg();const saveFirst=(s==='bodega')||(REG==='mx'&&s!=='sinred');
 const outP=`<div class="pane">${outageSVG(s)}</div>`,saveP=`<div class="pane">${saveHTML(s)}</div>`;
 const tabs=s==='sinred'?[['tOut',outP]]:(saveFirst?[['tSave',saveP],['tOut',outP]]:[['tOut',outP],['tSave',saveP]]);
 const tt=s==='sinred'?[['tOut',outP],['tSave',saveP]]:tabs;
 box.innerHTML=`<div class="dash"><div class="tabs">${tt.map((t,i)=>`<button data-i="${i}">${L(TS[t[0]])}</button>`).join('')}</div>${tt.map(t=>t[1]).join('')}</div>`;
 let cur=0;showPane(0);
 const toggleCut=()=>{const f=$('#fl');if(f)f.classList.toggle('cut')};
 SCI=setInterval(toggleCut,3200);setTimeout(toggleCut,1200);
 const auto=()=>{cur=(cur+1)%tt.length;showPane(cur)};
 SCT=setInterval(auto,9000);
 $$('#scene .tabs button').forEach(b=>b.onclick=()=>{clearInterval(SCT);cur=+b.dataset.i;showPane(cur)});
}
function render(){
 document.documentElement.lang=LANG==='en'?'en':'es-MX';
 $$('.lsw button').forEach(b=>b.classList.toggle('on',b.dataset.l===LANG));
 $('#ft').innerHTML='<b>San José del Cabo</b><br>Col. Ánimas Bajas, BCS · +1 (435) 714 0712<br>eduardo@megaenergias.com.mx<br><br><b>Torreón</b><br>Blvd. El Tajito 240 · (871) 457 6162<br>ventas@megaenergias.com.mx<br><br><a href="#" onclick="event.preventDefault();showPriv()" style="color:#e9ad5b">'+L(X.privL)+'</a>'+(window.__SITE?' · <a href="/'+LANG+'/blog" style="color:#e9ad5b">Blog</a>':'');renderChrome();$('#mnote').innerHTML=`<span>${L(T.all)}</span>`;
 const stage=$('#stage');stage.classList.toggle('picked',!!REG);$('#heroimg').classList.toggle('on',!!REG);$('#heroimg').style.setProperty('--h',REG==='mx'?'url('+IMG.hmx+')':'url('+IMG.hero+')');
 let h='';
 if(!REG){
  h=`<h1 class="disp">${L(T.where)}<br>${L(T.where2)}</h1><p style="color:#d3dbe5;font-size:19px;max-width:520px;margin:14px 0 0">${L(T.sub)}</p><div class="hint" style="margin-top:18px"><i></i>${L(T.hint)}</div><div style="margin-top:26px"></div><div class="places">${Object.keys(REGS).map(k=>`<button data-r="${k}">${L(REGS[k].n)}</button>`).join('')}</div><p style="font-size:13px;color:#9fb0c6;margin-top:18px;letter-spacing:.02em">${L(T.tl)}</p>`;
  $('#out').className='';$('#out').innerHTML='';
 } else {
  const cabo=!!REGS[REG].cabo,key=cabo?'cabo':'mx';
  h=`<span class="mono">${L(REGS[REG].n)} · ${L(REGS[REG].ps)}</span><h1 class="disp fade">${L(H[key][SEG||defSeg()])}</h1>
  <div style="margin-top:22px"></div><div class="chips">${(REG==='mx'?['casa','negocio','bodega','sinred']:Object.keys(SEGS)).filter(k=>!(cabo&&k==='bodega')).map(k=>`<button data-s="${k}" class="${SEG===k?'on':''}">${L(SEGS[k])}</button>`).join('')}</div>
  <div class="cta"><a class="btn p" href="${SEG==='bodega'?'#estudio':calcLink()}" id="c1">${L(SEG==='bodega'?T.c3:T.c1)}</a><a class="btn g" href="${waLink()}">${WAI}${L(T.c2)}</a></div>
  <div class="places" style="margin-top:16px"><button data-r="__x">${L(T.change)}</button></div>`;
  renderOut(cabo);
 }
 $('#nav').innerHTML=`<a data-g="who">${L({es:'Quiénes somos',en:'About us'})}</a><a data-g="equipos">${L({es:'Equipos',en:'Equipment'})}</a><a data-g="faq">${L({es:'Preguntas',en:'FAQ'})}</a>${window.__SITE?`<a href="/${LANG}/blog">Blog</a>`:''}`;$$('#nav a[data-g]').forEach(a=>a.onclick=()=>goto(a.dataset.g));const hc=$('#hcta');if(hc){hc.textContent=L(T.hcta);hc.href=calcLink()}
 $('#txt').innerHTML=h;paintMap();bind();renderScene();startCar();reveal();
}
function renderOut(cabo){
 const s=SEG||defSeg();const cards=[...CARDS[s]];
 if(cabo&&CABOEXTRA[s])cards.splice(0,0,CABOEXTRA[s]);
 const dash=cabo&&(s==='casa'||s==='sinred'||s==='negocio')?`
 <div class="dash"><div class="top"><span class="mono">${L(T.lab)}</span><span class="live"><i></i>${L(T.bk)}</span></div>
 <svg class="flow" viewBox="0 0 480 270"><rect class="nd" x="20" y="20" width="120" height="64" rx="14"/><text x="34" y="44">${L(T.pan)}</text><text class="v" x="34" y="68" id="vPV">5.8 kW</text>
 <rect class="nd" x="340" y="20" width="120" height="64" rx="14"/><text x="354" y="44">${L(T.grid)}</text><text class="v" x="354" y="68" style="fill:#f87171">${L(T.nos)}</text>
 <rect class="nd" x="180" y="102" width="120" height="64" rx="14"/><text x="194" y="126">${L(T.inv)}</text><text class="v" x="194" y="150">48 V</text></g>
 <g class="nodeb" data-g="equipos"><title>${L(TS.go)}</title><rect class="nd" x="20" y="186" width="120" height="64" rx="14"/><text x="34" y="210">${L(T.bat)}</text><text class="v" x="34" y="234" id="vBat">86 %</text>
 <rect class="nd" x="340" y="186" width="120" height="64" rx="14"/><text x="354" y="210">${L(T.home)}</text><text class="v" x="354" y="234" id="vLoad">2.4 kW</text>
 <path class="fl" d="M140 52 H240 V102"/><path class="fl off" d="M340 52 H260 V102"/><path class="fl" d="M180 134 H80 V186" style="animation-direction:reverse"/><path class="fl" d="M300 134 H400 V186"/></svg>
 <div class="kpis"><div class="kpi"><b id="kA">41.2</b><span>${L(T.kwh)}</span></div><div class="kpi"><b>0</b><span>${L(T.cut)}</span></div><div class="kpi"><b>14 h</b><span>${L(T.aut)}</span></div></div></div>`:`
 <div class="dash"><div class="top"><span class="mono">${L({es:'Tu recibo vs tu sistema',en:'Your bill vs your system'})}</span><span class="live"><i></i>${L({es:'EJEMPLO',en:'EXAMPLE'})}</span></div>
 <svg class="flow" viewBox="0 0 480 200"><text x="20" y="30">${L(T.before)}</text><rect x="20" y="42" width="400" height="40" rx="10" fill="#52667f"/><text x="20" y="118">${L(T.after)}</text><rect x="20" y="130" width="140" height="40" rx="10" fill="#e9ad5b"><animate attributeName="width" from="0" to="140" dur="1.2s" fill="freeze"/></rect></svg>
 </div>`;
 const slides=cabo?[[IMG['v-bcs1'],'50% 50%',L({es:'Casa con paneles · Los Cabos',en:'Home with panels · Los Cabos'})],[IMG.costa,'50% 50%',L({es:'Zona de trabajo · Los Cabos',en:'Work area · Los Cabos'})],[IMG['v-bcs2'],'50% 50%',L({es:'Casa con paneles · Baja California Sur',en:'Home with panels · Baja California Sur'})],[IMG['v-res'],'50% 50%',L({es:'Residencial',en:'Residential'})],[IMG.monte,'50% 50%',L({es:'Zona de trabajo · Baja California Sur',en:'Work area · Baja California Sur'})]]:[[IMG.rancho,'50% 50%',L({es:'Rancho avícola',en:'Poultry farm'})],[IMG['v-gan'],'50% 50%',L({es:'Rancho ganadero',en:'Cattle ranch'})],[IMG['v-cedis'],'50% 40%',L({es:'CEDIS de alimentos',en:'Food distribution center'})],[IMG['v-tienda'],'50% 50%',L({es:'Tienda de abarrotes',en:'Grocery store'})],[IMG['v-maq'],'50% 50%',L({es:'Industria maquiladora',en:'Maquiladora industry'})],[IMG['v-hosp'],'50% 50%',L({es:'Hospital',en:'Hospital'})],[IMG['v-torre'],'50% 50%',L({es:'Torre de departamentos',en:'Apartment tower'})],[IMG['v-res'],'50% 50%',L({es:'Residencial',en:'Residential'})]];
 const sl=slides.map(x=>`<div class="sl" style="background-image:url(${x[0]});background-position:${x[1]}"><span>${x[2]}</span></div>`).join('');
 const proof=`<div class="car" id="car"><div class="trk">${sl}${sl}</div></div>`;
 $('#out').className='on fade';
 const mid=miniHTML()+casesHTML()+` <section class="sx"><div class="wrap"><h2 class="disp">${L(T.stepsT)}</h2><div class="steps">${T.st.map((x,i)=>`<div class="step"><b>${i+1}</b><h4>${L(x[0])}</h4></div>`).join('')}</div></div></section>
 <section class="sx"><div class="wrap">${proof}</div></section>`+(cabo?reviewsHTML():'');
 const form=` <section class="sx" id="estudio"><div class="wrap" style="max-width:760px"><h2 class="disp">${L(T.form)}</h2>
  <form class="form" onsubmit="return sendLead(event,this)" data-sent="${L(T.sent)}"><input name="name" required placeholder="${L(T.name)}"><input name="phone" required inputmode="tel" placeholder="${L(T.phone)}"><input name="company_site" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;opacity:0"><select name="type" class="full">${FORMSEL[s].map(o=>`<option>${L(o)}</option>`).join('')}</select><label class="full" style="font-size:14px;color:#d3dbe5;display:flex;gap:8px;align-items:center"><input type="checkbox" required style="width:auto"> <span>${L(X.priv)} (<a href="#" onclick="event.preventDefault();showPriv()" style="color:#e9ad5b">${L(X.privL)}</a>)</span></label><button class="btn p full" style="justify-content:center">${L(T.send)}</button></form>
  <div class="cta" style="margin-top:22px"><a class="btn p" href="${calcLink()}">${L(T.c1)}</a><a class="btn g" href="${waLink()}">${WAI}${L(T.c2)}</a></div></div></section>`;
 if(window.__SITE){$('#out').innerHTML=mid;const sq=$('#seo');if(sq)sq.innerHTML=trustHTML()+moreHTML();const o2=$('#out2');if(o2)o2.innerHTML=form}
 else $('#out').innerHTML=mid+trustHTML()+moreHTML()+form;
}
function startCar(){}
function bind(){
 $$('#map .pin').forEach(p=>{p.onclick=()=>pick(p.dataset.r);p.onkeydown=e=>{if(e.key==='Enter')pick(p.dataset.r)}});
 $$('.places button').forEach(b=>b.onclick=()=>{if(b.dataset.r==='__x'){REG=null;SEG=null;try{localStorage.removeItem('mega_reg')}catch(x){}render();window.scrollTo({top:0,behavior:'smooth'})}else pick(b.dataset.r)});
 $$('.chips button').forEach(b=>b.onclick=()=>{SEG=b.dataset.s;render()});
}
function pick(r){const first=!REG;REG=r;try{localStorage.setItem('mega_reg',r)}catch(x){}if(!SEG||(r==='cabos'&&SEG==='bodega'))SEG=defSeg();render();window.scrollTo({top:0})}
document.addEventListener('click',e=>{const b=e.target.closest('.lsw button');if(b){const nl=b.dataset.l;try{localStorage.setItem('mega_lang',nl);sessionStorage.setItem('mega_state',JSON.stringify({r:REG,s:SEG}))}catch(x){}if(window.__SITE){document.cookie='mega_lang='+nl+';path=/;max-age=31536000';location.href='/'+nl+location.search+location.hash;return}LANG=nl;render()}});
setInterval(()=>{const a=$('#vPV');if(a){a.textContent=(5.2+Math.random()*1.2).toFixed(1)+' kW';$('#vLoad').textContent=(2+Math.random()*.9).toFixed(1)+' kW';$('#vBat').textContent=(85+Math.random()*2|0)+' %';$('#kA').textContent=(41+Math.random()*.6).toFixed(1)}},1800);

function sendLead(e,f){e.preventDefault();const b=f.querySelector('button');const d=new FormData(f);d.append('lang',LANG);d.append('region',REG||'');try{d.append('attribution',localStorage.getItem('mega_attribution')?JSON.stringify(JSON.parse(localStorage.getItem('mega_attribution')).data||{}):'{}')}catch(x){}
 track('generate_lead',{form:'corto'});
 if(!window.__SITE){b.textContent=f.dataset.sent;return false}
 b.disabled=true;fetch('/api/contacto',{method:'POST',body:d}).then(r=>{if(!r.ok)throw 0;b.textContent=LANG==='es'?'Recibido. Te escribimos por WhatsApp.':'Received. We will message you on WhatsApp.';if(window.fbq&&window.__consent)window.fbq('track','Lead')}).catch(()=>{b.disabled=false;b.textContent=LANG==='es'?'No se envió, escríbenos por WhatsApp':'Not sent, message us on WhatsApp'});return false}
function fixLinks(){$$('[data-wm]').forEach(a=>{a.href=waLinkMsg(a.dataset.wm)});$$('[data-calc]').forEach(a=>{a.href=calcLink()})}
function setConsent(v){window.__consent=v;window.__ckDone=true;try{localStorage.setItem('mega_consent',v?'1':'0')}catch(x){}const c=$('#ck');if(c)c.remove();window.dispatchEvent(new CustomEvent('mega-consent',{detail:v}))}
try{const cv=localStorage.getItem('mega_consent');if(cv!==null){window.__consent=cv==='1';window.__ckDone=true}}catch(x){}
function renderChrome(){
 let f=$('#waf');if(!f){f=document.createElement('a');f.id='waf';f.style.cssText='display:flex;align-items:center;position:fixed;right:20px;bottom:20px;z-index:60;background:#25d366;color:#0b2a1a;font-weight:800;border-radius:999px;padding:14px 16px;box-shadow:0 8px 24px rgba(0,0,0,.35);text-decoration:none;font-family:inherit';f.dataset.t='wa_flotante';document.body.appendChild(f)}
 f.href=REG?waLink():`https://wa.me/${WAS.cabos}`;fixLinks();f.innerHTML=WAI+'<span class="wal">'+L(X.waF)+'</span>';f.title=L(X.waF);
 let c=$('#ck');if(!c&&!window.__ckDone){c=document.createElement('div');c.id='ck';c.style.cssText='position:fixed;left:20px;bottom:20px;z-index:61;background:#243044;color:#f1f4f8;border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:14px 18px;max-width:360px;font-size:14px';document.body.appendChild(c)}
 if(c){c.innerHTML=`${L(X.ck)} <a href="#" onclick="event.preventDefault();showPriv()" style="color:#e9ad5b">${L(X.privL)}</a><div style="margin-top:10px;display:flex;gap:8px"><button class="btn p" id="ckY" style="padding:8px 16px">${L(X.ckY)}</button><button class="btn g" id="ckN" style="padding:8px 16px">${L(X.ckN)}</button></div>`;$('#ckY').onclick=()=>setConsent(true);$('#ckN').onclick=()=>setConsent(false)}
}
function showPriv(){let m=$('#pv');if(m)m.remove();m=document.createElement('div');m.id='pv';m.style.cssText='position:fixed;inset:0;z-index:80;background:rgba(10,16,26,.8);display:flex;align-items:center;justify-content:center;padding:20px';m.innerHTML=`<div style="background:#243044;border:1px solid rgba(255,255,255,.18);border-radius:18px;max-width:620px;padding:28px;color:#f1f4f8"><h3 class="disp" style="font-size:30px;margin:0 0 12px">${L(X.privL)}</h3><p style="color:#d3dbe5">${L(X.privT)}</p><button class="btn p" style="margin-top:14px" onclick="this.closest('#pv').remove()">OK</button></div>`;document.body.appendChild(m)}
document.addEventListener('click',e=>{const n=e.target.closest('.nodeb');if(n){track('click_nodo',{nodo:n.dataset.g});goto(n.dataset.g);return}const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href')||'';if(h.indexOf('wa.me')>=0)track('click_whatsapp',{where:a.dataset.t||'cta'});else if(h.indexOf('calculadora')>=0)track('click_calculadora',{where:a.dataset.t||'cta'})});

let GEN=18.4;setInterval(()=>{const t=Date.now()/1000;const kw=5.4+Math.sin(t/7)*.45+Math.sin(t/2.3)*.18;GEN+=kw/3600*14;const a=$('#gnow');if(a){a.textContent=kw.toFixed(1)+' kW';$('#gday').textContent=GEN.toFixed(2)}const p=$('#vPVs');if(p)p.textContent=kw.toFixed(1)+' kW'},1000);
try{const st=JSON.parse(sessionStorage.getItem('mega_state')||'null');if(st&&st.r){REG=st.r;SEG=st.s;sessionStorage.removeItem('mega_state')}}catch(x){}
try{const q=new URLSearchParams(location.search).get('r');const sv=localStorage.getItem('mega_reg');const gm=(document.cookie.match(/(?:^|; )mega_geo=(cabos|mx)/)||[])[1];const ar=(q==='cabos'||q==='mx')?q:(sv==='cabos'||sv==='mx')?sv:gm;if(!REG&&ar){REG=ar;SEG=SEG||defSeg()}}catch(x){}
render();
</script></body></html>'''
HTML=HTML.replace('%SOL%',LG['solis']).replace('%HOY%',LG['hoymiles']).replace('%SAR%',LG['solark']).replace('%VICL%',LG['victron']).replace('%PYL%',LG['pylontech']).replace('%FRO%',LG['fronius']).replace('%VIC%',__import__('re').search(r'd="([^"]+)"',VSVG).group(1)).replace('%CX%',str(cabos[0])).replace('%CY%',str(cabos[1])).replace('__MAP__',MAP).replace('__WMW__',BR['wordmark-white']).replace('__BOLT__',BR['bolt']).replace('__HERO__',IMG['hero']).replace('__HMX__',IMG['hero-mx']).replace('__RAN__',IMG['rancho']).replace('__CSU__',IMG['case-sumerca']).replace('__CKI__',IMG['case-kimball']).replace('__CHU__',IMG['case-huizache']).replace('__CBA__',IMG['case-batta']).replace('__BCS3__',IMG['bcs3']).replace('__BCS4__',IMG['bcs4']).replace('__V_V_BCS1__',IMG['v-bcs1']).replace('__V_V_BCS2__',IMG['v-bcs2']).replace('__V_V_CREW__',IMG['v-crew']).replace('__V_V_GAN__',IMG['v-gan']).replace('__V_V_CEDIS__',IMG['v-cedis']).replace('__V_V_TIENDA__',IMG['v-tienda']).replace('__V_V_MAQ__',IMG['v-maq']).replace('__V_V_HOSP__',IMG['v-hosp']).replace('__V_V_TORRE__',IMG['v-torre']).replace('__V_V_RES__',IMG['v-res']).replace('__CASA__',IMG['casa-solar']).replace('__MONTE__',IMG['monte']).replace('__COSTA__',IMG['costa']).replace('__ANCHA__',IMG['costa-ancha'])
open('index4.html','w').write(HTML);print(len(HTML))
if SITE:
    import re as _re
    css=_re.search(r'<style>(.*?)</style>',HTML,_re.S).group(1)
    js=_re.search(r'<script>(.*?)</script>',HTML,_re.S).group(1)
    body=_re.search(r'<body>(.*)</body>',HTML,_re.S).group(1)
    body=_re.sub(r'<script>.*?</script>','',body,flags=_re.S)
    os.makedirs('site-out',exist_ok=True)
    open('site-out/experience.css','w').write(css)
    open('site-out/experience.js','w').write('window.__SITE=true;\n'+js)
    open('site-out/shell.html','w').write(body)
    print('site-out ok',len(css),len(js),len(body))
