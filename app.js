var DK=["اللهم صلِّ وسلِّم على نبينا محمد ﷺ","سبحان الله وبحمده، سبحان الله العظيم","أستغفر الله العظيم وأتوب إليه","لا حول ولا قوة إلا بالله","لا إله إلا الله وحده لا شريك له","حسبي الله لا إله إلا هو عليه توكلت","رب اشرح لي صدري ويسر لي أمري"];
document.addEventListener("DOMContentLoaded",function(){var d=document.getElementById("dk");if(d)d.textContent=DK[Math.floor(Date.now()/3600000)%DK.length]});
var $=function(i){return document.getElementById(i)};
function num(i){return parseFloat($(i).value)}
function fmt(x,d){d=d===undefined?2:d;return Number(x).toLocaleString('en-US',{maximumFractionDigits:d})}
function show(h){var o=$('out');o.innerHTML=h;o.classList.add('on');o.scrollIntoView({behavior:'smooth',block:'nearest'})}
function copyOut(){var o=$('out');if(!o||!o.innerText.trim())return;(navigator.clipboard?navigator.clipboard.writeText(o.innerText):Promise.reject()).then(function(){var b=event.target,t=b.textContent;b.textContent='تم النسخ';setTimeout(function(){b.textContent=t},1200)}).catch(function(){})}
document.addEventListener('DOMContentLoaded',function(){
var f=$('tf');if(f)f.addEventListener('submit',function(e){e.preventDefault();calc()});
var b=document.querySelector('.burger');if(b)b.onclick=function(){document.querySelector('nav.main').classList.toggle('open')};
var s=$('q');if(s){var cat='';var cs=document.querySelectorAll('.chip');
function flt(){var q=s.value.trim();document.querySelectorAll('#tg .tc').forEach(function(c){var ok=(!q||c.textContent.indexOf(q)>-1)&&(!cat||c.dataset.cat==cat);c.style.display=ok?'':'none'})}
s.oninput=flt;cs.forEach(function(c){c.onclick=function(){cs.forEach(function(x){x.classList.remove('on')});c.classList.add('on');cat=c.dataset.cat||'';flt()}})}
});
