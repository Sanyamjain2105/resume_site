// Accessible navigation and theme, no fake form submissions.
const hamburger=document.getElementById("hamburger"),menu=document.getElementById("nav-menu"),theme=document.getElementById("theme-toggle"),icon=document.getElementById("theme-icon");
function menuOpen(open){menu.classList.toggle("active",open);hamburger.setAttribute("aria-expanded",String(open));}
hamburger.addEventListener("click",()=>menuOpen(!menu.classList.contains("active")));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){menuOpen(false);}});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const href=a.getAttribute("href");e.preventDefault();menuOpen(false);if(href==="#"){window.scrollTo({top:0,behavior:"smooth"});return;}const target=document.querySelector(href);if(target)target.scrollIntoView({behavior:"smooth"});}));
function applyTheme(value){document.documentElement.setAttribute("data-theme",value);theme.setAttribute("aria-pressed",String(value==="dark"));icon.classList.toggle("fa-moon",value!=="dark");icon.classList.toggle("fa-sun",value==="dark");}
let preference="light";try{preference=localStorage.getItem("theme")||"light"}catch(e){}
applyTheme(preference);
theme.addEventListener("click",()=>{const value=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";applyTheme(value);try{localStorage.setItem("theme",value)}catch(e){}});
const back=document.getElementById("back-to-top"),sections=[...document.querySelectorAll("section[id]")],links=[...document.querySelectorAll('.nav-link[href^="#"]')];
function scrollState(){back.style.display=window.scrollY>300?"block":"none";let active="";for(const section of sections){if(section.getBoundingClientRect().top<=110)active=section.id;}for(const a of links){const on=a.getAttribute("href")==="#"+active;a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");}}
window.addEventListener("scroll",scrollState,{passive:true});scrollState();back.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));