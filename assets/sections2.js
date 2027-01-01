/* מדורים נוספים: מה אומרים היום, זמנים, ברכות, משנה, הפטרה, מחזורים, חלוקת תהילים, הילולות, מוסר, נ״ך ושולחן ערוך */
(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function cleanName(s){return String(s||'').replace(/\u05d9\u05d4\u05d5\u05d4/g,'ה׳').replace(/\u05d0\u05dc\u05d4\u05d9\u05dd/g,'א-לקים').replace(/\u05d0\u05dc\u05d5\u05d4\u05d9\u05dd/g,'א-לקים').replace(/\u05d0\u05d3\u05e0\u05d9/g,'א-דני');}
function jdDow(jd){return (jd+1)%7;}
var todayJD=gregToJD(new Date().getFullYear(),new Date().getMonth()+1,new Date().getDate());
var H=jdToHebrew(todayJD), dow=jdDow(todayJD); // 0=Sunday? jdDow: (jd+1)%7
var DOW=['יום ראשון','יום שני','יום שלישי','יום רביעי','יום חמישי','יום שישי','שבת קודש'];
function isLeap(y){return hLeap(y);}
function adarMonth(y){return isLeap(y)?13:12;}
/* ---------- מה אומרים היום ---------- */
function maOmrim(){
  var y=H.year,m=H.month,d=H.day,items=[];
  var rc=(d===1||d===30);
  var chanukah=(m===9&&d>=25)||(m===10&&d<=(hMonthDays(y,9)===30?2:3));
  var purim=(m===adarMonth(y)&&d===14), shushan=(m===adarMonth(y)&&d===15);
  var pesach=(m===1&&d>=15&&d<=21), sukkot=(m===7&&d>=15&&d<=22);
  var shavuot=(m===3&&d===6), rh=(m===7&&(d===1||d===2)), yk=(m===7&&d===10);
  var fest=pesach||sukkot||shavuot||rh||yk;
  items.push(['תאריך',DOW[dow]+', '+heNum(d)+' ב'+hMonthName(y,m)+' '+heYear(y)]);
  if(rc)items.push(['ראש חודש','יעלה ויבוא בתפילה ובברכת המזון, הלל בדילוג, מוסף ראש חודש, אין תחנון']);
  if(chanukah)items.push(['חנוכה','על הניסים בתפילה ובברכת המזון, הלל שלם, אין תחנון']);
  if(purim)items.push(['פורים','על הניסים, קריאת מגילה, אין תחנון']);
  if(shushan)items.push(['שושן פורים','אין תחנון']);
  if(pesach)items.push(['פסח',d<=16?'הלל שלם ביום ראשון, יעלה ויבוא, מוסף':'הלל בדילוג, יעלה ויבוא, מוסף']);
  if(sukkot)items.push(['סוכות ושמיני עצרת','הלל שלם, יעלה ויבוא, מוסף'+(d===21?', הושענא רבה':'')]);
  if(shavuot)items.push(['שבועות','הלל שלם, יעלה ויבוא, מוסף']);
  if(rh)items.push(['ראש השנה','יעלה ויבוא, מוסף, תקיעת שופר, אין הלל']);
  if(yk)items.push(['יום הכיפורים','יעלה ויבוא, מוסף, וידוי, אין הלל']);
  if(dow===6)items.push(['שבת קודש','מוסף שבת, אין תחנון'+((rc||fest)?', יעלה ויבוא':'')]);
  var noTachanun=rc||chanukah||purim||shushan||fest||dow===6||(m===1&&d>=14&&d<=21)||(m===3&&d<=12&&d>=1)||(m===7&&d<=22)||(m===11&&d===15)||(m===5&&(d===9||d===15))||(m===6&&d===29)||(m===2&&d===14)||(m===2&&d===18);
  if(!noTachanun)items.push(['תחנון','אומרים תחנון כרגיל']);
  else if(!rc&&!chanukah&&!purim&&!fest&&dow!==6)items.push(['תחנון','אין תחנון היום']);
  if(m===1&&d===14)items.push(['ערב פסח','אין תחנון, ביעור חמץ']);
  if(m===2&&d===18)items.push(['ל״ג בעומר','אין תחנון']);
  if(m===11&&d===15)items.push(['ט״ו בשבט','אין תחנון, אוכלים פירות הארץ']);
  if(m===5&&d===9)items.push(['תשעה באב','צום, קינות, אין תחנון']);
  if(m===4&&d===17)items.push(['י״ז בתמוז','צום, עננו, סליחות']);
  if(m===7&&d===3)items.push(['צום גדליה','צום, עננו, סליחות']);
  if(m===10&&d===10)items.push(['עשרה בטבת','צום, עננו, סליחות']);
  if(m===12&&isLeap(y)&&d===14)items.push(['פורים קטן','אין תחנון']);
  if(m===13&&d===13)items.push(['תענית אסתר','צום, עננו, סליחות']);
  if(!isLeap(y)&&m===12&&d===13)items.push(['תענית אסתר','צום, עננו, סליחות']);
  var omerStart=hebrewToJD(y,1,16);
  if(todayJD>=omerStart&&todayJD<omerStart+49){
    var n=todayJD-omerStart+1;
    items.push(['ספירת העומר','היום '+n+' ימים, שהם '+Math.floor(n/7)+' שבועות ו'+(n%7)+' ימים לעומר']);
  }
  if(m===6)items.push(['אלול','תוקעים בשופר, אומרים לדוד ה׳ אורי, סליחות לפי המנהג']);
  if(m===7&&d>=3&&d<=9)items.push(['עשרת ימי תשובה','המלך הקדוש, המלך המשפט, וכתוב לחיים, סליחות']);
  return items;
}
/* ---------- זמני היום ---------- */
var CITIES=[['ירושלים',31.778,35.235,'Asia/Jerusalem'],['תל אביב',32.085,34.782,'Asia/Jerusalem'],['חיפה',32.794,35.0,'Asia/Jerusalem'],['באר שבע',31.243,34.794,'Asia/Jerusalem'],['צפת',32.965,35.496,'Asia/Jerusalem'],['טבריה',32.795,35.53,'Asia/Jerusalem'],['אילת',29.558,34.948,'Asia/Jerusalem'],['ניו יורק',40.713,-74.006,'America/New_York'],['לוס אנג׳לס',34.052,-118.244,'America/Los_Angeles'],['מיאמי',25.762,-80.192,'America/New_York'],['טורונטו',43.653,-79.383,'America/Toronto'],['לונדון',51.507,-0.128,'Europe/London'],['פריז',48.857,2.352,'Europe/Paris'],['אנטוורפן',51.219,4.402,'Europe/Brussels'],['ציריך',47.377,8.542,'Europe/Zurich'],['קזבלנקה',33.573,-7.59,'Africa/Casablanca'],['מלבורן',-37.814,144.963,'Australia/Melbourne'],['סידני',-33.869,151.209,'Australia/Sydney'],['יוהנסבורג',-26.205,28.05,'Africa/Johannesburg'],['בואנוס איירס',-34.604,-58.382,'America/Argentina/Buenos_Aires'],['סאו פאולו',-23.551,-46.633,'America/Sao_Paulo'],['מקסיקו סיטי',19.433,-99.133,'America/Mexico_City']];
function fmtTZ(ms,tz){try{return new Intl.DateTimeFormat('he-IL',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:tz}).format(new Date(ms));}catch(e){return '--:--';}}
function zmanim(lat,lon,tz,date){
  function st(zen,rise){var v=sunTimeUTC(date,lat,lon,zen,rise);return v;}
  var sunrise=st(90.833,true),sunset=st(90.833,false),dawn=st(106.1,true),misheyakir=st(101.5,true),tzeit=st(98.5,false);
  if(sunrise==null||sunset==null)return null;
  var sha=(sunset-sunrise)/12;
  var mgaSha=((sunset+72*60000)-(sunrise-72*60000))/12;
  return [['עלות השחר',dawn],['משיכיר',misheyakir],['הנץ החמה',sunrise],['סוף זמן קריאת שמע מג״א',(sunrise-72*60000)+3*mgaSha],['סוף זמן קריאת שמע גר״א',sunrise+3*sha],['סוף זמן תפילה גר״א',sunrise+4*sha],['חצות היום',sunrise+6*sha],['מנחה גדולה',sunrise+6.5*sha],['מנחה קטנה',sunrise+9.5*sha],['פלג המנחה',sunrise+10.75*sha],['שקיעה',sunset],['צאת הכוכבים',tzeit],['צאת הכוכבים ר״ת',sunset+72*60000]].map(function(x){return [x[0],x[1]==null?'--:--':fmtTZ(x[1],tz)];});
}
function shabbatTimes(lat,lon,tz,name){
  var now=new Date(),fri=new Date(now);fri.setDate(now.getDate()+((5-now.getDay()+7)%7));
  var sat=new Date(fri);sat.setDate(fri.getDate()+1);
  var ss=sunTimeUTC(fri,lat,lon,90.833,false),tz2=sunTimeUTC(sat,lat,lon,98.5,false);
  var mins=(name==='ירושלים')?40:18;
  return {candle:ss==null?'--:--':fmtTZ(ss-mins*60000,tz),motzei:tz2==null?'--:--':fmtTZ(tz2,tz)};
}
/* ---------- מה מברכים ---------- */
var BRACHOT=[['לחם','המוציא לחם מן הארץ','ברכת המזון'],['חלה','המוציא לחם מן הארץ','ברכת המזון'],['עוגה','בורא מיני מזונות','על המחיה'],['עוגיות','בורא מיני מזונות','על המחיה'],['קרקר','בורא מיני מזונות','על המחיה'],['פסטה','בורא מיני מזונות','על המחיה'],['אורז','בורא מיני מזונות','בורא נפשות'],['קוסקוס','בורא מיני מזונות','על המחיה'],['יין','בורא פרי הגפן','על הגפן'],['מיץ ענבים','בורא פרי הגפן','על הגפן'],['תפוח','בורא פרי העץ','בורא נפשות'],['אגס','בורא פרי העץ','בורא נפשות'],['אפרסק','בורא פרי העץ','בורא נפשות'],['שזיף','בורא פרי העץ','בורא נפשות'],['ענבים','בורא פרי העץ','על העץ'],['תאנה','בורא פרי העץ','על העץ'],['רימון','בורא פרי העץ','על העץ'],['זית','בורא פרי העץ','על העץ'],['תמר','בורא פרי העץ','על העץ'],['תפוז','בורא פרי העץ','בורא נפשות'],['לימון','בורא פרי העץ','בורא נפשות'],['אבוקדו','בורא פרי העץ','בורא נפשות'],['מנגו','בורא פרי העץ','בורא נפשות'],['אגוזים','בורא פרי העץ','בורא נפשות'],['שקדים','בורא פרי העץ','בורא נפשות'],['בננה','בורא פרי האדמה','בורא נפשות'],['מלון','בורא פרי האדמה','בורא נפשות'],['אבטיח','בורא פרי האדמה','בורא נפשות'],['אננס','בורא פרי האדמה','בורא נפשות'],['תות','בורא פרי האדמה','בורא נפשות'],['עגבניה','בורא פרי האדמה','בורא נפשות'],['מלפפון','בורא פרי האדמה','בורא נפשות'],['גזר','בורא פרי האדמה','בורא נפשות'],['תפוח אדמה','בורא פרי האדמה','בורא נפשות'],['בצל','בורא פרי האדמה','בורא נפשות'],['חסה','בורא פרי האדמה','בורא נפשות'],['תירס','בורא פרי האדמה','בורא נפשות'],['בוטנים','בורא פרי האדמה','בורא נפשות'],['גרעינים','בורא פרי האדמה','בורא נפשות'],['בשר','שהכל נהיה בדברו','בורא נפשות'],['עוף','שהכל נהיה בדברו','בורא נפשות'],['דג','שהכל נהיה בדברו','בורא נפשות'],['ביצה','שהכל נהיה בדברו','בורא נפשות'],['גבינה','שהכל נהיה בדברו','בורא נפשות'],['חלב','שהכל נהיה בדברו','בורא נפשות'],['יוגורט','שהכל נהיה בדברו','בורא נפשות'],['גלידה','שהכל נהיה בדברו','בורא נפשות'],['שוקולד','שהכל נהיה בדברו','בורא נפשות'],['סוכריה','שהכל נהיה בדברו','בורא נפשות'],['דבש','שהכל נהיה בדברו','בורא נפשות'],['מים','שהכל נהיה בדברו','בורא נפשות'],['קפה','שהכל נהיה בדברו','בורא נפשות'],['תה','שהכל נהיה בדברו','בורא נפשות'],['מיץ תפוזים','שהכל נהיה בדברו','בורא נפשות'],['בירה','שהכל נהיה בדברו','בורא נפשות'],['חומוס','בורא פרי האדמה','בורא נפשות'],['טחינה','שהכל נהיה בדברו','בורא נפשות'],['מרק','שהכל נהיה בדברו','בורא נפשות'],['פופקורן','בורא פרי האדמה','בורא נפשות'],['צ׳יפס','בורא פרי האדמה','בורא נפשות']];
/* ---------- הילולות ---------- */
var HILULOT=[[7,11,'רחל אמנו'],[3,15,'החזון איש'],[3,3,'רבי עובדיה יוסף'],[10,20,'הרמב״ם, רבי משה בן מימון'],[10,20,'רבי יעקב אבוחצירא'],[11,4,'רבי ישראל אבוחצירא, בבא סאלי'],[11,10,'רבי שלום שבזי'],[11,17,'רבי חיים פלאג׳י'],[11,25,'רבי ישראל מסלנט'],[12,7,'משה רבנו'],[1,11,'הרמב״ן, רבי משה בן נחמן'],[1,13,'רבי יוסף קארו, מרן השולחן ערוך'],[2,14,'רבי מאיר בעל הנס'],[2,18,'רבי שמעון בר יוחאי'],[3,6,'דוד המלך'],[3,6,'הבעל שם טוב'],[3,25,'רבי מרדכי אליהו'],[4,15,'רבי חיים בן עטר, אור החיים הקדוש'],[4,23,'רבי משה קורדובירו, הרמ״ק'],[4,29,'רש״י, רבי שלמה יצחקי'],[5,1,'אהרן הכהן'],[5,5,'האר״י הקדוש, רבי יצחק לוריא'],[5,15,'רבי עמרם בן דיוואן'],[6,13,'רבי יוסף חיים, הבן איש חי'],[6,24,'החפץ חיים, רבי ישראל מאיר הכהן'],[7,18,'רבי נחמן מברסלב'],[9,15,'רבי יהודה הנשיא'],[1,30,'רבי חיים ויטאל'],[4,10,'מרים הנביאה']];
/* ---------- בניית מדורים ---------- */
var nav=document.querySelector('nav.chips');
var links=[['maomrim','מה אומרים היום'],['zmanim2','זמני היום בעולם'],['brachot','מה מברכים'],['mishnah2','משנה יומית'],['haftara','הפטרה בטעמים'],['machzorim','מחזורים ומועדים'],['chaluka','חלוקת תהילים'],['hilulot','הילולות צדיקים'],['musar','מוסר יומי'],['nachsa','נ״ך ושולחן ערוך יומי']];
if(nav){links.forEach(function(l){var a=document.createElement('a');a.href='#'+l[0];a.textContent=l[1];nav.appendChild(a);});}
var about=document.getElementById('about');
function section(id,title,inner){
  var s=document.createElement('section');s.id=id;
  s.innerHTML='<h2>'+title+'</h2><div class="card calc-card">'+inner+'</div>';
  if(about&&about.parentNode)about.parentNode.insertBefore(s,about);else document.body.appendChild(s);
  return s;
}
var big='font-size:22px;line-height:1.8';
section('maomrim','מה אומרים היום','<div style="'+big+'">'+maOmrim().map(function(x){return '<p style="margin:6px 0"><b>'+esc(x[0])+':</b> '+esc(x[1])+'</p>';}).join('')+'</div><p class="note">לפי לוח השנה העברי. במנהגים שונים יש שינויים, וכל אחד כמנהגו.</p>');
var cityOpts=CITIES.map(function(c,i){return '<option value="'+i+'">'+c[0]+'</option>';}).join('');
section('zmanim2','זמני היום בעולם','<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label style="font-size:20px">עיר <select id="zCity" style="font-size:1.15em;padding:8px">'+cityOpts+'</select></label><button type="button" class="bigbtn alt" id="zGeo" style="flex:0 0 auto">המיקום שלי</button></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><input id="zPlaceSearch2" type="search" placeholder="חיפוש כל מקום בארץ ובעולם…" aria-label="חיפוש מקום לזמני היום" style="flex:1;min-width:220px;font-size:20px;padding:10px"></div><div id="zResults2" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"></div><div id="zOut" style="'+big+';margin-top:10px"></div><p class="note">הזמנים כמקובל לרוב הדעות ובלוחות הארץ: עלות השחר 16.1 מעלות, משיכיר 11.5 מעלות, שעות זמניות מהנץ עד שקיעה כגר״א, וסוף קריאת שמע גם כמגן אברהם, צאת הכוכבים 8.5 מעלות וגם כרבנו תם. הדלקת נרות 18 דקות לפני השקיעה, בירושלים 40 דקות. לשבת וחג יש לנהוג לפי לוח העיר.</p>');
function showZmanim(lat,lon,tz,name){
  var z=zmanim(lat,lon,tz,new Date()),sh=shabbatTimes(lat,lon,tz,name),out=document.getElementById('zOut');
  if(!z){out.innerHTML='לא ניתן לחשב למקום זה היום.';return;}
  out.innerHTML='<h3 style="margin:4px 0">'+esc(name)+' — היום</h3>'+z.map(function(x){return '<p style="margin:4px 0"><b>'+x[0]+':</b> '+x[1]+'</p>';}).join('')
   +'<p style="margin:8px 0"><b>הדלקת נרות שבת:</b> '+sh.candle+'</p><p style="margin:4px 0"><b>צאת שבת:</b> '+sh.motzei+'</p>';
}
var zSel=document.getElementById('zCity');
function zFromCity(){var c=CITIES[+zSel.value];showZmanim(c[1],c[2],c[3],c[0]);}
zSel.addEventListener('change',zFromCity);zFromCity();
document.getElementById('zGeo').addEventListener('click',function(){
  var btn=this;btn.textContent='מאתר מיקום…';
  getMyLocation(function(lat,lon){
    btn.textContent='לפי המיקום שלי';
    showZmanim(lat,lon,Intl.DateTimeFormat().resolvedOptions().timeZone,'המיקום שלי');
  },function(err){
    btn.textContent='המיקום שלי';
    document.getElementById('zOut').innerHTML='<p>'+esc(geoErrorText(err))+'</p>';
  });
});
var zTimer2=null;
document.getElementById('zPlaceSearch2').addEventListener('input',function(){
  var q=this.value.trim();clearTimeout(zTimer2);
  if(q.length<2){document.getElementById('zResults2').innerHTML='';return;}
  zTimer2=setTimeout(function(){
    searchPlaces(q,function(res){
      placeButtons(document.getElementById('zResults2'),res,function(r){
        showZmanim(r.latitude,r.longitude,r.timezone||'Asia/Jerusalem',r.name);
        document.getElementById('zResults2').innerHTML='';
      });
    });
  },450);
});
section('brachot','מה מברכים','<input type="text" id="brSearch" placeholder="חפשו מאכל, למשל תפוח" style="font-size:22px;padding:10px;width:100%;box-sizing:border-box"><div id="brOut" style="'+big+';margin-top:10px"></div><p class="note">לפי שולחן ערוך אורח חיים סימנים רב–רט. בספק שואלים רב.</p>');
function showBrachot(q){
  var list=BRACHOT.filter(function(b){return !q||b[0].indexOf(q)>=0;});
  document.getElementById('brOut').innerHTML=list.length?list.map(function(b){
    return '<p style="margin:6px 0"><b>'+esc(b[0])+':</b> ברכה ראשונה '+esc(b[1])+', ברכה אחרונה '+esc(b[2])+'</p>';}).join(''):'לא נמצא. נסו שם אחר.';
}
document.getElementById('brSearch').addEventListener('input',function(){showBrachot(this.value.trim());});
showBrachot('');
section('mishnah2','משנה יומית עולמית וכל המשנה','<div id="mishDaily" style="'+big+'">טוען…</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0"><button type="button" class="bigbtn alt" id="mishDayPrev">היום הקודם</button><button type="button" class="bigbtn" id="mishDayToday">היום</button><button type="button" class="bigbtn alt" id="mishDayNext">היום הבא</button></div><h3>בחירת משנה</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="mishSelT" aria-label="בחירת מסכת" style="font-size:20px;padding:9px;flex:1"></select><select id="mishSelC" aria-label="בחירת פרק" style="font-size:20px;padding:9px"></select><select id="mishSelM" aria-label="בחירת משנה" style="font-size:20px;padding:9px"></select></div><div id="mishChosen" style="'+big+';margin-top:12px"></div><h3>כל המשנה, 63 מסכתות</h3><div id="mishTable" style="display:flex;flex-wrap:wrap;gap:6px"></div><div id="mishBody" style="'+big+';margin-top:12px"></div><p class="note">המשנה ממקור ספריא. סדר המשנה היומית העולמית: שתי משניות ביום, המחזור הנוכחי התחיל כ״א בטבת תשפ״ב.</p>');
section('haftara','הפטרה בטעמים לקריאה','<label style="font-size:20px">פרשה <select id="haftSel" style="font-size:1.15em;padding:8px"></select></label><div id="haftBody" style="font-size:26px;line-height:1.9;margin-top:10px">טוען…</div><p class="note">המקרא בנוסח ברויאר, מקרא על פי המסורה, ממקור ספריא.</p>');
section('machzorim','מחזורים ומועדים','<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="bigbtn alt" data-mach="selichot">סליחות</button><button type="button" class="bigbtn alt" data-mach="hagada">הגדה של פסח</button><button type="button" class="bigbtn alt" data-mach="kinot">קינות לתשעה באב</button><button type="button" class="bigbtn alt" data-mach="zemirot">זמירות שבת</button></div><div id="machBody" style="'+big+';margin-top:12px">בחרו למעלה.</div>');
section('chaluka','חלוקת תהילים','<p style="'+big+'">מחלקים את ספר תהילים בין חברים לרפואה ולעילוי נשמה. לחיצה על פרק מסמנת שנלקח, לחיצה נוספת שנקרא, ולחיצה נוספת מבטלת.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><input type="text" id="chalName" placeholder="לרפואת / לעילוי נשמת" style="font-size:20px;padding:9px;flex:1"><button type="button" class="bigbtn" id="chalShare" style="flex:0 0 auto">שיתוף החלוקה</button></div><p id="chalCount" style="'+big+'"></p><div id="chalGrid" style="display:flex;flex-wrap:wrap;gap:6px"></div>');
section('hilulot','הילולות צדיקים','<div id="hilToday" style="'+big+'"></div><h3>כל השנה</h3><div style="'+big+'">'+HILULOT.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1];}).map(function(x){return '<p style="margin:5px 0"><b>'+heNum(x[1])+' ב'+hMonthName(H.year,x[0])+':</b> '+esc(x[2])+'</p>';}).join('')+'</div><p class="note">תאריכי הילולה לפי המקובל. טוב ללמוד משנה ולהדליק נר לעילוי נשמה.</p>');
(function(){
  var t=HILULOT.filter(function(x){return x[0]===H.month&&x[1]===H.day;});
  document.getElementById('hilToday').innerHTML=t.length?'<b>היום הילולת:</b> '+t.map(function(x){return esc(x[2]);}).join(', ')+'. טוב לקרוא תהילים וללמוד משנה לעילוי נשמה.':'היום אין הילולה ברשימה.';
})();
section('musar','מוסר יומי','<div id="musarBody" style="'+big+'">טוען…</div><p class="note">פרקי אבות ומסילת ישרים ממקור ספריא.</p>');
section('nachsa','נ״ך יומי ושולחן ערוך יומי','<div id="nachBody" style="'+big+'">טוען…</div><p class="note">פרק נביאים וכתובים ביום, וסעיף שולחן ערוך ביום, ממקור ספריא.</p>');
/* חלוקת תהילים */
(function(){
  var grid=document.getElementById('chalGrid'),count=document.getElementById('chalCount'),nameIn=document.getElementById('chalName');
  var stateCh={};
  try{var h=location.hash.match(/chaluka=([A-Za-z0-9+/=%-]+)/);if(h){var d=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(h[1])))));stateCh=d.s||{};nameIn.value=d.n||'';}}catch(e){}
  if(!Object.keys(stateCh).length){try{stateCh=JSON.parse(localStorage.getItem('chaluka')||'{}');nameIn.value=localStorage.getItem('chalukaName')||'';}catch(e){}}
  function render(){
    grid.innerHTML='';var taken=0,read=0;
    for(var i=1;i<=150;i++){(function(i){
      var st=stateCh[i]||0;if(st===1)taken++;if(st===2)read++;
      var b=document.createElement('button');b.type='button';b.textContent=heNum(i);
      b.style.cssText='font-size:19px;padding:9px 12px;border-radius:10px;border:2px solid var(--gold2);cursor:pointer;background:'+(st===2?'#2e7d32;color:#fff':st===1?'#f6dc7d':'#fff');
      b.title='פרק '+heNum(i)+(st===2?' נקרא':st===1?' נלקח':'');
      b.onclick=function(){stateCh[i]=((stateCh[i]||0)+1)%3;save();render();};
      grid.appendChild(b);
    })(i);}
    count.innerHTML='נלקחו '+(taken+read)+' מתוך 150, נקראו '+read+'.';
  }
  function save(){try{localStorage.setItem('chaluka',JSON.stringify(stateCh));localStorage.setItem('chalukaName',nameIn.value);}catch(e){}}
  nameIn.addEventListener('input',save);
  document.getElementById('chalShare').onclick=function(){
    save();
    var enc=encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify({s:stateCh,n:nameIn.value})))));
    var url=location.origin+location.pathname+'#chaluka='+enc;
    var text='חלוקת תהילים '+(nameIn.value||'')+'\nבחרו פרק וסמנו שנלקח:\n'+url;
    if(navigator.share){navigator.share({title:'חלוקת תהילים',text:text,url:url}).catch(function(){});}
    else if(navigator.clipboard){navigator.clipboard.writeText(text);alert('הקישור הועתק, אפשר להדביק ולשלוח');}
    else{prompt('העתיקו את הקישור',url);}
  };
  render();
})();
/* טעינת נתונים */
function fetchJSON(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.json();});}
var dayIndex=Math.floor(todayJD)%100000;
fetchJSON('assets/mishnah-all.json').then(function(d){
  var flat=[];
  d.tractates.forEach(function(t){t.chapters.forEach(function(ch,ci){ch.forEach(function(mn,mi){flat.push([t.name,ci+1,mi+1,mn]);});});});
  var cycleStart=Date.UTC(2021,11,25),dayOffset=0;
  function showDaily(){
    var now=new Date(),todayUTC=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    var days=Math.round((todayUTC-cycleStart)/86400000)+dayOffset;
    var cyc=((days%2096)+2096)%2096,i1=cyc*2,i2=i1+1;
    var dt=new Date(todayUTC+dayOffset*86400000);
    var heb='';try{heb=new Intl.DateTimeFormat('he-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric'}).format(dt);}catch(e){}
    var greg=dt.toLocaleDateString('he-IL');
    document.getElementById('mishDaily').innerHTML='<h3 style="margin:4px 0">משנה יומית עולמית, שתי משניות ביום</h3><p style="margin:4px 0"><b>'+(dayOffset===0?'היום':dayOffset>0?'בעוד '+dayOffset+' ימים':'לפני '+(-dayOffset)+' ימים')+', '+esc(heb)+' ('+esc(greg)+')</b></p>'+[flat[i1],flat[i2]].map(function(x){
      return '<p style="margin:8px 0"><b>מסכת '+esc(x[0])+' פרק '+heNum(x[1])+' משנה '+heNum(x[2])+':</b> '+esc(cleanName(x[3]))+'</p>';}).join('');
  }
  showDaily();
  document.getElementById('mishDayPrev').onclick=function(){dayOffset--;showDaily();};
  document.getElementById('mishDayNext').onclick=function(){dayOffset++;showDaily();};
  document.getElementById('mishDayToday').onclick=function(){dayOffset=0;showDaily();};
  var selT=document.getElementById('mishSelT'),selC=document.getElementById('mishSelC'),selM=document.getElementById('mishSelM');
  d.tractates.forEach(function(t,i){var o=document.createElement('option');o.value=i;o.textContent='סדר '+t.seder+' · מסכת '+t.name;selT.appendChild(o);});
  function fillM(){var t=d.tractates[+selT.value],ch=t.chapters[+selC.value];selM.innerHTML='';ch.forEach(function(mn,i){var o=document.createElement('option');o.value=i;o.textContent='משנה '+heNum(i+1);selM.appendChild(o);});}
  function fillC(){var t=d.tractates[+selT.value];selC.innerHTML='';t.chapters.forEach(function(ch,i){var o=document.createElement('option');o.value=i;o.textContent='פרק '+heNum(i+1);selC.appendChild(o);});fillM();}
  function showChosen(){var t=d.tractates[+selT.value],ci=+selC.value,mi=+selM.value;
    document.getElementById('mishChosen').innerHTML='<p style="margin:8px 0"><b>סדר '+esc(t.seder)+' · מסכת '+esc(t.name)+' · פרק '+heNum(ci+1)+' · משנה '+heNum(mi+1)+':</b> '+esc(cleanName(t.chapters[ci][mi]))+'</p>';}
  selT.onchange=function(){fillC();showChosen();};
  selC.onchange=function(){fillM();showChosen();};
  selM.onchange=showChosen;
  fillC();showChosen();
  var table=document.getElementById('mishTable'),body=document.getElementById('mishBody');
  d.tractates.forEach(function(t){
    var b=document.createElement('button');b.type='button';b.className='bigbtn alt';b.style.flex='0 0 auto';b.textContent=t.name;
    b.onclick=function(){
      body.innerHTML='<h3>מסכת '+esc(t.name)+'</h3>'+t.chapters.map(function(ch,ci){
        return '<h4>פרק '+heNum(ci+1)+'</h4>'+ch.map(function(mn,mi){return '<p style="margin:7px 0"><b>'+heNum(mi+1)+'</b> '+esc(cleanName(mn))+'</p>';}).join('');
      }).join('');
      body.scrollIntoView({behavior:'smooth'});
    };
    table.appendChild(b);
  });
}).catch(function(){document.getElementById('mishDaily').textContent='לא הצלחנו לטעון את המשנה.';});
fetchJSON('assets/haftarot.json').then(function(d){
  var sel=document.getElementById('haftSel'),body=document.getElementById('haftBody');
  d.haftarot.forEach(function(h,i){var o=document.createElement('option');o.value=i;o.textContent='פרשת '+h.parsha;sel.appendChild(o);});
  function load(i){
    var h=d.haftarot[i];
    function paras(a){return (Array.isArray(a)?a:[a]).filter(Boolean).map(function(x){return '<p style="font-size:0.85em">'+esc(cleanName(x))+'</p>';}).join('');}
    function verses(a){return (a||[]).map(function(v){return '<p style="margin:7px 0;text-align:right">'+esc(cleanName(v))+'</p>';}).join('');}
    var html='<h3 style="margin:4px 0">הפטרת '+esc(h.parsha)+' — '+esc(h.ref||'')+'</h3>';
    html+=paras(d.brachotBefore)+verses(h.verses)+paras(d.brachotAfter);
    if(h.sephardiVerses&&h.sephardiVerses.length){
      html+='<h3 style="margin:14px 0 4px">מנהג ספרד — '+esc(h.sephardiRef||'')+'</h3>';
      html+=paras(d.brachotBeforeSephardi)+verses(h.sephardiVerses)+paras(d.brachotAfterSephardi);
    }
    body.innerHTML=html;
  }
  sel.addEventListener('change',function(){load(+sel.value);});
  var cur=-1;
  try{if(typeof state!=='undefined'&&state.parasha&&state.parasha[1]){var nm=String(state.parasha[1]).split('-')[0].trim();var alias={'בחקתי':'בחוקותי','חקת':'חוקת','כי תבא':'כי תבוא','פנחס':'פינחס','קרח':'קורח'};if(alias[nm])nm=alias[nm];
    d.haftarot.forEach(function(h,i){if(h.parsha===nm)cur=i;});}}catch(e){}
  if(cur<0)cur=0;sel.value=cur;load(cur);
}).catch(function(){document.getElementById('haftBody').textContent='לא הצלחנו לטעון את ההפטרה.';});
var machData=null;
document.querySelectorAll('[data-mach]').forEach(function(b){
  b.addEventListener('click',function(){
    var key=b.getAttribute('data-mach'),body=document.getElementById('machBody');
    function show(){
      var list=(machData&&machData[key])||[];
      body.innerHTML=list.length?list.map(function(p){
        return '<h3>'+esc(p.title||'')+'</h3>'+(p.paras||[]).map(function(x){return '<p style="margin:7px 0">'+esc(cleanName(x))+'</p>';}).join('');
      }).join(''):'לא נמצא חומר ממקור מאומת.';
    }
    if(machData)show();
    else{body.textContent='טוען…';fetchJSON('assets/machzorim.json').then(function(d){machData=d;show();}).catch(function(){body.textContent='לא הצלחנו לטעון.';});}
  });
});
fetchJSON('assets/musar.json').then(function(d){
  var html='';
  if(d.avot&&d.avot.length){
    var flat=[];d.avot.forEach(function(ch,ci){ch.forEach(function(mn,mi){flat.push([ci+1,mi+1,mn]);});});
    var a=flat[dayIndex%flat.length];
    html+='<h3 style="margin:4px 0">פרקי אבות היום</h3><p><b>אבות '+heNum(a[0])+' '+heNum(a[1])+':</b> '+esc(cleanName(a[2]))+'</p>';
  }
  if(d.mesilat&&d.mesilat.length){
    var ch2=d.mesilat[dayIndex%d.mesilat.length];
    html+='<h3>מסילת ישרים היום</h3><h4>'+esc(ch2.title||'')+'</h4>'+(ch2.paras||[]).slice(0,6).map(function(p){return '<p style="margin:7px 0">'+esc(cleanName(p))+'</p>';}).join('');
  }
  document.getElementById('musarBody').innerHTML=html||'לא נמצא חומר.';
}).catch(function(){document.getElementById('musarBody').textContent='לא הצלחנו לטעון.';});
Promise.all([fetchJSON('assets/nach-daily.json').catch(function(){return null;}),fetchJSON('assets/sa-daily.json').catch(function(){return null;})]).then(function(res){
  var nach=res[0],sa=res[1],html='';
  if(nach&&nach.books){
    var total=nach.books.reduce(function(s,b){return s+b.chapters;},0),idx=dayIndex%total,book=null,ch=0;
    for(var i=0;i<nach.books.length;i++){if(idx<nach.books[i].chapters){book=nach.books[i];ch=idx+1;break;}idx-=nach.books[i].chapters;}
    if(book)html+='<h3 style="margin:4px 0">נ״ך היום</h3><p><b>'+esc(book.name)+' פרק '+heNum(ch)+'</b></p><div id="nachText">טוען פרק…</div>';
    setTimeout(function(){
      if(!book)return;
      fetch('https://www.sefaria.org/api/texts/'+encodeURIComponent(book.ref+'.'+ch)+'?lang=he').then(function(r){return r.json();}).then(function(t){
        var verses=(t.he||[]).filter(function(v){return typeof v==='string';});
        var el=document.getElementById('nachText');
        if(el)el.innerHTML=verses.map(function(v,i){return '<p style="margin:6px 0"><b>'+heNum(i+1)+'</b> '+esc(cleanName(v.replace(/<[^>]+>/g,'')))+'</p>';}).join('')||'לא נמצא טקסט.';
      }).catch(function(){var el=document.getElementById('nachText');if(el)el.textContent='לא הצלחנו לטעון את הפרק.';});
    },50);
  }
  if(sa&&sa.simanim&&sa.simanim.length){
    var flat2=[];sa.simanim.forEach(function(s){for(var k=1;k<=(s.seifim||1);k++)flat2.push([s.siman,s.title||'',k]);});
    var pick=flat2[dayIndex%flat2.length];
    html+='<h3>שולחן ערוך היום</h3><p><b>אורח חיים סימן '+heNum(pick[0])+(pick[1]?' — '+esc(pick[1]):'')+', סעיף '+heNum(pick[2])+'</b></p><div id="saText">טוען סעיף…</div>';
    setTimeout(function(){
      fetch('https://www.sefaria.org/api/texts/Shulchan_Arukh,_Orach_Chayim.'+pick[0]+'.'+pick[2]+'?lang=he').then(function(r){return r.json();}).then(function(t){
        var txt=typeof t.he==='string'?t.he:(t.he||[]).join(' ');
        var el=document.getElementById('saText');
        if(el)el.innerHTML='<p>'+esc(cleanName(String(txt).replace(/<[^>]+>/g,'')))+'</p>';
      }).catch(function(){var el=document.getElementById('saText');if(el)el.textContent='לא הצלחנו לטעון את הסעיף.';});
    },50);
  }
  document.getElementById('nachBody').innerHTML=html||'לא נמצא חומר.';
});
})();
