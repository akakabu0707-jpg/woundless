# 焼いた形から三種の細かさを作ってまとめる
A=(); for p in c1 c2 i1 i2 k mt nd a2 b1 e1 e2 e3 e4 e5 e6 e7 e8 e9 e10 b3 b4 b2 a3 r3 r4 s1 s2 s3 s4 s5 s6 s7 s8 s9 s10 s11 mn rc ky pp nt kc w1 w2; do A+=(assets/$p.bin assets/$p.lod.bin); done; node lod.mjs ${A[@]} && python3 pack.py
