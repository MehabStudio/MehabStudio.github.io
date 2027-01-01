(function(){
var MAP={'کلینیک':'/assets/sector-clinic-sabatlM_.jpg','رستوران':'/assets/sector-restaurant-BCeJeTPN.jpg','املاک':'/assets/sector-realestate-Bi25s2nQ.jpg','پوشاک':'/assets/sector-fashion-CQLdfMKm.jpg'};
Object.keys(MAP).forEach(function(k){var i=new Image();i.src=MAP[k]});
function fix(){
 var sec=document.getElementById('clients');if(!sec)return;
 var src=null,tab=sec.querySelector('[role="tab"][aria-selected="true"]');
 if(tab)src=MAP[tab.textContent.trim()];
 if(!src){var h=sec.querySelector('h3');if(h)Object.keys(MAP).forEach(function(k){if(h.textContent.indexOf(k)>-1)src=MAP[k]})}
 if(!src)return;
 var grid=sec.querySelector('.grid');if(!grid)return;
 var box=grid.children[0];if(!box)return;
 box.style.position='relative';box.style.overflow='hidden';box.style.minHeight='340px';
 box.style.backgroundImage='url("'+src+'")';box.style.backgroundSize='cover';box.style.backgroundPosition='center';
 var own=box.querySelector('img.mehab-sector-img');
 if(!own){own=document.createElement('img');own.className='mehab-sector-img';own.alt='';box.appendChild(own)}
 if(own.getAttribute('src')!==src)own.src=src;
 own.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1;visibility:visible;z-index:5;pointer-events:none';
}
fix();var n=0,t=setInterval(function(){fix();if(++n>60)clearInterval(t)},500);
document.addEventListener('click',function(){setTimeout(fix,80);setTimeout(fix,400)},true);
new MutationObserver(function(){fix()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});
})();
