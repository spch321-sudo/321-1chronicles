/* mem321.en.js — 由 assemble_en.py 產生（題庫：bank/321-1chronicles.json ＋ mem_en_code.js）。請勿手改；要改題庫改 JSON、要改程式改 mem_en_code.js，再重新組裝。 */
const MEM_BOOK = "1 Chronicles", MEM_REF = "1 Chronicles", MEM_ABBR = [], MEM_UNIT = "Chapter", MEM_APP = "321 1 Chronicles Study Notes";
const MEM_BANK = {
  1: { ask: ["In the line from Shem, who comes right after Terah, and what is he also called?", 27, 27], cloze: ["Abram", "Abraham"],
       keys: [["Ancestors", "From Adam and Seth, generation by generation, the record runs down to Noah", "1:1–4"], ["Divided", "Peleg’s name records that in his days the earth was divided; the nations branch out from the three sons", "1:5–23"], ["Kings", "From Shem to Abram, and then the kings and chiefs of the land of Edom", "1:24–54"]],
       pic: "A long rope with name tags tied along it, one after another; the rope begins with a man made of clay and ends in the hand of an old man holding a tent peg." },
  2: { ask: ["Among the sons of Jesse, who is the last one listed?", 15, 15], cloze: ["Reuben", "Asher"],
       keys: [["Sons", "The twelve sons of Israel, written down name by name", "2:1–2"], ["Sin", "Er was wicked in the LORD’s sight, and Achar committed a trespass in the devoted thing", "2:3–8"], ["King", "The line of the tribe of Judah is traced down to Jesse, and to David the seventh son", "2:9–15"]],
       pic: "Twelve people stand in a circle, and two of their name tags have a crack in them; outside the circle a road leads to the youngest one, with a point of light over his head." },
  3: { ask: ["How long did David reign in Hebron, and how long in Jerusalem?", 4, 4], cloze: ["Jeconiah", "Shealtiel"],
       keys: [["Sons", "The sons born to David in Hebron and in Jerusalem", "3:1–9"], ["Kings", "Beginning with Solomon, the names of the kings of Judah one by one", "3:10–16"], ["Exile", "Jeconiah is taken captive, yet the genealogy keeps on being written", "3:17–24"]],
       pic: "The trunk of an old tree has been cut down, yet a tender shoot grows out of the stump, and small name tags hang from it one by one." },
  4: { ask: ["How did God respond to the prayer of Jabez?", 10, 10], cloze: ["enlarge my border", "your hand be with me"],
       keys: [["Pain", "His mother named him Jabez, saying, “Because I bore him with sorrow”", "4:9"], ["Ask", "He calls on the God of Israel and asks for blessing, for God’s hand to be with him, and to be kept from evil", "4:10"], ["Granted", "God granted him that which he requested", "4:10"]],
       pic: "A teardrop is drawn on a child’s name tag; the child lifts his face, and in front of him a great hand lies open, with a wide pasture in its palm." },
  5: { ask: ["What did they do in the battle, so that God answered them?", 20, 20], cloze: ["cried to God", "trust"],
       keys: [["Birthright", "The birthright went to Joseph, yet the prince came from Judah", "5:1–2"], ["Cry out", "They cried to God in the battle and put their trust in him, and he answered them", "5:18–22"], ["Exile", "They trespassed against the God of their fathers, and they were carried away by Assyria", "5:23–26"]],
       pic: "A raised hand is drawn on a shield; behind the shield is a small company, and the sky above them breaks open with a shaft of light; on a road to the other side, someone walks away with his back to the light." },
  6: { ask: ["After the ark came to rest, what did David set men over in the LORD’s house?", 31, 31], cloze: ["service of song", "order"],
       keys: [["Levi", "The three sons of Levi: Gershon, Kohath, and Merari", "6:1–30"], ["Song", "After the ark came to rest, David set men over the service of song", "6:31–48"], ["Cities", "The children of Israel gave the Levites these cities with their pasture lands", "6:54–81"]],
       pic: "In front of a tabernacle a group of people stand in two rows with instruments in their hands; on the ground beside them lies a map, and next to every city on it is a small harp." },
  7: { ask: ["Ephraim mourned many days for his two sons. Who came to comfort him?", 22, 22], cloze: ["mourned", "comfort"],
       keys: [["Warriors", "The mighty men of valor of Issachar, Benjamin, Asher, and the other tribes", "7:1–40"], ["Mourn", "Ephraim mourned many days for his two sons", "7:20–22"], ["Comfort", "His brothers came to comfort him", "7:22"]],
       pic: "A white-haired old man sits in his doorway with two empty chairs in front of him; someone beside him gently lays a hand on his shoulder." },
  8: { ask: ["Where did these chief men, the heads of fathers’ households, live?", 28, 28], cloze: ["chief men", "Jerusalem"],
       keys: [["Benjamin", "Benjamin’s firstborn was Bela, and after him the generations are recorded one by one", "8:1–27"], ["Saul", "Ner became the father of Kish, Kish became the father of Saul, and Saul became the father of Jonathan", "8:33–34"], ["Bow", "The sons of Ulam were mighty men of valor, archers", "8:38–40"]],
       pic: "A tree with the name Benjamin written beside its roots; on the tree one branch bears a small bow." },
  9: { ask: ["The singers were employed in their work day and night. What were they free from?", 33, 33], cloze: ["other service", "day and night"],
       keys: [["Exile", "Judah was carried away captive to Babylon for their disobedience", "9:1"], ["Return", "Those who came back from Babylon lived in their own cities", "9:2–9"], ["Gate", "Gatekeepers, keepers of the vessels, and singers: each has his own duty", "9:17–34"]],
       pic: "The gate of a temple stands wide open, and at it stands a gatekeeper with a large key in his hand; singing comes from inside the temple, and in the singing there is lamplight that does not go out day or night." },
  10: { ask: ["Whom did Saul not inquire of, so that the kingdom was turned over to David?", 14, 14], cloze: ["inquire of the LORD", "David the son of Jesse"],
       keys: [["Defeat", "Israel is defeated by the Philistines on Mount Gilboa", "10:1–12"], ["Inquire", "Saul didn’t inquire of the LORD, but asked counsel of one who had a familiar spirit", "10:13–14"], ["Turned", "The LORD turned the kingdom over to David the son of Jesse", "10:14"]],
       pic: "A crown slips from one hand; beside it is a door no one has knocked on, marked with the word “Inquire,” and another hand is reaching over to catch the crown." },
  11: { ask: ["Why did David grow greater and greater?", 9, 9], cloze: ["greater and greater", "with him"],
       keys: [["King", "All Israel comes to Hebron and anoints David king over Israel", "11:1–3"], ["City", "David takes the stronghold of Zion, and that stronghold is called David’s city", "11:4–9"], ["Water", "Three mighty men risk their lives to draw water, but David pours it out to the LORD", "11:15–19"]],
       pic: "Beside a well, three men’s hands hold up a cup of water, and a crown is reflected on its surface; no one drinks from the cup, and it is set gently on a stone altar." },
  12: { ask: ["What did Amasai wish for David, and for those who help him?", 18, 18], cloze: ["Peace", "your God helps you"],
       keys: [["Warriors", "The mighty men who come over to David are skilled with bow, stones, and shield", "12:1–15"], ["Spirit", "The Spirit comes on Amasai, and he declares that they belong to David", "12:16–22"], ["Heart", "They all come to Hebron with a perfect heart to make David king", "12:23–40"]],
       pic: "People walk from every direction toward a stronghold, each carrying something different in his hands; in the chest of the one at the very front burns a small flame." },
  13: { ask: ["David said, “Let’s bring the ark of our God back to us again.” What had they not done in the days of Saul?", 3, 3], cloze: ["ark", "seek it"],
       keys: [["Seek", "David wants to bring the ark back, because they didn’t seek it in the days of Saul", "13:1–4"], ["Cart", "They set the ark on a new cart and play before God with all their might", "13:5–8"], ["Blessed", "The ark stays in the house of Obed-Edom three months, and the LORD blesses his house", "13:9–14"]],
       pic: "A new cart carries a golden chest, and the people around it sing and dance; in front of the cart there is a sign to stop, and a small house by the roadside has its lamp lit." },
  14: { ask: ["David did as God commanded him and attacked the army of the Philistines. From where to where?", 16, 16], cloze: ["as God commanded him", "Gibeon"],
       keys: [["Inquire", "David inquires of God: Shall I go up against the Philistines?", "14:8–11"], ["Turn", "The second time God says: turn away from them, and come on them opposite the mulberry trees", "14:13–14"], ["Sound", "When you hear the sound of marching in the tops of the mulberry trees, go out to battle", "14:15–17"]],
       pic: "A mulberry tree, with the wind passing through its top; the man under the tree turns his ear to listen, one hand cupped beside it, waiting for a signal." },
  15: { ask: ["With what did the children of the Levites bear God’s ark on their shoulders?", 15, 15], cloze: ["poles", "Moses"],
       keys: [["Sanctify", "The priests and the Levites sanctify themselves to bring up the ark of the LORD", "15:11–14"], ["Poles", "The children of the Levites bear the ark on their shoulders with its poles, as Moses commanded according to the LORD’s word", "15:2, 15"], ["Dance", "All Israel brings up the ark with shouting and King David dances and plays, but Michal despises him", "15:25–29"]],
       pic: "A pair of poles rests steadily on shoulders, and the chest they carry is covered with a golden cloth; beside it a man is dancing, and at a window there is another face, with no smile on it." },
  16: { ask: ["Why should we give thanks to the LORD?", 34, 34], cloze: ["give thanks", "loving kindness"],
       keys: [["Tent", "The ark is set in the tent that David pitched for it, and burnt offerings and peace offerings are offered", "16:1–6"], ["Song", "David praises in song: give thanks, sing, make his deeds known", "16:7–33"], ["Good", "For he is good, for his loving kindness endures forever", "16:34–36"]],
       pic: "A small tent with a lamp shining inside; outside the tent a crowd lift their hands and sing, and the song flows like a river toward the hills on every side." },
  17: { ask: ["What did God promise to do for David?", 10, 10], cloze: ["I tell you", "build you a house"],
       keys: [["Sheep", "God took David from the sheep pen and made him prince over Israel", "17:7–8"], ["House", "God promises to build David a house and to establish his throne", "17:10–12"], ["Son", "I will be his father, and he will be my son", "17:13–14"]],
       pic: "A shepherd with a staff in his hand stands at the gate of the sheep pen; from the sky the shadow of a house comes down and settles gently on him." },
  18: { ask: ["Wherever David went, what did the LORD do for him?", 6, 6], cloze: ["victory", "wherever he went"],
       keys: [["Victory", "David defeats the Philistines and Moab, and the LORD gives him victory", "18:1–6"], ["Tribute", "The Moabites and the Syrians become servants to David and bring tribute", "18:2, 6"], ["Bronze", "He takes very much bronze, with which Solomon later makes the bronze sea and the pillars", "18:8"]],
       pic: "A mountain is drawn on the banner in a warrior’s hand; at the foot of the mountain a heap of metal gleams with the color of bronze, waiting to be made into a great basin." },
  19: { ask: ["What did Joab tell Abishai that they should all be?", 13, 13], cloze: ["courageous", "strong"],
       keys: [["Kindness", "David wants to show kindness to Hanun, as Nahash had shown kindness to him", "19:1–2"], ["Insult", "Hanun takes David’s servants and shaves them", "19:3–5"], ["Strong", "Joab says: let’s be strong; may the LORD do that which seems good to him", "19:10–13"]],
       pic: "A messenger whose garment has been cut off at the middle walks down the road with his head bowed; on the other side two commanders stand back to back, both facing forward." },
  20: { ask: ["At the time when kings go out, where did David stay?", 1, 1], cloze: ["stayed", "Jerusalem"],
       keys: [["Stayed", "At the time when kings go out, David stayed at Jerusalem", "20:1"], ["Crown", "Rabbah is overthrown, and the crown of their king is set on David’s head", "20:2"], ["Defeated", "The sons of the giant in Gath all fell by the hand of David and of his servants", "20:4–8"]],
       pic: "An empty seat on the battlefield, with a crown resting on it; by a window a man watches smoke rising in the distance." },
  21: { ask: ["What did David say he would not offer to the LORD?", 24, 24], cloze: ["burnt offering", "costs me nothing"],
       keys: [["Count", "Satan moves David to number Israel, and the command is abominable to Joab", "21:1–6"], ["Mercy", "David says: let me fall into the hand of the LORD, for his mercies are very great", "21:7–17"], ["Price", "David buys the threshing floor from Ornan for the full price, builds an altar, and offers sacrifices", "21:18–30"]],
       pic: "A threshing floor with a newly built altar at its center; one hand holds out a bag of silver, another hand pushes it back, and it is held out again." },
  22: { ask: ["What did David command the princes to do now?", 19, 19], cloze: ["set your heart", "follow"],
       keys: [["Prepare", "Before his death David prepares abundant materials for the house", "22:1–5"], ["Peace", "God says Solomon will be a man of peace, and his very name means peace", "22:6–10"], ["Follow", "David charges the princes to set their heart and soul to follow the LORD", "22:17–19"]],
       pic: "An old man carries an armful of stones and timber and lays it gently at the feet of a young man; behind the young man is the shadow of a house not yet built." },
  23: { ask: ["What were the Levites to stand and do every morning and evening?", 30, 30], cloze: ["every morning", "thank and praise"],
       keys: [["Counted", "The Levites from thirty years old and upward are counted: thirty-eight thousand in all", "23:1–5"], ["Divisions", "The Levites, the sons of Gershon, Kohath, and Merari, are put into divisions", "23:6–23"], ["Praise", "To stand every morning and evening to thank and praise the LORD", "23:24–32"]],
       pic: "The sun has just risen, and a row of people stand in the temple court, lifting their hands and singing; when the sun goes down, the same row of people stand in the same place again." },
  24: { ask: ["When the lots were cast, how were the households of the chief treated compared with those of his younger brother?", 31, 31], cloze: ["chief", "even as"],
       keys: [["Lots", "The divisions of the priests are set by casting lots", "24:1–19"], ["Divisions", "Twenty-four divisions, to come into the LORD’s house and do their service", "24:19"], ["Alike", "The chief and his younger brother are treated alike", "24:20–31"]],
       pic: "A box holds many small lots; an old man and a young man reach in at the same moment, and each draws one out." },
  25: { ask: ["How many in all were skillful in singing to the LORD?", 7, 7], cloze: ["giving thanks", "harp"],
       keys: [["Harps", "The sons of Asaph, Heman, and Jeduthun play harps, stringed instruments, and cymbals", "25:1–6"], ["Teachers", "Teacher and student alike are instructed in singing to the LORD", "25:7–8"], ["Lots", "Twenty-four divisions, each cast by lot, with twelve in each", "25:9–31"]],
       pic: "A white-haired teacher and a boy sit side by side on the same bench, each with a harp in his hands." },
  26: { ask: ["Small and great alike, how were they assigned to every gate, according to their fathers’ houses?", 13, 13], cloze: ["cast lots", "the small as well as the great"],
       keys: [["Gates", "The divisions of the doorkeepers: every gate, east, west, north, and south, has its men", "26:1–19"], ["Blessed", "God blessed Obed-Edom, and he had eight sons", "26:4–8"], ["Treasuries", "Those in charge of the treasuries guard the dedicated things", "26:20–28"]],
       pic: "Four great gates, east, west, north, and south, with a doorkeeper standing at each; inside the gates is a storehouse, and in the storehouse a chest marked with the word “Holy.”" },
  27: { ask: ["The LORD had said he would increase Israel like what?", 23, 23], cloze: ["increase", "stars of the sky"],
       keys: [["Divisions", "The army is in twelve divisions, one for each month, with twenty-four thousand in each", "27:1–15"], ["Stars", "Those twenty years old and under are not counted, for the LORD had said he would increase Israel like the stars of the sky", "27:23–24"], ["Commander", "The stewards of the king’s household and his counselors; Joab is the captain of the king’s army", "27:25–34"]],
       pic: "A scribe lays down his pen; the night sky before him is full of stars, too many to count one by one, and on his bamboo slip is written a single word: “Thanks.”" },
  28: { ask: ["David said to Solomon: whom are you to know, and serve with a perfect heart and a willing mind?", 9, 9], cloze: ["perfect heart", "seek him"],
       keys: [["Know", "Know the God of your father, and serve him with a perfect heart and with a willing mind", "28:9"], ["Pattern", "All the works of this pattern were made known in writing from the LORD’s hand", "28:11–19"], ["Strong", "Be strong and courageous, and do it; the LORD will not forsake you", "28:10, 20"]],
       pic: "An old man places a roll of plans in a young man’s hands, and the lines on the plans are shining; with his other hand the young man holds his father’s hand." },
  29: { ask: ["David said that all things come from whom? And what have we given him?", 14, 14], cloze: ["all things come from you", "of your own"],
       keys: [["Giving", "The princes and the people offer willingly with a perfect heart, and David rejoices with great joy", "29:1–9"], ["Thanks", "David blesses the LORD: all things come from you", "29:10–14"], ["Strangers", "Before you we are strangers and foreigners", "29:15–20"]],
       pic: "A great heap of gold, silver, and precious stones is piled in a chest with no lid; the people lift their hands toward the sky, every palm empty, and on the chest is written: From you." }
};
const MEM_TIPS = [
  ["Close the book and recall", "Recalling a lesson once with the book closed does more than reading it ten times. It is fine if nothing comes: that moment of straining to remember is the memory taking root."],
  ["Come back after a few days", "We forget fastest in the first day or two after reading. Pull it back just before it slips away and it stays much longer — which is why the reviews come 1, 3, 7, 21 and 60 days apart."],
  ["Less is more", "Take away just one key verse and three keys from each chapter. What you can hold is what you can carry."],
  ["Add a picture", "Words plus a picture give memory one more handle. Call up the picture, and the verse comes back with it."],
  ["Connect it to yourself", "Ask, “What does this have to do with me?” What touches your own life, the heart keeps without being told."],
  ["Tell one person", "You have really understood something when you can tell it to someone else. And the one doing the telling remembers it best."],
  ["Thirty seconds before sleep", "Run the key verse through your mind as you go to bed; while you sleep, your brain files it away for you."]
];

/* 321 Bible Study Notes · Keep it in your heart (mem321.en.js — English edition of mem321.js)
   通用程式：不含題庫、不寫死書卷名。上方開頭由 assemble_en.py 產生：
     MEM_BOOK（書名）、MEM_REF（引用經節時的書名，例：Psalm）、MEM_ABBR（金句出處裡出現的書名簡稱）、
     MEM_UNIT（Chapter／Psalm）、MEM_APP（App 名稱）、MEM_BANK（題庫）、MEM_TIPS（七個要訣）。
   進度存在 S.mem（cards／ch／streak），資料結構與卡片代號（n.v n.r n.k n.w n.qN）和中文版 mem321.js 相同。
   與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak、D。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* after the Nth good answer, come back in this many days */
const MEM_MAX = 12;                         /* cards per day — about three minutes */
const MEM_U = String(MEM_UNIT).toLowerCase();

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memPl(n, one, many){ return n + ' ' + (n === 1 ? one : many); }
function memRef(n){   /* "Phil 1:21" / "Ps 1:2--3" → "Philippians 1:21" / "Psalm 1:2–3" */
  let r = String(meta(n).mv.r).replace(/(\d+)--(\d+)/g, function(m, a, b){ return a === b ? a : a + '\u2013' + b; }).trim();
  const ab = [MEM_BOOK].concat(MEM_ABBR || []).sort((a, b) => b.length - a.length);
  for (let i = 0; i < ab.length; i++){ if (r.indexOf(ab[i] + ' ') === 0){ r = MEM_REF + r.slice(ab[i].length); break; } }
  return r;
}
function memAskRef(n){ const k = MEM_BANK[n].ask; return MEM_REF + ' ' + n + ':' + k[1] + (k[2] > k[1] ? '\u2013' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(' '); }   /* the answer is the Bible text itself, never a paraphrase */
function memAskHtml(n){ return `<p style="margin:0">\u201C${esc(memAskTxt(n))}\u201D</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){   /* recall questions come from PHP_ASSESS when the page has an English one; otherwise there are simply none */
  try { const q = (typeof PHP_ASSESS !== 'undefined' && PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; return q.map(x => (x && !/[\u3400-\u9fff]/.test(String(x.q))) ? x : null); } catch(e){ return []; }
}
function memBlank(n){   /* each cloze phrase → a private-use placeholder, so a later phrase can never match inside an earlier one */
  let t = meta(n).mv.t;
  (MEM_BANK[n].cloze || []).forEach((w, i) => { const k = t.indexOf(w); if (k >= 0) t = t.slice(0, k) + String.fromCharCode(0xE000 + i) + t.slice(k + w.length); });
  return t;
}
function memGap(w){ const g = String(w).replace(/[^\s]/g, '_'); return g.length < 3 ? '___' : g; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = i < 0 ? '' : ref.slice(0, i), cv = ref.slice(i + 1), cz = MEM_BANK[n].cloze || [];   /* the reference is part of what we memorise: it is blanked too */
  return esc(memBlank(n)).replace(/[\uE000-\uE00F]/g, c => { const w = esc(cz[c.charCodeAt(0) - 0xE000]); return open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${memGap(w)}</span>`; })
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">__:__</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">These are the words of ${esc(b.who)}, not God\u2019s own words \u2014 we memorise them to practise the verse itself.</p>` : ''; }

/* ---------- cards ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => { if (q) a.push('q' + i); }); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = String(id).split('.'), n = +p[0], k = p[1], b = MEM_BANK[n]; if (!b || !k) return null;
  const m = meta(n); if (!m || !m.mv) return null;
  if (k === 'v') return { n, kind:'self', tag:'Key verse', q:`What is the key verse of ${MEM_UNIT} ${n}? Say it from memory, reference included.`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'Reference', q:`\u201C${m.mv.t}\u201D \u2014 which book, chapter and verse is this?`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'Three keys', q:`What are the three keys for ${MEM_UNIT} ${n}, and what does each one stand for?`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'Recall the text', q:b.ask[0] + ' (' + MEM_UNIT + ' ' + n + ')', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'Recall question', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('Added to your review \u2014 it starts tomorrow'); render();
}
function memRate(id, g){   /* g: 2 got it, 1 hazy, 0 forgot.（中文版叫 memGrade；英文頁主程式自己有一個 memGrade(n, ok) 給舊的金句複習用，這裡改名以免蓋掉它） */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- the Memory tab of each chapter ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* a few words blanked → (Show answer) whole verse → (Cover it all again) whole verse covered → (Show answer) … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = 'Show answer'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = 'Cover it all again'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* tap the verse: cover it / bring it back */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + ' ' + memRef(n) + '.', 'Key verse'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `${MEM_REF} ${n} \u2014 ${m.t}\n\u201C${m.mv.t}\u201D (${memRef(n)})\nThree keys: ${b.keys.map(x => x[0] + ' \u2014 ' + x[1]).join('; ')}\n`;
  if (st.rec.trim()) t += `What I received: ${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `Doing it today: when ${st.when.trim() || '___'}, I will ${st.act.trim() || '___'}.\n`;
  t += '\u2014 ' + MEM_APP;
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Copied \u2014 paste it to the person you want to tell'); return; } catch(e){}
  prompt('Copy the text below', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">Ready \u2014 show the answer</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">1 \u00B7 One verse to take with you</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">Tap the verse to cover it, reference and all, and try to say it from memory. Tap again to bring it back.</p>
    <p class="muted" style="margin:0 0 6px">A few words and the reference are blanked out below. Fill them in silently, then check:</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">Show answer</button><button class="btn" onclick="memSay(${n})">\uD83D\uDD0A Hear the verse</button></div>${memWho(n)}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">2 \u00B7 Three keys</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join('<span class="muted"> \u00B7 </span>')}</p>
    <p class="muted" style="margin:0 0 4px">Recall what each one stands for before you open it. Tap an answer to cover it again.</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${esc(x[0])}</b> \u2014 what is it?</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">3 \u00B7 One picture</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">Close your eyes and look at this picture once in your mind.</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">4 \u00B7 Close the book and recall</p><p class="muted" style="margin:0 0 4px">Without looking back at the lesson, say your answer first (out loud is even better), then check. It\u2019s fine if nothing comes.</p>
    <p class="muted sm" style="margin:0 0 4px">Once you have seen an answer, tap it to cover it, think it over and say it; tap again to check yourself.</p>
    ${ask('1. ' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2. In your own words: what is the one most important thing in this ' + MEM_U + '?', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3. What is this ' + MEM_U + ' asking me to do this week?', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">5 \u00B7 God\u2019s word to me</p><p class="muted" style="margin:0 0 8px">What did God say to me in this ${MEM_U}? One sentence is enough.</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="The biggest thing I received from this ${MEM_U} is\u2026">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">6 \u00B7 Do it today</p><p class="muted" style="margin:0 0 8px">Name the time and the place, and it becomes much easier to do.</p>
    <p style="margin:0 0 6px">Today, when</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="e.g. dinner is over; the meeting is about to start" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">I will</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="e.g. say one word of thanks to my wife" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">7 \u00B7 Tell one person</p><p class="muted" style="margin:0 0 10px">Pass the key verse, the three keys and what you received on to your \u201C2\u201D (your spiritual companion) or your home group. Say it once, and you are the one who remembers it best.</p>
    <button class="btn" onclick="memShare(${n})">Share this ${MEM_U}</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">8 \u00B7 Come back to it in a few days</p>`
    + (st.on ? `<p style="margin:0 0 10px">\u2713 This ${MEM_U} is in your review. Cards that fall due appear under \u201CToday\u2019s review\u201D on the home page.</p><button class="btn" onclick="go('today')">Back to home</button>`
             : `<p style="margin:0 0 10px">Add this ${MEM_U} to \u201CToday\u2019s review\u201D: you recall it once tomorrow, then on day 3, day 7, day 21 and two months on \u2014 about three minutes each time.</p><button class="btn pri" onclick="memOn(${n})">Add to daily review</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">Thirty seconds before sleep: tonight, run the key verse through your mind once.</p></div>`;
  h += `<details class="card mem-c"><summary><b>Why does this make it stick? Seven tips</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}. ${esc(t[0])}</b><br><span class="muted">${esc(t[1])}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">Method only loosens the soil and waters it; it is the Holy Spirit who makes the truth take root and bear fruit. \u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p></details>`;
  return h + '</div>';
}
/* the summary card at the end of the Lesson tab */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">Keep it in your heart</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">Tap the verse to cover or show it, reference included</p>
    <p style="margin:0 0 12px">Three keys: ${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join(' \u00B7 ')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">Do the memory practice</button>
    <p class="muted sm" style="margin:10px 0 0">Before you go: closing the lesson and recalling it once keeps it longer than reading it again.</p></div>`;
}
/* "Today's review" on the home page */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length, eb = '<p class="eyebrow">Today\u2019s review</p>';
  const last = MEM_BANK[S.last] ? S.last : +Object.keys(MEM_BANK)[0];
  if (!total) return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px">What we read, we soon forget. When you finish a ${MEM_U}, do the practice on its Memory tab and add it to your review \u2014 step by step the truth is stored in your heart.</p><button class="btn" onclick="go('course',${last},'mem')">Memory practice for ${MEM_UNIT} ${last}</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0, skt = sk ? ` ${memPl(sk, 'day', 'days')} in a row.` : '';
  if (due){ const k = Math.min(due, MEM_MAX); return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px"><b class="mem-key">${k}</b> ${k === 1 ? 'card is' : 'cards are'} due today \u2014 about three minutes.${skt}</p><button class="btn pri" onclick="memOpen()">Start the review</button></div>`; }
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home">${eb}<p style="margin:0">${memDoneToday() ? '\u2713 Today\u2019s review is done.' : 'No cards are due today.'}${skt}${nx ? ` Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : ''}</p></div>`;
}

/* ---------- the review screen (an overlay on top of everything) ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('No cards are due today'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* mix the chapters */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>Today\u2019s review \u00A0 ${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body"><p class="eyebrow">${MEM_UNIT} ${c.n} \u00B7 ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* shuffle the options so that "the second one" is never the thing remembered */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">Answer in your mind (or out loud) first, then check.</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">Show answer</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>How well did you remember it?</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">Forgot</button><button class="btn" onclick="memAns(1)">Hazy</button><button class="btn pri" onclick="memAns(2)">Got it</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? 'That\u2019s right.' : 'Take it in once more:'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">Next card</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* a forgotten card comes round once more at the end of this session (not scored twice) */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>Today\u2019s review</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">\u2713</p><p class="mem-ques">Today\u2019s review is done</p>
    <p>You remembered ${MEM_ST.ok} of ${memPl(MEM_ST.all, 'card', 'cards')}.${r.streak.n > 1 ? ` ${r.streak.n} days in a row.` : ''}</p>
    <p class="muted">${left ? `${memPl(left, 'more card is', 'more cards are')} due \u2014 they can wait until tomorrow.` : (nx ? `Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : '')}</p>
    <p class="muted" style="margin:22px 0">\u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p>
    <button class="btn pri mem-wide" onclick="memClose()">Done</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.65;overflow-wrap:break-word}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.55;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:4px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:23px;line-height:1.4;margin:0 0 8px}.mem-key{color:var(--pine);font-size:1.08em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px;white-space:normal;max-width:100%;text-align:left}.mem-top .btn{white-space:nowrap;flex:none}.mem-top span{min-width:0}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.65;overflow-wrap:break-word}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.5;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px;text-align:center!important}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px;text-align:center!important}`;
  document.head.appendChild(st);
  /* this file loads after the main script: the home page has already been drawn once, so draw it again to let "Today's review" appear */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習。
   英文頁與中文頁的 S 是分開存的、但 eco321.due 用同一個卷代號：英文頁有卡片才寫入；沒有卡片時，只清掉「自己上次寫的」，不去刪中文頁寫的。 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'), mk = 'eco321.due.en.' + id; if (n){ o[id] = by; localStorage.setItem(mk, '1'); } else if (localStorage.getItem(mk)){ delete o[id]; localStorage.removeItem(mk); } else return; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
