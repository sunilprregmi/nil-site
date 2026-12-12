(function(){
var d=document,h=d.documentElement,$=function(i){return d.getElementById(i)},REPO="sunilprregmi/nil",K="nil-rel";
/* theme */
var tb=$("theme");
if(tb)tb.addEventListener("click",function(){var cur=h.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"),nx=cur==="dark"?"light":"dark";h.dataset.theme=nx;try{localStorage.setItem("nil-theme",nx)}catch(e){}});
/* nav */
var m=$("menu"),n=$("nav"),sc=$("scrim"),mq=matchMedia("(max-width:820px)"),bg=[].slice.call(d.querySelectorAll("main,footer,.skip"));
function set(o){h.classList.toggle("nav-open",o);m.setAttribute("aria-expanded",o);m.setAttribute("aria-label",o?"Close menu":"Open menu");n.inert=mq.matches&&!o;bg.forEach(function(e){e.inert=o&&mq.matches})}
function sync(){n.inert=mq.matches;if(!mq.matches)set(false)}
if(m){m.addEventListener("click",function(){set(!h.classList.contains("nav-open"))});sc.addEventListener("click",function(){set(false)});
n.addEventListener("click",function(e){if(e.target.closest("a"))set(false)});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&h.classList.contains("nav-open")){set(false);m.focus()}});
mq.addEventListener?mq.addEventListener("change",sync):mq.addListener(sync);sync()}
/* scrollspy and progress */
var l=[].slice.call(d.querySelectorAll('#nav a[href^="./#"]')),mp={};
l.forEach(function(a){var s=$(a.getAttribute("href").slice(3));if(s)mp[s.id]=a});
if("IntersectionObserver"in window&&l.length){var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){l.forEach(function(a){a.removeAttribute("aria-current")});mp[x.target.id].setAttribute("aria-current","true")}})},{rootMargin:"-40% 0px -55% 0px"});for(var k in mp)o.observe($(k))}
var pg=$("prog"),tk=0;function pr(){tk=0;var r=h.scrollHeight-innerHeight;pg.style.setProperty("--p",r>0?Math.min(1,scrollY/r):0)}
if(pg){addEventListener("scroll",function(){if(!tk)tk=requestAnimationFrame(pr)},{passive:true});addEventListener("resize",pr);pr()}
/* release sync */
function apply(r){if(!r||!r.tag)return;
[].forEach.call(d.querySelectorAll("[data-apk]"),function(a){if(r.apk)a.href=r.apk});
[].forEach.call(d.querySelectorAll("[data-ver]"),function(v){v.textContent="v"+r.tag.replace(/^v/i,"")+(r.size?" · "+(r.size/1048576).toFixed(1)+" MB":"")+" · Android 12 or newer"});
var nt=$("notes");if(nt&&r.url)nt.href=r.url;var sm=$("sums");if(sm&&r.sums)sm.href=r.sums}
var c=null;try{c=JSON.parse(localStorage.getItem(K))}catch(e){}
if(c)apply(c);
if(!c||Date.now()-c.t>6e5){fetch("https://api.github.com/repos/"+REPO+"/releases/latest",{cache:"no-store",headers:{Accept:"application/vnd.github+json"}}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j||!j.tag_name)return;var as=j.assets||[],a=as.filter(function(x){return /^app-release.*\.apk$/i.test(x.name)})[0]||as.filter(function(x){return /\.apk$/i.test(x.name)})[0],s=as.filter(function(x){return /sha256/i.test(x.name)})[0];
var r={t:Date.now(),tag:j.tag_name,apk:a?a.browser_download_url:null,size:a?a.size:0,sums:s?s.browser_download_url:null,url:j.html_url};
try{localStorage.setItem(K,JSON.stringify(r))}catch(e){}apply(r)}).catch(function(){})}
/* screenshots */
var sh=$("shots");if(sh){var im=sh.querySelectorAll("img"),pv=$("prev"),nx=$("next"),ct=$("count"),T=im.length;
var st=function(dir){var w=im[0].getBoundingClientRect().width+16;sh.scrollBy({left:dir*w,behavior:"smooth"})};
var up=function(){var w=im[0].getBoundingClientRect().width+16,i=Math.min(T-1,Math.round(sh.scrollLeft/w));if(sh.scrollLeft+sh.clientWidth>=sh.scrollWidth-4)i=T-1;ct.textContent=(i+1)+" / "+T;pv.disabled=sh.scrollLeft<4;nx.disabled=sh.scrollLeft+sh.clientWidth>=sh.scrollWidth-4};
pv.addEventListener("click",function(){st(-1)});nx.addEventListener("click",function(){st(1)});
sh.addEventListener("scroll",function(){requestAnimationFrame(up)},{passive:true});addEventListener("resize",up);up()}
/* service worker with one reload on update */
if("serviceWorker"in navigator){var had=!!navigator.serviceWorker.controller,rl=false;
navigator.serviceWorker.addEventListener("controllerchange",function(){if(had&&!rl){rl=true;location.reload()}});
addEventListener("load",function(){navigator.serviceWorker.register("sw.js").then(function(r){r.update()}).catch(function(){})})}
})();
