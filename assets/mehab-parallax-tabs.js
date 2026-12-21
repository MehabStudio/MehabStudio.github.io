(function(){
 if(window.__mehabPx)return;window.__mehabPx=1;
 var tabs=[["خانه","#top"],["خدمات","#design"],["نمونه‌کارها","#work"],["قیمت‌ها","#pricing"],["درباره مِهاب","#about"],["پرسش‌ها","#faq"],["ثبت سفارش","#order"]];
 var nav=document.createElement("nav");nav.className="mehab-tabs";nav.setAttribute("aria-label","تب‌های سایت مِهاب");
 tabs.forEach(function(t){var a=document.createElement("a");a.href=t[1];a.textContent=t[0];nav.appendChild(a)});
 document.body.appendChild(nav);
 var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 var imgs=[].slice.call(document.querySelectorAll("main img, section img"));
 imgs.forEach(function(im,i){im.classList.add("mehab-px");im.dataset.depth=(i%3+1)});
 var emblem=document.querySelector('img[alt*="لوگوی"]');
 var ticking=false;
 function update(){
   ticking=false;
   var y=scrollY,h=document.documentElement.scrollHeight-innerHeight,p=h>0?y/h:0;
   if(!reduced){
     imgs.forEach(function(im){
       var r=im.getBoundingClientRect();
       if(r.bottom<0||r.top>innerHeight)return;
       var off=(r.top+r.height/2-innerHeight/2)/innerHeight;
       im.style.transform="translateY("+(off*-18*im.dataset.depth)+"px) scale(1.06)";
     });
     if(emblem)emblem.style.transform="rotateY("+(p*720)+"deg)";
   }
   var cur="#top";
   tabs.forEach(function(t){var el=document.querySelector(t[1]);if(el&&el.getBoundingClientRect().top<innerHeight*.45)cur=t[1]});
   nav.querySelectorAll("a").forEach(function(a){a.classList.toggle("active",a.getAttribute("href")===cur)});
 }
 addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 addEventListener("resize",update);update();
})();
