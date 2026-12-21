/* Russe au quotidien — le cahier d'exercices.
   Lit data/latest.json (écrit chaque matin par une tâche planifiée Claude) et data/scenes.json. Aucun appel externe. */
{
/* ---------- les 8 scènes illustrées (dessins SVG ; textes dans data/scenes.json) ---------- */
const P=(x,y,c,h='#3a2a1f',s=1,p='#2b3047')=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-42" width="8" height="42" rx="3" fill="${p}"/><rect x="2" y="-42" width="8" height="42" rx="3" fill="${p}"/><rect x="-15" y="-86" width="30" height="50" rx="11" fill="${c}"/><rect x="-15" y="-86" width="10" height="50" rx="5" fill="#000" opacity=".1"/><circle cy="-98" r="12" fill="#f0c4a0"/><path d="M-12.5-99a12.5 12.5 0 0 1 25 0q-12-7-25 0z" fill="${h}"/></g>`;
const CAT=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="${c}"><path d="M-14-8q-18-2-12-24" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cy="-14" rx="16" ry="14"/><circle cx="10" cy="-32" r="10"/><path d="M2-37l2-12 7 7zM12-40l6-9 3 12z"/><circle cx="14" cy="-33" r="1.7" fill="#1b1b1b"/></g>`;
const PINE=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-14" width="10" height="16" fill="#6b4a2f"/><path d="M0-90 22-50H-22zM0-70 28-28H-28zM0-48 34-12H-34z" fill="#2f7d52"/><path d="M0-90 22-50H0zM0-70 28-28H0zM0-48 34-12H0z" fill="#000" opacity=".13"/><path d="M-10-55h16M-16-26h24" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></g>`;
const CUP=(x,y)=>`<path d="M${x} ${y}h18v10a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5z" fill="#fff" stroke="#2f5bd3" stroke-width="2"/><path d="M${x+18} ${y+3}q6 0 5 5t-5 4" stroke="#2f5bd3" stroke-width="2" fill="none"/>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const SC=[
{ru:"Ку'хня у'тром",fr:"La cuisine le matin",d:"Une cuisine le matin : une femme debout près de la table, une théière rouge et deux tasses sur la table, du pain, un chat gris assis sur une chaise, une fenêtre avec le soleil et des collines vertes, une horloge au mur qui indique 8 heures.",
w:[["ку'хня","cuisine"],["ча'йник","théière"],["ча'шка","tasse"],["ко'шка","chat"],["стул","chaise"],["часы'","horloge"],["хлеб","pain"]],
s:()=>`<rect width="400" height="250" fill="#f4e4c9"/><rect y="196" width="400" height="54" fill="#c58d59"/><rect y="196" width="400" height="5" fill="#a87346"/><rect x="248" y="28" width="116" height="94" rx="5" fill="#fff"/><rect x="255" y="35" width="102" height="80" fill="#9fd4f3"/><circle cx="332" cy="60" r="14" fill="#ffd34d"/><path d="M255 100q30-14 52-4t50-4v23H255z" fill="#7cc48a"/><rect x="303" y="35" width="5" height="80" fill="#fff"/><circle cx="88" cy="54" r="21" fill="#fff" stroke="#6b4b33" stroke-width="4"/><path d="M88 54V40M88 54l-9 5" stroke="#1b1b1b" stroke-width="3" stroke-linecap="round"/>${P(92,206,'#3aa17e','#7a3b1d')}<rect x="128" y="150" width="176" height="12" rx="3" fill="#8a5a36"/><rect x="140" y="162" width="9" height="40" fill="#734726"/><rect x="283" y="162" width="9" height="40" fill="#734726"/><path d="M216 134q16-2 16-18" stroke="#c9302c" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="200" cy="136" rx="21" ry="15" fill="#d63b35"/><path d="M181 131q-10 1-8 10" stroke="#c9302c" stroke-width="4" fill="none"/><rect x="192" y="117" width="16" height="7" rx="3" fill="#a82621"/><ellipse cx="193" cy="131" rx="6" ry="4" fill="#fff" opacity=".35"/>${CUP(146,135)}${CUP(232,135)}<ellipse cx="282" cy="145" rx="16" ry="6" fill="#d39a55"/><path d="M275 142l3 4M282 141l3 4M289 142l3 4" stroke="#a8703a" stroke-width="2"/><rect x="318" y="164" width="44" height="8" rx="2" fill="#7a4c2c"/><rect x="354" y="112" width="8" height="58" rx="2" fill="#7a4c2c"/><rect x="320" y="172" width="6" height="30" fill="#6a4024"/><rect x="354" y="172" width="6" height="30" fill="#6a4024"/>${CAT(334,164,'#8d919b')}`},
{ru:"Зи'мний парк",fr:"Un parc en hiver",d:"Un parc en hiver : de la neige partout, des sapins enneigés, un bonhomme de neige avec un chapeau noir et un nez en carotte, un enfant en manteau rouge qui tire une luge, un banc en bois, il neige.",
w:[["зима'","hiver"],["снег","neige"],["ёлка","sapin"],["снегови'к","bonhomme de neige"],["са'нки","luge"],["ребёнок","enfant"],["скаме'йка","banc"]],
s:()=>`<rect width="400" height="250" fill="#cfe5f6"/><path d="M0 168q100-26 200-6t200-10V250H0z" fill="#fbfdff"/><path d="M0 204q120-14 220 0t180-4V250H0z" fill="#e7eff8"/>${PINE(48,184,1.25)}${PINE(112,176,.9)}${PINE(372,188,1.35)}<rect x="270" y="168" width="48" height="5" rx="2" fill="#8a5a36"/><rect x="270" y="178" width="48" height="6" rx="2" fill="#8a5a36"/><rect x="274" y="184" width="4" height="14" fill="#5b3a22"/><rect x="310" y="184" width="4" height="14" fill="#5b3a22"/><path d="M208 158l-16-10M242 158l15-12" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/><circle cx="225" cy="192" r="23" fill="#fff" stroke="#d3e1ee" stroke-width="2"/><circle cx="225" cy="160" r="17" fill="#fff" stroke="#d3e1ee" stroke-width="2"/><circle cx="225" cy="134" r="12" fill="#fff" stroke="#d3e1ee" stroke-width="2"/><path d="M226 136l14 3-14 3z" fill="#f08a24"/><circle cx="221" cy="131" r="1.8" fill="#222"/><circle cx="229" cy="131" r="1.8" fill="#222"/><circle cx="225" cy="156" r="2" fill="#222"/><circle cx="225" cy="166" r="2" fill="#222"/><rect x="215" y="111" width="20" height="13" fill="#222"/><rect x="210" y="122" width="30" height="4" rx="2" fill="#222"/>${P(160,206,'#d7263d','#5a3a22',.72)}<path d="M170 166q4 20 10 32" stroke="#444" stroke-width="1.5" fill="none"/><rect x="176" y="195" width="44" height="7" rx="3" fill="#a0522d"/><path d="M174 206h48" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>${[[30,30],[90,60],[150,24],[200,70],[260,40],[320,22],[360,70],[60,110],[180,100],[300,110],[130,140],[390,130],[20,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/>`).join('')}`},
{ru:"Пляж ле'том",fr:"La plage en été",d:"Une plage en été : la mer bleue, un grand soleil, un parasol rayé rouge et blanc, une personne allongée sur une serviette rose, un ballon rouge et blanc, un voilier au loin, deux mouettes dans le ciel.",
w:[["мо'ре","mer"],["пляж","plage"],["со'лнце","soleil"],["зо'нтик","parasol"],["мяч","ballon"],["ло'дка","bateau"],["песо'к","sable"]],
s:()=>`<rect width="400" height="250" fill="#8fd2f3"/><circle cx="62" cy="52" r="36" fill="#ffd34d" opacity=".28"/><circle cx="62" cy="52" r="26" fill="#ffd34d"/><rect y="112" width="400" height="58" fill="#2a8bd4"/><path d="M0 132${rep(10,()=> 'q10-6 20 0t20 0')}" stroke="#7cc3ef" stroke-width="3" fill="none"/><path d="M0 164q100-12 200-2t200-4V250H0z" fill="#f2d49c"/><path d="M282 122h56l-8 12h-40z" fill="#7a4c2c"/><path d="M311 120V80l24 38z" fill="#fff"/><path d="M308 120V88l-18 30z" fill="#ffe2e2"/><path d="M150 56q6-7 12 0q6-7 12 0M196 76q4-5 8 0q4-5 8 0" stroke="#33415c" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M150 212V108" stroke="#6b4a2f" stroke-width="4"/><clipPath id="sc3u"><path d="M96 118a54 32 0 0 1 108 0z"/></clipPath><g clip-path="url(#sc3u)"><rect x="96" y="84" width="108" height="36" fill="#e23b3b"/>${rep(3,i=>`<rect x="${114+i*36}" y="84" width="18" height="36" fill="#fff"/>`)}</g><rect x="168" y="198" width="96" height="22" rx="3" fill="#e0457b"/><path d="M182 198v22M250 198v22" stroke="#fff" stroke-width="3" opacity=".55"/><rect x="234" y="200" width="28" height="10" rx="5" fill="#f0c4a0"/><rect x="188" y="196" width="52" height="16" rx="8" fill="#ffb03b"/><circle cx="180" cy="202" r="10" fill="#f0c4a0"/><path d="M171 199a10 10 0 0 1 15-6l-3 9z" fill="#3a2a1f"/><circle cx="314" cy="214" r="15" fill="#fff"/><path d="M299 214a15 15 0 0 1 30 0z" fill="#e23b3b"/><path d="M314 199v30" stroke="#2f5bd3" stroke-width="3"/>`},
{ru:"У'лица под дождём",fr:"Une rue sous la pluie",d:"Une rue de ville sous la pluie : des immeubles gris, un bus jaune sur la route, un feu de circulation au rouge, un homme avec un parapluie noir sur le trottoir, une flaque d'eau, un café avec une enseigne rouge « КАФЕ ».",
w:[["у'лица","rue"],["дождь","pluie"],["авто'бус","bus"],["светофо'р","feu"],["зонт","parapluie"],["лу'жа","flaque"],["кафе'","café"]],
s:()=>{const win=(x0,y0,c,r,lit)=>rep(c*r,k=>`<rect x="${x0+(k%c)*22}" y="${y0+Math.floor(k/c)*26}" width="12" height="15" fill="${lit.includes(k)?'#ffd98a':'#3f4a5c'}"/>`);return `<rect width="400" height="250" fill="#9aa6b6"/><rect y="44" width="92" height="152" fill="#6a788e"/>${win(10,58,4,5,[2,5,11,14])}<rect x="92" y="78" width="78" height="118" fill="#8592a7"/>${win(102,90,3,4,[1,6])}<rect x="288" y="30" width="112" height="166" fill="#5c6a80"/>${win(298,42,5,3,[0,3,7,12])}<rect x="304" y="132" width="80" height="24" rx="4" fill="#d0213b"/><text x="344" y="149" text-anchor="middle" font-family="PT Sans,Arial,sans-serif" font-weight="700" font-size="14" fill="#fff">КАФЕ</text><rect x="312" y="160" width="64" height="34" fill="#ffd98a"/><rect x="342" y="160" width="3" height="34" fill="#c49a4a"/><rect y="194" width="400" height="12" fill="#b9bdc6"/><rect y="206" width="400" height="44" fill="#474c57"/><path d="M10 232h30M80 232h30M150 232h30M220 232h30M290 232h30M360 232h30" stroke="#e8e8e8" stroke-width="3"/><rect x="178" y="146" width="126" height="56" rx="10" fill="#f2c230"/>${rep(4,i=>`<rect x="${186+i*27}" y="154" width="21" height="18" rx="3" fill="#cfe8f7"/>`)}<rect x="290" y="154" width="8" height="30" rx="2" fill="#cfe8f7"/><rect x="178" y="182" width="126" height="5" fill="#d9a416"/><circle cx="204" cy="204" r="9" fill="#222"/><circle cx="280" cy="204" r="9" fill="#222"/><circle cx="204" cy="204" r="3" fill="#888"/><circle cx="280" cy="204" r="3" fill="#888"/><rect x="56" y="110" width="5" height="86" fill="#333"/><rect x="47" y="72" width="23" height="50" rx="6" fill="#222"/><circle cx="58.5" cy="84" r="9" fill="#ff3b30" opacity=".3"/><circle cx="58.5" cy="84" r="6" fill="#ff3b30"/><circle cx="58.5" cy="98" r="6" fill="#4d4a33"/><circle cx="58.5" cy="112" r="6" fill="#2f4a36"/><ellipse cx="158" cy="200" rx="28" ry="4" fill="#8794a8"/>${P(128,200,'#3b3f55','#222')}<path d="M130 86v26" stroke="#1d1f27" stroke-width="2.5"/><path d="M98 86a32 20 0 0 1 64 0z" fill="#1d1f27"/>${rep(26,i=>{const x=(i*53)%400,y=(i*37)%180;return `<path d="M${x} ${y}l-5 12" stroke="#e8eef7" stroke-width="1.5" opacity=".75"/>`})}`}},
{ru:"Ко'мната ве'чером",fr:"Une chambre le soir",d:"Une chambre le soir : par la fenêtre on voit la lune et des étoiles, un lit avec une couverture bleue, un ordinateur portable ouvert sur le lit, une lampe allumée sur une table de nuit, une étagère avec des livres, un chien qui dort sur un tapis rouge.",
w:[["ко'мната","chambre"],["крова'ть","lit"],["ла'мпа","lampe"],["по'лка","étagère"],["ноутбу'к","ordinateur portable"],["соба'ка","chien"],["ковёр","tapis"]],
s:()=>`<rect width="400" height="250" fill="#3d4877"/><rect y="198" width="400" height="52" fill="#6b4b38"/><rect x="34" y="34" width="104" height="86" rx="4" fill="#cfd5ec"/><rect x="40" y="40" width="92" height="74" fill="#121c44"/><circle cx="108" cy="64" r="13" fill="#fff1a8"/><circle cx="114" cy="60" r="11" fill="#121c44"/>${[[52,52],[66,90],[96,98],[124,92],[58,72]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}<rect x="84" y="40" width="4" height="74" fill="#cfd5ec"/><rect x="226" y="62" width="128" height="7" rx="2" fill="#8a5a36"/><rect x="232" y="32" width="10" height="30" fill="#e2574c"/><rect x="244" y="36" width="8" height="26" fill="#f2c230"/><rect x="254" y="30" width="12" height="32" fill="#3aa17e"/><rect x="268" y="38" width="9" height="24" fill="#f5f5f5"/><rect x="281" y="34" width="10" height="28" fill="#7d8ce0" transform="rotate(12 286 62)"/><path d="M326 62l-4-14h20l-4 14z" fill="#c0703a"/><ellipse cx="326" cy="42" rx="6" ry="10" fill="#3aa17e"/><ellipse cx="338" cy="44" rx="6" ry="9" fill="#2f8f5b"/><circle cx="170" cy="126" r="38" fill="#ffd98a" opacity=".16"/><rect x="150" y="160" width="40" height="38" rx="3" fill="#8a5a36"/><rect x="150" y="174" width="40" height="3" fill="#6a4024"/><rect x="164" y="150" width="12" height="10" rx="2" fill="#ddd"/><path d="M170 150v-18" stroke="#ccc" stroke-width="3"/><path d="M155 132h30l-6-20h-18z" fill="#ffd98a"/><rect x="346" y="118" width="12" height="80" rx="4" fill="#8a5a36"/><rect x="200" y="150" width="150" height="34" rx="6" fill="#f4f4f8"/><rect x="318" y="138" width="30" height="18" rx="8" fill="#fff"/><rect x="200" y="160" width="128" height="30" rx="8" fill="#3a6fd8"/><rect x="200" y="160" width="128" height="7" rx="3" fill="#5b8bec"/><rect x="204" y="184" width="8" height="14" fill="#6a4024"/><path d="M242 158l6-22h34l-4 22z" fill="#c9ced8"/><path d="M247 154l4-15h26l-3 15z" fill="#8fd3ff"/><rect x="236" y="156" width="50" height="5" rx="2" fill="#9aa1ae"/><ellipse cx="100" cy="224" rx="74" ry="15" fill="#b93a32"/><ellipse cx="100" cy="224" rx="60" ry="10" fill="none" stroke="#e8b04a" stroke-width="2"/><path d="M128 214q12-2 14-10" stroke="#a8743f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="214" rx="30" ry="12" fill="#a8743f"/><circle cx="72" cy="210" r="11" fill="#a8743f"/><ellipse cx="70" cy="207" rx="5" ry="9" fill="#7a4f28" transform="rotate(25 70 207)"/><path d="M63 212q4 2 8 0" stroke="#3a2a1f" stroke-width="1.6" fill="none"/>`},
{ru:"На ры'нке",fr:"Au marché",d:"Un marché : un stand avec un auvent rayé vert et blanc, des pommes rouges, des oranges et des bananes, une balance, une pancarte de prix « 100 ₽ », un vendeur en chemise blanche avec un tablier vert derrière le comptoir, une cliente en violet avec un sac jaune.",
w:[["ры'нок","marché"],["фру'кты","fruits"],["я'блоки","pommes"],["апельси'ны","oranges"],["бана'ны","bananes"],["продаве'ц","vendeur"],["весы'","balance"]],
s:()=>`<rect width="400" height="250" fill="#bfe2f4"/><rect y="196" width="400" height="54" fill="#d7c39c"/><rect x="58" y="78" width="6" height="120" fill="#6b4a2f"/><rect x="336" y="78" width="6" height="120" fill="#6b4a2f"/>${P(200,196,'#f5f5f5')}<rect x="189" y="116" width="22" height="36" rx="4" fill="#3aa17e"/><rect x="52" y="146" width="296" height="52" rx="3" fill="#9b6a3f"/><rect x="52" y="146" width="296" height="7" fill="#b88250"/><rect x="48" y="58" width="304" height="28" fill="#2e8b57"/>${rep(16,i=>(i%2?`<rect x="${48+19*i}" y="58" width="19" height="28" fill="#fff"/>`:'')+`<circle cx="${57.5+19*i}" cy="86" r="9.5" fill="${i%2?'#fff':'#2e8b57'}"/>`)}<rect x="66" y="132" width="70" height="16" fill="#c08a52"/>${rep(10,i=>`<circle cx="${74+(i%5)*13}" cy="${i<5?128:121}" r="7" fill="#d62828"/>`)}<rect x="230" y="132" width="56" height="16" fill="#c08a52"/>${rep(7,i=>`<circle cx="${238+(i%4)*13}" cy="${i<4?128:121}" r="7" fill="#f39c12"/>`)}<path d="M296 132q12 10 26 0M298 126q12 10 26 0M300 120q12 10 26 0" stroke="#f4d03f" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="164" cy="132" rx="17" ry="4" fill="#c4c4c4"/><rect x="156" y="134" width="16" height="12" fill="#7a7a7a"/><path d="M262 86v10" stroke="#333"/><rect x="236" y="96" width="52" height="24" rx="3" fill="#fff" stroke="#333"/><text x="262" y="113" text-anchor="middle" font-size="14" font-weight="700" font-family="PT Sans,Arial,sans-serif" fill="#1b1b1b">100 ₽</text>${P(372,236,'#b23a8f','#222',.95)}<rect x="354" y="172" width="16" height="22" rx="3" fill="#f2c230"/>`},
{ru:"На вокза'ле",fr:"À la gare",d:"Une gare : un train bleu avec une bande rouge à quai, un tableau des départs (Moscou 9:30, Kazan 10:05), une grande horloge qui indique 9 h 15, un voyageur en veste orange avec un sac à dos vert et une valise à roulettes.",
w:[["вокза'л","gare"],["по'езд","train"],["платфо'рма","quai"],["чемода'н","valise"],["часы'","horloge"],["пассажи'р","voyageur"],["расписа'ние","horaires"]],
s:()=>`<rect width="400" height="250" fill="#dfe5ee"/><path d="M0 22h400" stroke="#9aa3b2" stroke-width="8"/><path d="M30 22l30 40M130 22l30 40M230 22l30 40" stroke="#b5bdca" stroke-width="4"/><rect y="186" width="400" height="64" fill="#a5abb7"/><rect y="186" width="400" height="5" fill="#f2c230"/><path d="M14 112h230q34 0 40 40v32H14z" fill="#2f5bd3"/>${rep(4,i=>`<rect x="${28+i*44}" y="124" width="32" height="24" rx="4" fill="#cfe8f7"/>`)}<rect x="208" y="124" width="18" height="56" rx="2" fill="#2449b3"/><path d="M234 124h12q20 0 27 24h-39z" fill="#cfe8f7"/><rect x="14" y="160" width="270" height="9" fill="#d0213b"/>${rep(5,i=>`<circle cx="${40+i*50}" cy="186" r="7" fill="#333"/>`)}<path d="M198 26v24" stroke="#555" stroke-width="2"/><rect x="146" y="50" width="104" height="44" rx="4" fill="#1d2333"/><text font-family="PT Sans,Arial,sans-serif" font-size="12" fill="#ffb347"><tspan x="154" y="68">Москва</tspan><tspan x="214" y="68">9:30</tspan><tspan x="154" y="85">Казань</tspan><tspan x="208" y="85">10:05</tspan></text><path d="M330 22v14" stroke="#555" stroke-width="3"/><circle cx="330" cy="58" r="21" fill="#fff" stroke="#333" stroke-width="4"/><path d="M330 58l-10.5-1.4M330 58h15" stroke="#111" stroke-width="3" stroke-linecap="round"/><rect x="308" y="124" width="12" height="32" rx="4" fill="#3aa17e"/>${P(330,214,'#e0862b')}<path d="M354 178v-24h14v24" stroke="#4b5263" stroke-width="3" fill="none"/><rect x="350" y="178" width="22" height="32" rx="4" fill="#4b5263"/><circle cx="354" cy="212" r="3" fill="#222"/><circle cx="368" cy="212" r="3" fill="#222"/>`},
{ru:"В кафе' ве'чером",fr:"Au café le soir",d:"Un café le soir : deux amis assis à une table ronde discutent, un homme en pull rouge et une femme blonde en pull bleu, deux tasses de café, une part de gâteau, une lampe suspendue, une plante verte, et par la grande fenêtre les lumières de la ville la nuit.",
w:[["кафе'","café"],["друзья'","amis"],["ча'шка","tasse"],["торт","gâteau"],["ла'мпа","lampe"],["окно'","fenêtre"],["разгова'ривать","discuter"]],
s:()=>`<rect width="400" height="250" fill="#f0d8c2"/><rect x="18" y="16" width="364" height="120" rx="6" fill="#7a4b3a"/><rect x="26" y="24" width="348" height="104" fill="#18214d"/>${[[30,60,40],[74,40,30],[108,74,36],[150,50,44],[198,66,30],[232,36,40],[276,58,34],[314,44,56]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${128-y}" fill="#0e1533"/>`+rep(6,k=>`<rect x="${x+5+(k%2)*(w/2)}" y="${y+8+Math.floor(k/2)*16}" width="6" height="7" fill="${(x+k)%3?'#ffd166':'#26305e'}"/>`)).join('')}<rect x="140" y="24" width="6" height="104" fill="#7a4b3a"/><rect x="256" y="24" width="6" height="104" fill="#7a4b3a"/><rect y="206" width="400" height="44" fill="#a0694a"/><path d="M200 0v40" stroke="#333" stroke-width="2"/><circle cx="200" cy="52" r="26" fill="#ffd98a" opacity=".22"/><path d="M182 52h36l-7-13h-22z" fill="#e0a13a"/>${P(130,214,'#e2574c','#3a2a1f',.95)}${P(270,214,'#2f5bd3','#e0b44a',.95)}<path d="M118 166h164l12 44H106z" fill="#fff"/><path d="M118 166h20l-8 44h-24z" fill="#000" opacity=".06"/><ellipse cx="200" cy="166" rx="84" ry="8" fill="#fff" stroke="#e2d4c6"/>${CUP(160,148)}${CUP(222,148)}<path d="M190 162l20-7v7z" fill="#f7c6d0"/><path d="M190 162l20-7v3l-20 7z" fill="#8a4b2c"/><path d="M353 208l-5-28h30l-5 28z" fill="#c0703a"/>${[[-30,348,166],[0,362,158],[30,376,166],[-10,356,176],[16,372,178]].map(([r,x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="16" fill="#2f8f5b" transform="rotate(${r} ${x} ${y})"/>`).join('')}`}
];

/* ---------- outils ---------- */
const SCENE_IDS=["cuisine","parc-hiver","plage","rue-pluie","chambre","marche","gare","cafe"];
const drawScene=id=>{const i=SCENE_IDS.indexOf(id);return i<0?"":SC[i].s()};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const V="аеёиоуыэюяАЕЁИОУЫЭЮЯ";
const stress=s=>String(s??"").replace(new RegExp(`([${V}])'`,"g"),"$1\u0301");
const plain=s=>String(s??"").replace(new RegExp(`([${V}])'`,"g"),"$1").replace(/\u0301/g,"");
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const A=x=>Array.isArray(x)?x:[];
const T=x=>typeof x==="string"?x.trim():"";
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const MRU=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
const LEVELS={A1:"A1 · débutant",A2:"A2 · élémentaire",B1:"B1 · intermédiaire"};
const LVINFO=[["A1","Débutant","Tu connais l'alphabet et quelques mots ; tu fais des phrases simples au présent."],["A2","Élémentaire","Tu parles de ton quotidien, au présent, au passé et au futur."],["B1","Intermédiaire","Tu te débrouilles et tu veux raconter, argumenter, nuancer."]];
const TASK={A1:"Écris 3 ou 4 phrases simples : qu'y a-t-il sur l'image ? Tu peux commencer par « На картинке есть… ».",
A2:"Décris l'image en 4 à 6 phrases : où est-on, qui est là, que font les gens, quel temps fait-il ?",
B1:"Décris l'image en 6 à 10 phrases, puis imagine ce qui s'est passé juste avant ou ce qui va se passer ensuite."};
const TABS=["bases","traduction","images","questions","vocabulaire"];

const S={level:LS.get("ru-level",null),tab:TABS.includes(location.hash.slice(1))?location.hash.slice(1):"bases",
  data:null,scenes:{},error:null,drafts:{},shown:{},quiz:null,lastTa:null,review:A(LS.get("ru-review",[]))};
const lvl=()=>S.data&&S.data.niveaux&&S.data.niveaux[S.level];
const dayKey=()=>`${S.data?S.data.date:"x"}-${S.level}`;
function loadDayState(){S.drafts=LS.get("ru-draft-"+dayKey(),{})||{};S.shown=LS.get("ru-shown-"+dayKey(),{})||{};S.quiz=null}
let saveT;function saveDrafts(){clearTimeout(saveT);saveT=setTimeout(()=>LS.set("ru-draft-"+dayKey(),S.drafts),350)}
const saveShown=()=>LS.set("ru-shown-"+dayKey(),S.shown);

/* ---------- couverture ---------- */
function dateLabel(iso){const [y,m,d]=String(iso).split("-").map(Number);return y&&m&&d?{ru:`${d} ${MRU[m-1]} ${y}`,fr:new Date(y,m-1,d).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})}:null}
function renderCover(){
  const L=lvl(),dl=S.data&&dateLabel(S.data.date);
  $("#lb-level").textContent=S.level?LEVELS[S.level]:"à choisir";
  $("#lb-date").textContent=dl?dl.ru:"—";
  $("#bd-line").textContent=dl?`Урок · ${dl.ru.replace(/ \d{4}$/,"")}`:"Урок дня";
  $("#lb-theme").textContent=L&&T(L.theme)?L.theme:"—";
  document.querySelectorAll("[data-act=lvl]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.l===S.level)));
  const note=$("#datenote");
  if(S.data&&S.data.date!==ymd(new Date())&&dl){note.hidden=false;note.textContent=`La série du jour arrive chaque matin vers 6 h. En attendant, voici celle du ${dl.fr}.`}else note.hidden=true;
}

/* ---------- bases : conjugaison, texte à trous, les six cas ---------- */
const PRON=["я","ты","он / она","мы","вы","они"];
const CAS={nominatif:["Nominatif","le sujet : qui ? quoi ?"],genitif:["Génitif","absence, possession, quantité : de qui ? de quoi ?"],datif:["Datif","le destinataire : à qui ?"],
  accusatif:["Accusatif","le complément direct : qui ? quoi ?"],instrumental:["Instrumental","avec qui ? avec quoi ? par quel moyen ?"],prepositionnel:["Prépositionnel","où ? de quoi parle-t-on ?"]};
const BS=()=>(lvl()&&lvl().bases)||{};
const conjAll=i=>PRON.every((_,j)=>S.shown[`c${i}-${j}`]);
function conjArt(i){
  const v=A(BS().conjugaison)[i];if(!v)return"";const f=A(v.formes),all=conjAll(i);
  return `<article class="ex" id="b-c${i}"><span class="n">${i+1}.</span><p class="kind">${esc(v.type)}</p>
  <p class="src"><span lang="ru">${esc(stress(v.verbe))}</span> <span class="gl">— ${esc(v.fr)}</span></p>
  <div class="conj">${PRON.map((p,j)=>{const on=S.shown[`c${i}-${j}`];
    return `<span class="pr" lang="ru">${p}</span><button class="cell${on?" on":""}" data-act="cell" data-i="${i}" data-j="${j}" ${on?'lang="ru"':`aria-label="Voir la forme avec ${p}"`}>${on?esc(stress(f[j])):"?"}</button>`}).join("")}</div>
  <div class="acts"><button class="btn${all?" ghost":""}" data-act="conjall" data-i="${i}">${all?"Tout masquer":"Tout afficher"}</button></div>
  ${all?`<div class="res">${T(v.remarque)?`<div class="rule"><b>Comment ça marche</b><p>${esc(v.remarque)}</p></div>`:""}${v.exemple&&T(v.exemple.ru)?`<div><span class="lbl">Exemple</span><p class="fix" lang="ru">${esc(v.exemple.ru)}</p><p class="note">${esc(v.exemple.fr)}</p></div>`:""}</div>`:""}</article>`;
}
function trousArt(){
  const t=BS().trous;if(!t||!T(t.texte))return"";const h=A(t.trous),all=h.length&&h.every((_,n)=>S.shown["h"+(n+1)]);
  const txt=esc(t.texte).replace(/\{(\d+)\}/g,(m,n)=>{const x=h[n-1];if(!x)return m;const on=S.shown["h"+n];
    return `<button class="hole${on?" on":""}" data-act="hole" data-n="${n}" ${on?"":`aria-label="Trou ${n} : ${esc(plain(x.base))}, voir la réponse"`}><sup>${n}</sup>${on?esc(x.reponse):`<span class="blank"></span><span class="bs">(${esc(stress(x.base))})</span>`}</button>`});
  return `<article class="ex" id="b-trous"><span class="n">1.</span><p class="kind">${esc(t.titre)}</p>
  <p class="trous" lang="ru">${txt}</p>${S.shown.htr?`<p class="fr-tr">${esc(t.fr)}</p>`:""}
  <div class="acts"><button class="btn${all?" ghost":""}" data-act="holes">${all?"Masquer les réponses":"Voir toutes les réponses"}</button><button class="btn ghost" data-act="htr">${S.shown.htr?"Masquer la traduction":"Voir la traduction"}</button></div>
  ${all?`<div class="res"><span class="lbl">Pourquoi ces formes</span><ol class="why">${h.map(x=>`<li><p><b lang="ru">${esc(stress(x.base))} → ${esc(x.reponse)}</b> <small>${esc(x.indice)}</small></p><p>${esc(x.pourquoi)}</p></li>`).join("")}</ol></div>`:""}</article>`;
}
function hl(ru,cle){const i=T(cle)?ru.indexOf(cle):-1;return i<0?esc(ru):esc(ru.slice(0,i))+`<mark>${esc(cle)}</mark>`+esc(ru.slice(i+cle.length))}
function casRes(i){
  const c=A(BS().cas)[i];if(!c||!S.shown["k"+i])return"";const n=(CAS[c.cas]||[c.cas])[0];
  return `<div class="res"><div><span class="lbl">Réponse</span><div class="fix" lang="ru">${hl(c.ru,c.cle)}</div></div><p class="note">D'autres formulations peuvent aussi être justes.</p>
  <div class="rule"><b>${esc(n)} : <span lang="ru">${esc(c.cle)}</span></b><p>${esc(c.pourquoi)}</p><p class="note">${esc(c.regle)}</p></div></div>`;
}
function casArt(c,i){const k="k"+i,[n,q]=CAS[c.cas]||[c.cas,""];
  return `<article class="ex"><span class="n">${i+1}.</span><p class="kind"><b class="case">${esc(n)}</b> · ${esc(q)}</p>
  <p class="src">${esc(c.fr)}</p><p class="kind">Mot à décliner : <span lang="ru" class="bw">${esc(stress(c.base))}</span></p>
  <label class="sr" for="ta-${k}">Ta traduction</label><textarea id="ta-${k}" data-k="${k}" lang="ru" placeholder="Écris ta traduction en russe (facultatif)…" spellcheck="false" autocomplete="off">${esc(S.drafts[k]||"")}</textarea>
  <div class="acts"><button class="btn" data-act="show" data-k="${k}">${S.shown[k]?"Masquer la réponse":"Voir la réponse"}</button></div>
  <div id="res-${k}">${casRes(i)}</div></article>`}
function secBases(){
  const b=BS(),cj=A(b.conjugaison),cs=A(b.cas);
  if(!cj.length&&!b.trous&&!cs.length)return `<section class="sheet" data-sec="bases"><h2>Les bases</h2><p class="lead">Cette série n'a pas encore d'exercices de base : ils arrivent avec la série de demain matin.</p></section>`;
  return `<section class="sheet" data-sec="bases"><h2>Les bases</h2><p class="lead">La grammaire à fixer : conjuguer au présent, compléter un texte, puis une phrase pour chacun des six cas.</p>
  ${cj.length?`<h3 class="bh">Conjuguer au présent</h3><p class="note">Dis chaque forme dans ta tête, puis touche la case pour vérifier.</p>${cj.map((_,i)=>conjArt(i)).join("")}`:""}
  ${b.trous?`<h3 class="bh">Texte à trous</h3><p class="note">Mets chaque mot entre parenthèses à la bonne forme. Touche un trou pour voir la réponse.</p>${trousArt()}`:""}
  ${cs.length?`<h3 class="bh">Les six cas</h3><p class="note">Une phrase par cas, à traduire en russe. Le mot à décliner est donné sous la phrase.</p>${cs.map(casArt).join("")}`:""}</section>`;
}

/* ---------- traduction ---------- */
function explHtml(e){
  if(!e)return"";
  const vars=A(e.variantes).filter(v=>T(v.ru));
  const words=A(e.mot_a_mot).filter(w=>T(w.ru));
  const pts=A(e.points).filter(p=>T(p.titre));
  const ex=xs=>A(xs).filter(x=>T(x.ru)).length?`<ul>${A(xs).filter(x=>T(x.ru)).map(x=>`<li><span lang="ru">${esc(x.ru)}</span> — ${esc(x.fr)}</li>`).join("")}</ul>`:"";
  const body=
    (vars.length?`<div><h4>Autres façons de le dire</h4><div class="stack">${vars.map(v=>`<div class="alt"><b lang="ru">${esc(v.ru)}</b><small>${esc(v.nuance)}</small></div>`).join("")}</div></div>`:"")+
    (words.length?`<div><h4>Mot à mot</h4><div class="words">${words.map(w=>`<div class="wd"><b lang="ru">${esc(w.ru)}</b>${T(w.base)?`<span class="base">dictionnaire : <span lang="ru">${esc(stress(w.base))}</span></span>`:""}${T(w.forme)?`<em>${esc(w.forme)}</em>`:""}${T(w.pourquoi)?`<p>${esc(w.pourquoi)}</p>`:""}</div>`).join("")}</div></div>`:"")+
    (pts.length?`<div><h4>À retenir</h4><div class="stack">${pts.map(p=>`<div class="rule"><b>${esc(p.titre)}</b><p>${esc(p.explication)}</p>${ex(p.exemples)}</div>`).join("")}</div></div>`:"")+
    (T(e.astuce)?`<div class="memo"><b>Astuce :</b> ${esc(e.astuce)}</div>`:"");
  return body?`<details class="det"><summary>Correction détaillée <small>autres tournures, mot à mot, règles</small></summary><div class="detbody">${body}</div></details>`:"";
}
function tradRes(i){
  const p=A(lvl().phrases)[i];if(!p||!S.shown["t"+i])return"";
  const toRu=p.sens!=="ru-fr";
  return `<div class="res"><div><span class="lbl">${toRu?"Réponse":"Traduction"}</span><div class="fix" ${toRu?'lang="ru"':""}>${esc(toRu?p.ru:p.fr)}</div></div><p class="note">D'autres formulations peuvent aussi être justes.</p>${explHtml(p.explication)}</div>`;
}
function secTrad(){
  const items=A(lvl().phrases).map((p,i)=>{const toRu=p.sens!=="ru-fr",k="t"+i;
    return `<article class="ex"><span class="n">${i+1}.</span><p class="kind">${toRu?"Français → russe":"Russe → français"}</p>
    <p class="src" ${toRu?"":'lang="ru"'}>${esc(toRu?p.fr:p.ru)}</p>
    <label class="sr" for="ta-${k}">Ta traduction</label><textarea id="ta-${k}" data-k="${k}" ${toRu?'lang="ru"':""} placeholder="${toRu?"Écris ta traduction en russe (facultatif)…":"Écris ta traduction en français (facultatif)…"}" spellcheck="false" autocomplete="off">${esc(S.drafts[k]||"")}</textarea>
    <div class="acts"><button class="btn" data-act="show" data-k="${k}">${S.shown[k]?"Masquer la réponse":"Voir la réponse"}</button></div>
    <div id="res-${k}">${tradRes(i)}</div></article>`}).join("");
  return `<section class="sheet" data-sec="traduction"><h2>Phrases à traduire</h2><p class="lead">Traduis dans ta tête ou par écrit, puis compare avec la réponse. La correction détaillée explique la phrase mot à mot.</p>${items}</section>`;
}

/* ---------- image ---------- */
function imgRes(){
  const im=lvl().image||{};if(!S.shown.i)return"";const m=im.modele||{};
  return `<div class="res"><div><span class="lbl">Description modèle</span><p class="fix" lang="ru" style="font-weight:400">${esc(m.ru)}</p></div><p class="note">${esc(m.fr)}</p>
  ${A(im.conseils).length?`<div><span class="lbl">Conseils</span><ul class="list">${A(im.conseils).map(c=>`<li>${esc(c)}</li>`).join("")}</ul></div>`:""}</div>`;
}
function secImg(){
  const im=lvl().image||{},sc=S.scenes[im.scene];
  if(!sc)return `<section class="sheet" data-sec="images"><h2>Décris l'image</h2><p class="lead">Pas d'image aujourd'hui.</p></section>`;
  const chips=A(sc.mots).map(w=>`<button class="chip" data-act="ins" data-w="${esc(plain(w.ru))}" lang="ru">${esc(stress(w.ru))}<i lang="fr">${esc(w.fr)}</i></button>`).join("");
  return `<section class="sheet" data-sec="images"><h2>Décris l'image</h2><p class="lead">${esc(TASK[S.level])}</p>
  <article class="ex"><span class="n">1.</span><p class="kind"><span lang="ru">${esc(stress(sc.ru))}</span> · ${esc(sc.fr)}</p>
  <div class="scene"><svg viewBox="0 0 400 250" role="img" aria-label="${esc(sc.fr)}">${drawScene(sc.id)}</svg></div>
  <p class="kind">Mots utiles (clique pour les ajouter à ta description)</p><div class="chips">${chips}</div>
  <label class="sr" for="ta-i">Ta description</label><textarea id="ta-i" data-k="i" lang="ru" placeholder="На картинке… (facultatif)" spellcheck="false" autocomplete="off">${esc(S.drafts.i||"")}</textarea>
  <div class="acts"><button class="btn" data-act="show" data-k="i">${S.shown.i?"Masquer la description modèle":"Voir une description modèle"}</button></div>
  <div id="res-i">${imgRes()}</div></article></section>`;
}

/* ---------- questions ---------- */
function qRes(i){
  const q=A(lvl().questions)[i];if(!q||!S.shown["q"+i])return"";
  return `<div class="res">
  <div><span class="lbl">Réponses possibles</span><div class="stack">${A(q.reponses).map(x=>`<div class="alt"><b lang="ru">${esc(x.ru)}</b><small>${esc(x.fr)}</small></div>`).join("")}</div></div>
  ${A(q.tournures).length?`<div><span class="lbl">Tournures utiles</span><div class="stack">${A(q.tournures).map(s=>`<div class="rule"><p><b lang="ru">${esc(s.ru)}</b> — ${esc(s.fr)}</p>${T(s.usage)?`<p class="note">${esc(s.usage)}</p>`:""}</div>`).join("")}</div></div>`:""}
  ${A(q.vocabulaire).length?`<div><span class="lbl">Vocabulaire pour répondre</span><div class="chips" style="margin:0">${A(q.vocabulaire).map(w=>`<span class="chip" lang="ru">${esc(stress(w.ru))}<i lang="fr">${esc(w.fr)}</i></span>`).join("")}</div></div>`:""}
  ${A(q.conseils).length?`<div><span class="lbl">Recommandations</span><ul class="list">${A(q.conseils).map(c=>`<li>${esc(c)}</li>`).join("")}</ul></div>`:""}</div>`;
}
function secQ(){
  const items=A(lvl().questions).map((q,i)=>`<article class="ex"><span class="n">${i+1}.</span><p class="kind">Question ouverte</p>
    <p class="src" lang="ru">${esc(q.ru)}</p><p class="fr-tr" id="tr-q${i}" hidden>${esc(q.fr)}</p>
    <div class="acts"><button class="btn ghost" data-act="tr" data-i="${i}">Voir la traduction</button><button class="btn" data-act="show" data-k="q${i}">${S.shown["q"+i]?"Masquer les réponses":"Voir des réponses possibles"}</button></div>
    <div id="res-q${i}">${qRes(i)}</div></article>`).join("");
  return `<section class="sheet" data-sec="questions"><h2>Questions ouvertes</h2><p class="lead">Prépare ta réponse dans ta tête, puis dis-la à voix haute en russe. Ensuite, compare avec des réponses possibles et les conseils pour bien répondre.</p>${items}</section>`;
}

/* ---------- vocabulaire ---------- */
function secVoc(){
  const cards=A(lvl().vocabulaire).map(w=>`<div class="vc"><button class="card" data-act="flip" aria-pressed="false" aria-label="${esc(plain(w.ru))} — retourner la carte">
    <span class="face" lang="ru"><span class="w">${esc(stress(w.ru))}</span><span class="hint" lang="fr">touche pour retourner</span></span>
    <span class="face back"><span class="t">${esc(w.fr)}</span>${T(w.ex_ru)?`<small lang="ru">${esc(w.ex_ru)}</small><small>${esc(w.ex_fr)}</small>`:""}</span></button></div>`).join("");
  return `<section class="sheet" data-sec="vocabulaire"><h2>Vocabulaire du jour</h2><p class="lead">Huit mots. L'accent tonique est marqué sur la voyelle à appuyer. Retourne les cartes, puis teste-toi.</p>
  <div class="vgrid">${cards}</div><div class="quiz" id="quiz">${quizHtml()}</div><div class="review" id="review">${reviewHtml()}</div></section>`;
}
function reviewHtml(){
  const rv=S.review.slice(-20).reverse();
  return `<h3>Mots à revoir</h3>${rv.length?`<div class="chips">${rv.map(w=>`<span class="chip" lang="ru">${esc(stress(w.ru))}<i lang="fr">${esc(w.fr)}</i></span>`).join("")}</div><p class="note">Les mots ratés au quiz arrivent ici et reviennent dans les quiz suivants jusqu'à ce que tu les réussisses (gardés dans ce navigateur).</p>`:`<p class="note">Aucun pour l'instant : les mots ratés au quiz apparaîtront ici.</p>`}`;
}
function quizHtml(){
  const q=S.quiz;
  if(!q)return `<h3>Quiz</h3><p class="note">Huit questions, dans les deux sens, avec les mots à revoir glissés dedans.</p><button class="btn" data-act="qstart">Lancer le quiz</button>`;
  if(q.i>=q.items.length)return `<h3>Résultat</h3><p class="qq"><span class="stamp ${q.score>=q.items.length*.7?"good":""}">${q.score}/${q.items.length}</span></p><p>${q.missed.length?`À revoir : <span lang="ru">${q.missed.map(w=>esc(stress(w.ru))).join(", ")}</span>`:"Sans faute, bravo !"}</p><div class="acts"><button class="btn" data-act="qstart">Recommencer</button></div>`;
  const it=q.items[q.i],ruQ=it.type==="ru";
  return `<p class="note">Question ${q.i+1} sur ${q.items.length} · ${ruQ?"Que veut dire ce mot ?":"Comment dit-on en russe ?"}</p><div class="bar"><i style="width:${q.i/q.items.length*100}%"></i></div>
  <p class="qq" ${ruQ?'lang="ru"':""}>${esc(ruQ?stress(it.w.ru):it.w.fr)}</p>
  <div class="opts">${it.opts.map((o,k)=>{let c="";if(q.picked!=null){if(o===it.ans)c="right";else if(k===q.picked)c="wrong"}
    return `<button class="opt ${c}" data-act="qpick" data-k="${k}" ${q.picked!=null?"disabled":""} ${ruQ?"":'lang="ru"'}>${esc(ruQ?o:stress(o))}</button>`}).join("")}</div>
  ${q.picked!=null?`<div class="acts"><button class="btn" data-act="qnext">${q.i+1<q.items.length?"Question suivante":"Voir le résultat"}</button></div>`:""}`;
}
function startQuiz(){
  const day=A(lvl().vocabulaire).filter(w=>T(w.ru)&&T(w.fr));
  const pool=[...day];Object.values(S.data.niveaux).forEach(n=>A(n.vocabulaire).forEach(w=>{if(T(w.ru)&&T(w.fr)&&!pool.some(p=>plain(p.ru)===plain(w.ru)))pool.push(w)}));
  const words=[...day];shuffle(S.review).filter(w=>!words.some(x=>plain(x.ru)===plain(w.ru))).slice(0,2).forEach(w=>words.push(w));
  const items=shuffle(words).map((w,i)=>{const type=i%2?"fr":"ru",f=type==="ru"?"fr":"ru";
    const wrong=shuffle(pool.filter(p=>plain(p.ru)!==plain(w.ru)&&p[f]!==w[f])).map(p=>p[f]).filter((v,j,a)=>a.indexOf(v)===j).slice(0,3);
    return{w,type,ans:w[f],opts:shuffle([w[f],...wrong])}});
  S.quiz={items,i:0,score:0,picked:null,missed:[],hit:[]};
}

/* ---------- page ---------- */
function setTab(t){if(!TABS.includes(t))t="bases";S.tab=t;
  document.querySelectorAll("[data-act=tab]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.t===t)));
  document.querySelectorAll("#main>[data-sec]").forEach(s=>s.hidden=s.dataset.sec!==t)}
function renderAll(){
  const main=$("#main");$("#tabs").hidden=!(S.level&&S.data&&lvl());renderCover();
  if(!S.level){main.innerHTML=`<section class="sheet"><h2>Quel est ton niveau ?</h2><p class="lead">Les phrases, les questions et le vocabulaire s'adaptent à ton niveau. Tu pourras le changer à tout moment juste sous le tableau.</p>
    <div class="choose">${LVINFO.map(([l,n,d])=>`<button class="lv" data-act="lvl" data-l="${l}"><strong>${l}</strong><span>${n}</span><small>${d}</small></button>`).join("")}</div></section>`;return}
  if(S.error){main.innerHTML=`<section class="sheet"><h2>Le cahier n'a pas pu s'ouvrir</h2><p class="lead">${esc(S.error)}</p><div class="acts"><button class="btn" data-act="reload">Réessayer</button></div></section>`;return}
  if(!S.data){main.innerHTML=`<section class="sheet"><div class="loading"><b>Минуточку…</b>Ouverture du cahier.</div></section>`;return}
  if(!lvl()){main.innerHTML=`<section class="sheet"><h2>Pas de série pour ce niveau</h2><p class="lead">La série de ce jour ne contient pas le niveau ${esc(S.level)}.</p></section>`;return}
  main.innerHTML=secBases()+secTrad()+secImg()+secQ()+secVoc();setTab(S.tab);
  const g=S.data.generated_at?new Date(S.data.generated_at):null;
  $("#foot").textContent=`Série préparée par Claude${g&&!isNaN(g)?` le ${g.toLocaleDateString("fr-FR",{day:"numeric",month:"long"})} à ${g.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}`:""}. Une nouvelle série arrive chaque matin.`;
}
async function load(){
  S.error=null;renderAll();
  try{
    const bust=`?d=${ymd(new Date())}-${Math.floor(Date.now()/36e5)}`;
    const [d,sc]=await Promise.all([fetch("data/latest.json"+bust,{cache:"no-cache"}),fetch("data/scenes.json"+bust)].map(p=>p.then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})));
    if(!d||typeof d!=="object"||!d.niveaux)throw new Error("format");
    S.data=d;S.scenes={};A(sc&&sc.scenes).forEach(s=>{if(s&&s.id)S.scenes[s.id]=s});
  }catch(e){S.error="La série du jour n'a pas pu être chargée. Vérifie ta connexion, puis réessaie."}
  loadDayState();renderAll();
}

/* ---------- actions ---------- */
function insert(ta,txt){if(!ta)return;const s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s;ta.setRangeText(txt,s,e,"end");ta.dispatchEvent(new Event("input",{bubbles:true}));ta.focus()}
const RES={t:i=>tradRes(i),q:i=>qRes(i),k:i=>casRes(i)};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="lvl"){S.level=b.dataset.l;LS.set("ru-level",S.level);loadDayState();renderAll()}
  else if(a==="tab"){if(location.hash!=="#"+b.dataset.t)location.hash=b.dataset.t;else setTab(b.dataset.t)}
  else if(a==="reload")load();
  else if(a==="show"){const k=b.dataset.k;S.shown[k]=!S.shown[k];saveShown();
    const box=$("#res-"+k);if(k==="i")box.innerHTML=imgRes();else box.innerHTML=RES[k[0]](Number(k.slice(1)));
    b.textContent=k==="i"?(S.shown[k]?"Masquer la description modèle":"Voir une description modèle"):k[0]==="q"?(S.shown[k]?"Masquer les réponses":"Voir des réponses possibles"):(S.shown[k]?"Masquer la réponse":"Voir la réponse")}
  else if(a==="cell"){const k=`c${b.dataset.i}-${b.dataset.j}`;S.shown[k]=!S.shown[k];saveShown();$("#b-c"+b.dataset.i).outerHTML=conjArt(Number(b.dataset.i))}
  else if(a==="conjall"){const i=Number(b.dataset.i),on=!conjAll(i);PRON.forEach((_,j)=>S.shown[`c${i}-${j}`]=on);saveShown();$("#b-c"+i).outerHTML=conjArt(i)}
  else if(a==="hole"){const k="h"+b.dataset.n;S.shown[k]=!S.shown[k];saveShown();$("#b-trous").outerHTML=trousArt()}
  else if(a==="holes"){const h=A((BS().trous||{}).trous),on=!h.every((_,n)=>S.shown["h"+(n+1)]);h.forEach((_,n)=>S.shown["h"+(n+1)]=on);saveShown();$("#b-trous").outerHTML=trousArt()}
  else if(a==="htr"){S.shown.htr=!S.shown.htr;saveShown();$("#b-trous").outerHTML=trousArt()}
  else if(a==="tr"){const p=$("#tr-q"+b.dataset.i);p.hidden=!p.hidden;b.textContent=p.hidden?"Voir la traduction":"Masquer la traduction"}
  else if(a==="ins"){const ta=$("#ta-i");const v=ta.value;insert(ta,(v&&!/\s$/.test(v)?" ":"")+b.dataset.w)}
  else if(a==="flip")b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true"));
  else if(a==="qstart"){startQuiz();$("#quiz").innerHTML=quizHtml()}
  else if(a==="qpick"){const q=S.quiz,it=q.items[q.i];q.picked=Number(b.dataset.k);if(it.opts[q.picked]===it.ans){q.score++;q.hit.push(it.w)}else q.missed.push(it.w);$("#quiz").innerHTML=quizHtml()}
  else if(a==="qnext"){const q=S.quiz;q.i++;q.picked=null;
    if(q.i>=q.items.length){const hit=new Set(q.hit.map(w=>plain(w.ru)));S.review=S.review.filter(w=>!hit.has(plain(w.ru)));
      q.missed.forEach(w=>{if(!S.review.some(x=>plain(x.ru)===plain(w.ru)))S.review.push({ru:w.ru,fr:w.fr})});S.review=S.review.slice(-40);LS.set("ru-review",S.review);$("#review").innerHTML=reviewHtml()}
    $("#quiz").innerHTML=quizHtml()}
  else if(a==="kb"){const kb=$("#kb");kb.hidden=!kb.hidden;b.setAttribute("aria-expanded",String(!kb.hidden));b.textContent=kb.hidden?"Клавиатура":"Fermer le clavier"}
  else if(a==="key"){const ta=S.lastTa&&document.body.contains(S.lastTa)?S.lastTa:null;if(!ta){$("#kb-hint").textContent="Clique d'abord dans une zone de réponse.";return}
    const c=b.dataset.c;
    if(c==="⌫"){const s=ta.selectionStart,en=ta.selectionEnd;if(s!==en)ta.setRangeText("",s,en,"end");else if(s>0)ta.setRangeText("",s-1,s,"end");ta.dispatchEvent(new Event("input",{bubbles:true}));ta.focus()}
    else if(c==="⇧"){kbUpper=!kbUpper;buildKb()}
    else{insert(ta,c==="␣"?" ":c);if(kbUpper&&/\p{L}/u.test(c)){kbUpper=false;buildKb()}}}
});
document.addEventListener("input",e=>{const t=e.target;if(t.matches&&t.matches("textarea[data-k]")){S.drafts[t.dataset.k]=t.value;saveDrafts()}});
document.addEventListener("focusin",e=>{if(e.target.matches&&e.target.matches("textarea[data-k]")){S.lastTa=e.target;$("#kb-hint").textContent="Le texte s'ajoute là où se trouve ton curseur."}});
$("#kb").addEventListener("pointerdown",e=>{if(e.target.closest("button"))e.preventDefault()});
addEventListener("hashchange",()=>setTab(location.hash.slice(1)));
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&S.data&&S.data.date!==ymd(new Date()))load()});

let kbUpper=false;
function buildKb(){const R=["йцукенгшщзхъ","фывапролджэё","ячсмитьбю.,?"];
  const k=c=>`<button data-act="key" data-c="${c}" lang="ru">${c}</button>`;
  $("#kb-rows").innerHTML=R.map(r=>`<div class="r">${[...(kbUpper?r.toUpperCase():r)].map(k).join("")}</div>`).join("")+
  `<div class="r"><button class="wide ${kbUpper?"act":""}" data-act="key" data-c="⇧" aria-label="Majuscule">Maj</button><button class="wide" data-act="key" data-c="!">!</button><button class="sp" data-act="key" data-c="␣">espace</button><button class="wide" data-act="key" data-c="-">-</button><button class="wide" data-act="key" data-c="⌫" aria-label="Effacer">effacer</button></div>`}
buildKb();

/* ---------- arrivée et retour : comme La Veille, en passant par le noir ---------- */
const veil=$("#veil"),reduced=matchMedia("(prefers-reduced-motion: reduce)");
setTimeout(()=>document.documentElement.classList.remove("js-arrive"),1300);
$("#back").addEventListener("click",ev=>{
  if(reduced.matches||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;ev.preventDefault();const href=ev.currentTarget.href;
  document.documentElement.classList.remove("js-arrive");
  const a=veil.animate([{opacity:0},{opacity:1}],{duration:380,easing:"ease-in",fill:"forwards"});
  a.finished.then(()=>{location.href=href},()=>{location.href=href});
});
addEventListener("pageshow",ev=>{if(ev.persisted)veil.getAnimations().forEach(x=>x.cancel())});

load();
}
