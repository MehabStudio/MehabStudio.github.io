import os,re,glob
REPL=[('برای هر صنعت، زبان بصری خودش','برای هر کسب‌وکار، زبان بصری خودش'),('هر صنعت، زبان بصری خودش','هر کسب‌وکار، زبان بصری خودش'),('صنعت تخصصی','حوزه تخصصی'),('صنایع','حوزه‌های کاری'),('صنعت','حوزه کاری')]
files=glob.glob('**/*.html',recursive=True)+['assets/mehab-parallax-tabs.js']
for p in files:
 if not os.path.exists(p): continue
 t=open(p,encoding='utf-8').read();o=t
 for a,b in REPL: t=t.replace(a,b)
 t=re.sub(r"mehab-parallax-tabs\.(js|css)(\?v=[^\"' ]*)?",r'mehab-parallax-tabs.\1?v=20270101b',t)
 if t!=o: open(p,'w',encoding='utf-8').write(t);print('updated',p)
os.remove('scripts/seo_upgrade.py')
print('done')
