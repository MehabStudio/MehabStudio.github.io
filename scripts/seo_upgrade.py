import os
p='index.html';t=open(p,encoding='utf-8').read()
tag='<script src="/assets/mehab-fix.js?v=20270101c" defer></script>'
if 'mehab-fix.js' not in t:
 t=t.replace('</body>',tag+'</body>',1);open(p,'w',encoding='utf-8').write(t);print('inserted')
os.remove('scripts/seo_upgrade.py')
