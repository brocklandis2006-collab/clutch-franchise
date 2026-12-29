// ===== Art shared with Five-Hole Franchise: icons, pixel logos and headshots (built by extract; edit art_patch in tools) =====
const {ICONS,SHAPES,logoSvg,lum,con}=(()=>{
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const con=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const best=(bg,...c)=>c.reduce((m,x)=>con(bg,x)>con(bg,m)?x:m);
const esc0=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));

// ---------- icon library (100x100 box). f = main color, g = detail color ----------
const st=(cx,cy,r,ri=r*.45,n=5,rot=-90)=>{let p=[];for(let i=0;i<n*2;i++){const R=i%2?ri:r,a=(rot+i*180/n)*Math.PI/180;p.push((cx+R*Math.cos(a)).toFixed(1)+","+(cy+R*Math.sin(a)).toFixed(1))}return`<polygon points="${p.join(" ")}"`};
const L=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const P=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const R=(x,y,w,h,c,rx=0,tr="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"${tr?` transform="${tr}"`:""}/>`;
const flame=(f,g,s=1,dx=0,dy=0)=>`<g transform="translate(${dx} ${dy}) translate(50 50) scale(${s}) translate(-50 -50)">${P("M50 20C59 35 71 42 67 60C65 73 57 79 50 79C39 79 31 70 32 58C33 48 41 44 42 33C46 40 48 44 50 47C53 38 53 30 50 20Z",f)}${P("M50 50C55 58 60 62 58 69C57 74 53 77 50 77C45 77 41 73 42 67C43 62 47 60 48 55C49 58 50 59 50 60Z",g)}</g>`;
const I={
stars:(f,g)=>`${st(66,30,11)} fill="${f}"/>`+[[24,60],[35,55],[46,58],[55,52],[60,64],[73,67],[77,54]].map(([x,y])=>`${st(x,y,5)} fill="${f}"/>`).join(""),
bat:(f,g)=>P("M50 42C47 35 44 35 42 39C36 32 26 31 16 40C23 42 26 47 26 53C32 48 38 50 42 57C44 52 47 51 50 57C53 51 56 52 58 57C62 50 68 48 74 53C74 47 77 42 84 40C74 31 64 32 58 39C56 35 53 35 50 42Z",f)+P("M45 40L47 32L50 39L53 32L55 40Z",f),
armadillo:(f,g)=>P("M20 68C20 46 34 34 52 34C68 34 78 46 78 62L78 68Z",f)+[34,44,54,64].map(x=>L(`M${x} 37V68`,g,3)).join("")+C(82,63,6,f)+L("M20 66L12 72",f,4),
feather:(f,g)=>P("M72 20C48 26 30 48 28 78C42 62 54 48 72 20Z",f)+L("M30 80L66 28",g,2.5)+L("M44 52L36 50M52 42L44 39M58 34L52 30",g,2),
crab:(f,g)=>`<ellipse cx="50" cy="58" rx="19" ry="12" fill="${f}"/>`+C(26,36,8,f)+C(74,36,8,f)+P("M26 30L22 36L30 36Z",g)+P("M74 30L70 36L78 36Z",g)+L("M32 52L28 42M68 52L72 42",f,4)+L("M32 64L20 70M33 68L24 76M68 64L80 70M67 68L76 76",f,3)+C(44,50,2.5,g)+C(56,50,2.5,g),
horseshoe:(f,g)=>L("M31 26V50A19 19 0 0 0 69 50V26",f,12)+[[31,32],[31,44],[69,32],[69,44],[38,64],[62,64]].map(([x,y])=>C(x,y,2,g)).join(""),
flame:(f,g)=>flame(f,g),
wind:(f,g)=>L("M20 40H58A8 8 0 1 0 50 32",f,5)+L("M20 52H70A8 8 0 1 1 62 60",f,5)+L("M20 64H48A6 6 0 1 1 42 70",f,5),
bee:(f,g)=>`<ellipse cx="38" cy="40" rx="11" ry="7" fill="${g}" opacity=".7" transform="rotate(-25 38 40)"/><ellipse cx="62" cy="40" rx="11" ry="7" fill="${g}" opacity=".7" transform="rotate(25 62 40)"/><ellipse cx="50" cy="56" rx="14" ry="19" fill="${f}"/>`+R(36,50,28,4,g)+R(36,59,28,4,g)+P("M46 74L50 84L54 74Z",f)+C(50,36,6,f),
checkers:(f,g)=>{let o=`<rect x="28" y="28" width="44" height="44" rx="4" fill="${g}"/>`;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2===0)o+=R(28+i*11,28+j*11,11,11,f);return o},
riverfire:(f,g)=>flame(f,g,.72,0,-10)+P("M16 68C26 58 38 58 46 66C54 74 66 74 84 64L84 76L16 76Z",f),
bone:(f,g)=>`<g transform="rotate(-30 50 50)">${R(30,45,40,10,f,3)}${C(29,44,7,f)}${C(29,56,7,f)}${C(71,44,7,f)}${C(71,56,7,f)}</g>`,
mountain:(f,g)=>P("M16 72L40 36L50 50L62 26L84 72Z",f)+P("M40 36L34 45L40 43L45 46Z",g)+P("M62 26L55 38L62 35L68 40Z",g),
tornado:(f,g)=>[[50,28,27,5],[50,38,22,4.5],[51,48,17,4],[52,57,12,3.5],[53,66,8,3],[54,74,4,2]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="none" stroke="${f}" stroke-width="4"/>`).join(""),
freighter:(f,g)=>P("M14 58H86L78 72H22Z",f)+R(64,40,14,18,f)+R(68,32,5,8,f)+R(24,50,10,8,f)+R(37,50,10,8,f)+R(50,50,10,8,f)+L("M66 46H76",g,2),
lighthouse:(f,g)=>P("M42 30H58L64 76H36Z",f)+P("M41 42H59L60 50H40Z",g)+P("M39 58H61L62 66H38Z",g)+R(43,20,14,9,g)+P("M42 20L50 13L58 20Z",f)+P("M57 22L80 16L80 30Z",g)+P("M43 22L20 16L20 30Z",g),
drop:(f,g)=>P("M50 18C62 38 72 52 72 62C72 75 62 84 50 84C38 84 28 75 28 62C28 52 38 38 50 18Z",f)+P("M40 62C40 70 44 74 50 76",g)+L("M40 62C40 70 44 74 50 76",g,3),
oilgear:(f,g)=>{let o="";for(let i=0;i<10;i++)o+=R(46,16,8,12,f,1,`rotate(${i*36} 50 50)`);return o+C(50,50,25,f)+C(50,50,17,g)+P("M50 34C55 42 60 48 60 53C60 59 55 63 50 63C45 63 40 59 40 53C40 48 45 42 50 34Z",f)},
derrick:(f,g)=>L("M50 18L34 76M50 18L66 76M38 60H62M41 46H59M44 34H56M38 60L59 46M41 46L56 34",f,3.5)+R(28,74,44,6,f),
saw:(f,g)=>`${st(50,50,28,21,16)} fill="${f}"/>`+C(50,50,8,g),
snowflake:(f,g)=>[0,60,120].map(a=>`<g transform="rotate(${a} 50 50)">${L("M50 22V78M50 30L43 24M50 30L57 24M50 70L43 76M50 70L57 76",f,4)}</g>`).join(""),
sail:(f,g)=>L("M50 18V66",f,3)+P("M48 20L48 62L22 62Z",f)+P("M53 26L53 62L76 62Z",f)+P("M20 66H80L72 78H28Z",f)+L("M24 70H76",g,2),
fish:(f,g)=>`<ellipse cx="44" cy="50" rx="24" ry="13" fill="${f}"/>`+P("M64 50L82 36V64Z",f)+C(32,47,3,g)+L("M40 40C44 46 44 54 40 60",g,2),
anvil:(f,g)=>P("M16 36H70L84 42L70 47H60L58 58L70 64V70H30V64L42 58L40 47H28L16 42Z",f),
hammer:(f,g)=>`<g transform="rotate(-35 50 50)">${R(46,34,8,46,f,3)}${R(28,22,44,16,f,3)}${R(30,25,6,10,g)}</g>`,
whaletail:(f,g)=>P("M50 80C48 64 46 55 40 49C32 45 21 46 16 36C30 33 42 38 50 47C58 38 70 33 84 36C79 46 68 45 60 49C54 55 52 64 50 80Z",f),
rocket:(f,g)=>P("M50 14C62 26 64 44 61 62H39C36 44 38 26 50 14Z",f)+C(50,38,6,g)+P("M39 52L28 66L39 64Z",f)+P("M61 52L72 66L61 64Z",f)+P("M44 64L50 82L56 64Z",g),
star:(f,g)=>`${st(50,52,30,12)} fill="${f}"/>`,
compass:(f,g)=>`<circle cx="50" cy="50" r="27" fill="none" stroke="${f}" stroke-width="4"/>`+`${st(50,50,25,6,4)} fill="${f}"/>`+`${st(50,50,14,4,4,-45)} fill="${f}" opacity=".6"/>`+C(50,50,4,g),
lances:(f,g)=>L("M22 78L78 22M78 78L22 22",f,5)+P("M78 22L68 24L76 32Z",f)+P("M22 22L32 24L24 32Z",f)+P("M66 30L58 26L62 34Z",g)+P("M34 30L42 26L38 34Z",g),
shieldcross:(f,g)=>P("M50 18L76 28V48C76 64 64 76 50 82C36 76 24 64 24 48V28Z",f)+R(46,24,8,54,g)+R(28,42,44,8,g),
note:(f,g)=>`<ellipse cx="34" cy="68" rx="9" ry="7" fill="${f}" transform="rotate(-20 34 68)"/><ellipse cx="66" cy="62" rx="9" ry="7" fill="${f}" transform="rotate(-20 66 62)"/>`+L("M42 66V26L74 20V60",f,5),
pyramid:(f,g)=>P("M50 20L84 76H16Z",f)+P("M50 20L84 76H58Z",g)+L("M33 48H67M25 62H75",g,2),
barrel:(f,g)=>`<rect x="30" y="22" width="40" height="56" rx="12" fill="${f}"/>`+L("M31 34H69M29 50H71M31 66H69",g,3)+L("M42 22V78M58 22V78",g,1.5),
hop:(f,g)=>L("M50 18V26",f,3)+[[50,30,8],[42,42,9],[58,42,9],[50,52,10],[40,60,8],[60,60,8],[50,70,8]].map(([x,y,r])=>`<path d="M${x-r} ${y}A${r} ${r} 0 0 0 ${x+r} ${y}Z" fill="${f}" stroke="${g}" stroke-width="2"/>`).join(""),
wave:(f,g)=>P("M14 64C22 40 46 34 58 48C64 56 58 64 50 60C46 58 48 52 52 52C46 46 32 50 30 64C42 66 60 62 86 50V78H14Z",f),
magnet:(f,g)=>L("M33 22V50A17 17 0 0 0 67 50V22",f,13)+R(26,18,14,10,g)+R(60,18,14,10,g),
canoe:(f,g)=>P("M12 54C28 72 72 72 88 54C70 60 30 60 12 54Z",f)+L("M66 20L46 64",f,3.5)+`<ellipse cx="44" cy="68" rx="4" ry="9" fill="${f}" transform="rotate(25 44 68)"/>`,
wheel:(f,g)=>`<circle cx="50" cy="50" r="26" fill="none" stroke="${f}" stroke-width="6"/>`+[0,30,60,90,120,150].map(a=>`<g transform="rotate(${a} 50 50)">${L("M50 26V74",f,3)}</g>`).join("")+C(50,50,7,f),
lantern:(f,g)=>L("M42 22A8 8 0 0 1 58 22",f,3)+R(38,26,24,6,f,2)+R(40,32,20,30,g,3)+L("M40 32V62M60 32V62M50 32V62",f,3)+R(36,62,28,8,f,2)+P("M50 38C54 44 56 48 54 52C53 55 47 55 46 52C44 48 46 44 50 38Z",f),
tower:(f,g)=>R(40,32,20,46,f)+P("M40 32L50 12L60 32Z",f)+C(50,42,5,g)+L("M46 54V74M54 54V74",g,2)+R(32,74,36,6,f),
gavel:(f,g)=>`<g transform="rotate(-40 46 46)">${R(28,30,36,16,f,3)}${R(43,44,6,36,f,2)}</g>`+R(56,70,26,8,f,2),
bird:(f,g)=>P("M50 72C44 62 30 58 18 40C30 44 40 44 46 50C44 40 46 30 50 20C54 30 56 40 54 50C60 44 70 44 82 40C70 58 56 62 50 72Z",f)+flame(g,f,.35,0,30),
lizard:(f,g)=>L("M24 74C38 70 34 54 50 50C66 46 60 30 74 26",f,9)+C(76,24,6,f)+L("M38 66L30 60M40 62L46 70M56 48L52 40M60 46L66 54",f,4)+C(78,22,1.6,g),
rose:(f,g)=>L("M50 56V82",g,3)+`<ellipse cx="60" cy="70" rx="7" ry="4" fill="${g}" transform="rotate(-30 60 70)"/>`+C(50,40,18,f)+L("M50 40m-8 0a8 8 0 1 1 8 8a4 4 0 1 1-4-4",g,2.5)+L("M36 34C40 26 48 24 54 26",g,2),
anchor:(f,g)=>`<circle cx="50" cy="24" r="6" fill="none" stroke="${f}" stroke-width="4"/>`+L("M50 30V78M38 40H62",f,5)+L("M24 58C26 72 38 78 50 78C62 78 74 72 76 58",f,5)+P("M18 60L30 56L26 66Z",f)+P("M82 60L70 56L74 66Z",f),
shell:(f,g)=>P("M50 76L22 48A30 30 0 0 1 78 48Z",f)+[[30,40],[40,32],[50,28],[60,32],[70,40]].map(([x,y])=>L(`M50 74L${x} ${y}`,g,2)).join("")+R(44,72,12,6,f,2),
fleur:(f,g)=>P("M50 18C42 30 42 44 50 58C58 44 58 30 50 18Z",f)+P("M47 58C38 54 26 48 24 36C24 30 30 28 34 32C30 34 30 38 34 42C38 46 44 48 47 50Z",f)+P("M53 58C62 54 74 48 76 36C76 30 70 28 66 32C70 34 70 38 66 42C62 46 56 48 53 50Z",f)+R(34,56,32,6,f,2)+P("M46 62L50 80L54 62Z",f),
spiral:(f,g)=>[0,180].map(a=>`<g transform="rotate(${a} 50 50)">${L("M50 50C50 40 62 36 68 44C74 52 66 66 52 66C36 66 28 52 30 40",f,6)}</g>`).join("")+C(50,50,5,f),
acorn:(f,g)=>`<ellipse cx="50" cy="58" rx="15" ry="19" fill="${f}"/>`+P("M32 44C32 32 68 32 68 44C62 46 38 46 32 44Z",g)+L("M50 34V24",g,4),
wheat:(f,g)=>L("M50 82V22",f,3)+[0,1,2,3,4].map(i=>`<ellipse cx="44" cy="${32+i*9}" rx="4.5" ry="8" fill="${f}" transform="rotate(-35 44 ${32+i*9})"/><ellipse cx="56" cy="${32+i*9}" rx="4.5" ry="8" fill="${f}" transform="rotate(35 56 ${32+i*9})"/>`).join("")+`<ellipse cx="50" cy="20" rx="4" ry="7" fill="${f}"/>`,
dice:(f,g)=>`<g transform="rotate(-12 38 56)">${R(20,38,34,34,f,6)}${C(29,47,3.2,g)}${C(45,63,3.2,g)}${C(37,55,3.2,g)}</g><g transform="rotate(14 64 42)">${R(48,26,32,32,f,6)}${C(56,34,3,g)}${C(72,34,3,g)}${C(56,50,3,g)}${C(72,50,3,g)}</g>`,
coin:(f,g)=>C(50,50,27,f)+`<circle cx="50" cy="50" r="20" fill="none" stroke="${g}" stroke-width="2.5"/>`+`${st(50,51,13,5.5)} fill="${g}"/>`,
lens:(f,g)=>R(18,34,64,40,f,8)+R(26,28,16,8,f,2)+C(52,54,16,g)+C(52,54,10,f)+C(48,50,3,g),
crown:(f,g)=>P("M22 70V34L36 50L50 28L64 50L78 34V70Z",f)+R(22,64,56,8,g,2)+C(50,58,3.5,g)+C(36,58,3,g)+C(64,58,3,g),
bridge:(f,g)=>L("M14 66Q50 14 86 66",f,5)+L("M10 66H90",f,5)+[26,38,50,62,74].map(x=>L(`M${x} ${x===50?40:x===38||x===62?46:58}V66`,f,2.5)).join("")+P("M10 70H90V74H10Z",g),
falls:(f,g)=>R(14,22,22,40,f,3)+R(64,22,22,40,f,3)+R(36,22,28,46,g)+L("M42 26V64M50 24V66M58 26V64",f,2)+P("M14 66C26 60 74 60 86 66V78H14Z",f),
lilac:(f,g)=>[[50,26,6],[44,34,6],[56,34,6],[40,43,6.5],[50,42,6.5],[60,43,6.5],[44,52,6],[56,52,6],[50,60,6],[50,68,5]].map(([x,y,r])=>C(x,y,r,f)).join("")+`<ellipse cx="34" cy="68" rx="10" ry="5" fill="${g}" transform="rotate(30 34 68)"/><ellipse cx="66" cy="68" rx="10" ry="5" fill="${g}" transform="rotate(-30 66 68)"/>`,
crystal:(f,g)=>P("M50 16L72 34L66 74H34L28 34Z",f)+L("M50 16L42 34L50 74L58 34L50 16M28 34H72",g,2),
giant:(f,g)=>P("M12 66L24 58L32 60L40 48L52 44L60 50L70 48L76 56L88 66Z",f)+L("M12 72C24 68 36 74 50 70C64 66 76 72 88 70",g,3),
vase:(f,g)=>P("M40 18H60V26C60 34 74 40 74 56C74 70 64 80 50 80C36 80 26 70 26 56C26 40 40 34 40 26Z",f)+L("M36 50C36 60 40 66 44 70",g,3),
owl:(f,g)=>`<ellipse cx="50" cy="56" rx="22" ry="25" fill="${f}"/>`+P("M30 36L34 22L42 34Z",f)+P("M70 36L66 22L58 34Z",f)+C(41,46,8,g)+C(59,46,8,g)+C(41,46,3.5,f)+C(59,46,3.5,f)+P("M47 54L53 54L50 60Z",g),
leaf:(f,g)=>`<polygon points="50,16 55,30 64,25 61,42 75,38 71,48 80,52 63,61 65,70 52,66 52,84 48,84 48,66 35,70 37,61 20,52 29,48 25,38 39,42 36,25 45,30" fill="${f}"/>`,
sapling:(f,g)=>L("M50 80V40",f,4)+`<ellipse cx="38" cy="38" rx="14" ry="7" fill="${f}" transform="rotate(-30 38 38)"/><ellipse cx="62" cy="30" rx="14" ry="7" fill="${f}" transform="rotate(30 62 30)"/>`+L("M38 80H62",f,4),
cactus:(f,g)=>R(43,18,14,62,f,7)+R(26,34,10,26,f,5)+R(26,52,22,8,f,4)+R(64,28,10,24,f,5)+R(52,44,22,8,f,4)+L("M50 26V72",g,1.5),
bolt:(f,g)=>`<polygon points="58,14 28,54 48,54 40,86 74,42 54,42 64,14" fill="${f}"/>`,
gusher:(f,g)=>P("M50 30C58 42 64 50 64 56C64 64 58 69 50 69C42 69 36 64 36 56C36 50 42 42 50 30Z",f)+L("M50 26C44 18 34 16 28 20M50 26C56 18 66 16 72 20",f,4)+C(26,30,3,f)+C(74,30,3,f)+C(36,22,2.5,f)+C(64,22,2.5,f)+R(30,74,40,6,f,2),
paw:(f,g)=>`<ellipse cx="50" cy="62" rx="15" ry="13" fill="${f}"/>`+[[32,44,6],[43,34,6.5],[57,34,6.5],[68,44,6]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r+2}" fill="${f}"/>`).join(""),
fin:(f,g)=>P("M24 76C38 62 44 40 52 16C58 40 66 60 80 76Z",f)+P("M42 70C50 62 60 62 66 70Z",g),
otter:(f,g)=>C(50,52,24,f)+C(32,32,6,f)+C(68,32,6,f)+`<ellipse cx="50" cy="60" rx="13" ry="10" fill="${g}"/>`+C(41,46,3,g)+C(59,46,3,g)+`<ellipse cx="50" cy="56" rx="4" ry="3" fill="${f}"/>`+L("M38 62L24 60M38 65L25 67M62 62L76 60M62 65L75 67",f,1.5),
ferry:(f,g)=>P("M14 58H86L80 72H20Z",f)+R(28,44,46,14,f,2)+R(36,34,30,10,f,2)+[32,40,48,56,64].map(x=>R(x,48,5,5,g)).join("")+R(54,26,6,8,f),
propeller:(f,g)=>[0,120,240].map(a=>`<ellipse cx="50" cy="31" rx="7" ry="19" fill="${f}" transform="rotate(${a} 50 50)"/>`).join("")+C(50,50,9,f)+C(50,50,4,g),
nut:(f,g)=>`<polygon points="50,20 76,35 76,65 50,80 24,65 24,35" fill="${f}"/>`+C(50,50,12,g),
plane:(f,g)=>R(46,16,8,64,f,4)+P("M50 38L84 50V56L50 52L16 56V50Z",f)+P("M50 70L66 76V80L50 78L34 80V76Z",f)+R(24,48,6,4,g),
jet:(f,g)=>P("M50 14L56 40L84 62V68L56 60L54 74L62 80V84L50 81L38 84V80L46 74L44 60L16 68V62L44 40Z",f)+L("M20 84L36 72M80 84L64 72",g,2),
mosquito:(f,g)=>`<ellipse cx="38" cy="38" rx="14" ry="6" fill="${g}" opacity=".7" transform="rotate(-30 38 38)"/><ellipse cx="62" cy="38" rx="14" ry="6" fill="${g}" opacity=".7" transform="rotate(30 62 38)"/>`+`<ellipse cx="50" cy="56" rx="5" ry="18" fill="${f}"/>`+C(50,34,6,f)+L("M50 28L50 12",f,2)+L("M46 50L30 62L24 78M54 50L70 62L76 78M46 56L36 74M54 56L64 74",f,2),
pickaxe:(f,g)=>L("M26 80L66 36",f,6)+P("M30 30C46 22 64 22 80 34C70 30 60 30 52 32L70 48L64 54Z",f),
};

// ---------- badges ----------
const SH={circle:'<circle cx="50" cy="50" r="46"/>',roundel:'<circle cx="50" cy="50" r="46"/>',hex:'<polygon points="50,4 90,27 90,73 50,96 10,73 10,27"/>',shield:'<path d="M50 4L90 16V48C90 72 72 88 50 96C28 88 10 72 10 48V16Z"/>',crest:'<rect x="6" y="6" width="88" height="88" rx="20"/>'};
const withFill=(s,fill,stroke,w)=>s.replace(/\/>$/,` fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`);
Object.assign(I,{
 skull:(f,g)=>P("M50 18C68 18 80 30 80 48C80 58 75 64 68 67V80H32V67C25 64 20 58 20 48C20 30 32 18 50 18Z",f)+C(38,48,8,g)+C(62,48,8,g)+P("M50 56L55 66H45Z",g)+L("M42 72V80M50 72V80M58 72V80",g,3),
 wolf:(f,g)=>P("M22 20L38 32L50 28L62 32L78 20L76 48L66 64L50 82L34 64L24 48Z",f)+P("M32 46L44 50L38 55Z",g)+P("M68 46L56 50L62 55Z",g)+P("M44 70H56L50 78Z",g),
 cross:(f,g)=>`<circle cx="50" cy="50" r="24" fill="none" stroke="${f}" stroke-width="7"/>`+L("M50 14V38M50 62V86M14 50H38M62 50H86",f,7)+C(50,50,5,g),
 eye:(f,g)=>P("M12 50C30 26 70 26 88 50C70 74 30 74 12 50Z",f)+C(50,50,14,g)+C(50,50,7,f),
 dagger:(f,g)=>P("M50 12L60 28V56H40V28Z",f)+R(28,56,44,8,g,2)+R(45,64,10,20,f,2),
 moon:(f,g)=>P("M60 18A34 34 0 1 0 82 66A28 28 0 0 1 60 18Z",f),
 ghost:(f,g)=>P("M26 82V46A24 26 0 0 1 74 46V82L66 74L58 82L50 74L42 82L34 74Z",f)+C(41,46,6,g)+C(59,46,6,g),
 raven:(f,g)=>P("M16 40L34 32C44 20 62 24 64 40C78 50 84 66 86 82C70 78 50 78 40 64C34 56 34 48 34 44Z",f)+C(46,36,3.5,g),
 snake:(f,g)=>L("M30 78H62C78 78 78 58 62 58H42C26 58 26 38 42 38H60",f,11)+C(66,34,10,f)+C(69,31,2.5,g),
 chip:(f,g)=>R(28,28,44,44,f,4)+R(38,38,24,24,g,2)+L("M36 18V28M50 18V28M64 18V28M36 72V82M50 72V82M64 72V82M18 36H28M18 50H28M18 64H28M72 36H82M72 50H82M72 64H82",f,5)});

 const wf=(s,fill,stroke,w)=>s.replace(/\/>$/,` fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`);
 const logoSvg=t=>{const icMain=best(t.p,t.s,t.a||"#ffffff","#ffffff"),icDet=con(icMain,t.p)>1.8?t.p:"#101828",s=t.sh==="roundel"?.7:.82,inner=t.sh==="roundel"?`<circle cx="50" cy="50" r="37" fill="none" stroke="${t.s}" stroke-width="2.5"/>`:"";
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${wf(SH[t.sh]||SH.shield,t.p,t.s===t.p?"#ffffff":t.s,5)}${inner}<g transform="translate(50 50) scale(${s}) translate(-50 -50)">${(I[t.ic]||I.star)(icMain,icDet)}</g></svg>`};
 return{ICONS:I,SHAPES:SH,logoSvg,lum,con}})();
const PXL=(()=>{const memo=new Map(),DP=new DOMParser(),S=6;
 const hex=c=>{const m=/^#([0-9a-f]{3,8})$/i.exec(c);if(m){let h=m[1];if(h.length<6)h=[...h].map(x=>x+x).join("");return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))}const q=/rgba?\(([^)]+)\)/.exec(c);return q?q[1].split(",").slice(0,3).map(Number):[0,0,0]};
 const mix=(a,b,t)=>[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*t)),L3=c=>.3*c[0]+.59*c[1]+.11*c[2];
 const INK=[11,16,32],WH=[255,255,255],NV=[24,34,72];
 const lite=(c,t)=>mix(c,L3(c)>215?WH:[255,250,232],t),dark=(c,t)=>mix(c,L3(c)>150?[58,72,122]:INK,t);
 const tf=(g,s)=>{for(const m of String(s||"").matchAll(/(\w+)\(([^)]*)\)/g)){const v=m[2].trim().split(/[\s,]+/).map(Number);if(m[1]==="translate")g.translate(v[0],v[1]||0);else if(m[1]==="scale")g.scale(v[0],v[1]??v[0]);else if(m[1]==="rotate"){const a=v[0]*Math.PI/180;if(v.length>2){g.translate(v[1],v[2]);g.rotate(a);g.translate(-v[1],-v[2])}else g.rotate(a)}}};
 const N0=(e,k,d=0)=>{const v=e.getAttribute(k);return v==null?d:+v};
 const pathOf=e=>{const p=new Path2D(),t=e.tagName;if(t==="path")return new Path2D(e.getAttribute("d"));
  if(t==="circle")p.arc(N0(e,"cx"),N0(e,"cy"),N0(e,"r"),0,7);else if(t==="ellipse")p.ellipse(N0(e,"cx"),N0(e,"cy"),N0(e,"rx"),N0(e,"ry"),0,0,7);
  else if(t==="rect"){const x=N0(e,"x"),y=N0(e,"y"),w=N0(e,"width"),h=N0(e,"height"),r=Math.min(N0(e,"rx"),w/2,h/2);if(r){p.moveTo(x+r,y);p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r);p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath()}else p.rect(x,y,w,h)}
  else if(t==="polygon"){const v=e.getAttribute("points").trim().split(/[\s,]+/).map(Number);for(let i=0;i<v.length;i+=2)i?p.lineTo(v[i],v[i+1]):p.moveTo(v[i],v[i+1]);p.closePath()}
  else if(t==="line"){p.moveTo(N0(e,"x1"),N0(e,"y1"));p.lineTo(N0(e,"x2"),N0(e,"y2"))}else return null;return p};
 function walk(g,e,inh,doc){const t=e.tagName;if(t==="defs"||t==="clipPath"||t==="title")return;g.save();tf(g,e.getAttribute("transform"));
  const a={};for(const k of["fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-dasharray"]){const v=e.getAttribute(k);a[k]=v==null?inh[k]:v}
  const op=e.getAttribute("opacity");if(op!=null)g.globalAlpha*=+op;const cp=/url\(#([^)]+)\)/.exec(e.getAttribute("clip-path")||"");
  if(cp){const c=doc.getElementById(cp[1]),k=c&&c.firstElementChild,p=k&&pathOf(k);if(p)g.clip(p)}
  if(t==="g"||t==="svg")for(const c of e.children)walk(g,c,a,doc);
  else if(t!=="text"){const p=pathOf(e);if(p){if(a.fill!=="none"){g.fillStyle=a.fill||"#000";g.fill(p)}
    if(a.stroke&&a.stroke!=="none"&&+(a["stroke-width"]??1)>0){g.strokeStyle=a.stroke;g.lineWidth=+(a["stroke-width"]??1);g.lineCap=a["stroke-linecap"]||"butt";g.lineJoin=a["stroke-linejoin"]||"miter";g.setLineDash(a["stroke-dasharray"]?a["stroke-dasharray"].split(/[\s,]+/).map(Number):[]);g.stroke(p)}}}
  g.restore()}
 const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
 // One layer -> a grid of its own flat colors (null = empty). boost: how much thin details win over the color around them.
 function layer(W,H,vb,m,els,doc,thr,boost,zoom=1){const c=cv(W*S,H*S),g=c.getContext("2d",{willReadFrequently:true}),k=Math.min((W-2*m)*S/vb[2],(H-2*m)*S/vb[3]);
  g.translate((W*S-vb[2]*k)/2-vb[0]*k,(H*S-vb[3]*k)/2-vb[1]*k);g.scale(k,k);if(zoom!==1){g.translate(50,50);g.scale(zoom,zoom);g.translate(-50,-50)}els.forEach(e=>walk(g,e,{},doc));
  const d=g.getImageData(0,0,W*S,H*S).data,cnt=new Map();let tot=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>250){const q=d[i]<<16|d[i+1]<<8|d[i+2];cnt.set(q,(cnt.get(q)||0)+1);tot++}
  const pal=[...cnt].filter(x=>x[1]>=Math.max(6,tot*.004)).sort((a,b)=>b[1]-a[1]).slice(0,9).map(x=>[x[0]>>16,x[0]>>8&255,x[0]&255]);if(!pal.length)return Array(W*H).fill(null);
  const near=new Map(),nr=q=>{let r=near.get(q);if(r===undefined){let bd=1e9;pal.forEach((p,i)=>{const e=(p[0]-(q>>16))**2+(p[1]-(q>>8&255))**2+(p[2]-(q&255))**2;if(e<bd){bd=e;r=i}});near.set(q,r)}return r};
  const out=Array(W*H),n=new Float32Array(9);for(let y=0;y<H;y++)for(let x=0;x<W;x++){n.fill(0);let s=0;for(let j=0;j<S;j++)for(let i=0;i<S;i++){const o=((y*S+j)*W*S+x*S+i)*4;if(d[o+3]>110){s++;n[nr(d[o]<<16|d[o+1]<<8|d[o+2])]++}}
   if(s<thr*S*S){out[y*W+x]=null;continue}let b=0,bv=-1;pal.forEach((p,i)=>{const v=n[i]*(i?boost:1);if(v>bv){bv=v;b=i}});out[y*W+x]=pal[b]}
  return out}
 const isIcon=e=>e.tagName==="text"||e.tagName==="g"&&/^translate\(50 50\)/.test(e.getAttribute("transform")||"");
 // Monograms are set in the game's pixel font, one art pixel to one font pixel.
 function mono(W,H,m,t){const s=t.textContent,G=Array(W*H).fill(null),f=hex(t.getAttribute("fill")||"#fff"),z=9.333*Math.max(1,Math.floor((W-2*m)*(s.length>2?.36:s.length>1?.5:.72)/9.333+.35)),c=cv(W*2,H),g=c.getContext("2d",{willReadFrequently:true});g.font=`${z}px "Jersey 10"`;g.fillStyle="#000";g.textBaseline="alphabetic";g.fillText(s,4,H-4);
  const d=g.getImageData(0,0,W*2,H).data;let x0=1e9,x1=-1,y0=1e9,y1=-1;for(let y=0;y<H;y++)for(let x=0;x<W*2;x++)if(d[(y*W*2+x)*4+3]>128){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  if(x1<0)return G;const ox=Math.round((W-(x1-x0+1))/2)-x0,oy=Math.round((H-(y1-y0+1))/2)-y0;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(d[(y*W*2+x)*4+3]>128){const X=x+ox,Y=y+oy;if(X>=0&&X<W&&Y>=0&&Y<H)G[Y*W+X]=f}
  return G}
 const DI=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
 function art(svg,W,H,kind){const doc=DP.parseFromString(/xmlns=/.test(svg.slice(0,300))?svg:svg.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'),"image/svg+xml"),root=doc.documentElement,vb=(root.getAttribute("viewBox")||"0 0 100 100").split(/\s+/).map(Number),at=(a,x,y)=>x<0||y<0||x>=W||y>=H?null:a[y*W+x];
  const kids=[...root.children],m=kind==="flag"?0:1,A=kind==="logo"?kids.filter(e=>!isIcon(e)):kids,B=kind==="logo"?kids.filter(isIcon):[],o=layer(W,H,vb,m,A,doc,.5,1.15),out=o.map(c=>c&&c.slice());
  if(kind==="logo"){const rimC=(()=>{for(let y=0;y<H;y++){const c=at(o,W>>1,y);if(c)return c}return null})(),same=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2];
   // rim = the outermost ring of the stroke color; everything inside is the field
   const rim=new Uint8Array(W*H);for(let k=0;k<Math.max(2,Math.round(W/14));k++){const add=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!o[i]||rim[i]||!same(o[i],rimC))continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=x+a,Y=y+b;return !at(o,X,Y)||rim[Y*W+X]===1}))add.push(i)}add.forEach(i=>rim[i]=1)}
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,c=o[i];if(!c)continue;const th=DI[(y&3)*4+(x&3)];
    if(rim[i]){const u=(x+y*1.4)/(W+H*1.4);out[i]=u<.36+th*.08?lite(c,.34):u>.62+th*.08?dark(c,.3):c}
    else{const v=y/H;out[i]=v<.26+(th-.5)*.16?lite(c,.13):v>.7+(th-.5)*.2?dark(c,.24):c;if([[0,-1],[-1,0]].some(([a,b])=>at(o,x+a,y+b)&&rim[(y+b)*W+x+a]))out[i]=dark(c,.34)}}
   if(B.length){const T=B.find(e=>e.tagName==="text"),I=T?mono(W,H,m,T):layer(W,H,vb,m,B,doc,.4,1.3,1.14),busy=new Set(o.filter((c,i)=>c&&!rim[i]).map(c=>c.join())).size>1||T&&+T.getAttribute("stroke-width")>0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(I[i]||!o[i])continue;if(at(I,x,y-1)||at(I,x-1,y-1))out[i]=dark(o[i],busy?.8:.52);else if(busy&&(at(I,x+1,y)||at(I,x-1,y)||at(I,x,y+1)))out[i]=dark(o[i],.8)}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,c=I[i];if(!c)continue;const up=at(I,x,y-1),dn=at(I,x,y+1),l2=at(I,x,y+2);out[i]=!dn?dark(c,.3):!up?lite(c,.4):!l2&&DI[(y&3)*4+(x&3)]>.5?dark(c,.16):c}}
  }else if(kind==="jersey"){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,c=o[i];if(!c)continue;const r=at(o,x+1,y)&&at(o,x+2,y),l=at(o,x-1,y)&&at(o,x-2,y),th=DI[(y&3)*4+(x&3)];out[i]=!r||y>H*.93?dark(c,.24):!l?lite(c,.16):x/W>.68+th*.1&&x/W<.76?dark(c,.12):c}}
  else if(kind==="flag"){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,c=o[i];if(!c)continue;const w=(x/W*2+.15)%1;out[i]=y===0||x===0?lite(c,.22):y===H-1||x===W-1?dark(c,.3):w>.42&&w<.6&&DI[(y&3)*4+(x&3)]>.45?dark(c,.13):c}}
  if(kind!=="flag")for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!o[i]&&(at(o,x-1,y)||at(o,x+1,y)||at(o,x,y-1)||at(o,x,y+1)))out[i]=INK}
  return out}
 function canvas(svg,W,H=W,kind="logo"){const key=W+"x"+H+kind+svg.replace(/ib\d+|"j\d+|#j\d+/g,"").replace(/aria-label="[^"]*"/,"");let c=memo.get(key);if(c)return c;
  const a=art(svg,W,H,kind);c=cv(W,H);const g=c.getContext("2d"),im=g.createImageData(W,H);a.forEach((q,i)=>{if(q){im.data[i*4]=q[0];im.data[i*4+1]=q[1];im.data[i*4+2]=q[2];im.data[i*4+3]=255}});g.putImageData(im,0,0);
  if(memo.size>900)memo.clear();memo.set(key,c);return c}
 // Uploaded pictures: shrunk to the grid and to 16 colors. Pictures that already are pixel art (48 px or smaller) stay as they are.
 function photo(img,N=48){const w=img.naturalWidth||img.width||N,h=img.naturalHeight||img.height||N,k=Math.min(N/w,N/h),q=4,big=cv(N*q,N*q),b=big.getContext("2d",{willReadFrequently:true});b.imageSmoothingQuality="high";b.drawImage(img,(N-w*k)/2*q,(N-h*k)/2*q,w*k*q,h*k*q);
  const d=b.getImageData(0,0,N*q,N*q).data,px=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){let r=0,g=0,l=0,a=0;for(let j=0;j<q;j++)for(let i=0;i<q;i++){const o=((y*q+j)*N*q+x*q+i)*4,A=d[o+3];r+=d[o]*A;g+=d[o+1]*A;l+=d[o+2]*A;a+=A}px.push(a>q*q*120?[r/a,g/a,l/a]:null)}
  let box=[px.filter(Boolean)];while(box.length<16){let bi=-1,bs=0,ch=0;box.forEach((B,i)=>{if(B.length<2)return;for(let c=0;c<3;c++){let lo=255,hi=0;for(const p of B){if(p[c]<lo)lo=p[c];if(p[c]>hi)hi=p[c]}const s=(hi-lo)*Math.sqrt(B.length);if(hi-lo>10&&s>bs){bs=s;bi=i;ch=c}}});if(bi<0)break;const B=box[bi].sort((a,b)=>a[ch]-b[ch]);let cut=B.length>>1;const mid=(B[0][ch]+B[B.length-1][ch])/2,f=B.findIndex(p=>p[ch]>mid);if(f>0)cut=f;box.splice(bi,1,B.slice(0,cut),B.slice(cut))}
  const pal=box.filter(B=>B.length).map(B=>[0,1,2].map(c=>Math.round(B.reduce((s,p)=>s+p[c],0)/B.length))),c=cv(N,N),g=c.getContext("2d"),im=g.createImageData(N,N);px.forEach((p,i)=>{if(!p)return;let b0=0,bd=1e9;pal.forEach((q,j)=>{const e=(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2;if(e<bd){bd=e;b0=j}});im.data.set([...pal[b0],255],i*4)});g.putImageData(im,0,0);return c}
 const wrap=(src,W,H,label,cls)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" class="pxl${cls?" "+cls:""}" aria-label="${label}"><image href="${src}" width="${W}" height="${H}" style="image-rendering:pixelated"/></svg>`;
 const urls=new WeakMap(),url=c=>{let u=urls.get(c);if(!u){u=c.toDataURL("image/png");urls.set(c,u)}return u};
 const lab=svg=>(/aria-label="([^"]*)"/.exec(svg)||[])[1]||"";
 return{canvas,photo,url,wrap,svg:(s,W=32,H=W,kind="logo")=>{if(!s||/class="pxl/.test(s)||/<image /.test(s))return s;try{return wrap(url(canvas(s,W,H,kind)),W,H,lab(s),kind==="flag"?"pxf":"")}catch(e){console.warn("logo",e);return s}},
  img:src=>src,big:(c,z)=>{const b=cv(c.width*z,c.height*z),g=b.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(c,0,0,b.width,b.height);return b},clear:()=>memo.clear()}})();
