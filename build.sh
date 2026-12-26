node dup.mjs | tail -3 | grep -q "問題 0" || { node dup.mjs; echo "同じ名前の関数がある"; exit 1; }
node_modules/.bin/esbuild ui.js --bundle --minify --format=iife --target=es2021 --outfile=o.js --log-level=error && python3 one.py && ls -l dist
