(function(){
var d=document,$=function(i){return d.getElementById(i)},REPO="sunilprregmi/nil",K="nil-rel";
/* nav */
var m=$("menu"),n=$("nav"),sc=$("scrim"),mq=matchMedia("(max-width:820px)");
function set(o){if(!m)return;d.documentElement.classList.toggle("nav-open",o);m.setAttribute("aria-expanded",o);m.setAttribute("aria-label",o?"Close menu":"Open menu");if(mq.matches)n.inert=!o}
function sync(){if(!m)return;n.inert=mq.matches;if(!mq.matches)set(false)}
if(m){m.addEventListener("click",function(){set(!d.documentElement.classList.contains("nav-open"))});sc.addEventListener("click",function(){set(false)});
n.addEventListener("click",function(e){if(e.target.closest("a"))set(false)});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&d.documentElement.classList.contains("nav-open")){set(false);m.focus()}});
mq.addEventListener?mq.addEventListener("change",sync):mq.addListener(sync);sync()}
/* scrollspy */
var l=[].slice.call(d.querySelectorAll('#nav a[href^="./#"]')),mp={};
l.forEach(function(a){var s=$(a.getAttribute("href").slice(3));if(s)mp[s.id]=a});
if("IntersectionObserver"in window&&l.length){var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){l.forEach(function(a){a.removeAttribute("aria-current")});mp[x.target.id].setAttribute("aria-current","true")}})},{rootMargin:"-40% 0px -55% 0px"});for(var k in mp)o.observe($(k))}
/* release sync */
function apply(r){if(!r||!r.tag)return;
[].forEach.call(d.querySelectorAll("[data-apk]"),function(a){if(r.apk)a.href=r.apk});
var v=$("ver");if(v)v.textContent="Latest version "+r.tag.replace(/^v/i,"")+(r.date?" ("+r.date+")":"")+". Free and open source. Needs Android 12 or newer.";
var dl=$("dl");if(dl){var s=dl.querySelector("span");if(s)s.textContent="Download APK "+r.tag.replace(/^v/i,"v")}
var nt=$("notes");if(nt&&r.url)nt.href=r.url}
var c=null;try{c=JSON.parse(localStorage.getItem(K))}catch(e){}
if(c)apply(c);
if(!c||Date.now()-c.t>6e5){fetch("https://api.github.com/repos/"+REPO+"/releases/latest",{cache:"no-store",headers:{Accept:"application/vnd.github+json"}}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j||!j.tag_name)return;var as=j.assets||[],a=as.filter(function(x){return /^app-release.*\.apk$/i.test(x.name)})[0]||as.filter(function(x){return /\.apk$/i.test(x.name)})[0];
var r={t:Date.now(),tag:j.tag_name,apk:a?a.browser_download_url:null,url:j.html_url,date:j.published_at?j.published_at.slice(0,10):""};
try{localStorage.setItem(K,JSON.stringify(r))}catch(e){}apply(r)}).catch(function(){})}
/* screenshots */
var sh=$("shots");if(sh){var st=function(dir){var i=sh.querySelector("img");sh.scrollBy({left:dir*(i?i.getBoundingClientRect().width+16:300),behavior:"smooth"})};
$("prev").addEventListener("click",function(){st(-1)});$("next").addEventListener("click",function(){st(1)});
sh.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){st(1);e.preventDefault()}if(e.key==="ArrowLeft"){st(-1);e.preventDefault()}})}
/* back to top */
var t=$("totop");if(t){var f=function(){t.classList.toggle("show",scrollY>600)};addEventListener("scroll",f,{passive:true});f();t.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"})})}
/* sw */
if("serviceWorker"in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
})();
