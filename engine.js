// 鞄 四号 — 手札から何手もつなぐ。浮かべた武器は放てる
// c=巻き a=傷 n=回数 b=守り vu=隙 wk=怯み p=毒 dr=引く kn=小刀 st=鋭さ en=巻き+ hp=命を失う ex=この戦いから消える fl=浮遊 uc=鍛えると軽くなる tag=系統
export const IT={
  sword:{g:'剣',n:'投げ剣',c:1,a:6,r:0,tx:'傷{a}。'},shield:{g:'盾',n:'銅の盾',c:1,b:5,r:0,tx:'防御{b}。'},hook:{g:'鉤',n:'鉤縄',c:1,a:4,vu:2,r:0,tx:'傷{a}。隙{vu}。'},
  knife:{g:'小',n:'小刀',c:0,a:3,ex:1,r:9,tag:'連',tx:'傷{a}。消える。'},junk:{g:'屑',n:'がらくた',c:1,ex:1,r:9,tx:'何も起きない。消える。'},
  twin:{g:'双',n:'双刃',c:1,a:4,n2:2,dr:1,r:1,tag:'鋭',tx:'傷{a}を2回。1つ引く。'},smoke:{g:'煙',n:'煙玉',c:1,b:6,dr:1,r:1,tag:'盾',tx:'防御{b}。1つ引く。'},
  rope:{g:'縄',n:'投げ縄',c:0,vu:1,dr:1,ex:1,r:1,tag:'連',tx:'隙{vu}。1つ引く。消える。'},whet:{g:'砥',n:'砥石',c:1,st:3,ex:1,r:1,tag:'鋭',tx:'鋭さ+{st}。消える。'},
  needle:{g:'針',n:'錆び針',c:0,p:4,r:1,tag:'毒',tx:'錆{p}。'},pot:{g:'壺',n:'錆の壺',c:1,p:6,all:1,r:1,tag:'毒',tx:'敵全体に錆{p}。'},
  spear:{g:'槍',n:'長槍',c:1,a:7,all:1,r:1,tag:'鋭',tx:'敵全体に傷{a}。'},hammer:{g:'槌',n:'大槌',c:2,a:15,wk:2,r:1,tag:'大',tx:'傷{a}。怯み{wk}。'},axe:{g:'斧',n:'断ち斧',c:2,a:21,r:1,tag:'大',tx:'傷{a}。'},
  tower:{g:'壁',n:'大盾',c:2,b:15,r:1,tag:'盾',tx:'防御{b}。'},spin:{g:'輪',n:'回り刃',c:1,a:3,x:'spin',r:1,tag:'連',tx:'傷{a}。このターンに使った武器の数だけ繰り返す。'},
  draw:{g:'抜',n:'早抜き',c:1,dr:2,kn:1,r:1,tag:'連',tx:'2つ引く。小刀を{kn}本加える。'},
  bundle:{g:'束',n:'小刀の束',c:1,kn:3,r:2,tag:'連',tx:'小刀を{kn}本加える。'},bash:{g:'打',n:'盾打ち',c:1,x:'bash',r:2,tag:'盾',tx:'いまの防御と同じだけ傷（{a}）。'},
  dbl:{g:'重',n:'重ね盾',c:2,x:'dbl',uc:1,r:2,tag:'盾',tx:'防御を2倍にする。'},fang:{g:'牙',n:'錆びた牙',c:1,x:'fang',uc:1,ex:1,r:2,tag:'毒',tx:'相手の錆を2倍にする。消える。'},
  great:{g:'大',n:'大剣',c:2,a:15,x:'great',r:2,tag:'鋭',tx:'傷{a}。鋭さが3倍効く。'},bolt:{g:'弩',n:'連弩',c:1,a:2,n2:4,r:2,tag:'鋭',tx:'傷{a}を4回。'},
  chance:{g:'隙',n:'隙突き',c:1,a:6,x:'chance',r:2,tag:'連',tx:'傷{a}。相手に隙があれば、巻き1が戻り、1つ引く。'},blood:{g:'血',n:'血の刃',c:0,hp:2,en:2,uc:1,ex:1,r:2,tag:'大',tx:'命を2失い、巻きを2得る。消える。'},
  rain:{g:'雨',n:'針の雨',c:1,a:2,x:'rain',r:2,tag:'毒',tx:'傷{a}。相手の錆2につき1回、繰り返す。'},gong:{g:'鑼',n:'銅鑼',c:1,a:7,x:'gong',r:2,tag:'盾',tx:'傷{a}。このターンに防御を得た回数だけ繰り返す。'},
  anvil:{g:'床',n:'金床',c:2,a:8,x:'anvil',r:2,tag:'大',tx:'このターンに使った巻き1につき、傷{v}。（いま{a}）'},volley:{g:'斉',n:'総放ち',c:1,x:'volley',uc:1,r:2,tag:'浮',tx:'いまある仕掛けをすべて、1.5倍の強さで放つ。'},
  lantern:{g:'灯',n:'吊り灯籠',c:1,fl:'lantern',v:1,b:3,r:1,tag:'浮',tx:'防御{b}。仕掛け：毎ターン、1つ多く引く。'},
  dance:{g:'舞',n:'舞い刃',c:1,fl:'dance',v:2,r:2,tag:'浮',tx:'仕掛け：武器を使うたび、敵の誰かに傷{v}。'},stone:{g:'石',n:'守り石',c:1,fl:'stone',v:4,r:1,tag:'浮',tx:'仕掛け：ターンの終わりに防御{v}。'},
  mist:{g:'霧',n:'錆の霧',c:1,fl:'mist',v:4,r:2,tag:'毒',tx:'仕掛け：ターンの終わりに敵全体へ錆{v}。'},forge:{g:'炉',n:'据え炉',c:2,fl:'forge',v:2,uc:1,r:2,tag:'鋭',tx:'仕掛け：毎ターン、鋭さ+{v}。'},
  mirror:{g:'鏡',n:'鏡盾',c:1,fl:'mirror',v:4,r:2,tag:'盾',tx:'仕掛け：防御を得るたび、敵の誰かに傷{v}。'},
  bell:{g:'鈴',n:'三つ鈴',c:1,fl:'bell',v:1,uc:1,r:3,tag:'連',tx:'仕掛け：武器を3つ使うたび、1つ引く。'},shadow:{g:'影',n:'影写し',c:2,fl:'shadow',v:1,uc:1,r:3,tag:'大',tx:'仕掛け：毎ターン、最初に傷を与える武器が二度飛ぶ。'},
  // 決め手になる品
  hone:{g:'研',n:'刃研ぎ台',c:1,fl:'hone',v:4,r:3,tag:'連',tx:'仕掛け：小刀の傷が{v}増える。'},whet2:{g:'合',n:'合わせ砥石',c:1,x:'edge2',uc:1,ex:1,r:3,tag:'鋭',tx:'鋭さを2倍にする。消える。'},
  gate:{g:'門',n:'閉じた門',c:2,fl:'gate',v:1,uc:1,r:3,tag:'盾',tx:'仕掛け：防御が、次のターンにも残る。'},basin:{g:'盤',n:'緑青の水盤',c:1,fl:'basin',v:1,uc:1,r:3,tag:'毒',tx:'仕掛け：敵の錆が減らなくなる。'},
  weight:{g:'錘',n:'落とし錘',c:3,a:36,x:'drop',r:3,tag:'大',tx:'傷{a}。これで倒すと、巻きが3戻る。'},socket:{g:'継',n:'継ぎ台',c:1,x:'cap',uc:1,ex:1,r:3,tag:'浮',tx:'置ける仕掛けが2つ増える。消える。'},
  crank:{g:'鍵',n:'起動鍵',c:1,x:'crank',uc:1,r:2,tag:'浮',tx:'いまある仕掛けを、一度ずつすぐに働かせる。'},nail:{g:'釘',n:'錆びた釘',c:1,a:7,x:'nail',v:4,r:1,tag:'毒',tx:'傷{a}。相手に錆があれば、錆{v}。'},
  coil:{g:'撥',n:'溜めばね',c:1,b:5,x:'coil',r:1,tag:'大',tx:'防御{b}。次のターン、巻きが2増える。'},
  // 手数
  fling:{g:'扇',n:'飛び扇',c:1,a:5,x:'flow',r:1,tag:'連',tx:'傷{a}。このターン3つ目以降の武器なら、巻き1が戻る。'},orbit:{g:'環',n:'戻り輪',c:1,a:9,x:'back',r:1,tag:'連',tx:'傷{a}。使うと、山札のいちばん上に戻る。'},
  quiver:{g:'袖',n:'袖仕込み',c:1,x:'quiv',r:2,tag:'連',tx:'小刀を1本加える。使った武器2つにつき、もう1本。'},wire:{g:'糸',n:'鋼糸',c:0,a:2,dr:1,r:2,tag:'連',tx:'傷{a}。1つ引く。'},
  mill:{g:'臼',n:'挽き臼',c:1,fl:'mill',v:4,r:2,tag:'連',tx:'仕掛け：武器が消えるたび、敵の誰かに傷{v}。'},flute:{g:'笛',n:'呼子笛',c:0,x:'flute',dr:2,r:1,tag:'連',tx:'1つ引く。次に使う武器の巻きが1軽くなる。'},
  storm:{g:'函',n:'刃の箱',c:2,x:'storm',uc:1,ex:1,r:3,tag:'連',tx:'手がいっぱいになるまで、小刀を加える。消える。'},
  // 鋭さ
  saber:{g:'曲',n:'曲刀',c:1,a:5,st:1,r:1,tag:'鋭',tx:'傷{a}。鋭さ+{st}。'},saw:{g:'鋸',n:'丸鋸',c:1,a:2,n2:3,all:1,r:2,tag:'鋭',tx:'敵全体に傷{a}を3回。'},lance:{g:'突',n:'突撃槍',c:2,a:8,n2:2,dr:1,r:1,tag:'鋭',tx:'傷{a}を2回。1つ引く。'},
  ink:{g:'油',n:'研ぎ油',c:0,x:'tst',v:4,r:1,tag:'鋭',tx:'このターンだけ、鋭さ+{v}。'},grindw:{g:'車',n:'研ぎ輪',c:1,fl:'grindw',v:1,r:2,tag:'鋭',tx:'仕掛け：傷を与える武器を3つ使うたび、鋭さ+{v}。'},
  kata:{g:'型',n:'重ね刃',c:1,a:6,x:'grow',v:4,r:1,tag:'鋭',tx:'傷{a}。使うたび、この戦いの間は傷が{v}増える。'},exec:{g:'止',n:'断頭刃',c:1,a:9,x:'exec',r:2,tag:'鋭',tx:'傷{a}。相手の命が3割以下なら、傷が3倍。'},
  // 錆
  acid:{g:'瓶',n:'錆水の瓶',c:1,p:4,wk:1,r:1,tag:'毒',tx:'錆{p}。怯み{wk}。'},leech:{g:'吸',n:'錆吸い',c:1,a:4,x:'leech',r:2,tag:'毒',tx:'傷{a}。相手の錆の分だけ防御（18まで）。'},
  detox:{g:'剥',n:'錆落とし',c:1,x:'detox',uc:1,ex:1,r:3,tag:'毒',tx:'相手の錆をすべて剥がし、その3倍の傷。消える。'},salt:{g:'塩',n:'塩袋',c:0,p:2,all:1,x:'strip',r:1,tag:'毒',tx:'敵全体の防御を消し、錆{p}。'},
  corro:{g:'腐',n:'腐れ斧',c:2,a:13,x:'corro',r:2,tag:'毒',tx:'傷{a}。通った傷の半分だけ錆。'},drip:{g:'滴',n:'滴り管',c:2,fl:'drip',v:1,uc:1,r:3,tag:'毒',tx:'仕掛け：武器で傷を与えるたび、錆{v}。'},
  spread:{g:'移',n:'移り錆',c:1,p:5,x:'spread',r:2,tag:'毒',tx:'錆{p}。相手の錆を、ほかの敵にも同じだけ移す。'},
  // 防御
  buck:{g:'小',n:'小盾',c:0,b:3,r:1,tag:'盾',tx:'防御{b}。'},thorn:{g:'棘',n:'棘の盾',c:1,b:6,x:'thorn',v:3,r:1,tag:'盾',tx:'防御{b}。このターン、攻撃されるたび傷{v}を返す。'},wall:{g:'帳',n:'鉄の帳',c:3,b:24,r:2,tag:'盾',tx:'防御{b}。'},
  ram:{g:'破',n:'破城槌',c:2,a:13,x:'ram',r:2,tag:'盾',tx:'傷{a}。防御が15以上なら、傷が2倍。'},post:{g:'番',n:'番兵の兜',c:1,fl:'post',v:9,r:2,tag:'盾',tx:'仕掛け：攻撃を防ぎきるたび、相手に傷{v}。'},
  mail:{g:'鎖',n:'鎖帷子',c:1,x:'dx',v:2,ex:1,r:1,tag:'盾',tx:'この戦いの間、武器で得る防御が{v}増える。消える。'},parry:{g:'流',n:'受け流し',c:1,b:5,x:'parry',r:1,tag:'盾',tx:'防御{b}。敵が攻撃してくるなら、もう一度。'},
  // 大技
  maul:{g:'球',n:'大鉄球',c:3,a:24,all:1,r:2,tag:'大',tx:'敵全体に傷{a}。'},drill:{g:'穿',n:'穿孔機',c:2,a:16,x:'pierce',r:1,tag:'大',tx:'傷{a}。防御を通り抜ける。'},cannon:{g:'砲',n:'臼砲',c:0,a:9,x:'xc',r:3,tag:'大',tx:'残りの巻きをすべて使い、巻き1につき傷{a}を1回。'},
  wind:{g:'発',n:'予備の発条',c:0,en:1,ex:1,r:1,tag:'大',tx:'巻きを{en}得る。消える。'},keep:{g:'蓄',n:'蓄え箱',c:1,fl:'keep',v:1,uc:1,r:2,tag:'大',tx:'仕掛け：余った巻きが、次のターンに残る。'},
  pile:{g:'杭',n:'杭打ち',c:3,a:24,x:'pile',r:2,tag:'大',tx:'傷{a}。使うたび、この戦いの間は巻きが1軽くなる。'},giant:{g:'鐘',n:'釣鐘落とし',c:4,a:54,r:3,tag:'大',tx:'傷{a}。'},
  // 仕掛け
  turret:{g:'据',n:'据え弩',c:1,fl:'turret',v:7,r:1,tag:'浮',tx:'仕掛け：ターンの終わりに、敵の誰かに傷{v}。'},incense:{g:'香',n:'香炉',c:2,fl:'incense',v:1,uc:1,r:3,tag:'浮',tx:'仕掛け：ターンの終わりに、敵全体を怯ませる。'},
  magnet:{g:'磁',n:'磁石',c:1,b:4,x:'mag',r:1,tag:'浮',tx:'防御{b}。使い終えた武器のうち、いちばん重い1つを手に戻す。'},gearb:{g:'副',n:'副ぜんまい',c:2,fl:'gearb',v:1,uc:1,r:3,tag:'浮',tx:'仕掛け：毎ターン、巻き+{v}。'},
  trap:{g:'罠',n:'とらばさみ',c:1,fl:'trap',v:5,r:1,tag:'浮',tx:'仕掛け：攻撃されるたび、相手に傷{v}。'},clone:{g:'型',n:'写し型',c:1,x:'clone',uc:1,ex:1,r:3,tag:'浮',tx:'いちばん新しい仕掛けを、もう1つ置く。消える。'},
  reel:{g:'巻',n:'巻き取り機',c:0,x:'reel',r:2,tag:'浮',tx:'いちばん古い仕掛けを手に戻し、巻きを2得る。'},
};
export const TAG={連:'手数',鋭:'鋭さ',毒:'錆',盾:'防御',大:'大技',浮:'仕掛け'};
export const RE={
  sheath:{n:'小刀の鞘',d:'毎ターン、小刀を1本加える。'},lens:{n:'割れた片眼鏡',d:'隙のある敵への傷が、1.5倍から2倍になる。'},vial:{n:'塩水の小瓶',d:'錆を与えるたび、錆が1多い。'},
  moss:{n:'苔むした盾',d:'防御が、次のターンに半分残る。'},wing:{n:'羽根飾り',d:'1ターンに5つ目の武器を使うと、巻きが2戻る。'},light:{n:'軽い手袋',d:'巻き0の武器の傷が2増える。'},
  edge:{n:'研ぎ師の布',d:'戦いの始めに鋭さ+2。'},ember:{n:'消えない残り火',d:'武器が消えるたび、防御2。'},heavy:{n:'重い腕輪',d:'巻き2の武器を使うと、1つ引く。'},
  string:{n:'操り糸',d:'放った仕掛けの傷が6増える。'},nest:{n:'鳥の巣',d:'仕掛けを使うたび、防御4。'},
  pain:{n:'痛みの数珠',d:'命が半分以下のとき、毎ターン巻き+1。'},
  bolts:{n:'鋲打ちの胸当て',d:'戦いの始めに、防御8。'},wick:{n:'長い灯心',d:'戦いの最初のターン、2つ多く引く。'},pins:{n:'錆びた針山',d:'戦いの始めに、敵全体へ錆3。'},
  knuck:{n:'鉄の指輪',d:'毎ターン、最初に傷を与える武器の傷が5増える。'},watch:{n:'遅れる懐中時計',d:'3ターン目の始めに、巻き+2。'},compass:{n:'止まった羅針',d:'使った武器が3つ以下なら、次のターンの巻き+1。'},
  briar:{n:'茨の輪',d:'攻撃されるたび、相手に傷3。'},coin:{n:'曲がった銅貨',d:'店の値が、2割安くなる。'},seed:{n:'鉄の種',d:'受け取ると、命の上限が10増える。'},tooth:{n:'獣の牙',d:'敵を倒すたび、巻き+1。1つ引く。'},
  veil:{n:'割れた面',d:'隙や怯みを、1多く与える。'},peg:{n:'飾り釘',d:'仕掛けを、1つ多く置ける。'},spare:{n:'予備の心棒',d:'命が尽きたとき、一度だけ命20で起き上がる。'},oilcan:{n:'油差し',d:'戦いに勝つたび、命が4戻る。'},
  cup:{n:'銀の杯',d:'休憩で戻る命が、12増える。'},abacus:{n:'古い算盤',d:'武器を10使うたび、防御6。'},wallet:{n:'商人の財布',d:'戦いで得るねじが、3割増える。'},drawer:{n:'四段の引き出し',d:'戦いの報酬の武器を、4つから選べる。'},clap:{n:'鳴子',d:'強敵とボスの戦いの始めに、巻き+2。'},
  // ボスの遺物
  heart:{r:2,n:'鉄の心臓',d:'毎ターン、巻き+1。休憩で、命が戻らなくなる。'},crown:{r:2,n:'歪んだ冠',d:'毎ターン、巻き+1。戦いで、ねじを得られなくなる。'},handless:{r:2,n:'針のない時計',d:'毎ターン、巻き+1。受け取ると、命の上限が16減る。'},
  cage:{r:2,n:'大きな鳥籠',d:'仕掛けを2つ多く置け、放つのに巻きがいらない。'},pact:{r:2,n:'血の契約書',d:'武器の傷が、3割増える。毎ターン、命を1失う。'},sack:{r:2,n:'底のない袋',d:'毎ターン2つ多く引く。戦いにがらくたが3つ混ざる。'},
  scis:{r:2,n:'裁ち鋏',d:'受け取ると、武器を3つ捨てる。'},mallet:{r:2,n:'親方の槌',d:'受け取ると、武器を5つ鍛える。'},amber:{r:2,n:'琥珀の目',d:'戦いの最初のターン、巻き+3。'},
  bangle:{n:'銀の腕輪',d:'防御を得る武器を3つ使うたび、防御5。'},quill:{n:'鉄のペン先',d:'傷を与える武器を10使うたび、その傷が2倍になる。'},clover:{n:'四つ歯の歯車',d:'受け取る武器が、鍛えられていることが増える。'},horn:{n:'角笛',d:'戦いの始めに、敵全体へ隙2。'},
  torch:{n:'手燭',d:'戦いの最初のターン、巻き+2。'},sundial:{n:'日時計',d:'山札を切り直すたび、巻き+1。'},flint:{n:'火打ち石',d:'巻き0の武器を2つ使うたび、1つ引く。'},pulley:{n:'滑車',d:'巻き3以上の武器が、1軽くなる。'},
  mortar:{n:'薬研',d:'錆びた敵が倒れると、その錆がほかの敵へ移る。'},slough:{n:'蛇の抜け殻',d:'錆びた敵から受ける傷が、3減る。'},scarab:{n:'甲虫の殻',d:'一度に受ける傷が5以下なら、1になる。'},ironpot:{n:'鉄瓶',d:'休んだあとの戦いは、最初のターンに巻き+2。'},
  pillow:{n:'古い枕',d:'休憩のあと、武器を1つ選べる。'},ticket:{n:'木戸札',d:'出来事に出会うたび、ねじを25得る。'},bank:{n:'貯金箱',d:'階を登るたび、ねじを9得る。'},medal:{n:'勲章',d:'強敵を倒すたび、命の上限が4増える。'},
  bcandle:{n:'黒い蝋燭',d:'命が半分以下の間、武器の傷が3増える。'},echo:{n:'こだま貝',d:'戦いで最初に使う武器は、手に戻る。'},rosin:{n:'松脂',d:'ターンの終わりに、いちばん重い武器が手に残る。'},gyro:{n:'地球ごま',d:'使わなかった巻きが、1だけ次のターンに残る。'},
  calendar:{n:'石の暦',d:'5ターン目の終わりに、敵全体へ傷40。'},joss:{n:'線香',d:'4ターンに一度、受ける傷がすべて1になる。'},opener:{n:'紙切り',d:'1ターンに傷を与える武器を3つ使うと、敵全体へ傷6。'},ironfan:{n:'鉄扇',d:'1ターンに傷を与える武器を3つ使うと、防御5。'},
  crossstar:{n:'十字の星',d:'1ターンに傷を与える武器を3つ使うと、鋭さ+1。'},bobbin:{n:'糸車',d:'手の武器がなくなると、1つ引く。'},dustpan:{n:'塵取り',d:'がらくたを使うと、2つ引く。'},oilpaper:{n:'油紙',d:'仕掛けが外れるたび、防御7。'},
  seedoil:{n:'種油',d:'そのターンで最初に仕掛けを置くと、巻き+1。'},tongs:{n:'火箸',d:'鍛えた武器の傷が、2増える。'},amulet:{n:'身代わり札',d:'戦いごとに一度、10以上の傷が半分になる。'},bowl:{n:'托鉢の椀',d:'武器の報酬を受け取らないと、命の上限が2増える。'},
  stamp:{n:'検印',d:'店で武器を捨てる値が、いつも30になる。'},gourd:{n:'瓢箪',d:'命が戻る量が、半分増える。'},pebble:{n:'小さな砥石',d:'小刀の傷が3増える。'},mercury:{n:'水銀の玉',d:'ターンの始めに、敵全体へ傷3。'},
  comb:{n:'鼈甲の櫛',d:'戦いごとに、最初に打った敵へ隙2。'},ironden:{n:'鉄の賽',d:'戦いの始めに、鋭さか、武器で得る防御が1〜3増える。'},
  // ボスの遺物
  kiln:{r:2,n:'小さな炉',d:'毎ターン、巻き+1。武器の報酬が、2つからになる。'},collar:{r:2,n:'番犬の首輪',d:'強敵とボスの戦いでは、毎ターン巻き+1。'},crackbell:{r:2,n:'割れ鐘',d:'受け取ると、遺物を3つ選べる。がらくたが3つ混ざる。'},pandora:{r:2,n:'開かずの箱',d:'受け取ると、投げ剣と銅の盾が、すべて別の武器に変わる。'},
  frost:{r:2,n:'凍った目',d:'ターンが終わっても、手の武器が残る。'},invneedle:{r:2,n:'逆さの針',d:'毎ターン、巻き+1。敵がみな、力+1で始まる。'},velvet:{r:2,n:'天鵞絨の輪',d:'毎ターン、巻き+1。1ターンに使える武器が7つまでになる。'},fusedlock:{r:2,n:'溶けた錠',d:'毎ターン、巻き+1。休憩で、武器を鍛えられなくなる。'},
  // 出来事でだけ手に入る遺物
  egg:{r:3,n:'冷たい卵',d:'拾ったあと、戦いに4回勝つと孵り、遺物を1つ選べる。'},mien:{r:3,n:'役者の面',d:'戦いの始めに、敵全体を怯ませる。'},ledger:{r:3,n:'名簿の頁',d:'敵を12体倒すたび、戦いの始めの鋭さが1増える。'},spoon:{r:3,n:'曲がった匙',d:'消えるはずの武器が、半々で残る。'},
  whand:{r:3,n:'木の手',d:'強敵を倒すと、遺物をもう1つ選べる。'},pipe:{r:3,n:'煙管',d:'仕掛けを放つたび、防御6。'},idol:{r:3,n:'顔のない像',d:'毎ターン、1つ多く引く。受け取ると、命の上限が8減る。'},redstring:{r:3,n:'赤い糸',d:'ボスとの戦いの始めに、命が12戻る。'},
};
const A=(a,h=1)=>({k:'a',a,h}),B=b=>({k:'b',b}),S=s=>({k:'s',s}),F=w=>({k:'f',w}),J=()=>({k:'j'}),W=()=>({k:'w'}),X=(k,o={})=>({k,...o});
export const EN={candle:{n:'燭の侍女',hp:20,ac:[A(6),A(3,2)]},umb:{n:'刃の踊り子',hp:42,ac:[A(10),B(7),A(7)]},shears:{n:'刃鳥',hp:24,ac:[A(3,3),A(6)]},drum:{n:'弔鐘の僧',hp:38,ac:[S(2),A(6),A(7)]},purse:{n:'真鍮の猟犬',hp:46,ac:[J(),A(11),A(5,2)]},door:{n:'鉄扉の門番',hp:78,ac:[B(10),A(14),A(9)]},mirror:{n:'星読み',hp:58,ac:[F(2),A(12),S(2)]},clock:{n:'刻の処刑人',hp:120,seq:1,ac:[W(),A(26),B(14)]},knight:{n:'轍の騎士',hp:92,ac:[A(15),B(12),A(6,3)]},
  coal:{n:'火種を負う者',hp:30,seq:1,tx:'背の火縄が尽きると、爆ぜて消える。',ac:[A(4),A(5),X('x',{a:18})]},
  rat:{n:'掠め鼠',hp:32,seq:1,tx:'ねじを盗んで逃げる。倒せば取り返せる。',ac:[X('t',{a:5,m:14}),X('t',{a:5,m:14}),B(8),X('r')]},
  smith:{n:'百錬の鍛冶',hp:98,temper:3,tx:'3回打たれるたび、力+1。',ac:[A(10),B(9),A(4,2)]},
  spool:{n:'糸繰りの針子',hp:46,tx:'糸を絡め、手の武器を1つ使えなくする。',ac:[X('v',{n:1}),A(10),A(4,3)]},
  jug:{n:'転ばぬ道化',hp:42,dodge:1,tx:'毎ターン、最初の一撃をかわす。',ac:[A(8),A(3,3),S(2)]},
  tea:{n:'献杯の従者',hp:34,tx:'杯を配り、敵全体の命や力を増やす。',ac:[X('h',{n:.16}),A(6),X('c',{s:2})]},
  jack:{n:'嗤う箱',hp:50,seq:1,tx:'閉じている間は、どんな傷も1になる。',ac:[X('z'),A(19),A(6,2)]},
  judge:{n:'秤の裁き手',hp:98,tx:'使った武器が多いほど、裁きの傷が重い。',ac:[X('q',{a:3}),A(11),B(10)]},
  garg:{n:'雨樋の獣',hp:62,keep:1,tx:'防御が消えずに積もる。',ac:[B(12),A(13),A(6,2)]},
  pend:{n:'振り子の骸',hp:58,seq:1,swing:4,tx:'打つたび、次の一撃が重くなる。',ac:[W(),A(20)]},
  organ:{n:'風琴の楽長',hp:52,tx:'弾くたび、敵全体の力が増える。',ac:[X('c',{s:1}),A(8),X('c',{s:1}),F(1),A(4,3)]},
  copy:{n:'鏡抱き',hp:46,seq:1,tx:'受けた中でいちばん重い一撃を、写して返す。',ac:[X('y',{lo:6,hi:17}),A(9),B(9)]},
  sentry:{n:'鐘楼の衛士',hp:60,th:2,tx:'武器で打つたび、棘が返る。',ac:[A(13),B(8),A(5,3)]},
  matry:{n:'入れ子の母',hp:72,nest:1,tx:'倒すと、中から2体出てくる。',ac:[A(14),B(12),A(5,3)]},
  matryb:{n:'入れ子の娘',hp:34,sub:1,ac:[A(8),A(4,2)]},
  master:{n:'人形遣い',hp:84,seq:1,half:1,tx:'吊り人形が動いている間、傷が半分になる。',ac:[X('n',{en:'pup',n:2}),A(12),X('c',{s:2}),A(5,3)]},
  pup:{n:'吊り人形',hp:15,sub:1,ac:[A(5),A(6)]},
  crab:{n:'鋳鉄の蟹',hp:36,armor:2,tx:'殻が硬く、一撃ごとの傷が減る。',ac:[A(8),B(7),A(4,2)]},
  moth:{n:'煤蛾',hp:25,tx:'通ると火傷になる。火傷は、ターンの終わりに命を減らす。',ac:[X('a',{a:4,h:1,bu:3}),A(6),X('a',{a:2,h:2,bu:1})]},
  spintop:{n:'狂い独楽',hp:34,seq:1,swing:-3,tx:'回り疲れるほど、打つ力が弱まる。',ac:[A(12)]},
  pavise:{n:'不退の盾',hp:42,taunt:1,tx:'立っている間、ほかの敵を狙えない。',ac:[B(8),A(7)]},
  kettle:{n:'煮え立つ釜',hp:40,boil:3,tx:'打たれずにいると湯が沸き、力+3。',ac:[A(6),A(8),B(6)]},
  bear:{n:'微睡む熊',hp:94,seq:1,sleep:3,tx:'3ターンのあいだ眠る。傷つけると起きる。',ac:[A(15),A(6,2),F(1)]},
  monkey:{n:'攫い猿',hp:50,seq:1,tx:'武器を1つ盗む。倒せば戻る。',ac:[X('g'),A(12),A(4,3)]},
  lnka:{n:'繋がれた兄',hp:38,link:1,tx:'傷を半分ずつ分け合う。片方が倒れると、残りの力が増える。',ac:[A(8),A(4,2)]},lnkb:{n:'繋がれた弟',hp:30,link:1,tx:'傷を半分ずつ分け合う。片方が倒れると、残りの力が増える。',ac:[B(6),A(9)]},
  tort:{n:'刻を負う亀',hp:58,seq:1,shell:1,tx:'籠もる間は傷が半分、首を出す間は1.5倍。',ac:[B(9),A(16),B(9),A(6,3)]},
  bug:{n:'発条喰らい',hp:40,tx:'打つたび巻きを喰い、次のターンの巻きを1減らす。',ac:[X('u',{a:6}),A(9),S(2)]},
  pyro:{n:'火薬の調合師',hp:42,seq:1,tx:'火薬は2ターン後に爆ぜる。倒せば消える。',ac:[X('m',{a:14}),A(5),A(7)]},
  cuckoo:{n:'鳴き止まぬ時計',hp:94,seq:1,tx:'鳩を出し続ける。時計が止まれば、鳩も止まる。',ac:[X('n',{en:'dove',add:1,n:2}),A(12),X('n',{en:'dove',add:1,n:2}),A(5,3)]},
  dove:{n:'時告げ鳩',hp:11,sub:1,ac:[A(5),A(6)]},
  phantom:{n:'帷子の影',hp:46,tx:'打つ手が、防御をすり抜けることがある。',ac:[X('a',{a:6,h:1,pc:1}),A(11),X('a',{a:3,h:2,pc:1})]},
  mosq:{n:'血啜り',hp:44,tx:'通った傷の倍だけ、命を吸う。',ac:[X('a',{a:6,h:2,dr:2}),X('a',{a:11,h:1,dr:2}),S(2)]},
  wrecker:{n:'吊り鉤の解体人',hp:58,tx:'いちばん古い仕掛けを、1つ外す。',ac:[X('k',{a:9}),A(14),B(10)]},
  mourner:{n:'黒衣の寡婦',hp:50,venge:3,tx:'ほかの敵が倒れるたび、力+3。',ac:[A(9),X('h',{n:.10}),A(5,2)]},
  sandglass:{n:'尽きゆく砂時計',hp:58,seq:1,tx:'砂が落ちるほど傷が重くなり、5ターン目に止まる。',ac:[A(5),A(9),A(14),A(20),X('o')]},
  hydra:{n:'三つ首の大蛇',hp:114,heads:3,tx:'命が3分の1減るたび、首が1つ落ちる。',ac:[X('a',{a:6,hd:1}),B(10),X('a',{a:7,hd:1}),A(14)]},
  snail:{n:'鉛の巡礼',hp:46,crush:1,tx:'打たれると、防御が2倍減る。',ac:[X('a',{a:8,h:1,cr:1}),B(7),X('a',{a:6,h:1,cr:1})]},
  angler:{n:'底灯り',hp:34,dark:1,tx:'傷つけるまで、次の手が見えない。',ac:[A(12),B(7),A(4,3),S(1)]},
  patch:{n:'縫い目の子',hp:24,undy:.35,tx:'一度だけ、縫い直して起き上がる。',ac:[A(7),A(3,3),B(6)]},
  tin:{n:'錫の歩兵',hp:14,rank:2,tx:'並ぶ仲間が多いほど、傷が重い。',ac:[A(5),A(5),B(6)]},
  toad:{n:'息呑みの蝦蟇',hp:100,seq:1,gasp:.18,tx:'膨らんだ所を深く傷つけると、しぼんで隙ができる。',ac:[W(),X('a',{a:32,h:1,gp:1}),A(10),A(5,3)]},
  metro:{n:'揺るがぬ拍',hp:54,seq:1,beat:1,tx:'弱拍に使った武器は、傷が半分になる。',ac:[A(10),B(9),A(4,3)]},
  cat:{n:'鈴を失くした猫',hp:46,tx:'爪で傷を受けると、次に引く武器が1つ減る。',ac:[X('d',{a:5,h:2}),A(11),S(2)]},
  hedge:{n:'逆立つ針山',hp:46,curl:2,tx:'打たれるたびに丸まり、防御が増える。',ac:[A(3,3),A(10),F(1)]},
  gramo:{n:'嗄れた歌姫',hp:52,groove:1,tx:'同じターンに同じ武器をまた使うと、傷が半分になる。',ac:[A(11),X('c',{s:1}),A(3,4)]},
  horse:{n:'終夜の木馬',hp:114,seq:1,turn:1,tx:'武器を使うたび、次の手が回る。',ac:[A(20),A(12),A(4,4),X('a',{a:8,h:1,gs:2})]},
  owl:{n:'音のない梟',hp:52,bare:1,tx:'防御がない時に打たれると、傷が2倍になる。',ac:[A(10),B(10),A(5,2)]},
  gale:{n:'風を挽く巨人',hp:68,seq:1,wind:5,tx:'ターンが進むたび、打つ回数が増える。',ac:[A(4)]},
  crow:{n:'刃を啄む烏',hp:30,tx:'傷を受けると、鋭さを1つ奪われる。',ac:[X('l',{a:4,h:2}),A(8),B(6)]},
  angel:{n:'手を組んだ天使',hp:62,seq:1,still:3,tx:'傷つけた時だけ動く。動かない間は、力が3ずつ増える。',ac:[A(18),A(6,3)]},
  rhino:{n:'破城の犀',hp:106,seq:1,armor:2.5,tx:'命が半分になると鎧が砕け、暴れだす。',ac:[A(17),B(14),A(8,2)],ac2:[W(),A(30),A(6,4)]},
  chess:{n:'盤上の主',hp:118,boss:1,seq:1,chess:1,tx:'王手の武器を使えば傷、残せば相手の力が増える。',ac:[A(10),B(12),A(4,3),S(1)]},
  loom:{n:'終わらぬ機織り',hp:132,boss:1,seq:1,loom:3,tx:'糸3本ごとに、引く数が1減る。打つと1本切れる。',ac:[A(12),B(10),A(4,4),F(1)]},
  stoker:{n:'眠らぬ火夫',hp:146,boss:1,heat:9,tx:'武器を使うと熱が上がり、9で火を噴いて隙ができる。',ac:[A(10),B(11),A(5,3),A(13)]},
  twa:{n:'右巻きの片割れ',hp:62,boss:1,tw:1,tx:'片方が動く限り、倒れたほうを巻き直す。',ac:[A(8),S(1),A(4,3)]},twb:{n:'左巻きの片割れ',hp:62,boss:1,tw:1,tx:'片方が動く限り、倒れたほうを巻き直す。',ac:[B(10),A(9),A(5,2)]},
  lock:{n:'錠前の番人',hp:158,boss:1,ac:[J(),A(15),A(6,3),S(2)]},king:{n:'剣呑の王',hp:380,boss:1,seq:1,tx:'武器を呑み、力に変える。命が半分で暴れだす。',ac:[A(16),F(2),A(6,4),W(),A(36),X('e'),J()],ac2:[X('e'),A(8,3),W(),A(40),A(20)]},
  orrery:{n:'蝕を待つ女王',hp:335,boss:1,seq:1,tx:'蝕の間に与えた傷の半分を、打ち返してくる。',ac:[A(15),X('i',{hi:44}),A(6,4),S(3),X('i',{hi:44}),A(28)],ac2:[X('i',{hi:52}),A(8,4),A(24),X('i',{hi:52}),W(),A(40)]},
  drake:{n:'千年を巻く竜',hp:290,boss:1,seq:1,plates:4,tx:'鱗が残る間は傷が半分。打つたびに1枚剥がれ、毎ターン生え揃う。',ac:[A(15),A(5,4),W(),X('a',{a:24,h:1,bu:5,fire:1}),B(20)],ac2:[A(6,4),W(),X('a',{a:30,h:1,bu:7,fire:1}),A(20)]},
  prior:{n:'先に登った者',hp:378,boss:1,mi:{n:A(30),a:A(20),b:X('a',{a:13,h:1,pc:1}),s:X('a',{a:8,h:1,gs:3})},tx:'最後に使った武器で、返す手が変わる。',ac:[A(30)],ac2:[A(30)]}};
export const FIN=['king','orrery','drake','prior'];
// 三つのステージ。place=場所の番号。最後のボスだけ文字盤の裏で戦う
export const STG=[{n:'炉のある地下',v:['炉のある地下','水車の間','人形塚'],b:[['lock'],['stoker'],['twa','twb']]},{n:'歯車の広間',v:['歯車の広間','糸繰りの間','譜の間'],b:[['clock'],['chess'],['loom']]},{n:'鐘楼',v:['鐘楼','星見の間','風車の間'],b:[['king']]}],FL=9,PLC=[[0,4,5],[1,6,7],[2,8,9]],placeOf=G=>G.sg===2&&G.fr===FL-1?3:PLC[G.sg][G.vw?.[G.sg]|0]??G.sg,stn=G=>STG[G.sg].v?.[G.vw?.[G.sg]|0]??STG[G.sg].n;
const POOL=[{a:[['candle','candle'],['umb'],['shears','candle'],['drum'],['rat'],['coal','candle'],['moth','moth'],['spintop'],['kettle'],['crab'],['snail'],['angler'],['patch'],['tin','tin']],b:[['purse'],['drum','candle'],['shears','shears'],['coal','coal'],['rat','candle'],['drum','shears'],['umb','candle'],['coal','shears'],['candle','candle','candle'],['rat','rat'],['pavise','moth'],['pavise','shears'],['crab','candle'],['spintop','candle'],['kettle','moth'],['crab','moth'],['spintop','moth'],['pavise','kettle'],['moth','moth','candle'],['snail','candle'],['snail','moth'],['angler','shears'],['angler','candle'],['patch','patch'],['patch','kettle'],['tin','tin','tin'],['pavise','tin'],['angler','crab'],['patch','drum']],e:[['door'],['smith'],['bear'],['purse','shears'],['toad']]},
 {a:[['jug'],['spool','candle'],['mirror','candle'],['tea','umb'],['jack'],['monkey'],['lnka','lnkb'],['tort'],['bug','candle'],['pyro'],['metro'],['cat','candle'],['hedge'],['gramo']],b:[['jug','umb'],['tea','purse'],['spool','jug'],['jack','candle'],['mirror','tea'],['jack','shears'],['umb','umb'],['tea','jug','candle'],['mirror','purse'],['drum','tea','shears'],['spool','coal'],['monkey','bug'],['tort','candle'],['pyro','moth'],['pyro','pavise'],['bug','bug'],['monkey','tea'],['tort','tea'],['bug','spool'],['crab','pyro'],['lnka','lnkb'],['metro','jug'],['metro','tea'],['cat','cat'],['cat','bug'],['hedge','spool'],['hedge','moth'],['gramo','mirror'],['gramo','tea'],['patch','gramo'],['angler','monkey'],['snail','cat'],['tin','tin','tea']],e:[['knight'],['judge'],['cuckoo'],['door','tea'],['purse','purse'],['horse']]},
 {a:[['pend'],['sentry'],['garg'],['copy','shears'],['organ','umb'],['phantom'],['mosq'],['sandglass'],['wrecker'],['mourner','moth'],['owl'],['gale'],['crow','crow'],['angel','candle']],b:[['sentry','candle'],['garg','copy'],['organ','sentry'],['pend','tea'],['copy','copy'],['organ','pend'],['garg','coal'],['sentry','shears'],['jack','shears'],['organ','mirror'],['pend','coal'],['copy','spool'],['phantom','mosq'],['mourner','candle','candle'],['sandglass','tea'],['wrecker','candle'],['phantom','candle'],['mosq','mosq'],['sandglass','pavise'],['wrecker','tea'],['mourner','moth','candle'],['mosq','organ'],['phantom','tort'],['owl','copy'],['owl','wrecker'],['gale','pavise'],['gale','candle'],['crow','sentry'],['crow','crow','organ'],['angel','phantom'],['angel','moth','moth'],['owl','candle'],['metro','sandglass'],['snail','garg'],['angel','tea']],e:[['matry'],['master'],['hydra'],['knight','candle'],['clock'],['rhino']]}];
export const D={hp:[[1.13,1.55],[1.78,2.28],[2.45,3.0]],at:[[1.13,1.38],[1.50,1.76],[1.86,2.12]],boss:[[1.65,1.38],[3.1,1.52],[1.92,1.64]],el:[1.25,1.1]};
// 強敵だけの性質
export const TR={grd:'毎ターン防御が増える',str:'2ターンごとに力が増す'};
const ELT={door:'grd',lock:'grd',smith:0,judge:0,matry:0,master:0,bear:0,cuckoo:0,hydra:0,toad:0,horse:0,rhino:0};export const trOf=n=>n.en[0]in ELT?ELT[n.en[0]]:'str';
export const rnd=o=>{let t=(o.s=(o.s+0x6D2B79F5)>>>0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};
export const pick=(o,a)=>a[Math.floor(rnd(o)*a.length)];
const shuf=(G,a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(G)*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const has=(G,r)=>G.re.includes(r);
// 持っている巻き鍵の効果。G.ky=[[効果,値],…]
export const kv=(G,k)=>{let n=0;if(G.ky)for(const q of G.ky)if(q[0]===k)n+=q[1];return n;};
export const val=(i,k)=>{const d=IT[i.k],v=d[k]||0;if(!i.lv||d.uc||!v)return v;return k==='a'||k==='b'?Math.ceil(v*1.4):k==='kn'||k==='p'||k==='st'||k==='vu'||k==='wk'||k==='v'||k==='en'?v+(k==='p'?2:1):v;};
export const cost=i=>Math.max(0,IT[i.k].c-(i.lv&&IT[i.k].uc?1:0)-(i.d1||0)-(i.cd||0));
// 深更: 0=標準。1以上は、下の決まりが上から順に重なっていく
export const ASC=['','時守が待つ。敵が強まり、ラスボスが変わる。','強敵の命と傷が増える。','ふつうの敵の傷が増える。','ボスを倒したあと、命があまり戻らない。','がらくたを2つ持って始まる。','得るねじが、3割減る。','ふつうの敵の命が増える。','ボスの命と傷が増える。','休憩で戻る命が減る。','最後のボスが、2体続く。'];
const as=(G,n)=>(G.asc||0)>=n;
/* 極夜: 深更Ⅹの先。Ⅹまでの決まりがすべて続き、段が上がるほど敵が強まる。段に終わりは無い
   場所が変わるたびに「夜」を3つの中から選ぶ。選んだ決まりは旅の終わりまで続く。G.lw=選んだ夜 */
export const NIGHT={
  thin:{n:'痩せる夜',d:'命の上限が15減る。',go(G){G.mhp-=15;G.hp=Math.min(G.hp,G.mhp);}},
  late:{n:'寝過ごす夜',d:'戦いの最初のターン、巻きが1少ない。'},
  shield:{n:'盾の薄い夜',d:'武器で得る防御が1減る。'},
  count:{n:'数える夜',d:'1ターンに使える武器は6つまで。'},
  load:{n:'荷の重い夜',d:'戦いの始めに、がらくたが1つ混ざる。'},
  dear:{n:'高くつく夜',d:'店の値が5割上がる。'},
  few:{n:'選べない夜',d:'受け取る武器と遺物を、1つ少ない中から選ぶ。'},
  haste:{n:'急かす夜',d:'5ターン目から、敵の力が毎ターン2増える。'},
  mend:{n:'塞がる夜',d:'敵の命が、毎ターン3%戻る。'},
  grip:{n:'手放せない夜',d:'ターンの終わりに、残した武器1つにつき命を1失う。'},
  blood:{n:'血の濃い夜',d:'敵の与える傷が1割増える。'},
  dry:{n:'渇いた夜',d:'命の戻る量が半分になる。'},
  crown:{n:'王の夜',d:'強敵とボスの命が15%増える。'},
  numb:{n:'かじかむ夜',d:'毎ターン引く武器が1つ減る。'},
  blind:{n:'灯のない夜',d:'敵の次の手は、傷を与えるまで見えない。'},
  same:{n:'繰り返せない夜',d:'同じ武器は、1ターンに2つまで。'},
  ward:{n:'すり抜ける夜',d:'敵は、戦いで最初に受ける一撃をかわす。'}};
export const nt=G=>Math.max(0,(G.asc||0)-10),lw=(G,k)=>G.lw&&G.lw.includes(k)?1:0,
  // 段 n で、敵の命と傷が何割増えるか。場所 s に着いた時に選ぶ夜の数
  ntHp=n=>n*.03,ntAt=n=>n*.02,ntN=(n,s)=>n<1?0:1+(n>=[7,3,5][s]?1:0)+(n>=[15,11,13][s]?1:0);
const dusk=G=>{for(let q=ntN(nt(G),G.sg);q>0;q--)G.q.push({t:'night',o:[]});nightO(G);},
  // 並ぶ三つは、順番が回ってきた時に決める（選んだばかりの夜が、また並ばないように）
  nightO=G=>{const z=G.q.find(q=>q.t==='night'&&!q.o.length);if(z)z.o=shuf(G,Object.keys(NIGHT).filter(k=>!lw(G,k))).slice(0,3);};
export function fall(G,k){(G.lw??=[]).push(k);NIGHT[k].go?.(G);nightO(G);}
export function newRun(seed,asc=0,ky=null){const G={s:seed>>>0,id:0,sg:0,fr:0,hp:70,mhp:70,au:60,re:[],bag:[],q:[],evs:[],rmn:0,ls:0,kills:0,turns:0,top:0,most:0,cap:3,asc};for(const[k,n]of[['sword',5],['shield',4],['hook',1]])for(let i=0;i<n;i++)G.bag.push({id:++G.id,k,lv:0});if(asc>=5)for(let i=0;i<2;i++)G.bag.push({id:++G.id,k:'junk',lv:0});if(asc&&ky){G.ky=ky;const h=kv(G,'hp')-(kv(G,'x1')?20:0)-(kv(G,'x2')?30:0);G.mhp+=h;G.hp+=h;G.au+=kv(G,'au');G.cap+=kv(G,'cap');}G.nd=nodes(G);if(asc&&ky){const S='巻き鍵',n=k=>kv(G,k);if(n('x3'))junk(G,3);for(let i=0;i<n('br');i++)ask(G,S,relicQ(G,3,true));for(let i=0;i<n('rx')+2*n('x3');i++)ask(G,S,relicQ(G));for(let i=0;i<n('wx');i++)ask(G,S,{t:'pick',o:offer(G,2)});for(let i=0;i<n('up');i++)ask(G,S,{t:'up'});for(let i=0;i<n('rm');i++)ask(G,S,{t:'rm'});}if(asc)G.gift=gifts(G);dusk(G);return G;}
// 時守がくれる物。g=0 武器 / 1 体と持ち物 / 2 代償のある大きな品。毎回、それぞれから一つずつ並ぶ
const swap=(G,n,o)=>{const L=shuf(G,G.bag.filter(i=>i.k==='sword'||!o&&i.k==='shield')).slice(0,n);G.bag=G.bag.map(i=>L.includes(i)?{...offer(G,0,1)[0]}:i);},GS='時守の餞別',rare=G=>ask(G,GS,{t:'pick',o:offer(G,2)});
export const GIFT={
  pair:{g:0,n:'揃いの武器',go(G,z){G.bag.push(...z.w);}},
  rare:{g:0,n:'奥の一振り',k:'saber',d:'鍛えられた珍しい武器を、3つから1つ選ぶ。',go:rare},
  swap:{g:0,n:'打ち直し',k:'anvil',d:'投げ剣と銅の盾のうち2つが、別の武器に変わる。',go(G){swap(G,2);}},
  cut:{g:0,n:'身軽',k:'wing',d:'武器を2つ捨てる。',go(G){ask(G,GS,{t:'rm'});ask(G,GS,{t:'rm'});}},
  temper:{g:0,n:'研ぎ',k:'whet',d:'武器を2つ鍛える。',go(G){for(let i=0;i<2;i++)ask(G,GS,{t:'up'});}},
  twice:{g:0,n:'選り取り',k:'bundle',d:'武器を2回、3つから1つ選ぶ。',go(G){for(let i=0;i<2;i++)ask(G,GS,{t:'pick',o:offer(G,1)});}},
  mount:{g:0,n:'留め具',k:'socket',d:'仕掛けを1つ選ぶ。置ける数が1増える。',go(G){G.cap++;const L=Object.keys(IT).filter(k=>IT[k].fl&&IT[k].r&&IT[k].r<4),o=[];while(o.length<3)o.push({id:++G.id,k:L.splice(Math.floor(rnd(G)*L.length),1)[0],lv:0});ask(G,GS,{t:'pick',o});}},
  relic:{g:1,n:'形見',k:'watch',d:'遺物を1つ選ぶ。',go(G){ask(G,GS,relicQ(G));}},
  au:{g:1,n:'路銀',k:'wallet',d:'ねじを160得る。',go(G){G.au+=160;}},
  hp:{g:1,n:'巻き増し',k:'heart',d:'命の上限が12増える。',go(G){G.mhp+=12;G.hp+=12;}},
  half:{g:1,n:'先触れ',k:'horn',d:'はじめの4つの戦いで、敵の命が4分の1になる。',go(G){G.half=4;}},
  shop:{g:1,n:'顔つなぎ',k:'abacus',d:'ねじを60得る。最初の店が、すべて半額になる。',go(G){G.au+=60;G.hs=1;}}};
const COST={hp:['命の上限が8減る',G=>{G.mhp-=8;G.hp=Math.min(G.hp,G.mhp);}],au:['ねじをすべて失う',G=>{G.au=0;}],junk:['がらくたが1つ混ざる',G=>junk(G,1)],cut:['命を20失う',G=>hurtMe(G,20)]},
 GAIN={boss:{n:'禁じ手',k:'crown',d:'ボスの遺物を1つ選ぶ',no:['au','junk'],go(G){ask(G,GS,relicQ(G,3,true));}},two:{n:'前借り',k:'drawer',d:'遺物を2回選ぶ',go(G){ask(G,GS,relicQ(G));ask(G,GS,relicQ(G));}},rares:{n:'業物二つ',k:'twin',d:'珍しい武器を2回選ぶ',go(G){rare(G);rare(G);}},all:{n:'総替え',k:'pandora',d:'投げ剣が、すべて別の武器に変わる',no:['junk','au'],go(G){swap(G,99,1);}}};
export const giftN=()=>Object.keys(GIFT).length+Object.values(GAIN).reduce((s,g)=>s+4-(g.no?.length||0),0);
export function gifts(G){const by=g=>pick(G,Object.keys(GIFT).filter(k=>GIFT[k].g===g)),a={k:by(0)};if(a.k==='pair')a.w=pick(G,KIT[pick(G,Object.keys(KIT))].w).map(k=>({id:++G.id,k,lv:0}));const x=pick(G,Object.keys(GAIN));return[a,{k:by(1)},{x,c:pick(G,Object.keys(COST).filter(c=>!GAIN[x].no?.includes(c)))}];}
export const giftV=z=>z.x?{n:GAIN[z.x].n,k:GAIN[z.x].k,d:`${COST[z.c][0]}。${GAIN[z.x].d}。`}:z.w?{n:GIFT.pair.n,k:z.w[1].k,d:`${z.w.map(i=>IT[i.k].n).join('と')}を受け取る。`}:GIFT[z.k];
export function take(G,z){if(z){if(z.x){COST[z.c][1](G);GAIN[z.x].go(G);}else GIFT[z.k].go(G,z);}G.gift=null;}
export const KIT={
  連:{d:'軽い武器を次々に使い、手を途切れさせない。',w:[['draw','chance'],['spin','bundle']]},
  鋭:{d:'鋭さを溜め、何度も斬りつける。',w:[['whet','bolt'],['twin','great']]},
  盾:{d:'防御を固め、そのまま傷に変える。',w:[['tower','bash'],['smoke','gong']]},
  毒:{d:'錆を重ね、ターンごとに削る。',w:[['pot','rain'],['needle','fang']]},
  大:{d:'重い武器を、ここぞで使う。',w:[['hammer','blood'],['axe','anvil']]},
  浮:{d:'仕掛けを置き、毎ターン働かせる。',w:[['lantern','dance'],['stone','volley']]}};
export const alive=G=>G.en.filter(e=>e.hp>0);
export const target=G=>{const w=G.en.find(x=>x.hp>0&&EN[x.k].taunt);if(w)return w;const e=G.en[G.tg];return e&&e.hp>0?e:alive(G)[0];};
export const acts=e=>e.ph&&EN[e.k].ac2||EN[e.k].ac;
const ZZ={k:'zz'},STL={k:'-'},POP={k:'p'};export const intent=e=>e.z>0?ZZ:EN[e.k].still&&!e.hit?STL:e.pop?POP:EN[e.k].mi?EN[e.k].mi[e.mk||'n']:acts(e)[e.i%acts(e).length];
// 攻撃してくる手か: a=ふつう q=使った品の数 y=受けた一撃を写す x=爆ぜる t=ねじを盗む
export const isA=a=>'aqyxtukidl'.includes(a.k);
// 次の手が隠れているか / 息が抜けるまでの傷 / 丸まって増える防御 / 使うたびに回る敵の、その次の手
export const dark=e=>!!(EN[e.k].dark||e.nd)&&!e.hit&&e.hp>0,gaspT=e=>Math.max(1,Math.round(e.mhp*EN[e.k].gasp)),curlN=e=>Math.round(EN[e.k].curl*(e.am||1)),after=e=>({...e,i:e.i+1});
// 打つ回数（首の数だけ打つ敵がいる）
export const inc=G=>alive(G).reduce((s,e)=>{const a=intent(e);return s+(isA(a)?power(G,e)*nh(e,a):0);},0)+(G.bm||[]).reduce((s,b)=>s+(b.t<=1?b.n:0),0),pcd=G=>alive(G).reduce((s,e)=>{const a=intent(e);return s+(a.pc?power(G,e)*nh(e,a):0);},0);
export const nh=(e,a=intent(e))=>a.hd?e.hd||1:(a.h||1)+(EN[e.k].wind?Math.min(EN[e.k].wind,e.i):0);
export const power=(G,e)=>{const a=intent(e);let n=(a.k==='q'?a.a*(e.am||1)*G.used:a.k==='y'?Math.max(a.lo*(e.am||1),Math.min(a.hi*(e.am||1),G.tm||0)):a.k==='i'?Math.min(a.hi*(e.am||1),(e.ec||0)*.5):a.a*(e.am||1)*(e.ph&&EN[e.k].mi?1.25:1))+(a.k==='i'&&!e.ec?0:e.st)+(e.sw||0)+(a.k==='i'?0:Math.floor(G.t/7)*3);{const d=EN[e.k];if(d.rank)n+=d.rank*(e.am||1)*(G.en.filter(x=>x.hp>0&&EN[x.k].rank).length-1);if(d.bare&&G.b<=0)n*=2;}if(e.sw<0)n=Math.max(2,n);if(e.wk>0)n*=.7;return Math.max(0,Math.round(n));};
// nd={t:'fight'|'elite'|'boss',en:[...]}
export function startFight(G,nd=G.cur){const s=G.sg,u=G.fr/(FL-1),lp=a=>a[s][0]+(a[s][1]-a[s][0])*u,bs=nd.t==='boss',el=nd.t==='elite';let hm=bs?D.boss[s][0]*(as(G,8)?1.22:1):lp(D.hp)*(el?D.el[0]*(as(G,2)?1.12:1):as(G,7)?1.2:1),am=(bs?D.boss[s][1]*(as(G,8)?1.17:1):lp(D.at)*(el?D.el[1]*(as(G,2)?1.10:1):as(G,3)?1.10:1));
  if(as(G,1)&&!(bs&&s===2)){hm*=1.07;am*=1.065;}hm*=1+ntHp(nt(G));am*=1+ntAt(nt(G));if((bs||el)&&lw(G,'crown'))hm*=1.15;if(lw(G,'blood'))am*=1.1;hm*=1-kv(G,'hf')/100;G.en=nd.en.map((k,i)=>{const hp=Math.round(EN[k].hp*hm);return{k,id:i,hp,mhp:hp,am,b:0,p:0,st:0,vu:0,wk:0,i:bs||EN[k].seq?0:Math.floor(rnd(G)*EN[k].ac.length),tr:el&&i===0?trOf(nd):0,dg:EN[k].dodge||lw(G,'ward')?1:0,sl:0,ph:0,z:EN[k].sleep||0,hd:EN[k].heads||0,...(lw(G,'blind')?{nd:1}:{})};});for(const x of G.en){if(x.z)x.b=Math.round(8*am);if(has(G,'invneedle'))x.st+=1;if(has(G,'horn'))x.vu+=2+(has(G,'veil')?1:0);if(has(G,'mien'))x.wk+=1+(has(G,'veil')?1:0);if(kv(G,'v0'))x.vu+=vx(G,kv(G,'v0'));if(kv(G,'w0'))x.wk+=vx(G,kv(G,'w0'));}if(G.half>0&&!bs){G.half--;for(const x of G.en)x.hp=Math.ceil(x.hp/4);}G.am=am;G.hm=hm;
  Object.assign(G,{over:null,us:0,uk:[],dw:0,b:0,cx:(has(G,'peg')?1:0)+(has(G,'cage')?2:0),nx:0,zr:kv(G,'dc'),lfd:0,st:(has(G,'edge')?2:0)+kv(G,'st')+(has(G,'ledger')?Math.floor(G.kills/12):0),wk:0,bu:0,bm:[],ec:0,cb:0,cz:0,am1:0,cm:0,t:0,tg:0,fl:[],hand:[],dc:[],ex:0,dx:kv(G,'b'),web:0,ti:0,ab:0,at:0,dk:shuf(G,[...G.bag.map(i=>({...i,...(has(G,'pulley')&&IT[i.k].c>=3?{cd:1}:{})})),...(has(G,'sack')?[0,0,0].map(()=>({id:++G.id,k:'junk',lv:0})):[]),...(lw(G,'load')?[{id:++G.id,k:'junk',lv:0}]:[])])});if(has(G,'pins'))for(const x of G.en)x.p=3+(has(G,'vial')?1:0);if(kv(G,'p0'))for(const x of G.en)x.p+=px(G,kv(G,'p0'));
  G.nx=(has(G,'clap')&&nd.t!=='fight'?2:0)+(has(G,'amber')?3:0)+(has(G,'torch')?2:0)+(has(G,'ironpot')&&G.rsd?2:0)+kv(G,'e1')-lw(G,'late');G.rsd=0;G.big=nd.t!=='fight'?1:0;if(bs&&has(G,'redstring'))heal(G,12);if(has(G,'ironden')){const n=1+Math.floor(rnd(G)*3);if(rnd(G)<.5)G.st+=n;else G.dx+=n;}startTurn(G,[]);if(has(G,'bolts'))gput(G,8,'r:bolts');if(kv(G,'b0'))gput(G,kv(G,'b0'),'k:');}
function draw(G,n,ev){for(;n>0&&G.hand.length<10;n--){if(!G.dk.length){if(!G.dc.length)return;G.dk=shuf(G,G.dc);G.dc=[];if(has(G,'sundial')&&G.e!=null)G.e++;}const i=G.dk.pop();G.hand.push(i);ev.push({t:'draw',id:i.id});}}
const addKnife=(G,n,ev)=>{for(;n>0&&G.hand.length<10;n--){const i={id:++G.id,k:'knife',lv:0};G.hand.push(i);ev.push({t:'draw',id:i.id});}};
const fl=(G,k)=>G.fl.filter(f=>f.k===k).reduce((s,f)=>s+f.v,0);
const bonus=['heart','crown','handless','kiln','invneedle','velvet','fusedlock'];
// 命が戻る
export const healX=(G,n)=>Math.ceil(n*(has(G,'gourd')?1.5:1)*(lw(G,'dry')?.5:1)),heal=(G,n)=>{const m=Math.min(G.mhp-G.hp,healX(G,n));G.hp+=Math.max(0,m);return m;};
function startTurn(G,ev){if(has(G,'pact')&&G.t&&G.hp>1){G.hp--;ev.push({t:'php',hp:G.hp,n:1});}G.b=G.t&&fl(G,'gate')?G.b:G.t?Math.floor(G.b*Math.max(has(G,'moss')?.5:0,kv(G,'gt')/100)):0;G.e=Math.max(1,4+(has(G,'pain')&&G.hp*2<=G.mhp?1:0)+(G.nx||0)+bonus.filter(k=>has(G,k)).length+(has(G,'collar')&&G.big?1:0)+fl(G,'gearb')+(G.t===2&&has(G,'watch')?2:0)+(G.t===2?kv(G,'e3'):0)+kv(G,'e')+kv(G,'x2'));G.nx=0;G.lfd=0;G.ka=0;G.sf=0;for(const x of G.en){x.hit=0;x.ec=0;x.mk=0;if(EN[x.k].plates)x.pl=EN[x.k].plates;}G.tm=0;G.tst=0;G.th=0;G.fa=0;for(const x of G.en)if(EN[x.k].dodge)x.dg=1;G.used=0;G.sp=0;G.gd=0;G.sh=fl(G,'shadow')+kv(G,'tw');G.td=0;const f=fl(G,'forge');if(f){G.st+=f;ev.push({t:'st',n:G.st});}if(G.t)for(const q of G.fl)q.age++;draw(G,Math.max(2,6+fl(G,'lantern')+(has(G,'sack')?2:0)+(has(G,'idol')?1:0)+(!G.t&&has(G,'wick')?2:0)+kv(G,'d')+(G.t?0:kv(G,'t1'))-Math.floor((G.web||0)/3)-(G.dw||0)-lw(G,'numb')),ev);G.dw=0;G.uk=[];if(has(G,'sheath'))addKnife(G,1,ev);if(has(G,'mercury')&&G.t)for(const x of alive(G))hurt(G,x,3,ev,'f:none');
  const free=()=>G.hand.filter(i=>!i.tie&&!i.ck&&i.k!=='junk');for(const i of G.hand)i.tie=i.ck=0;for(;G.ti>0;G.ti--){const L=free();if(L.length)pick(G,L).tie=1;}if(alive(G).some(x=>EN[x.k].chess)){const L=free();if(L.length)pick(G,L).ck=1;}}
// 空いた場所に、新しい敵を立たせる
function spawn(G,k,ev,at=-1,hp=0){let i=at>=0?at:G.en.findIndex(x=>x.hp<=0&&!EN[x.k].tw);if(i<0){if(G.en.length>2)return;i=G.en.length;}const h=hp||Math.round(EN[k].hp*G.hm);G.en[i]={k,id:i,hp:h,mhp:h,am:G.am,b:0,p:0,st:0,vu:0,wk:0,i:0,tr:0,dg:lw(G,'ward')?1:0,sl:0,ph:0,z:0,hd:0,...(lw(G,'blind')?{nd:1}:{})};ev.push({t:'spawn',e:i,k});}
// 敵の体の側で変わる分（防御の手前まで）
export function soft(G,e,n,src,w){const d=EN[e.k];if(!src&&(d.beat||d.groove)&&(G.us||w)){const c=G.us;if(d.beat&&(G.used-(c?1:0))%2)n=Math.ceil(n/2);if(d.groove&&(c?c.r:(G.uk||[]).includes(w)))n=Math.ceil(n/2);}if(e.cl)n=Math.min(n,1);if(d.half&&G.en.some(x=>x.hp>0&&x.k==='pup'))n=Math.ceil(n/2);if(d.shell)n=Math.ceil(n*(isA(intent(e))?1.5:.5));if(e.pl>0&&n>0)n=Math.max(1,Math.round(n/2));if(d.armor&&!e.ph&&src!=='鎖')n=Math.max(n>0?1:0,n-Math.round(d.armor*(e.am||1)));return n;}
// 与える錆・隙・怯みの、実際の数
export const px=(G,n)=>n+(has(G,'vial')?1:0),pw=(G,n)=>px(G,n)+kv(G,'ps'),vx=(G,n)=>n+(has(G,'veil')?1:0);
// 武器で得る防御の、実際の数
export const gd=(G,i)=>{const b=val(i,'b');return b?Math.max(1,b+(G.dx||0)+(i.k==='shield'?kv(G,'sd'):0)-lw(G,'shield')):0;};
// 武器の数字の、実際の値。e=狙っている敵（戦いの外では無し）
export function fin(G,i,k,e){const d=IT[i.k],v=val(i,k);if(k==='a')return e?soft(G,e,atk(G,i,e),undefined,i.k):atk(G,i,null);if(k==='b')return gd(G,i);if(!v)return v;if(k==='p'||k==='v'&&d.x==='nail')return pw(G,v);if(k==='v'&&(d.fl==='mist'||d.fl==='drip'))return px(G,v);if(k==='vu'||k==='wk')return vx(G,v);return v;}
// 戦いの外で見る時: ずっと効く物だけを足した値になる
export const calm=G=>({...G,st:0,tst:0,dx:kv(G,'b'),wk:0,b:0,used:0,sp:0,gd:0,fa:1,fl:[],hand:[],qc:0,en:[],t:1,big:0,calm:1});
// いまターンを終えたら、どうなるか。写しを作って、本当に一度進めてみる
export function ahead(G){const H=JSON.parse(JSON.stringify(G)),ev=endTurn(H);let n=0;for(const v of ev){if(v.t==='turn')break;if(v.t==='phit'||v.t==='burst'||v.t==='bomb'||v.t==='back'||(v.t==='php'&&v.bu))n+=v.n;}return n;}
// 敵の一撃が、こちらに届く時の強さ（防御の手前）。wt=錆びている敵か
export const onMe=(G,n,wt)=>{if(wt&&has(G,'slough'))n=Math.max(0,n-3);if(has(G,'joss')&&G.t%4===3)n=Math.min(n,1);if(G.big&&n>0){const d=kv(G,'df');if(d)n=Math.max(1,Math.round(n*(1-d/100)));}if(n>0&&kv(G,'x4'))n=Math.round(n*1.15);return n;};
export const fpow=(G,e)=>onMe(G,power(G,fl(G,'incense')&&!(e.wk>0)?{...e,wk:1}:e),e.p>(fl(G,'basin')?0:1));
function hurt(G,e,n,ev,src,pc){if(!e||e.hp<=0)return 0;const d=EN[e.k],rust=src==='錆';if(!rust){if(e.dg){e.dg=0;ev.push({t:'miss',e:e.id});return 0;}{const m=soft(G,e,n,src);if(e.pl>0&&n>0){e.pl--;ev.push({t:'scale',e:e.id,n:e.pl});}n=m;}if(d.link&&src!=='鎖'){const o=G.en.find(x=>x!==e&&x.hp>0&&EN[x.k].link);if(o){const h=Math.floor(n/2);n-=h;if(h)hurt(G,o,h,ev,'鎖');if(e.hp<=0)return 0;}}e.hit=1;}
  let k=n;if(!pc){const z=Math.min(e.b,k);e.b-=z;k-=z;}e.hp-=k;G.td+=k;if(k>0&&!G.fo&&intent(e).k==='i')e.ec=(e.ec||0)+k;if(e.z&&k>0){e.z=0;e.i=0;ev.push({t:'rouse',e:e.id});}if(!rust)G.tm=Math.max(G.tm||0,k);ev.push({t:'hit',e:e.id,n:k,hp:Math.max(0,e.hp),src});
  if(e.hp<=0&&d.undy&&!e.ud){e.ud=1;e.hp=Math.round(e.mhp*d.undy);e.p=e.b=e.vu=e.wk=0;ev.push({t:'undy',e:e.id});return k;}
  if(e.hp<=0){e.hp=0;G.kills++;const o=d.tw&&G.en.find(x=>x!==e);if(o&&o.hp>0){e.rv=1;e.p=e.b=e.vu=e.wk=0;ev.push({t:'slump',e:e.id});}else{ev.push({t:'die',e:e.id});if(o)ev.push({t:'die',e:o.id});if(kv(G,'kl'))guard(G,kv(G,'kl'),ev,'k:');if(e.got){const i=e.got;e.got=null;if(G.hand.length<10&&!G.fo)G.hand.push(i);else G.dc.push(i);ev.push({t:'me',s:'武器が戻った'});}if(e.k==='pyro'&&G.bm.length){G.bm=G.bm.filter(b=>b.e!==e.id);ev.push({t:'me',s:'火薬が消えた'});}if(d.link||G.en.some(x=>x.hp>0&&EN[x.k].venge)){for(const x of alive(G)){const v=EN[x.k].link&&d.link?4:EN[x.k].venge||0;if(v){x.st+=v;ev.push({t:'tag',e:x.id,s:'力+'+v});}}}if(e.k==='cuckoo')for(const x of alive(G))if(x.k==='dove'){x.hp=0;ev.push({t:'die',e:x.id});}if(has(G,'mortar')&&e.p>0){const L=alive(G);if(L.length){const x=pick(G,L);x.p+=e.p;ev.push({t:'psn',e:x.id,n:x.p});}}if(e.sl){G.au+=e.sl;ev.push({t:'me',s:'ねじ+'+e.sl});e.sl=0;}if(d.nest){const h=Math.round(e.mhp*.36);spawn(G,'matryb',ev,e.id,h);spawn(G,'matryb',ev,-1,h);}else if(has(G,'tooth')&&alive(G).length&&G.e!=null){G.e++;draw(G,1,ev);}}return k;}
  if(!rust){if(d.temper&&(e.hc=(e.hc||0)+1)>=d.temper){e.hc=0;e.st++;ev.push({t:'tag',e:e.id,s:'力+1'});}if(d.loom&&G.web>0){G.web--;ev.push({t:'web',e:e.id,n:G.web});}}
  if(!rust&&d.curl){const c=curlN(e);e.b+=c;ev.push({t:'curl',e:e.id,n:c});}
  if(d.gasp&&k>0&&!e.pop&&intent(e).gp){e.gs=(e.gs||0)+k;if(e.gs>=gaspT(e)){e.pop=1;e.vu+=2;ev.push({t:'gasp',e:e.id});}}
  if(d.heads){const h=Math.max(1,Math.ceil(e.hp/e.mhp*d.heads));if(h<e.hd){e.hd=h;e.vu+=1;ev.push({t:'head',e:e.id,n:h});}}
  if(d.ac2&&!e.ph&&e.hp*2<=e.mhp){e.ph=1;e.i=0;ev.push({t:'rage',e:e.id});}return k;}
// 主人公が傷を受ける（防御が先に減る）
function hitMe(G,n,o,ev,pc){const x=o.e!=null&&G.en[o.e];n=onMe(G,n,x&&x.p>0);const z=pc?0:Math.min(o.cr?Math.floor(G.b/2):G.b,n);let k=n-z;if(k>0&&G.zr){G.zr=0;k=0;ev.push({t:'me',s:'鍵が受けた'});}if(k>1&&k<=5&&has(G,'scarab'))k=1;if(k>=10&&has(G,'amulet')&&!G.am1){G.am1=1;k=Math.ceil(k/2);ev.push({t:'me',s:'札が割れた'});}G.b-=o.cr?(k>0?G.b:z*2):z;G.hp=Math.max(0,G.hp-k);if(G.hp<=0&&has(G,'spare')&&!G.sv){G.sv=1;G.hp=20;o={...o,sv:1};}else if(G.hp<=0&&kv(G,'sv')&&!G.ks){G.ks=1;G.hp=kv(G,'sv');o={...o,sv:1};}ev.push({...o,n:k,bl:z,hp:G.hp,b:G.b});if(G.hp<=0){G.over='dead';ev.push({t:'dead'});}return k;}
// 倒れているが、相方に巻き直される
export const slumped=(G,e)=>!!EN[e.k].tw&&e.hp<=0&&G.en.some(x=>x.hp>0);
// 炉焚き: 品を使うたびに熱が上がり、満ちるとその場で火を噴く
function heat(G,ev){for(const e of alive(G)){const m=EN[e.k].heat;if(!m)continue;e.ht=(e.ht||0)+1;if(e.ht<m){ev.push({t:'heat',e:e.id,n:e.ht});continue;}e.ht=0;e.vu+=2;hitMe(G,Math.round(15*(e.am||1)+e.st),{t:'burst',e:e.id},ev);if(G.over)return;}}
export function atk(G,i,e,o){const d=IT[i.k];let n=d.x==='bash'?G.b+(i.lv?5:0):d.x==='anvil'?val(i,'a')*(G.sp+(o?0:cost(i))):val(i,'a');n+=d.x==='bash'?0:(G.st+(G.tst||0))*(d.x==='great'?3:1)+(i.gr||0);if(d.x==='ram'&&G.b>=15)n*=2;if(d.x==='exec'&&e&&e.hp<=e.mhp*.3)n*=3;if(has(G,'knuck')&&!G.fa)n+=5;if(i.k==='knife')n+=fl(G,'hone')+(has(G,'pebble')?3:0);if(i.lv&&has(G,'tongs'))n+=2;if(has(G,'bcandle')&&G.hp*2<=G.mhp)n+=3;if(has(G,'light')&&cost(i)===0)n+=2;if(G.ky){n+=kv(G,'a')+kv(G,'x1')+(i.k==='knife'?kv(G,'kn'):i.k==='sword'?kv(G,'sw'):0)+(i.lv?kv(G,'tm'):0)+(cost(i)===0?kv(G,'z0'):cost(i)>1?kv(G,'h2'):0)+(G.fa?0:kv(G,'mv'))+(G.hp*2<=G.mhp?kv(G,'lo'):0)+(G.hp>=G.mhp?kv(G,'fu'):0);if(!G.calm)n*=1+kv(G,G.big?'bk':'nf')/100;n*=1+(kv(G,'pc')+kv(G,'x4'))/100;}if(e&&e.vu>0)n*=(has(G,'lens')?2:1.5)+kv(G,'op')/100;if(G.wk>0)n*=.7;if(has(G,'pact'))n*=1.3;if(has(G,'quill')&&(G.qc||0)%10===9)n*=2;return Math.max(0,Math.round(n));}
// 防御の元になった物 [種類,残り,番号]。古い順。減る時は新しい物から（場に構えて見せるため。強さには関わらない）
export const gst=G=>{const L=(G.gs||[]).map(x=>x.slice());let s=L.reduce((a,x)=>a+x[1],0)-G.b;while(s>0&&L.length){const t=L[L.length-1];if(t[1]>s){t[1]-=s;break;}s-=t[1];L.pop();}if(s<0)L.push(['shield',-s,0]);return L;};
function gput(G,n,k){const L=gst(G),p=L[L.length-1];if(p&&(!k||k[1]===':'))p[1]+=n;else L.push([k||'x:',n,G.gn=(G.gn||0)+1]);while(L.length>3){const a=L.shift();L[0][1]+=a[1];}G.gs=L;G.b+=n;G.gd++;}
function guard(G,n,ev,k){if(n<=0)return;gput(G,n,k);ev.push({t:'guard',n,b:G.b,L:G.gs.map(x=>x.slice())});const m=fl(G,'mirror');if(m&&alive(G).length)hurt(G,pick(G,alive(G)),m,ev,'f:mirror');}
function pois(G,e,n,ev){if(!e||e.hp<=0)return;e.p+=px(G,n);ev.push({t:'psn',e:e.id,n:e.p});}
// 放つ: 巻きはいらない。浮いていたターンが長いほど重い。戦いの間は戻らない
export const REL=[9,4],RELC=1;
export const relDmg=(G,f)=>Math.round(((REL[0]+REL[1]*f.age+(f.lv?4:0)+(has(G,'string')?6:0)+kv(G,'rl')))*(target(G)?.vu>0?(has(G,'lens')?2:1.5):1)*(G.wk>0?.7:1));
function loose(G,ix,m,ev){const f=G.fl[ix],e=target(G),n=Math.round(relDmg(G,f)*m);G.fl.splice(ix,1);if(f.k==='shadow')G.sh=Math.max(0,G.sh-1);ev.push({t:'loose',id:f.id,k:f.c,e:e.id,n});hurt(G,e,n,ev,'放');if(has(G,'pipe'))guard(G,6,ev,'r:pipe');}
export const relc=G=>has(G,'cage')?0:RELC,canRel=G=>!G.over&&G.e>=relc(G);
export function release(G,ix){const ev=[];mkOf(G,'s');G.e-=relc(G);G.sp+=relc(G);loose(G,ix,1,ev);G.top=Math.max(G.top,G.td);if(!alive(G).length){G.over='win';ev.push({t:'win'});}return ev;}
// いま置ける仕掛けの数
export const capOf=G=>G.cap+(G.cx||0);
// 起動鍵: 仕掛けの働きを、その場で一度
function crank(G,ev){for(const f of G.fl.slice()){const L=alive(G);if(!L.length)return;const k=f.k,v=f.v;if(k==='lantern'||k==='bell')draw(G,v,ev);else if(k==='dance'||k==='mirror')hurt(G,pick(G,L),v*(k==='dance'?3:1),ev,'f:'+k);else if(k==='stone')guard(G,v,ev,'stone');else if(k==='mist')for(const e of L)pois(G,e,v,ev);else if(k==='forge'){G.st+=v;ev.push({t:'st',n:G.st});}else if(k==='shadow')G.sh+=1;else if(k==='hone')addKnife(G,1,ev);else if(k==='gate')guard(G,4,ev,'gate');else if(k==='basin')for(const e of L)pois(G,e,1,ev);else if(k==='mill'||k==='turret'||k==='trap'||k==='post')hurt(G,pick(G,L),v,ev,'f:'+k);else if(k==='grindw'){G.st+=v;ev.push({t:'st',n:G.st});}else if(k==='drip')for(const e of L)pois(G,e,v,ev);else if(k==='keep'||k==='gearb')G.e+=1;else if(k==='incense')for(const e of L){e.wk+=1;ev.push({t:'tag',e:e.id,s:'怯み'});}}}
const mkOf=(G,k)=>{for(const x of G.en)if(EN[x.k].mi)x.mk=k;};
export const can=(G,i)=>!G.over&&!i.tie&&!(G.used>=7&&has(G,'velvet'))&&!(G.used>=6&&lw(G,'count'))&&!(lw(G,'same')&&(G.uk||[]).filter(k=>k===i.k).length>1)&&cost(i)<=G.e&&!(IT[i.k].x==='xc'&&G.e<1)&&!((IT[i.k].x==='reel'||IT[i.k].x==='clone')&&!G.fl.length);
export const hits=(G,i)=>IT[i.k].x==='spin'?G.used+1:IT[i.k].x==='rain'?Math.max(1,Math.floor((target(G)?.p||0)/2)):IT[i.k].x==='gong'?Math.max(1,G.gd):IT[i.k].x==='xc'?Math.max(1,G.e):IT[i.k].n2||1;
// 仕掛けを置く。あふれたら、いちばん古い物が外れる
function setFl(G,i,ev){const d=IT[i.k];if(G.fl.length>=capOf(G)){const o=G.fl.shift();if(o.k==='shadow')G.sh=Math.max(0,G.sh-1);G.dc.push({id:o.id,k:o.c,lv:o.lv});ev.push({t:'off',id:o.id,k:o.c});if(has(G,'oilpaper'))guard(G,7,ev,'r:oilpaper');}if(has(G,'seedoil')&&!G.sf){G.sf=1;G.e++;}G.fl.push({k:d.fl,v:val(i,'v'),g:d.g,c:i.k,lv:i.lv,id:i.id,age:0});if(has(G,'nest'))guard(G,4,ev,'r:nest');if(kv(G,'dv'))guard(G,kv(G,'dv'),ev,'k:');if(d.fl==='shadow')G.sh+=1;}
export function use(G,id){const ix=G.hand.findIndex(i=>i.id===id),i=G.hand[ix],d=IT[i.k],ev=[{t:'use',id,k:i.k,f:!!(d.a||d.x==='bash'||d.x==='detox')}],nh=hits(G,i),pay=d.x==='xc'?G.e:cost(i),c0=cost(i),more=has(G,'veil')?1:0;G.e-=pay;G.sp+=pay;G.hand.splice(ix,1);G.used++;G.us={k:i.k,r:(G.uk??=[]).includes(i.k)};G.uk.push(i.k);mkOf(G,d.a||d.x==='bash'?'a':d.b||d.x==='dbl'||d.x==='dx'?'b':'s');G.most=Math.max(G.most,G.used);const T0=target(G),open=T0&&T0.vu>0;
  if(i.d1)for(const z of[...G.hand,i])z.d1=0;
  if(d.hp){G.hp=Math.max(1,G.hp-d.hp);ev.push({t:'php',hp:G.hp,n:d.hp});}if(d.en)G.e+=val(i,'en');
  let dealt=0;const dr=fl(G,'drip'),struck=new Set();
  if(d.a||d.x==='bash'){let r=1;if(G.sh>0){r=1+G.sh;G.sh=0;}for(let q=0;q<r;q++)for(let k=0;k<nh;k++){for(const e of d.all?alive(G):[target(G)])if(e){dealt+=hurt(G,e,atk(G,i,e,1),ev,undefined,d.x==='pierce');struck.add(e);if(dr&&e.hp>0)pois(G,e,dr,ev);}G.fa=1;}}
  if(d.x==='detox'&&T0&&T0.p){const n=T0.p*3;T0.p=0;ev.push({t:'psn',e:T0.id,n:0});hurt(G,T0,n,ev);struck.add(T0);}
  const T=(d.all?alive(G):[T0]).filter(e=>e&&e.hp>0);
  for(const e of T){if(d.vu){e.vu+=vx(G,val(i,'vu'));ev.push({t:'tag',e:e.id,s:'隙'});}if(d.wk){e.wk+=vx(G,val(i,'wk'));ev.push({t:'tag',e:e.id,s:'怯み'});}if(d.x==='strip')e.b=0;if(d.p)pois(G,e,val(i,'p')+kv(G,'ps'),ev);if(d.x==='nail'&&e.p)pois(G,e,val(i,'v')+kv(G,'ps'),ev);if(d.x==='fang'&&e.p){e.p*=2;ev.push({t:'psn',e:e.id,n:e.p});}if(d.x==='corro'&&dealt>1)pois(G,e,Math.floor(dealt/2),ev);if(d.x==='spread')for(const o of alive(G))if(o!==e&&o.p<e.p){o.p=e.p;ev.push({t:'psn',e:o.id,n:o.p});}}
  const dx=G.dx||0;if(d.b){guard(G,gd(G,i),ev,i.k);if(d.x==='parry'&&alive(G).some(e=>isA(intent(e))))guard(G,gd(G,i),ev);}if(d.x==='leech'&&T0)guard(G,Math.min(18,T0.p),ev,'leech');if(d.x==='dbl')guard(G,G.b,ev,'dbl');if(d.x==='volley')while(G.fl.length&&alive(G).length)loose(G,0,1.5,ev);if(d.st){G.st+=val(i,'st');ev.push({t:'st',n:G.st});}
  if(d.x==='edge2'){G.st*=2;ev.push({t:'st',n:G.st});}if(d.x==='tst'){G.tst=(G.tst||0)+val(i,'v');ev.push({t:'st',n:G.st+G.tst});}if(d.x==='cap')G.cx=(G.cx||0)+2;if(d.x==='coil')G.nx=(G.nx||0)+2;if(d.x==='crank')crank(G,ev);if(d.x==='drop'&&T0&&T0.hp<=0&&alive(G).length)G.e+=3;
  if(d.x==='dx'){G.dx=dx+val(i,'v');ev.push({t:'me',s:'武器の防御+'+val(i,'v'),y:1});}if(d.x==='thorn')G.th=(G.th||0)+val(i,'v');if(d.x==='grow')i.gr=(i.gr||0)+val(i,'v');if(d.x==='pile')i.cd=(i.cd||0)+1;if(d.x==='flow'&&G.used>=3){G.e++;}
  if(d.x==='chance'&&open){G.e++;draw(G,1,ev);}
  if(d.x==='clone'){const o=G.fl[G.fl.length-1];if(o)setFl(G,{id:++G.id,k:o.c,lv:o.lv},ev);}
  if(d.x==='reel'&&G.fl.length){const o=G.fl.shift();if(o.k==='shadow')G.sh=Math.max(0,G.sh-1);ev.push({t:'off',id:o.id,k:o.c});G.hand.push({id:o.id,k:o.c,lv:o.lv});G.e+=2;}
  if(!G.ec&&has(G,'echo')){G.ec=1;if(!d.fl&&!d.ex){G.hand.push(i);ev.push({t:'draw',id:i.id});i.bk=1;}}
  if(i.bk){delete i.bk;}else if(d.fl)setFl(G,i,ev);else if(d.ex&&!(i.k!=='knife'&&i.k!=='junk'&&(has(G,'spoon')&&rnd(G)<.5||kv(G,'ex')&&rnd(G)<kv(G,'ex')/100))){if(has(G,'ember'))guard(G,2,ev,'r:ember');const m=fl(G,'mill');if(m&&alive(G).length)hurt(G,pick(G,alive(G)),m,ev,'f:mill');}else if(d.x==='back')G.dk.push(i);else G.dc.push(i);
  if(d.x==='mag'){const L=G.dc.filter(z=>z!==i&&z.k!=='junk');if(L.length&&G.hand.length<10){const m=L.reduce((a,b)=>cost(b)>cost(a)?b:a);G.dc.splice(G.dc.indexOf(m),1);G.hand.push(m);ev.push({t:'draw',id:m.id});}}
  if(d.dr)draw(G,d.dr,ev);if(d.x==='flute')for(const z of G.hand)z.d1=1;if(d.kn)addKnife(G,val(i,'kn'),ev);if(d.x==='quiv')addKnife(G,1+Math.floor(G.used/2)+i.lv,ev);if(d.x==='storm')addKnife(G,10,ev);
  const dn=fl(G,'dance')-(d.fl==='dance'?val(i,'v'):0);if(dn>0&&alive(G).length)hurt(G,pick(G,alive(G)),dn,ev,'f:dance');
  if(struck.size||d.a){G.at=(G.at||0)+1;G.ka=(G.ka||0)+1;G.qc=(G.qc||0)+1;if(!G.cm&&has(G,'comb')){const x=[...struck].find(x=>x.hp>0);if(x){G.cm=1;x.vu+=2+more;ev.push({t:'tag',e:x.id,s:'隙'});}}if(G.ka%3===0){if(has(G,'opener'))for(const x of alive(G))hurt(G,x,6,ev,'f:none');if(has(G,'ironfan'))guard(G,5,ev,'r:ironfan');if(has(G,'crossstar')){G.st++;ev.push({t:'st',n:G.st});}}const g=fl(G,'grindw');if(g&&G.at%3===0){G.st+=g;ev.push({t:'st',n:G.st});}}
  if(d.b&&has(G,'bangle')&&(G.cb=(G.cb||0)+1)%3===0)guard(G,5,ev,'r:bangle');if(c0===0&&has(G,'flint')&&(G.cz=(G.cz||0)+1)%2===0)draw(G,1,ev);if(i.k==='junk'&&has(G,'dustpan'))draw(G,2,ev);if(i.k==='junk'&&kv(G,'jk'))guard(G,kv(G,'jk'),ev,'k:');if(!G.hand.length&&has(G,'bobbin'))draw(G,1,ev);if(has(G,'heavy')&&c0===2)draw(G,1,ev);if(has(G,'wing')&&G.used===5){G.e+=2;ev.push({t:'en'});}const bl=fl(G,'bell');if(bl&&G.used%3===0)draw(G,bl,ev);if(has(G,'abacus')&&(G.ab=(G.ab||0)+1)%10===0)guard(G,6,ev,'r:abacus');
  if(alive(G).length){if(i.ck){i.ck=0;const c=alive(G).find(x=>EN[x.k].chess);if(c)hitMe(G,Math.round(4*(c.am||1)),{t:'back',e:c.id},ev);}for(const s of struck)if(!G.over&&s.hp>0&&EN[s.k].th)hitMe(G,Math.round(EN[s.k].th*(s.am||1)),{t:'back',e:s.id},ev);}
  G.top=Math.max(G.top,G.td);if(kv(G,'lf')&&G.td>=40&&!G.lfd){G.lfd=1;const m=heal(G,kv(G,'lf'));if(m)ev.push({t:'hl',hp:G.hp,n:m});}if(!alive(G).length){if(!G.over){G.over='win';ev.push({t:'win'});}}else if(!G.over){heat(G,ev);for(const e of alive(G))if(EN[e.k].turn&&!e.pop){e.i++;ev.push({t:'spin',e:e.id});}}G.us=0;return ev;}
// 攻撃されるたびに返す傷
const spine=G=>(has(G,'briar')?3:0)+kv(G,'th')+(G.th||0)+fl(G,'trap');
export function endTurn(G){const ev=[{t:'foe'}];G.turns++;const win=()=>{if(alive(G).length||G.over)return!!G.over;G.over='win';ev.push({t:'win'});return true;};
  guard(G,fl(G,'stone'),ev,'stone');const m=fl(G,'mist');if(m)for(const e of alive(G))pois(G,e,m,ev);for(const f of G.fl.slice())if(f.k==='turret'&&alive(G).length)hurt(G,pick(G,alive(G)),f.v,ev,'f:turret');const ic=fl(G,'incense');if(ic)for(const e of alive(G)){e.wk+=ic;ev.push({t:'tag',e:e.id,s:'怯み'});}
  if(G.hand.some(i=>i.ck)){const c=alive(G).find(x=>EN[x.k].chess);if(c){c.st+=2;ev.push({t:'tag',e:c.id,s:'力+2'});}}
  if(has(G,'compass')&&G.used<=3)G.nx=(G.nx||0)+1;if(fl(G,'keep'))G.nx=(G.nx||0)+G.e;else G.nx=(G.nx||0)+Math.min((has(G,'gyro')?1:0)+kv(G,'nx'),G.e);if(has(G,'calendar')&&G.t===4)for(const e of alive(G))hurt(G,e,40,ev,'f:none');
  for(const i of G.hand)i.d1=i.tie=i.ck=0;const left=lw(G,'grip')*G.hand.length;{let K=[];if(has(G,'frost'))K=G.hand.filter(i=>i.k!=='junk');else if(has(G,'rosin')&&G.hand.length){const L=G.hand.filter(i=>i.k!=='junk');if(L.length)K=[L.reduce((a,b)=>IT[b.k].c>IT[a.k].c?b:a)];}G.dc.push(...G.hand.filter(i=>!K.includes(i)));G.hand=K;}G.fo=1;const lose=(n,o)=>{G.hp=Math.max(0,G.hp-n);ev.push({t:'php',hp:G.hp,n,bu:1,...o});if(G.hp<=0){if(has(G,'spare')&&!G.sv){G.sv=1;G.hp=20;}else if(kv(G,'sv')&&!G.ks){G.ks=1;G.hp=kv(G,'sv');}else{G.over='dead';ev.push({t:'dead'});}}return G.over;};if(left&&lose(left,{gr:1}))return ev;if(G.bu>0&&lose(G.bu--))return ev;
  for(const b of G.bm.slice()){if(--b.t>0)continue;G.bm.splice(G.bm.indexOf(b),1);hitMe(G,b.n,{t:'bomb',e:b.e},ev);if(G.over)return ev;}if(G.wk>0)G.wk--;
  for(const e of G.en)if(e.hp>0&&e.p){const n=e.p;if(!fl(G,'basin'))e.p--;hurt(G,e,n,ev,'錆',1);}
  if(win())return ev;
  for(const e of G.en.slice()){if(e.hp<=0)continue;const d=EN[e.k],a=intent(e);if(!d.keep)e.b=0;e.cl=0;if(a.k==='zz'){e.z--;e.b=e.z?Math.round(8*(e.am||1)):0;ev.push({t:'zzz',e:e.id});if(e.vu>0)e.vu--;if(e.wk>0)e.wk--;continue;}if(a.k==='-'){e.st+=d.still;ev.push({t:'tag',e:e.id,s:'力+'+d.still});if(e.vu>0)e.vu--;if(e.wk>0)e.wk--;continue;}if(a.k==='p')ev.push({t:'tag',e:e.id,s:'息を継ぐ'});e.pop=e.gs=0;const tag=(s,x=e)=>ev.push({t:'tag',e:x.id,s}),me=(s,f,n,k)=>ev.push({t:'me',e:e.id,s,f,n,k});
    if(isA(a)){const sp=spine(G),n=power(G,e);let got=0;for(let h=0;h<nh(e,a)&&!G.over&&e.hp>0;h++){const g0=G.b,q=hitMe(G,n,{t:'phit',e:e.id,...(a.pc?{pc:1}:{}),...(a.cr?{cr:1}:{}),...(a.fire?{fire:1}:{})},ev,a.pc);got+=q;if(sp)hurt(G,e,sp,ev,fl(G,'trap')?'f:trap':'f:spine');if(!q&&g0&&e.hp>0){const v=fl(G,'post');if(v)hurt(G,e,v,ev,'f:post');}}if(d.swing)e.sw=(e.sw||0)+d.swing;if(!G.over&&e.hp>0){if(a.gs){e.st+=a.gs;tag('力+'+a.gs);}if(a.bu&&got){G.bu=(G.bu||0)+a.bu;me('火傷+'+a.bu,'burn',G.bu);}if(a.dr&&got){const n=Math.min(e.mhp-e.hp,got*a.dr);if(n>0){e.hp+=n;ev.push({t:'heal',by:e.id,e:e.id,n,hp:e.hp});}}if(a.k==='d'&&got){G.dw=(G.dw||0)+1;me('引く武器-1','deck',1);}if(a.k==='l'&&got&&G.st>0){G.st--;e.st++;me('鋭さ-1','edge',1);}if(a.k==='u'){G.nx=(G.nx||0)-1;me('巻き-1','gear',1);}if(a.k==='k'&&G.fl.length){const o=G.fl.shift();G.dc.push({id:o.id,k:o.c,lv:o.lv});ev.push({t:'off',id:o.id,k:o.c});me('仕掛けが外れた','dev',1,o.c);}}
      if(a.k==='t'&&e.hp>0&&!G.over){const s=Math.min(G.au,a.m);G.au-=s;e.sl+=s;if(s)me('ねじ-'+s,'coin',s);}if(a.k==='x'&&e.hp>0&&!G.over){e.hp=0;ev.push({t:'die',e:e.id,boom:1});}}
    if(e.hp>0&&!G.over){if(a.k==='b'){e.b=(d.keep?e.b:0)+a.b;tag('防'+a.b);}if(a.k==='s'){e.st+=a.s;tag('力+'+a.s);}if(a.k==='f'){G.wk+=a.w;me('怯み','wk',G.wk);}if(a.k==='j'){for(let q=0;q<2;q++)G.dk.splice(Math.floor(rnd(G)*(G.dk.length+1)),0,{id:++G.id,k:'junk',lv:0});me('がらくた×2','junk',2);}if(a.k==='w')tag('構え');
      if(a.k==='v'){G.ti=(G.ti||0)+a.n;me('糸が絡む','web',a.n);}if(a.k==='h')for(const x of alive(G)){const n=Math.min(x.mhp-x.hp,Math.round(x.mhp*a.n));if(n>0){x.hp+=n;ev.push({t:'heal',by:e.id,e:x.id,n,hp:x.hp});}}if(a.k==='c')alive(G).forEach((x,j)=>{x.st+=a.s;ev.push({t:'tag',e:x.id,s:'力+'+a.s,by:e.id,q:j>0});});if(a.k==='z'){e.cl=1;tag('閉じる');}
      if(a.k==='n'){const c=alive(G).filter(x=>x.k===a.en).length;for(let q=c;q<(a.add?Math.min(a.n,c+a.add):a.n);q++)spawn(G,a.en,ev);}if(a.k==='g'){const L=[...G.dk,...G.dc].filter(z=>z.k!=='junk');if(L.length>5&&!e.got){const z=L.reduce((x,y)=>IT[y.k].r%9+y.lv*.5>IT[x.k].r%9+x.lv*.5?y:x);for(const P of[G.dk,G.dc]){const j=P.indexOf(z);if(j>=0)P.splice(j,1);}e.got=z;ev.push({t:'steal',e:e.id,k:z.k});}}if(a.k==='m'){G.bm.push({n:power(G,e),t:2,e:e.id});ev.push({t:'lob',e:e.id});}if(a.k==='o'){e.hp=0;ev.push({t:'die',e:e.id});}
      if(a.k==='r'){e.hp=0;ev.push({t:'flee',e:e.id});}
      if(a.k==='e'){const L=[...G.dk,...G.dc].filter(z=>z.k!=='junk');if(L.length>6){const z=pick(G,L);for(const P of[G.dk,G.dc]){const j=P.indexOf(z);if(j>=0)P.splice(j,1);}ev.push({t:'eat',e:e.id,k:z.k,lv:z.lv});}e.st+=2;tag('力+2');if(G.asc&&e.hp<e.mhp){const n=Math.min(e.mhp-e.hp,Math.round(e.mhp*.05));e.hp+=n;ev.push({t:'heal',by:e.id,e:e.id,n,hp:e.hp});}}
      if(d.loom){G.web=Math.min(9,(G.web||0)+d.loom);ev.push({t:'web',e:e.id,n:G.web});}}
    if(d.boil&&!e.hit&&e.hp>0&&!G.over){e.st+=d.boil;tag('力+'+d.boil);}
    if(e.tr==='str'&&G.t%2===1)e.st+=1;if(e.tr==='grd')e.b+=5+G.sg*2;e.i++;if(e.vu>0)e.vu--;if(e.wk>0)e.wk--;if(G.over)return ev;}
  if(win())return ev;
  for(const e of G.en){if(e.ht)e.ht=Math.max(0,e.ht-3);if(slumped(G,e)){if(e.rv>0)e.rv--;else{e.hp=Math.round(e.mhp*.8);e.i=0;ev.push({t:'wake',e:e.id});}}}
  if(lw(G,'mend'))for(const x of alive(G)){const n=Math.min(x.mhp-x.hp,Math.round(x.mhp*.03));if(n>0){x.hp+=n;ev.push({t:'heal',by:x.id,e:x.id,n,hp:x.hp,ng:1});}}if(lw(G,'haste')&&G.t>=3)alive(G).forEach((x,j)=>{x.st+=2;ev.push({t:'tag',e:x.id,s:'力+2',by:x.id,q:j>0});});
  G.fo=0;G.t++;ev.push({t:'turn'});startTurn(G,ev);if(!alive(G).length&&!G.over){G.over='win';ev.push({t:'win'});}return ev;}
/* ---- 道のり ---- */
const same=(a,b)=>a.slice().sort().join()===b.slice().sort().join();
// 次の階の三つの道。どの階にも戦いが一つはあり、ボスの前には必ず休める
export function nodes(G){const f=G.fr,P=POOL[G.sg],o=[];if(!P)return[];if(!f||!G.bn)G.bn=as(G,1)&&G.sg===2?[pick(G,FIN)]:pick(G,STG[G.sg].b);if(f===FL-1)return[{t:'boss',en:G.bn.slice()}];
  const fight=()=>{const L=(f<3?P.a:P.b).filter(e=>!o.some(n=>n.en&&same(n.en,e))&&!(G.lf&&same(G.lf,e)));return{t:'fight',en:pick(G,L)};},elite=()=>({t:'elite',en:pick(G,P.e.filter(e=>!(G.le&&same(G.le,e))))});
  if(f===0){while(o.length<3)o.push(fight());return o;}
  o.push(fight());if(f===FL-2)o.push({t:'rest'});if(f-G.ls>=3)o.push({t:'shop'});
  while(o.length<3){const W=[['fight',o.filter(n=>n.t==='fight').length>1?0:26],['event',o.some(n=>n.t==='event')?0:34],['elite',f<2||o.some(n=>n.t==='elite')?0:22],['shop',f<2||f-G.ls<2||o.some(n=>n.t==='shop')?0:15],['rest',f<3||o.some(n=>n.t==='rest')||f===FL-3?0:16]];let x=rnd(G)*W.reduce((s,w)=>s+w[1],0),t='event';for(const[k,w]of W){if((x-=w)<0){t=k;break;}}o.push(t==='fight'?fight():t==='elite'?elite():{t});}
  if(o.some(n=>n.t==='shop'))G.ls=f;return shuf(G,o);}
// 道を選んで入る
export function enter(G,ix){const n=G.cur=G.nd[ix];(G.trk??=[])[G.fr]=n.t;G.nd=null;if(n.en){if(n.t==='fight')G.lf=n.en;if(n.t==='elite')G.le=n.en;startFight(G,n);return'fight';}if(n.t==='shop'){G.shop=stock1(G);return'shop';}if(n.t==='event'){const L=Object.keys(EV).filter(k=>!G.evs.includes(k)&&(!EV[k].if||EV[k].if(G)));G.evk=pick(G,L.length?L:Object.keys(EV).filter(k=>!EV[k].if||EV[k].if(G)));G.evs.push(G.evk);G.evr=null;if(has(G,'ticket'))G.au+=25;if(kv(G,'ev'))heal(G,kv(G,'ev'));return'event';}return n.t;}
// 戦いの後: ねじと、受け取る物の列
export function afterFight(G){const t=G.cur.t,s=G.sg,a=Math.round((t==='boss'?90:t==='elite'?42+s*8:20+s*4+Math.floor(rnd(G)*8))*(has(G,'crown')?0:has(G,'wallet')?1.3:1)*(as(G,6)?0.7:1)*(1+kv(G,'aw')/100));if(has(G,'oilcan'))heal(G,4);if(kv(G,'hw'))heal(G,kv(G,'hw'));if(t==='elite'&&kv(G,'el')){G.mhp+=kv(G,'el');G.hp+=kv(G,'el');}if(t==='elite'&&has(G,'medal')){G.mhp+=4;G.hp+=4;}G.over=null;G.au+=a;G.got=a;const src=t==='boss'?'ボスの報酬':t==='elite'?'強敵の報酬':'戦いの報酬';if(t!=='fight')ask(G,src,relicQ(G,3+kv(G,t==='boss'?'bo':'r4'),t==='boss'));if((t==='elite'&&has(G,'whand'))||G.cur.bn)ask(G,src,relicQ(G));if(has(G,'egg')&&!G.egd){G.egu=1;if((G.egc=(G.egc||0)+1)>=4){const q=relicQ(G);G.egd=1;ask(G,'冷たい卵が孵った',q&&{...q,hat:1});}}ask(G,src,{t:'pick',o:offer(G,t==='fight'?0:t==='elite'?1:2,(has(G,'drawer')?4:3)-(has(G,'kiln')?1:0))});if(t!=='fight')ask(G,src,{t:'up'});if(t==='boss')ask(G,src,{t:'rm'});if(t==='boss')heal(G,(G.mhp-G.hp)*(as(G,4)?0.2:.7));}
const ask=(G,src,q)=>{if(q)G.q.push({...q,src});},relicQ=(G,n=3,bs=false)=>{const o=offerRe(G,n,bs);return o.length?{t:'relic',o}:null;};
// 階を終える。true=場所が変わる
// 最後のボスを倒した時。もう一体いるなら、続けて戦う
export const more=G=>as(G,10)&&!G.two;
export function second(G){G.two=1;G.over=null;heal(G,(G.mhp-G.hp)*0.2);const k=G.cur.en[0];G.bn=[pick(G,FIN.filter(x=>x!==k))];G.cur=null;G.nd=[{t:'boss',en:G.bn.slice()}];}
export function next(G){const p=placeOf(G);if(has(G,'bank'))G.au+=9;if(kv(G,'fl'))G.au+=kv(G,'fl');if(G.skp&&G.fr<FL-3)G.fr++;G.skp=0;if(++G.fr>=FL){G.fr=0;G.sg++;G.bn=null;G.ls=0;G.trk=[];if(G.sg<3)dusk(G);}G.cur=null;G.nd=nodes(G);return placeOf(G)!==p;}
export const RW=[[.70,.27],[.52,.38],[.40,.44]];
// up: 0=ふつう 1=強敵 2=ボス
export function offer(G,up=0,n=3){if(lw(G,'few')&&n>2&&n<5)n--;const o=[],w=RW[Math.min(2,G.sg+(up?1:0))];while(o.length<n){const x=rnd(G),r0=up===2?(x<.6?2:3):x<w[0]?1:x<w[0]+w[1]?2:3,r=r0<3&&kv(G,'rr')&&rnd(G)<kv(G,'rr')/100?r0+1:r0,L=Object.keys(IT).filter(k=>IT[k].r===r&&!o.some(z=>z.k===k));if(!L.length)continue;o.push({id:++G.id,k:pick(G,L),lv:up===2||rnd(G)<.05+G.sg*.10+(has(G,'clover')?.25:0)+kv(G,'cl')/100?1:0});}return o;}
export function offerRe(G,n=3,bs=false){if(lw(G,'few')&&n>2)n--;const a=Object.keys(RE).filter(k=>!has(G,k)&&(bs?RE[k].r===2:!RE[k].r)),o=[];while(o.length<n&&a.length)o.push(a.splice(Math.floor(rnd(G)*a.length),1)[0]);return o;}
/* 店 */
const PR=[0,48,74,120],off=G=>(has(G,'coin')?.8:1)*(1-kv(G,'sh')/100)*(lw(G,'dear')?1.5:1),jit=(G,v)=>Math.round(v*(.92+rnd(G)*.16)*off(G));
export function stock(G){const w=offer(G,0,5).map(i=>({i,p:jit(G,PR[IT[i.k].r]+(i.lv?14:0))}));return{w,r:offerRe(G,2).map(k=>({k,p:jit(G,142)})),rm:has(G,'stamp')?30:Math.round((45+15*G.rmn)*off(G)),up:Math.round(45*off(G))};}
// 最初の店だけ半額
const stock1=G=>{const s=stock(G);if(G.hs){G.hs=0;for(const x of[...s.w,...s.r])x.p=Math.ceil(x.p/2);s.rm=Math.ceil(s.rm/2);s.up=Math.ceil(s.up/2);}return s;};
export function buy(G,kind,ix){const L=G.shop[kind],x=L[ix];if(!x||x.p>G.au)return false;G.au-=x.p;L.splice(ix,1);if(kind==='w')G.bag.push(x.i);else gain(G,x.k);return true;}
export const healN=G=>has(G,'heart')?0:Math.min(G.mhp-G.hp,Math.ceil((Math.ceil(G.mhp*(as(G,9)?0.15:.3))+(has(G,'cup')?12:0)+kv(G,'rs'))*(has(G,'gourd')?1.5:1)*(lw(G,'dry')?.5:1)));
// 休憩を終えた時
export function rested(G){G.rsd=1;if(has(G,'pillow'))ask(G,'古い枕',{t:'pick',o:offer(G)});}
// 武器の報酬をスキップした時
export const skipPick=G=>{if(has(G,'bowl')){G.mhp+=2;G.hp+=2;}};
// 遺物を受け取る。その場で働く物は、受け取る物の列に加わる
export function gain(G,k){G.re.push(k);for(const q of G.q)if(q.t==='relic')q.o=q.o.filter(x=>x!==k);G.q=G.q.filter(q=>q.t!=='relic'||q.o.length);if(k==='seed'){G.mhp+=10;G.hp+=10;}if(k==='handless'){G.mhp-=16;G.hp=Math.min(G.hp,G.mhp);}if(k==='idol'){G.mhp-=8;G.hp=Math.min(G.hp,G.mhp);}if(k==='crackbell'){junk(G,3);G.q.unshift(...[0,1,2].map(()=>({...relicQ(G),src:RE[k].n})).filter(q=>q.t));}if(k==='pandora')G.bag=G.bag.map(i=>i.k==='sword'||i.k==='shield'?{...offer(G,0,1)[0]}:i);const L=k==='scis'?[3,'rm']:k==='mallet'?[5,'up']:null;if(L)G.q.unshift(...Array.from({length:L[0]},()=>({t:L[1],src:RE[k].n})));}
/* 出来事。o=選べること: n名 k形 d説明 if条件 go結果（返した文が続きに出る） */
const hurtMe=(G,n)=>{G.hp=Math.max(1,G.hp-n);},junk=(G,n)=>{for(let i=0;i<n;i++)G.bag.push({id:++G.id,k:'junk',lv:0});},src='出来事',melt=(G,k)=>{for(let q=0;q<2;q++){const L=G.bag.filter(i=>i.k===k),z=L.find(i=>!i.lv)||L[0];if(z)G.bag=G.bag.filter(i=>i!==z);}};
export const EV={
  doll:{n:'止まった人形',t:'台座に、動かない人形が立っている。胸のねじ穴だけが、まだ新しい。',o:[{n:'ねじを巻く',k:'key',d:'ねじを30失い、遺物を1つ選ぶ。',if:G=>G.au>=30,go(G){G.au-=30;ask(G,src,relicQ(G));return'人形は一度だけ頭を下げ、手の中の物を差し出した。';}},{n:'部品を外す',k:'hook',d:'ねじを55得る。がらくたが1つ混ざる。',go(G){G.au+=55;junk(G,1);return'使える物は多くなかった。';}}]},
  oil:{n:'黒い油だまり',t:'床のくぼみに油が溜まっている。底で、何かが光っている。',o:[{n:'手を入れる',k:'heavy',d:'命を9失い、遺物を1つ選ぶ。',go(G){hurtMe(G,9);ask(G,src,relicQ(G));return'指の継ぎ目に、砂が噛んだ。';}},{n:'油をすくう',k:'oil',d:'命が18戻る。',go(G){heal(G,18);return'軋みが、少し遠くなった。';}}]},
  grind:{n:'目のない研ぎ師',t:'回る砥石の前に、目のない人形が立っている。こちらへ手を伸ばした。',o:[{n:'一本渡す',k:'whet',d:'武器を1つ鍛える。',go(G){ask(G,src,{t:'up'});return'火花だけが、あたりを照らした。';}},{n:'二本渡す',k:'twin',d:'命を8失い、武器を2つ鍛える。',go(G){hurtMe(G,8);ask(G,src,{t:'up'});ask(G,src,{t:'up'});return'研ぎ師は礼を言わなかった。';}}]},
  hole:{n:'炉の口',t:'壁の一枚が開き、奥で火が息をしている。投げ込めば、二度と戻らない。',o:[{n:'くべる',k:'ember',d:'武器を1つ捨てる。',go(G){ask(G,src,{t:'rm'});return'火は少しだけ高くなった。';}},{n:'溶けた鉄を汲む',k:'pot',d:'命を7失い、武器を1つ捨てて、ねじを40得る。',go(G){hurtMe(G,7);G.au+=40;ask(G,src,{t:'rm'});return'型に流せば、ねじになる。';}}]},
  scale:{n:'傾いた秤',t:'片方の皿だけが空いた秤。もう片方には、布をかけた何かが載っている。',o:[{n:'命を載せる',k:'vial',d:'命の上限が6減り、ねじを90得る。',go(G){G.mhp-=6;G.hp=Math.min(G.hp,G.mhp);G.au+=90;return'秤は、水平になった。';}},{n:'ねじを載せる',k:'scale',d:'ねじを50失い、命の上限が9増える。',if:G=>G.au>=50,go(G){G.au-=50;G.mhp+=9;G.hp+=9;return'胸の奥で、歯車がひとつ増えた。';}}]},
  dice:{n:'箱の中の賽',t:'蓋の閉じた箱が、ひとりでに鳴っている。脇の札に「当たれば三倍」とある。',o:[{n:'ねじを賭ける',k:'draw',d:'ねじを30賭ける。半々で90になる。',if:G=>G.au>=30,go(G){G.au-=30;if(rnd(G)<.5){G.au+=90;return'蓋が開いた。中は、ねじで埋まっていた。';}return'賽の音が止んだ。それきりだった。';}},{n:'箱ごと壊す',k:'hammer',d:'命を5失い、ねじを25得る。',go(G){hurtMe(G,5);G.au+=25;return'中に、賽は入っていなかった。';}}]},
  arm:{n:'古い武器庫',t:'錆びた扉の奥に、武器が整然と並んでいる。持ち主の名札は、どれも読めない。',o:[{n:'一つ選ぶ',k:'great',d:'良い武器を、3つの中から1つ選ぶ。',go(G){ask(G,src,{t:'pick',o:offer(G,1)});return'扉は、背後で閉まった。';}},{n:'抱えて出る',k:'bundle',d:'武器を2つ受け取る。がらくたが1つ混ざる。',go(G){G.bag.push(...offer(G,0,2));junk(G,1);return'重さで、少し歩きにくい。';}}]},
  glass:{n:'遅れる鏡',t:'鏡に映った自分は、ほんの少し遅れて動く。手に、同じ武器を持っている。',o:[{n:'手を伸ばす',k:'mirror',d:'武器を1つ選び、同じ物をもう1つ得る。',go(G){ask(G,src,{t:'copy'});return'向こうの手は、空になった。';}},{n:'割る',k:'lens',d:'命を6失い、ねじを45得る。',go(G){hurtMe(G,6);G.au+=45;return'破片は、銀でできていた。';}}]},
  desk:{n:'時計職人の机',t:'図面と、冷めた椅子。灯りだけがまだ点いている。',o:[{n:'図面を読む',k:'edge',d:'投げ剣と銅の盾を、1本ずつ鍛える。',go(G){for(const k of['sword','shield']){const i=G.bag.find(i=>i.k===k&&!i.lv);if(i)i.lv=1;}return'直すべき所が、いくつか分かった。';}},{n:'椅子で眠る',k:'lantern',d:'命がすべて戻る。がらくたが2つ混ざる。',go(G){G.hp=G.mhp;junk(G,2);return'目が覚めると、ポケットが重い。';}}]},
  tube:{n:'伝声管',t:'管の向こうで、誰かがこちらの名を呼んでいる。声は、だんだん近くなる。',o:[{n:'返事をする',k:'gong',d:'強敵が来る。勝てば、強敵の報酬を受け取る。',go(G){G.nd=[{t:'elite',en:pick(G,POOL[G.sg].e)}];return{fight:1};}},{n:'布を詰める',k:'mist',d:'ねじを20得る。',go(G){G.au+=20;return'管の縁に、ねじが並べてあった。';}}]},
  altar:{n:'片腕の像',t:'像が、残った手のひらを上に向けている。その形に合う物を、待っているように見える。',if:G=>G.re.length>0,o:[{n:'遺物を差し出す',k:'light',d:'いちばん古い遺物を失い、新しい遺物を1つ選ぶ。命の上限が5増える。',go(G){const q=relicQ(G);G.re.shift();G.mhp+=5;G.hp+=5;ask(G,src,q);return'像の指が、ゆっくり閉じた。';}},{n:'手を握る',k:'stone',d:'命が12戻る。',go(G){heal(G,12);return'石は、思ったより温かかった。';}}]},
  stage:{n:'客のいない芝居',t:'小さな舞台で、人形たちが同じ場面を繰り返している。一つ、役が空いている。',o:[{n:'席に着く',k:'veil',d:'命が16戻る。',go(G){heal(G,16);return'幕は、最後まで下りなかった。';}},{n:'舞台に上がる',k:'saber',d:'命を10失い、珍しい武器を1つ選ぶ。',go(G){hurtMe(G,10);ask(G,src,{t:'pick',o:offer(G,2)});return'小道具の刃は、本物だった。';}}]},
  cold:{n:'冷えた金床',t:'炉の火は落ちているが、金床だけがまだ温かい。古い武器なら、もう一度だけ打てそうだ。',if:G=>G.bag.filter(i=>i.k==='sword').length>1||G.bag.filter(i=>i.k==='shield').length>1,o:[{n:'剣を溶かす',k:'sword',d:'投げ剣を2本失い、武器を1つ選ぶ。',if:G=>G.bag.filter(i=>i.k==='sword').length>1,go(G){melt(G,'sword');ask(G,src,{t:'pick',o:offer(G,1)});return'二本ぶんの鉄が、一つになった。';}},{n:'盾を溶かす',k:'shield',d:'銅の盾を2枚失い、武器を1つ選ぶ。',if:G=>G.bag.filter(i=>i.k==='shield').length>1,go(G){melt(G,'shield');ask(G,src,{t:'pick',o:offer(G,1)});return'守りは薄く、手は軽くなった。';}}]},
  names:{n:'名簿の間',t:'壁一面の名簿に、武器の名が並んでいる。持ち主の欄は、すべて自分の名だ。',o:[{n:'名を消す',k:'ink',d:'命の上限が5減り、武器を2つ捨てる。',go(G){G.mhp-=5;G.hp=Math.min(G.hp,G.mhp);ask(G,src,{t:'rm'});ask(G,src,{t:'rm'});return'墨が乾くと、背中が軽い。';}},{n:'頁を破る',k:'pact',d:'ねじを35得る。',go(G){G.au+=35;return'綴じ金は、すべてねじだった。';}}]},
  cards:{n:'伏せた三枚',t:'卓の上に、伏せた札が三枚。向かいの椅子は空いているのに、煙草の煙だけが立っている。',o:[{n:'一枚めくる',k:'amber',d:'遺物か、ねじ90か、命を14失うか。',go(G){const x=rnd(G);if(x<.34){ask(G,src,relicQ(G));return'札には、手が描かれていた。何かを差し出す手だ。';}if(x<.67){G.au+=90;return'札には、数だけが書かれていた。';}hurtMe(G,14);return'札には、自分が描かれていた。割れている。';}},{n:'卓ごと畳む',k:'coin',d:'ねじを15得る。',go(G){G.au+=15;return'煙が、すっと消えた。';}}]},
  tailor:{n:'採寸する人形',t:'巻き尺を首にかけた人形が、無言でこちらの寸法を測りはじめた。針山には、まだ錆びていない針がある。',o:[{n:'じっと立つ',k:'scis',d:'命の上限が12増える。がらくたが2つ混ざる。',go(G){G.mhp+=12;G.hp+=12;junk(G,2);return'新しい継ぎ目は、よく馴染んだ。';}},{n:'針を借りる',k:'needle',d:'命を5失い、武器を1つ鍛える。',go(G){hurtMe(G,5);ask(G,src,{t:'up'});return'縫い目は細かく、まっすぐだ。';}}]},
  sleeper:{n:'眠る番人',t:'廊下の真ん中で、大きな人形が座ったまま眠っている。膝の上に、何かを抱えて。',o:[{n:'そっと抜き取る',k:'magnet',d:'半々で、遺物を1つ選ぶ。だめなら、強敵が目を覚ます。',go(G){if(rnd(G)<.5){ask(G,src,relicQ(G));return'寝息は、乱れなかった。';}G.nd=[{t:'elite',en:pick(G,POOL[G.sg].e)}];return{fight:1};}},{n:'隣に座る',k:'oil',d:'命が14戻る。',go(G){heal(G,14);return'同じ拍で、しばらく眠った。';}}]},
  heap:{n:'落とし物の山',t:'塔のどこかから落ちてきた物が、山になっている。いちばん下で、刃が光っている。',o:[{n:'掘り出す',k:'storm',d:'命を12失い、鍛えた武器を1つ選ぶ。',go(G){hurtMe(G,12);ask(G,src,{t:'pick',o:offer(G,0).map(i=>({...i,lv:1}))});return'山が崩れる前に、手を引いた。';}},{n:'上のほうだけ拾う',k:'junk',d:'ねじを50得る。がらくたが1つ混ざる。',go(G){G.au+=50;junk(G,1);return'拾った分だけ、山は低くなった。';}}]},
  oilman:{n:'油売り',t:'大きな壺を担いだ人形が、同じ節を繰り返し歌っている。値札は、体の側にも下がっていた。',o:[{n:'油を買う',k:'oilcan',d:'ねじを45失い、命がすべて戻る。',if:G=>G.au>=45,go(G){G.au-=45;G.hp=G.mhp;return'古い油より、少しだけ甘い匂いがした。';}},{n:'油を売る',k:'pot',d:'命を13失い、ねじを80得る。',go(G){hurtMe(G,13);G.au+=80;return'節の終わりだけ、明るくなった。';}}]},
  grave:{n:'部品の墓',t:'動かなくなった人形の手だけが、砂から出ている。指には、まだ光る輪がはまっている。',if:G=>!has(G,'knuck'),o:[{n:'輪を外す',k:'knuck',d:'命の上限が6減り、鉄の指輪を得る（最初の一撃の傷+5）。',go(G){G.mhp-=6;G.hp=Math.min(G.hp,G.mhp);gain(G,'knuck');return'手は、ゆっくり開いた。';}},{n:'砂をかける',k:'seed',d:'命の上限が4増える。',go(G){G.mhp+=4;G.hp+=4;return'風が、少しだけ止んだ。';}}]},
  stairs:{n:'巻き戻る階段',t:'登っても登っても、同じ踊り場に戻ってくる。足音が、一つ多い。',o:[{n:'足音を待つ',k:'watch',d:'戦闘になる。勝てば、いつもの報酬。',go(G){G.nd=[{t:'fight',en:pick(G,POOL[G.sg].b)}];return{fight:1};}},{n:'目を閉じて進む',k:'compass',d:'命を6失い、武器を1つ鍛える。',go(G){hurtMe(G,6);ask(G,src,{t:'up'});return'目を開けると、手の中の物が研がれていた。';}}]},
  music:{n:'鳴らない箱',t:'蓋を開けても、音がしない小さな箱。中の櫛が、一本だけ折れている。',o:[{n:'櫛を直す',k:'clap',d:'遺物を1つ選ぶ。がらくたが2つ混ざる。',go(G){junk(G,2);ask(G,src,relicQ(G));return'曲は、途中までで終わっていた。';}},{n:'分解する',k:'peg',d:'ねじを60得る。命を4失う。',go(G){hurtMe(G,4);G.au+=60;return'最後に、小さく一度だけ鳴った。';}}]},
  market:{n:'からくり市',t:'広間の隅に、音のしない市が立っている。店主はみな、背中の鍵を外されている。',o:[{n:'遺物を売る',k:'wallet',d:'いちばん古い遺物を失い、ねじを130得る。',if:G=>G.re.length>0,go(G){G.re.shift();G.au+=130;return'代金だけが、机の上に残っていた。';}},{n:'武器を売る',k:'bundle',d:'武器を1つ捨てて、ねじを45得る。',go(G){G.au+=45;ask(G,src,{t:'rm'});return'売った物は、もう棚に並んでいる。';}},{n:'鍵を戻してやる',k:'key',d:'命を6失い、武器を1つ選ぶ。',go(G){hurtMe(G,6);ask(G,src,{t:'pick',o:offer(G,1)});return'店主は、いちばん奥の布をめくった。';}}]},
  facing:{n:'合わせ鏡の廊下',t:'左右の鏡に、自分が何十体も並んでいる。一番奥の一体だけが、こちらを見ていない。',o:[{n:'奥へ進む',k:'mirror',d:'命を7失い、武器を2つ鍛える。',go(G){hurtMe(G,7);ask(G,src,{t:'up'});ask(G,src,{t:'up'});return'振り向いた顔は、よく研がれていた。';}},{n:'手を入れる',k:'clone',d:'武器を1つ写す。がらくたが1つ混ざる。',go(G){junk(G,1);ask(G,src,{t:'copy'});return'鏡の表面は、水より少し重い。';}}]},
  cradle:{n:'揺り籠',t:'誰もいない部屋で、揺り籠だけが動いている。中に、布でくるまれた丸い物がある。',if:G=>!has(G,'egg'),o:[{n:'抱き上げる',k:'egg',d:'「冷たい卵」を得る。戦いに4回勝つと孵る。',go(G){gain(G,'egg');return'冷たいのに、かすかに拍がある。';}},{n:'揺らしてやる',k:'oil',d:'命が10戻り、命の上限が3増える。',go(G){G.mhp+=3;G.hp+=3;heal(G,10);return'しばらくして、部屋のどこかで息がひとつ止んだ。';}}]},
  dressing:{n:'楽屋',t:'鏡台の前に、白い面が一枚置いてある。裏側に、まだ体温のような熱が残っている。',if:G=>!has(G,'mien'),o:[{n:'面を着ける',k:'mien',d:'命の上限が6減り、「役者の面」を得る。',go(G){G.mhp-=6;G.hp=Math.min(G.hp,G.mhp);gain(G,'mien');return'声が、少しだけ変わった。';}},{n:'衣装箱を漁る',k:'drawer',d:'ねじを50得る。がらくたが1つ混ざる。',go(G){G.au+=50;junk(G,1);return'縫い込まれた重りは、ねじだった。';}}]},
  tally:{n:'数える人形',t:'大きな帳面に、一本ずつ線を引き続ける人形。線は、倒れた人形の数だという。',if:G=>!has(G,'ledger'),o:[{n:'名を書き入れる',k:'ledger',d:'命を9失い、「名簿の頁」を得る。',go(G){hurtMe(G,9);gain(G,'ledger');return'線を引く音が、一拍だけ早くなった。';}},{n:'数を誤らせる',k:'abacus',d:'ねじを35得る。',go(G){G.au+=35;return'人形は、はじめから数え直しはじめた。';}}]},
  hands:{n:'義手の棚',t:'壁いっぱいに、手だけが並んでいる。一つだけ、こちらに合わせて指を曲げた。',if:G=>!has(G,'whand'),o:[{n:'それを選ぶ',k:'whand',d:'命の上限が7減り、「木の手」を得る。',go(G){G.mhp-=7;G.hp=Math.min(G.hp,G.mhp);gain(G,'whand');return'三本目の手は、欲しい物をよく知っている。';}},{n:'指を借りる',k:'needle',d:'武器を1つ鍛える。',go(G){ask(G,src,{t:'up'});return'細かい仕事だけして、棚へ帰っていった。';}}]},
  haze:{n:'煙る部屋',t:'煙で向こうが見えない。奥で、長い煙管をくゆらせる影が手招きしている。',if:G=>!has(G,'pipe'),o:[{n:'隣に座る',k:'pipe',d:'命を8失い、「煙管」を得る。',go(G){hurtMe(G,8);gain(G,'pipe');return'影は、煙より先に消えた。';}},{n:'窓を開ける',k:'fling',d:'命が13戻る。',go(G){heal(G,13);return'影のいた椅子に、灰だけが積もっている。';}}]},
  supper:{n:'冷めた食卓',t:'八人ぶんの皿が並び、七つの椅子に人形が座っている。誰も手をつけていない。',if:G=>!has(G,'spoon'),o:[{n:'匙を取る',k:'spoon',d:'「曲がった匙」を得る。がらくたが2つ混ざる。',go(G){junk(G,2);gain(G,'spoon');return'七つの首が、同時にこちらを向いた。';}},{n:'座って食べる',k:'cup',d:'命が22戻る。',go(G){heal(G,22);return'油の味がした。悪くない。';}},{n:'皿を下げる',k:'buck',d:'命の上限が4増える。',go(G){G.mhp+=4;G.hp+=4;return'一体だけ、小さく頭を下げた。';}}]},
  statue:{n:'顔のない像',t:'顔だけが削り取られた像。足もとに、供え物のねじが錆びて固まっている。',if:G=>!has(G,'idol'),o:[{n:'像を持ち去る',k:'idol',d:'「顔のない像」を得る。命の上限が8減る。',go(G){gain(G,'idol');return'背中に回すと、少しだけ道が見やすい。';}},{n:'ねじを供える',k:'scale',d:'ねじを45失い、命の上限が8増える。',if:G=>G.au>=45,go(G){G.au-=45;G.mhp+=8;G.hp+=8;return'削られた面に、薄く線が戻った。';}},{n:'供え物を集める',k:'coin',d:'ねじを40得る。命を5失う。',go(G){G.au+=40;hurtMe(G,5);return'錆が、手の継ぎ目に入った。';}}]},
  strand:{n:'赤い糸の端',t:'床に、赤い糸が一本落ちている。もう片方は、上へ上へと続いている。',if:G=>!has(G,'redstring'),o:[{n:'手繰る',k:'redstring',d:'命を7失い、「赤い糸」を得る。',go(G){hurtMe(G,7);gain(G,'redstring');return'どこか遠くで、同じ強さで引かれた。';}},{n:'断ち切る',k:'scis',d:'武器を1つ捨てる。',go(G){ask(G,src,{t:'rm'});return'糸は、床に落ちる前に消えた。';}}]},
  levers:{n:'三本の梃子',t:'壁に梃子が三本。札は剥がされ、二つは磨かれ、一つだけが錆びている。引けるのは一度きりだ。',o:[0,1,2].map(q=>({n:['左を引く','中を引く','右を引く'][q],k:['pile','ram','crank'][q],d:'何が起きるか分からない。',go(G){const x=(Math.floor(rnd(G)*3)+q)%3;if(x===0){ask(G,src,relicQ(G));return'壁の中で、小さな扉が開いた。';}if(x===1){G.au+=75;ask(G,src,{t:'up'});return'天井から、ねじと砥石が落ちてきた。';}hurtMe(G,16);return'足もとが抜けた。落ちたのは、一階ぶんだけだった。';}}))},
  lift:{n:'荷揚げの籠',t:'鎖で吊られた籠が、床すれすれで止まっている。上から、滑車の回る音がする。',if:G=>G.fr<FL-3,o:[{n:'籠に乗る',k:'gate',d:'1階ぶん、道を飛ばして登る。',go(G){G.skp=1;return'景色が一段、下へ流れた。';}},{n:'荷を降ろす',k:'weight',d:'ねじを30得て、武器を1つ選ぶ。命を6失う。',go(G){hurtMe(G,6);G.au+=30;ask(G,src,{t:'pick',o:offer(G)});return'鎖は軽くなり、籠だけが登っていった。';}}]},
  duel:{n:'果たし状',t:'扉に、短剣で紙が留めてある。「勝てば二つ、負ければ一つ」とだけ書いてある。',o:[{n:'受ける',k:'saber',d:'強敵と戦う。勝てば、遺物を2つ選べる。',go(G){G.nd=[{t:'elite',en:pick(G,POOL[G.sg].e),bn:1}];return{fight:1};}},{n:'短剣だけ抜く',k:'knife',d:'ねじを25得る。',go(G){G.au+=25;return'紙は、ひとりでに燃えた。';}}]},
  ditch:{n:'溶鉱の溝',t:'足もとの溝を、溶けた鉄が流れている。向こう岸に、固まりかけの何かが見える。',if:G=>G.sg===0,o:[{n:'武器を投げ込む',k:'pot',d:'武器を2つ捨てて、遺物を1つ選ぶ。',go(G){ask(G,src,{t:'rm'});ask(G,src,{t:'rm'});ask(G,src,relicQ(G));return'鉄の色が変わり、溝の底から形が浮いてきた。';}},{n:'飛び越える',k:'fling',d:'命を8失い、ねじを60得る。',go(G){hurtMe(G,8);G.au+=60;return'裾が焦げた。';}}]},
  failing:{n:'止まりかけの心臓',t:'硝子の箱の中で、鉄の心臓がゆっくり打っている。拍の合間が、少しずつ長くなる。',if:G=>G.sg>0&&offerRe(G,1,true).length>0,o:[{n:'自分のを分ける',k:'heart',d:'命の上限が12減り、ボスの遺物を1つ選ぶ。',go(G){G.mhp-=12;G.hp=Math.min(G.hp,G.mhp);ask(G,src,relicQ(G,3,true));return'二つの拍が、そろった。';}},{n:'最後まで聴く',k:'watch',d:'命が15戻る。',go(G){heal(G,15);return'最後の一拍は、思ったより長かった。';}}]},
  plans:{n:'図面庫',t:'巻いた図面が、天井まで積んである。踏み台の人形が、好きな物を取れと身振りで言う。',o:[{n:'二枚写す',k:'pact',d:'命を8失い、武器を2回選ぶ。',go(G){hurtMe(G,8);for(let i=0;i<2;i++)ask(G,src,{t:'pick',o:offer(G)});return'写し終えると、指が墨で黒い。';}},{n:'古い図面を借りる',k:'socket',d:'仕掛けを、3つから1つ選ぶ。',go(G){const L=Object.keys(IT).filter(k=>IT[k].tag==='浮'&&IT[k].r<4),o=[];while(o.length<3)o.push({id:++G.id,k:L.splice(Math.floor(rnd(G)*L.length),1)[0],lv:0});ask(G,src,{t:'pick',o});return'端に、小さく「返却不要」とある。';}}]},
  leak:{n:'雨漏りの間',t:'高い天井から、ずっと雫が落ちている。受け皿は、どれもあふれている。',if:G=>G.sg===2,o:[{n:'下で待つ',k:'basin',d:'命が26戻る。鍛えた武器が1つ、元に戻る。',go(G){heal(G,26);const L=G.bag.filter(i=>i.lv);if(L.length)pick(G,L).lv=0;return'錆の匂いが、しばらく取れなかった。';}},{n:'皿を替えてやる',k:'drip',d:'命の上限が5増える。',go(G){G.mhp+=5;G.hp+=5;return'音が、少しだけ揃った。';}}]},
  child:{n:'迷子の人形',t:'膝ほどの背の人形が、壁に向かって立っている。袖を引くと、黙ってついてくる。',if:G=>!G.kid&&G.sg<2,o:[{n:'連れて行く',k:'veil',d:'がらくたが1つ混ざる。いつか、会えるかもしれない。',go(G){G.kid=1;junk(G,1);return'足音が、二つになった。';}},{n:'道を教える',k:'compass',d:'ねじを20得る。',go(G){G.au+=20;return'手の中に、握りしめていた物を置いていった。';}}]},
  parent:{n:'探している人形',t:'背の高い人形が、膝ほどの高さに手をかざして、何かを尋ねている。',if:G=>G.kid===1,o:[{n:'引き合わせる',k:'heart',d:'遺物を2回選ぶ。がらくたが1つ減る。',go(G){G.kid=2;const j=G.bag.find(i=>i.k==='junk');if(j)G.bag=G.bag.filter(i=>i!==j);ask(G,src,relicQ(G));ask(G,src,relicQ(G));return'足音は、遠くで二つのままだった。';}},{n:'首を振る',k:'coin',d:'ねじを70得る。',go(G){G.kid=2;G.au+=70;return'袖を引く力が、すこし強くなった。';}}]},
  toll:{n:'通行税',t:'狭い門の前で、天秤を持った人形が手を出している。税は、持ち物の半分だという。',o:[{n:'払う',k:'scale',d:'ねじの半分を失い、命が25戻る。',go(G){G.au=Math.ceil(G.au/2);heal(G,25);return'受け取りの代わりに、油を差してくれた。';}},{n:'押し通る',k:'ram',d:'戦闘になる。勝てば、いつもの報酬。',go(G){G.nd=[{t:'fight',en:pick(G,POOL[G.sg].b)}];return{fight:1};}},{n:'武器で払う',k:'junk',d:'武器を1つ捨てる。命を4失う。',go(G){hurtMe(G,4);ask(G,src,{t:'rm'});return'天秤は、ぴたりと止まった。';}}]},
  voices:{n:'声の井戸',t:'井戸の底から、自分の声で返事がくる。問いかけるより、少しだけ早く。',o:[{n:'ねじを落とす',k:'nail',d:'ねじを30失う。半々で、命の上限が12増える。',if:G=>G.au>=30,go(G){G.au-=30;if(rnd(G)<.5){G.mhp+=12;G.hp+=12;return'落ちた音がしない。代わりに、名前を呼ばれた。';}return'落ちた音が、いつまでも続いている。';}},{n:'身を乗り出す',k:'rope',d:'命を5失い、武器を1つ鍛える。',go(G){hurtMe(G,5);ask(G,src,{t:'up'});return'声は「それでいい」と言った。';}}]},
  shade:{n:'影の店',t:'灯りのない棚の前で、影だけの店主が指を立てる。値札は、すべて体の部品だ。',o:[{n:'薄皮を払う',k:'knife',d:'命の上限が5減り、珍しい武器を1つ選ぶ。',go(G){G.mhp-=5;G.hp=Math.min(G.hp,G.mhp);ask(G,src,{t:'pick',o:offer(G,2)});return'影は、受け取った分だけ濃くなった。';}},{n:'骨を払う',k:'spare',d:'命の上限が9減り、遺物を1つ選ぶ。',go(G){G.mhp-=9;G.hp=Math.min(G.hp,G.mhp);ask(G,src,relicQ(G));return'立ち上がると、少しだけ背が低い。';}},{n:'何も買わない',k:'lantern',d:'命が6戻る。',go(G){heal(G,6);return'影は、肩をすくめて消えた。';}}]},
  lesson:{n:'剣の稽古場',t:'藁の人形を相手に、一体の人形が同じ型を繰り返している。こちらに気づき、木剣を一本放ってきた。',o:[{n:'相手をする',k:'kata',d:'命を9失い、攻撃の武器を3つから1つ選ぶ。鍛え済み。',go(G){hurtMe(G,9);const L=Object.keys(IT).filter(k=>IT[k].a&&IT[k].r>0&&IT[k].r<4),o=[];while(o.length<3)o.push({id:++G.id,k:L.splice(Math.floor(rnd(G)*L.length),1)[0],lv:1});ask(G,src,{t:'pick',o});return'最後の一手だけ、手を抜いてくれた。';}},{n:'見て覚える',k:'lens',d:'武器を1つ鍛える。',go(G){ask(G,src,{t:'up'});return'三度目で、足の運びが分かった。';}}]},
};
