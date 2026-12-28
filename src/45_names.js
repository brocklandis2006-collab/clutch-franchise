const MAPS=[{id:"lodge"}],STRATS={T:{},CT:{}};
// ===== The made-up world: orgs, countries, names =====
const REG={AM:"Americas",EU:"Europe",AP:"Asia-Pacific"};
// name, short, region, home country, main color, second color, crest icon, badge, strength 1-100
const ORGS=`Voltage|VLT|AM|USA|#1b2f6b|#ffd23f|bolt|hex|83
Black Lantern|BLN|EU|GBR|#1a1c24|#f2a33a|lantern|shield|85
Jade Circuit|JDC|AP|CHN|#0f7a5a|#e9f7d8|chip|hex|82
Nordlys|NRD|EU|DEN|#12304f|#5fe0c4|compass|roundel|84
Relampago|RLP|AM|BRA|#1f7a3d|#ffe04a|cross|shield|80
Halberd|HLB|EU|GER|#8f1d2c|#f0f0f0|lances|crest|79
Steppe Riders|STP|AP|MGL|#a8471f|#ffe3b0|horseshoe|circle|80
Les Corbeaux|CBX|EU|FRA|#2b2350|#d9c8ff|raven|circle|81
Copperhead|CPH|AM|USA|#b4571f|#1c1a1a|snake|hex|77
Kremen|KRM|EU|UKR|#5c6b7a|#f5c542|crystal|hex|78
Neon Carp|NCP|AP|JPN|#d8317a|#1ff0e0|fish|roundel|76
Ghost Shift|GSH|AM|CAN|#e8ecf5|#3b3f8f|ghost|circle|75
Baltic Anchor|BAL|EU|LTU|#0e4a7a|#ffffff|anchor|roundel|75
Han River|HAN|AP|KOR|#1747a6|#e8f2ff|wave|shield|79
Iron Harbor|IRH|AM|USA|#3b4654|#ff7a33|hammer|crest|73
Bora|BOR|EU|TUR|#c4242f|#ffe9d6|wind|circle|77
Crimson Crane|CRC|AP|CHN|#b3122a|#ffd9a0|bird|circle|74
Lupo Nero|LPN|EU|ITA|#17181d|#d42a3a|wolf|shield|72
Condor Club|CDR|AM|CHI|#1f2f3a|#f04b3c|propeller|roundel|70
Castell|CST|EU|ESP|#e0a020|#7a1020|tower|crest|73
Thunder Reef|THR|AP|AUS|#0b5c78|#ffcf5a|shell|shield|72
Frostmark|FRM|EU|SWE|#cfe6f7|#1b4f8a|snowflake|hex|76
Lone Cactus|LCT|AM|MEX|#2c6b3a|#f7e3a1|cactus|circle|69
Dacia Wolves|DCW|EU|ROU|#4a4f57|#ffd447|paw|shield|69
Typhoon Row|TYR|AP|TPE|#2a3f8f|#9be7ff|spiral|roundel|70
Redwood Six|RWD|AM|USA|#5a2a1c|#8fd08a|sapling|shield|68
Silent Mill|SLM|EU|NED|#f0762b|#1a2340|wheel|circle|71
Monsoon Club|MSC|AP|IND|#1f6f8a|#ff9f3f|drop|hex|67
Mare Alta|MRA|AM|BRA|#0a6ea0|#f4f9ff|whaletail|roundel|71
Old Crown|OCR|EU|GBR|#4a2378|#ffd45e|crown|crest|67
Kaiju Lab|KJL|AP|JPN|#3a8f3a|#f2ffe0|lizard|circle|68
Static Kings|STK|AM|CAN|#22252e|#7dff6a|saw|hex|66
Tri Vrha|TRV|EU|SRB|#a01f35|#dfe8f5|mountain|shield|70
Golden Durian|GDR|AP|THA|#c79a1a|#2c3f1c|star|roundel|66
Night Ferry|NFR|AM|ARG|#24405f|#bfe3ff|ferry|circle|65
Vostok Nine|VSN|AP|KAZ|#1c6fc0|#ffe27a|rocket|shield|72
Batik|BTK|AP|INA|#6b2f1a|#f3c98b|feather|crest|65
Dust Bowl|DSB|AM|USA|#a88752|#2e2418|tornado|roundel|62
Winter Garden|WGD|EU|FIN|#e9f3ee|#1f7a6a|rose|circle|68
Manila Jets|MNJ|AP|PHI|#1a46b0|#ff5a4a|jet|hex|64
Quiet Hours|QHR|AM|CAN|#7a1f6b|#ffe6fa|skull|crest|61
Timberline|TMB|AM|CAN|#3f6b4a|#ffd9a8|leaf|shield|63
Merdeka Five|MDK|AP|MAS|#11305f|#ffd21f|lens|shield|61
Backroads|BKR|AM|USA|#444b2f|#ffb03a|compass|crest|58
Salt & Iron|SNI|EU|POL|#d7263d|#f7f7f7|dagger|shield|66
Harbour Lights|HBL|AP|SGP|#d14b2a|#fff2c9|lighthouse|circle|60
Low Tide|LTD|AM|COL|#2f8f9f|#ffe9b8|crab|roundel|57
Saffron Gate|SFG|AP|IND|#e07b1a|#2c1242|owl|hex|62`.split("\n").map((l,i)=>{const[n,ab,reg,nat,p,s,ic,sh,lv]=l.split("|");return{id:i,n,ab,reg,nat,p,s,ic,sh,lv:+lv}});
// code: name, region, language, first names, last names
const NATS={
USA:["United States","AM","en","Tyler Jordan Marcus Ethan Cole Derek Noah Austin Ryan Devin","Walker Hayes Bennett Ortiz Coleman Reed Foster Nguyen Price Dalton"],
CAN:["Canada","AM","en","Liam Owen Mathieu Connor Sam Nathan Evan Jasper","Tremblay Campbell Singh Fraser Leblanc Morris Chan Whitfield"],
BRA:["Brazil","AM","pt","Lucas Rafael Thiago Matheus Bruno Caio Vitor Felipe Gustavo","Almeida Souza Ribeiro Carvalho Teixeira Moura Barros Pinheiro"],
ARG:["Argentina","AM","es","Nicolas Franco Agustin Tomas Ignacio Joaquin","Romero Acosta Benitez Medina Ferreyra Sosa"],
CHI:["Chile","AM","es","Vicente Benjamin Cristobal Matias Diego","Rojas Fuentes Araya Sepulveda Contreras"],
MEX:["Mexico","AM","es","Emiliano Luis Angel Rodrigo Hector Daniel","Garza Delgado Castillo Navarro Rios Salinas"],
COL:["Colombia","AM","es","Camilo Andres Julian Esteban","Cardona Restrepo Valencia Ospina"],
GBR:["United Kingdom","EU","en","Harry Callum Lewis Rhys Alfie Jamie Dominic","Whitaker Barlow Hughes Okafor Pearce Lowe Sinclair"],
DEN:["Denmark","EU","da","Mikkel Rasmus Frederik Emil Jonas Magnus Oliver","Holm Bruun Dahl Kjaer Lund Vestergaard Skov"],
SWE:["Sweden","EU","sv","Elias Viktor Anton Hugo Isak Linus","Berglund Sandstrom Nyberg Ekstrom Lindqvist Hedlund"],
FIN:["Finland","EU","fi","Eetu Aleksi Joona Santeri Miro","Laaksonen Heikkinen Rantala Saarinen Koski"],
FRA:["France","EU","fr","Theo Hugo Bastien Clement Adrien Kylian Yanis","Garnier Roussel Lambert Benali Marchand Fontaine"],
GER:["Germany","EU","de","Finn Lukas Jannik Tim Niklas Moritz","Brandt Vogel Schreiber Kaya Seidel Hartmann"],
POL:["Poland","EU","pl","Kacper Mateusz Jakub Szymon Bartosz","Wrona Zielinski Sikora Pawlak Gorski"],
UKR:["Ukraine","EU","ru","Danylo Oleh Artem Maksym Bohdan Yaroslav","Kovalenko Bondar Melnyk Hrytsenko Lysenko Marchuk"],
KAZ:["Kazakhstan","AP","ru","Nurlan Alikhan Timur Daniyar Aset","Akhmetov Serikov Omarov Tulegen"],
TUR:["Turkey","EU","tr","Emre Kaan Burak Arda Mert Ozan","Yildiz Aksoy Demirci Polat Tekin Koc"],
ESP:["Spain","EU","es","Alvaro Pablo Marcos Iker Sergi","Vidal Herrera Molina Prats Cano"],
ITA:["Italy","EU","it","Matteo Lorenzo Davide Simone","Ferrante Galli Moretti Riva"],
NED:["Netherlands","EU","nl","Daan Sem Thijs Ruben","Visser de Boer Hoekstra Mulder".replace("de Boer","Deboer")],
SRB:["Serbia","EU","sr","Luka Nemanja Stefan Marko Vuk","Ilic Pavlovic Stankovic Savic"],
ROU:["Romania","EU","ro","Andrei Vlad Radu Mihai","Popescu Dobre Stanciu Ene"],
LTU:["Lithuania","EU","lt","Lukas Domantas Rokas Tadas","Kazlauskas Petrauskas Urbonas"],
SLO:["Slovenia","EU","sl","Zan Nejc Tilen Jaka","Kranjc Zupan Hribar"],
CZE:["Czechia","EU","cs","Tomas Ondrej Filip Vojta","Dvorak Benes Kucera Marek"],
CHN:["China","AP","zh","Hao Zihan Yichen Jun Lei Bowen Kaiwen","Zhang Liu Chen Zhao Xu Lin Guo"],
MGL:["Mongolia","AP","mn","Temuulen Bat-Erdene Ganzorig Tuguldur Munkh","Bold Ganbaatar Dorj Batsukh"],
JPN:["Japan","AP","ja","Haruto Ren Sota Yuki Kaito Riku","Tanabe Mori Okada Fujita Kuroda Ishii"],
KOR:["South Korea","AP","ko","Min-jun Seo-jun Ji-ho Hyun-woo Dong-hyun Tae-yang","Kim Park Lee Choi Jung Kang"],
AUS:["Australia","AP","en","Jack Lachlan Riley Zac Mitch Angus","Hartley Doyle Nolan Papas Whelan Burke"],
TPE:["Taiwan","AP","zh","Cheng-en Yu-hsuan Po-wei Kuan-lin","Hsu Tsai Yeh Lai"],
THA:["Thailand","AP","th","Thanawat Krit Phuri Natthapong","Srisuk Chaiyasit Boonmee"],
PHI:["Philippines","AP","en","Miguel Jericho Paolo Carlo","Santos Reyes Mendoza Bautista"],
INA:["Indonesia","AP","id","Rizky Bagus Dimas Fajar","Pratama Saputra Wijaya Nugroho"],
MAS:["Malaysia","AP","id","Aiman Wei-jie Haziq Danish","Rahman Tan Ismail Lim"],
SGP:["Singapore","AP","en","Jun-wei Marcus Ethan Rayan","Ong Goh Teo Nair"],
IND:["India","AP","en","Arjun Rohan Kabir Vihaan Aditya","Mehta Sharma Rao Kapoor Iyer"]};
const NICKS="ambit argyle ashcan atlas axiom bamboo banjo basalt beacon biscuit blip bogart boxcar bramble brisk bronco bubba buckle cactus cadet calico candor caravan cargo cask catnap cedar chalk chime cinder cipher clover cobalt comet copper corsair cosmo cricket crisp croft crumb cypher7 dapper delta9 dibs dingo dodger domino doodle dorito dozer drifter drizzle dropkick dusk dynamo echo8 ember enzo fable falcon falter fang ferret fiddle figment finch fizz fjord flick flint flux fossil foxglove frisk frostbit fumble gadget gambit garnet gecko gizmo glacier glimmer gnarly goblin gopher granite gravel grimace gristle gully gusto gypsum hacksaw halo harpoon haywire hazard hexa hickory hijinx hobnail hoodoo hopper hornet hush hydra icicle igloo inkwell iota ironic ivory jackpot jaybird jigsaw jinx jolt jovial juniper kasper kazoo kelp kettle kindle kipper kismet kiwi knack koda kong krait lagoon lancer lasso latch lemur limbo lodestar logic loom lucid lumen lurch lynx macaw magnet mako mallet mango maple marlin marrow maverik mellow mercury mildew mirth mocha mogul molten mongoose moxie muffin murk mustard nacho nectar neon nettle nibble nimbus nomad noodle nougat nova9 nutmeg oblique ochre octane odyssey onyx orbit orca otter outlaw oxide paladin panda paprika parsec patch pebble pepper phantom picnic pigeon piston pivot plank pluto pogo polar poncho pretzel prism proton pudding puma quark quartz quill quip quokka radish raptor rascal ravine razor rebel reef relic ricochet riddle rigor ripple rivet robin rocket roscoe rover ruckus rumble rustle saffron salvo sandman sardine scamp scout sequoia shadow shale sherpa shiver sickle siesta signal silo skitter slate sleet sliver smidge smirk snipe snooze socket sonar sorbet spade spanner spark specter spindle splint sprocket squid static stoic stucco sumac summit swift syrup tango tapir tarmac tater teapot tempo tetra thistle thorn throttle thud ticket tinder toffee topaz tornado totem trellis tremor tricky trout truffle tumble tundra turbo turnip tusk twig twister umber usher valor vapor vector velcro velvet vertex vigor viper vivid volley vortex waffle walnut walrus wasabi whisk whistle widget willow wombat wrench yodel yonder zapper zenith zephyr zigzag zinger zodiac zoom".split(" ");
const ROLES={igl:"In-game leader",entry:"Entry",awp:"Sniper",support:"Support",lurk:"Lurker"},RSH={igl:"IGL",entry:"Entry",awp:"Sniper",support:"Support",lurk:"Lurker"},ROLE_L=["entry","support","igl","lurk","awp"];
const ATT={aim:"Aim",reflex:"Reflexes",spray:"Spray control",awp:"Sniping",util:"Grenades",sense:"Game sense",team:"Teamwork",comp:"Composure",lead:"Leadership"};
const WT={entry:{aim:30,reflex:22,spray:18,sense:10,util:4,team:9,comp:7},support:{aim:20,reflex:10,spray:15,sense:14,util:20,team:15,comp:6},igl:{aim:15,reflex:7,spray:10,sense:18,util:10,team:10,comp:6,lead:24},lurk:{aim:24,reflex:14,spray:13,sense:26,util:5,team:4,comp:14},awp:{aim:12,reflex:20,awp:36,sense:14,util:3,team:5,comp:10}};
const ovrAt=(p,r)=>{const w=WT[r];let s=0;for(const k in w)s+=w[k]*p.a[k];return Math.round(s/100)},ovr=p=>ovrAt(p,p.role);
const PERS={ego:["Humble","Star ego"],temper:["Calm","Hot-headed"],work:["Relaxed","Grinder"],loyal:["Mercenary","Loyal"],social:["Quiet","Loud"]};
let PID=1;
function genPlayer(R,o){const age=o.age||Math.round(clamp(22.5+R.g()*3.2,16,33)),role=o.role||R.pick(ROLE_L),nat=o.nat||R.pick(Object.keys(NATS)),N=NATS[nat],lv=o.lvl,w=WT[role],a={};for(const k in ATT){const imp=w[k]||0;let v=lv-Math.max(0,20-age)*1.4+R.g()*5+(imp>=18?4:imp>=10?1:imp>0?-2:-14);if(k==="awp"&&role!=="awp")v-=8;if(k==="lead"&&role!=="igl")v-=6;a[k]=Math.round(clamp(v,25,99))}a.aggr=Math.round(clamp({entry:68,support:45,igl:42,lurk:40,awp:48}[role]+R.g()*13,10,95));
 const p={id:o.id||"p"+PID++,name:"",first:R.pick(N[3].split(" ")),last:R.pick(N[4].split(" ").filter(x=>!(o.avoid||[]).some(q=>q.last===x)).concat(o.avoid&&o.avoid.length>4?N[4].split(" "):[]))||N[4].split(" ")[0],nat,age,role,a,pers:{ego:R.i(5,95),temper:R.i(5,95),work:R.i(15,95),loyal:R.i(5,95),social:R.i(5,95)},form:0,tired:R.i(0,15),mor:R.i(55,75),st:{},hist:[]};
 const o0=ovr(p);p.pot=Math.round(clamp(o0+Math.max(0,(24-age)*2.1+R.g()*4.5),o0,97));if(o0>lv+7||o0<lv-7)for(const k in ATT)a[k]=Math.round(clamp(a[k]+(lv-o0)*.6,25,99));return p}
function nickFor(R,used){for(let i=0;i<60;i++){let n=R.pick(NICKS);const s=R();if(s<.3)n=n[0].toUpperCase()+n.slice(1);else if(s<.36)n=n.toUpperCase();if(i>40)n+=R.i(2,99);if(!used.has(n.toLowerCase())){used.add(n.toLowerCase());return n}}const n="ply"+R.i(1000,9999);used.add(n);return n}
function natFor(R,org){const N=NATS[org.nat];if(R()<.55)return org.nat;const same=Object.keys(NATS).filter(k=>NATS[k][1]===org.reg);const l=same.filter(k=>N&&NATS[k][2]===N[2]);if(l.length&&R()<.6)return R.pick(l);return R.pick(same)}
const STY=["Balanced","Fast","Patient","Tricky","Aggressive defense"];
const STYLE_W={Balanced:{},Fast:{rushA:2,rushB:2,execA:.8,execB:.8,pick:.4},Patient:{default:1.6,pick:2,rushA:.4,rushB:.4},Tricky:{fakeA:2.6,fakeB:2.6,splitA:1.6,splitB:1.6},"Aggressive defense":{aggro:2.4,midctl:1.5,retake:.4}};
function genTeam(R,org,used){const t={id:org.id,n:org.n,ab:org.ab,reg:org.reg,nat:org.nat,p:org.p,s:org.s,ic:org.ic,sh:org.sh,players:[],maps:{},book:{},styleN:R.pick(STY),lv:org.lv};
 for(const r of ROLE_L){const p=genPlayer(R,{lvl:org.lv-1.5+R.g()*2.6,nat:natFor(R,org),role:r,avoid:t.players});p.name=nickFor(R,used);t.players.push(p)}const s=genPlayer(R,{lvl:org.lv-8,nat:natFor(R,org),age:R.i(17,21)});s.name=nickFor(R,used);t.players.push(s);
 const pf=R.sh(MAPS.slice(0,7).map(m=>m.id));pf.forEach((m,i)=>t.maps[m]=Math.round(clamp(72-i*7+R.g()*7+(org.lv-70)*.3,15,95)));for(const z of["T","CT"])for(const k in STRATS[z])t.book[k]=Math.round(clamp(48+R.g()*14+(STYLE_W[t.styleN][k]||1)*6+(org.lv-70)*.5,15,95));t.chem=Math.round(clamp(55+R.g()*12,20,90));mapFill(t);return t}
// what the engine needs from a club
function engTeam(t,map,o){o=o||{};return{id:t.id,name:t.n,players:(o.five||lineup(t)),comfort:t.maps[map],chem:t.chem,book:t.book,style:STYLE_W[t.styleN]||{}}}
function lineup(t){if(t.line){const l=t.line.map(id=>t.players.find(p=>p.id===id)).filter(Boolean);if(l.length===5)return l}return bestFive(t)}
function bestFive(t){const l=t.players.slice(),o=[];for(const r of ROLE_L){const c=l.filter(p=>p.role===r).sort((a,b)=>ovr(b)-ovr(a))[0];if(c){o.push(c);l.splice(l.indexOf(c),1)}}l.sort((a,b)=>ovr(b)-ovr(a));while(o.length<5&&l.length)o.push(l.shift());return o}
const teamOvr=t=>{const l=lineup(t);return l.length?Math.round(l.reduce((s,p)=>s+ovr(p),0)/l.length):0};
// maps that came later: every team gets a comfort for them, worked out from who they are, so nobody else changes
function mapFill(t){t.maps=t.maps||{};const o=Object.values(t.maps),av=o.length?o.reduce((a,b)=>a+b,0)/o.length:55;let h=11;for(const c of String(t.n||"team"))h=Math.imul(h^c.charCodeAt(0),16777619);const R=mkRng(h>>>0);for(const m of MAPS){const v=Math.round(clamp(av+R.g()*13,15,92));if(t.maps[m.id]==null)t.maps[m.id]=v}return t}
let BASE=null;function baseWorld(){if(BASE)return BASE;const R=mkRng(20270),used=new Set();const pid=PID;PID=1;BASE=ORGS.map(o=>genTeam(R,o,used));PID=Math.max(pid,PID);BASE.used=used;return BASE}
