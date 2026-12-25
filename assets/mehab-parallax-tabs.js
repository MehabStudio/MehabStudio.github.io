(function(){
 if(window.__mehabPx)return;window.__mehabPx=1;
 var tabs=[["خانه","#top"],["خدمات","#design"],["نمونه‌کارها","#work"],["قیمت‌ها","#pricing"],["درباره مِهاب","#about"],["پرسش‌ها","#faq"],["ثبت سفارش","#order"]];
 var nav=document.createElement("nav");nav.className="mehab-tabs";nav.setAttribute("aria-label","تب‌های سایت مِهاب");
 tabs.forEach(function(t){var a=document.createElement("a");a.href=t[1];a.textContent=t[0];nav.appendChild(a)});
 document.body.appendChild(nav);
 nav.addEventListener("click",function(e){var a=e.target.closest("a");if(!a)return;var id=a.getAttribute("href");var el=document.querySelector(id);if(!el)return;e.preventDefault();var go=function(){var y=el.getBoundingClientRect().top+scrollY-176;scrollTo({top:Math.max(0,y),behavior:"auto"})};go();setTimeout(go,80);setTimeout(go,350);history.replaceState(null,"",id);});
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
(function(){var s=document.createElement("style");s.id="mehab-larger-fonts";s.textContent="\n/* Mehab larger fonts \u2014 headings notably larger, body more readable */\nbody{font-size:clamp(17px,2.6vw,19px);line-height:1.9}\np,li,summary,label,input,textarea,select,button{font-size:clamp(16.5px,2.5vw,18.5px)!important;line-height:1.9}\nh1{font-size:clamp(2.7rem,9vw,4.9rem)!important;line-height:1.3!important;overflow-wrap:break-word}\nh2{font-size:clamp(2.25rem,7.5vw,3.7rem)!important;line-height:1.35!important;overflow-wrap:break-word}\nh3{font-size:clamp(1.55rem,5vw,2.15rem)!important;line-height:1.45!important;overflow-wrap:break-word}\nh4{font-size:clamp(1.35rem,4.5vw,1.75rem)!important;line-height:1.5!important}\n.font-display{font-size:clamp(2.1rem,7vw,3.5rem)!important;line-height:1.35!important}\n.mehab-tabs a{font-size:clamp(15px,4vw,17px)!important}\n.mehab-extra .price{font-size:clamp(1.25rem,4.5vw,1.6rem)!important}\n";document.head.appendChild(s);})();

(function(){var map={"ویدیو و انیمیشن":"advertising-video","ساخت وب‌سایت":"website","ربات تلگرام هوش مصنوعی":"website","ساخت لوگو":"logo","موشن گرافی":"motion-graphics","ویدیو تبلیغاتی":"advertising-video","گویندگی فارسی":"voice","چیدمان مجازی":"virtual-staging","بازسازی تصاویر":"image-restoration","پوستر و بنر":"poster","کاور و محتوای بصری پیج":"banner","منوی رستوران و کافه":"industry-restaurant","هویت بصری و برندینگ":"brand-photo","بنر، کاربرگ و کاور":"banner","منوی لوکس":"industry-restaurant","کاور و محتوا":"banner","هویت بصری":"brand-photo","کلینیک":"industry-clinic","رستوران":"industry-restaurant","املاک":"industry-realestate"};
function add(){document.querySelectorAll('#more .card-lux,#design .card-lux').forEach(function(card){var h=card.querySelector('h3');if(!h)return;var key=h.textContent.trim();var file=map[key];if(!file||card.querySelector('img.mehab-service-photo'))return;var img=document.createElement('img');img.className='mehab-service-photo';img.src=file==='brand-photo'?'/assets/samples-brand-CdWWC0zh.jpg':file==='industry-restaurant'?'/assets/samples-menu-DopEXU7E.jpg':'/assets/samples/'+file+'.svg';img.alt='نمونه '+key+' مِهاب Mehab';img.loading='lazy';img.decoding='async';img.style.cssText='width:100%;height:220px;object-fit:cover;object-position:center;border-radius:18px;border:1px solid rgba(212,175,55,.45);margin:0 0 18px;display:block;background:#111';card.insertBefore(img,card.firstChild);});}
var busy=false;function run(){if(busy)return;busy=true;try{add()}finally{busy=false}}run();var mo=new MutationObserver(run);mo.observe(document.body,{childList:true,subtree:true});})();

/* Mehab structure 2026-12-23: short cards on home, long copy on service pages; pricing/about/faq before order form. Position only. */
(function(){function fix(){var order=document.getElementById('order');['__none'].forEach(function(id){var el=document.getElementById(id);if(el&&order&&(el.compareDocumentPosition(order)&2)){order.parentNode.insertBefore(el,order);}});document.querySelectorAll('#more .card-lux p').forEach(function(p){var t=p.textContent.trim();if(t.indexOf('برای چه کسب‌وکاری؟')===0||t.indexOf('تحویل:')===0){p.style.display='none';}});}var busy2=false;function run2(){if(busy2)return;busy2=true;try{fix()}finally{busy2=false}}run2();var mo2=new MutationObserver(run2);mo2.observe(document.body,{childList:true,subtree:true});setTimeout(function(){mo2.disconnect()},10000);})();

/* Audit fix 2026-12-25: form options, footer links, brand, gallery arrows */
(function(){var svc=[["logo","ساخت لوگو"],["motion-graphics","موشن‌گرافی"],["advertising-video","ویدیو تبلیغاتی"],["voice","گویندگی فارسی"],["virtual-staging","چیدمان مجازی"],["image-restoration","بازسازی تصاویر"]];var links=[["logo","ساخت لوگو"],["motion-graphics","موشن‌گرافی"],["advertising-video","ویدیو تبلیغاتی"],["voice","گویندگی فارسی"],["virtual-staging","چیدمان مجازی"],["image-restoration","بازسازی تصاویر"]];
function fix(){document.querySelectorAll('select').forEach(function(sel){var vals=[].map.call(sel.options,function(o){return o.value});if(vals.indexOf('poster')>-1||vals.indexOf('telegram')>-1){svc.forEach(function(s){if(vals.indexOf(s[0])<0){var o=document.createElement('option');o.value=s[0];o.textContent=s[1];sel.appendChild(o)}})}});
var foot=document.querySelector('footer');if(foot){links.forEach(function(s){if(!foot.querySelector('a[href="/'+s[0]+'/"]')){var ul=foot.querySelectorAll('ul')[1];if(ul){var li=document.createElement('li');var a=document.createElement('a');a.href='/'+s[0]+'/';a.className='hover:text-gold-light';a.textContent=s[1];li.appendChild(a);ul.appendChild(li)}}})}
document.querySelectorAll('.mg-nav button').forEach(function(b,i){b.setAttribute('aria-label',i?'نمونه بعدی':'نمونه قبلی');if(!b.textContent.trim())b.textContent=i?'‹':'›';b.style.opacity='1';b.style.visibility='visible'});}
var busy=false;function run(){if(busy)return;busy=true;try{fix()}finally{busy=false}}run();var mo=new MutationObserver(run);mo.observe(document.body,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000);})();

/* Final fix 2026-12-25: homepage static, vanilla menu/tabs/form (no React hydration) */
(function(){
 if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
 var go=function(id){var el=document.querySelector(id);if(el)scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-150),behavior:'smooth'})};
 // menu
 var btn=document.querySelector('button[aria-label="باز کردن منو"]');
 if(btn){var panel=document.createElement('nav');panel.className='mehab-menu-panel';panel.hidden=true;
  [['خدمات','#design'],['صنایع','#clients'],['نمونه‌کارها','#work'],['قیمت‌ها','#pricing'],['درباره مِهاب','#about'],['پرسش‌ها','#faq'],['ثبت سفارش','#order']].forEach(function(l){var a=document.createElement('a');a.href=l[1];a.textContent=l[0];panel.appendChild(a)});
  document.body.appendChild(panel);
  btn.addEventListener('click',function(){panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden))});
  panel.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();panel.hidden=true;go(a.getAttribute('href'))});}
 // order buttons
 document.querySelectorAll('button').forEach(function(b){if(/ثبت سفارش/.test(b.textContent)&&b.closest('form')===null)b.addEventListener('click',function(){go('#order')})});
 // tabs
 var data={
  design:{'پوستر و بنر':['پوستر و بنر','پوستر افتتاحیه، رویداد، کمپین فروش و اطلاع‌رسانی؛ در ابعاد چاپی و فرمت استوری و پست.',['طراحی کاملاً اختصاصی','نسخه چاپی + استوری + پست','تحویل فایل چاپی و دیجیتال'],'/poster/'],
  'کاور و محتوا':['کاور و محتوا','کاور پست و استوری هم‌هویت با برند؛ خوانا، لوکس و آماده انتشار.',['قالب اختصاصی پیج','متن فارسی تمیز','نسخه پست و استوری'],'/cover/'],
  'منوی لوکس':['منوی لوکس','منوی چاپی و دیجیتال هم‌هویت با فضای رستوران و کافه.',['چیدمان خوانا','نسخه چاپی و QR','هماهنگ با دکور'],'/menu/'],
  'هویت بصری':['هویت بصری','لوگو، رنگ و عناصر گرافیکی یکدست برای برند شما.',['لوگوی اختصاصی','پالت رنگ برند','راهنمای استفاده'],'/brand/'],
  'بنر، کاربرگ و کاور':['بنر، کاربرگ و کاور','بنر تبلیغاتی، کاربرگ و کاور با یک هویت بصری واحد.',['ابعاد چاپ و دیجیتال','طرح اختصاصی','تحویل سریع'],'/banner/']},
  clients:{'کلینیک':['کلینیک زیبایی و دندانپزشکی','طراحی تمیز و لوکس برای اعتماد بیمار و مشتری.',['پوستر خدمات','کاور پیج','هویت بصری'],'/brand/'],
  'رستوران':['رستوران و کافه لوکس','از دعوتنامه افتتاحیه تا منو و پوستر شب‌های ویژه.',['دعوتنامه و پوستر','منوی چاپی و دیجیتال','کاور روزانه پیج'],'/menu/'],
  'املاک':['املاک و ساختمان لوکس','چیدمان مجازی و معرفی حرفه‌ای ملک برای فروش بهتر.',['چیدمان مجازی','ویدیوی معرفی','پوستر فروش'],'/virtual-staging/'],
  'پوشاک':['پوشاک و مزون','کاور، بنر و محتوای فروش هم‌سطح برندهای لوکس.',['کاور کالکشن','بنر فروش','ویدیوی تبلیغاتی'],'/cover/']}};
 ['design','clients'].forEach(function(secId){
  var sec=document.getElementById(secId);if(!sec)return;
  var tabs=[].slice.call(sec.querySelectorAll('[role="tab"]'));
  tabs.forEach(function(tab){tab.addEventListener('click',function(){
   tabs.forEach(function(t){t.setAttribute('aria-selected','false');t.classList.remove('mehab-tab-on')});
   tab.setAttribute('aria-selected','true');tab.classList.add('mehab-tab-on');
   var d=(data[secId]||{})[tab.textContent.trim()];if(!d)return;
   var card=sec.querySelector('.card-lux')||sec;
   var h=card.querySelector('h3');if(h)h.textContent=d[0];
   var p=card.querySelector('p');if(p)p.textContent=d[1];
   var lis=card.querySelectorAll('li');d[2].forEach(function(v,i){if(lis[i])lis[i].textContent=v});
   var link=card.querySelector('a[href^="/"]');if(link)link.href=d[3];
  })});
  var on=sec.querySelector('[aria-selected="true"]');if(on)on.classList.add('mehab-tab-on');
 });
 // form
 var form=document.querySelector('#order form');
 if(form){var fields=form.querySelectorAll('input,select,textarea');
  var text=function(){var v=[].map.call(fields,function(f){return f.tagName==='SELECT'?f.options[f.selectedIndex].text:f.value.trim()});
   return 'سفارش جدید مِهاب Mehab\nنام: '+v[0]+'\nتماس: '+v[1]+'\nکسب‌وکار: '+v[2]+'\nخدمت: '+v[3]+'\nتوضیحات: '+(v[4]||'-')};
  var btns=form.querySelectorAll('button');
  btns.forEach(function(b){b.addEventListener('click',function(){
   if(/تلگرام/.test(b.textContent)){if(!fields[0].value.trim()||!fields[1].value.trim()){alert('نام و شماره تماس را وارد کنید.');return}
    open('https://t.me/MehabOrders_bot?text='+encodeURIComponent(text()),'_blank')}
   else if(/کپی/.test(b.textContent)){navigator.clipboard&&navigator.clipboard.writeText(text());b.textContent='متن سفارش کپی شد.'}
  })})}
})();
