/* תוכן האפליקציה: שלבים, שיעורים ומילים. המנוע (app.js) בונה מהנתונים האלה את כל התרגולים.
   כל מחרוזת באנגלית שמושמעת צריכה הקלטה ב־audio/ (ראו tools/manifest.mjs).
   כדי להוסיף שיעור: מוסיפים אובייקט ל־LESSONS, מריצים את הכלי שמייצר את רשימת ההקלטות, ומקליטים. */
(function(){
const L=x=>`<span dir="ltr">${x}</span>`;

/* ---------- מילים: en | he | תמונה ---------- */
const W={};
`apple|תפוח|🍎
ball|כדור|⚽
cat|חתול|🐱
dog|כלב|🐶
egg|ביצה|🥚
fish|דג|🐟
goat|עז|🐐
hat|כובע|🎩
insect|חרק|🐞
juice|מיץ|🧃
kite|עפיפון|🪁
lion|אריה|🦁
moon|ירח|🌙
nest|קן|🪺
octopus|תמנון|🐙
panda|פנדה|🐼
queen|מלכה|👸
rabbit|ארנב|🐰
sun|שמש|☀️
tree|עץ|🌳
umbrella|מטרייה|☂️
van|טנדר|🚐
watch|שעון יד|⌚
box|קופסה|📦
yo-yo|יו־יו|🪀
zebra|זברה|🦓
bag|תיק|🎒
map|מפה|🗺️
ant|נמלה|🐜
bed|מיטה|🛏️
hen|תרנגולת|🐔
ten|עשר|🔟
red|אדום|🟥
pen|עט|🖊️
six|שש|6️⃣
milk|חלב|🥛
kid|ילד / ילדה|🧒
sit|לשבת|🪑
fox|שועל|🦊
sock|גרב|🧦
frog|צפרדע|🐸
hot|חם|🔥
bus|אוטובוס|🚌
cup|ספל|☕
duck|ברווז|🦆
bug|חרק קטן|🐛
bird|ציפור|🐦
cow|פרה|🐄
horse|סוס|🐴
bear|דוב|🐻
monkey|קוף|🐒
mouse|עכבר|🐭
car|מכונית|🚗
star|כוכב|⭐
book|ספר|📖
house|בית|🏠
flower|פרח|🌸
banana|בננה|🍌
cake|עוגה|🍰
bread|לחם|🍞
water|מים|💧
shoe|נעל|👟
hand|יד|✋
eye|עין|👁️
nose|אף|👃
ear|אוזן|👂
boy|ילד|👦
girl|ילדה|👧
baby|תינוק|👶
bike|אופניים|🚲
train|רכבת|🚂
door|דלת|🚪
game|משחק|🎮
plane|מטוס|✈️
snake|נחש|🐍
name|שם|📛
lake|אגם|🏞️
bee|דבורה|🐝
sheep|כבשה|🐑
green|ירוק|🟩
three|שלוש|3️⃣
feet|כפות רגליים|🦶
zoo|גן חיות|🦁
spoon|כף|🥄
food|אוכל|🍽️
pool|בריכה|🏊
boot|מגף|🥾
farm|חווה|🚜
park|פארק|🛝
arm|זרוע|💪
shark|כריש|🦈
fork|מזלג|🍴
corn|תירס|🌽
storm|סערה|⛈️
sport|ספורט|🏅
north|צפון|🧭
swim|לשחות|🏊
run|לרוץ|🏃
jump|לקפוץ|🤸
fly|לעוף|🪽
eat|לאכול|😋
drink|לשתות|🥤
sleep|לישון|😴
stand|לעמוד|🧍
open|לפתוח|🔓
sing|לשיר|🎤
dance|לרקוד|💃
play|לשחק|🧸
walk|ללכת|🚶
write|לכתוב|✍️
draw|לצייר|🖍️
ship|אונייה|🚢
shell|צדף|🐚
cheese|גבינה|🧀
chicken|עוף|🍗
cherry|דובדבן|🍒
peach|אפרסק|🍑
lunch|ארוחת צהריים|🍱
bath|אמבטיה|🛁
teeth|שיניים|🦷
mouth|פה|👄
think|לחשוב|🤔
thank you|תודה|🙏
clock|שעון|🕐
truck|משאית|🚚
rock|סלע|🪨
king|מלך|🤴
ring|טבעת|💍
song|שיר|🎶
morning|בוקר|🌅
spring|אביב|🌷
rain|גשם|🌧️
train|רכבת|🚆
tail|זנב|🦊
paint|צבע|🎨
snail|חילזון|🐌
mail|דואר|📬
dish|צלחת|🍽️
brush|מברשת|🪥
dress|שמלה|👗
day|יום|☀️
say|להגיד|🗣️
gray|אפור|🩶
way|דרך|🛣️
man|איש|👨
woman|אישה|👩
child|ילד|🧒
boat|סירה|⛵
coat|מעיל|🧥
road|כביש|🛤️
soap|סבון|🧼
toast|טוסט|🍞
doll|בובה|🪆
gift|מתנה|🎁
robot|רובוט|🤖
cloud|ענן|☁️
round|עגול|⭕
chair|כיסא|🪑
window|חלון|🪟
sofa|ספה|🛋️
night|לילה|🌃
light|אור|💡
right|ימינה|👉
high|גבוה|⬆️
flight|טיסה|✈️
pencil|עיפרון|✏️
ruler|סרגל|📏
notebook|מחברת|📓
now|עכשיו|⏰
down|למטה|⬇️
brown|חום|🟫
town|עיירה|🏘️
crown|כתר|👑
her|שלה|👩
sister|אחות|👭
teacher|מורה|🧑‍🏫
tiger|נמר|🐯
shirt|חולצה|👕
first|ראשון|🥇
third|שלישי|🥉
circle|עיגול|⭕
turn|לסובב|↩️
nurse|אחות בבית חולים|🧑‍⚕️
hurt|כואב|🤕
purple|סגול|🟪
turtle|צב|🐢
hamburger|המבורגר|🍔
toy|צעצוע|🧸
coin|מטבע|🪙
point|להצביע|👉
noise|רעש|🔊
voice|קול|🎤
cook|לבשל|🍳
clean|לנקות|🧹
help|לעזור|🤝
read|לקרוא|📖
wash|לשטוף|🧼
ride|לרכוב|🚲
happy|שמח|😀
sad|עצוב|😢
tired|עייף|🥱
look|להסתכל|👀
listen|להקשיב|👂
talk|לדבר|🗣️
yesterday|אתמול|⏪
today|היום|📅
tomorrow|מחר|⏩`.split('\n').forEach(l=>{const [en,he,e]=l.split('|');W[en]={en,he,e}});

/* ---------- אותיות: שם האות (איך מבטאים אותה לבד) ומילה לדוגמה ---------- */
const LETTER_SAY={A:'ay',B:'bee',C:'see',D:'dee',E:'ee',F:'ef',G:'jee',H:'aitch',I:'eye',J:'jay',K:'kay',L:'el',M:'em',N:'en',O:'oh',P:'pee',Q:'cue',R:'ar',S:'ess',T:'tee',U:'you',V:'vee',W:'double you',X:'ex',Y:'why',Z:'zee'};
const LETTER_WORD={A:'apple',B:'ball',C:'cat',D:'dog',E:'egg',F:'fish',G:'goat',H:'hat',I:'insect',J:'juice',K:'kite',L:'lion',M:'moon',N:'nest',O:'octopus',P:'panda',Q:'queen',R:'rabbit',S:'sun',T:'tree',U:'umbrella',V:'van',W:'watch',X:'box',Y:'yo-yo',Z:'zebra'};
const VOWELS='AEIOU';
/* הסבר בעברית לפני האותיות בשיעור הראשון, כדי שילד שמתחיל מאפס יבין מה עושים.
   כל משפט הוא הקלטה נפרדת וקצרה, בקול של Ava */
const LETTER_INTRO=['היום נכיר את האותיות הראשונות באנגלית.','לכל אות יש צורה גדולה וצורה קטנה, ויש לה שם.','לכל אות נשמע מילה באנגלית שמתחילה בה, ונגלה מה פירוש המילה בעברית.','בסוף נחבר אותיות, נבחר תמונות, ונכתוב עם האצבע.'];
/* אחרי המשפט באנגלית (A is for apple) שושו אומרת בעברית מה זה אומר. בלי מילים באנגלית בתוך ההקלטה */
const LETTER_HE=c=>c==='X'?'האות הזאת נמצאת בסוף המילה קופסה באנגלית.':'האות הזאת פותחת את המילה '+({apple:'תפוח',ball:'כדור',cat:'חתול',dog:'כלב',egg:'ביצה',fish:'דג',goat:'עז',hat:'כובע',insect:'חרק',juice:'מיץ',kite:'עפיפון',lion:'אריה',moon:'ירח',nest:'קן',octopus:'תמנון',panda:'פנדה',queen:'מלכה',rabbit:'ארנב',sun:'שמש',tree:'עץ',umbrella:'מטרייה',van:'טנדר',watch:'שעון יד','yo-yo':'יו־יו',zebra:'זברה'})[LETTER_WORD[c]]+' באנגלית.';

/* ---------- שלבים ---------- */
const STAGES=[
 {id:0,name:'האותיות',en:'Letters',learn:'26 האותיות, שתי אותיות בכל יום: אות גדולה וקטנה, השם שלה, ואיך כותבים אותה.',ic:'🔤',col:'#a06cd5',about:'מכירים את 26 האותיות: אות גדולה, אות קטנה, השם שלה, ואיך כותבים אותה.'},
 {id:1,name:'מילים ראשונות',en:'First words',learn:'מילה ראשונה לכל אות, משפטים ראשונים, ושתי חזרות על כל מה שלמדנו.',ic:'🍎',col:'#7b5cff',about:'מכירים מילה ראשונה לכל אות, וקוראים משפטים קצרים ראשונים.'},
 {id:2,name:'קוראים מילים קצרות',en:'Short vowels',learn:'הצליל הקצר של '+L('a, e, i, o, u')+', קריאה של מילים כמו '+L('cat, bed, six')+', ומשפטים ראשונים.',ic:'🎵',col:'#ff9a2e',about:''+L('a, e, i, o, u')+' בתוך מילים קצרות, כמו '+L('cat, bed, six, dog, sun')+'. מתחילים לקרוא מילים לבד.'},
 {id:3,name:'כללי קריאה',en:'Vowel rules',learn:'למה '+L('a')+' נשמעת אחרת ב־'+L('cake')+': '+L('e')+' שקטה בסוף, '+L('ee, oo, ar, or')+'. ועוד כללים: רבים, '+L('am / is / are')+', שלילה ושאלה.',ic:'✨',col:'#22c7a0',topics:['כללי קריאה: '+L('cake, see, moon, car'),'רבים עם '+L('s'),L('We are / They are'),L('am / is / are'),L('is not'),L('Is it …?')],about:'למה ה־'+L('a')+' ב־'+L('cat')+' שונה מה־'+L('a')+' ב־'+L('war')+' וב־'+L('cake')+': '+L('e')+' שקטה בסוף, '+L('ee, oo, ar, or')+'.'},
 {id:4,name:'פעולות: מה עושים',en:'Actions',learn:'פעלים ראשונים, '+L('I can, I like')+', הוראות, ומילות הקישור '+L('and, but')+'. וצירופי אותיות: '+L('sh, ch, th, ck, ng')+'.',ic:'🏃',col:'#2f7bff',about:'מילים של עשייה, כמו '+L('run, jump, eat, swim, read')+'. אומרים מה אנחנו עושים, מה אנחנו אוהבים ומה אנחנו יודעים לעשות.',
  topics:['פעלים ראשונים',L("I can / I can't"),L('I like'),'הוראות: '+L('sit, stand, open')]},
 {id:5,name:'רבים, יש ואין',en:'Plurals & more',learn:'רבים עם '+L('es')+' ורבים מיוחדים, '+L('have / has, there is / there are')+', והשאלה '+L('Do you have …?')+'. ועוד צירופי תנועות: '+L('ai, ay, oa, ou, igh')+'.',ic:'🧺',col:'#e0457b',about:'כל הכללים של רבים, ואיך אומרים שיש למישהו משהו ושיש משהו במקום.',
  topics:['רבים עם '+L('s')+' ועם '+L('es'),'רבים מיוחדים: '+L('fish, sheep, men'),L('have / has'),L('there is / there are'),L('Do you have …?')]},
 {id:6,name:'זמנים: הווה ועבר',en:'Tenses',learn:'מה קורה תמיד ('+L('I play')+'), מה קורה עכשיו ('+L('I am playing')+'), ומה קרה אתמול ('+L('I played')+'). ועוד צלילים: '+L('ow, er, ir, ur, oi, oy')+'.',ic:'⏰',col:'#8a5a2b',about:'מה קורה תמיד, מה קורה עכשיו, ומה קרה אתמול.',
  topics:['הווה פשוט: '+L('I eat / he eats'),'הווה מתמשך: '+L('I am eating'),'עבר: '+L('was / were'),'עבר עם '+L('-ed'),'מילות זמן: '+L('every day, now, yesterday')]}
];
/* 103 מילות הבסיס נלמדות ברקע לאורך כל השלבים: כמה מהן בכל שיעור, כמילים חדשות וכמילות חזרה. */

/* מילים נוספות לשיעורים, לפי הסדר. ההורה בוחר כמה מילים חדשות בכל שיעור (3, 5 או 7),
   ומה שחסר מעל המילים הקבועות של השיעור נלקח מכאן. מילה בלי הקלטה מדלגים עליה. */
const EXTRA=['goat','rabbit','bird','car','star','cow','book','house','queen','horse','banana','nest','bear','cake','van','monkey','flower','watch','mouse','shoe',
 'octopus','bread','hand','eye','insect','water','nose','ear','yo-yo','boy','girl','baby','bike','train','door','red','pen','sit','hot','bug'];

/* ---------- שיעורים ----------
 words: 3 חדשות ועוד 2 לחזרה (בשיעור הראשון 5 חדשות)
 letters: האותיות של השיעור (שלב 1)   vowel: התנועה של השיעור (שלב 2)
 gram: כלל, הסבר, דוגמאות, תרגול (p) ובדיקה קטנה (c). s: המשפט, ___ במקום החסר, o: אפשרויות (הראשונה נכונה), x: הסבר
 read: משפטים לקריאה: e תמונה נכונה, o תמונות אחרות */
const LESSONS=[
{id:1,stage:1,title:'האותיות '+L('A')+' עד '+L('E'),letters:'ABCDE',
 words:{new:['apple','ball','cat','dog','egg'],rev:[]},
 gram:{id:'this',title:L('This is a …'),he:'זה / זאת',
  explain:['כשמראים דבר אחד ואומרים מה הוא, אומרים '+L('<b>This is a</b>')+' ואחריו המילה.',L('This is a cat.')+' = זה חתול.','שלוש מילים: '+L('<b>This</b>')+' = זה, '+L('<b>is</b>')+' = הוא (מחבר), '+L('<b>a</b>')+' = אחד.'],
  ex:[['This is a cat.','זה חתול.','🐱'],['This is a dog.','זה כלב.','🐶'],['This is a ball.','זה כדור.','⚽']],
  p:[{s:'___ is a cat.',e:'🐱',o:['This','A','Is'],x:'המשפט מתחיל ב־'+L('<b>This</b>')+' (זה). אחר כך '+L('is a cat')+'.'},
     {s:'This ___ a dog.',e:'🐶',o:['is','this','a'],x:'אחרי '+L('This')+' בא '+L('<b>is</b>')+': '+L('This is a dog')+' = זה כלב.'},
     {s:'This is ___ ball.',e:'⚽',o:['a','is','this'],x:'לפני המילה '+L('ball')+' שמים '+L('<b>a</b>')+', כי יש כדור אחד.'},
     {s:'This is a ___.',e:'🐶',o:['dog','cat','ball'],x:'בתמונה יש כלב, וכלב באנגלית זה '+L('<b>dog</b>')+'.'}],
  c:[{s:'This is a ___.',e:'🐱',o:['cat','dog','ball'],x:'בתמונה חתול: '+L('<b>cat</b>')+'.'},
     {s:'This ___ a ball.',e:'⚽',o:['is','a','this'],x:L('This <b>is</b> a ball')+': אחרי '+L('This')+' בא '+L('is')+'.'},
     {s:'___ is a dog.',e:'🐶',o:['This','Is','A'],x:'משפט כזה מתחיל ב־'+L('<b>This</b>')+'.'}]},
 read:[{s:'This is a dog.',e:'🐶',o:['🐱','⚽']},{s:'This is a cat.',e:'🐱',o:['🐶','🥚']},{s:'This is a ball.',e:'⚽',o:['🍎','🐶']}]},

{id:2,stage:1,title:'האותיות '+L('F')+' עד '+L('J'),letters:'FGHIJ',
 words:{new:['fish','hat','juice'],rev:['cat','apple']},
 gram:{id:'aan',title:L('a / an'),he:'אחד / אחת',
  explain:['לפני מילה שמתחילה בתנועה '+L('<b>a, e, i, o, u</b>')+' כותבים '+L('<b>an</b>')+' במקום '+L('a')+'.',L('an apple')+' · '+L('an egg')+' (מתחילות ב־'+L('a')+' וב־'+L('e')+')',L('a cat')+' · '+L('a fish')+' · '+L('a hat')+' (מתחילות באות אחרת)'],
  ex:[['This is an apple.','זה תפוח.','🍎'],['This is an egg.','זאת ביצה.','🥚'],['This is a fish.','זה דג.','🐟']],
  p:[{s:'This is ___ apple.',e:'🍎',o:['an','a'],x:L('<b>a</b>pple')+' מתחילה ב־'+L('a')+', שהיא תנועה, ולכן '+L('<b>an</b> apple')+'.'},
     {s:'This is ___ hat.',e:'🎩',o:['a','an'],x:L('<b>h</b>at')+' מתחילה ב־'+L('h')+', שהיא לא תנועה, ולכן '+L('<b>a</b> hat')+'.'},
     {s:'This is ___ egg.',e:'🥚',o:['an','a'],x:L('<b>e</b>gg')+' מתחילה ב־'+L('e')+', שהיא תנועה, ולכן '+L('<b>an</b> egg')+'.'},
     {s:'This is ___ fish.',e:'🐟',o:['a','an'],x:L('<b>f</b>ish')+' מתחילה ב־'+L('f')+', שהיא לא תנועה, ולכן '+L('<b>a</b> fish')+'.'}],
  c:[{s:'This is ___ cat.',e:'🐱',o:['a','an'],x:L('<b>c</b>at')+' מתחילה ב־'+L('c')+', לא תנועה: '+L('<b>a</b> cat')+'.'},
     {s:'This is ___ egg.',e:'🥚',o:['an','a'],x:L('<b>e</b>gg')+' מתחילה בתנועה '+L('e')+': '+L('<b>an</b> egg')+'.'},
     {s:'This is ___ insect.',e:'🐞',o:['an','a'],x:L('<b>i</b>nsect')+' מתחילה בתנועה '+L('i')+': '+L('<b>an</b> insect')+'.'}]},
 read:[{s:'This is a fish.',e:'🐟',o:['🎩','🍎']},{s:'This is an apple.',e:'🍎',o:['🧃','🐟']},{s:'This is a hat.',e:'🎩',o:['🐱','🧃']}]},

{id:3,stage:1,title:'האותיות '+L('K')+' עד '+L('O'),letters:'KLMNO',
 words:{new:['kite','lion','moon'],rev:['dog','fish']},
 gram:{id:'iyou',title:L('I am / You are'),he:'אני / אתה, את',
  explain:[L('<b>I</b>')+' = אני. אחרי '+L('I')+' תמיד בא '+L('<b>am</b>')+': '+L('I am Dana.')+' = אני דנה.',L('<b>You</b>')+' = אתה / את. אחרי '+L('You')+' תמיד בא '+L('<b>are</b>')+': '+L('You are Tom.')+' = אתה תום.','האות '+L('I')+' (אני) נכתבת תמיד באות גדולה.'],
  ex:[['I am Dana.','אני דנה.','👧'],['You are Tom.','אתה תום.','👦'],['I am a lion!','אני אריה!','🦁']],
  p:[{s:'I ___ Dana.',e:'👧',o:['am','are'],x:'אחרי '+L('<b>I</b>')+' (אני) בא תמיד '+L('<b>am</b>')+'.'},
     {s:'You ___ Tom.',e:'👦',o:['are','am'],x:'אחרי '+L('<b>You</b>')+' (אתה) בא תמיד '+L('<b>are</b>')+'.'},
     {s:'___ am a lion!',e:'🦁',o:['I','You'],x:'המילה '+L('am')+' באה רק אחרי '+L('<b>I</b>')+': '+L('I am')+' = אני.'},
     {s:'___ are a kite!',e:'🪁',o:['You','I'],x:'המילה '+L('are')+' באה אחרי '+L('<b>You</b>')+': '+L('You are')+' = אתה / את.'}],
  c:[{s:'I ___ a fish!',e:'🐟',o:['am','are'],x:L('<b>I am</b>')+' = אני. אחרי '+L('I')+' תמיד '+L('am')+'.'},
     {s:'You ___ Dana.',e:'👧',o:['are','am'],x:L('<b>You are</b>')+' = את. אחרי '+L('You')+' תמיד '+L('are')+'.'},
     {s:'___ am Tom.',e:'👦',o:['I','You'],x:L('am')+' בא אחרי '+L('<b>I</b>')+': '+L('I am Tom')+' = אני תום.'}]},
 read:[{s:'I am a lion!',e:'🦁',o:['🐶','🌙']},{s:'This is the moon.',e:'🌙',o:['🪁','🐟']},{s:'This is a kite.',e:'🪁',o:['🦁','🌙']}]},

{id:4,stage:1,title:'האותיות '+L('P')+' עד '+L('T'),letters:'PQRST',
 words:{new:['panda','sun','tree'],rev:['hat','ball']},
 gram:{id:'heshe',title:L('He is / She is'),he:'הוא / היא',
  explain:[L('<b>He</b>')+' = הוא (בן או איש). '+L('He is Tom.')+' = הוא תום.',L('<b>She</b>')+' = היא (בת או אישה). '+L('She is Dana.')+' = היא דנה.','אחרי '+L('He')+' ואחרי '+L('She')+' בא '+L('<b>is</b>')+'.'],
  ex:[['He is Tom.','הוא תום.','👦'],['She is Dana.','היא דנה.','👧'],['She is a queen.','היא מלכה.','👸']],
  p:[{s:'___ is Tom.',e:'👦',o:['He','She'],x:'תום הוא בן, ולכן '+L('<b>He</b>')+' (הוא).'},
     {s:'___ is Dana.',e:'👧',o:['She','He'],x:'דנה היא בת, ולכן '+L('<b>She</b>')+' (היא).'},
     {s:'She ___ a queen.',e:'👸',o:['is','am','are'],x:'אחרי '+L('<b>She</b>')+' בא '+L('<b>is</b>')+'.'},
     {s:'He ___ Tom.',e:'👦',o:['is','am','are'],x:'אחרי '+L('<b>He</b>')+' בא '+L('<b>is</b>')+'.'}],
  c:[{s:'___ is a queen.',e:'👸',o:['She','He'],x:'מלכה היא אישה: '+L('<b>She</b>')+'.'},
     {s:'He ___ Tom.',e:'👦',o:['is','am','are'],x:L('<b>He is</b>')+' = הוא.'},
     {s:'I ___ Dana.',e:'👧',o:['am','is','are'],x:'חזרה משיעור קודם: אחרי '+L('<b>I</b>')+' בא '+L('<b>am</b>')+'.'}]},
 read:[{s:'This is a panda.',e:'🐼',o:['🌳','☀️']},{s:'This is a tree.',e:'🌳',o:['🐷','🎩']},{s:'She is a queen.',e:'👸',o:['👦','☀️']}]},

{id:5,stage:1,title:'האותיות '+L('U')+' עד '+L('Z'),letters:'UVWXYZ',
 words:{new:['umbrella','box','zebra'],rev:['moon','egg']},
 gram:{id:'it',title:L('It is'),he:'זה / זו',
  explain:[L('<b>It</b>')+' = זה / זו: לחפץ או לחיה.',L('It is a zebra.')+' = זו זברה. '+L('It is a box.')+' = זו קופסה.','ילד: '+L('He')+'. ילדה: '+L('She')+'. חפץ או חיה: '+L('<b>It</b>')+'. ואחרי שלושתם בא '+L('<b>is</b>')+'.'],
  ex:[['It is a zebra.','זו זברה.','🦓'],['It is a box.','זו קופסה.','📦'],['It is an umbrella.','זו מטרייה.','☂️']],
  p:[{s:'___ is a zebra.',e:'🦓',o:['It','He','She'],x:'זברה היא חיה, ולכן '+L('<b>It</b>')+'.'},
     {s:'___ is a box.',e:'📦',o:['It','She','He'],x:'קופסה היא חפץ, ולכן '+L('<b>It</b>')+'.'},
     {s:'___ is Dana.',e:'👧',o:['She','It','He'],x:'דנה היא ילדה, ולכן '+L('<b>She</b>')+' ולא '+L('It')+'.'},
     {s:'It is ___ umbrella.',e:'☂️',o:['an','a'],x:L('<b>u</b>mbrella')+' מתחילה בתנועה '+L('u')+', ולכן '+L('<b>an</b>')+'.'}],
  c:[{s:'___ is a kite.',e:'🪁',o:['It','He','She'],x:'עפיפון הוא חפץ, לא אדם: '+L('<b>It</b>')+'.'},
     {s:'It ___ an egg.',e:'🥚',o:['is','am','are'],x:'אחרי '+L('<b>It</b>')+' בא '+L('<b>is</b>')+'.'},
     {s:'___ is Tom.',e:'👦',o:['He','It','She'],x:'תום הוא ילד: '+L('<b>He</b>')+'.'}]},
 read:[{s:'It is a zebra.',e:'🦓',o:['📦','☂️']},{s:'It is a box.',e:'📦',o:['🦓','🌙']},{s:'It is an umbrella.',e:'☂️',o:['🥚','📦']}]},

{id:6,stage:2,title:'התנועה '+L('a')+' כמו ב־'+L('cat'),vowel:'a',
 vintro:['במילים קצרות, האות '+L('<b>a</b>')+' נשמעת כמו <b>אֶ</b> פתוחה מאוד, קרוב ל־<b>אַ</b>.','תקשיבו: '+L('cat, hat, bag, map')+'.','שימו לב: '+L('a')+' לא תמיד נשמעת ככה. ב־'+L('war')+' או ב־'+L('cake')+' היא אחרת. את זה נלמד בשלב 3.'],
 vwords:['cat','hat','bag','map','ant','van'],
 vpairs:[['hat','hit','hot'],['map','mop','mep'],['bag','big','bug'],['cat','cut','cot']],
 words:{new:['bag','map','ant'],rev:['cat','hat']},
 gram:{id:'plural',title:'יחיד ורבים: '+L('s'),he:'אחד, הרבה',
  explain:['כשיש יותר מאחד, מוסיפים '+L('<b>s</b>')+' בסוף המילה.',L('a cat → two cats')+' · '+L('a bag → three bags'),'אחד: '+L('a')+' לפני המילה. כמה: מספר לפני המילה ו־'+L('s')+' בסוף.'],
  ex:[['one cat, two cats','חתול אחד, שני חתולים','🐱'],['a bag, three bags','תיק, שלושה תיקים','🎒'],['two ants','שתי נמלים','🐜']],
  p:[{s:'two ___',e:'🐱🐱',o:['cats','cat'],x:'יש שני חתולים, יותר מאחד, ולכן '+L('cat<b>s</b>')+' עם '+L('s')+'.'},
     {s:'a ___',e:'🎒',o:['bag','bags'],x:'יש תיק אחד ('+L('a')+'), ולכן '+L('<b>bag</b>')+' בלי '+L('s')+'.'},
     {s:'three ___',e:'🗺️🗺️🗺️',o:['maps','map'],x:'שלוש מפות, יותר מאחת, ולכן '+L('map<b>s</b>')+'.'},
     {s:'an ___',e:'🐜',o:['ant','ants'],x:L('an')+' אומר אחד, ולכן '+L('<b>ant</b>')+' בלי '+L('s')+'.'}],
  c:[{s:'two ___',e:'🎩🎩',o:['hats','hat'],x:'שני כובעים: '+L('hat<b>s</b>')+'.'},
     {s:'a ___',e:'🚐',o:['van','vans'],x:'טנדר אחד: '+L('a <b>van</b>')+', בלי '+L('s')+'.'},
     {s:'three ___',e:'🐜🐜🐜',o:['ants','ant'],x:'שלוש נמלים: '+L('ant<b>s</b>')+'.'}]},
 read:[{s:'two cats',e:'🐱🐱',o:['🐱','🎒🎒']},{s:'a map',e:'🗺️',o:['🗺️🗺️','🎩']},{s:'This is a bag.',e:'🎒',o:['🐜','🗺️']}]},

{id:7,stage:2,title:'התנועה '+L('e')+' כמו ב־'+L('bed'),vowel:'e',
 vintro:['במילים קצרות, האות '+L('<b>e</b>')+' נשמעת כמו <b>אֶ</b>.','תקשיבו: '+L('bed, hen, ten, red')+'.','השוו: '+L('b<b>a</b>g')+' ('+L('a')+') מול '+L('b<b>e</b>d')+' ('+L('e')+').'],
 vwords:['bed','hen','ten','red','pen','egg'],
 vpairs:[['bed','bad','bud'],['ten','tan','tin'],['hen','han','hin'],['pen','pan','pin']],
 words:{new:['bed','hen','ten'],rev:['egg','bag']},
 gram:{id:'wethey',title:L('We are / They are'),he:'אנחנו / הם, הן',
  explain:[L('<b>We</b>')+' = אנחנו (אני ועוד מישהו). '+L('We are friends.')+' = אנחנו חברים.',L('<b>They</b>')+' = הם / הן (כמה, בלי אני). '+L('They are hens.')+' = הן תרנגולות.','אחרי '+L('We')+' ואחרי '+L('They')+' בא '+L('<b>are</b>')+'.'],
  ex:[['We are friends.','אנחנו חברים.','👫'],['They are hens.','הן תרנגולות.','🐔🐔'],['They are red.','הם אדומים.','🟥🟥']],
  p:[{s:'They ___ hens.',e:'🐔🐔',o:['are','is','am'],x:'אחרי '+L('<b>They</b>')+' בא '+L('<b>are</b>')+'.'},
     {s:'___ are friends.',e:'👫',o:['We','It','He'],x:'אנחנו (אני ועוד מישהו): '+L('<b>We</b>')+'.'},
     {s:'We ___ ten.',e:'🔟',o:['are','is','am'],x:'אחרי '+L('<b>We</b>')+' בא '+L('<b>are</b>')+'. '+L('We are ten')+' = אנחנו בני עשר.'},
     {s:'___ are beds.',e:'🛏️🛏️',o:['They','It','I'],x:'כמה מיטות, חפצים: '+L('<b>They</b>')+' (הן).'}],
  c:[{s:'They ___ red.',e:'🟥🟥',o:['are','is','am'],x:L('<b>They are</b>')+' = הם.'},
     {s:'___ are hens.',e:'🐔🐔',o:['They','It','She'],x:'כמה תרנגולות: '+L('<b>They</b>')+'.'},
     {s:'It ___ a bed.',e:'🛏️',o:['is','are','am'],x:'חזרה: אחרי '+L('<b>It</b>')+' בא '+L('<b>is</b>')+'.'}]},
 read:[{s:'It is a red hen.',e:'🐔',o:['🛏️','🔟']},{s:'They are beds.',e:'🛏️🛏️',o:['🛏️','🐔🐔']},{s:'ten eggs',e:'🔟🥚',o:['🥚','🐔']}]},

{id:8,stage:2,title:'התנועה '+L('i')+' כמו ב־'+L('fish'),vowel:'i',
 vintro:['במילים קצרות, האות '+L('<b>i</b>')+' נשמעת כמו <b>אִ</b> קצרה.','תקשיבו: '+L('fish, six, milk, kid')+'.','השוו: '+L('b<b>a</b>g')+' · '+L('b<b>e</b>d')+' · '+L('b<b>i</b>g')+'.'],
 vwords:['fish','six','milk','kid','sit','big'],
 vpairs:[['six','sax','sox'],['big','bag','bug'],['kid','kad','kod'],['sit','sat','set']],
 words:{new:['six','milk','kid'],rev:['fish','hat']},
 gram:{id:'be',title:L('am / is / are'),he:'כל הכינויים יחד',
  explain:[L('I → <b>am</b>'),L('He / She / It → <b>is</b>'),L('We / You / They → <b>are</b>'),'כך אומרים גיל: '+L('I am six.')+' = אני בן / בת שש.'],
  ex:[['I am six.','אני בן שש.','6️⃣'],['She is a kid.','היא ילדה.','🧒'],['They are hens.','הן תרנגולות.','🐔🐔']],
  p:[{s:'I ___ six.',e:'6️⃣',o:['am','is','are'],x:'אחרי '+L('<b>I</b>')+' בא '+L('<b>am</b>')+'.'},
     {s:'She ___ a kid.',e:'🧒',o:['is','am','are'],x:'אחרי '+L('<b>She</b>')+' בא '+L('<b>is</b>')+'.'},
     {s:'They ___ fish.',e:'🐟🐟',o:['are','is','am'],x:'אחרי '+L('<b>They</b>')+' בא '+L('<b>are</b>')+'. (ברבים '+L('fish')+' נשאר '+L('fish')+'.)'},
     {s:'It ___ milk.',e:'🥛',o:['is','are','am'],x:'אחרי '+L('<b>It</b>')+' בא '+L('<b>is</b>')+'.'}],
  c:[{s:'You ___ six.',e:'6️⃣',o:['are','is','am'],x:'אחרי '+L('<b>You</b>')+' בא '+L('<b>are</b>')+'.'},
     {s:'He ___ a kid.',e:'🧒',o:['is','are','am'],x:'אחרי '+L('<b>He</b>')+' בא '+L('<b>is</b>')+'.'},
     {s:'We ___ kids.',e:'🧒🧒',o:['are','is','am'],x:'אחרי '+L('<b>We</b>')+' בא '+L('<b>are</b>')+'.'}]},
 read:[{s:'I am six.',e:'6️⃣',o:['🔟','🥛']},{s:'It is milk.',e:'🥛',o:['🧃','🐟']},{s:'They are hens.',e:'🐔🐔',o:['🐟','🧒']}]},

{id:9,stage:2,title:'התנועה '+L('o')+' כמו ב־'+L('dog'),vowel:'o',
 vintro:['במילים קצרות, האות '+L('<b>o</b>')+' נשמעת כמו <b>אָ</b> פתוחה וארוכה, קרוב ל־<b>אַ</b>.','תקשיבו: '+L('dog, box, fox, hot')+'.','השוו: '+L('h<b>a</b>t')+' · '+L('h<b>o</b>t')+'.'],
 vwords:['dog','box','fox','sock','frog','hot'],
 vpairs:[['dog','dig','dug'],['fox','fax','fix'],['hot','hat','hit'],['sock','sack','sick']],
 words:{new:['fox','sock','frog'],rev:['box','dog']},
 gram:{id:'not',title:L('is not'),he:'לא (שלילה)',
  explain:['כדי לומר "לא", מוסיפים '+L('<b>not</b>')+' אחרי '+L('am / is / are')+'.',L('It is <b>not</b> a dog.')+' = זה לא כלב.','קיצור: '+L("is not = <b>isn't</b>")+'. '+L("It isn't a cat.")+' = זה לא חתול.'],
  ex:[['It is not a dog. It is a fox.','זה לא כלב. זה שועל.','🦊'],["It isn't a cat. It is a frog.",'זה לא חתול. זו צפרדע.','🐸'],['It is a sock.','זה גרב.','🧦']],
  p:[{s:'It is ___ a dog.',e:'🦊',o:['not','is','a'],x:'בתמונה שועל, לא כלב, ולכן '+L('It is <b>not</b> a dog')+'.'},
     {t:'איזה משפט נכון לתמונה?',e:'🧦',o:['It is a sock.','It is not a sock.'],x:'בתמונה באמת גרב, ולכן אומרים '+L('It is a sock')+' בלי '+L('not')+'.'},
     {t:'איזה משפט נכון לתמונה?',e:'🐸',o:["It isn't a fox.",'It is a fox.'],x:'בתמונה צפרדע, לא שועל, ולכן '+L("It <b>isn't</b> a fox")+'.'},
     {s:'It ___ not a box.',e:'🧦',o:['is','are','am'],x:L('not')+' בא אחרי '+L('<b>is</b>')+': '+L('It is not')+'.'}],
  c:[{t:'איזה משפט נכון לתמונה?',e:'🐶',o:['It is a dog.','It is not a dog.'],x:'בתמונה כלב, ולכן '+L('It is a dog')+'.'},
     {s:'It is ___ a fox.',e:'🐸',o:['not','is','a'],x:'זו צפרדע, לא שועל: '+L('It is <b>not</b> a fox')+'.'},
     {t:'איזה משפט נכון לתמונה?',e:'📦',o:["It isn't a sock.","It is a sock."],x:'בתמונה קופסה, לא גרב: '+L("It <b>isn't</b> a sock")+'.'}]},
 read:[{s:'It is a fox.',e:'🦊',o:['🐶','🐸']},{s:'It is a red sock.',e:'🧦',o:['📦','🦊']},{s:'The frog is not hot.',e:'🐸',o:['🔥','🧦']}]},

{id:10,stage:2,title:'התנועה '+L('u')+' כמו ב־'+L('sun'),vowel:'u',
 vintro:['במילים קצרות, האות '+L('<b>u</b>')+' נשמעת כמו <b>אַ</b> קצרה.','תקשיבו: '+L('sun, bus, cup, duck')+'.','השוו: '+L('c<b>a</b>p')+' · '+L('c<b>u</b>p')+'.'],
 vwords:['sun','bus','cup','duck','bug','umbrella'],
 vpairs:[['bus','bas','bis'],['cup','cap','cop'],['duck','dock','deck'],['sun','san','sin']],
 words:{new:['bus','cup','duck'],rev:['sun','umbrella']},
 gram:{id:'q',title:L('Is it …?'),he:'שאלה',
  explain:['כדי לשאול, מעבירים את '+L('<b>Is</b>')+' להתחלה: '+L('It is a duck.')+' → '+L('<b>Is</b> it a duck?'),'עונים בקצרה: '+L('Yes, it is.')+' = כן. '+L("No, it isn't.")+' = לא.','בסוף שאלה יש סימן שאלה '+L('?')],
  ex:[['Is it a duck? Yes, it is.','זה ברווז? כן.','🦆'],["Is it a bus? No, it isn't.",'זה אוטובוס? לא.','☕'],['Is it a cup? Yes, it is.','זה ספל? כן.','☕']],
  p:[{s:'Is it a duck?',e:'🦆',o:['Yes, it is.',"No, it isn't."],x:'בתמונה ברווז, ולכן עונים '+L('<b>Yes</b>, it is')+'.'},
     {s:'Is it a bus?',e:'☕',o:["No, it isn't.",'Yes, it is.'],x:'בתמונה ספל, לא אוטובוס, ולכן '+L("<b>No</b>, it isn't")+'.'},
     {s:'___ it a cup?',e:'☕',o:['Is','It','Am'],x:'שאלה מתחילה ב־'+L('<b>Is</b>')+': '+L('Is it a cup?')},
     {s:'Is it a hat?',e:'🎩',o:['Yes, it is.',"No, it isn't."],x:'בתמונה כובע: '+L('<b>Yes</b>, it is')+'.'}],
  c:[{s:'Is it a bug?',e:'🦆',o:["No, it isn't.",'Yes, it is.'],x:'בתמונה ברווז, לא חרק: '+L("<b>No</b>, it isn't")+'.'},
     {s:'___ it a bus?',e:'🚌',o:['Is','It','Are'],x:'בשאלה '+L('<b>Is</b>')+' בא בהתחלה.'},
     {s:'Is it an umbrella?',e:'☂️',o:['Yes, it is.',"No, it isn't."],x:'בתמונה מטרייה: '+L('<b>Yes</b>, it is')+'.'}]},
 read:[{s:'It is a bus.',e:'🚌',o:['☕','🦆']},{s:'Is it a duck? Yes, it is.',e:'🦆',o:['🐛','☀️']},{s:'The sun is hot.',e:'☀️',o:['🌙','☂️']}]}
];

/* הכלל בשורה אחת, לדף הסיכום של סוף השיעור */
const SHORT={
 this:'מראים דבר אחד ואומרים מה הוא: '+L('<b>This is a</b>')+' ואחריו המילה.',
 aan:'לפני מילה שמתחילה בתנועה ('+L('a e i o u')+') אומרים '+L('<b>an</b>')+'. לפני כל אות אחרת: '+L('<b>a</b>')+'.',
 iyou:L('<b>I am</b>')+' = אני. '+L('<b>You are</b>')+' = אתה / את.',
 heshe:L('<b>He is</b>')+' = הוא. '+L('<b>She is</b>')+' = היא.',
 it:'לחפץ או לחיה אומרים '+L('<b>It is</b>')+' (זה / זו).',
 plural:'יותר מאחד: מוסיפים '+L('<b>s</b>')+' בסוף המילה. '+L('a cat → two cats'),
 wethey:L('<b>We are</b>')+' = אנחנו. '+L('<b>They are</b>')+' = הם / הן.',
 be:L('I → <b>am</b>')+' · '+L('He / She / It → <b>is</b>')+' · '+L('We / You / They → <b>are</b>'),
 not:'כדי לומר "לא" מוסיפים '+L('<b>not</b>')+' אחרי '+L('is')+'. בקיצור: '+L("<b>isn't</b>")+'.',
 q:'בשאלה '+L('<b>Is</b>')+' עובר להתחלה. עונים '+L('Yes, it is.')+' או '+L("No, it isn't.")};
LESSONS.forEach(l=>{l.gram.short=SHORT[l.gram.id]});

/* פירוש בעברית לכל משפט מוקלט (לתרמילון ולדפי הסיכום) */
const SENT_HE={'This is a cat.':'זה חתול.','This is a dog.':'זה כלב.','This is a ball.':'זה כדור.','This is an apple.':'זה תפוח.','This is a hat.':'זה כובע.','This is an egg.':'זאת ביצה.','This is a fish.':'זה דג.','This is an insect.':'זה חרק.',
 'I am Dana.':'אני דנה.','You are Tom.':'אתה תום.','I am a lion!':'אני אריה!','You are a kite!':'אתה עפיפון!','I am a fish!':'אני דג!','You are Dana.':'את דנה.','I am Tom.':'אני תום.',
 'He is Tom.':'הוא תום.','She is Dana.':'היא דנה.','She is a queen.':'היא מלכה.','It is a zebra.':'זו זברה.','It is a box.':'זו קופסה.','It is an umbrella.':'זו מטרייה.','It is a kite.':'זה עפיפון.','It is an egg.':'זו ביצה.',
 'two cats':'שני חתולים','a bag':'תיק אחד','three maps':'שלוש מפות','an ant':'נמלה אחת','two hats':'שני כובעים','a van':'טנדר אחד','three ants':'שלוש נמלים','a map':'מפה אחת',
 'They are hens.':'הן תרנגולות.','We are friends.':'אנחנו חברים.','We are ten.':'אנחנו בני עשר.','They are beds.':'אלה מיטות.','They are red.':'הם אדומים.','It is a bed.':'זו מיטה.','It is a red hen.':'זו תרנגולת אדומה.','ten eggs':'עשר ביצים',
 'I am six.':'אני בן / בת שש.','She is a kid.':'היא ילדה.','They are fish.':'הם דגים.','It is milk.':'זה חלב.','You are six.':'אתה בן שש.','He is a kid.':'הוא ילד.','We are kids.':'אנחנו ילדים.','A sheep is white.':'כבשה היא לבנה.','They are sheep.':'הן כבשים.',
 'It is not a dog.':'זה לא כלב.','It is a sock.':'זה גרב.',"It isn't a fox.":'זה לא שועל.','It is not a box.':'זו לא קופסה.','It is a dog.':'זה כלב.','It is not a fox.':'זה לא שועל.',"It isn't a sock.":'זה לא גרב.','It is a fox.':'זה שועל.','It is a red sock.':'זה גרב אדום.','The frog is not hot.':'לצפרדע לא חם.',
 'Is it a duck? Yes, it is.':'זה ברווז? כן.',"Is it a bus? No, it isn't.":'זה אוטובוס? לא.','Is it a cup?':'זה ספל?','Is it a hat? Yes, it is.':'זה כובע? כן.',"Is it a bug? No, it isn't.":'זה חרק? לא.','Is it a bus?':'זה אוטובוס?','Is it an umbrella? Yes, it is.':'זו מטרייה? כן.','It is a bus.':'זה אוטובוס.','The sun is hot.':'השמש חמה.',
 'This is the moon.':'זה הירח.','This is a kite.':'זה עפיפון.','This is a panda.':'זו פנדה.','This is a tree.':'זה עץ.','This is a bag.':'זה תיק.'};
LESSONS.forEach(l=>l.gram.ex.forEach(([en,he])=>{if(!SENT_HE[en])SENT_HE[en]=he}));

/* בשלב האותיות אין דקדוק: לומדים לזהות, לשמוע ולכתוב כל אות, ומילה ראשונה לכל אות.
   חמשת הכללים הבסיסיים (This is a, a / an, I am, He is, It is) שמורים כאן עד שנחליט באיזה שלב ללמד אותם. */
/* חמשת הכללים הבסיסיים עוברים לשלב 2, אחד לכל שיעור, כי שם מתחילים לקרוא מילים ומשפטים.
   הכללים שהיו בשלב 2 (רבים, We / They, am / is / are, not, Is it?) נדחים לשלב 3. הם שמורים ב־LATER עד שייכתבו שיעורי שלב 3. */
const S1=LESSONS.filter(l=>l.stage===1),S2=LESSONS.filter(l=>l.stage===2);
const LATER=S2.map(l=>({gram:l.gram,read:l.read}));
S2.forEach((l,i)=>{l.gram=S1[i].gram;l.read=S1[i].read});
S1.forEach(l=>{delete l.gram;delete l.read});

/* ---------- שלב 3: כללי קריאה ----------
   כל שיעור: כלל קריאה אחד (pat: איך כותבים את הצליל, hl: מה מדגישים במילה) וכלל דקדוק אחד מ־LATER.
   vpairs: [המילה שמשמיעים, ושתי מילים שנראות דומות אבל נשמעות אחרת]. pex: ההסבר אחרי התשובה. */
const S3=[
{id:11,stage:3,pat:'a_e',hl:'a(?=[^aeiou]e$)|e$',title:'ה־'+L('e')+' השקטה: '+L('a_e')+' כמו ב־'+L('cake'),
 vintro:['ב־'+L('c<b>a</b>t')+' ה־'+L('a')+' קצרה. אבל ב־'+L('cak<b>e</b>')+' יש '+L('e')+' בסוף המילה.','את ה־'+L('e')+' שבסוף לא שומעים. היא כמו קסם: היא הופכת את ה־'+L('a')+' לצליל <b>אֵיי</b>, כמו השם של האות '+L('A')+'.','תקשיבו: '+L('cake, game, plane, name')+'.'],
 pex:'כשיש '+L('e')+' שקטה בסוף, ה־'+L('a')+' נשמעת <b>אֵיי</b>.',
 vwords:['cake','game','plane','snake','name','lake'],
 vpairs:[['name','nam','nem'],['game','gam','gum'],['snake','snak','snek'],['plane','plan','plen']],
 words:{new:['game','plane','snake'],rev:['cat','map']}},
{id:12,stage:3,pat:'ee',hl:'ee',title:'הצליל '+L('ee')+' כמו ב־'+L('tree'),
 vintro:['כששתי '+L('e')+' באות יחד, '+L('<b>ee</b>')+', הן נשמעות כמו <b>אִי</b> ארוכה.','תקשיבו: '+L('tree, bee, sheep, green')+'.','השוו: '+L('b<b>e</b>d')+' (קצרה) מול '+L('b<b>ee</b>')+' (ארוכה).'],
 pex:L('<b>ee</b>')+' נשמעת <b>אִי</b> ארוכה.',
 vwords:['tree','bee','sheep','green','three','feet'],
 vpairs:[['sheep','ship','shop'],['feet','fit','fat'],['green','grin','gran'],['tree','tray','try']],
 words:{new:['bee','sheep','green'],rev:['tree','bed']}},
{id:13,stage:3,pat:'oo',hl:'oo',title:'הצליל '+L('oo')+' כמו ב־'+L('moon'),
 vintro:['כששתי '+L('o')+' באות יחד, '+L('<b>oo</b>')+', הן נשמעות כמו <b>אוּ</b> ארוכה.','תקשיבו: '+L('moon, zoo, spoon, food')+'.','השוו: '+L('d<b>o</b>g')+' (קצרה) מול '+L('m<b>oo</b>n')+' (אוּ ארוכה).'],
 pex:L('<b>oo</b>')+' נשמעת <b>אוּ</b> ארוכה.',
 vwords:['moon','zoo','spoon','food','pool','boot'],
 vpairs:[['moon','man','men'],['pool','pal','pill'],['boot','bat','bit'],['food','fed','fad']],
 words:{new:['zoo','spoon','boot'],rev:['moon','dog']}},
{id:14,stage:3,pat:'ar',hl:'ar',title:'הצליל '+L('ar')+' כמו ב־'+L('car'),
 vintro:['כשאחרי '+L('a')+' בא '+L('r')+', הן נשמעות יחד <b>אָר</b>.','תקשיבו: '+L('car, star, farm, park')+'.','השוו: '+L('c<b>a</b>t')+' מול '+L('c<b>ar</b>')+'.'],
 pex:L('<b>ar</b>')+' נשמעת <b>אָר</b>.',
 vwords:['car','star','farm','park','arm','shark'],
 vpairs:[['car','cat','cap'],['farm','fan','fun'],['arm','am','ant'],['park','pack','pick']],
 words:{new:['farm','park','shark'],rev:['car','star']}},
{id:15,stage:3,pat:'or',hl:'or',title:'הצליל '+L('or')+' כמו ב־'+L('fork'),
 vintro:['כשאחרי '+L('o')+' בא '+L('r')+', הן נשמעות יחד <b>אוֹר</b>, כמו המילה "אור" בעברית.','תקשיבו: '+L('fork, horse, corn, storm')+'.','השוו: '+L('f<b>o</b>x')+' מול '+L('f<b>or</b>k')+'.'],
 pex:L('<b>or</b>')+' נשמעת <b>אוֹר</b>.',
 vwords:['fork','horse','corn','storm','sport','north'],
 vpairs:[['fork','fox','fix'],['corn','can','con'],['storm','stem','stop'],['sport','spot','spit']],
 words:{new:['fork','corn','storm'],rev:['horse','fox']}}];
/* הכללים שחיכו ב־LATER (רבים, We / They, am / is / are, not, Is it?) נכנסים כאן, אחד לכל שיעור */
S3.forEach((l,i)=>{l.gram=LATER[i].gram;l.read=LATER[i].read;LESSONS.push(l)});

/* ---------- שלב 4: פעולות. צירוף אותיות אחד, כלל אחד ו־3 פעלים בכל שיעור ---------- */
const S4=[
{id:16,stage:4,pat:'sh',hl:'sh',title:'הצירוף '+L('sh')+' כמו ב־'+L('ship'),
 vintro:['כש־'+L('s')+' ו־'+L('h')+' באות יחד, '+L('<b>sh</b>')+', הן נשמעות כמו <b>ש</b> בעברית.','תקשיבו: '+L('ship, shoe, fish, sheep')+'.','השוו: '+L('<b>s</b>ip')+' מול '+L('<b>sh</b>ip')+'.'],
 pex:L('<b>sh</b>')+' נשמעות יחד <b>ש</b>.',
 vwords:['ship','shoe','fish','sheep','shell','shark'],
 vpairs:[['ship','sip','hip'],['shell','sell','tell'],['fish','fix','fist'],['shoe','sue','zoo']],
 words:{new:['swim','run','jump'],rev:['fish','frog']},
 gram:{id:'can',title:L("I can / I can't"),he:'יכול, יודע / לא יכול',
  explain:[L('<b>can</b>')+' = יכול / יודע לעשות. '+L('I can swim.')+' = אני יודע לשחות.',L("<b>can't</b>")+' = לא יכול. '+L("I can't fly.")+' = אני לא יכול לעוף.',L('can')+' לא משתנה: '+L('I can, you can, he can, a fish can')+'. ואחריו בא פועל, כמו '+L('swim, run, jump')+'.'],
  ex:[['I can swim.','אני יודע לשחות.','🏊'],["I can't fly.",'אני לא יכול לעוף.','🪽'],['A fish can swim.','דג יודע לשחות.','🐟']],
  p:[{s:'I ___ swim.',e:'🏊',o:['can','am','is'],x:'יודע לשחות: '+L('I <b>can</b> swim')+'.'},
     {s:'A bird ___ fly.',e:'🐦',o:['can','is','are'],x:'ציפור יכולה לעוף: '+L('A bird <b>can</b> fly')+'.'},
     {s:'A fish ___ run.',e:'🐟',o:["can't",'can'],x:'לדג אין רגליים, הוא לא יכול לרוץ: '+L("<b>can't</b>")+'.'},
     {s:'I can ___.',e:'🏃',o:['run','swim','fly'],x:'בתמונה ילד רץ: '+L('<b>run</b>')+' = לרוץ.'}],
  c:[{s:'A dog ___ fly.',e:'🐶',o:["can't",'can'],x:'כלב לא עף: '+L("A dog <b>can't</b> fly")+'.'},
     {s:'I can ___.',e:'🤸',o:['jump','swim','fly'],x:L('<b>jump</b>')+' = לקפוץ.'},
     {s:'A frog ___ jump.',e:'🐸',o:['can',"can't"],x:'צפרדע קופצת: '+L('A frog <b>can</b> jump')+'.'}]},
 read:[{s:'I can run.',e:'🏃',o:['🏊','😴']},{s:'A fish can swim.',e:'🐟',o:['🐦','🐶']},{s:"A dog can't fly.",e:'🐶',o:['🐦','🦋']}]},
{id:17,stage:4,pat:'ch',hl:'ch',title:'הצירוף '+L('ch')+' כמו ב־'+L('cheese'),
 vintro:['כש־'+L('c')+' ו־'+L('h')+' באות יחד, '+L('<b>ch</b>')+', הן נשמעות כמו <b>צ׳</b>, כמו בצ׳יפס.','תקשיבו: '+L('cheese, chicken, cherry, lunch')+'.','גם '+L('<b>tch</b>')+' נשמעת ככה: '+L('wa<b>tch</b>')+'.'],
 pex:L('<b>ch</b>')+' נשמעות יחד <b>צ׳</b>.',
 vwords:['cheese','chicken','cherry','peach','lunch','watch'],
 vpairs:[['cheese','tease','please'],['cherry','sherry','berry'],['peach','peace','pea'],['chicken','kitchen','thicken']],
 words:{new:['eat','drink','sleep'],rev:['run','jump']},
 gram:{id:'like',title:L("I like / I don't like"),he:'אוהב / לא אוהב',
  explain:[L('<b>I like</b>')+' = אני אוהב. '+L('I like cheese.')+' = אני אוהב גבינה.',L("<b>I don't like</b>")+' = אני לא אוהב. '+L("I don't like rain.")+' = אני לא אוהב גשם.','אפשר לאהוב דבר ('+L('I like pizza')+') או פעולה: '+L('I like <b>to</b> swim')+' = אני אוהב לשחות.'],
  ex:[['I like cheese.','אני אוהב גבינה.','🧀'],["I don't like rain.",'אני לא אוהב גשם.','🌧️'],['I like to swim.','אני אוהב לשחות.','🏊']],
  p:[{s:'I ___ cheese.',e:'🧀😋',o:['like','am','is'],x:'אוהב: '+L('I <b>like</b> cheese')+'.'},
     {s:'I ___ like rain.',e:'🌧️😖',o:["don't",'not',"isn't"],x:'לא אוהב: '+L("I <b>don't</b> like")+'. את '+L('not')+' לבד לא שמים כאן.'},
     {t:'איזה משפט מתאים לתמונה?',e:'🍕😋',o:['I like pizza.',"I don't like pizza."],x:'הפרצוף שמח, ולכן '+L('I <b>like</b> pizza')+'.'},
     {s:'I like to ___.',e:'😴',o:['sleep','eat','drink'],x:L('<b>sleep</b>')+' = לישון.'}],
  c:[{s:'I ___ chicken.',e:'🍗😋',o:['like','am','are'],x:L('I <b>like</b> chicken')+' = אני אוהב עוף.'},
     {t:'איזה משפט מתאים לתמונה?',e:'🐍😨',o:["I don't like snakes.",'I like snakes.'],x:'הפרצוף מפחד, ולכן '+L("I <b>don't</b> like")+'.'},
     {s:'I like to ___ milk.',e:'🥛',o:['drink','eat','sleep'],x:'חלב שותים: '+L('<b>drink</b>')+'.'}]},
 read:[{s:'I like cheese.',e:'🧀',o:['🍒','🍗']},{s:'I like to eat.',e:'😋',o:['😴','🏃']},{s:'I like to sleep.',e:'😴',o:['🏊','🥤']}]},
{id:18,stage:4,pat:'th',hl:'th',title:'הצירוף '+L('th')+' כמו ב־'+L('three'),
 vintro:['כש־'+L('t')+' ו־'+L('h')+' באות יחד, '+L('<b>th</b>')+', שמים את קצה הלשון בין השיניים ונושפים.','תקשיבו: '+L('three, bath, teeth, mouth')+'.','השוו: '+L('<b>t</b>ree')+' מול '+L('<b>th</b>ree')+'.'],
 pex:L('<b>th</b>')+': הלשון בין השיניים.',
 vwords:['three','bath','teeth','mouth','thank you','think'],
 vpairs:[['three','tree','free'],['bath','bat','bad'],['mouth','mouse','mount'],['think','sink','pink']],
 words:{new:['sit','stand','open'],rev:['eat','sleep']},
 gram:{id:'cmd',title:L('Sit down! Stand up!'),he:'הוראות',
  explain:['כדי להגיד למישהו מה לעשות, מתחילים בפעולה. בלי '+L('I')+' ובלי '+L('you')+'.',L('<b>Sit</b> down.')+' = שבו. '+L('<b>Stand</b> up.')+' = קומו. '+L('<b>Open</b> the door.')+' = פתחו את הדלת.','כדי לבקש יפה מוסיפים '+L('<b>please</b>')+' = בבקשה.'],
  ex:[['Sit down, please.','שבו בבקשה.','🪑'],['Stand up!','קומו!','🧍'],['Open the door.','פתחו את הדלת.','🚪']],
  p:[{s:'___ down, please.',e:'🪑',o:['Sit','Stand','Open'],x:'יושבים: '+L('<b>Sit</b> down')+'.'},
     {s:'Stand ___!',e:'🧍',o:['up','down','on'],x:'קמים למעלה: '+L('Stand <b>up</b>')+'.'},
     {s:'___ the door.',e:'🚪',o:['Open','Sit','Stand'],x:'פותחים דלת: '+L('<b>Open</b> the door')+'.'},
     {s:'___ your teeth.',e:'🪥',o:['Brush','Open','Sit'],x:'מצחצחים שיניים: '+L('<b>Brush</b> your teeth')+'.'}],
  c:[{s:'Sit ___!',e:'🪑',o:['down','up','on'],x:'יושבים למטה: '+L('Sit <b>down</b>')+'.'},
     {s:'___ up!',e:'🧍',o:['Stand','Sit','Open'],x:L('<b>Stand</b> up')+' = קומו.'},
     {s:'Open the ___.',e:'🪟',o:['window','door','teeth'],x:'בתמונה חלון: '+L('<b>window</b>')+'.'}]},
 read:[{s:'Brush your teeth.',e:'🪥',o:['🛁','🚪']},{s:'Open the door.',e:'🚪',o:['🪑','🦷']},{s:'Sit down, please.',e:'🪑',o:['🚪','🧍']}]},
{id:19,stage:4,pat:'ck',hl:'ck',title:'הצירוף '+L('ck')+' כמו ב־'+L('duck'),
 vintro:[L('<b>ck</b>')+' נשמעות יחד כמו '+L('k')+' אחת, <b>ק</b>.','הן באות בסוף מילה, אחרי תנועה קצרה: '+L('du<b>ck</b>, so<b>ck</b>, clo<b>ck</b>')+'.','תקשיבו: '+L('duck, sock, clock, truck')+'.'],
 pex:L('<b>ck</b>')+' נשמעות <b>ק</b> אחת.',
 vwords:['duck','sock','clock','truck','rock','chicken'],
 vpairs:[['clock','clog','clot'],['rock','rot','rod'],['truck','trunk','track'],['duck','dug','dock']],
 words:{new:['sing','dance','play'],rev:['swim','run']},
 gram:{id:'canq',title:L('Can you …?'),he:'שאלה עם יכול',
  explain:['כדי לשאול, מעבירים את '+L('<b>Can</b>')+' להתחלה: '+L('You can swim.')+' → '+L('<b>Can</b> you swim?'),'עונים: '+L('Yes, I can.')+' = כן. '+L("No, I can't.")+' = לא.','על חיה או חפץ עונים עם '+L('it')+': '+L('Can a duck swim? Yes, it can.')],
  ex:[['Can you swim? Yes, I can.','אתה יודע לשחות? כן.','🏊'],["Can you fly? No, I can't.",'אתה יכול לעוף? לא.','🪽'],['Can a duck swim? Yes, it can.','ברווז יודע לשחות? כן.','🦆']],
  p:[{s:'Can you swim?',e:'🏊',o:['Yes, I can.',"No, I can't."],x:'בתמונה ילד שוחה: '+L('<b>Yes</b>, I can')+'.'},
     {s:'Can you fly?',e:'🧒',o:["No, I can't.",'Yes, I can.'],x:'ילדים לא עפים: '+L("<b>No</b>, I can't")+'.'},
     {s:'___ you run?',e:'🏃',o:['Can','Is','Am'],x:'שאלה עם יכול מתחילה ב־'+L('<b>Can</b>')+'.'},
     {s:'Can you ___?',e:'🎤',o:['sing','swim','sleep'],x:'בתמונה מיקרופון: '+L('<b>sing</b>')+' = לשיר.'}],
  c:[{s:'___ you dance?',e:'💃',o:['Can','Are','Is'],x:L('<b>Can</b> you dance?')+' = את יודעת לרקוד?'},
     {s:'Can a fish run?',e:'🐟',o:["No, it can't.",'Yes, it can.'],x:'דג לא רץ, ועל חיה אומרים '+L('it')+': '+L("No, it can't")+'.'},
     {s:'Can a duck swim?',e:'🦆',o:['Yes, it can.',"No, it can't."],x:'ברווז שוחה: '+L('Yes, it can')+'.'}]},
 read:[{s:'Can you sing? Yes, I can.',e:'🎤',o:['🧦','🕐']},{s:'The duck can swim.',e:'🦆',o:['🚚','🧦']},{s:'I like to play.',e:'🧸',o:['🪨','🕐']}]},
{id:20,stage:4,pat:'ng',hl:'ng',title:'הצירוף '+L('ng')+' כמו ב־'+L('king'),
 vintro:[L('<b>ng</b>')+' נשמעות יחד כמו <b>נ</b> שיוצאת מהאף, בלי <b>ג</b> ברורה בסוף.','תקשיבו: '+L('king, ring, sing, song')+'.','השוו: '+L('ki<b>n</b>')+' מול '+L('ki<b>ng</b>')+'.'],
 pex:L('<b>ng</b>')+' נשמעת <b>נ</b> מהאף.',
 vwords:['king','ring','sing','song','morning','spring'],
 vpairs:[['king','kin','kick'],['ring','rink','rig'],['song','son','sock'],['sing','sink','sin']],
 words:{new:['walk','write','draw'],rev:['sing','dance']},
 gram:{id:'andbut',title:L('and / but'),he:'ו־ / אבל',
  explain:['מילות קישור מחברות שני חלקים למשפט אחד.',L('<b>and</b>')+' = ו־ (גם וגם): '+L('I like cats <b>and</b> dogs.')+' = אני אוהב חתולים וכלבים.',L('<b>but</b>')+' = אבל (משהו הפוך): '+L("I can swim <b>but</b> I can't fly.")+' = אני יודע לשחות אבל לא לעוף.'],
  ex:[['I can sing and dance.','אני יודע לשיר ולרקוד.','💃'],["I can swim but I can't fly.",'אני יודע לשחות, אבל לא לעוף.','🏊'],['I like cats and dogs.','אני אוהב חתולים וכלבים.','🐱🐶']],
  p:[{s:'I like cats ___ dogs.',e:'🐱🐶',o:['and','but','of'],x:'גם חתולים וגם כלבים: '+L('<b>and</b>')+'.'},
     {s:"I can run ___ I can't fly.",e:'🏃',o:['but','and','for'],x:'יכול לרוץ, אבל לא לעוף. משהו הפוך: '+L('<b>but</b>')+'.'},
     {s:'I can sing ___ dance.',e:'🎤💃',o:['and','but','on'],x:'גם לשיר וגם לרקוד: '+L('<b>and</b>')+'.'},
     {s:"A fish can swim ___ it can't walk.",e:'🐟',o:['but','and','with'],x:'שוחה, אבל לא הולך. הפוך: '+L('<b>but</b>')+'.'}],
  c:[{s:'I like milk ___ cookies.',e:'🥛🍪',o:['and','but','of'],x:'גם חלב וגם עוגיות: '+L('<b>and</b>')+'.'},
     {s:"I like cats ___ I don't like snakes.",e:'🐱🐍',o:['but','and','for'],x:'אוהב, אבל לא אוהב. הפוך: '+L('<b>but</b>')+'.'},
     {s:'The king ___ the queen.',e:'🤴👸',o:['and','but','on'],x:'המלך והמלכה: '+L('<b>and</b>')+'.'}]},
 read:[{s:'The king can sing.',e:'🤴',o:['💍','🌷']},{s:'I can walk and run.',e:'🚶',o:['🐟','💍']},{s:"I can draw but I can't fly.",e:'🖍️',o:['🌷','🤴']}]}];
const SHORT4={can:L('<b>can</b>')+' = יכול / יודע. '+L("<b>can't</b>")+' = לא יכול. אחריו בא פועל.',
 like:L('<b>I like</b>')+' = אני אוהב. '+L("<b>I don't like</b>")+' = אני לא אוהב.',
 cmd:'הוראה מתחילה בפעולה: '+L('<b>Sit</b> down. <b>Stand</b> up. <b>Open</b> the door.'),
 canq:'שאלה: '+L('<b>Can</b> you …?')+' עונים '+L('Yes, I can.')+' או '+L("No, I can't."),
 andbut:L('<b>and</b>')+' = ו־ (גם וגם). '+L('<b>but</b>')+' = אבל (משהו הפוך).'};
S4.forEach(l=>{l.gram.short=SHORT4[l.gram.id];l.gram.ex.forEach(([en,he])=>{if(!SENT_HE[en])SENT_HE[en]=he});LESSONS.push(l)});
Object.assign(SENT_HE,{'I can run.':'אני יודע לרוץ.',"A dog can't fly.":'כלב לא יכול לעוף.','A bird can fly.':'ציפור יכולה לעוף.',"A fish can't run.":'דג לא יכול לרוץ.','I can jump.':'אני יודע לקפוץ.','A frog can jump.':'צפרדע יודעת לקפוץ.',
 'I like to eat.':'אני אוהב לאכול.','I like to sleep.':'אני אוהב לישון.','I like pizza.':'אני אוהב פיצה.',"I don't like snakes.":'אני לא אוהב נחשים.','I like chicken.':'אני אוהב עוף.','I like to drink milk.':'אני אוהב לשתות חלב.',
 'Brush your teeth.':'צחצחו שיניים.','Open the window.':'פתחו את החלון.','Sit down!':'שבו!',
 'Can you run?':'אתה יודע לרוץ?','Can you sing?':'אתה יודע לשיר?','Can you dance?':'את יודעת לרקוד?','Can you sing? Yes, I can.':'אתה יודע לשיר? כן.','The duck can swim.':'הברווז יודע לשחות.','I like to play.':'אני אוהב לשחק.',
 'I can run but I can\'t fly.':'אני יודע לרוץ אבל לא לעוף.','A fish can swim but it can\'t walk.':'דג יודע לשחות אבל לא ללכת.','I like milk and cookies.':'אני אוהב חלב ועוגיות.','I like cats but I don\'t like snakes.':'אני אוהב חתולים אבל לא נחשים.','The king and the queen.':'המלך והמלכה.',
 'The king can sing.':'המלך יודע לשיר.','I can walk and run.':'אני יודע ללכת ולרוץ.','I can draw but I can\'t fly.':'אני יודע לצייר אבל לא לעוף.'});

/* ---------- שלב 5: רבים, יש ואין. צירוף תנועות אחד, כלל אחד ו־3 מילים בכל שיעור ---------- */
const S5=[
{id:21,stage:5,pat:'ai',hl:'ai',title:'הצירוף '+L('ai')+' כמו ב־'+L('rain'),
 vintro:['כש־'+L('a')+' ו־'+L('i')+' באות יחד, '+L('<b>ai</b>')+', הן נשמעות כמו <b>אֵיי</b>, כמו השם של האות '+L('A')+'.','תקשיבו: '+L('rain, train, tail, snail')+'.','השוו: '+L('r<b>a</b>n')+' מול '+L('r<b>ai</b>n')+'.'],
 pex:L('<b>ai</b>')+' נשמעות יחד <b>אֵיי</b>.',
 vwords:['rain','train','tail','paint','snail','mail'],
 vpairs:[['rain','ran','run'],['tail','tell','tall'],['paint','pant','pen'],['train','tree','try']],
 words:{new:['dish','brush','dress'],rev:['box','bus']},
 gram:{id:'es',title:L('box → boxes'),he:'רבים עם '+L('es'),
  explain:['כבר למדנו: ברבים מוסיפים '+L('s')+'. '+L('cat → cat<b>s</b>')+'.','אבל כשהמילה נגמרת ב־'+L('s, x, sh, ch')+', מוסיפים '+L('<b>es</b>')+', כי ככה קל יותר להגיד אותה.',[L('box → box<b>es</b>'),L('bus → bus<b>es</b>'),L('dish → dish<b>es</b>'),L('watch → watch<b>es</b>')].join(', ')+'.'],
  ex:[['One box, two boxes.','קופסה אחת, שתי קופסאות.','📦'],['One bus, two buses.','אוטובוס אחד, שני אוטובוסים.','🚌'],['One dish, two dishes.','צלחת אחת, שתי צלחות.','🍽️']],
  p:[{s:'I see two ___.',e:'📦📦',o:['boxes','boxs','box'],x:L('box')+' נגמרת ב־'+L('x')+', ולכן מוסיפים '+L('es')+': '+L('box<b>es</b>')+'.'},
     {s:'I see three ___.',e:'🚌🚌🚌',o:['buses','buss','bus'],x:L('bus')+' נגמרת ב־'+L('s')+', ולכן '+L('bus<b>es</b>')+'.'},
     {s:'I see two ___.',e:'🐱🐱',o:['cats','cates','cat'],x:L('cat')+' נגמרת ב־'+L('t')+'. מספיק '+L('s')+': '+L('cat<b>s</b>')+'.'},
     {s:'I see two ___.',e:'🦊🦊',o:['foxes','foxs','fox'],x:L('fox')+' נגמרת ב־'+L('x')+', ולכן '+L('fox<b>es</b>')+'.'}],
  c:[{s:'I see two ___.',e:'🍽️🍽️',o:['dishes','dishs','dish'],x:L('dish')+' נגמרת ב־'+L('sh')+', ולכן '+L('dish<b>es</b>')+'.'},
     {s:'I see two ___.',e:'👗👗',o:['dresses','dresss','dress'],x:L('dress')+' נגמרת ב־'+L('s')+', ולכן '+L('dress<b>es</b>')+'.'},
     {s:'I see three ___.',e:'🐶🐶🐶',o:['dogs','doges','dog'],x:L('dog')+' נגמרת ב־'+L('g')+'. מספיק '+L('s')+': '+L('dog<b>s</b>')+'.'}]},
 read:[{s:'I see two foxes.',e:'🦊',o:['🚌','🍽️']},{s:'I see three buses.',e:'🚌',o:['📦','🦊']},{s:'I like my dress.',e:'👗',o:['🍽️','🪥']}]},
{id:22,stage:5,pat:'ay',hl:'ay',title:'הצירוף '+L('ay')+' כמו ב־'+L('day'),
 vintro:[L('<b>ay</b>')+' נשמעות כמו '+L('ai')+': <b>אֵיי</b>.','ההבדל: '+L('ai')+' באה באמצע המילה ('+L('r<b>ai</b>n')+'), ו־'+L('ay')+' באה בסוף ('+L('d<b>ay</b>')+').','תקשיבו: '+L('day, play, say, gray')+'.'],
 pex:L('<b>ay</b>')+' בסוף המילה נשמעת <b>אֵיי</b>.',
 vwords:['day','play','say','gray','way'],
 vpairs:[['day','dad','do'],['say','sea','saw'],['gray','green','grow'],['play','plan','plate']],
 words:{new:['man','woman','child'],rev:['fish','sheep']},
 gram:{id:'irr',title:L('man → men'),he:'רבים מיוחדים',
  explain:['יש מילים שלא מקבלות '+L('s')+' ברבים. הן משתנות בעצמן.',[L('man → <b>men</b>'),L('woman → <b>women</b>'),L('child → <b>children</b>'),L('foot → <b>feet</b>'),L('tooth → <b>teeth</b>'),L('mouse → <b>mice</b>')].join(', ')+'.','ויש מילים שנשארות אותו דבר: '+L('one fish, two <b>fish</b>')+'. '+L('one sheep, two <b>sheep</b>')+'.'],
  ex:[['One man, two men.','איש אחד, שני אנשים.','👨'],['One child, two children.','ילד אחד, שני ילדים.','🧒'],['One fish, two fish.','דג אחד, שני דגים.','🐟']],
  p:[{s:'I see two ___.',e:'👨👨',o:['men','mans','man'],x:L('man')+' ברבים: '+L('<b>men</b>')+'. לא מוסיפים '+L('s')+'.'},
     {s:'I see three ___.',e:'🧒🧒🧒',o:['children','childs','child'],x:L('child')+' ברבים: '+L('<b>children</b>')+'.'},
     {s:'I see two ___.',e:'🐟🐟',o:['fish','fishes','fishs'],x:L('fish')+' נשאר '+L('<b>fish</b>')+' גם ברבים.'},
     {s:'I see two ___.',e:'🐭🐭',o:['mice','mouses','mouse'],x:L('mouse')+' ברבים: '+L('<b>mice</b>')+'.'}],
  c:[{s:'I see two ___.',e:'👩👩',o:['women','womans','woman'],x:L('woman')+' ברבים: '+L('<b>women</b>')+'.'},
     {s:'I see three ___.',e:'🐑🐑🐑',o:['sheep','sheeps','sheepes'],x:L('sheep')+' נשאר '+L('<b>sheep</b>')+' גם ברבים.'},
     {s:'Brush your ___.',e:'🦷',o:['teeth','tooths','tooth'],x:L('tooth')+' = שן. ברבים: '+L('<b>teeth</b>')+'.'}]},
 read:[{s:'I see two men.',e:'👨',o:['🐭','🐑']},{s:'I see three sheep.',e:'🐑',o:['🐟','🧒']},{s:'The children can play.',e:'🧒',o:['🐭','👨']}]},
{id:23,stage:5,pat:'oa',hl:'oa',title:'הצירוף '+L('oa')+' כמו ב־'+L('boat'),
 vintro:['כש־'+L('o')+' ו־'+L('a')+' באות יחד, '+L('<b>oa</b>')+', שומעים רק <b>אוֹ</b> ארוכה, כמו השם של האות '+L('O')+'. ה־'+L('a')+' שקטה.','תקשיבו: '+L('boat, goat, coat, soap')+'.','השוו: '+L('c<b>o</b>t')+' מול '+L('c<b>oa</b>t')+'.'],
 pex:L('<b>oa</b>')+' נשמעות <b>אוֹ</b> ארוכה.',
 vwords:['boat','goat','coat','road','soap','toast'],
 vpairs:[['boat','but','bit'],['coat','cat','cut'],['road','red','rid'],['soap','soup','sip']],
 words:{new:['doll','gift','robot'],rev:['cat','dog']},
 gram:{id:'have',title:L('I have / she has'),he:'יש לי / יש לה',
  explain:[L('<b>have</b>')+' = יש ל־. '+L('I have a dog.')+' = יש לי כלב.','עם '+L('I, you, we, they')+' אומרים '+L('<b>have</b>')+'.','עם '+L('he, she, it')+' אומרים '+L('<b>has</b>')+': '+L('She has a doll.')+' = יש לה בובה.'],
  ex:[['I have a dog.','יש לי כלב.','🐶'],['She has a doll.','יש לה בובה.','🪆'],['He has a robot.','יש לו רובוט.','🤖']],
  p:[{s:'I ___ a dog.',e:'🐶',o:['have','has','is'],x:'עם '+L('I')+' אומרים '+L('<b>have</b>')+'.'},
     {s:'She ___ a doll.',e:'👧🪆',o:['has','have','is'],x:'עם '+L('she')+' אומרים '+L('<b>has</b>')+'.'},
     {s:'He ___ a robot.',e:'👦🤖',o:['has','have','are'],x:'עם '+L('he')+' אומרים '+L('<b>has</b>')+'.'},
     {s:'We ___ a gift.',e:'🎁',o:['have','has','is'],x:'עם '+L('we')+' אומרים '+L('<b>have</b>')+'.'}],
  c:[{s:'They ___ a cat.',e:'🐱',o:['have','has','is'],x:'עם '+L('they')+' אומרים '+L('<b>have</b>')+'.'},
     {s:'Dad ___ a boat.',e:'👨⛵',o:['has','have','are'],x:L('Dad')+' = '+L('he')+', ולכן '+L('<b>has</b>')+'.'},
     {s:'I have a ___.',e:'🧥',o:['coat','boat','goat'],x:'בתמונה מעיל: '+L('<b>coat</b>')+'.'}]},
 read:[{s:'I have a doll.',e:'🪆',o:['🤖','🎁']},{s:'He has a boat.',e:'⛵',o:['🧥','🐐']},{s:'She has a gift.',e:'🎁',o:['🪆','🧼']}]},
{id:24,stage:5,pat:'ou',hl:'ou',title:'הצירוף '+L('ou')+' כמו ב־'+L('house'),
 vintro:['כש־'+L('o')+' ו־'+L('u')+' באות יחד, '+L('<b>ou</b>')+', הן נשמעות כמו <b>אָאוּ</b>, כמו כשמשהו כואב: אאוּ!','תקשיבו: '+L('house, mouse, cloud, mouth')+'.','גם '+L('round')+' נשמעת ככה.'],
 pex:L('<b>ou</b>')+' נשמעות יחד <b>אָאוּ</b>.',
 vwords:['house','mouse','cloud','mouth','round'],
 vpairs:[['house','horse','hose'],['cloud','clock','cold'],['mouse','moose','miss'],['round','ring','rain']],
 words:{new:['chair','window','sofa'],rev:['door','bed']},
 gram:{id:'there',title:L('There is / There are'),he:'יש (במקום)',
  explain:['כדי להגיד שיש משהו במקום, אומרים '+L('<b>There is</b>')+' או '+L('<b>There are</b>')+'.',L('<b>There is</b>')+' על דבר אחד: '+L('There is a cat.')+' = יש חתול.',L('<b>There are</b>')+' על שניים ויותר: '+L('There are two dogs.')+' = יש שני כלבים.'],
  ex:[['There is a cat.','יש חתול.','🐱'],['There are two dogs.','יש שני כלבים.','🐶'],['There is a sofa in the house.','יש ספה בבית.','🛋️']],
  p:[{s:'There ___ a cat.',e:'🐱',o:['is','are','am'],x:'חתול אחד: '+L('There <b>is</b>')+'.'},
     {s:'There ___ two dogs.',e:'🐶🐶',o:['are','is','am'],x:'שני כלבים, יותר מאחד: '+L('There <b>are</b>')+'.'},
     {s:'There is a ___ in the sky.',e:'☁️',o:['cloud','mouse','house'],x:'בשמיים יש ענן: '+L('<b>cloud</b>')+'.'},
     {s:'There are three ___.',e:'🪑🪑🪑',o:['chairs','chair','chaires'],x:'שלושה, ולכן ברבים: '+L('chair<b>s</b>')+'.'}],
  c:[{s:'There ___ a mouse in the house.',e:'🐭🏠',o:['is','are'],x:'עכבר אחד: '+L('There <b>is</b>')+'.'},
     {s:'There ___ two windows.',e:'🪟🪟',o:['are','is'],x:'שני חלונות: '+L('There <b>are</b>')+'.'},
     {s:'There is a ___.',e:'🛋️',o:['sofa','chair','window'],x:'בתמונה ספה: '+L('<b>sofa</b>')+'.'}]},
 read:[{s:'There is a mouse.',e:'🐭',o:['🏠','☁️']},{s:'There are two chairs.',e:'🪑',o:['🪟','🛋️']},{s:'There is a cloud.',e:'☁️',o:['🐭','🪑']}]},
{id:25,stage:5,pat:'igh',hl:'igh',title:'הצירוף '+L('igh')+' כמו ב־'+L('night'),
 vintro:[L('<b>igh</b>')+' נשמעות כמו <b>אַיי</b>, כמו השם של האות '+L('I')+'. ה־'+L('g')+' וה־'+L('h')+' שקטות.','תקשיבו: '+L('night, light, right, high')+'.','השוו: '+L('n<b>i</b>t')+' מול '+L('n<b>igh</b>t')+'.'],
 pex:L('<b>igh</b>')+' נשמעות <b>אַיי</b>, ו־'+L('gh')+' שקטות.',
 vwords:['night','light','right','high','flight'],
 vpairs:[['night','net','not'],['light','let','lot'],['right','rat','rot'],['high','hug','hat']],
 words:{new:['pencil','ruler','notebook'],rev:['book','pen']},
 gram:{id:'doq',title:L('Do you have …?'),he:'יש לך …?',
  explain:['כדי לשאול אם יש למישהו משהו, מתחילים ב־'+L('<b>Do</b>')+': '+L('<b>Do</b> you have a pencil?')+' = יש לך עיפרון?','עונים: '+L('Yes, I do.')+' = כן. '+L("No, I don't.")+' = לא.','זוכרים את '+L("don't")+' מ־'+L("I don't like")+'? זה אותו '+L('do')+'.'],
  ex:[['Do you have a pencil? Yes, I do.','יש לך עיפרון? כן.','✏️'],["Do you have a ruler? No, I don't.",'יש לך סרגל? לא.','📏'],['Do you have a notebook?','יש לך מחברת?','📓']],
  p:[{s:'___ you have a pencil?',e:'✏️',o:['Do','Is','Can'],x:'שאלה עם '+L('have')+' מתחילה ב־'+L('<b>Do</b>')+'.'},
     {s:'Do you have a ruler?',e:'📏👍',o:['Yes, I do.',"No, I don't."],x:'האגודל למעלה, יש: '+L('<b>Yes</b>, I do')+'.'},
     {s:'Do you have a notebook?',e:'📓❌',o:["No, I don't.",'Yes, I do.'],x:'יש איקס, אין: '+L("<b>No</b>, I don't")+'.'},
     {s:'Do you have a ___?',e:'✏️',o:['pencil','ruler','notebook'],x:'בתמונה עיפרון: '+L('<b>pencil</b>')+'.'}],
  c:[{s:'___ you have a book?',e:'📖',o:['Do','Are','Can'],x:L('<b>Do</b> you have a book?')+' = יש לך ספר?'},
     {s:'Do you have a pen?',e:'🖊️👍',o:['Yes, I do.',"No, I don't."],x:'יש: '+L('<b>Yes</b>, I do')+'.'},
     {s:'Do you have a dog?',e:'🐶❌',o:["No, I don't.",'Yes, I do.'],x:'אין כלב: '+L("<b>No</b>, I don't")+'.'}]},
 read:[{s:'I have a pencil and a ruler.',e:'✏️',o:['🌃','📓']},{s:'It is night.',e:'🌃',o:['☀️','💡']},{s:'Turn on the light.',e:'💡',o:['🌃','✏️']}]}];
const SHORT5={es:'אחרי '+L('s, x, sh, ch')+' מוסיפים '+L('<b>es</b>')+': '+L('box<b>es</b>, bus<b>es</b>')+'.',
 irr:'רבים מיוחדים: '+['men','women','children','feet','teeth','mice'].map(L).join(', ')+'. ו־'+L('fish, sheep')+' לא משתנות.',
 have:L('I, you, we, they <b>have</b>')+'. '+L('he, she, it <b>has</b>')+'.',
 there:L('<b>There is</b>')+' על אחד. '+L('<b>There are</b>')+' על כמה.',
 doq:L('<b>Do</b> you have …?')+' עונים '+L('Yes, I do.')+' או '+L("No, I don't.")};
S5.forEach(l=>{l.gram.short=SHORT5[l.gram.id];l.gram.ex.forEach(([en,he])=>{if(!SENT_HE[en])SENT_HE[en]=he});LESSONS.push(l)});
Object.assign(SENT_HE,{'I see two boxes.':'אני רואה שתי קופסאות.','I see three buses.':'אני רואה שלושה אוטובוסים.','I see two cats.':'אני רואה שני חתולים.','I see two foxes.':'אני רואה שני שועלים.','I see two dishes.':'אני רואה שתי צלחות.','I see two dresses.':'אני רואה שתי שמלות.','I see three dogs.':'אני רואה שלושה כלבים.','I like my dress.':'אני אוהבת את השמלה שלי.',
 'I see two men.':'אני רואה שני אנשים.','I see three children.':'אני רואה שלושה ילדים.','I see two fish.':'אני רואה שני דגים.','I see two mice.':'אני רואה שני עכברים.','I see two women.':'אני רואה שתי נשים.','I see three sheep.':'אני רואה שלוש כבשים.','The children can play.':'הילדים יכולים לשחק.',
 'I have a dog.':'יש לי כלב.','She has a doll.':'יש לה בובה.','He has a robot.':'יש לו רובוט.','We have a gift.':'יש לנו מתנה.','They have a cat.':'יש להם חתול.','Dad has a boat.':'לאבא יש סירה.','I have a coat.':'יש לי מעיל.','I have a doll.':'יש לי בובה.','He has a boat.':'יש לו סירה.','She has a gift.':'יש לה מתנה.',
 'There is a cloud in the sky.':'יש ענן בשמיים.','There are three chairs.':'יש שלושה כיסאות.','There is a mouse in the house.':'יש עכבר בבית.','There are two windows.':'יש שני חלונות.','There is a sofa.':'יש ספה.','There is a mouse.':'יש עכבר.','There are two chairs.':'יש שני כיסאות.','There is a cloud.':'יש ענן.',
 'Do you have a pencil?':'יש לך עיפרון?','Do you have a ruler? Yes, I do.':'יש לך סרגל? כן.',"Do you have a notebook? No, I don't.":'יש לך מחברת? לא.','Do you have a book?':'יש לך ספר?','Do you have a pen? Yes, I do.':'יש לך עט? כן.',"Do you have a dog? No, I don't.":'יש לך כלב? לא.','I have a pencil and a ruler.':'יש לי עיפרון וסרגל.','It is night.':'עכשיו לילה.','Turn on the light.':'תדליקו את האור.'});

/* ---------- שלב 6: זמנים. צליל אחד, כלל אחד ו־3 מילים בכל שיעור ---------- */
const S6=[
{id:26,stage:6,pat:'ow',hl:'ow',title:'הצירוף '+L('ow')+' כמו ב־'+L('cow'),
 vintro:['כש־'+L('o')+' ו־'+L('w')+' באות יחד, '+L('<b>ow</b>')+', הן נשמעות כאן <b>אָאוּ</b>, בדיוק כמו '+L('ou')+' ב־'+L('house')+'.','תקשיבו: '+L('cow, now, down, brown')+'.','השוו: '+L('c<b>o</b>t')+' מול '+L('c<b>ow</b>')+'.'],
 pex:L('<b>ow</b>')+' נשמעות כאן <b>אָאוּ</b>.',
 vwords:['cow','now','down','brown','town','crown'],
 vpairs:[['cow','car','cat'],['down','dog','den'],['now','new','no'],['brown','bread','brain']],
 words:{new:['cook','clean','help'],rev:['eat','drink']},
 gram:{id:'pres',title:L('I play / he plays'),he:'מה קורה תמיד',
  explain:['כשמשהו קורה תמיד, או כל יום, אומרים את הפועל כמו שהוא: '+L('I play.')+' = אני משחק.','עם '+L('he, she, it')+' מוסיפים '+L('<b>s</b>')+' לפועל: '+L('He play<b>s</b>.')+' '+L('She cook<b>s</b>.'),L('every day')+' = כל יום. '+L('I play every day.')+' = אני משחק כל יום.'],
  ex:[['I play every day.','אני משחק כל יום.','⚽'],['She cooks.','היא מבשלת.','🍳'],['He helps Mom.','הוא עוזר לאמא.','🤝']],
  p:[{s:'I ___ every day.',e:'🏊',o:['swim','swims','swimming'],x:'עם '+L('I')+' הפועל נשאר כמו שהוא: '+L('I <b>swim</b>')+'.'},
     {s:'She ___ every day.',e:'👧🍳',o:['cooks','cook','cooking'],x:'עם '+L('she')+' מוסיפים '+L('s')+': '+L('She cook<b>s</b>')+'.'},
     {s:'He ___ milk.',e:'👦🥛',o:['drinks','drink','drinking'],x:'עם '+L('he')+' מוסיפים '+L('s')+': '+L('He drink<b>s</b>')+'.'},
     {s:'We ___ the house.',e:'🧹',o:['clean','cleans','cleaning'],x:'עם '+L('we')+' הפועל נשאר כמו שהוא: '+L('We <b>clean</b>')+'.'}],
  c:[{s:'Dad ___ every day.',e:'👨🍳',o:['cooks','cook'],x:L('Dad')+' = '+L('he')+', ולכן '+L('cook<b>s</b>')+'.'},
     {s:'They ___ Mom.',e:'🤝',o:['help','helps'],x:'עם '+L('they')+' בלי '+L('s')+': '+L('They <b>help</b>')+'.'},
     {s:'The cat ___ a lot.',e:'🐱😴',o:['sleeps','sleep'],x:'החתול = '+L('it')+', ולכן '+L('sleep<b>s</b>')+'.'}]},
 read:[{s:'She cooks every day.',e:'🍳',o:['🧹','🥛']},{s:'He drinks milk.',e:'🥛',o:['🍳','🐄']},{s:'I help Mom.',e:'🤝',o:['🧹','👑']}]},
{id:27,stage:6,pat:'er',hl:'er',title:'הצירוף '+L('er')+' כמו ב־'+L('sister'),
 vintro:[L('<b>er</b>')+' נשמעות <b>אֶר</b> קצרה ורכה.','הרבה פעמים '+L('er')+' באה בסוף המילה: '+[L('sist<b>er</b>'),L('teach<b>er</b>'),L('wat<b>er</b>')].join(', ')+'.','תקשיבו: '+L('her, sister, tiger')+'.'],
 pex:L('<b>er</b>')+' נשמעות <b>אֶר</b>.',
 vwords:['her','sister','teacher','tiger','water','flower'],
 vpairs:[['her','hat','hot'],['tiger','tag','toy'],['sister','sit','sad'],['teacher','tea','tree']],
 words:{new:['read','wash','ride'],rev:['run','swim']},
 gram:{id:'ing',title:L('I am eating'),he:'מה קורה עכשיו',
  explain:['כשמשהו קורה <b>עכשיו</b>, ממש ברגע זה, מוסיפים '+L('<b>ing</b>')+' לפועל: '+L('eat → eat<b>ing</b>')+'.','ולפניו '+L('am, is')+' או '+L('are')+', כמו שלמדנו: '+L('I <b>am</b> eating.')+' '+L('She <b>is</b> reading.')+' '+L('They <b>are</b> playing.'),L('I am eating.')+' = אני אוכל עכשיו.'],
  ex:[['I am eating.','אני אוכל עכשיו.','🍽️'],['She is reading.','היא קוראת עכשיו.','📖'],['They are playing.','הם משחקים עכשיו.','⚽']],
  p:[{s:'I am ___.',e:'🧼',o:['washing','wash','washes'],x:'עכשיו: '+L('am')+' ועוד '+L('ing')+': '+L('I am wash<b>ing</b>')+'.'},
     {s:'She ___ reading.',e:'👧📖',o:['is','am','are'],x:'עם '+L('she')+' אומרים '+L('<b>is</b>')+': '+L('She is reading')+'.'},
     {s:'They ___ playing.',e:'👫⚽',o:['are','is','am'],x:'עם '+L('they')+' אומרים '+L('<b>are</b>')+': '+L('They are playing')+'.'},
     {s:'He is ___ a bike.',e:'👦🚲',o:['riding','ride','rides'],x:L('ride')+' נגמרת ב־'+L('e')+' שקטה. מורידים אותה ומוסיפים '+L('ing')+': '+L('rid<b>ing</b>')+'.'}],
  c:[{s:'We ___ eating.',e:'🍽️',o:['are','is'],x:'עם '+L('we')+' אומרים '+L('<b>are</b>')+'.'},
     {s:'Look! The dog is ___.',e:'🐶💤',o:['sleeping','sleep'],x:'עכשיו, ולכן '+L('sleep<b>ing</b>')+'.'},
     {s:'I ___ drinking.',e:'🥛',o:['am','is'],x:'עם '+L('I')+' אומרים '+L('<b>am</b>')+'.'}]},
 read:[{s:'He is riding a bike.',e:'🚲',o:['📖','🧼']},{s:'She is washing the dishes.',e:'🍽️',o:['🚲','🐯']},{s:'I am reading a book.',e:'📖',o:['🍽️','🌸']}]},
{id:28,stage:6,pat:'ir',hl:'ir',title:'הצירוף '+L('ir')+' כמו ב־'+L('bird'),
 vintro:[L('<b>ir</b>')+' נשמעות <b>אֶר</b>, בדיוק כמו '+L('er')+'.','ה־'+L('i')+' כאן לא נשמעת <b>אִי</b>.','תקשיבו: '+L('bird, girl, shirt, first')+'.'],
 pex:L('<b>ir</b>')+' נשמעות <b>אֶר</b>, כמו '+L('er')+'.',
 vwords:['bird','girl','shirt','first','third','circle'],
 vpairs:[['bird','bed','bad'],['girl','goal','gill'],['shirt','short','shut'],['first','fast','fist']],
 words:{new:['happy','sad','tired'],rev:['sleep','play']},
 gram:{id:'was',title:L('was / were'),he:'היה, היו',
  explain:['כשמשהו היה <b>קודם</b>, למשל אתמול, '+L('am')+' ו־'+L('is')+' הופכים ל־'+L('<b>was</b>')+': '+L('I am happy → I <b>was</b> happy')+'.',L('are')+' הופך ל־'+L('<b>were</b>')+': '+L('We are tired → We <b>were</b> tired')+'.',L('<b>was</b>')+' עם '+L('I, he, she, it')+'. '+L('<b>were</b>')+' עם '+L('you, we, they')+'. '+L('yesterday')+' = אתמול.'],
  ex:[['I was happy.','הייתי שמח.','😀'],['She was sad.','היא הייתה עצובה.','😢'],['We were tired.','היינו עייפים.','🥱']],
  p:[{s:'Yesterday I ___ happy.',e:'😀',o:['was','were','am'],x:L('yesterday')+' = אתמול, זה כבר עבר. עם '+L('I')+': '+L('<b>was</b>')+'.'},
     {s:'Yesterday we ___ tired.',e:'🥱',o:['were','was','are'],x:'אתמול, ועם '+L('we')+': '+L('<b>were</b>')+'.'},
     {s:'She ___ sad.',e:'👧😢',o:['was','were'],x:'עם '+L('she')+': '+L('<b>was</b>')+'.'},
     {s:'They ___ happy.',e:'👫😀',o:['were','was'],x:'עם '+L('they')+': '+L('<b>were</b>')+'.'}],
  c:[{s:'He ___ tired.',e:'👦🥱',o:['was','were'],x:'עם '+L('he')+': '+L('<b>was</b>')+'.'},
     {s:'You ___ sad.',e:'😢',o:['were','was'],x:'עם '+L('you')+': '+L('<b>were</b>')+'.'},
     {s:'Yesterday it ___ hot.',e:'☀️',o:['was','were','is'],x:'אתמול, ועם '+L('it')+': '+L('<b>was</b>')+'.'}]},
 read:[{s:'The baby was sad.',e:'😢',o:['😀','🥱']},{s:'We were happy.',e:'😀',o:['😢','🐦']},{s:'The dog was tired.',e:'🥱',o:['😀','👕']}]},
{id:29,stage:6,pat:'ur',hl:'ur',title:'הצירוף '+L('ur')+' כמו ב־'+L('turn'),
 vintro:['גם '+L('<b>ur</b>')+' נשמעות <b>אֶר</b>, כמו '+L('er')+' ו־'+L('ir')+'.','שלוש דרכים לכתוב את אותו צליל: '+[L('h<b>er</b>'),L('b<b>ir</b>d'),L('t<b>ur</b>n')].join(', ')+'.','תקשיבו: '+L('turn, nurse, purple, turtle')+'.'],
 pex:L('<b>ur</b>')+' נשמעות <b>אֶר</b>, כמו '+L('er')+' ו־'+L('ir')+'.',
 vwords:['turn','nurse','hurt','purple','turtle','hamburger'],
 vpairs:[['turn','ten','tin'],['nurse','nose','nest'],['hurt','hat','hot'],['turtle','table','title']],
 words:{new:['look','listen','talk'],rev:['walk','jump']},
 gram:{id:'ed',title:L('play → played'),he:'מה קרה (עבר)',
  explain:['כדי להגיד מה קרה <b>אתמול</b>, מוסיפים '+L('<b>ed</b>')+' לפועל: '+L('play → play<b>ed</b>')+'. '+L('I played.')+' = שיחקתי.','זה אותו דבר עם כולם: '+[L('I played'),L('she played'),L('they played')].join(', ')+'. בלי '+L('s')+'.',L('ed')+' נשמעת לפעמים <b>ט</b>, כמו ב־'+L('jump<b>ed</b>')+', ולפעמים <b>ד</b>, כמו ב־'+L('play<b>ed</b>')+'.'],
  ex:[['I played yesterday.','שיחקתי אתמול.','⚽'],['She jumped.','היא קפצה.','🤸'],['We talked.','דיברנו.','🗣️']],
  p:[{s:'Yesterday I ___.',e:'⚽',o:['played','play','playing'],x:'אתמול, ולכן '+L('play<b>ed</b>')+'.'},
     {s:'Yesterday she ___.',e:'🤸',o:['jumped','jumps','jumping'],x:'אתמול, ולכן '+L('jump<b>ed</b>')+'. בעבר אין '+L('s')+'.'},
     {s:'Yesterday he ___ at the bird.',e:'👀🐦',o:['looked','looks','looking'],x:'אתמול, ולכן '+L('look<b>ed</b>')+'.'},
     {s:'Yesterday we ___ to music.',e:'👂🎵',o:['listened','listen','listens'],x:'אתמול, ולכן '+L('listen<b>ed</b>')+'.'}],
  c:[{s:'Yesterday they ___ a lot.',e:'🗣️',o:['talked','talk'],x:'אתמול, ולכן '+L('talk<b>ed</b>')+'.'},
     {s:'Yesterday I ___ home.',e:'🚶🏠',o:['walked','walk'],x:'אתמול, ולכן '+L('walk<b>ed</b>')+'.'},
     {s:'Yesterday Mom ___ the house.',e:'🧹',o:['cleaned','cleans'],x:'אתמול, ולכן '+L('clean<b>ed</b>')+'.'}]},
 read:[{s:'I walked home.',e:'🚶',o:['🤸','👂']},{s:'She looked at the turtle.',e:'🐢',o:['🚶','⚽']},{s:'The boy jumped.',e:'🤸',o:['🐢','🍔']}]},
{id:30,stage:6,pat:'oi/oy',hl:'oi|oy',title:'הצירוף '+L('oi')+' ו־'+L('oy')+' כמו ב־'+L('boy'),
 vintro:[L('<b>oi</b>')+' ו־'+L('<b>oy</b>')+' נשמעות אותו דבר: <b>אוֹי</b>, כמו כשאומרים "אוֹי!".',L('oi')+' באה באמצע המילה ('+L('c<b>oi</b>n')+'), ו־'+L('oy')+' באה בסוף ('+L('b<b>oy</b>')+').','תקשיבו: '+L('boy, toy, coin, point')+'.'],
 pex:L('<b>oi</b>')+' ו־'+L('<b>oy</b>')+' נשמעות <b>אוֹי</b>.',
 vwords:['boy','toy','coin','point','noise','voice'],
 vpairs:[['boy','bay','bee'],['coin','cone','can'],['toy','tie','two'],['point','paint','pin']],
 words:{new:['yesterday','today','tomorrow'],rev:['cook','play']},
 gram:{id:'when',title:L('every day / now / yesterday'),he:'מתי זה קורה?',
  explain:['מילת זמן עוזרת לבחור את הפועל הנכון.',L('<b>every day</b>')+' = כל יום: '+L('I play every day.'),L('<b>now</b>')+' = עכשיו: '+L('I am playing now.'),L('<b>yesterday</b>')+' = אתמול: '+L('I played yesterday.')],
  ex:[['I play every day.','אני משחק כל יום.','📅'],['I am playing now.','אני משחק עכשיו.','⏰'],['I played yesterday.','שיחקתי אתמול.','⏪']],
  p:[{s:'I ___ every day.',e:'📅⚽',o:['play','played','am playing'],x:L('every day')+' = כל יום, ולכן '+L('I <b>play</b>')+'.'},
     {s:'I ___ now.',e:'⏰⚽',o:['am playing','played','play'],x:L('now')+' = עכשיו, ולכן '+L('I <b>am playing</b>')+'.'},
     {s:'I ___ yesterday.',e:'⏪⚽',o:['played','play','am playing'],x:L('yesterday')+' = אתמול, ולכן '+L('I play<b>ed</b>')+'.'},
     {s:'Look! She ___ now.',e:'👧🍳',o:['is cooking','cooked','cooks'],x:L('now')+' = עכשיו, ולכן '+L('She <b>is cooking</b>')+'.'}],
  c:[{s:'He ___ every day.',e:'👦🍳',o:['cooks','cooked','is cooking'],x:L('every day')+', ועם '+L('he')+': '+L('cook<b>s</b>')+'.'},
     {s:'We ___ yesterday.',e:'🚶',o:['walked','walk','are walking'],x:L('yesterday')+' = אתמול, ולכן '+L('walk<b>ed</b>')+'.'},
     {s:'They ___ now.',e:'🧹',o:['are cleaning','cleaned','clean'],x:L('now')+' = עכשיו, ולכן '+L('They <b>are cleaning</b>')+'.'}]},
 read:[{s:'He cooks every day.',e:'🍳',o:['🧸','🪙']},{s:'We walked yesterday.',e:'🚶',o:['🍳','🧸']},{s:'The boy has a toy.',e:'🧸',o:['🪙','🚶']}]}];
const SHORT6={pres:L('I, you, we, they <b>play</b>')+'. '+L('he, she, it play<b>s</b>')+'.',
 ing:'עכשיו: '+L('am / is / are')+' ועוד '+L('<b>ing</b>')+': '+L('I am eat<b>ing</b>')+'.',
 was:L('I, he, she, it <b>was</b>')+'. '+L('you, we, they <b>were</b>')+'.',
 ed:'עבר: מוסיפים '+L('<b>ed</b>')+': '+L('play<b>ed</b>, jump<b>ed</b>')+'.',
 when:[L('every day → I play'),L('now → I am playing'),L('yesterday → I played')].join(', ')+'.'};
S6.forEach(l=>{l.gram.short=SHORT6[l.gram.id];l.gram.ex.forEach(([en,he])=>{if(!SENT_HE[en])SENT_HE[en]=he});LESSONS.push(l)});
Object.assign(SENT_HE,{'I swim every day.':'אני שוחה כל יום.','She cooks every day.':'היא מבשלת כל יום.','He drinks milk.':'הוא שותה חלב.','We clean the house.':'אנחנו מנקים את הבית.','Dad cooks every day.':'אבא מבשל כל יום.','They help Mom.':'הם עוזרים לאמא.','The cat sleeps a lot.':'החתול ישן הרבה.','I help Mom.':'אני עוזר לאמא.',
 'I am washing.':'אני שוטף עכשיו.','She is reading.':'היא קוראת עכשיו.','They are playing.':'הם משחקים עכשיו.','He is riding a bike.':'הוא רוכב על אופניים.','We are eating.':'אנחנו אוכלים עכשיו.','Look! The dog is sleeping.':'תראו! הכלב ישן.','I am drinking.':'אני שותה עכשיו.','She is washing the dishes.':'היא שוטפת את הצלחות.','I am reading a book.':'אני קורא ספר.',
 'Yesterday I was happy.':'אתמול הייתי שמח.','Yesterday we were tired.':'אתמול היינו עייפים.','She was sad.':'היא הייתה עצובה.','They were happy.':'הם היו שמחים.','He was tired.':'הוא היה עייף.','You were sad.':'היית עצוב.','Yesterday it was hot.':'אתמול היה חם.','The baby was sad.':'התינוק היה עצוב.','We were happy.':'היינו שמחים.','The dog was tired.':'הכלב היה עייף.',
 'Yesterday I played.':'אתמול שיחקתי.','Yesterday she jumped.':'אתמול היא קפצה.','Yesterday he looked at the bird.':'אתמול הוא הסתכל על הציפור.','Yesterday we listened to music.':'אתמול הקשבנו למוזיקה.','Yesterday they talked a lot.':'אתמול הם דיברו הרבה.','Yesterday I walked home.':'אתמול הלכתי הביתה.','Yesterday Mom cleaned the house.':'אתמול אמא ניקתה את הבית.','I walked home.':'הלכתי הביתה.','She looked at the turtle.':'היא הסתכלה על הצב.','The boy jumped.':'הילד קפץ.',
 'I play every day.':'אני משחק כל יום.','I am playing now.':'אני משחק עכשיו.','I played yesterday.':'שיחקתי אתמול.','Look! She is cooking now.':'תראו! היא מבשלת עכשיו.','He cooks every day.':'הוא מבשל כל יום.','We walked yesterday.':'הלכנו אתמול.','They are cleaning now.':'הם מנקים עכשיו.','The boy has a toy.':'לילד יש צעצוע.'});

const LDAYS=[['AB',1],['CD',1],['EF',1],['GH',2],['IJ',2],['KL',3],['MN',3],['OP',3],['QR',4],['ST',4],['UV',5],['WX',5],['YZ',5]].map(([l,b],i)=>({id:'D'+(i+1),n:i+1,letters:l,before:b}));
/* היחידות לפי הסדר: 5 שיעורים ואז סיכום שבוע */
/* היחידות לפי הסדר. בכל שלב: שיעור, שיעור, חזרה, שיעור, שיעור, חזרה, שיעור, סיכום (8 חלקים בפאזל).
   שלב האותיות (0): 13 ימי אותיות, שתי חזרות וסיכום (16 חלקים). חזרה עוברת על כל מה שנלמד עד אליה */
const UNITS=[],REV=(stage,k,o)=>({kind:'review',id:'R'+stage+'ab'[k],stage,n:k+1,...o});
LDAYS.forEach(D=>{UNITS.push({kind:'ld',id:D.id,n:D.n,stage:0,D});if(D.n===4||D.n===9)UNITS.push(REV(0,D.n===4?0:1,{upto:D.n}))});
UNITS.push({kind:'summary',id:'S0',n:0,stage:0,lessons:[]});
LESSONS.forEach((l,i)=>{const k=i%5;UNITS.push({kind:'lesson',id:'L'+l.id,n:l.id,stage:l.stage,lesson:l});if(k===1||k===3)UNITS.push(REV(l.stage,k===1?0:1,{upto:l.id}));if(k===4)UNITS.push({kind:'summary',id:'S'+(i+1)/5,n:(i+1)/5,stage:l.stage,lessons:LESSONS.slice(i-4,i+1)})});

const PRAISE=['Great job!','Well done!','Excellent!','Super!','You did it!','Amazing!'];
/* מילות עידוד: קודם באנגלית ואז אותו דבר בעברית, כדי שהילד יקלוט עוד מילים בדרך */
const CHEER=[['Great job!','עבודה מצוינת!'],['Good job!','עבודה טובה!'],['Well done!','כל הכבוד!'],['Excellent!','מצוין!'],['Super!','סופר!'],['Amazing!','מדהים!'],
 ['You did it!','הצלחתם!'],['Awesome!','אדיר!'],['Perfect!','מושלם!'],['Fantastic!','פנטסטי!'],['Wonderful!','נפלא!'],['Brilliant!','מבריק!'],['Nice!','יפה!'],
 ['Very good!','טוב מאוד!'],["That's right!",'נכון!'],['Correct!','תשובה נכונה!'],['Good thinking!','חשבתם טוב!'],['You are smart!','אתם חכמים!'],
 ['You are a star!','אתם כוכבים!'],['Keep going!','ממשיכים ככה!'],['I am proud of you!','אני גאה בכם!'],['Yes!','כן!']];
/* תשובות נכונות ברצף. מעל 20: כל חמש תשובות */
const STREAK={3:['Three in a row!','שלוש ברצף!'],5:['Five in a row!','חמש ברצף!'],10:['Ten in a row!','עשר ברצף!'],15:['Fifteen in a row!','חמש־עשרה ברצף!'],20:['Twenty in a row!','עשרים ברצף!'],more:['Unstoppable!','אי אפשר לעצור אתכם!']};
const LESSON_END_HE='סיימתם את השיעור!';
/* ההוראות ששושו מקריאה בעברית (בקול של Ava). רק הוראות קבועות, בלי אנגלית בתוכן */
const HE_SAY=['מה שושו רוצה? מקשיבים למילה באנגלית ובוחרים את החפץ.','לא זה. מקשיבים שוב ומנסים עוד פעם.','מקשיבים ובוחרים את התמונה','איזו מילה מתאימה לתמונה?','קוראים את המילה ובוחרים תמונה','מחברים כל אות גדולה לאות הקטנה שלה','מחברים אות גדולה לאות קטנה',
 'מקשיבים: איזו אות שמעתם?','מה האות הקטנה של האות הגדולה?','איזו תמונה מתחילה באות הזאת?','באיזו מילה יש את האות הזאת?','מקשיבים למשפט ובוחרים תמונה',
 'מקשיבים: איזו מילה שמעתם?','מקשיבים: איזו תנועה יש במילה?','קוראים ובוחרים את התמונה','בוחרים את המילה החסרה','בוחרים את התשובה','איזה משפט נכון לתמונה?',
 'הופכים שני קלפים: תמונה והמילה שלה','בוחרים אות ומתרגלים לכתוב אותה','מתאים לתמונה?','מסדרים את המילים למשפט',
 'מתחילים בנקודה הירוקה, ועוברים עם האצבע על הנקודות.','מתחילים שוב בנקודה הירוקה','כותבים לבד עם האצבע, בין הקווים, כמו בדוגמה.'];
const LESSON_END='You finished the lesson!';

/* ---------- השלב המקדים: לפני שיעור 1, לילדים שמתחילים מאפס ----------
   ארבע יחידות קצרות. כל ההסברים בעברית (מוקלטים), והמילים באנגלית כבר מוקלטות.
   צעדים: card (הסבר, ואולי מילים), hear (שומעים ובוחרים תמונה), mean (שומעים ובוחרים פירוש בעברית),
   lang (אנגלית או עברית?), dir (לאיזה כיוון קוראים), first (באיזו אות מתחילה המילה) */
const PW={pizza:['פיצה','🍕'],banana:['בננה','🍌'],chocolate:['שוקולד','🍫'],hamburger:['המבורגר','🍔'],salad:['סלט','🥗'],pasta:['פסטה','🍝'],popcorn:['פופקורן','🍿'],toast:['טוסט','🍞'],
 taxi:['מונית (טקסי)','🚕'],helicopter:['הליקופטר','🚁'],robot:['רובוט','🤖'],guitar:['גיטרה','🎸'],
 hello:['שלום','👋'],goodbye:['להתראות','🚪'],yes:['כן','👍'],no:['לא','👎'],please:['בבקשה','🙏'],'thank you':['תודה','💐'],sorry:['סליחה','😔'],okay:['בסדר','👌'],
 mom:['אמא','👩'],dad:['אבא','👨'],one:['אחת','1️⃣'],two:['שתיים','2️⃣'],three:['שלוש','3️⃣']};
const PRE_TAP='נוגעים בכל תמונה ושומעים את המילה באנגלית. נשמע מוכר?',PRE_SAY='נוגעים בכל מילה, מקשיבים, ואומרים אותה בקול.';
const PRE=[
 {id:'P1',n:1,ic:'😃',title:'אתם כבר יודעים אנגלית!',about:'מילים באנגלית שאתם כבר מכירים מהעברית, כמו פיצה ובננה.',steps:[
  {c:'card',h:'ברוכים הבאים לאנגלית!',say:['ברוכים הבאים! כאן לומדים אנגלית מההתחלה, צעד אחרי צעד.','רוצים לדעת סוד? אתם כבר יודעים כמה מילים באנגלית.','יש מילים שנשמעות כמעט אותו דבר בעברית ובאנגלית. בואו נשמע אותן.']},
  {c:'card',h:'אוכל טעים',say:[PRE_TAP],words:['pizza','banana','chocolate','hamburger']},
  {c:'hear',w:'pizza'},{c:'hear',w:'chocolate'},
  {c:'card',h:'עוד אוכל',say:[PRE_TAP],words:['salad','pasta','popcorn','toast']},
  {c:'hear',w:'pasta'},{c:'hear',w:'popcorn'},{c:'hear',w:'banana'},
  {c:'card',h:'עוד מילים מוכרות',say:[PRE_TAP],words:['taxi','helicopter','robot','guitar']},
  {c:'hear',w:'robot'},{c:'hear',w:'taxi'},{c:'hear',w:'guitar'},{c:'hear',w:'hamburger'},
  {c:'card',h:'כל הכבוד!',ic:'🎉',say:['כל הכבוד! עכשיו אתם יודעים שתים־עשרה מילים באנגלית.','בפעם הבאה נלמד מילים חדשות, רק בהקשבה.']}]},
 {id:'P2',n:2,ic:'👂',title:'מקשיבים לפני שקוראים',about:'מילים שאומרים כל יום, כמו שלום ותודה. רק מקשיבים, בלי לקרוא.',steps:[
  {c:'card',h:'קודם מקשיבים',say:['לפני שלומדים לקרוא, מקשיבים.','גם תינוקות לומדים לדבר ככה: קודם שומעים, ורק אחר כך קוראים.','היום נשמע מילים שאומרים כל יום. לא צריך לקרוא, רק להקשיב.']},
  {c:'card',h:'שלום ולהתראות',say:[PRE_SAY],words:['hello','goodbye','yes','no'],hideEn:true},
  {c:'mean',w:'hello'},{c:'mean',w:'no'},{c:'mean',w:'goodbye'},{c:'mean',w:'yes'},
  {c:'card',h:'מילים מנומסות',say:[PRE_SAY],words:['please','thank you','sorry','okay'],hideEn:true},
  {c:'mean',w:'thank you'},{c:'mean',w:'please'},{c:'mean',w:'okay'},{c:'mean',w:'sorry'},
  {c:'card',h:'משפחה ומספרים',say:[PRE_SAY],words:['mom','dad','one','two','three'],hideEn:true},
  {c:'mean',w:'mom'},{c:'mean',w:'two'},{c:'mean',w:'dad'},{c:'mean',w:'three'},{c:'mean',w:'one'},
  {c:'card',h:'מצוין!',ic:'🌟',say:['מצוין! עכשיו אתם יודעים להגיד שלום, תודה ובבקשה באנגלית.','נסו להגיד היום מילה אחת באנגלית למישהו בבית.']}]},
 {id:'P3',n:3,ic:'🔤',title:'איך נראית אנגלית',about:'לאיזה כיוון קוראים באנגלית, ולמה יש אותיות גדולות וקטנות.',steps:[
  {c:'card',h:'לאיזה כיוון קוראים?',say:['בעברית קוראים מימין לשמאל.','באנגלית זה הפוך: קוראים משמאל לימין.','תסתכלו על המילה: האותיות נדלקות אחת אחרי השנייה, משמאל לימין.'],x:'ltr',hear:['banana']},
  {c:'dir'},
  {c:'card',h:'אותיות גדולות וקטנות',say:['באנגלית יש עשרים ושש אותיות.','לכל אות יש שתי צורות: אות גדולה ואות קטנה.','לפעמים הצורות דומות, ולפעמים שונות מאוד.','את כל האותיות נלמד לאט, בשיעורים הראשונים.'],x:'pairs'},
  {c:'lang',s:'cat',a:'en'},{c:'lang',s:'שמש',a:'he'},{c:'lang',s:'book',a:'en'},{c:'lang',s:'כלב',a:'he'},
  {c:'first',w:'dog'},{c:'first',w:'sun'},{c:'first',w:'cat'},
  {c:'card',h:'יופי!',ic:'👏',say:['יופי! עכשיו אתם יודעים לאיזה כיוון קוראים אנגלית, ושיש בה אותיות גדולות וקטנות.']}]},
 {id:'P4',n:4,ic:'🧭',title:'איך לומדים כאן',about:'סיור קצר באפליקציה: הרמקול, הכוכבים, ומה עושים כשטועים.',pool:['hello','thank you','yes','mom'],steps:[
  {c:'card',h:'כל יום קצת',say:['כל יום לומדים שיעור קצר, בערך עשר דקות.','העיגול שלמעלה במסך הבית מראה כמה דקות למדתם היום.'],x:'ring'},
  {c:'card',h:'הרמקול',say:['בכל מקום שיש רמקול, נוגעים ושומעים.','אפשר להקשיב שוב ושוב, כמה פעמים שרוצים. נסו עכשיו!'],x:'spk'},
  {c:'card',h:'כוכבים וטעויות',say:['על כל תשובה נכונה מקבלים כוכב.','טעות זה בסדר גמור! התשובה הנכונה תופיע בירוק, ועוד מעט נתרגל אותה שוב.'],x:'stars'},
  {c:'mean',w:'thank you'},{c:'mean',w:'hello'},
  {c:'card',h:'מה עוד יש כאן',say:['בשביל רואים את כל השיעורים, אחד אחרי השני.','במשחקים חוזרים על מה שכבר למדנו.','ובאלף המילים מסמנים מילים שכבר יודעים.'],x:'more'},
  {c:'card',h:'מוכנים!',ic:'🚀',say:['אתם מוכנים! עכשיו מתחילים את השיעור הראשון: האותיות הראשונות באנגלית.']}]}
];
const PRE_HE=['מקשיבים: מה פירוש המילה?','אנגלית או עברית?','לאיזה כיוון קוראים באנגלית?','באיזו אות מתחילה המילה?'];

HE_SAY.push(...PRE_HE);

/* ---------- ימי אותיות: שתי אותיות בכל יום, לפני השיעור של שלב 1 ----------
   before: לפני איזה שיעור. אחרי שכל ימי האותיות של שיעור הושלמו, חלק האותיות בשיעור הופך לחזרה קצרה */
/* הסברים בעברית: בימי האותיות, בתחילת כל חלק בשיעור, ובכפתור "מה עושים כאן?" במסכים */
const GUIDE={
 ldIntro:['היום נלמד שתי אותיות חדשות.','לכל אות נראה צורה גדולה וצורה קטנה, ונשמע את השם שלה.','אחר כך נכתוב כל אות הרבה פעמים עם האצבע.'],
 ldFree:'עכשיו כותבים לבד, בלי נקודות. מסתכלים על הדוגמה וכותבים בין הקווים.',
 ldRev:'חוזרים גם על אותיות שלמדנו בימים הקודמים.',
 rev:['חזרה! היום לא לומדים משהו חדש.','חזרה היא דבר חשוב מאוד, כי בלי חזרה שוכחים את מה שלמדנו.','חוזרים על כל מה שלמדנו עד עכשיו, ומתחילים במה שהיה קשה.'],
 lrev:['חזרה! היום חוזרים על כל האותיות שלמדנו עד עכשיו.','חזרה היא דבר חשוב מאוד, כי בלי חזרה שוכחים את מה שלמדנו.','מקשיבים, מחברים אות גדולה לאות קטנה, וכותבים.'],
 lsum:['סיכום האותיות! עוברים על כל 26 האותיות.','בסוף מקבלים מדבקה, ועוברים לשלב של המילים.'],
 hearWrite:'מקשיבים וכותבים את האות ששמעתם',
 mode:'איך רוצים ללמוד היום? עם הסברים של שושו, או ישר לתרגול?',
 sec:{'מילים':'עכשיו נכיר מילים חדשות. נוגעים במילה כדי לשמוע אותה שוב.','קוראים':'עכשיו קוראים משפטים באנגלית, ובוחרים את התמונה המתאימה.','חוזרים על מה שלמדנו':'בסוף השיעור חוזרים על מילים וכללים משיעורים קודמים.','כותבים':'עכשיו כותבים את האותיות עם האצבע.','חוזרים על האותיות':'נזכרים באותיות שלמדנו בימי האותיות, ומתרגלים אותן שוב.'},
 help:{room:['כאן החדר של שושו. על כל תשובה נכונה בשיעור, בתרגול ובמשחק מקבלים כוכב.','בכוכבים קונים לחדר חפץ אחד בכל פעם. שושו אומרת באנגלית מה היא רוצה, ובוחרים את החפץ הנכון.','נוגעים בחפץ שכבר בחדר כדי לשמוע את השם שלו באנגלית.'],home:['כאן רואים מה לומדים היום. נוגעים במתחילים, ושושו מתחילה את השיעור.','למטה יש מילים שכבר למדנו. נוגעים במילה כדי לשמוע אותה.'],
  path:['זה השביל שלכם. כל אבן היא שיעור.','האבן הזוהרת היא השיעור של היום. באבן עם וי אפשר לגעת ולחזור על השיעור.'],
  words:['כאן יש אלף מילים חשובות באנגלית.','חושבים מה פירוש המילה, ואז נוגעים בה ובודקים.','אם צדקתם, מסמנים יודע. את המילים האלה נתרגל פחות.'],
  games:['כאן משחקים רק עם מה שכבר למדנו. בוחרים משחק ונוגעים בו.'],
  hub:['בוחרים שלב, ומשחקים עם המילים והכללים שלמדנו בו.']}};
/* ---------- לוח המדבקות: מדבקה על סיום השלב המקדים ועל סיום כל שלב ---------- */
const STICKERS=[{id:'pre',e:'🌱',t:'צעד ראשון',how:'מסיימים את השלב המקדים'},{id:0,e:'🔤',t:'אלופי האותיות',how:'מסיימים את שלב האותיות'},{id:1,e:'🦉',t:'מילים ראשונות',how:'מסיימים את שלב 1'},{id:2,e:'🦜',t:'קוראים ראשונים',how:'מסיימים את שלב 2'},{id:3,e:'🦊',t:'מכירים את הכללים',how:'מסיימים את שלב 3'},{id:4,e:'🐬',t:'יודעים לעשות',how:'מסיימים את שלב 4'},{id:5,e:'🦒',t:'סופרים ומספרים',how:'מסיימים את שלב 5'},{id:6,e:'🦄',t:'אדוני הזמנים',how:'מסיימים את שלב 6'}];

/* ---------- הסיפורים של שושו: פרק אחד בסוף כל שלב ----------
   כל תמונה: e תמונה, n מה קורה (עברית), en מילה או משפט שכבר הוקלטו בשלב הזה */
const STORIES={
 1:{t:'יום של שושו',e:'📖',book:'pics/book1/',pages:[
  {p:['בוקר בגינה. השמש זורחת.','sun','שושו חובשת כובע.','hat','עכשיו היא יוצאת לטייל.']},
  {p:['שושו הולכת בשביל ומגיעה לעץ גדול.','tree','על הענף יש קן, ובתוך הקן יש ביצה.','egg']},
  {p:['ליד הבריכה יושב חתול','cat.','פתאום קופץ מהמים דג','fish!']},
  {p:['לשושו מגיע חבר חדש, כלב','dog.','הם משחקים יחד בכדור','ball.']},
  {p:['על הגבעה נושבת רוח. שושו מעיפה בשמיים עפיפון צבעוני.','kite']},
  {p:['מתחיל לרדת גשם. שושו פותחת מטרייה צהובה.','umbrella','ככה היא לא נרטבת.']},
  {p:['שושו חוזרת הביתה. על השולחן יש קופסה.','box','הקופסה מלאה תפוחים. שושו אוכלת תפוח.','apple','אחר כך היא שותה מיץ.','juice']},
  {p:['הלילה הגיע, ובחלון מאיר הירח.','moon','שושו נכנסת למיטה. לילה טוב, שושו!']}]},
 2:{t:'מי בא למסיבה?',e:'🎉',pages:[{e:'🎉🐱',n:'שושו עורכת מסיבה. האורח הראשון מגיע.',en:'This is a cat.'},{e:'🐶🎈',n:'אחריו מגיע עוד אורח, עם בלון.',en:'This is a dog.'},{e:'👧👋',n:'ילדה נכנסת ומציגה את עצמה.',en:'I am Dana.'},{e:'👦🙂',n:'דנה פוגשת ילד ואומרת לו מי הוא.',en:'You are Tom.'},{e:'👸👑',n:'דנה מתחפשת, ותום אומר לכולם:',en:'She is a queen.'},{e:'🍎🍎🍎',n:'על השולחן יש תפוח לכל אחד.',en:'This is an apple.'},{e:'🌙🎉',n:'בסוף המסיבה כולם יוצאים החוצה ומסתכלים למעלה.',en:'This is the moon.'}]},
 3:{t:'יום בחווה',e:'🐔',pages:[{e:'👫🚜',n:'שושו ודנה הולכות יחד לחווה.',en:'We are friends.'},{e:'🐔🐔',n:'בחצר מסתובבות תרנגולות.',en:'They are hens.'},{e:'🐔🟥',n:'אחת מהן אדומה במיוחד.',en:'It is a red hen.'},{e:'🐑🐑',n:'בשדה רועות כבשים.',en:'They are sheep.'},{e:'🐑🤍',n:'ודנה אומרת מה הצבע שלהן.',en:'A sheep is white.'},{e:'🌿🦊',n:'פתאום משהו זז בשיחים. כלב? לא!',en:"It is not a dog. It is a fox."},{e:'🦆💧',n:'בבריכה שוחה משהו. שושו שואלת, ודנה עונה.',en:'Is it a duck? Yes, it is.'},{e:'☀️🏠',n:'השמש חמה מאוד, והן חוזרות הביתה.',en:'The sun is hot.'}]},
 4:{t:'יום הכישרונות',e:'🎤',pages:[{e:'🏊🐰',n:'היום בבית הספר של שושו יש יום כישרונות. שושו מתחילה.',en:'I can swim.'},{e:'🐟💧',n:'גם הדג מהבריכה מצטרף.',en:'A fish can swim.'},{e:'🪽🐰',n:'שושו מנסה לעוף, אבל...',en:"I can't fly."},{e:'🦆',n:'מישהו שואל על הברווז, והתשובה:',en:'Can a duck swim? Yes, it can.'},{e:'💃🎶',n:'דנה עולה לבמה.',en:'I can sing and dance.'},{e:'🤴🎤',n:'ואז מגיע אורח מיוחד!',en:'The king can sing.'},{e:'🧸🎉',n:'בסוף כולם משחקים יחד.',en:'I like to play.'}]},
 5:{t:'בבית של דנה',e:'🏠',pages:[{e:'🏠🛋️',n:'שושו באה לבקר את דנה. בסלון:',en:'There is a sofa in the house.'},{e:'🪑🪑',n:'ליד השולחן:',en:'There are two chairs.'},{e:'🐭🧀',n:'משהו קטן רץ מתחת לספה!',en:'There is a mouse.'},{e:'🪆👧',n:'דנה מראה את הצעצוע שלה.',en:'She has a doll.'},{e:'🤖👦',n:'ותום מראה את שלו.',en:'He has a robot.'},{e:'✏️📓',n:'הם רוצים לצייר. שושו שואלת אם יש עיפרון.',en:'Do you have a pencil? Yes, I do.'},{e:'🌃',n:'פתאום נהיה חושך בחוץ.',en:'It is night.'},{e:'💡',n:'דנה אומרת לתום:',en:'Turn on the light.'}]},
 6:{t:'אתמול, היום, ותמיד',e:'⏰',pages:[{e:'⚽📅',n:'שושו מספרת מה היא עושה כל יום.',en:'I play every day.'},{e:'🍳👩',n:'ומה אימא של דנה עושה כל יום.',en:'She cooks every day.'},{e:'📖🐰',n:'ועכשיו, ברגע זה, שושו:',en:'I am reading a book.'},{e:'⚽👫',n:'בחוץ, עכשיו, החברים:',en:'They are playing.'},{e:'🚶🏠',n:'אתמול, אחרי בית הספר, שושו:',en:'I walked home.'},{e:'🐢👧',n:'בדרך דנה ראתה משהו מיוחד.',en:'She looked at the turtle.'},{e:'🥱🛏️',n:'בערב כולם היו עייפים.',en:'We were tired.'},{e:'😀🌟',n:'אבל זה היה יום נהדר.',en:'We were happy.'}]}};
/* ---------- מבחן מיקום: לילדים שכבר יודעים קצת אנגלית ---------- */
const PLACE={intro:['זה מבחן קצר שעוזר לנו לדעת מאיפה להתחיל.','בכל חלק יש ארבע שאלות. אם משהו קשה, זה בסדר גמור. פשוט בוחרים מה שנראה נכון.'],
 book:['זה הספר של שושו! מקשיבים לסיפור. אחרי כל מילה בעברית שומעים אותה באנגלית.','זה פיקו, החבר של שושו. פיקו מדבר רק אנגלית!','כשהעמוד נגמר, לוחצים על הכפתור למטה והופכים דף.'],
 bookWords:'אלה המילים מהסיפור. נוגעים בכל מילה כדי לשמוע אותה שוב.',
 story:['בסוף כל שלב מחכה פרק בסיפור של שושו.','מסתכלים על התמונה, מקשיבים למשפט באנגלית, ונוגעים בו כדי לראות מה הוא אומר.'],
 sticker:'כל הכבוד! קיבלתם מדבקה חדשה ללוח המדבקות.'};
GUIDE.help.board=['לכל שלב יש פאזל. על כל שיעור שמסיימים מתגלה עוד חלק מהתמונה של הסיפור.','על כל שלב שמסיימים מקבלים מדבקה גדולה, סיפור ותעודה. נוגעים בה כדי לפתוח אותם.'];
HE_SAY.push(...PLACE.intro,...PLACE.story,...PLACE.book,PLACE.bookWords,PLACE.sticker,...Object.values(STORIES).flatMap(x=>x.pages.flatMap(q=>q.p?q.p.filter(t=>!/^[a-z]/.test(t)):[q.n])));
/* כותבים מילים: ההוראות והתגובות בעברית, מוקלטות בקול של Ava */
GUIDE.spell={copy:'מעתיקים את המילה. כותבים כל אות בתיבה שלה, כמו במילה למעלה.',hear:'שומעים וכותבים את המילה. כותבים אות אחת בכל תיבה.',
 given:'האות הראשונה כבר כתובה. ממשיכים מהתיבה השנייה.',keys:'שומעים ומקלידים את המילה. נוגעים באותיות שבמקלדת, לפי הסדר.',keysSent:'שומעים ומקלידים את המשפט. נוגעים באותיות שבמקלדת, לפי הסדר.',
 tip:'במילה יש את הצליל של השיעור.',hint:'האות החסרה מופיעה בתיבה בקווים חלשים. כותבים עליה.',empty:'כותבים אות אחת בכל תיבה, ואז בודקים.',
 bad1:'האות שבתיבה האדומה לא יצאה נכונה. בירוק רואים איך כותבים אותה.',badN:'האותיות שבתיבות האדומות לא יצאו נכונות. בירוק רואים איך כותבים אותן.',
 kbad1:'יש אות אחת לא נכונה, בתיבה האדומה. שומעים שוב ומתקנים.',kbadN:'יש כמה אותיות לא נכונות, בתיבות האדומות. שומעים שוב ומתקנים.'};
HE_SAY.push(...Object.values(GUIDE.spell));
HE_SAY.push(...GUIDE.ldIntro,GUIDE.ldFree,GUIDE.ldRev,...GUIDE.rev,...GUIDE.lrev,...GUIDE.lsum,GUIDE.hearWrite,GUIDE.mode,...Object.values(GUIDE.sec),...Object.values(GUIDE.help).flat());
/* הסרטים של סוף השלב: פרס על תרגול. נפתח אחרי שמסיימים את השלב, קוראים את הסיפור ומתרגלים כמה דקות (ההורים קובעים כמה) */
const MOVIES={1:{t:'יום של שושו: הסרט',src:'video/stage1.mp4',poster:'pics/book1/1.webp'}};
window.CONTENT={MOVIES,W,LETTER_SAY,LETTER_WORD,VOWELS,LETTER_INTRO,LETTER_HE,STAGES,LESSONS,UNITS,PRAISE,LESSON_END,L,SENT_HE,LATER,CHEER,STREAK,LESSON_END_HE,HE_SAY,EXTRA,PRE,PW,LDAYS,GUIDE,STICKERS,STORIES,PLACE};
})();
