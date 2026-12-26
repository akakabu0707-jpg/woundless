node_modules/.bin/esbuild ui.js --bundle --minify --format=iife --target=es2021 --outfile=o.js --log-level=error && python3 one.py && ls -l dist
