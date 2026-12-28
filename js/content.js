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
pig|חזיר|🐷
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
north|צפון|🧭`.split('\n').forEach(l=>{const [en,he,e]=l.split('|');W[en]={en,he,e}});

/* ---------- אותיות: שם האות (איך מבטאים אותה לבד) ומילה לדוגמה ---------- */
const LETTER_SAY={A:'ay',B:'bee',C:'see',D:'dee',E:'ee',F:'ef',G:'jee',H:'aitch',I:'eye',J:'jay',K:'kay',L:'el',M:'em',N:'en',O:'oh',P:'pee',Q:'cue',R:'ar',S:'ess',T:'tee',U:'you',V:'vee',W:'double you',X:'ex',Y:'why',Z:'zee'};
const LETTER_WORD={A:'apple',B:'ball',C:'cat',D:'dog',E:'egg',F:'fish',G:'goat',H:'hat',I:'insect',J:'juice',K:'kite',L:'lion',M:'moon',N:'nest',O:'octopus',P:'pig',Q:'queen',R:'rabbit',S:'sun',T:'tree',U:'umbrella',V:'van',W:'watch',X:'box',Y:'yo-yo',Z:'zebra'};
const VOWELS='AEIOU';

/* ---------- שלבים ---------- */
const STAGES=[
 {id:1,name:'אותיות ומילים ראשונות',en:'Letters',learn:'26 האותיות: אות גדולה וקטנה, איך קוראים לה, איך כותבים אותה צעד אחרי צעד, ומילה ראשונה לכל אות.',ic:'🔤',col:'#7b5cff',about:'מכירים את 26 האותיות: אות גדולה, אות קטנה, השם שלה, ומילה ראשונה לכל אות.'},
 {id:2,name:'קוראים מילים קצרות',en:'Short vowels',learn:'הצליל הקצר של '+L('a, e, i, o, u')+', קריאה של מילים כמו '+L('cat, bed, pig')+', ומשפטים ראשונים.',ic:'🎵',col:'#ff9a2e',about:''+L('a, e, i, o, u')+' בתוך מילים קצרות, כמו '+L('cat, bed, pig, dog, sun')+'. מתחילים לקרוא מילים לבד.'},
 {id:3,name:'כללי קריאה',en:'Vowel rules',learn:'למה '+L('a')+' נשמעת אחרת ב־'+L('cake')+': '+L('e')+' שקטה בסוף, '+L('ee, oo, ar, or')+'. ועוד כללים: רבים, '+L('am / is / are')+', שלילה ושאלה.',ic:'✨',col:'#22c7a0',topics:['כללי קריאה: '+L('cake, see, moon, car'),'רבים עם '+L('s'),L('We are / They are'),L('am / is / are'),L('is not'),L('Is it …?')],about:'למה ה־'+L('a')+' ב־'+L('cat')+' שונה מה־'+L('a')+' ב־'+L('war')+' וב־'+L('cake')+': '+L('e')+' שקטה בסוף, '+L('ee, oo, ar, or')+'.'},
 {id:4,name:'פעולות: מה עושים',en:'Actions',learn:'פעלים ראשונים, ומשפטים על מה שעושים, אוהבים ויודעים.',ic:'🏃',col:'#2f7bff',soon:true,about:'מילים של עשייה, כמו '+L('run, jump, eat, swim, read')+'. אומרים מה אנחנו עושים, מה אנחנו אוהבים ומה אנחנו יודעים לעשות.',
  topics:['פעלים ראשונים',L("I can / I can't"),L('I like'),'הוראות: '+L('sit, stand, open')]},
 {id:5,name:'רבים, יש ואין',en:'Plurals & more',learn:'כל הכללים של רבים, ואיך אומרים "יש לי" ו"יש שם".',ic:'🧺',col:'#e0457b',soon:true,about:'כל הכללים של רבים, ואיך אומרים שיש למישהו משהו ושיש משהו במקום.',
  topics:['רבים עם '+L('s')+' ועם '+L('es'),'רבים מיוחדים: '+L('fish, sheep, men'),L('have / has'),L('there is / there are')]},
 {id:6,name:'זמנים: הווה ועבר',en:'Tenses',learn:'מה קורה תמיד, מה קורה עכשיו, ומה קרה אתמול.',ic:'⏰',col:'#8a5a2b',soon:true,about:'מה קורה תמיד, מה קורה עכשיו, ומה קרה אתמול.',
  topics:['הווה פשוט: '+L('I eat / he eats'),'הווה מתמשך: '+L('I am eating'),'עבר: '+L('was / were'),'עבר עם '+L('-ed')]}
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
 words:{new:['pig','sun','tree'],rev:['hat','ball']},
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
 read:[{s:'This is a pig.',e:'🐷',o:['🌳','☀️']},{s:'This is a tree.',e:'🌳',o:['🐷','🎩']},{s:'She is a queen.',e:'👸',o:['👦','☀️']}]},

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

{id:8,stage:2,title:'התנועה '+L('i')+' כמו ב־'+L('pig'),vowel:'i',
 vintro:['במילים קצרות, האות '+L('<b>i</b>')+' נשמעת כמו <b>אִ</b> קצרה.','תקשיבו: '+L('pig, fish, six, milk')+'.','השוו: '+L('b<b>a</b>g')+' · '+L('b<b>e</b>d')+' · '+L('b<b>i</b>g')+'.'],
 vwords:['pig','fish','six','milk','kid','sit'],
 vpairs:[['six','sax','sox'],['pig','peg','pug'],['kid','kad','kod'],['sit','sat','set']],
 words:{new:['six','milk','kid'],rev:['pig','fish']},
 gram:{id:'be',title:L('am / is / are'),he:'כל הכינויים יחד',
  explain:[L('I → <b>am</b>'),L('He / She / It → <b>is</b>'),L('We / You / They → <b>are</b>'),'כך אומרים גיל: '+L('I am six.')+' = אני בן / בת שש.'],
  ex:[['I am six.','אני בן שש.','6️⃣'],['She is a kid.','היא ילדה.','🧒'],['They are pigs.','הם חזירים.','🐷🐷']],
  p:[{s:'I ___ six.',e:'6️⃣',o:['am','is','are'],x:'אחרי '+L('<b>I</b>')+' בא '+L('<b>am</b>')+'.'},
     {s:'She ___ a kid.',e:'🧒',o:['is','am','are'],x:'אחרי '+L('<b>She</b>')+' בא '+L('<b>is</b>')+'.'},
     {s:'They ___ fish.',e:'🐟🐟',o:['are','is','am'],x:'אחרי '+L('<b>They</b>')+' בא '+L('<b>are</b>')+'. (ברבים '+L('fish')+' נשאר '+L('fish')+'.)'},
     {s:'It ___ milk.',e:'🥛',o:['is','are','am'],x:'אחרי '+L('<b>It</b>')+' בא '+L('<b>is</b>')+'.'}],
  c:[{s:'You ___ six.',e:'6️⃣',o:['are','is','am'],x:'אחרי '+L('<b>You</b>')+' בא '+L('<b>are</b>')+'.'},
     {s:'He ___ a kid.',e:'🧒',o:['is','are','am'],x:'אחרי '+L('<b>He</b>')+' בא '+L('<b>is</b>')+'.'},
     {s:'We ___ kids.',e:'🧒🧒',o:['are','is','am'],x:'אחרי '+L('<b>We</b>')+' בא '+L('<b>are</b>')+'.'}]},
 read:[{s:'I am six.',e:'6️⃣',o:['🔟','🥛']},{s:'It is milk.',e:'🥛',o:['🧃','🐷']},{s:'A pig is pink.',e:'🐷',o:['🐟','🧒']}]},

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
 'I am six.':'אני בן / בת שש.','She is a kid.':'היא ילדה.','They are fish.':'הם דגים.','It is milk.':'זה חלב.','You are six.':'אתה בן שש.','He is a kid.':'הוא ילד.','We are kids.':'אנחנו ילדים.','A pig is pink.':'חזיר הוא ורוד.',
 'It is not a dog.':'זה לא כלב.','It is a sock.':'זה גרב.',"It isn't a fox.":'זה לא שועל.','It is not a box.':'זו לא קופסה.','It is a dog.':'זה כלב.','It is not a fox.':'זה לא שועל.',"It isn't a sock.":'זה לא גרב.','It is a fox.':'זה שועל.','It is a red sock.':'זה גרב אדום.','The frog is not hot.':'לצפרדע לא חם.',
 'Is it a duck? Yes, it is.':'זה ברווז? כן.',"Is it a bus? No, it isn't.":'זה אוטובוס? לא.','Is it a cup?':'זה ספל?','Is it a hat? Yes, it is.':'זה כובע? כן.',"Is it a bug? No, it isn't.":'זה חרק? לא.','Is it a bus?':'זה אוטובוס?','Is it an umbrella? Yes, it is.':'זו מטרייה? כן.','It is a bus.':'זה אוטובוס.','The sun is hot.':'השמש חמה.',
 'This is the moon.':'זה הירח.','This is a kite.':'זה עפיפון.','This is a pig.':'זה חזיר.','This is a tree.':'זה עץ.','This is a bag.':'זה תיק.'};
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

/* היחידות לפי הסדר: 5 שיעורים ואז סיכום שבוע */
const UNITS=[];
LESSONS.forEach((l,i)=>{UNITS.push({kind:'lesson',id:'L'+l.id,n:l.id,lesson:l});if((i+1)%5===0)UNITS.push({kind:'summary',id:'S'+(i+1)/5,n:(i+1)/5,lessons:LESSONS.slice(i-4,i+1)})});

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
const HE_SAY=['מקשיבים ובוחרים את התמונה','איזו מילה מתאימה לתמונה?','קוראים את המילה ובוחרים תמונה','מחברים כל אות גדולה לאות הקטנה שלה','מחברים אות גדולה לאות קטנה',
 'מקשיבים: איזו אות שמעתם?','מה האות הקטנה של האות הגדולה?','איזו תמונה מתחילה באות הזאת?','באיזו מילה יש את האות הזאת?','מקשיבים למשפט ובוחרים תמונה',
 'מקשיבים: איזו מילה שמעתם?','מקשיבים: איזו תנועה יש במילה?','קוראים ובוחרים את התמונה','בוחרים את המילה החסרה','בוחרים את התשובה','איזה משפט נכון לתמונה?',
 'הופכים שני קלפים: תמונה והמילה שלה','בוחרים אות ומתרגלים לכתוב אותה','מתאים לתמונה?','מסדרים את המילים למשפט',
 'מתחילים בנקודה הירוקה, ועוברים עם האצבע על הנקודות.','מתחילים שוב בנקודה הירוקה','כותבים לבד עם האצבע, בין הקווים, כמו בדוגמה.'];
const LESSON_END='You finished the lesson!';

window.CONTENT={W,LETTER_SAY,LETTER_WORD,VOWELS,STAGES,LESSONS,UNITS,PRAISE,LESSON_END,L,SENT_HE,LATER,CHEER,STREAK,LESSON_END_HE,HE_SAY,EXTRA};
})();
