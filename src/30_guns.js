// ===== Guns and operators =====
const W0=(n,t,dmg,rpm,mag,rel,hip,ads,rise,rng,o)=>Object.assign({n,t,dmg,rpm,mag,rel,hip,ads,rise,rng,pel:1,ap:1,auto:/smg|rifle|mg/.test(t)?1:0,mv:t==="mg"?.86:t==="pistol"?1.04:t==="smg"?1:.95},o);
// hip and ads: how far off a bullet can go. rise: how hard it climbs. rng: metres before it weakens. wp: how much is left after a wall
const WP={
 volk:W0("Volk","rifle",45,640,30,2.5,.042,.0042,.0115,30,{wp:.74,d:"Hits hard and climbs hard. Goes through wood like paper."}),
 anchor:W0("Anchor 249","mg",37,680,100,5.4,.055,.0075,.0085,28,{wp:.76,d:"A hundred rounds. Chew a wall down and see what's behind it."}),
 jackal:W0("Jackal","rifle",37,760,35,2.7,.04,.0045,.0095,27,{wp:.68,d:"Quick and easy to hold on target."}),
 thresher:W0("Thresher","shotgun",13,190,8,2.9,.07,.05,.03,9,{pel:8,wp:.45,d:"Automatic shotgun. Opens walls as fast as doors."}),
 talon:W0("Talon 55","rifle",48,520,30,2.8,.046,.0032,.0115,34,{zoom:1,wp:.76,d:"Scoped and steady for long looks across the yard."}),
 ranger:W0("Ranger","rifle",40,690,30,2.8,.041,.0045,.01,28,{wp:.7,d:"Does everything well."}),
 sentry:W0("Sentry","rifle",41,660,30,2.8,.04,.0042,.0098,28,{wp:.7,d:"A steady rifle for a slow operator."}),
 drover:W0("Drover","shotgun",19,85,7,3.2,.052,.04,.05,10,{pel:8,wp:.45,d:"Pump action. One hit in a doorway is enough."}),
 wasp:W0("Wasp","smg",31,800,30,2.4,.036,.0055,.0072,19,{wp:.6,d:"Balanced and easy to control."}),
 boxer:W0("Boxer","shotgun",18,95,6,2.6,.05,.038,.05,10,{pel:8,wp:.45,d:"Box magazine shotgun. Makes its own windows."}),
 swift:W0("Swift-9","smg",28,900,30,2,.034,.0055,.0066,17,{wp:.58,d:"Fast to fire and fast to reload."}),
 whisper:W0("Whisper","rifle",44,430,20,2.6,.045,.0036,.0125,30,{sil:1,wp:.72,d:"Silenced. They hear nothing but the wall breaking."}),
 anvil:W0("Anvil","pistol",62,240,7,2,.036,.007,.03,20,{wp:.66,d:"The hand cannon."}),
 cub:W0("Cub","pistol",42,420,13,1.7,.032,.007,.018,16,{wp:.55,d:"Light and quick."}),
 sabre:W0("Sabre-5","pistol",46,400,15,1.8,.032,.007,.019,17,{wp:.6,d:"Fifteen rounds and no surprises."}),
 pike:W0("Pike-9","pistol",38,420,15,1.6,.031,.007,.016,15,{sil:1,wp:.52,d:"Quiet sidearm."})};
// sp: 1 slow to 3 fast. ar: 1 light to 3 heavy
const OPER={
 rivet:{n:"Rivet",s:0,sp:1,ar:3,g:["volk","anchor"],sec:"anvil",gad:"burn",gn:2,nd:{smoke:2},job:"Hard breacher",gt:"Burner",gd:"Melts a doorway through any wall, even a reinforced one. Takes a few loud seconds.",skin:2},
 tinder:{n:"Tinder",s:0,sp:3,ar:1,g:["jackal","thresher"],sec:"cub",gad:"charge",gn:4,nd:{he:2},job:"Soft breacher",gt:"Sticky charge",gd:"Stick it to a soft wall, a floor or a hatch, then set it off from anywhere.",skin:4},
 magpie:{n:"Magpie",s:0,sp:2,ar:2,g:["ranger","talon"],sec:"sabre",gad:"magp",gn:1,nd:{flash:2},dr:3,job:"Drone expert",gt:"Thief drone",gd:"Three drones instead of two. Drive one up to a tripwire or a camera and take it.",skin:1},
 mason:{n:"Mason",s:1,sp:1,ar:3,g:["sentry","drover"],sec:"anvil",gad:"slot",gn:2,nd:{impact:2},rf:5,job:"Wall blocker",gt:"Gun slot",gd:"Carries five reinforcements instead of two, and can cut a narrow slot into a wall to shoot through.",skin:3},
 snare:{n:"Snare",s:1,sp:2,ar:2,g:["wasp","boxer"],sec:"sabre",gad:"trap",gn:3,nd:{impact:1},job:"Trapper",gt:"Tripwire",gd:"A wire across a door or window that goes off when an attacker walks through.",skin:0},
 owl:{n:"Owl",s:1,sp:3,ar:1,g:["swift","whisper"],sec:"pike",gad:"ocam",gn:3,nd:{impact:1},job:"Camera expert",gt:"Hidden camera",gd:"Small bulletproof cameras. Attackers have to find them and use a blast.",skin:5}};
const OPK=[["rivet","tinder","magpie"],["mason","snare","owl"]];
const NADE={smoke:"Smoke",he:"Frag",flash:"Flash",impact:"Impact grenade"};
// what the furniture is made of. 1: a bullet gets through
const WOOD=/shelf|crate|counter|table|cabinet|bench|sofa|desk|case|bed|ward|dress|bunk|billiard|trophy|plant|island/;
