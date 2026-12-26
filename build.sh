node_modules/.bin/esbuild ui.js --bundle --minify --format=iife --target=es2021 --outfile=o.js --log-level=error && mkdir -p dist && python3 -c "
import gzip,base64
j=open('o.js').read().replace('</script','<\\\\/script');b=lambda p:base64.b64encode(p).decode()
open('dist/index.html','w').write(open('page.html').read().replace('/*ICONS*/','data:image/webp;base64,'+b(open('assets/icons.webp','rb').read())).replace('/*ICL*/',open('assets/icons.json').read()).replace('/*PACK*/',b(gzip.compress(open('assets/all.bin','rb').read(),9))).replace('/*FOES*/',b(open('assets/foes.bin','rb').read())).replace('/*SND*/',b(open('assets/snd.mp3','rb').read())).replace('/*SMAP*/',open('assets/snd.json').read()).replace('/*JS*/',j))" && ls -l dist
