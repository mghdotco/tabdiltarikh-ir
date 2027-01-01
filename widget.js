/*!
 * tabdiltarikh.ir Live Persian Calendar & Date Widget v3.0
 * Zero-dependency, RTL, 1-line embeddable script (Free + Pro White-Label)
 * https://tabdiltarikh.ir/widget-tarikh/
 */
(function(){
'use strict';

var SITE = 'https://tabdiltarikh.ir';
var VERSION = '3.1';

/* ── Jalali / Gregorian Core Math ── */
function div(a,b){return ~~(a/b);}
function jalCal(jy){
  var breaks=[-61,9,38,199,426,686,756,818,1111,1181,1210,1635,2060,2097,2192,2262,2324,2394,2456,3178];
  var bl=breaks.length,gy=jy+621,leapJ=-14,jp=breaks[0],jm,jump,leap,n,i;
  for(i=1;i<bl;i++){jm=breaks[i];jump=jm-jp;if(jy<jm)break;leapJ=leapJ+div(jump,33)*8+div(jump%33,4);jp=jm;}
  n=jy-jp;leapJ=leapJ+div(n,33)*8+div((n%33)+3,4);
  if((jump%33)===4&&jump-n===4)leapJ+=1;
  var leapG=div(gy,4)-div((div(gy,100)+1)*3,4)-150;
  var march=20+leapJ-leapG;
  if(jump-n<6)n=n-jump+div(jump+4,33)*33;
  leap=(((n+1)%33)-1)%4;if(leap===-1)leap=4;
  return{leap:leap,gy:gy,march:march};
}
function g2d(gy,gm,gd){
  var d=div((gy+div(gm-8,6)+100100)*1461,4)+div(153*((gm+9)%12)+2,5)+gd-34840408;
  return d-div(div(gy+100100+div(gm-8,6),100)*3,4)+752;
}
function d2g(jdn){
  var j=4*jdn+139361631+div(div(4*jdn+183187720,146097)*3,4)*4-3908;
  var i=div((j%1461),4)*5+308;
  var gd=div(i%153,5)+1,gm=(div(i,153)%12)+1,gy=div(j,1461)-100100+div(8-gm,6);
  return{gy:gy,gm:gm,gd:gd};
}
function j2d(jy,jm,jd){var r=jalCal(jy);return g2d(r.gy,3,r.march)+(jm-1)*31-div(jm,7)*(jm-7)+jd-1;}
function d2j(jdn){
  var gy=d2g(jdn).gy,jy=gy-621,r=jalCal(jy),jdn1f=g2d(gy,3,r.march),jd,jm,k;
  k=jdn-jdn1f;
  if(k>=0){if(k<=185){jm=1+div(k,31);jd=(k%31)+1;return{jy:jy,jm:jm,jd:jd};}else{k-=186;}}
  else{jy-=1;k+=179;if(r.leap===1)k+=1;}
  jm=7+div(k,30);jd=(k%30)+1;return{jy:jy,jm:jm,jd:jd};
}
function jToG(jy,jm,jd){var d=d2g(j2d(jy,jm,jd));return[d.gy,d.gm,d.gd];}
function gToJ(gy,gm,gd){var d=d2j(g2d(gy,gm,gd));return[d.jy,d.jm,d.jd];}
function isLeap(jy){return jalCal(jy).leap===0;}
function jMonLen(jy,jm){return jm<=6?31:jm<=11?30:(isLeap(jy)?30:29);}
/* Saturday=0 .. Friday=6 */
function satIndex(jdn){return ((jdn+2)%7+7)%7;}

var SM=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
var GM=['January','February','March','April','May','June','July','August','September','October','November','December'];
var GM_SHORT=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var WF_SAT=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
var WD_SHORT=['ش','ی','د','س','چ','پ','ج'];

function fa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function getTehranToday(){
  try{
    var parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    var y=0,m=0,d=0;
    for(var i=0;i<parts.length;i++){
      if(parts[i].type==='year')y=parseInt(parts[i].value,10);
      if(parts[i].type==='month')m=parseInt(parts[i].value,10);
      if(parts[i].type==='day')d=parseInt(parts[i].value,10);
    }
    if(y&&m&&d)return[y,m,d];
  }catch(e){}
  var now=new Date();
  return[now.getFullYear(),now.getMonth()+1,now.getDate()];
}

function getQamariLabel(gy,gm,gd){
  try{
    /* Iran official Hijri sync (-1d vs Saudi Umm al-Qura) */
    var dt=new Date(Date.UTC(gy,gm-1,gd-1,12,0,0));
    return new Intl.DateTimeFormat('fa-IR-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(dt);
  }catch(e){return '';}
}

/* ── Pro White-Label Key Verification (Zero-Network Domain Signature) ── */
function fnv1aHex(str){
  var h=0x811c9dc5;
  for(var i=0;i<str.length;i++){
    h^=str.charCodeAt(i);
    h=Math.imul(h,0x01000193);
  }
  return ('00000000'+(h>>>0).toString(16)).slice(-8).toUpperCase();
}
function isValidProKey(key){
  if(!key||typeof key!=='string')return false;
  var k=key.trim().toUpperCase();
  var host=(location.hostname||'').toLowerCase().replace(/^www\./,'');
  /* QA demo key works on tabdiltarikh.ir, mghdotco.ir, localhost, and file previews */
  if(k==='TTPRO-DEMO-QA'&&(host==='tabdiltarikh.ir'||host==='mghdotco.ir'||host==='localhost'||host==='127.0.0.1'||host==='')){
    return true;
  }
  /* Production domain-locked key format: TTPRO-<8-HEX-SIG> */
  if(k.indexOf('TTPRO-')===0&&host){
    var expected='TTPRO-'+fnv1aHex('mghco:ttkw:v3:'+host);
    return k===expected;
  }
  return false;
}
function sanitizeHex(c){
  if(typeof c==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(c.trim()))return c.trim();
  return '#4f46e5';
}

/* ── Scoped CSS (Zero Host Leakage) ── */
var CSS = [
  "@font-face{font-family:'Vazirmatn';font-style:normal;font-weight:100 900;font-display:swap;src:url('https://tabdiltarikh.ir/assets/fonts/vazirmatn-v33.woff2') format('woff2');}",
  '.ttkw{--tt-accent:#4f46e5;--tt-bg:#ffffff;--tt-surf:#f8f9ff;--tt-ink:#1a1a2e;--tt-muted:#4a5568;--tt-border:#e2e8f0;--tt-friday:#dc2626;--tt-shadow:0 6px 20px rgba(15,23,42,.08);',
  'font-family:"Vazirmatn",-apple-system,BlinkMacSystemFont,"Segoe UI",Tahoma,Roboto,Arial,sans-serif;direction:rtl;text-align:right;background:var(--tt-bg);color:var(--tt-ink);border:1px solid var(--tt-border);border-radius:14px;padding:14px;max-width:360px;width:100%;box-sizing:border-box;box-shadow:var(--tt-shadow);line-height:1.5;font-size:13.5px;}',
  '.ttkw *{box-sizing:border-box;font-family:inherit;}',
  '.ttkw.ttkw-dark{--tt-bg:#0f172a;--tt-surf:#1e293b;--tt-ink:#f8fafc;--tt-muted:#94a3b8;--tt-border:#334155;--tt-friday:#f87171;--tt-shadow:0 8px 24px rgba(0,0,0,.35);}',
  '.ttkw.ttkw-minimal{--tt-bg:transparent;--tt-surf:rgba(79,70,229,.06);--tt-shadow:none;}',
  '@media(prefers-color-scheme:dark){.ttkw.ttkw-auto{--tt-bg:#0f172a;--tt-surf:#1e293b;--tt-ink:#f8fafc;--tt-muted:#94a3b8;--tt-border:#334155;--tt-friday:#f87171;}}',
  '.ttkw.ttkw-topbar{max-width:100%;padding:8px 14px;border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;}',
  '.ttkw.ttkw-compact{max-width:280px;padding:11px;}',
  '.ttkw-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--tt-border);}',
  '.ttkw-today-main{font-weight:800;font-size:15px;color:var(--tt-ink);}',
  '.ttkw-today-sub{display:flex;flex-wrap:wrap;gap:6px 10px;font-size:12px;color:var(--tt-muted);margin-top:2px;}',
  '.ttkw-pill{display:inline-flex;align-items:center;gap:4px;background:var(--tt-surf);border:1px solid var(--tt-border);padding:2px 8px;border-radius:999px;font-size:11.5px;color:var(--tt-ink);}',
  '.ttkw-badge{background:var(--tt-accent);color:#fff;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap;}',
  /* Calendar Grid */
  '.ttkw-cal-nav{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:8px 0 6px;}',
  '.ttkw-cal-title{font-weight:800;font-size:13.5px;color:var(--tt-ink);}',
  '.ttkw-cal-btns{display:flex;gap:4px;}',
  '.ttkw-btn-sm{appearance:none;-webkit-appearance:none;background:var(--tt-surf);color:var(--tt-ink);border:1px solid var(--tt-border);border-radius:8px;height:28px;min-height:28px!important;min-width:28px!important;padding:0 8px!important;margin:0!important;font-size:12px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;line-height:1;transition:border-color .15s,background .15s;}',
  '.ttkw-btn-sm:hover{border-color:var(--tt-accent);color:var(--tt-accent);}',
  '.ttkw-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center;}',
  '.ttkw-wd{font-size:11px;font-weight:700;color:var(--tt-muted);padding:4px 0;}',
  '.ttkw-wd.is-fri{color:var(--tt-friday);}',
  '.ttkw-day{appearance:none;-webkit-appearance:none;background:transparent;color:var(--tt-ink);border:1px solid transparent;border-radius:8px;height:30px;min-height:30px!important;min-width:0!important;padding:0!important;margin:0!important;font-size:12.5px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .12s,border-color .12s;}',
  '.ttkw-day:hover{background:var(--tt-surf);border-color:var(--tt-border);}',
  '.ttkw-day.is-fri{color:var(--tt-friday);}',
  '.ttkw-day.is-today{background:var(--tt-accent);color:#fff!important;font-weight:800;}',
  '.ttkw-day.is-sel:not(.is-today){border-color:var(--tt-accent);background:var(--tt-surf);color:var(--tt-accent);font-weight:800;}',
  '.ttkw-day-empty{height:30px;}',
  '.ttkw-sel-info{margin-top:8px;padding:7px 10px;border-radius:9px;background:var(--tt-surf);border:1px solid var(--tt-border);font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;}',
  /* Converter */
  '.ttkw-conv{margin-top:10px;padding-top:10px;border-top:1px dashed var(--tt-border);}',
  '.ttkw-row{display:flex;gap:6px;margin-bottom:8px;}',
  '.ttkw select,.ttkw input{flex:1;min-width:0;padding:6px;border:1px solid var(--tt-border);border-radius:8px;background:var(--tt-surf);font-size:12.5px;color:var(--tt-ink);direction:rtl;height:34px;min-height:34px!important;}',
  '.ttkw input{max-width:78px;text-align:center;}',
  '.ttkw-result{background:var(--tt-surf);border:1px solid var(--tt-border);border-radius:9px;padding:8px 10px;font-size:12.5px;}',
  '.ttkw-tr{display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px solid var(--tt-border);}',
  '.ttkw-tr:last-child{border-bottom:none;}',
  '.ttkw-tk{color:var(--tt-muted);}',
  '.ttkw-tv{font-weight:700;color:var(--tt-ink);}',
  '.ttkw-td{font-weight:700;color:var(--tt-accent);}',
  /* Footer / Backlink */
  '.ttkw-footer{margin-top:10px;padding-top:8px;border-top:1px solid var(--tt-border);display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;color:var(--tt-muted);}',
  '.ttkw-footer a{color:var(--tt-accent);text-decoration:none;font-weight:700;}',
  '.ttkw-footer a:hover{text-decoration:underline;}',
  '.ttkw.ttkw-topbar .ttkw-footer{margin-top:0;padding-top:0;border-top:none;}',
  '.ttkw-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}'
].join('');

function injectCSS(){
  if(document.getElementById('ttkw-style-v3'))return;
  var old=document.getElementById('ttkw-style');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var s=document.createElement('style');
  s.id='ttkw-style-v3';
  s.textContent=CSS;
  document.head.appendChild(s);
}

function readOpts(el, explicit){
  explicit=explicit||{};
  var d=el&&el.dataset?el.dataset:{};
  var theme=explicit.theme||d.theme||'light';
  var layout=explicit.layout||d.layout||'calendar';
  var calendars=explicit.calendars||d.calendars||'all';
  var converter=explicit.converter!==undefined?explicit.converter:(d.converter==='true'||d.converter==='1');
  var key=explicit.key||d.key||'';
  var pro=isValidProKey(key);
  var accent=pro?sanitizeHex(explicit.accent||d.accent||'#4f46e5'):'#4f46e5';
  var brandText=pro?(explicit.brandText||d.brandText||''):'';
  var brandUrl=pro?(explicit.brandUrl||d.brandUrl||''):'';
  return{theme:theme,layout:layout,calendars:calendars,converter:!!converter,pro:pro,accent:accent,brandText:brandText,brandUrl:brandUrl};
}

function buildFooterHtml(opts){
  if(opts.pro){
    if(opts.brandText){
      var label=esc(opts.brandText);
      if(opts.brandUrl&&/^https?:\/\//i.test(opts.brandUrl)){
        return '<div class="ttkw-footer"><a href="'+esc(opts.brandUrl)+'" target="_blank" rel="noopener">'+label+'</a></div>';
      }
      return '<div class="ttkw-footer"><span>'+label+'</span></div>';
    }
    return '';
  }
  return '<div class="ttkw-footer"><span>تقویم زنده فارسی</span><a href="'+SITE+'/?utm_source=widget&utm_medium=embed" target="_blank" rel="noopener">tabdiltarikh.ir</a></div>';
}

function buildWidget(container, explicitOpts){
  if(!container)return;
  injectCSS();
  var opts=readOpts(container, explicitOpts);

  var tG=getTehranToday();
  var gy0=tG[0],gm0=tG[1],gd0=tG[2];
  var tJ=gToJ(gy0,gm0,gd0);
  var jy0=tJ[0],jm0=tJ[1],jd0=tJ[2];
  var jdn0=g2d(gy0,gm0,gd0);
  var wd0=WF_SAT[satIndex(jdn0)];
  var qamari0=getQamariLabel(gy0,gm0,gd0);
  var shamsiStr=wd0+' '+fa(jd0)+' '+SM[jm0-1]+' '+fa(jy0);
  var miladiStr=gd0+' '+GM_SHORT[gm0-1]+' '+gy0;

  var cls='ttkw';
  if(opts.theme==='dark')cls+=' ttkw-dark';
  else if(opts.theme==='minimal')cls+=' ttkw-minimal';
  else if(opts.theme==='auto')cls+=' ttkw-auto';
  if(opts.layout==='topbar')cls+=' ttkw-topbar';
  else if(opts.layout==='compact')cls+=' ttkw-compact';

  var uid='ttkw_'+Math.random().toString(36).slice(2,8);
  var footerHtml=buildFooterHtml(opts);

  /* Topbar Layout */
  if(opts.layout==='topbar'){
    var pills='<span class="ttkw-pill">📅 <strong>'+shamsiStr+'</strong></span>';
    if(opts.calendars!=='shamsi')pills+='<span class="ttkw-pill" dir="ltr">'+miladiStr+'</span>';
    if(opts.calendars==='all'&&qamari0)pills+='<span class="ttkw-pill">'+esc(qamari0)+'</span>';
    container.innerHTML='<div class="'+cls+'" id="'+uid+'" style="--tt-accent:'+opts.accent+'"><div class="ttkw-today-sub" style="margin:0">'+pills+'</div>'+footerHtml+'</div>';
    return;
  }

  /* Header (Today Live) */
  var subHtml='';
  if(opts.calendars!=='shamsi')subHtml+='<span dir="ltr">'+miladiStr+'</span>';
  if(opts.calendars==='all'&&qamari0)subHtml+='<span>• '+esc(qamari0)+'</span>';
  var headHtml=[
    '<div class="ttkw-head">',
    '  <div>',
    '    <div class="ttkw-today-main">'+shamsiStr+'</div>',
    (subHtml?'    <div class="ttkw-today-sub">'+subHtml+'</div>':''),
    '  </div>',
    '  <span class="ttkw-badge">امروز</span>',
    '</div>'
  ].join('');

  /* Calendar Section */
  var showCal=(opts.layout==='calendar');
  var calHtml=showCal?[
    '<div class="ttkw-cal" id="'+uid+'_cal">',
    '  <div class="ttkw-cal-nav">',
    '    <span class="ttkw-cal-title" id="'+uid+'_ct"></span>',
    '    <div class="ttkw-cal-btns">',
    '      <button type="button" class="ttkw-btn-sm" id="'+uid+'_prev" aria-label="ماه قبل">‹</button>',
    '      <button type="button" class="ttkw-btn-sm" id="'+uid+'_now" aria-label="امروز">امروز</button>',
    '      <button type="button" class="ttkw-btn-sm" id="'+uid+'_next" aria-label="ماه بعد">›</button>',
    '    </div>',
    '  </div>',
    '  <div class="ttkw-grid" id="'+uid+'_cg"></div>',
    '  <div class="ttkw-sel-info" id="'+uid+'_si"></div>',
    '</div>'
  ].join(''):'';

  /* Converter Section */
  var showConv=(opts.converter||opts.layout==='card');
  var convHtml='';
  if(showConv){
    var dOpts='';for(var d=1;d<=31;d++)dOpts+='<option value="'+d+'"'+(d===jd0?' selected':'')+'>'+fa(d)+'</option>';
    var mOpts='';for(var m=1;m<=12;m++)mOpts+='<option value="'+m+'"'+(m===jm0?' selected':'')+'>'+SM[m-1]+'</option>';
    convHtml=[
      '<div class="ttkw-conv">',
      '  <div class="ttkw-row">',
      '    <label for="'+uid+'_d" class="ttkw-sr">روز</label><select id="'+uid+'_d">'+dOpts+'</select>',
      '    <label for="'+uid+'_m" class="ttkw-sr">ماه</label><select id="'+uid+'_m">'+mOpts+'</select>',
      '    <label for="'+uid+'_y" class="ttkw-sr">سال</label><input type="number" id="'+uid+'_y" value="'+jy0+'" min="1200" max="1500">',
      '  </div>',
      '  <div class="ttkw-result" id="'+uid+'_r" aria-live="polite"></div>',
      '</div>'
    ].join('');
  }

  container.innerHTML='<div class="'+cls+'" id="'+uid+'" style="--tt-accent:'+opts.accent+'">'+headHtml+calHtml+convHtml+footerHtml+'</div>';

  /* Wire Calendar */
  if(showCal){
    var viewY=jy0,viewM=jm0,selY=jy0,selM=jm0,selD=jd0;
    var ct=document.getElementById(uid+'_ct');
    var cg=document.getElementById(uid+'_cg');
    var si=document.getElementById(uid+'_si');

    function renderSelInfo(){
      var g=jToG(selY,selM,selD);
      var jdn=j2d(selY,selM,selD);
      var wd=WF_SAT[satIndex(jdn)];
      var parts='<strong>'+wd+' '+fa(selD)+' '+SM[selM-1]+' '+fa(selY)+'</strong>';
      var right='<span dir="ltr">'+g[2]+' '+GM_SHORT[g[1]-1]+' '+g[0]+'</span>';
      if(opts.calendars==='all'){
        var q=getQamariLabel(g[0],g[1],g[2]);
        if(q)right+=' · '+esc(q);
      }
      si.innerHTML=parts+'<span>'+right+'</span>';
    }

    function renderCal(){
      ct.textContent=SM[viewM-1]+' '+fa(viewY);
      var html='';
      for(var w=0;w<7;w++)html+='<div class="ttkw-wd'+(w===6?' is-fri':'')+'">'+WD_SHORT[w]+'</div>';
      var firstJdn=j2d(viewY,viewM,1);
      var offset=satIndex(firstJdn);
      for(var e=0;e<offset;e++)html+='<div class="ttkw-day-empty"></div>';
      var len=jMonLen(viewY,viewM);
      for(var day=1;day<=len;day++){
        var wIdx=(offset+day-1)%7;
        var c='ttkw-day';
        if(wIdx===6)c+=' is-fri';
        if(viewY===jy0&&viewM===jm0&&day===jd0)c+=' is-today';
        if(viewY===selY&&viewM===selM&&day===selD)c+=' is-sel';
        html+='<button type="button" class="'+c+'" data-d="'+day+'">'+fa(day)+'</button>';
      }
      cg.innerHTML=html;
      renderSelInfo();
    }

    cg.addEventListener('click',function(ev){
      var b=ev.target.closest('button[data-d]');
      if(!b)return;
      selY=viewY;selM=viewM;selD=parseInt(b.getAttribute('data-d'),10);
      renderCal();
    });
    document.getElementById(uid+'_prev').addEventListener('click',function(){
      viewM--;if(viewM<1){viewM=12;viewY--;}renderCal();
    });
    document.getElementById(uid+'_next').addEventListener('click',function(){
      viewM++;if(viewM>12){viewM=1;viewY++;}renderCal();
    });
    document.getElementById(uid+'_now').addEventListener('click',function(){
      viewY=jy0;viewM=jm0;selY=jy0;selM=jm0;selD=jd0;renderCal();
    });
    renderCal();
  }

  /* Wire Converter */
  if(showConv){
    var selD2=document.getElementById(uid+'_d');
    var selM2=document.getElementById(uid+'_m');
    var inpY2=document.getElementById(uid+'_y');
    var res2=document.getElementById(uid+'_r');

    function updateDays(){
      var jy=parseInt(inpY2.value,10)||jy0,jm=parseInt(selM2.value,10);
      var len=jMonLen(jy,jm),cur=parseInt(selD2.value,10)||1;
      var h='';for(var i=1;i<=len;i++)h+='<option value="'+i+'"'+(i===Math.min(cur,len)?' selected':'')+'>'+fa(i)+'</option>';
      selD2.innerHTML=h;
    }
    function calc(){
      var jy=parseInt(inpY2.value,10),jm=parseInt(selM2.value,10),jd=parseInt(selD2.value,10);
      if(!jy||!jm||!jd){res2.innerHTML='';return;}
      var g=jToG(jy,jm,jd);
      var jdn=j2d(jy,jm,jd);
      var diff=jdn-jdn0;
      var abs=Math.abs(diff),suf=diff>0?'دیگر':'پیش';
      var diffTxt=diff===0?'امروز':(abs<30?fa(abs)+' روز '+suf:(abs<365?fa(Math.floor(abs/30))+' ماه '+suf:fa(Math.floor(abs/365))+' سال '+suf));
      var rows='<div class="ttkw-tr"><span class="ttkw-tk">میلادی</span><span class="ttkw-tv" dir="ltr">'+GM[g[1]-1]+' '+g[2]+', '+g[0]+'</span></div>';
      rows+='<div class="ttkw-tr"><span class="ttkw-tk">روز هفته</span><span class="ttkw-tv">'+WF_SAT[satIndex(jdn)]+'</span></div>';
      if(opts.calendars==='all'){
        var q=getQamariLabel(g[0],g[1],g[2]);
        if(q)rows+='<div class="ttkw-tr"><span class="ttkw-tk">قمری</span><span class="ttkw-tv">'+esc(q)+'</span></div>';
      }
      rows+='<div class="ttkw-tr"><span class="ttkw-tk">فاصله</span><span class="ttkw-td">'+diffTxt+'</span></div>';
      res2.innerHTML=rows;
    }
    selM2.addEventListener('change',function(){updateDays();calc();});
    inpY2.addEventListener('input',function(){updateDays();calc();});
    selD2.addEventListener('change',calc);
    updateDays();calc();
  }
}

/* ── Auto-Init: Supports BOTH 1-line <script data-ttkw-auto="1"> AND legacy <div data-ttkw> ── */
function autoInit(){
  /* 1. 1-line script embeds */
  var scripts=document.querySelectorAll('script[data-ttkw-auto],script[src*="widget.js"][data-layout],script[src*="widget.js"][data-theme]');
  for(var s=0;s<scripts.length;s++){
    var sc=scripts[s];
    if(sc.getAttribute('data-ttkw-mounted'))continue;
    sc.setAttribute('data-ttkw-mounted','1');
    var box=document.createElement('div');
    var attrs=['theme','layout','calendars','converter','key','accent','brand-text','brand-url'];
    for(var a=0;a<attrs.length;a++){
      var v=sc.getAttribute('data-'+attrs[a]);
      if(v!==null)box.setAttribute('data-'+attrs[a],v);
    }
    if(sc.parentNode)sc.parentNode.insertBefore(box,sc);
    buildWidget(box);
  }
  /* 2. Container embeds (<div data-ttkw>) */
  var els=document.querySelectorAll('[data-ttkw]');
  for(var i=0;i<els.length;i++){
    if(els[i].getAttribute('data-ttkw-mounted'))continue;
    els[i].setAttribute('data-ttkw-mounted','1');
    buildWidget(els[i]);
  }
}

window.TabdilTarikh={init:buildWidget,version:VERSION,verifyKey:isValidProKey};

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',autoInit);
}else{
  autoInit();
}
})();
