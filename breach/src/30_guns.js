// ===== Guns, what goes on them, and the operators =====
const W0=(n,t,dmg,rpm,mag,rel,hip,ads,rise,rng,o)=>Object.assign({n,t,dmg,rpm,mag,rel,hip,ads,rise,rng,pel:1,auto:/smg|rifle|mg/.test(t)?1:0,mv:t==="mg"?.86:t==="pistol"?1.04:t==="smg"?1:.95,sw:1,at:t==="mg"?.42:t==="pistol"?.16:t==="smg"?.21:.26,z:1.12},o);
// hip and ads: how far off a bullet can go. rise: how hard it climbs. rng: metres before it weakens. wp: what is left after a wall. at: seconds to aim
const WP={
 // rifles and carbines
 basalt:W0("AK-47","rifle",48,600,30,2.8,.046,.0042,.0142,30,{wp:.78,d:"Heavy 7.62 rounds. Two or three hits and he's down, if you can hold it."}),
 tern:W0("M4A1","rifle",41,740,30,2.5,.041,.0044,.0106,28,{wp:.7,d:"The everyday attacker's rifle. No bad habits."}),
 lark:W0("SIG MCX","rifle",35,870,30,2.3,.038,.0052,.0098,23,{wp:.64,at:.22,d:"Short carbine. Quick to raise, quick to empty."}),
 orrin:W0("Steyr AUG","rifle",44,690,30,2.9,.044,.004,.0112,31,{wp:.72,d:"Bullpup, with the magazine behind the grip. Accurate for its size."}),
 dray:W0("Galil .308","rifle",42,650,25,2.6,.042,.0043,.0104,27,{wp:.71,d:"A slow, steady defender's rifle."}),
 lintel:W0("AKS-74U","rifle",38,700,30,2.4,.038,.0048,.0094,24,{wp:.66,at:.22,d:"Short folding AK that handles like a submachine gun."}),
 fathom:W0("AS Val","rifle",36,620,20,2.7,.044,.0036,.012,29,{wp:.72,sil:1,d:"Built around its silencer. They only hear the wall."}),
 // one shot at a time
 harrow:W0("M110","dmr",72,330,20,2.9,.056,.0024,.022,46,{wp:.84,auto:0,mv:.92,at:.32,d:"One heavy shot per pull. Takes any scope and most walls."}),
 quill:W0("Mini-14","dmr",60,410,20,2.7,.052,.0027,.0185,40,{wp:.8,auto:0,mv:.94,at:.29,d:"Lighter than the M110, and faster on the second shot."}),
 // light machine guns
 mast:W0("Ultimax 100","mg",40,600,100,4.8,.058,.0072,.009,28,{wp:.77,d:"A hundred rounds in a drum. Keeps a hallway shut."}),
 cairn:W0("PKM","mg",36,650,100,5.8,.06,.0068,.0112,30,{wp:.8,d:"Belt-fed, a hundred rounds in the box. Cuts a line through a wall."}),
 // submachine guns
 vesper:W0("SIG MPX","smg",33,850,30,2.3,.035,.0055,.0078,19,{wp:.6,d:"The attackers' only submachine gun. Good on the move."}),
 minnow:W0("MAC-11","smg",24,1200,32,2,.036,.006,.0072,14,{wp:.52,d:"Tiny and very fast. Best inside one room."}),
 plover:W0("MP5","smg",31,800,30,2.3,.034,.0052,.007,19,{wp:.6,d:"Smooth and forgiving."}),
 sable:W0("UMP45","smg",41,600,25,2.5,.034,.005,.0086,18,{wp:.64,d:"Slow and heavy. Every hit counts."}),
 knot:W0("Colt 9mm SMG","smg",33,800,32,2.5,.035,.005,.0078,21,{wp:.62,d:"Straight-line stock, so it stays on target."}),
 tumbler:W0("PPSh-41","smg",27,900,71,3.4,.039,.0062,.0066,16,{wp:.55,d:"Seventy-one rounds in a drum."}),
 wren:W0("MP7","smg",29,950,40,2.8,.035,.0054,.007,18,{wp:.66,d:"Compact, with small fast rounds that go through boards well."}),
 // shotguns
 brazier:W0("Remington 870","shotgun",23,85,7,3.2,.054,.042,.05,10,{pel:8,wp:.45,at:.24,d:"Pump action. Opens a wall a head at a time."}),
 gatepost:W0("Saiga-12","shotgun",14,220,8,2.8,.068,.052,.032,8,{pel:8,wp:.42,at:.24,d:"As fast as you can pull the trigger."}),
 splitter:W0("Coach Gun","shotgun",24,240,2,2.3,.075,.06,.07,8,{pel:10,wp:.5,at:.2,d:"Two barrels, two shots, then you'd better have moved."}),
 maul:W0("Mossberg 500","slug",96,110,6,3,.05,.008,.06,17,{wp:.8,auto:0,at:.27,big:1,d:"Loaded with solid slugs. Punches a fist-sized hole through anything wooden."}),
 // odd ones out
 triplet:W0("M16A4","rifle",44,900,30,2.5,.041,.0038,.0092,30,{wp:.7,auto:0,bst:3,gap:.3,d:"Three rounds for every pull. Very tight, if you let it settle between bursts."}),
 heron:W0("M24","dmr",118,54,5,3.4,.075,.0014,.05,70,{wp:.9,auto:0,mv:.88,at:.38,d:"Bolt action. One hit is enough, and then you wait."}),
 osier:W0("Marlin 1894","dmr",68,150,10,3.1,.044,.0036,.026,32,{wp:.8,auto:0,at:.24,d:"A lever-action carbine. Slow, sure, and good through boards."}),
 bramble:W0("Honey Badger","smg",32,760,20,2.4,.032,.0048,.0092,17,{wp:.66,sil:1,d:"Short and thick, with a silencer that never comes off."}),
 spindle:W0("PP-19 Bizon","smg",29,700,64,3.6,.036,.0058,.0058,17,{wp:.54,d:"Sixty-four rounds in a tube under the barrel."}),
 kiln:W0("AA-12","shotgun",8.5,300,20,3.6,.066,.05,.024,8,{pel:8,wp:.42,at:.27,auto:1,d:"A shotgun on full auto. Loud, wide, and gone in four seconds."}),
 // sidearms
 ferrule:W0("Beretta 93R","pistol",33,1000,20,2,.034,.0062,.0125,15,{wp:.52,auto:0,bst:3,gap:.34,d:"A pistol that fires three at a time."}),
 thimble:W0("Derringer","pistol",104,300,2,1.5,.05,.012,.06,9,{wp:.6,auto:0,d:"Two barrels that fit in a pocket. Get close."}),
 nib:W0("Glock 17","pistol",38,430,17,1.6,.031,.007,.016,15,{wp:.52,d:"Light, with plenty in the magazine."}),
 dowel:W0("USP .45","pistol",49,370,12,1.8,.033,.0068,.02,17,{wp:.58,d:"The solid choice."}),
 spur:W0("Desert Eagle","pistol",64,250,8,2,.037,.007,.031,20,{wp:.66,d:"Kicks like a horse."}),
 cleat:W0("Colt Python","pistol",82,170,6,2.9,.04,.0062,.042,24,{wp:.72,d:"Six-shot .357 revolver. Slow, and frightening."}),
 rasp:W0("Skorpion vz. 61","pistol",28,900,20,2,.042,.0085,.0105,12,{wp:.5,auto:1,d:"A pistol that doesn't stop."})};
// ---------- attachments. Each changes some numbers of the gun
const GATT={
 s:{iron:{n:"Iron sights",d:"Nothing extra. Fastest to aim.",f:w=>{w.at*=.92}},dot:{n:"Red dot",d:"A clear dot in a round window.",z:1.15},reflex:{n:"Reflex",d:"Small open frame, thin edges.",z:1.15},holo:{n:"Holo",d:"Big square window with a ring.",z:1.18},x15:{n:"1.5x",d:"A little closer. Takes a bit longer to aim.",z:1.55,f:w=>{w.at*=1.1}},x25:{n:"2.5x",d:"For long halls and windows.",z:2.4,f:w=>{w.at*=1.24}},x4:{n:"4x scope",d:"For looking across the whole yard.",z:3.7,f:w=>{w.at*=1.4}}},
 b:{none:{n:"Bare barrel",d:"Nothing on the end."},supp:{n:"Silencer",d:"Quiet, no flash, no streaks to follow. A little weaker.",f:w=>{w.sil=1;w.dmg*=.92}},comp:{n:"Compensator",d:"Far less drift to the sides.",f:w=>{w.sw*=.5}},hider:{n:"Flash hider",d:"Hides the flash and climbs less.",f:w=>{w.fh=1;w.rise*=.88}},brake:{n:"Muzzle brake",d:"First shot kicks much less. Best one shot at a time.",f:w=>{w.rise*=w.auto?.93:.7}},ext:{n:"Long barrel",d:"Stays strong at a distance.",f:w=>{w.rng*=1.35;w.dmg*=1.03}}},
 g:{none:{n:"No grip",d:"Nothing underneath."},vert:{n:"Vertical grip",d:"Climbs less.",f:w=>{w.rise*=.8}},angle:{n:"Angled grip",d:"Aim faster.",f:w=>{w.at*=.76}},horiz:{n:"Flat grip",d:"Move faster with the gun up.",f:w=>{w.mv*=1.05}}},
 l:{none:{n:"No laser",d:"Nothing to give you away."},laser:{n:"Laser",d:"Tighter from the hip, but everyone can see the beam.",f:w=>{w.hip*=.62;w.las=1}}}};
const ATN={s:"Sight",b:"Barrel",g:"Grip",l:"Laser"};
function attFor(b){const t=WP[b].t,d=WP[b],D=/minnow|plover|sable|knot|tumbler|wren|dray|lintel|fathom|bramble|spindle/.test(b);return{s:t==="pistol"?["iron","dot"]:t==="dmr"?["iron","dot","holo","x15","x25","x4"]:t==="shotgun"?["iron","dot","reflex","holo"]:D?["iron","dot","reflex","holo","x15"]:["iron","dot","reflex","holo","x15","x25"],b:t==="shotgun"||t==="slug"||/cleat|thimble/.test(b)?["none"]:d.sil&&!d.base?["none"]:["none","supp","comp","hider","brake","ext"],g:t==="pistol"||t==="shotgun"&&b==="splitter"?["none"]:t==="mg"||/minnow|orrin|spindle/.test(b)?["none","vert"]:["none","vert","angle","horiz"],l:b==="splitter"||b==="cleat"||b==="thimble"?["none"]:["none","laser"]}}
// a gun with everything on it has a name of its own: base~sight~barrel~grip~laser
function gunKey(b,a){a=a||{};const o=attFor(b),p=["s","b","g","l"].map(k=>o[k].includes(a[k])?a[k]:o[k][0]),key=[b,...p].join("~");if(!WP[key]){const w=WP[key]=Object.assign({},WP[b],{base:b,att:{s:p[0],b:p[1],g:p[2],l:p[3]}});["s","b","g","l"].forEach((k,i)=>{const q=GATT[k][p[i]];if(q.z)w.z=q.z;if(q.f)q.f(w)});w.dmg=Math.round(w.dmg*10)/10}return key}
const gunBase=k=>k.split("~")[0];
function randAtt(b,R){const o=attFor(b),P=l=>l[R.i(l.length)],long=/dmr/.test(WP[b].t);return{s:long?P(["x15","x25","x25","x4"]):R()<.15?"iron":P(o.s),b:P(o.b),g:P(o.g),l:R()<.12&&o.l[1]?"laser":"none"}}
// ---------- operators. sp: 1 slow to 3 fast. ar: 1 light to 3 heavy
const OPER={
 rivet:{n:"Rivet",s:0,sp:1,ar:3,g:["basalt","mast"],sec:["spur","dowel"],gad:"burn",gn:2,nd:{smoke:2},job:"Hard breacher",gt:"Burner",gd:"Melts a doorway through any wall, even a reinforced one. Takes a few loud seconds.",skin:2},
 tinder:{n:"Tinder",s:0,sp:3,ar:1,g:["lark","brazier"],sec:["nib","rasp"],gad:"charge",gn:4,nd:{he:2},job:"Soft breacher",gt:"Sticky charge",gd:"Stick it to a soft wall, a floor or a hatch, then set it off from anywhere.",skin:4},
 hush:{n:"Hush",s:0,sp:2,ar:2,g:["tern","vesper"],sec:["dowel","nib"],gad:"pulse",gn:3,nd:{smoke:2},job:"Gadget jammer",gt:"Pulse",gd:"Shuts off every defender gadget within seven metres for twelve seconds, walls or no walls.",skin:1},
 magpie:{n:"Magpie",s:0,sp:2,ar:2,g:["orrin","quill"],sec:["dowel","cleat"],gad:"magp",gn:1,nd:{flash:2},dr:3,job:"Drone expert",gt:"Thief drone",gd:"Three drones instead of two. Drive one up to a trap or a camera and take it.",skin:3},
 bulwark:{n:"Bulwark",s:0,sp:1,ar:3,g:["cairn","vesper"],sec:["rasp","spur"],gad:"shield",gn:1,nd:{flash:2},job:"Shield",gt:"Field shield",gd:"Raise it to stop bullets from the front while you use your pistol, or plant it as cover and pick it up again.",skin:5},
 sparrow:{n:"Sparrow",s:0,sp:3,ar:1,g:["lark","harrow"],sec:["rasp","nib"],gad:"hook",gn:4,nd:{flash:2},job:"Flanker",gt:"Grapple",gd:"Fires a hook at the outside wall and pulls you to a window or the roof in a second. Also goes up through open hatches.",skin:0},
 patch:{n:"Patch",s:0,sp:2,ar:2,g:["tern","cairn"],sec:["nib","dowel"],gad:"dart",gn:4,nd:{smoke:2},job:"Medic",gt:"Dart gun",gd:"Heals a teammate from across the room, or gets him back up. Look at the floor to use it on yourself.",skin:4},
 cinder:{n:"Cinder",s:0,sp:1,ar:3,g:["orrin","brazier"],sec:["cleat","spur"],gad:"fire",gn:3,nd:{he:1},job:"Area denial",gt:"Fire line",gd:"Throws a canister that lays down a line of fire for fourteen seconds. Nobody runs through it for free.",skin:2},
 beacon:{n:"Beacon",s:0,sp:2,ar:2,g:["triplet","vesper"],sec:["dowel","ferrule"],gad:"scan",gn:3,nd:{flash:1},job:"Tracker",gt:"Heartbeat scan",gd:"Marks every defender within ten metres for your whole team, right through walls and floors, for four seconds.",skin:1},
 quarry:{n:"Quarry",s:0,sp:2,ar:2,g:["osier","tern"],sec:["thimble","nib"],gad:"shell",gn:2,nd:{smoke:1},job:"Far breacher",gt:"Breaching shell",gd:"Fires a shell that opens a doorway in a soft wall from across the yard. It doesn't open steel.",skin:3},
 vane:{n:"Vane",s:0,sp:3,ar:1,g:["heron","lark"],sec:["rasp","ferrule"],gad:"decoy",gn:3,nd:{flash:1},job:"Trickster",gt:"Decoy",gd:"Sends a moving copy of yourself straight ahead. Whoever shoots it gives his place away.",skin:0},
 mason:{n:"Mason",s:1,sp:1,ar:3,g:["dray","maul"],sec:["spur","dowel"],gad:"slot",gn:2,nd:{impact:2},rf:5,job:"Wall blocker",gt:"Gun slot",gd:"Carries five reinforcements instead of two, and can cut a narrow slot into a wall to shoot through.",skin:3},
 snare:{n:"Snare",s:1,sp:2,ar:2,g:["plover","gatepost"],sec:["dowel","nib"],gad:"trap",gn:3,nd:{impact:1},job:"Trapper",gt:"Tripwire",gd:"A wire across a door or window that goes off when an attacker walks through.",skin:0},
 owl:{n:"Owl",s:1,sp:3,ar:1,g:["minnow","fathom"],sec:["nib","rasp"],gad:"ocam",gn:3,nd:{impact:1},job:"Camera expert",gt:"Hidden camera",gd:"Small armored cameras. They take three bullets or one blast to break.",skin:5},
 static:{n:"Static",s:1,sp:2,ar:2,g:["knot","gatepost"],sec:["rasp","dowel"],gad:"jam",gn:3,nd:{impact:1},job:"Signal jammer",gt:"Jammer",gd:"Drones die near it, and charges and burners won't start within four metres.",skin:1},
 drifter:{n:"Drifter",s:1,sp:3,ar:1,g:["sable","splitter"],sec:["cleat","nib"],gad:"ghost",gn:3,nd:{impact:2},job:"Roamer",gt:"Soft steps",gd:"For twelve seconds nobody hears you move, and drones can't see you.",skin:2},
 tonic:{n:"Tonic",s:1,sp:2,ar:2,g:["tumbler","lintel"],sec:["dowel","spur"],gad:"heal",gn:2,nd:{impact:1},job:"Healer",gt:"Healing station",gd:"Slowly heals every teammate close to it, and stops the bleeding when someone is down.",skin:4},
 mitt:{n:"Mitt",s:1,sp:2,ar:2,g:["wren","maul"],sec:["nib","rasp"],gad:"mitt",gn:3,nd:{impact:1},job:"Grenade catcher",gt:"Catcher",gd:"Knocks grenades and fire canisters out of the air near it. Three catches each.",skin:3},
 anvil:{n:"Anvil",s:1,sp:1,ar:3,g:["lintel","splitter"],sec:["spur","cleat"],gad:"cover",gn:2,nd:{impact:1},job:"Anchor",gt:"Heavy cover",gd:"A thick steel barrier with a slit to shoot through. Bullets don't bother it, blasts do.",skin:5},
 thistle:{n:"Thistle",s:1,sp:1,ar:3,g:["spindle","kiln"],sec:["dowel","ferrule"],gad:"wire",gn:4,nd:{impact:1},job:"Slows them down",gt:"Barbed wire",gd:"A coil on the floor. Attackers crawl through it, and everyone hears them. Only a blast clears it.",skin:4},
 gale:{n:"Gale",s:1,sp:2,ar:2,g:["bramble","dray"],sec:["nib","thimble"],gad:"gas",gn:3,nd:{impact:1},job:"Smoker",gt:"Gas canister",gd:"Throws a canister of thick gas that hurts attackers for nine seconds. Your team wears masks.",skin:1},
 shutter:{n:"Shutter",s:1,sp:1,ar:3,g:["kiln","knot"],sec:["spur","ferrule"],gad:"armor",gn:3,nd:{impact:1},job:"Door blocker",gt:"Armored shutter",gd:"Closes a door or window with steel slats. Bullets bounce off. Opening one by hand is slow and loud, a blast is quicker.",skin:2}};
// a third gun for some who had only two
OPER.hush.g.push("triplet");OPER.sparrow.g.push("osier");OPER.magpie.g.push("heron");OPER.owl.g.push("spindle");OPER.drifter.g.push("bramble");OPER.patch.sec.push("ferrule");OPER.tonic.sec.push("thimble");
const OPK=[Object.keys(OPER).filter(k=>!OPER[k].s),Object.keys(OPER).filter(k=>OPER[k].s)];
const NADE={smoke:"Smoke",he:"Frag",flash:"Flash",impact:"Impact grenade"};
// what the furniture is made of. If it is in here, a bullet gets through
const WOOD=/shelf|crate|counter|table|cabinet|bench|sofa|desk|case|bed|ward|dress|bunk|billiard|trophy|plant|island|boxes|teller|screen|copier|stcam|bleach|console|set|cards|roulette|slots|^bar$|^dj$|cocktail|mannequin|parasol|labbench|planter|bigplant|locker|backdrop|piano|moonprop|dragon|seats|clothes|trunk|glassbox|tent|kiosk/;
// devices: how much they take, how big they are, and how close a blast has to be
const OBH={drone:[1,.17],trap:[1,.17],cam:[1,.15],jam:[1,.17],mitt:[1,.17],heal:[60,.24],charge:[1,.15],burn:[90,.3],decoy:[1,.34],wire:[9999,.01]};
