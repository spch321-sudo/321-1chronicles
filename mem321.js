/* 321聖經講義 · 記在心裡（mem321.js，歷代志上）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["他拉生了誰？這人又叫甚麼名字？",27,27], cloze: ["亞伯蘭","亞伯拉罕"],
       keys: [["祖","從亞當生塞特，一代一代記到挪亞","1:1–4"],["分","法勒的名字記著那時人就分地居住，列國從三個兒子分出","1:5–23"],["王","從閃到亞伯蘭，又記以東地的君王與族長","1:24–54"]],
       pic: "一條長長的繩子，繩子上綁著一個個名牌；繩子的開頭是一個泥土做的人，結尾落在一位拿著帳棚釘的老人手裡。" },
  2: { ask: ["耶西的兒子中，最後記的一位是誰？",15,15], cloze: ["呂便","亞設"],
       keys: [["子","以色列的十二個兒子，一個一個記下名字","2:1–2"],["罪","珥在耶和華眼中為惡，亞干在當滅的物上犯了罪","2:3–8"],["王","猶大支派這一條線，記到耶西，並第七子大衛","2:9–15"]],
       pic: "十二個人排成一圈，其中兩個人的名牌上有一道裂痕；圈子外面一條路，通向最小的那一位，頭上有一點光。" },
  3: { ask: ["大衛在希伯崙與耶路撒冷各作王多久？",4,4], cloze: ["耶哥尼雅","撒拉鐵"],
       keys: [["子","大衛在希伯崙與耶路撒冷所生的兒子","3:1–9"],["王","從所羅門起，一位一位猶大君王的名字","3:10–16"],["擄","耶哥尼雅被擄，家譜仍繼續往下寫","3:17–24"]],
       pic: "一棵老樹的樹幹被砍斷，斷口處卻長出一條嫩枝，枝上掛著一個個小小的名牌。" },
  4: { ask: ["神對雅比斯的禱告怎樣回應？",10,10], cloze: ["擴張我的境界","常與我同在"],
       keys: [["痛","母親給他起名雅比斯，意思是我生他甚是痛苦","4:9"],["求","他求告以色列的神，求賜福、同在、保佑","4:10"],["應","神就應允他所求的","4:10"]],
       pic: "一個孩子的名牌上畫著一滴眼淚；孩子仰起臉，面前一隻大手攤開，掌心有一片寬闊的草地。" },
  5: { ask: ["他們在陣上怎樣，神就應允他們？",20,20], cloze: ["呼求神","倚賴神"],
       keys: [["名","長子的名分歸了約瑟，君王卻從猶大而出","5:1–2"],["呼","在陣上呼求神、倚賴神，神就應允","5:18–22"],["擄","得罪列祖的神，就被擄到亞述","5:23–26"]],
       pic: "一面盾牌上寫著一個舉起的手；盾牌後面是一支小小的隊伍，頭上的天空裂開一道光，另一邊的路上，有人背對著光走遠。" },
  6: { ask: ["約櫃安設之後，大衛派人在耶和華殿中管理甚麼事？",31,31], cloze: ["歌唱的事","班次"],
       keys: [["利","利未的三個兒子：革順、哥轄、米拉利","6:1–30"],["歌","約櫃安設之後，大衛派人管理歌唱的事","6:31–48"],["城","以色列人將這些城與其郊野給了利未人","6:54–81"]],
       pic: "一座帳幕前，一群人手拿樂器站成兩排；旁邊的地上有一張地圖，圖上每個城旁邊，都有一把小小的琴。" },
  7: { ask: ["以法蓮為兩個兒子悲哀了多日，誰來安慰他？",22,22], cloze: ["悲哀","安慰"],
       keys: [["勇","以薩迦、便雅憫、亞設等支派的大能勇士","7:1–40"],["哀","以法蓮為兩個兒子悲哀了多日","7:20–22"],["慰","他的弟兄都來安慰他","7:22"]],
       pic: "一位白髮老人坐在門口，面前空了兩張椅子；身旁一個人，輕輕把手放在他的肩上。" },
  8: { ask: ["這些著名的族長住在哪裡？",28,28], cloze: ["著名的族長","耶路撒冷"],
       keys: [["便","便雅憫的長子是比拉，其後一代一代記下","8:1–27"],["掃","尼珥生基士，基士生掃羅，掃羅生約拿單","8:33–34"],["弓","烏蘭的兒子是大能的勇士，是弓箭手","8:38–40"]],
       pic: "一棵樹，樹根旁邊寫著便雅憫三個字；樹上一支枝，結著一把小小的弓。" },
  9: { ask: ["歌唱的人晝夜供職，不做甚麼？",33,33], cloze: ["晝夜供職","別樣的工"],
       keys: [["擄","猶大人因犯罪被擄到巴比倫","9:1"],["回","從巴比倫回來的人，住在自己的城邑","9:2–9"],["門","守門的、管器皿的、歌唱的，各有職任","9:17–34"]],
       pic: "一座殿門大開，門口站著一位守門人，手裡拿著一把大鑰匙；殿裡傳出歌聲，歌聲裡有燈光，日夜不熄。" },
  10: { ask: ["掃羅沒有求問誰，所以國歸給了大衛？",14,14], cloze: ["沒有求問耶和華","耶西的兒子大衛"],
       keys: [["敗","以色列人在基利波山被非利士人擊敗","10:1–12"],["問","掃羅沒有求問耶和華，反去求問交鬼的婦人","10:13–14"],["歸","耶和華把國歸於耶西的兒子大衛","10:14"]],
       pic: "一頂王冠從一隻手上滑落；旁邊有一扇沒有被敲過的門，門上寫著「問」字，另一隻手正伸過來，接住王冠。" },
  11: { ask: ["大衛日見強盛，因為甚麼？",9,9], cloze: ["日見強盛","與他同在"],
       keys: [["王","以色列眾人到希伯崙，膏大衛作以色列的王","11:1–3"],["城","大衛攻取錫安的保障，那保障叫作大衛城","11:4–9"],["水","三個勇士冒死打水，大衛卻將水奠在耶和華面前","11:15–19"]],
       pic: "一口井旁，三個人的手捧著一杯水，水面映出一頂王冠；杯子沒有人喝，被輕輕放在一座石壇上。" },
  12: { ask: ["亞瑪撒對大衛說：願你怎樣，願幫助你的也都怎樣？",18,18], cloze: ["平平安安","你的神幫助你"],
       keys: [["勇","來投奔大衛的勇士，善於用弓、石與盾牌","12:1–15"],["靈","神的靈感動亞瑪撒，說出歸於大衛的話","12:16–22"],["心","眾人誠心來到希伯崙，要立大衛作王","12:23–40"]],
       pic: "一群人從四面八方走向一座山寨，每人手裡都拿著不同的東西；最前面的人胸口，有一團小小的火焰。" },
  13: { ask: ["大衛說，要把神的約櫃運到我們這裡來，因為在掃羅年間沒有做甚麼？",3,3], cloze: ["約櫃","求問神"],
       keys: [["問","大衛要把約櫃運來，因為在掃羅年間沒有求問神","13:1–4"],["車","把約櫃放在新車上，在神前歡呼作樂","13:5–8"],["福","約櫃在俄別‧以東家中三個月，耶和華賜福他的家","13:9–14"]],
       pic: "一輛新車上載著一個金色的櫃，四周的人歌唱跳舞；車前有一個停下來的記號，路旁的小屋亮著燈。" },
  14: { ask: ["大衛遵著神所吩咐的，攻打非利士人的軍隊，從哪裡直到哪裡？",16,16], cloze: ["遵著神所吩咐的","基遍"],
       keys: [["問","大衛求問神：可以上去攻打非利士人嗎","14:8–11"],["轉","第二次神說：要轉到他們後頭","14:13–14"],["聲","聽見桑樹梢上腳步的聲音，就要出戰","14:15–17"]],
       pic: "一棵桑樹，風吹過樹梢；樹下的人側著耳朵聽，另一隻手舉在耳旁，等候一個信號。" },
  15: { ask: ["利未子孫用甚麼，肩抬神的約櫃？",15,15], cloze: ["用槓","摩西"],
       keys: [["潔","祭司和利未人自潔，好抬耶和華的約櫃","15:11–14"],["槓","利未子孫用槓，肩抬約櫃，照耶和華所吩咐的","15:2、15"],["舞","眾人歡呼作樂，大衛王踴躍跳舞，米甲卻輕視他","15:25–29"]],
       pic: "一副槓子穩穩地放在肩上，肩上的櫃子被金布蓋著；旁邊一位跳舞的人，窗口有另一張臉，臉上沒有笑。" },
  16: { ask: ["為甚麼應當稱謝耶和華？",34,34], cloze: ["稱謝耶和華","慈愛永遠長存"],
       keys: [["帳","約櫃安放在大衛所搭的帳幕裡，獻燔祭和平安祭","16:1–6"],["歌","大衛以詩歌稱頌：稱謝、歌頌、傳揚他的作為","16:7–33"],["善","因他本為善，他的慈愛永遠長存","16:34–36"]],
       pic: "一頂小帳幕，裡面亮著一盞燈；帳幕外一群人舉手歌唱，歌聲像一條河，流向四面的山。" },
  17: { ask: ["神向大衛應許，必為他做甚麼？",10,10], cloze: ["應許你","建立家室"],
       keys: [["羊","神從羊圈中召大衛，立他作以色列的君","17:7–8"],["家","神應許為大衛建立家室，堅定他的國位","17:10–12"],["子","我要作他的父，他要作我的子","17:13–14"]],
       pic: "一個牧羊人手裡握著杖，站在羊圈門口；天上降下一座房子的影子，輕輕落在他身上。" },
  18: { ask: ["大衛無論往哪裡去，耶和華怎樣？",6,6], cloze: ["無論往哪裡去","得勝"],
       keys: [["勝","大衛攻打非利士人、摩押，耶和華使他得勝","18:1–6"],["貢","摩押人與亞蘭人歸服，給他進貢","18:2、6"],["銅","奪來許多銅，後來所羅門製造銅海、銅柱","18:8"]],
       pic: "一位戰士手裡的旗子上畫著一座山；山腳下一堆金屬，閃著銅色的光，等著被做成大水盆。" },
  19: { ask: ["約押對亞比篩說，我們都當怎樣？",13,13], cloze: ["剛強","大丈夫"],
       keys: [["恩","大衛要照拿轄的恩典厚待哈嫩","19:1–2"],["辱","哈嫩將大衛臣僕的鬍鬚剃去一半","19:3–5"],["強","約押說：我們都當剛強，願耶和華憑他的意旨而行","19:10–13"]],
       pic: "一位使者的衣服被剪去一半，低著頭走在路上；另一邊兩位將軍背靠著背，一同面向前方。" },
  20: { ask: ["到列王出戰的時候，大衛仍住在哪裡？",1,1], cloze: ["仍住","耶路撒冷"],
       keys: [["留","列王出戰的時候，大衛仍住在耶路撒冷","20:1"],["冠","拉巴被攻下，亞捫人之王的冠冕戴在大衛頭上","20:2"],["敗","迦特的偉人之子，都死在大衛和他僕人手下","20:4–8"]],
       pic: "一張空著的戰場座椅，座位上蓋著一頂冠冕；窗邊有一個人，看著遠方升起的煙。" },
  21: { ask: ["大衛說，他不用甚麼獻給耶和華？",24,24], cloze: ["白得之物","燔祭"],
       keys: [["數","撒但激動大衛數點以色列人，約押厭惡這命令","21:1–6"],["憐","大衛說：我願落在耶和華的手裡，因為他有豐盛的憐憫","21:7–17"],["價","大衛用足價向阿珥楠買禾場，築壇獻祭","21:18–30"]],
       pic: "一座打麥場，場中央一座新築的壇；一隻手遞出一袋銀子，另一隻手推了回來，又被遞了回去。" },
  22: { ask: ["大衛吩咐眾首領，現在應當怎樣？",19,19], cloze: ["立定心意","尋求"],
       keys: [["備","大衛在未死之先，為殿預備許多材料","22:1–5"],["平","神說所羅門要作太平的人，他的名就是太平的意思","22:6–10"],["尋","大衛囑咐首領立定心意，尋求耶和華","22:17–19"]],
       pic: "一位老人手裡捧著一堆石頭與木頭，輕輕放在一個年輕人的腳前；年輕人身後有一座還沒蓋好的殿的影子。" },
  23: { ask: ["利未人每日早晚要站立做甚麼？",30,30], cloze: ["每日早晚","稱謝讚美"],
       keys: [["數","利未人從三十歲以外的被數點，共三萬八千","23:1–5"],["班","利未人革順、哥轄、米拉利的子孫，分了班次","23:6–23"],["讚","每日早晚，站立稱謝讚美耶和華","23:24–32"]],
       pic: "太陽剛升起，一排人站在殿院，舉手唱歌；太陽落下時，同一排人，又站在同一個地方。" },
  24: { ask: ["各族的長者與兄弟之間怎樣？",31,31], cloze: ["長者","沒有分別"],
       keys: [["籤","祭司的班次用掣籤的方法分立","24:1–19"],["班","二十四班，進入耶和華的殿辦理事務","24:19"],["均","長者與兄弟沒有分別","24:20–31"]],
       pic: "一個盒子裡放著許多小籤，一位老人和一位年輕人，同時伸手進去，各抽出一支。" },
  25: { ask: ["善於歌唱的共有多少人？",7,7], cloze: ["彈琴","稱謝"],
       keys: [["琴","亞薩、希幔、耶杜頓的子孫，彈琴鼓瑟敲鈸","25:1–6"],["師","為師的、為徒的，一同學習頌讚耶和華","25:7–8"],["籤","二十四班，各班掣籤，每班十二人","25:9–31"]],
       pic: "一位白髮的老師與一位少年，並肩坐在同一把長椅上，兩人手裡都拿著一把琴。" },
  26: { ask: ["他們無論大小，都按著宗族怎樣分守各門？",13,13], cloze: ["無論大小","掣籤"],
       keys: [["門","守門的班次，東西南北各門都有人","26:1–19"],["福","神賜福與俄別‧以東，他有八個兒子","26:4–8"],["庫","掌管府庫的人，守著分別為聖的財物","26:20–28"]],
       pic: "四座大門，東西南北各站著一位守門人；門內一座庫房，庫房裡放著一個寫著「聖」字的箱子。" },
  27: { ask: ["耶和華曾應許，必加增以色列人如甚麼那樣多？",23,23], cloze: ["天上的星","加增"],
       keys: [["班","軍隊分十二班，每月一班，每班二萬四千人","27:1–15"],["星","不數二十歲以內的，因神應許如天上的星那樣多","27:23–24"],["帥","王府的管事與謀士，約押作王的元帥","27:25–34"]],
       pic: "一位書記放下筆；他面前的夜空佈滿星星，一顆一顆數不完，他的竹簡上只寫著一個字：「謝」。" },
  28: { ask: ["大衛對所羅門說：你當認識誰，誠心樂意地事奉他？",9,9], cloze: ["誠心樂意","尋求他"],
       keys: [["識","你當認識耶和華－你父的神，誠心樂意地事奉他","28:9"],["樣","殿的一切樣式，都是耶和華用手劃出來的","28:11–19"],["強","你當剛強壯膽去行，耶和華必不撇下你","28:10、20"]],
       pic: "一位老人把一卷圖紙交到一位年輕人手裡，圖紙上的線條在發光；年輕人的另一隻手，握著父親的手。" },
  29: { ask: ["大衛說，萬物都從誰而來？我們把甚麼獻給他？",14,14], cloze: ["萬物都從你而來","從你而得的"],
       keys: [["獻","眾首領與百姓誠心樂意奉獻，大衛大大歡喜","29:1–9"],["謝","大衛稱頌耶和華：萬物都從你而來","29:10–14"],["客","我們在你面前是客旅，是寄居的","29:15–20"]],
       pic: "一大堆金銀與寶石，堆在一個沒有蓋的箱子裡；人們把手舉向天空，手心都是空的，箱子上寫著：從你而來。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^代上/, '歷代志上 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '歷代志上 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【歷代志上 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321歷代志上講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
