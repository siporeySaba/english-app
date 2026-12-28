/* 1000 המילים הנפוצות: הילד מסמן מה הוא כבר יודע בוודאות, ואת המילים האלה מתרגלים פחות.
   כל שורה: מילה באנגלית | תרגום | אמוג'י (לא חובה. אם יש לו תמונה בספרייה, היא מוצגת במקומו).
   מילים בלי תמונה (כמו for, of, with) מוצגות עם המילה, התרגום והקול. */
(function(){
const G=[
['קישור','מילות קישור ומילים קטנות','🔗',`a|אחד / אחת (לפני מילה)
an|אחד / אחת (לפני תנועה)
the|ה־ (הידיעה)
and|ו־ / וגם
or|או
but|אבל
for|בשביל / עבור
of|של
on|על
in|בתוך / ב־
at|ב־ (מקום או שעה)
to|אל / ל־
from|מ־ / מן
with|עם
without|בלי
by|ליד / על ידי
about|על (נושא) / בערך
under|מתחת
over|מעל
up|למעלה
down|למטה
out|בחוץ / החוצה
into|לתוך
near|קרוב
behind|מאחורי
between|בין
next to|ליד
in front of|לפני / מול
after|אחרי
before|לפני
because|כי / בגלל
if|אם
so|אז / כל כך
than|מאשר
then|אחר כך / אז
too|גם / יותר מדי
also|גם
very|מאוד
not|לא
no|לא
yes|כן
all|כל / כולם
some|קצת / כמה
any|איזשהו / בכלל
every|כל (אחד)
many|הרבה (שאפשר לספור)
much|הרבה (שאי אפשר לספור)
more|יותר
most|הכי הרבה
only|רק
just|רק / בדיוק
here|כאן
there|שם
this|זה / זאת
that|ההוא / ש־
these|אלה
those|ההם
again|שוב
always|תמיד
never|אף פעם
sometimes|לפעמים
often|לעתים קרובות
now|עכשיו
soon|בקרוב
later|מאוחר יותר
together|ביחד
alone|לבד
around|מסביב
across|לרוחב / מעבר
through|דרך
until|עד
off|כבוי / מעל (להוריד)
away|רחוק / הלאה
back|בחזרה
still|עדיין
already|כבר
almost|כמעט
maybe|אולי
please|בבקשה
thank you|תודה
sorry|סליחה
hello|שלום
goodbye|להתראות
okay|בסדר`],
['שאלות','מילות שאלה','❓',`what|מה
who|מי
where|איפה
when|מתי
why|למה
how|איך
which|איזה
how many|כמה (אפשר לספור)
how much|כמה (כמות או מחיר)
whose|של מי`],
['כינויים','אני, אתה, הוא','🙋',`I|אני
you|אתה / את / אתם
he|הוא
she|היא
it|זה (דבר או חיה)
we|אנחנו
they|הם / הן
me|אותי / לי
him|אותו / לו
her|אותה / שלה
us|אותנו
them|אותם
my|שלי
your|שלך
his|שלו
its|שלו (של דבר)
our|שלנו
their|שלהם
mine|שלי (לבד)
yours|שלך (לבד)
myself|בעצמי
someone|מישהו
something|משהו
everyone|כולם
everything|הכול
nothing|כלום
nobody|אף אחד`],
['פעלים','פעלים: מה עושים','🏃',`am|אני (נמצא / הנני)
is|הוא / היא (נמצא)
are|אתם / הם (נמצאים)
was|היה / הייתה
were|היו
be|להיות
have|יש לי / שיש
has|יש לו / לה
had|היה ל־
do|לעשות
does|עושה (הוא / היא)
did|עשה
can|יכול
can't|לא יכול
will|יעשה (עתיד)
would|היה עושה
should|צריך (כדאי)
must|חייב
go|ללכת
come|לבוא
get|לקבל / להשיג
make|להכין
take|לקחת
give|לתת
see|לראות
look|להסתכל
watch|לצפות
hear|לשמוע
listen|להקשיב
say|להגיד
tell|לספר
talk|לדבר
speak|לדבר (שפה)
ask|לשאול
answer|לענות
know|לדעת
think|לחשוב
want|לרצות
like|לאהוב / לחבב
love|לאהוב
need|להזדקק
help|לעזור
play|לשחק
work|לעבוד
read|לקרוא
write|לכתוב
draw|לצייר (בעיפרון)
paint|לצבוע / לצייר בצבע
sing|לשיר
dance|לרקוד
run|לרוץ
walk|ללכת ברגל
jump|לקפוץ
swim|לשחות
climb|לטפס
fly|לעוף
ride|לרכוב
drive|לנהוג
sit|לשבת
stand|לעמוד
sleep|לישון
wake up|להתעורר
eat|לאכול
drink|לשתות
cook|לבשל
wash|לרחוץ
clean|לנקות
open|לפתוח
close|לסגור
put|לשים
find|למצוא
lose|לאבד / להפסיד
win|לנצח
buy|לקנות
sell|למכור
pay|לשלם
bring|להביא
carry|לסחוב
catch|לתפוס
throw|לזרוק
kick|לבעוט
hit|להכות
push|לדחוף
pull|למשוך
cut|לחתוך
build|לבנות
break|לשבור
fix|לתקן
start|להתחיל
stop|לעצור
finish|לסיים
wait|לחכות
try|לנסות
learn|ללמוד
teach|ללמד
study|ללמוד (לבחינה)
count|לספור
spell|לאיית
show|להראות
hide|להתחבא / להחביא
call|להתקשר / לקרוא
meet|לפגוש
visit|לבקר
live|לגור / לחיות
grow|לגדול
feel|להרגיש
smile|לחייך
laugh|לצחוק
cry|לבכות
shout|לצעוק
hug|לחבק
kiss|לנשק
share|לשתף / לחלוק
send|לשלוח
use|להשתמש
keep|לשמור
leave|לעזוב
arrive|להגיע
fall|ליפול
turn|לסובב / לפנות
move|לזוז
change|לשנות
remember|לזכור
forget|לשכוח
understand|להבין
choose|לבחור
hold|להחזיק
hope|לקוות
dream|לחלום
wear|ללבוש
brush|להבריש / לצחצח
plant|לשתול
pick|לקטוף / לבחור`],
['תיאור','מילים שמתארות','✨',`big|גדול
small|קטן
little|קטן / קצת
long|ארוך
short|קצר / נמוך
tall|גבוה
high|גבוה (למעלה)
low|נמוך
fat|שמן
thin|רזה / דק
wide|רחב
narrow|צר
heavy|כבד
light|קל / אור
fast|מהיר
slow|איטי
hot|חם
cold|קר
warm|חמים
cool|קריר / מגניב
new|חדש
old|ישן / זקן
young|צעיר
good|טוב
bad|רע
nice|נחמד
beautiful|יפה
pretty|יפה / חמוד
ugly|מכוער
clean|נקי
dirty|מלוכלך
happy|שמח
sad|עצוב
angry|כועס
tired|עייף
hungry|רעב
thirsty|צמא
scared|מפוחד
brave|אמיץ
kind|אדיב
funny|מצחיק
smart|חכם
silly|טיפשי / שטותי
quiet|שקט
loud|רועש
easy|קל
hard|קשה
soft|רך
wet|רטוב
dry|יבש
full|מלא
empty|ריק
open|פתוח
closed|סגור
right|נכון / ימין
wrong|לא נכון
left|שמאל
same|אותו דבר
different|שונה
first|ראשון
last|אחרון
next|הבא
best|הכי טוב
better|יותר טוב
favorite|אהוב
real|אמיתי
true|נכון / אמיתי
ready|מוכן
busy|עסוק
free|חופשי / חינם
rich|עשיר
poor|עני
sweet|מתוק
sour|חמוץ
salty|מלוח
delicious|טעים
safe|בטוח
dangerous|מסוכן
strong|חזק
weak|חלש
sick|חולה
healthy|בריא
early|מוקדם
late|מאוחר
near|קרוב
far|רחוק
round|עגול
square|ריבוע / מרובע
dark|חשוך / כהה
bright|בהיר / מואר
great|נהדר
amazing|מדהים
wonderful|נפלא
favorite|אהוב
lucky|בר מזל
special|מיוחד
important|חשוב`],
['צבעים','צבעים','🎨',`red|אדום|🟥
blue|כחול|🟦
green|ירוק|🟩
yellow|צהוב|🟨
orange|כתום|🟧
purple|סגול|🟪
pink|ורוד
black|שחור|⬛
white|לבן|⬜
brown|חום|🟫
gray|אפור
gold|זהב
silver|כסף (צבע)
color|צבע|🎨`],
['מספרים','מספרים','🔢',`zero|אפס|0️⃣
one|אחד|1️⃣
two|שתיים|2️⃣
three|שלוש|3️⃣
four|ארבע|4️⃣
five|חמש|5️⃣
six|שש|6️⃣
seven|שבע|7️⃣
eight|שמונה|8️⃣
nine|תשע|9️⃣
ten|עשר|🔟
eleven|אחת־עשרה
twelve|שתים־עשרה
thirteen|שלוש־עשרה
fourteen|ארבע־עשרה
fifteen|חמש־עשרה
sixteen|שש־עשרה
seventeen|שבע־עשרה
eighteen|שמונה־עשרה
nineteen|תשע־עשרה
twenty|עשרים
thirty|שלושים
forty|ארבעים
fifty|חמישים
sixty|שישים
seventy|שבעים
eighty|שמונים
ninety|תשעים
hundred|מאה|💯
thousand|אלף
number|מספר|🔢
second|שני / שנייה
third|שלישי
half|חצי
lot|הרבה (a lot)`],
['זמן','זמן, ימים וחודשים','⏰',`time|זמן / שעה|⏰
day|יום|🌞
night|לילה|🌃
morning|בוקר|🌅
afternoon|אחר הצהריים
evening|ערב|🌆
today|היום
tomorrow|מחר
yesterday|אתמול
week|שבוע
month|חודש
year|שנה
hour|שעה|⌛
minute|דקה
weekend|סוף שבוע
birthday|יום הולדת|🎂
holiday|חג / חופשה|🎉
Sunday|יום ראשון
Monday|יום שני
Tuesday|יום שלישי
Wednesday|יום רביעי
Thursday|יום חמישי
Friday|יום שישי
Saturday|שבת
January|ינואר
February|פברואר
March|מרץ
April|אפריל
May|מאי
June|יוני
July|יולי
August|אוגוסט
September|ספטמבר
October|אוקטובר
November|נובמבר
December|דצמבר
spring|אביב|🌷
summer|קיץ|🏖️
autumn|סתיו|🍂
winter|חורף|⛄
clock|שעון|🕐
calendar|לוח שנה|📅`],
['משפחה','משפחה ואנשים','👨‍👩‍👧',`family|משפחה|👪
mother|אמא|👩
father|אבא|👨
mom|אמא
dad|אבא
parents|הורים
brother|אח|👦
sister|אחות|👧
baby|תינוק|👶
grandmother|סבתא|👵
grandfather|סבא|👴
grandma|סבתא
grandpa|סבא
uncle|דוד
aunt|דודה
cousin|בן דוד / בת דודה
son|בן
daughter|בת
child|ילד|🧒
children|ילדים
kid|ילד / ילדה|🧒
boy|ילד (בן)|👦
girl|ילדה|👧
man|איש|👨
woman|אישה|👩
men|גברים
women|נשים
people|אנשים|👥
person|אדם
friend|חבר / חברה|🤝
name|שם|📛
teacher|מורה|🧑‍🏫
student|תלמיד
neighbor|שכן
king|מלך|🤴
queen|מלכה|👸
prince|נסיך
princess|נסיכה|👸`],
['גוף','הגוף','🧍',`body|גוף
head|ראש|🗣️
face|פנים|🙂
hair|שיער|💇
eye|עין|👁️
eyes|עיניים|👀
ear|אוזן|👂
nose|אף|👃
mouth|פה|👄
lips|שפתיים|👄
tooth|שן|🦷
teeth|שיניים|🦷
tongue|לשון|👅
neck|צוואר
shoulder|כתף
arm|זרוע|💪
hand|יד|✋
finger|אצבע|☝️
leg|רגל|🦵
foot|כף רגל|🦶
feet|כפות רגליים|🦶
knee|ברך
back|גב
tummy|בטן
heart|לב|❤️
brain|מוח|🧠
bone|עצם|🦴
skin|עור`],
['בגדים','בגדים','👕',`clothes|בגדים|👕
shirt|חולצה|👕
T-shirt|טישרט|👕
pants|מכנסיים|👖
jeans|ג'ינס|👖
shorts|מכנסיים קצרים|🩳
dress|שמלה|👗
skirt|חצאית
coat|מעיל|🧥
jacket|ז'קט|🧥
sweater|סוודר
hat|כובע|🎩
cap|כובע מצחייה|🧢
shoe|נעל|👟
shoes|נעליים|👟
boot|מגף|🥾
sock|גרב|🧦
socks|גרביים|🧦
glove|כפפה|🧤
scarf|צעיף|🧣
glasses|משקפיים|👓
bag|תיק|🎒
pocket|כיס
button|כפתור
pajamas|פיג'מה
watch|שעון יד|⌚
ring|טבעת|💍
crown|כתר|👑`],
['אוכל','אוכל ושתייה','🍎',`food|אוכל|🍽️
apple|תפוח|🍎
banana|בננה|🍌
orange|תפוז|🍊
grapes|ענבים|🍇
lemon|לימון|🍋
pear|אגס|🍐
peach|אפרסק|🍑
cherry|דובדבן|🍒
strawberry|תות|🍓
watermelon|אבטיח|🍉
melon|מלון|🍈
pineapple|אננס|🍍
mango|מנגו|🥭
fruit|פרי|🍓
vegetable|ירק|🥦
tomato|עגבנייה|🍅
potato|תפוח אדמה|🥔
carrot|גזר|🥕
cucumber|מלפפון|🥒
onion|בצל|🧅
corn|תירס|🌽
pepper|פלפל|🫑
salad|סלט|🥗
bread|לחם|🍞
cheese|גבינה|🧀
butter|חמאה|🧈
egg|ביצה|🥚
milk|חלב|🥛
water|מים|💧
juice|מיץ|🧃
tea|תה|🍵
coffee|קפה|☕
soup|מרק|🍲
rice|אורז|🍚
pasta|פסטה|🍝
pizza|פיצה|🍕
sandwich|כריך|🥪
hamburger|המבורגר|🍔
fries|צ'יפס|🍟
chicken|עוף / תרנגולת|🍗
fish|דג|🐟
meat|בשר|🥩
cake|עוגה|🍰
cookie|עוגייה|🍪
candy|ממתק|🍬
chocolate|שוקולד|🍫
ice cream|גלידה|🍦
honey|דבש|🍯
sugar|סוכר
salt|מלח|🧂
breakfast|ארוחת בוקר|🥞
lunch|ארוחת צהריים
dinner|ארוחת ערב
snack|חטיף
popcorn|פופקורן|🍿
nut|אגוז|🥜
pie|פשטידה / פאי|🥧`],
['חיות','חיות','🐶',`animal|חיה|🐾
dog|כלב|🐶
cat|חתול|🐱
puppy|גור כלבים|🐶
kitten|גור חתולים|🐱
bird|ציפור|🐦
fish|דג|🐟
horse|סוס|🐴
cow|פרה|🐄
pig|חזיר|🐷
sheep|כבשה|🐑
goat|עז|🐐
chicken|תרנגולת|🐔
hen|תרנגולת|🐔
duck|ברווז|🦆
rabbit|ארנב|🐰
mouse|עכבר|🐭
lion|אריה|🦁
tiger|נמר|🐯
bear|דוב|🐻
elephant|פיל|🐘
monkey|קוף|🐒
giraffe|ג'ירפה|🦒
zebra|זברה|🦓
snake|נחש|🐍
frog|צפרדע|🐸
turtle|צב|🐢
fox|שועל|🦊
wolf|זאב|🐺
camel|גמל|🐫
dolphin|דולפין|🐬
whale|לווייתן|🐋
shark|כריש|🦈
octopus|תמנון|🐙
crab|סרטן|🦀
bee|דבורה|🐝
ant|נמלה|🐜
butterfly|פרפר|🦋
spider|עכביש|🕷️
bug|חרק|🐛
owl|ינשוף|🦉
penguin|פינגווין|🐧
parrot|תוכי|🦜
deer|צבי|🦌
kangaroo|קנגורו|🦘
panda|פנדה|🐼
koala|קואלה|🐨
squirrel|סנאי|🐿️
hedgehog|קיפוד|🦔
dinosaur|דינוזאור|🦕
dragon|דרקון|🐉
unicorn|חד־קרן|🦄
egg|ביצה|🥚
nest|קן|🪺
tail|זנב`],
['בית','בבית','🏠',`house|בית|🏠
home|בית (שלי)|🏡
room|חדר|🚪
door|דלת|🚪
window|חלון|🪟
wall|קיר|🧱
floor|רצפה
roof|גג
stairs|מדרגות|🪜
kitchen|מטבח|🍳
bathroom|חדר אמבטיה|🛁
bedroom|חדר שינה|🛏️
garden|גינה|🌷
bed|מיטה|🛏️
table|שולחן
chair|כיסא|🪑
sofa|ספה|🛋️
lamp|מנורה|💡
light|אור|💡
TV|טלוויזיה|📺
computer|מחשב|💻
phone|טלפון|📱
clock|שעון|🕐
mirror|מראה|🪞
bath|אמבטיה|🛁
shower|מקלחת|🚿
toilet|שירותים|🚽
soap|סבון|🧼
towel|מגבת
toothbrush|מברשת שיניים|🪥
key|מפתח|🔑
box|קופסה|📦
cup|כוס / ספל|☕
glass|כוס זכוכית|🥛
plate|צלחת|🍽️
bowl|קערה|🥣
spoon|כף|🥄
fork|מזלג|🍴
knife|סכין|🔪
pot|סיר|🍲
fridge|מקרר
oven|תנור
basket|סל|🧺
bottle|בקבוק|🍼
picture|תמונה|🖼️
gift|מתנה|🎁
balloon|בלון|🎈
candle|נר|🕯️
umbrella|מטרייה|☂️
broom|מטאטא|🧹
trash|זבל|🗑️`],
['בית ספר','בבית הספר','🏫',`school|בית ספר|🏫
class|כיתה
classroom|כיתה (חדר)
book|ספר|📖
notebook|מחברת|📓
pen|עט|🖊️
pencil|עיפרון|✏️
eraser|מחק
ruler|סרגל|📏
scissors|מספריים|✂️
glue|דבק
paper|נייר|📄
crayon|צבע פסטל|🖍️
board|לוח
desk|שולחן כתיבה
lesson|שיעור
homework|שיעורי בית|📝
test|מבחן|📝
question|שאלה|❓
answer|תשובה
word|מילה
letter|אות / מכתב|✉️
sentence|משפט
story|סיפור|📚
page|עמוד|📄
English|אנגלית
Hebrew|עברית
math|חשבון|➗
music|מוזיקה|🎵
art|אמנות|🎨
sport|ספורט|🏅
game|משחק|🎮
break|הפסקה
idea|רעיון|💡
mistake|טעות
example|דוגמה`],
['טבע','טבע ומזג אוויר','🌳',`sun|שמש|☀️
moon|ירח|🌙
star|כוכב|⭐
sky|שמיים
cloud|ענן|☁️
rain|גשם|🌧️
snow|שלג|❄️
wind|רוח|🌬️
storm|סערה|⛈️
rainbow|קשת|🌈
weather|מזג אוויר|🌦️
sunny|שמשי|☀️
rainy|גשום|🌧️
cloudy|מעונן|☁️
windy|סוער|🌬️
tree|עץ|🌳
flower|פרח|🌸
grass|דשא|🌱
leaf|עלה|🍃
plant|צמח|🪴
forest|יער|🌲
mountain|הר|⛰️
hill|גבעה
river|נהר
lake|אגם
sea|ים|🌊
ocean|אוקיינוס|🌊
beach|חוף|🏖️
sand|חול
stone|אבן|🪨
rock|סלע|🪨
fire|אש|🔥
water|מים|💧
air|אוויר
earth|כדור הארץ / אדמה|🌍
world|עולם|🌍
island|אי|🏝️
desert|מדבר|🏜️
garden|גינה|🌷
park|פארק|🏞️
field|שדה
mud|בוץ
ice|קרח|🧊
shell|צדף|🐚`],
['תחבורה','תחבורה','🚗',`car|מכונית|🚗
bus|אוטובוס|🚌
train|רכבת|🚂
plane|מטוס|✈️
boat|סירה|⛵
ship|אונייה|🚢
bike|אופניים|🚲
bicycle|אופניים|🚲
truck|משאית|🚚
taxi|מונית|🚕
van|טנדר|🚐
motorcycle|אופנוע|🏍️
helicopter|מסוק|🚁
rocket|טיל / חללית|🚀
ambulance|אמבולנס|🚑
police car|ניידת משטרה|🚓
fire truck|כבאית|🚒
tractor|טרקטור|🚜
scooter|קורקינט|🛴
road|כביש|🛣️
street|רחוב
wheel|גלגל|🛞
ticket|כרטיס|🎫
map|מפה|🗺️`],
['מקומות','מקומות','🏙️',`city|עיר|🏙️
town|עיירה
village|כפר
country|ארץ / מדינה
place|מקום|📍
shop|חנות|🏪
store|חנות|🏬
market|שוק
supermarket|סופרמרקט|🛒
restaurant|מסעדה|🍽️
hospital|בית חולים|🏥
library|ספרייה|📚
zoo|גן חיות|🦁
farm|חווה|🚜
playground|גן שעשועים|🛝
pool|בריכה|🏊
bank|בנק|🏦
post office|דואר|🏤
museum|מוזיאון|🏛️
cinema|קולנוע|🎬
airport|שדה תעופה|🛫
station|תחנה|🚉
office|משרד|🏢
castle|טירה|🏰
tent|אוהל|⛺
bridge|גשר|🌉
building|בניין|🏢
north|צפון
south|דרום
east|מזרח
west|מערב
inside|בפנים
outside|בחוץ`],
['עבודות','עבודות ומקצועות','👩‍⚕️',`doctor|רופא|🧑‍⚕️
nurse|אחות (בבית חולים)|🧑‍⚕️
police officer|שוטר|👮
firefighter|כבאי|🧑‍🚒
farmer|חקלאי|🧑‍🌾
cook|טבח|🧑‍🍳
driver|נהג
pilot|טייס|🧑‍✈️
artist|אמן|🧑‍🎨
singer|זמר|🧑‍🎤
dancer|רקדן|💃
builder|בנאי|👷
dentist|רופא שיניים|🦷
vet|וטרינר
scientist|מדען|🧑‍🔬
astronaut|אסטרונאוט|🧑‍🚀
job|עבודה
worker|עובד`],
['משחק','משחקים וצעצועים','🧸',`toy|צעצוע|🧸
ball|כדור|⚽
doll|בובה|🪆
teddy bear|דובי|🧸
kite|עפיפון|🪁
puzzle|פאזל|🧩
blocks|קוביות|🧱
robot|רובוט|🤖
drum|תוף|🥁
guitar|גיטרה|🎸
piano|פסנתר|🎹
song|שיר|🎶
party|מסיבה|🥳
football|כדורגל|⚽
basketball|כדורסל|🏀
tennis|טניס|🎾
team|קבוצה
swing|נדנדה
slide|מגלשה|🛝
yo-yo|יו־יו|🪀
movie|סרט|🎬
cartoon|סרט מצויר
fun|כיף|🎉
magic|קסם|🪄
prize|פרס|🏆
medal|מדליה|🏅
present|מתנה|🎁`],
['רגשות','רגשות והרגלים','😊',`feeling|רגש
love|אהבה|❤️
fun|כיף|🎉
fear|פחד|😨
surprise|הפתעה|😮
joy|שמחה|😄
excited|נרגש|🤩
bored|משועמם|🥱
worried|מודאג|😟
proud|גאה
shy|ביישן|😳
calm|רגוע|😌
sleepy|ישנוני|😴
sorry|מצטער|😔
fine|בסדר|👌
well|טוב / היטב
hurt|כואב / נפגע|🤕
problem|בעיה
help|עזרה|🆘
peace|שלום (שקט)|☮️
dream|חלום|💭
wish|משאלה|🌠
secret|סוד|🤫
thing|דבר
way|דרך
part|חלק
side|צד
top|למעלה / חלק עליון
bottom|למטה / תחתית
middle|אמצע
end|סוף
beginning|התחלה
money|כסף|💰
price|מחיר
gift|מתנה|🎁
life|חיים
world|עולם|🌍`],
['עוד','עוד מילים שימושיות','➕',`sound|צליל / קול|🔊
voice|קול
noise|רעש
song|שיר|🎶
picture|תמונה|🖼️
photo|צילום|📷
camera|מצלמה|📷
letter|מכתב|✉️
card|כרטיס / גלוית ברכה|💌
flag|דגל|🚩
light|אור|💡
color|צבע|🎨
shape|צורה
circle|עיגול|⭕
triangle|משולש|🔺
line|קו
dot|נקודה
group|קבוצה
list|רשימה|📋
note|פתק|🗒️
news|חדשות|📰
newspaper|עיתון|📰
email|דואר אלקטרוני|📧
message|הודעה|💬
internet|אינטרנט|🌐
tablet|טאבלט
screen|מסך
battery|סוללה|🔋
machine|מכונה
tool|כלי|🛠️
hammer|פטיש|🔨
rope|חבל
string|חוט
wood|עץ (חומר)|🪵
metal|מתכת
plastic|פלסטיק
gold|זהב|🥇
treasure|אוצר|💎
coin|מטבע|🪙
food|אוכל|🍽️
smell|ריח / להריח|👃
taste|טעם / לטעום|👅
touch|לגעת|✋
become|להפוך ל־
begin|להתחיל
believe|להאמין
belong|שייך
borrow|לשאול (חפץ)
lend|להשאיל
check|לבדוק
collect|לאסוף
cover|לכסות
cross|לחצות
decide|להחליט
die|למות
enjoy|ליהנות
explain|להסביר
fill|למלא
follow|ללכת אחרי
happen|לקרות
hate|לשנוא
join|להצטרף
kick|לבעוט
knock|לדפוק (בדלת)|🚪
lie down|לשכב
lift|להרים
like|כמו
mean|להתכוון / רשע
miss|להתגעגע / לפספס
paint|צבע (לצביעה)|🖌️
pass|להעביר / לעבור
point|להצביע
prefer|להעדיף
prepare|להכין
print|להדפיס|🖨️
rain|לרדת (גשם)|🌧️
repeat|לחזור על
rest|לנוח
return|לחזור
save|לשמור / להציל
search|לחפש|🔍
look for|לחפש
shake|לנער
shut|לסגור
sit down|לשבת
stand up|לקום (לעמוד)
skip|לדלג
smell|להריח
spend|לבזבז / לבלות
stay|להישאר
take off|להוריד (בגד)
put on|ללבוש
thank|להודות
travel|לטייל|🧳
type|להקליד|⌨️
worry|לדאוג
yell|לצעוק
busy|עסוק
cute|חמוד
fair|הוגן
famous|מפורסם
fresh|טרי
huge|ענק
tiny|זעיר
kind of|סוג של
noisy|רועש
own|של עצמי
perfect|מושלם
polite|מנומס
rude|גס רוח
serious|רציני
sharp|חד
simple|פשוט
sure|בטוח
terrible|נורא
whole|שלם
wild|פראי
wise|נבון
crazy|משוגע
asleep|ישן (במצב שינה)|😴
awake|ער
alive|חי
dead|מת
yummy|טעים|😋
everybody|כולם
anybody|מישהו (בכלל)
somewhere|איפשהו
anywhere|בכל מקום
everywhere|בכל מקום
nowhere|בשום מקום
once|פעם אחת
twice|פעמיים
each|כל אחד
both|שניהם
either|אחד מהשניים
neither|אף אחד מהשניים
instead|במקום
while|בזמן ש־
since|מאז
though|למרות ש־
enough|מספיק
quite|די / למדי
really|באמת
quickly|מהר
slowly|לאט
carefully|בזהירות
well done|כל הכבוד|👏
good morning|בוקר טוב|🌅
good night|לילה טוב|🌙
excuse me|סליחה (לפנות)
see you|נתראה
welcome|ברוכים הבאים`]
];
const LIST=[],SEEN=new Set();
for(const [id,title,ic,txt] of G){const words=[];
 for(const line of txt.split('\n')){const [en,he,e]=line.split('|').map(x=>x&&x.trim());if(!en||!he)continue;
  const k=en.toLowerCase();if(SEEN.has(k))continue;SEEN.add(k);const w={en,he,e:e||'',cat:id};LIST.push(w);words.push(w)}
 G.find(g=>g[0]===id).words=words}
window.WORDS1000={CATS:G.map(g=>({id:g[0],title:g[1],ic:g[2],words:g.words})),LIST,byEn:new Map(LIST.map(w=>[w.en.toLowerCase(),w]))};
})();
