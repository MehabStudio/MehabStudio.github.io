(function(){
 if(window.__mehabPx)return;window.__mehabPx=1;
 var homePage=(location.pathname==="/"||location.pathname==="/index.html");var tabs=homePage?[["خانه","#top"],["خدمات","#design"],["نمونه‌کارها","#work"],["قیمت‌ها","#pricing"],["درباره مِهاب","#about"],["پرسش‌ها","#faq"],["ثبت سفارش","#order"]]:[["خانه","/#top"],["خدمات","/#design"],["نمونه‌کارها","#work"],["قیمت‌ها","#pricing"],["درباره مِهاب","/#about"],["پرسش‌ها","#faq"],["ثبت سفارش","#order"]];
 var nav=document.createElement("nav");nav.className="mehab-tabs";nav.setAttribute("aria-label","تب‌های سایت مِهاب");
 tabs.forEach(function(t){var a=document.createElement("a");a.href=t[1];a.textContent=t[0];nav.appendChild(a)});
 document.body.appendChild(nav);
 nav.addEventListener("click",function(e){var a=e.target.closest("a");if(!a)return;var id="#"+a.getAttribute("href").split("#")[1];var el=document.querySelector(id);if(!el)return;e.preventDefault();var go=function(){var y=el.getBoundingClientRect().top+scrollY-176;scrollTo({top:Math.max(0,y),behavior:"auto"})};go();setTimeout(go,80);setTimeout(go,350);history.replaceState(null,"",id);});
 var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 var imgs=[];
 imgs.forEach(function(im,i){im.classList.add("mehab-px");im.dataset.depth=(i%3+1)});
 var emblem=null;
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
   var cur=homePage?"#top":"/#design";
   tabs.forEach(function(t){if(t[1].charAt(0)!=="#")return;var el=document.querySelector(t[1]);if(el&&el.getBoundingClientRect().top<innerHeight*.45)cur=t[1]});
   nav.querySelectorAll("a").forEach(function(a){var on=a.getAttribute("href")===cur;a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 }
 addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 addEventListener("resize",update);update();
})();
(function(){var s=document.createElement("style");s.id="mehab-larger-fonts";s.textContent="\n/* Mehab larger fonts \u2014 headings notably larger, body more readable */\nbody{font-size:clamp(17px,2.6vw,19px);line-height:1.9}\np,li,summary,label,input,textarea,select,button{font-size:clamp(16.5px,2.5vw,18.5px)!important;line-height:1.9}\nh1{font-size:clamp(2.7rem,9vw,4.9rem)!important;line-height:1.55!important;overflow-wrap:break-word}\nh2{font-size:clamp(2.25rem,7.5vw,3.7rem)!important;line-height:1.35!important;overflow-wrap:break-word}\nh3{font-size:clamp(1.55rem,5vw,2.15rem)!important;line-height:1.45!important;overflow-wrap:break-word}\nh4{font-size:clamp(1.35rem,4.5vw,1.75rem)!important;line-height:1.5!important}\n.font-display{font-size:clamp(2.1rem,7vw,3.5rem)!important;line-height:1.35!important}\n.mehab-tabs a{font-size:clamp(15px,4vw,17px)!important}\n.mehab-extra .price{font-size:clamp(1.25rem,4.5vw,1.6rem)!important}\n";document.head.appendChild(s);})();

(function(){var map={"تدوین ویدیو و انیمیشن":"advertising-video","ساخت وب‌سایت":"website","ربات تلگرام هوش مصنوعی":"premium-telegram","ساخت لوگو":"logo","موشن گرافی":"motion-graphics","ویدیو تبلیغاتی":"advertising-video","تبلیغات محصول":"product-cover","گویندگی فارسی":"voice","چیدمان مجازی":"virtual-staging","بازسازی تصاویر":"image-restoration","طراحی پوستر":"poster","کاور و محتوای بصریی بصری":"banner","منوی رستوران و کافه":"industry-restaurant","هویت بصری و برندینگ":"brand-photo","طراحی بنر":"banner","منوی لوکس":"industry-restaurant","کاور و محتوای بصری":"banner","هویت بصری":"brand-photo","کلینیک":"industry-clinic","رستوران":"industry-restaurant","املاک":"industry-realestate"};
function add(){document.querySelectorAll('#more .card-lux,#design .card-lux').forEach(function(card){var h=card.querySelector('h3');if(!h)return;if(card.closest('#design')){var stray=card.querySelector(':scope>div.grid.h-20.w-20');if(stray)stray.remove()}var key=h.textContent.trim();var file=map[key];if(!file||card.querySelector('img.mehab-service-photo'))return;var img=document.createElement('img');img.className='mehab-service-photo';img.src=file==='product-cover'?'/assets/samples-cosmetics-cover-BuCpcc6p.jpg':file==='brand-photo'?'/assets/samples-brand-CdWWC0zh.jpg':file==='industry-restaurant'?'/assets/sector-restaurant-BCeJeTPN.jpg':file==='premium-telegram'?'/assets/samples-premium-telegram-bot.svg':file==='website'?'/assets/samples-premium-website.svg':file==='image-restoration'?'/assets/samples-premium-image-restoration.svg':file==='banner'?'/assets/samples-premium-banner.svg':file==='motion-graphics'?'/assets/samples-sharp-motion.svg':file==='advertising-video'?'/assets/samples-sharp-advertising-video.svg':file==='voice'?'/assets/samples-sharp-voice.svg':'/assets/samples/'+file+'.svg';img.alt='نمونه '+key+' مِهاب Mehab';img.loading='lazy';img.decoding='async';img.style.cssText='width:100%;height:100%;min-height:320px;object-fit:cover;object-position:center;border-radius:18px;border:1px solid rgba(212,175,55,.45);margin:0 0 18px;display:block;background:#111';card.insertBefore(img,card.firstChild);});}
var busy=false;function run(){if(busy)return;busy=true;try{add()}finally{busy=false}}run();var mo=new MutationObserver(run);mo.observe(document.body,{childList:true,subtree:true});})();

/* Mehab structure 2026-12-23: short cards on home, long copy on service pages; pricing/about/faq before order form. Position only. */
(function(){function fix(){var order=document.getElementById('order');['__none'].forEach(function(id){var el=document.getElementById(id);if(el&&order&&(el.compareDocumentPosition(order)&2)){order.parentNode.insertBefore(el,order);}});document.querySelectorAll('#more .card-lux p').forEach(function(p){var t=p.textContent.trim();if(t.indexOf('برای چه کسب‌وکاری؟')===0||t.indexOf('تحویل:')===0){p.style.display='none';}});}var busy2=false;function run2(){if(busy2)return;busy2=true;try{fix()}finally{busy2=false}}run2();var mo2=new MutationObserver(run2);mo2.observe(document.body,{childList:true,subtree:true});setTimeout(function(){mo2.disconnect()},10000);})();

/* Audit fix 2026-12-25: form options, footer links, brand, gallery arrows */
(function(){var svc=[["logo","ساخت لوگو"],["motion-graphics","موشن‌گرافی"],["advertising-video","ویدیو تبلیغاتی"],["product-advertising","تبلیغات محصول"],["voice","گویندگی فارسی"],["virtual-staging","چیدمان مجازی"],["image-restoration","بازسازی تصاویر"]];var links=[["logo","ساخت لوگو"],["motion-graphics","موشن‌گرافی"],["advertising-video","ویدیو تبلیغاتی"],["product-advertising","تبلیغات محصول"],["voice","گویندگی فارسی"],["virtual-staging","چیدمان مجازی"],["image-restoration","بازسازی تصاویر"]];
function fix(){document.querySelectorAll('select').forEach(function(sel){var vals=[].map.call(sel.options,function(o){return o.value});if(vals.indexOf('poster')>-1||vals.indexOf('telegram')>-1){svc.forEach(function(s){if(vals.indexOf(s[0])<0){var o=document.createElement('option');o.value=s[0];o.textContent=s[1];sel.appendChild(o)}})}});
var foot=document.querySelector('footer');if(foot){links.forEach(function(s){if(!foot.querySelector('a[href^="/'+s[0]+'/"]')){var ul=foot.querySelectorAll('ul')[1];if(ul){var li=document.createElement('li');var a=document.createElement('a');a.href='/'+s[0]+'/';a.className='hover:text-gold-light';a.textContent=s[1];li.appendChild(a);ul.appendChild(li)}}})}
document.querySelectorAll('.mg-nav button').forEach(function(b,i){b.setAttribute('aria-label',i?'نمونه بعدی':'نمونه قبلی');if(!b.textContent.trim())b.textContent=i?'‹':'›';b.style.opacity='1';b.style.visibility='visible'});}
var busy=false;function run(){if(busy)return;busy=true;try{fix()}finally{busy=false}}run();var mo=new MutationObserver(run);mo.observe(document.body,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000);})();

/* Remaining fix 2026-12-25: exact tab data, validated copy, stable anchors */
(function(){
 if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
 var offset=function(){var h=document.querySelector('header');return (h?h.offsetHeight:72)+104};
 var go=function(id){var el=document.querySelector(id);if(el)scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-offset()),behavior:'smooth'})};
 var btn=document.querySelector('button[aria-label="باز کردن منو"]');
 if(btn){var panel=document.createElement('nav');panel.className='mehab-menu-panel';panel.hidden=true;
  [['خدمات','#design'],['حوزه‌های کاری','#clients'],['نمونه‌کارها','#work'],['قیمت‌ها','#pricing'],['درباره مِهاب','#about'],['پرسش‌ها','#faq'],['ثبت سفارش','#order']].forEach(function(l){var a=document.createElement('a');a.href=l[1];a.textContent=l[0];panel.appendChild(a)});
  document.body.appendChild(panel);
  btn.addEventListener('click',function(){panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden))});
  panel.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();panel.hidden=true;go(a.getAttribute('href'))});}
 document.querySelectorAll('button').forEach(function(b){if(/ثبت سفارش/.test(b.textContent)&&b.closest('form')===null)b.addEventListener('click',function(){go('#order')})});
 var design={
  'طراحی پوستر':{tag:'خدمت شاخص',title:'طراحی پوستر',desc:'پوستر افتتاحیه، رویداد، کمپین فروش و اطلاع‌رسانی؛ در ابعاد چاپی و فرمت استوری و پست.',points:['طراحی کاملاً اختصاصی','نسخه چاپی + استوری + پست','تحویل فایل چاپی و دیجیتال'],href:'/poster/',img:'/assets/samples-cosmetics-poster-CeeewnQT.jpg',alt:'نمونه طراحی پوستر مِهاب Mehab',service:'poster'},
  'کاور و محتوای بصری':{tag:'پیج یکدست',title:'کاور و محتوای بصری',desc:'کاور پست و استوری، قالب اختصاصی پیج و کمپین‌های مناسبتی با یک زبان بصری یکدست.',points:['قالب اختصاصی پیج','کاور هایلایت','کمپین‌های مناسبتی'],href:'/cover/',img:'/assets/samples-cosmetics-cover-BuCpcc6p.jpg',alt:'نمونه کاور و محتوای بصری مِهاب Mehab',service:'cover'},
  'منوی لوکس':{tag:'رستوران و کافه',title:'منوی لوکس',desc:'منوی چاپی و دیجیتال (QR) که خودش بخشی از تجربه لوکس مشتری شماست؛ خوانا، شیک و اشتهاآور.',points:['منوی چاپی و QR','عکاسی‌محور یا تایپوگرافیک','هم‌هویت با دکور'],href:'/menu/',img:'/assets/samples-menu-DopEXU7E.jpg',alt:'نمونه منوی لوکس مِهاب Mehab',service:'menu'},
  'هویت بصری':{tag:'برندینگ',title:'هویت بصری',desc:'لوگو، پالت رنگ، تایپوگرافی و دفترچه هویت؛ پایه‌ای که همه طراحی‌های بعدی برند روی آن می‌نشیند.',points:['لوگو و نشانه','پالت و تایپوگرافی','دفترچه هویت برند'],href:'/brand/',img:'/assets/samples-brand-CdWWC0zh.jpg',alt:'نمونه هویت بصری مِهاب Mehab',service:'brand'},
  'طراحی بنر':{tag:'همه فرمت‌ها',title:'طراحی بنر',desc:'بنر تبلیغاتی، کاربرگ آموزشی، کاور استوری و پست و کاور آهنگ — هر فرمت با همان زبان بصری برند شما، آماده انتشار.',points:['بنر تبلیغاتی همه ابعاد','کاربرگ آموزشی کودک و بزرگسال','کاور آهنگ و پادکست'],href:'/banner/',img:'/assets/samples-premium-banner.svg',alt:'نمونه طراحی بنر مِهاب Mehab',service:'banner'}};
 var clients={
  'کلینیک':{n:'۰۱',title:'کلینیک زیبایی و دندانپزشکی',desc:'بیمار شما قبل از ورود به کلینیک، پیج و پوستر شما را می‌بیند. طراحی تمیز، آرام و مطمئن، همان حسی است که روی صندلی درمان از شما انتظار دارد.',points:['پوستر خدمات و کمپین‌های نوبت‌دهی','قالب یکدست پست و استوری پیج کلینیک','کارت و بروشور معرفی خدمات'],img:'/assets/sector-clinic-sabatlM_.jpg',alt:'کلینیک زیبایی و دندانپزشکی',cta:'سفارش برای کلینیک من',sector:'clinic'},
  'رستوران':{n:'۰۲',title:'رستوران و کافه لوکس',desc:'از دعوتنامه افتتاحیه تا منو و پوستر شب‌های ویژه؛ طراحی باید همان طعم و فضایی را منتقل کند که مهمان سر میز تجربه می‌کند.',points:['دعوتنامه و پوستر افتتاحیه و رویداد','منوی چاپی و دیجیتال هم‌هویت با فضا','کاور و محتوای بصریی روزانه پیج'],img:'/assets/sector-restaurant-BCeJeTPN.jpg',alt:'رستوران و کافه لوکس',cta:'سفارش برای رستوران من',sector:'restaurant'},
  'املاک':{n:'۰۳',title:'املاک و ساختمان لوکس',desc:'پروژه چندمیلیاردی با ارائه‌ای معمولی فروخته نمی‌شود. کاتالوگ و محتوای پروژه شما باید به اندازه خود ساختمان، معتبر و چشمگیر باشد.',points:['کاتالوگ و بروشور معرفی پروژه','پوستر پیش‌فروش و رونمایی','هویت بصری دفتر فروش و سازنده'],img:'/assets/sector-realestate-Bi25s2nQ.jpg',alt:'املاک و ساختمان لوکس',cta:'سفارش برای پروژه من',sector:'realestate'},
  'پوشاک':{n:'۰۴',title:'فروشگاه آنلاین و برند پوشاک',desc:'در فید شلوغ شبکه‌های اجتماعی، کالکشن شما سه ثانیه فرصت دارد. کاور و کمپینی می‌سازیم که اسکرول را متوقف کند.',points:['کاور کالکشن و کمپین فروش فصلی','قالب اختصاصی پست و استوری فروشگاه','بسته‌بندی و لیبل هم‌هویت با برند'],img:'/assets/sector-fashion-CQLdfMKm.jpg',alt:'فروشگاه آنلاین و برند پوشاک و مزون',cta:'سفارش برای برند من',sector:'fashion'}};
 function setCommon(card,d){var h=card.querySelector('h3');if(h)h.textContent=d.title;var p=card.querySelector('p');if(p)p.textContent=d.desc;var lis=card.querySelectorAll('li');d.points.forEach(function(v,i){if(lis[i]){var svg=lis[i].querySelector('svg');lis[i].textContent='';if(svg)lis[i].appendChild(svg);lis[i].appendChild(document.createTextNode(v))}})}
 function bind(secId,data,apply){var sec=document.getElementById(secId);if(!sec)return;var tabs=[].slice.call(sec.querySelectorAll('[role="tab"]'));
  tabs.forEach(function(tab){tab.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected','false');x.classList.remove('mehab-tab-on')});tab.setAttribute('aria-selected','true');tab.classList.add('mehab-tab-on');var d=data[tab.textContent.trim()];if(d)apply(sec,d);tab.scrollIntoView({block:'nearest',inline:'center'})})});
  var on=sec.querySelector('[aria-selected="true"]');if(on)on.classList.add('mehab-tab-on')}
 bind('design',design,function(sec,d){var card=sec.querySelector('.card-lux')||sec;setCommon(card,d);
  var tag=card.querySelector('.kicker,span');if(tag&&tag.textContent.trim()!==d.title)tag.textContent=d.tag;
  var img=card.querySelector('img.mehab-service-photo')||card.querySelector('img');if(img){img.src=d.img;img.alt=d.alt;img.loading='eager';img.decoding='async';img.style.objectPosition=d.service==='cover'?'center 42%':d.service==='poster'?'center 38%':d.service==='menu'?'center 45%':'center'}
  var link=card.querySelector('a[href^="/"]');if(link){link.href=d.href;link.textContent='صفحه اختصاصی '+d.title+' ←'}
  var ssel=document.querySelectorAll('#order select')[1];if(ssel){ssel.value=d.service;ssel.dispatchEvent(new Event('change',{bubbles:true}))}
  var orderBtn=[].slice.call(card.querySelectorAll('button')).filter(function(b){return /سفارش این خدمت/.test(b.textContent)})[0];
  if(orderBtn)orderBtn.onclick=function(){var sel=document.querySelectorAll('#order select')[1];if(sel)sel.value=d.service;go('#order')}});
 bind('clients',clients,function(sec,d){var card=sec.querySelector('.mt-8.grid')||sec;setCommon(card,d);var bsel=document.querySelectorAll('#order select')[0];if(bsel){bsel.value=d.sector;bsel.dispatchEvent(new Event('change',{bubbles:true}))}
  var img=card.querySelector('img');if(img){img.src=d.img;img.alt=d.alt;img.loading='eager';img.decoding='async';img.style.objectPosition=d.service==='cover'?'center 42%':d.service==='poster'?'center 38%':d.service==='menu'?'center 45%':'center'}
  var num=[].slice.call(card.querySelectorAll('span,div')).filter(function(e){return /^[۰-۹]{2}$/.test(e.textContent.trim())})[0];if(num)num.textContent=d.n;
  var cta=[].slice.call(card.querySelectorAll('button')).filter(function(b){return /سفارش برای/.test(b.textContent)})[0];
  if(cta){cta.textContent=d.cta+' ←';cta.onclick=function(){var sel=document.querySelectorAll('#order select')[0];if(sel)sel.value=d.sector;go('#order')}}});
 var form=document.querySelector('#order form');
 if(form){var fields=form.querySelectorAll('input,select,textarea');
  var valid=function(){var name=fields[0].value.trim(),phone=fields[1].value.replace(/[۰-۹]/g,function(c){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}).replace(/[\s-]/g,'');
   if(name.length<2){alert('نام و نام خانوادگی را وارد کنید.');fields[0].focus();return false}
   if(!/^(\+98|0098|0)?9\d{9}$/.test(phone)){alert('شماره تماس معتبر وارد کنید.');fields[1].focus();return false}return true};
  var text=function(){var v=[].map.call(fields,function(f){return f.tagName==='SELECT'?f.options[f.selectedIndex].text:f.value.trim()});
   return 'سفارش جدید مِهاب Mehab\nنام: '+v[0]+'\nتماس: '+v[1]+'\nکسب‌وکار: '+v[2]+'\nخدمت: '+v[3]+'\nتوضیحات: '+(v[4]||'-')};
  form.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
   if(/تلگرام/.test(b.textContent)){if(valid())open('https://t.me/MehabOrders_bot?text='+encodeURIComponent(text()),'_blank')}
   else if(/کپی/.test(b.textContent)){if(!valid())return;var done=function(){b.textContent='متن سفارش کپی شد.'};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text()).then(done,function(){alert('کپی انجام نشد؛ دوباره تلاش کنید.')});
    else{var ta=document.createElement('textarea');ta.value=text();document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){alert('کپی انجام نشد؛ دوباره تلاش کنید.')}ta.remove()}}
  })})}
})();

/* Audit fix2 2026-12-25 */
(function(){
 function fixCover(){document.querySelectorAll('img[src*="social-cover"]').forEach(function(im){im.src='/assets/samples-cosmetics-cover-BuCpcc6p.jpg';im.alt='نمونه کاور تبلیغاتی مِهاب Mehab'})}
 fixCover();new MutationObserver(fixCover).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
 var clients={
  'کلینیک':{n:'۰۱',title:'کلینیک زیبایی و دندانپزشکی',desc:'بیمار شما قبل از ورود به کلینیک، پیج و پوستر شما را می‌بیند. طراحی تمیز، آرام و مطمئن، همان حسی است که روی صندلی درمان از شما انتظار دارد.',points:['پوستر خدمات و کمپین‌های نوبت‌دهی','قالب یکدست پست و استوری پیج کلینیک','کارت و بروشور معرفی خدمات'],img:'/assets/sector-clinic-sabatlM_.jpg',alt:'کلینیک زیبایی و دندانپزشکی',cta:'سفارش برای کلینیک من',sector:'clinic'},
  'رستوران':{n:'۰۲',title:'رستوران و کافه لوکس',desc:'از دعوتنامه افتتاحیه تا منو و پوستر شب‌های ویژه؛ طراحی باید همان طعم و فضایی را منتقل کند که مهمان سر میز تجربه می‌کند.',points:['دعوتنامه و پوستر افتتاحیه و رویداد','منوی چاپی و دیجیتال هم‌هویت با فضا','کاور و محتوای بصریی روزانه پیج'],img:'/assets/sector-restaurant-BCeJeTPN.jpg',alt:'رستوران و کافه لوکس',cta:'سفارش برای رستوران من',sector:'restaurant'},
  'املاک':{n:'۰۳',title:'املاک و ساختمان لوکس',desc:'پروژه چندمیلیاردی با ارائه‌ای معمولی فروخته نمی‌شود. کاتالوگ و محتوای پروژه شما باید به اندازه خود ساختمان، معتبر و چشمگیر باشد.',points:['کاتالوگ و بروشور معرفی پروژه','پوستر پیش‌فروش و رونمایی','هویت بصری دفتر فروش و سازنده'],img:'/assets/sector-realestate-Bi25s2nQ.jpg',alt:'املاک و ساختمان لوکس',cta:'سفارش برای پروژه من',sector:'realestate'},
  'پوشاک':{n:'۰۴',title:'فروشگاه آنلاین و برند پوشاک',desc:'در فید شلوغ شبکه‌های اجتماعی، کالکشن شما سه ثانیه فرصت دارد. کاور و کمپینی می‌سازیم که اسکرول را متوقف کند.',points:['کاور کالکشن و کمپین فروش فصلی','قالب اختصاصی پست و استوری فروشگاه','بسته‌بندی و لیبل هم‌هویت با برند'],img:'/assets/sector-fashion-CQLdfMKm.jpg',alt:'فروشگاه آنلاین و برند پوشاک و مزون',cta:'سفارش برای برند من',sector:'fashion'}};
 var form=document.querySelector('#order form');
 if(form){var err=document.createElement('p');err.className='mehab-form-error';err.setAttribute('role','alert');err.hidden=true;form.appendChild(err);
  var fields=form.querySelectorAll('input,select,textarea');
  function check(){var name=fields[0].value.trim();var phone=fields[1].value.replace(/[۰-۹]/g,function(c){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}).replace(/[\s-]/g,'');
   var msg=name.length<2?'نام و نام خانوادگی را وارد کنید.':(!/^(\+98|0098|0)?9\d{9}$/.test(phone)?'شماره تماس معتبر وارد کنید؛ مثل ۰۹۱۲۳۴۵۶۷۸۹':'');
   err.textContent=msg;err.hidden=!msg;fields[0].setAttribute('aria-invalid',String(name.length<2));fields[1].setAttribute('aria-invalid',String(!!msg&&name.length>=2));
   return !msg}
  form.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(e){if(!check()){e.preventDefault();e.stopImmediatePropagation();err.scrollIntoView({block:'center'})}},true)});
  [fields[0],fields[1]].forEach(function(f){f.addEventListener('input',function(){if(!err.hidden)check()})})}
})();

/* mehab-audit-tabs-forms */
document.addEventListener('click',function(e){var t=e.target.closest('[role="tab"],.mehab-tabs a');if(t)setTimeout(function(){t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})},0)});
document.querySelectorAll('.mehab-order-form').forEach(function(form){form.addEventListener('submit',function(e){e.preventDefault();var name=form.name.value.trim(),phone=form.phone.value.replace(/[۰-۹]/g,function(c){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)}).replace(/[\s-]/g,''),err=form.querySelector('.mehab-form-error');var msg=name.length<2?'نام و نام خانوادگی را وارد کنید.':(!/^(\+98|0098|0)?9\d{9}$/.test(phone)?'شماره تماس معتبر وارد کنید.':'');err.textContent=msg;err.hidden=!msg;if(msg){(name.length<2?form.name:form.phone).focus();return}var text='سلام، سفارش جدید مِهاب Mehab\nنام: '+name+'\nشماره تماس: '+form.phone.value.trim()+'\nخدمت: '+form.service.value+'\nنوع کسب‌وکار: '+(form.business?form.business.value:'—')+'\nتوضیح پروژه: '+(form.project.value.trim()||'—');window.open('https://t.me/MehabOrders_bot?text='+encodeURIComponent(text),'_blank','noopener')})});

/* Final fix 2026-12-25: mobile menu panel on service pages (root anchors) */
(function(){if(document.querySelector('.mehab-menu-panel'))return;
 var btn=document.querySelector('header button[aria-label="باز کردن منو"]');if(!btn)return;
 var panel=document.createElement('nav');panel.className='mehab-menu-panel';panel.hidden=true;panel.setAttribute('aria-label','منوی سایت مِهاب');
 [['خانه','/#top'],['خدمات','/#design'],['نمونه‌کارها','#work'],['قیمت‌ها','#pricing'],['درباره مِهاب','/#about'],['پرسش‌ها','/#faq'],['ثبت سفارش','#order']].forEach(function(l){var a=document.createElement('a');a.href=l[1];a.textContent=l[0];panel.appendChild(a)});
 document.body.appendChild(panel);
 btn.addEventListener('click',function(){panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden))});
 panel.addEventListener('click',function(){panel.hidden=true;btn.setAttribute('aria-expanded','false')});})();

/* Soft pleasant click sound: WebAudio only after user interaction, toggle respected */
(function(){
 var KEY='mehab-sound-enabled',enabled=true;
 try{enabled=localStorage.getItem(KEY)!=='0'}catch(e){}
 var actions=document.querySelector('header .mehab-head-actions')||document.querySelector('header');
 function soundIcon(on){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.2L12 18.6V5.4L7.2 9.5H4Z" fill="currentColor" stroke="none"/>'+(on?'<path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>':'<path d="m15.5 9.5 5 5m0-5-5 5"/>')+'</svg>'}var btn=document.createElement('button');btn.type='button';btn.className='mehab-sound-toggle';btn.setAttribute('aria-label','صدای کلیک دکمه‌ها');btn.setAttribute('aria-pressed',String(enabled));btn.title=enabled?'صدای کلیک روشن است':'صدای کلیک خاموش است';btn.innerHTML=soundIcon(enabled);
 if(actions)actions.insertBefore(btn,actions.firstChild);
 var ctx=null,last=0;
 function tone(){
  if(!enabled)return;var now=performance.now();if(now-last<70)return;last=now;
  try{
   ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
   if(ctx.state==='suspended')ctx.resume();
   var t=ctx.currentTime,g=ctx.createGain(),o=ctx.createOscillator(),o2=ctx.createOscillator();
   g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.035,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+0.16);
   o.type='sine';o.frequency.setValueAtTime(659.25,t);o.frequency.exponentialRampToValueAtTime(880,t+0.09);
   o2.type='sine';o2.frequency.setValueAtTime(1318.5,t);o2.frequency.exponentialRampToValueAtTime(1760,t+0.07);
   var g2=ctx.createGain();g2.gain.setValueAtTime(0.008,t);g2.gain.exponentialRampToValueAtTime(0.0001,t+0.09);
   o.connect(g);o2.connect(g2);g2.connect(g);g.connect(ctx.destination);o.start(t);o2.start(t);o.stop(t+0.17);o2.stop(t+0.1);
  }catch(e){}
 }
 btn.addEventListener('click',function(){enabled=!enabled;try{localStorage.setItem(KEY,enabled?'1':'0')}catch(e){}btn.setAttribute('aria-pressed',String(enabled));btn.title=enabled?'صدای کلیک روشن است':'صدای کلیک خاموش است';btn.innerHTML=soundIcon(enabled);if(enabled)tone();});
 document.addEventListener('click',function(e){
  var el=e.target.closest('button,a,[role="tab"],[role="button"],summary');
  if(!el||el===btn||el.disabled||el.getAttribute('aria-disabled')==='true')return;
  tone();
 },true);
 /* scrollspy for sticky pill */
 var links=[].slice.call(document.querySelectorAll('.mehab-tabs a'));
 function spy(){var cur=null;links.forEach(function(a){var href=a.getAttribute('href')||'';if(href.charAt(0)!=='#')return;var el=document.querySelector(href);if(el&&el.getBoundingClientRect().top<innerHeight*.45)cur=a});links.forEach(function(a){a.classList.toggle('active',a===cur);if(a===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
 addEventListener('scroll',function(){requestAnimationFrame(spy)},{passive:true});spy();
 /* include business in telegram order text */
 document.querySelectorAll('.mehab-order-form').forEach(function(form){form.addEventListener('submit',function(){},true)});
})();

/* Critical audit 2026-12-25: preselect, scrollspy pricing/order, anchor offset, lazy video */
(function(){
 var params=new URLSearchParams(location.search),wanted=params.get('service');
 function preselect(v){if(!v)return;document.querySelectorAll('#order select,.mehab-order-form select[name="service"]').forEach(function(sel){if([].some.call(sel.options,function(o){return o.value===v})){sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}))}});try{localStorage.setItem('mehab-service',v)}catch(e){}}
 preselect(wanted);
 document.addEventListener('click',function(e){
  var a=e.target.closest('[data-service],a[href*="service="],a[href^="/"][href*="/?service="]');
  if(a){var v=a.getAttribute('data-service');if(!v){try{v=new URL(a.href,location.href).searchParams.get('service')}catch(err){}}preselect(v)}
  var play=e.target.closest('[data-mehab-video]');
  if(play&&!play.disabled){play.disabled=true;play.textContent='در حال بارگذاری…';var sc=document.createElement('script');sc.src=play.getAttribute('data-video-src')||'/assets/mehab-video-sample.js?v=1';sc.onload=function(){var frame=play.closest('.mehab-video-frame');var v=document.createElement('video');v.src=window.MEHAB_VIDEO_SAMPLE;v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=play.getAttribute('data-video-poster')||'/assets/samples-sharp-motion.svg';frame.innerHTML='';frame.appendChild(v);v.play().catch(function(){})};sc.onerror=function(){play.disabled=false;play.textContent='▶ پخش نمونه'};document.head.appendChild(sc)}
 },true);
 function offset(){var h=document.querySelector('header');var pill=document.querySelector('.mehab-tabs');return (h?h.offsetHeight:72)+(pill?pill.offsetHeight+18:64)}
 function goHash(hash){var el=document.querySelector(hash);if(!el)return false;var y=el.getBoundingClientRect().top+scrollY-offset();scrollTo({top:Math.max(0,y),behavior:'smooth'});history.replaceState(null,'',hash);return true}
 document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var hash=a.getAttribute('href');if(hash.length>1&&document.querySelector(hash)){e.preventDefault();goHash(hash)}},false);
 var links=[].slice.call(document.querySelectorAll('.mehab-tabs a,header nav a'));
 function spy(){var ids=['top','design','clients','work','pricing','about','faq','order'],cur=null;ids.forEach(function(id){var el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=offset()+40)cur=id});links.forEach(function(a){var href=a.getAttribute('href')||'';var id=href.split('#')[1];var on=id&&id===cur;a.classList.toggle('active',!!on);a.classList.toggle('mehab-nav-active',!!on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
 addEventListener('scroll',function(){requestAnimationFrame(spy)},{passive:true});addEventListener('resize',spy);spy();
 if(location.hash) setTimeout(function(){goHash(location.hash)},60);
})();


/* Animate gold headings only while visible: light on mobile */
(function(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var headings=document.querySelectorAll('h1,h2,h3,h4');
 if(!('IntersectionObserver' in window)){headings.forEach(function(h){h.classList.add('mehab-heading-shine')});return}
 var io=new IntersectionObserver(function(entries){
  entries.forEach(function(e){e.target.classList.toggle('mehab-heading-shine',e.isIntersecting)});
 },{rootMargin:'80px 0px',threshold:.01});
 headings.forEach(function(h){io.observe(h)});
})();

/* Minor audit 2026-12-25: clear stale form errors, neutral homepage defaults */
(function(){
 document.querySelectorAll('form').forEach(function(form){
  var clear=function(){form.querySelectorAll('.mehab-form-error').forEach(function(err){err.textContent='';err.hidden=true});form.querySelectorAll('[aria-invalid="true"]').forEach(function(f){f.removeAttribute('aria-invalid')})};
  form.addEventListener('input',clear);form.addEventListener('change',clear);
 });
 if(location.pathname==='/'||location.pathname==='/index.html'){
  var form=document.querySelector('#order form');if(!form)return;
  var selects=form.querySelectorAll('select');
  var wanted=new URLSearchParams(location.search).get('service');
  if(!wanted&&selects[1])selects[1].value='';
  if(selects[0])selects[0].value='';
  form.querySelectorAll('button').forEach(function(b){
   b.addEventListener('click',function(e){
    if(selects[0]&&!selects[0].value||selects[1]&&!selects[1].value){
     e.preventDefault();e.stopImmediatePropagation();
     var err=form.querySelector('.mehab-form-error');
     if(!err){err=document.createElement('p');err.className='mehab-form-error';err.setAttribute('role','alert');form.appendChild(err)}
     err.textContent=!selects[0].value?'نوع کسب‌وکار را انتخاب کنید.':'خدمت را انتخاب کنید.';err.hidden=false;
     (!selects[0].value?selects[0]:selects[1]).focus();
    }
   },true);
  });
 }
})();

/* Industry images eager swap + preload 2026-12-25 */
(function(){
 if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
 var files={'کلینیک':'/assets/sector-clinic-sabatlM_.jpg','رستوران':'/assets/sector-restaurant-BCeJeTPN.jpg','املاک':'/assets/sector-realestate-Bi25s2nQ.jpg','پوشاک':'/assets/sector-fashion-CQLdfMKm.jpg'};
 var sec=document.getElementById('clients');if(!sec)return;
 var img=sec.querySelector('.mt-8.grid img');if(!img)return;
 img.classList.add('mehab-industry-img');img.loading='eager';img.decoding='async';img.setAttribute('fetchpriority','high');img.removeAttribute('data-src');
 Object.keys(files).forEach(function(k){var pre=new Image();pre.decoding='async';pre.src=files[k]});
 sec.querySelectorAll('[role="tab"]').forEach(function(tab){tab.addEventListener('click',function(){
  var src=files[tab.textContent.trim()];if(!src)return;
  img.loading='eager';img.decoding='async';img.setAttribute('fetchpriority','high');img.removeAttribute('data-src');
  img.onerror=function(){img.onerror=null;img.src=files['رستوران']};
  if(img.getAttribute('src')!==src)img.src=src;
  if(img.decode)img.decode().catch(function(){});
 },true)});
})();

/* Desktop-mode phone + industry panel fix 2027-01-01 */
(function(){
var MAP={'کلینیک':'/assets/sector-clinic-sabatlM_.jpg','رستوران':'/assets/sector-restaurant-BCeJeTPN.jpg','املاک':'/assets/sector-realestate-Bi25s2nQ.jpg','پوشاک':'/assets/sector-fashion-CQLdfMKm.jpg'};
Object.keys(MAP).forEach(function(k){var i=new Image();i.src=MAP[k]});
function style(){if(document.getElementById('mehab-desktop-mode'))return;var s=document.createElement('style');s.id='mehab-desktop-mode';s.textContent='@media(pointer:coarse) and (min-width:700px) and (max-width:1280px){html{font-size:21px!important}body{font-size:clamp(23px,2.6vw,27px)!important;line-height:1.95!important}p,li,summary,label,input,textarea,select,button{font-size:clamp(22px,2.5vw,26px)!important;line-height:1.9!important}h1{font-size:clamp(3.4rem,7vw,4.6rem)!important}h2{font-size:clamp(2.9rem,6vw,3.9rem)!important}h3{font-size:clamp(2.1rem,4.5vw,2.7rem)!important}.text-xs,.text-sm{font-size:clamp(19px,2.2vw,22px)!important}.mehab-tabs a{font-size:clamp(21px,2.4vw,24px)!important;padding:14px 22px!important}#clients .grid{grid-template-columns:1fr!important}}';document.head.appendChild(s)}
function fix(){style();var sec=document.getElementById('clients');if(!sec)return;var tab=sec.querySelector('[role="tab"][aria-selected="true"]');if(!tab)return;var src=MAP[tab.textContent.trim()];if(!src)return;var box=sec.querySelector('.mt-8.grid>div:first-child')||sec.querySelector('.grid>div:first-child');if(!box)return;box.classList.add('mehab-sector-bg');if(box.dataset.mehabSector!==src){box.dataset.mehabSector=src;box.style.backgroundImage='url("'+src+'")'}var img=box.querySelector('img');if(img){if(img.getAttribute('src')!==src)img.src=src;img.loading='eager';img.style.opacity='1';img.style.visibility='visible';img.style.objectFit='cover';img.style.width='100%';img.style.height='100%'}}
var busy=false;function run(){if(busy)return;busy=true;requestAnimationFrame(function(){try{fix()}finally{busy=false}})}
run();setTimeout(run,300);setTimeout(run,1200);document.addEventListener('click',function(){setTimeout(run,60);setTimeout(run,350)},true);new MutationObserver(run).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});
})();
