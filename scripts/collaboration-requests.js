/* Collaboration requests CRM module. */
(function(global){
'use strict';
const stage=global.OnboxSalesStage;
if(!stage)throw Error('Sales-stage vocabulary must load before collaboration requests');
const schema=[
 ['external_id','شناسه',['شناسه','کد','کد درخواست','شماره','ردیف']],
 ['request_type','نوع درخواست',[]],
 ['request_status','وضعیت درخواست',[]],
 ['phone','تلفن',['تلفن','شماره تماس','موبایل','شماره موبایل']],
 ['company','شرکت',['شرکت','نام شرکت','نام مجموعه','نام مشتری']],
 ['province','استان',['استان','استان محل فعالیت']],
 ['monthly_shipments','ارسال ماهانه',['ارسال ماهانه','تعداد ارسال ماهانه','حجم ارسال ماهانه']],
 ['sales_category','دسته فروش',['دسته فروش','نوع فروش','گروه فروش']],
 ['registered_at_text','تاریخ ثبت',['تاریخ ثبت','تاریخ درخواست','تاریخ']],
 ['expert_name','کارشناس',['کارشناس','نام کارشناس','کارشناس فروش']],
 ['call_result','نتیجه تماس',['نتیجه تماس','وضعیت تماس','نتیجه پیگیری']],
 ['sales_stage','مرحله فروش',['مرحله فروش','مرحله','وضعیت فروش']],
 ['priority','اولویت',['اولویت','درجه اهمیت']],
 ['call_count','تعداد تماس',['تعداد تماس','دفعات تماس','تعداد پیگیری']],
 ['last_contact_text','تاریخ آخرین تماس',['تاریخ آخرین تماس','آخرین تماس']],
 ['next_followup_text','پیگیری بعدی',['پیگیری بعدی','تاریخ پیگیری بعدی','تاریخ پیگیری']],
 ['next_action','اقدام بعدی',['اقدام بعدی','اقدام لازم','اقدام']],
 ['notes','توضیحات',['توضیحات','شرح','یادداشت']]
];
const editable=schema.filter(x=>!['external_id','expert_name','registered_at_text','sales_stage'].includes(x[0])).map(x=>x[0]);
const dropdownFields={
 call_result:['پاسخ نداد','شماره اشتباه','مشغول بود','تماس برقرار شد','علاقه‌مند','عدم تمایل','درخواست تماس مجدد'],
 priority:['فوری','بالا','متوسط','پایین'],
 next_action:['تماس مجدد','ارسال پیامک','ارسال واتساپ','ارسال تعرفه','ارسال پیش‌فاکتور','برگزاری جلسه','ارسال قرارداد','پیگیری قرارداد','بستن پرونده'],
 sales_category:['فروشگاه اینترنتی','فروش حضوری','تولیدکننده','عمده‌فروش','توزیع‌کننده','سایر'],
 monthly_shipments:['کمتر از ۱۰۰','۱۰۰ تا ۵۰۰','۵۰۰ تا ۱٬۰۰۰','۱٬۰۰۰ تا ۵٬۰۰۰','بیشتر از ۵٬۰۰۰','نامشخص']
};
// Iranian Post-derived city data, MIT License (c) 2024 Amin Mahmoudi; see docs/collaboration-city-data-source.md
const cityOptionsByProvince={"آذربایجان شرقی":["آبش احمد","آچاچی","آذر شهر","آقکند","اربطان","اسفهلان","اسکو","اهر","ایلخچی","باسمنج","بخشایش","بستان آباد","بناب","بناب مرند","تبریز","ترک","ترکمانچای","تسوج","تیکمه داش","تیمورلو","جلفا","جوان قلعه","خاروانا","خامنه","خداجو","خسروشاه","خمارلو","خواجه","خوشه مهر","داریان","دوزدوزان","دیزج حسین بیگ","زرنق","زنوز","سراب","سردرود","سیس","سیه رود","شبستر","شربیان","شرفخانه","شند آباد","شهرجدیدسهند","صوفیان","عاشقلو","عجب شیر","علیشاه (علی آباد)","قره آغاج","کردکندی","کشکسرای","کلوانق","کلیبر","کوزه کنان","گوگان","لاریجان","لاهیجان","لیلان","مبارک شهر","مراغه","مرند","ملکان","ممقان","مهربان","میانه","نظر کهریزی","وایقان","ورزقان","هادیشهر","هریس","هشترود","هوراند","یامچی"],"آذربایجان غربی":["آواجیق","ارومیه","اشنویه","ایواوغلی","باروق","بازرگان","بکتاش","بوکان","پلدشت","پیرانشهر","تازه شهر","تخت سلیمان","تکاب","چهار برج","حاجیلار","خلیفان","خوی","دیزج دیز","ربط","زرآباد","سردشت","سرو","سلماس","سیلوانه","سیمینه","سیه چشمه","شاهیندژ","شوط","فیرورق","قره ضیاءالدین","قطور","قوشچی","کشاورز","گوگ تپه","لاجان","ماکو","محمدیار","محمودآباد","مرگنلر","مهاباد","میاندوآب","میرآباد","نازک علیا","نالوس","نقده","نلاس","نوشین","یولاگلدی"],"اردبیل":["آبی بیگلو","آراللو","آلنی","اردبیل","اردیموسی","اسلام آباد","اصلاندوز","اولتان","بران علیا","بیله سوار","پارس آباد","تازه کندانگوت","ثمرین","جعفر آباد","خلخال","رضی","زهرا","زیوه","سرعین","عنبران","فخرآباد","فیروزآباد","قصابه","کلور","کورائیم","گرمی","گیوی","لاهرود","مرادلو","مشگین شهر","مغانسر","نمین","نیر","هشتجین","هیر"],"اصفهان":["آران و بیدگل","ابریشم","ابوزیدآباد","اردستان","اژیه","اشتر جان","اصغرآباد","اصفهان","افوس","انارک","بادرود","باغ بهادران","باغشاد","بافران","برزک","برف انبار","بوئین میاندشت","بوستان","بهاران شهر","بهارستان","بیده","پیربکران","تودشک","تیران","جندق","جوزدان","جوشقان قالی","چادگان","چرمهین","چمگردان","حبیب آباد","حسن آباد","حنا","خالدآ باد","خمینی شهر","خوانسار","خور","خورزوق","داران","دامنه","درچه","دستگرد","دولت آباد","دهاقان","دهسرخ","دهق","دیزیچه","رزوه","رضوانشهر","زازران","زاینده رود","زرین شهر","زواره","زیار","زیباشهر","سده لنجان","سفیدشهر","سگزی","سمیرم","سین","شاپورآباد","شاهین شهر","شهر جدید مجلسی","شهرضا","طاد","طالخونچه","طرق رود","عسگران","علویجه","فتح آباد","فرخی","فریدونشهر","فلاورجان","فولادشهر","قمصر","قهجاورستان","قهدریجان","کاشان","کامووچوگان","کرکوند","کلیشادوسودرجان","کمشچه","کمه","کوشک","کوهپایه","کهریزسنگ","گرگاب","گزبرخوار","گلپایگان","گلدشت","گلشن","گلشهر","گوگد","لای بید","مبارکه","محمدآباد","مشکات","منظریه","مهاباد","میمه","مینادشت","نائین","نجف آباد","نصرآباد","نطنز","نوش آباد","نیاسر","نیک آباد","ورزنه","ورنامخواست","وزوان","ونک","ویست","هرند"],"البرز":["آسارا","اشتهارد","پلنگ آباد","تنکمان","چهارباغ","شهرجدیدهشتگرد","طالقان","فردیس","کرج","کمالشهر","کوهسار","گرمدره","گلسار","ماهدشت","محمدشهر","مشکین دشت","نظرآباد","هشتگرد"],"ایلام":["آبدانان","آسمان آباد","ارکواز","ایلام","ایوان","بدره","بلاوه","پهله","توحید","جعفرآباد","چشمه شیرین","چوار","دره شهر","دشت عباس","دلگشا","دهلران","زرنه","سرآبله","سراب باغ","شباب","صالح آباد","لومار","ماژین","مورموری","موسیان","مهر","مهران","میمه"],"بوشهر":["آباد","آبپخش","آبدان","امام حسن","انارستان","اهرم","بادوله","برازجان","بردخون","بردستان","بندر دیلم","بندر ریگ","بندردیر","بندرکنگان","بندرگناوه","بنک","بوشکان","بوشهر","بهارستان","بید خون","تنگ ارم","جم","چاه مبارک","چغادک","خارک","خورموج","دالکی","دلوار","دوراهک","ریز","سعدآباد","سیراف","شبانکاره","شنبه","عالی شهر","عسلویه","کاکی","کلمه","نخل تقی","وحدتیه"],"تهران":["آبسرد","آبعلی","ارجمند","اسلامشهر","باغستان","باقر شهر","بومهن","پاکدشت","پیشوا","تجریش","تهران","جلیل آباد","جواد آباد","چهاردانگه","حسن آباد","خسرو آباد","دماوند","رباطکریم","رودهن","ری","سعیدآباد","شاهد شهر","شریف آباد","شمشک","شهر جدید اندیشه","شهرجدیدپردیس","شهرجدیدپرند","شهریار","صالحیه","صبا شهر","صفادشت","فردوسیه","فرون آباد","فشم","فیروزکوه","قدس","قرچک","قلعه نو","قیامدشت","کوره فرنگی","کهریزک","کیلان","گلستان","لواسان","ملارد","نسیم شهر","نصیرشهر","وحیدیه","ورامین"],"چهارمحال وبختیاری":["آلونی","اردل","باباحیدر","بازفت","بروجن","بلداجی","بن","پردنجان","جونقان","چلگرد","چلیچه","دستناء","دشتک","سامان","سرخون","سردشت لردگان","سفید دشت","سودجان","سورشجان","شلمزار","شهر کرد","صمصامی","طاقانک","فارسان","فرادنبه","فرخ شهر","فیل آباد","کاج","کیان","گندمان","گوجان","گهرو","لردگان","مال خلیفه","منج","ناغان","نافچ","نقنه","وردنجان","هارونی","هفشجان","هوره","یان چشمه"],"خراسان جنوبی":["آبیز","آرین شهر","آیسک","ارسک","اسدیه","اسفدن","اسلامیه","باغستان","بشرویه","بیرجند","حاجی آباد","خضری دشت بیاض","خوسف","درح","دیهوک","زهان","سرایان","سربیشه","سه قلعه","شوسف","طبس","طبس مسینا","عشق آباد","فردوس","قاین","قهستان","گزیک","ماژان","محمدشهر","مود","نهبندان","نیمبلوک"],"خراسان رضوی":["آلماجق","احمدآبادصولت","اسحق آباد","انابد","باجگیران","باخرز","بار","بایک","بجستان","بردسکن","بیدخت","تایباد","تربت جام","تربت حیدریه","جغتای","جنت آباد","جنگل","چاپشلو","چخماق","چکنه","چنار","چناران","حکم آباد","خرو","خلیل آباد","خواف","داورزن","درگز","درود","دولت آباد","رادکان","رباط سنگ","رشتخوار","رضویه","روداب","روشناوند","ریواده","ریوش","ریوند","سبزوار","سده","سرخس","سفید سنگ","سلامی","سلطان آباد","سمیع آباد","سنگان","سیدآباد","شادمهر","شاندیز","ششتمد","شهرآباد","شهرزو","شهرکهنه","صالح آباد","طرقبه","عشق آباد","فرگ قلعه","فرهادگرد","فریمان","فیروزه","فیض آباد","قاسم آباد","قدمگاه","قلعه نوعلیا","قلندرآباد","قوچان","کاخک","کاریز","کاشمر","کدکن","کلات","کندر","گرماب","گلبهار","گلمکان","گناباد","لطف آباد","مزدآوند","مزرج","مشکان","مشهد","مشهدریزه","ملک آباد","نسر","نشتیفان","نصرآباد","نقاب","نوخندان","نوده انقلاب","نیشابور","نیل شهر","همت آباد","یونسی"],"خراسان شمالی":["آشخانه","آوا","اسفراین","ایور","بجنورد","پیش قلعه","پیش قلعه(جدید)","تیتکانلو","جاجرم","چناران شهر","حصار گرمخان","خانلق","درق","راز","زیارت","سنخواست","شوقان","شیروان","صفی آباد","غلامان","فاروج","قاضی","قوشخانه","گرمه","لوجلی","یکه سعود","یکه سعود جدید"],"خوزستان":["آبادان","آبژدان","آزادی","آغاجاری","ابوحمیظه","اروندکنار","الوان","الهائی","امیدیه","اندیمشک","اهواز","ایذه","باغ ملک","باوج","بستان","بندرامام خمینی","بندرماهشهر","بهبهان","بیدروبه","ترکالکی","تشان","جایزان","جنت مکان","جندی شاپور","جولکی","چغامیش","چم گلک","چمران","چوئبده","حر","حسینیه","حمزه","حمیدیه","خرمشهر","خنافره","دارخوین","دزفول","دهدز","رامشیر","رامهرمز","رفیع","رود زرد ماشین","زاووت","زهره","سالند","سرداران","سردشت","سلطان آباد","سماله","سوسنگرد","سیاه منصور","شادگان","شاوور","شرافت","شمس آباد","شوش","شوشتر","شهرامام","شیبان","شیرین شهر","صالح شهر","صفی آباد","صیدون","عنبر","فتح المبین","قلعه تل","قلعه خواجه","کوت سیدنعیم","کوت عبدالله","گتوند","گلگیر","گوریه","لالی","مسجدسلیمان","مشراگه","ملاثانی","منتظران","منصوریه","میانرود","میانکوه","میداود","مینوشهر","ویس","هفتگل","هندیجان","هویزه"],"زنجان":["آب بر","ابهر","ارمغانخانه","چورزق","حلب","خرمدره","دندی","زرین آباد","زرین رود","زنجان","سجاس","سلطانیه","سهرورد","صائین قلعه","قیدار","کرسف","گرماب","ماهنشان","نوربهار","نیکپی","هیدج"],"سمنان":["آرادان","امیریه","ایوانکی","بسطام","بیارجمند","دامغان","درجزین","دیباج","رضوان","رویان","سرخه","سمنان","شاهرود","شهمیرزاد","کلاته","کلاته خیج","کهن آباد","گرمسار","مجن","مهدیشهر","میامی"],"سیستان وبلوچستان":["آشار","ادیمی","اسپکه","اسفندک","اسماعیل آباد","ایرانشهر","بریس","بزمان","بمپور","بنت","بنجار","پارود","پلان","پیشین","جالق","جزینک","چابهار","چانف","چگرد","خاش","دوست محمد","ده رئیس","راسک","ریگ ملک","زابل","زابلی","زاهدان","زرآباد","زهک","ساربوک","سراوان","سرباز","سرجنگل","سوران","سیب","سیرکان","علی اکبر","فنوج","قاسم آباد","قرقری","قصرقند","کنارک","گتیج","گشت","گلمورتی","لادیز","محمدآباد","محمدان","محمدی","میرجاوه","نصرت آباد","نگور","نوک آباد","نیکشهر","هیدوچ"],"فارس":["آباده","آباده طشک","ارد","اردکان","ارسنجان","استهبان","اسیر","اشکنان","افزر","اقلید","اکبرآباد","امام شهر","اوز","اهل","ایج","ایزدخواست","باب انار","بابامنیر","باغ صفا","بالاده","بنارویه","بوانات","بهمن","بیرم","بیضا","پاسخن","جنت شهر","جویم","جهرم","چاه ورز","حاجی آباد","حسامی","حسن آباد","خانه زنیان","خانیمن","خاوران","خرامه","خشت","خنج","خور","خوزی","خومه زار","خیراباد","خیرگو","داراب","داریان","دبیران","دژکرد","دوبرجی","دوزه","دهرم","دهکویه","رامجرد","رحمت آباد","رستاق","رونیز","زاهدشهر","زرقان","زنگی آباد","سده","سروستان","سعادت شهر","سلطان شهر","سورمق","سیدان","ششده","شهرپیر","شهرجدیدصدرا","شیراز","صغاد","صفاشهر","طسوج","علامرودشت","عمادشهر","فاروق","فال","فتح آباد","فدامی","فراشبند","فسا","فیروزآباد","قائمیه","قادرآباد","قره بلاغ","قطب آباد","قطرویه","قیر","کارزین","کازرون","کامفیروز","کره ای","کنار تخته","کوار","کوپن","کوره","کوهنجان","گراش","گله دار","لار","لامرد","لپویی","لطیفی","مادرسلیمان","مبارک آباد","محمله","مرودشت","مزایجان","مشکان","مصیری","مظفری","معزابادجابری","مهر","میانشهر","میمند","نوبندگان","نوجین","نودان","نور آباد","نی ریز","وراوی","هماشهر"],"قزوین":["آبگرم","آبیک","آوج","ارداق","اسفرورین","اقبالیه","الوند","بوئین زهرا","بیدستان","تاکستان","خاکعلی","خرمدشت","دانسفهان","رازمیان","زیاران","سگزآباد","سیردان","شال","شریفیه","ضیاءآباد","عصمت آباد","قزوین","قشلاق","کوهین","محمدیه","محمودآبادنمونه","معلم کلایه","مهرگان","نرجه"],"قم":["جعفریه","دستجرد","سلفچگان","قاهان","قم","قنوات","کهک"],"کردستان":["آرمرده","اورامان تخت","بابارشانی","بانه","برده رشه","بلبان آباد","بوئین سفلی","بیجار","پیرتاج","توپ آغاج","چناره","حسین آباد","دزج","دلبران","دهگلان","دیواندره","زرینه","سروآباد","سریش آباد","سقز","سنته","سنندج","شویشه","صاحب","قروه","کامیاران","کانی دینار","کانی سور","مالوجه","مریوان","موچش","هزارکانیان","یاسوکند"],"کرمان":["اختیارآباد","ارزوئیه","امین شهر","انار","اندوهجرد","باغین","بافت","بردسیر","بروات","بزنجان","بلورد","بلوک","بم","بهرمان","پاریز","جبالبارز","جوادیه الهیه","جوپار","جوزم","جیرفت","چاه دادخدا","چاه مرید","چترود","حور پاسفید","خاتون آباد","خانوک","خواجوشهر","خورسند","درب بهشت","دشتکار","دوساری","دهج","دهکهان","دهنو اسلام اباد","رابر","راور","راین","رحمت آباد","رفسنجان","رمشک","رودبار","ریحان","زرند","زنگی آباد","زهکلوت","زیدآباد","سیرجان","سیریز","شهداد","شهربابک","صفائیه","عباس آبادسردار","علی آباد","عنبرآباد","فاریاب","فهرج","قلعه گنج","کاظم آباد","کرمان","کشکوئیه","کوهبنان","کهنوج","کیانشهر","گلباف","گلزار","گنبکی","لاله زار","ماهان","محمدآباد","محی آباد","مردهک","مس سرچشمه","منوجان","نجف شهر","نرماشیر","نظام شهر","نگار","نودژ","هجدک","هماشهر","هنزا","یزدان شهر"],"کرمانشاه":["ازگله","اسلام آبادغرب","بان وره","باینگان","بیستون","پاوه","تازه آباد","جوانرود","حمیل","رباط","روانسر","ریجاب","سرپل ذهاب","سرمست","سطر","سنقر","سومار","شاهو","شروینه","صحنه","قصرشیرین","قلعه","کرمانشاه","کرندغرب","کنگاور","کوزران","گودین","گهواره","گیلانغرب","میان راهان","میرآباد","نودشه","نوسود","هرسین","هلشی"],"کهگیلویه و بویراحمد":["باشت","بوستان","پاتاوه","چرام","چیتاب","دوگنبدان","دهدشت","دیشموک","سپیدار","سرفاریاب","سوق","سی سخت","قلعه رییسی","گراب سفلی","لنده","لیکک","مادوان","مارگون","یاسوج"],"گلستان":["آزاد شهر","آق قلا","القجر","انبار آلوم","اینچه برون","بندر گز","بندرترکمن","تاتارعلیا","جلین","خان ببین","دلند","دوزین","رامیان","سرخنکلاته","سنگدوین","سیجوال","سیمین شهر","صادق آباد","علی آباد","فاضل آباد","فراغی","قرق","کردکوی","کرند","کلاله","گالیکش","گرگان","گلیداغ","گمیش تپه","گنبد کاووس","مراوه تپه","مزرعه","مینو دشت","نگین شهر","نوده خاندوز","نوکنده","ینقاق"],"گیلان":["آستارا","آستانه اشرفیه","احمد سر گوراب","اسالم","اطاقور","املش","بازار جمعه","بره سر","بندرانزلی","پره سر","پیربازار","توتکابن","جیرنده","چابکسر","چاف وچمخاله","چوبر","حویق","خشکبیجار","خمام","دیلمان","رانکوه","رحیم آباد","رستم آباد","رشت","رضوانشهر","رودبار","رودبنه","رودسر","سنگر","سیاهکل","شفت","شلمان","صومعه سرا","فومن","کلاچای","کوچصفهان","کومله","کیاشهر","گوراب زرمیخ","لاهیجان","لشت نشاء","لنگرود","لوشان","لولمان","لوندویل","لیسار","ماسال","ماسوله","ماکلوان","مرجقل","منجیل","واجارگاه","هشتپر"],"لرستان":["ازنا","اشترینان","الشتر","الیگودرز","برخوردار","بروجرد","بیران شهر","پلدختر","چالانچولان","چقابل","چم پلک","چمن سلطان","خرم آباد","درب گنبد","دورود","زاغه","سپید دشت","سراب حمام","سراب دوره","سوری","شاپور آباد","شول آباد","فیروز آباد","کوهدشت","کوهنانی","گراب","مسکن مهر فاز2","معمولان","مومن آباد","ناصرالدین","نورآباد","ونایی","ویسیان","هفت چشمه"],"مازندران":["آستانه سرا","آکند","آلاشت","آمل","ارطه","امام زاده عبدالله","امیرکلا","ایزدشهر","بابکان","بابل","بابلسر","بلده","بهشهر","بهنمیر","پایین هولار","پل سفید","پول","تنکابن","جویبار","چالوس","چمستان","خرم آباد","خلیل شهر","خوشرودپی","دابودشت","دالخانی","رامسر","رستمکلا","رویان","رینه","زرگر","زیر آب","ساری","سرخ رود","سلمانشهر","سورک","شیرگاه","شیرود","طبقده","عباس آباد","فرح آباد","فریدونکنار","فریم","قائم شهر","کتالم وسادات شهر","کجور","کلارآباد","کلاردشت","کوهی خیل","کیاسر","کیاکلا","گتاب","گزنک","گلوگاه","محمودآباد","مرزن آباد","مرزی کلا","نشتارود","نکا","نور","نوشهر","هادی شهر","هچیرود"],"مرکزی":["آستانه","آشتیان","آوه","اراک","پرندک","تفرش","تلخاب","توره","جاورسیان","خشکرود","خمین","خنجین","خنداب","داودآباد","دلیجان","رازقان","زاویه","ساروق","ساوه","شازند","شهباز","شهرجدید امیرکبیر","شهرجدیدمهاجران","غرق آباد","فرمهین","قورچی باشی","کارچان","کمیجان","مامونیه","محلات","میلاجرد","نراق","نوبران","نیمور","هندودر"],"هرمزگان":["ابوموسی","بالاشهر","بستک","بندرجاسک","بندرعباس","بندرلنگه","بندزرک","بیکاه","پارسیان","پل","تازیان پایین","تخت","تیرور","جناح","چارک","حاجی آباد","خمیر","درگهان","دشتی","دهبارز","رمکان","رویدر","زهوکی","زیارتعلی","سردشت","سرگز","سندرک","سوزا","سیریک","شهر جدیدعلوی","طبل","فارغان","فین","قشم","قلعه قاضی","کرگان","کنگ","کوخردهرنگ","کوشکنار","کوهستک","کوهیچ","کیش","گروک","گوهران","لمزان","لیردف","میناب","هرمز","هشتبندی","هنگویه"],"همدان":["آجین","ازندریان","اسدآباد","اسلامشهر آق گل","برزول","بهار","پالیز","تویسرکان","جورقان","جوکار","دمق","رزن","زنگنه","سامن","سرکان","شاهنجرین","شیرین سو","صالح آباد","فامنین","فرسفج","فیروزان","قروه درگزین","قهاوند","کبودرآهنگ","کرفس","گل تپه","گیان","لالجین","مریانج","ملایر","مهاجران","نهاوند","همدان"],"یزد":["ابرکوه","احمدآباد","اردکان","اشکذر","بافق","بخ","بفروئیه","بهاباد","تفت","حمیدیا","خرانق","خضرآباد","زارچ","شاهدیه","عقدا","مجومرد","مروست","مهردشت","مهریز","میبد","ندوشن","نیر","هرات","یزد"]};
const provinceOptions=['آذربایجان شرقی','آذربایجان غربی','اردبیل','اصفهان','البرز','ایلام','بوشهر','تهران','چهارمحال و بختیاری','خراسان جنوبی','خراسان رضوی','خراسان شمالی','خوزستان','زنجان','سمنان','سیستان و بلوچستان','فارس','قزوین','قم','کردستان','کرمان','کرمانشاه','کهگیلویه و بویراحمد','گلستان','گیلان','لرستان','مازندران','مرکزی','هرمزگان','همدان','یزد'];
function dropdownMarkup(key,value){
 const opts=dropdownFields[key]||provinceOptions,raw=String(value??''),current=raw;
 const known=opts.includes(current),custom=!!current&&!known;
 return '<select name="'+key+'" data-custom-select="'+key+'">'+
 '<option value="" '+(!current?'selected':'')+'>انتخاب کنید</option>'+
 opts.map(v=>'<option value="'+esc(v)+'" '+(v===current?'selected':'')+'>'+esc(v)+'</option>').join('')+
 '<option value="__custom__" '+(custom?'selected':'')+'>سایر / ورود مقدار دلخواه</option></select>'+
 '<input data-custom-input="'+key+'" aria-label="مقدار دلخواه '+key+'" value="'+esc(custom?raw:'')+'" placeholder="مقدار دلخواه" '+(custom?'':'hidden disabled')+'>';
}
const requestTypeLabels={unclassified:'تعیین‌نشده',commercial:'تجاری',employment:'استخدامی',agency:'درخواست نمایندگی',referral:'ارجاعی'};
const requestTypeOptions=['unclassified','commercial','employment','agency','referral'];
const referralDepartmentLabels={support:'پشتیبانی',operations:'عملیات'};
const requestStatusLabels=['جدید','در حال بررسی','نیازمند اطلاعات','در حال پیگیری','در انتظار پاسخ','جلسه/مذاکره','ارجاع به منابع انسانی','تکمیل‌شده','ردشده','بسته‌شده'];
const norm=v=>String(v??'').trim().replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=(a,b)=>b?Math.min(100,Math.round(a*100/b)):0;
function parseRows(rows){
 if(!Array.isArray(rows)||rows.length<2)throw Error('فایل باید حداقل یک ردیف عنوان و یک ردیف داده داشته باشد');
 const heads=rows[0].map(norm),mapped={};
 schema.forEach(([key,,aliases])=>{mapped[key]=heads.findIndex(h=>aliases.some(a=>norm(a).toLowerCase()===h.toLowerCase()))});
 if(mapped.external_id<0)throw Error('ستون شناسه درخواست پیدا نشد. لطفاً فایل نمونه اکسل را با قالب مورد انتظار تطبیق دهید.');
 const output=rows.slice(1).filter(row=>row.some(v=>String(v??'').trim())).map((row,i)=>{
 const o={};schema.forEach(([key])=>{o[key]=mapped[key]>=0?(key==='sales_stage'?String(row[mapped[key]]??''):norm(row[mapped[key]])):''}); // Preserve raw stage verbatim; new imports are unclassified, not canonicalized.
 if(!o.external_id)throw Error('شناسه در ردیف '+(i+2)+' خالی است');
 const importedCount=norm(o.call_count);
 o.call_count=importedCount?Number(importedCount):1;
 if(!Number.isSafeInteger(o.call_count)||o.call_count<0||o.call_count>9999)throw Error('تعداد تماس در ردیف '+(i+2)+' نامعتبر است');
 if(o.call_count===0)o.call_count=1;
 o.request_type='unclassified';o.request_status='جدید';
 o.request_status='جدید';
 return o;
 });
 const counts=new Map();for(const o of output)counts.set(o.external_id,(counts.get(o.external_id)||0)+1);const seen=new Set();for(const o of output){if(counts.get(o.external_id)>1){if(!o.phone)throw Error('شناسه تکراری '+o.external_id+' بدون تلفن قابل تفکیک است');o.external_id=o.external_id+'-'+o.phone}if(seen.has(o.external_id))throw Error('شناسه/تلفن تکراری در فایل: '+o.external_id);seen.add(o.external_id)}
 return output;
}
function mount(host,{supabase,userId,isManager=false,XLSX=global.XLSX}={}){
 if(!host||!supabase||!userId)throw Error('هویت کاربر و اتصال دیتابیس الزامی است');
 host.dir='rtl';host.innerHTML=`
 <style>
 .cr-wrap{color:var(--txt,#e2e8f0);direction:rtl}.cr-head{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:18px}.cr-actions{display:flex;gap:8px;flex-wrap:wrap}.cr-btn{border:1px solid var(--bd, #334155);border-radius:10px;padding:10px 14px;background:#2563eb;color:white;cursor:pointer;font:inherit}.cr-btn.alt{background:transparent;color:inherit}.cr-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:16px}.cr-kpi,.cr-panel{background:var(--card,rgba(15,23,42,.65));border:1px solid var(--bd,rgba(59,130,246,.18));border-radius:14px;padding:16px;margin-bottom:14px}.cr-kpi small,.cr-muted{color:var(--txt2,#94a3b8)}.cr-kpi strong{display:block;font-size:25px;margin-top:7px}.cr-gauges{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.cr-followup-list{display:grid;gap:8px}.cr-followup-item{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:12px;border:1px solid var(--bd);border-radius:11px}.cr-followup-item.overdue{border-color:#b45353}.cr-followup-meta{font-size:11px;color:var(--txt2);margin-top:5px}.cr-btn.sm{padding:7px 10px;font-size:11px}.cr-edit textarea{width:100%;min-height:80px;background:#101b30;color:white;border:1px solid var(--bd);padding:10px}.cr-edit input{width:100%;background:#101b30;color:white;border:1px solid var(--bd);padding:10px}.cr-history-item{padding:10px 0;border-bottom:1px solid var(--bd)}@media(max-width:850px){.cr-followup-item{display:block}}.cr-gauge{width:132px;height:132px;margin:12px auto;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--g) calc(var(--v)*1%),rgba(148,163,184,.18) 0);position:relative}.cr-gauge:before{content:'';position:absolute;inset:12px;border-radius:50%;background:#111c31}.cr-gauge b{z-index:1;font-size:23px}.cr-filters{display:grid;grid-template-columns:repeat(5,minmax(120px,1fr));gap:9px}.cr-filters input,.cr-filters select,.cr-edit input,.cr-edit select{width:100%;padding:10px;border-radius:9px;border:1px solid var(--bd);background:rgba(15,23,42,.75);color:inherit;font:inherit}.cr-table{overflow:auto}.cr-table table{width:100%;min-width:760px;border-collapse:collapse}.cr-table th,.cr-table td{text-align:right;padding:11px;border-bottom:1px solid var(--bd);font-size:13px}.cr-pill{padding:4px 8px;border-radius:18px;background:rgba(59,130,246,.18)}.cr-edit{max-width:680px;width:95%;max-height:85vh;overflow:auto;background:#101b30;color:#fff;border:1px solid var(--bd);border-radius:14px;padding:18px;margin:auto}.cr-edit label{display:block;margin:10px 0}.cr-edit button{margin-top:10px}.cr-status{margin:8px 0;min-height:22px;color:#93c5fd}@media(max-width:850px){.cr-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cr-gauges{grid-template-columns:1fr}.cr-filters{grid-template-columns:repeat(2,minmax(0,1fr))}}
 /* Approved call-count control: same dark-blue gradient, 1 as default, mouse-wheel/button stepping. */
 .cr-owner-scope{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 14px;margin-bottom:12px;border:1px solid var(--bd,#334155);border-radius:11px;background:var(--card,rgba(15,23,42,.65))}.cr-owner-scope label,.cr-import-label{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.cr-owner-scope select,.cr-import-label select{min-width:170px;padding:10px;border-radius:9px;border:1px solid var(--bd,#334155);background:#101b30;color:inherit;font:inherit}.cr-owner-scope label{font-weight:600}.cr-import-label{font-size:12px;color:var(--txt2,#94a3b8)}
 .cr-call-band{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin:2px 0 13px;padding:15px 22px;min-height:86px;border:2px solid #3b82f6;border-radius:17px;background:linear-gradient(110deg,#0b1e38,#162a49 45%,#101d34);box-shadow:0 0 0 2px rgba(44,125,245,.1),0 8px 24px rgba(19,95,244,.19);color:#f2f7ff}
 .cr-call-heading{display:flex;gap:13px;align-items:center;flex:0 0 auto}.cr-call-heading strong{font-size:17px;display:block}.cr-call-heading small{display:block;color:#9db5d6;font-size:10px;margin-top:5px}
 .cr-call-icon{display:grid;place-items:center;width:44px;height:44px;background:rgba(49,99,211,.65);border-radius:12px;font-size:24px}
 .cr-call-stepper{direction:rtl;display:flex;align-items:center;justify-content:center;gap:2px;border:1px solid #4788f7;border-radius:12px;padding:3px 7px;background:#0d1b31;min-width:168px;height:56px;flex:0 0 auto}
 .cr-call-stepper input[type=number]{width:83px!important;min-width:0;height:43px;padding:4px 6px!important;background:transparent!important;border:0!important;outline:0;color:#fff;font-size:24px!important;font-weight:700;text-align:center;direction:ltr;font-family:inherit;appearance:textfield;-moz-appearance:textfield}
 .cr-call-stepper input::-webkit-outer-spin-button,.cr-call-stepper input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
 .cr-call-step-actions{display:flex;flex-direction:column;gap:3px}.cr-call-step-actions button{display:grid;place-items:center;border:0;border-radius:7px;background:#273f69;color:#f2f7ff;width:40px;height:22px;padding:0;cursor:pointer;font:700 19px/1 Tahoma;transition:background .15s}
 .cr-call-step-actions button:hover,.cr-call-step-actions button:focus-visible{background:#3b82f6}
 .cr-call-help{flex:1 1 225px;color:#b8cbe7;font-size:12px;line-height:1.9;background:rgba(48,86,139,.19);border-radius:25px;padding:6px 13px;text-align:right}
 .cr-call-stepper-edit{margin:8px 0 4px;max-width:220px}.cr-edit-call-row{margin:10px 0;padding:12px;border:1px solid var(--bd,rgba(59,130,246,.18));border-radius:10px}
 .cr-edit-call-row>label{margin:0 0 4px!important}.cr-edit-call-row small{display:block;color:var(--txt2,#94a3b8);font-size:11px;margin-top:7px}
 @media(max-width:670px){.cr-call-band{gap:12px;padding:13px}.cr-call-heading{width:100%}.cr-call-help{flex-basis:100%}.cr-call-stepper{height:53px}}

 </style>
 <div class="cr-wrap">
 <div class="cr-head"><div><h2>🤝 درخواست همکاری</h2><p class="cr-muted">مدیریت درخواست‌های همکاری کارشناسان</p></div>
 <div class="cr-actions"><label class="cr-btn" for="cr-file">⬆ آپلود اکسل درخواست همکاری</label><input hidden type="file" id="cr-file" accept=".xlsx,.xls"><label class="cr-import-label" for="cr-import-owner">مالک فایل اکسل (فقط آپلود)<select id="cr-import-owner" aria-label="مالک فایل اکسل هنگام آپلود"></select></label><button class="cr-btn alt" id="cr-export-employment">خروجی استخدامی Excel</button><button class="cr-btn alt" id="cr-reload">به‌روزرسانی</button></div></div>

 ${isManager?'<div class="cr-owner-scope"><label for="cr-owner-filter">مالک درخواست‌ها<select id="cr-owner-filter" aria-label="فیلتر نمایش مالک درخواست‌ها"><option value="">همه مالکان</option></select></label><span id="cr-owner-count" class="cr-muted" role="status" aria-live="polite"></span></div>':''}
 <p class="cr-status" id="cr-message" role="status" aria-live="polite"></p>
 <div class="cr-grid" id="cr-kpis"></div>
 <section class="cr-panel"><div class="cr-head"><div><h3>◷ کارهای پیگیری</h3><p class="cr-muted">پیگیری‌های امروز و عقب‌افتاده</p></div><div class="cr-actions"><button class="cr-btn alt" id="cr-export-daily">خروجی گزارش روزانه Excel</button><button class="cr-btn alt" id="cr-followup-reload">به‌روزرسانی</button></div></div><div class="cr-grid" id="cr-followup-kpis"></div>
 <div class="cr-filters" style="margin:12px 0"><label class="cr-muted">از تاریخ فعالیت<input id="cr-followup-from" type="date"></label><label class="cr-muted">تا تاریخ فعالیت<input id="cr-followup-to" type="date"></label><select id="cr-followup-status"><option value="all">همه وضعیت‌ها</option><option value="open">باز</option><option value="overdue">عقب‌افتاده</option><option value="today">موعد امروز</option><option value="completed">تکمیل‌شده</option></select>${isManager?'<select id="cr-followup-expert"><option value="">همه کارشناسان</option></select>':''}</div>
 ${isManager?'<div class="cr-panel"><h4>مقایسه عملکرد کارشناسان</h4><div class="cr-table" id="cr-expert-report"></div></div>':''}
 <div id="cr-followup-list" class="cr-followup-list">در حال دریافت پیگیری‌ها…</div></section>
 <div class="cr-panel"><h3>گزارش عملکرد</h3><div class="cr-gauges" id="cr-gauges"></div></div>
 <div class="cr-panel"><div class="cr-filters">
 <input id="cr-search" placeholder="جستجو در شرکت، تلفن و شناسه">
 <select id="cr-province"><option value="">همه استان‌ها</option></select>
 <select id="cr-result"><option value="">همه نتایج تماس</option></select>
 <select id="cr-stage" aria-label="وضعیت درخواست"><option value="">همه وضعیت‌ها</option></select>
 <select id="cr-sales-stage" aria-label="مرحله استاندارد فروش"><option value="">همه مراحل فروش</option>${stage.STAGES.map(s=>'<option value="'+s.code+'">'+esc(s.label)+'</option>').join('')}<option value="review">نیازمند بررسی مرحله</option></select>
 <select id="cr-priority"><option value="">همه اولویت‌ها</option></select><select id="cr-expert"><option value="">همه کارشناسان</option></select><select id="cr-category"><option value="">همه دسته‌ها</option></select><select id="cr-type"><option value="">همه انواع درخواست</option><option value="unclassified">تعیین‌نشده</option><option value="commercial">تجاری</option><option value="employment">استخدامی</option><option value="agency">درخواست نمایندگی</option><option value="referral">ارجاعی</option></select><select id="cr-referral-department"><option value="">همه واحدهای ارجاع</option><option value="support">پشتیبانی</option><option value="operations">عملیات</option></select>
 </div></div>
 <div class="cr-panel"><div class="cr-actions" id="cr-views"><button class="cr-btn alt" data-view="all">همه</button><button class="cr-btn alt" data-view="commercial">تجاری</button><button class="cr-btn alt" data-view="employment">استخدامی</button><button class="cr-btn alt" data-view="agency">درخواست نمایندگی</button><button class="cr-btn alt" data-view="referral">ارجاعی</button><button class="cr-btn alt" data-view="unclassified">تعیین‌نشده</button></div><div class="cr-table" id="cr-table"></div></div></div>`;
 let records=[],expertProfiles=[],view='all';
 const ownerName=id=>id===userId?(isManager?'مدیر':'شما'):(expertProfiles.find(p=>p.id===id)?.display_name||expertProfiles.find(p=>p.id===id)?.username||'کارشناس نامشخص');
 const el=id=>host.querySelector('#'+id),message=t=>{el('cr-message').textContent=t};

 // Usable from mouse-wheel, keyboard, touch buttons and manual numeric input.
 // This is a UI control only; old counts are never changed until explicitly saved.
 function wireCallStepper(root){
  const input=root.querySelector('input[type="number"]');
  const bounded=value=>{const n=Number(norm(value));return Number.isFinite(n)?Math.max(1,Math.min(9999,Math.trunc(n))):1};
  function apply(value){input.value=String(bounded(value));input.dataset.dirty='true'}
  root.querySelectorAll('[data-call-step]').forEach(button=>button.addEventListener('click',()=>apply(bounded(input.value)+Number(button.dataset.callStep))));
  root.addEventListener('wheel',event=>{if(!event.deltaY)return;event.preventDefault();apply(bounded(input.value)+(event.deltaY<0?1:-1))},{passive:false});
  input.addEventListener('input',()=>{input.dataset.dirty='true'});
  input.addEventListener('blur',()=>{input.value=String(bounded(input.value))});
 }
 
 const selectedOwner=()=>isManager?(el('cr-owner-filter')?.value||''):'';
 // Display scope only; import and individual record ownership remain independent.
 const ownerScopedRecords=()=>records.filter(r=>!selectedOwner()||String(r.owner_auth_id)===selectedOwner());
 const distinct=k=>[...new Set(records.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'fa'));
 function fill(id,values,label){const select=el(id),v=select.value;select.innerHTML='<option value="">'+label+'</option>'+values.map(x=>'<option>'+esc(x)+'</option>').join('');select.value=v}
 function filtered(){const q=norm(el('cr-search').value).toLowerCase();return ownerScopedRecords().filter(r=>(view==='all'||r.request_type===view||(view==='unclassified'&&(!r.request_type||r.request_type==='unclassified')))&&(!q||[r.company,r.phone,r.external_id].some(v=>norm(v).toLowerCase().includes(q)))&&(!el('cr-province').value||r.province===el('cr-province').value)&&(!el('cr-result').value||r.call_result===el('cr-result').value)&&(!el('cr-stage').value||r.request_status===el('cr-stage').value)&&(!el('cr-sales-stage').value||(r.request_type==='commercial'&&String(stage.classify(r).code??'review')===el('cr-sales-stage').value))&&(!el('cr-priority').value||r.priority===el('cr-priority').value)&&(!el('cr-expert').value||r.expert_name===el('cr-expert').value)&&(!el('cr-category').value||r.sales_category===el('cr-category').value)&&(!el('cr-type').value||r.request_type===el('cr-type').value)&&(!el('cr-referral-department').value||(r.request_type==='referral'&&r.referral_department===el('cr-referral-department').value)))}
 function gauge(title,value,color){return '<div><div style="text-align:center">'+title+'</div><div class="cr-gauge" style="--v:'+value+';--g:'+color+'"><b>'+value+'٪</b></div><div class="cr-muted" style="text-align:center">۰٪ — ۱۰۰٪</div></div>'}
 function render(){
 const ownerRows=ownerScopedRecords(),rows=filtered(),commercialRows=rows.filter(r=>r.request_type==='commercial'),total=commercialRows.length,followed=commercialRows.filter(r=>Number(r.call_count)>0).length,completed=commercialRows.filter(r=>r.company&&r.phone&&r.province&&stage.classify(r).code!==null&&r.call_result).length,need=commercialRows.filter(r=>!r.next_followup_text||r.next_followup_text==='ندارد'||!r.call_result).length,actioned=commercialRows.filter(r=>r.next_action&&r.next_action!=='بدون اقدام').length;
 const employmentCount=ownerRows.filter(r=>r.request_type==='employment').length,unclassifiedCount=ownerRows.filter(r=>!r.request_type||r.request_type==='unclassified').length;el('cr-kpis').innerHTML=[['لیدهای تجاری',rows.filter(r=>r.request_type==='commercial').length],['لیدهای استخدامی',employmentCount],['درخواست نمایندگی',ownerRows.filter(r=>r.request_type==='agency').length],['ارجاعی',ownerRows.filter(r=>r.request_type==='referral').length],['نیازمند تعیین نوع',unclassifiedCount],['نیازمند اقدام',need]].map(([a,b])=>'<div class="cr-kpi"><small>'+a+'</small><strong>'+b.toLocaleString('fa-IR')+'</strong></div>').join('');
 if(isManager)el('cr-owner-count').textContent='نمایش '+rows.length.toLocaleString('fa-IR')+' از '+ownerRows.length.toLocaleString('fa-IR')+' درخواست'+(selectedOwner()?' برای مالک انتخاب‌شده':' از همه مالکان');
 el('cr-gauges').innerHTML=gauge('نرخ پیگیری',pct(followed,total),'#3b82f6')+gauge('تکمیل اطلاعات',pct(completed,total),'#22c55e')+gauge('نرخ اقدام ثبت‌شده',pct(actioned,total),'#a78bfa');
 el('cr-table').innerHTML='<table><thead><tr><th>شرکت/متقاضی</th><th>نوع درخواست</th><th>استان</th><th>تلفن</th><th>وضعیت درخواست</th><th>مرحله فروش</th><th>پیگیری بعدی</th><th>مالک</th><th>عملیات</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+esc(r.company)+'</td><td><span class="cr-pill">'+esc(requestTypeLabels[r.request_type||'unclassified']+(r.request_type==='referral'&&referralDepartmentLabels[r.referral_department]?' · '+referralDepartmentLabels[r.referral_department]:''))+'</span></td><td>'+esc(r.province)+'</td><td>'+esc(r.phone)+'</td><td><span class="cr-pill">'+esc(r.request_status||'ثبت‌نشده')+'</span></td><td>'+esc(r.request_type==='commercial'?stage.classify(r).label:'—')+'</td><td>'+esc(r.next_followup_text)+'</td><td>'+esc(ownerName(r.owner_auth_id))+'</td><td><button class="cr-btn alt" data-edit="'+esc(r.id)+'">ویرایش</button> <button class="cr-btn sm" data-add-followup="'+esc(r.id)+'">ثبت پیگیری</button> <button class="cr-btn alt sm" data-history="'+esc(r.id)+'">سوابق</button>'+(isManager&&r.request_type==='employment'?(r.request_status==='ارجاع به منابع انسانی'?'<span class="cr-pill">ارجاع شده</span>':' <button class="cr-btn" data-refer-hr="'+esc(r.id)+'">ارجاع به منابع انسانی</button>'):'')+'</td></tr>').join('')+'</tbody></table>';
 host.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>edit(records.find(r=>String(r.id)===b.dataset.edit)));
 host.querySelectorAll('[data-add-followup]').forEach(b=>b.onclick=()=>openFollowup(records.find(r=>String(r.id)===b.dataset.addFollowup)));
 host.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>showHistory(records.find(r=>String(r.id)===b.dataset.history)));
 host.querySelectorAll('[data-refer-hr]').forEach(b=>b.onclick=async()=>{
  if(!isManager){message('فقط مدیر می‌تواند درخواست را به منابع انسانی ارجاع دهد');return}
  const r=records.find(x=>String(x.id)===b.dataset.referHr);
  if(!r||r.request_type!=='employment'){message('فقط درخواست استخدامی قابل ارجاع است');return}
  if(r.request_status==='ارجاع به منابع انسانی'){message('این درخواست قبلاً ارجاع شده است');return}
  if(!global.confirm('درخواست «'+(r.company||r.phone||r.external_id)+'» به منابع انسانی ارجاع شود؟'))return;
  b.disabled=true;
  const {data,error}=await supabase.from('collaboration_requests').update({request_status:'ارجاع به منابع انسانی'}).eq('id',r.id).select('id,request_status').maybeSingle();
  if(error){b.disabled=false;message('ارجاع انجام نشد: '+error.message);return}
  if(!data){b.disabled=false;message('درخواست به‌روزرسانی نشد؛ دسترسی مدیر یا مالکیت رکورد را بررسی کنید');return}
  await load();message('درخواست با موفقیت در مدیرنگر به منابع انسانی ارجاع شد؛ تاریخ و عامل تغییر در تاریخچه ثبت شد');
 });
 }
 async function load(){if(isManager){const p=await supabase.from('profiles').select('id,display_name,username,role').eq('role','sales').order('display_name');if(p.error)throw p.error;expertProfiles=p.data||[];const fs=el('cr-followup-expert');if(fs){const selected=fs.value;fs.innerHTML='<option value="">همه کارشناسان</option>'+expertProfiles.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.display_name||p.username)+'</option>').join('');fs.value=selected}}let q=supabase.from('collaboration_requests').select('*').order('created_at',{ascending:false}).limit(2000);if(!isManager)q=q.eq('owner_auth_id',userId);const {data,error}=await q;if(error)throw error;records=data||[];if(isManager){const ownerFilter=el('cr-owner-filter'),current=ownerFilter.value;ownerFilter.innerHTML='<option value="">همه مالکان</option><option value="'+esc(userId)+'">مدیر</option>'+expertProfiles.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.display_name||p.username)+'</option>').join('');ownerFilter.value=[...ownerFilter.options].some(o=>o.value===current)?current:'';syncFollowupOwner();}await loadFollowups();fill('cr-province',distinct('province'),'همه استان‌ها');fill('cr-result',distinct('call_result'),'همه نتایج تماس');fill('cr-stage',distinct('request_status'),'همه وضعیت‌ها');fill('cr-priority',distinct('priority'),'همه اولویت‌ها');fill('cr-expert',distinct('expert_name'),'همه کارشناسان');fill('cr-category',distinct('sales_category'),'همه دسته‌ها');const ownerSelect=el('cr-import-owner'),previousImportOwner=ownerSelect.value;ownerSelect.innerHTML=(isManager?'<option value="">انتخاب مالک فایل</option>':'')+(isManager?expertProfiles.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.display_name||p.username)+'</option>').join(''):'<option value="'+esc(userId)+'">درخواست‌های من</option>')+(isManager?'<option value="'+esc(userId)+'">مدیر</option>':'');if(!isManager)ownerSelect.value=userId;else if([...ownerSelect.options].some(o=>o.value===previousImportOwner))ownerSelect.value=previousImportOwner;el('cr-export-employment').hidden=!isManager;render();message('اطلاعات به‌روز شد: '+records.length.toLocaleString('fa-IR')+' درخواست');const requestedId=host.dataset.openRequestId;if(requestedId){delete host.dataset.openRequestId;const requestedRecord=records.find(r=>String(r.id)===String(requestedId));if(requestedRecord)edit(requestedRecord);else message('درخواست انتخاب‌شده برای این حساب قابل مشاهده نیست.');}}

 let followups=[];
 function syncFollowupOwner(){const fs=el('cr-followup-expert');if(!fs)return;if(selectedOwner()){fs.value='';fs.disabled=true;fs.title='در حال نمایش پیگیری‌های مالک انتخاب‌شده در بالای صفحه'}else{fs.disabled=false;fs.title='';}}
 const fmtDate=v=>v?new Date(v).toLocaleString('fa-IR'):'بدون موعد';
 async function loadFollowups(){const {data,error}=await supabase.from('collaboration_request_followups').select('*').order('due_at',{ascending:true,nullsFirst:false}).limit(1000);if(error)throw error;followups=data||[];renderFollowups();}
 function renderFollowups(){
  const now=new Date(),from=el('cr-followup-from')?.value,to=el('cr-followup-to')?.value,status=el('cr-followup-status')?.value||'all',expert=el('cr-followup-expert')?.value||'';
  const ownerRows=ownerScopedRecords(),byId=new Map(ownerRows.map(r=>[String(r.id),r]));
  const inRange=f=>{const d=new Date(f.created_at);if(from&&d<new Date(from+'T00:00:00'))return false;if(to&&d>=new Date(to+'T00:00:00'))return false;return true};
  const scoped=followups.filter(f=>{const r=byId.get(String(f.request_id));if(!inRange(f))return false;if(selectedOwner()&&!r)return false;if(expert&&r?.owner_auth_id!==expert)return false;const late=!f.completed_at&&f.due_at&&new Date(f.due_at)<now;const today=!f.completed_at&&f.due_at&&new Date(f.due_at).toDateString()===now.toDateString();if(status==='open'&&f.completed_at)return false;if(status==='overdue'&&!late)return false;if(status==='today'&&!today)return false;if(status==='completed'&&!f.completed_at)return false;return true});
  const open=scoped.filter(f=>!f.completed_at),late=open.filter(f=>f.due_at&&new Date(f.due_at)<now),today=open.filter(f=>f.due_at&&new Date(f.due_at).toDateString()===now.toDateString()),done=scoped.filter(f=>f.completed_at);
  el('cr-followup-kpis').innerHTML=[['عقب‌افتاده',late.length],['موعد امروز',today.length],['باز',open.length],['تکمیل‌شده',done.length]].map(([a,b])=>'<div class="cr-kpi"><small>'+a+'</small><strong>'+b.toLocaleString('fa-IR')+'</strong></div>').join('');
  if(isManager){
   const owners=new Map();
   ownerRows.forEach(r=>{const id=r.owner_auth_id;if(!owners.has(id))owners.set(id,{id,name:ownerName(id),requests:0,calls:0,notes:0,completed:0,open:0,overdue:0});owners.get(id).requests++});
   scoped.forEach(f=>{const r=byId.get(String(f.request_id));if(!r)return;const o=owners.get(r.owner_auth_id);if(!o)return;if(f.interaction_type==='call')o.calls++;else o.notes++;if(f.completed_at)o.completed++;else{o.open++;if(f.due_at&&new Date(f.due_at)<now)o.overdue++}});
   const report=el('cr-expert-report');if(report)report.innerHTML='<table><thead><tr><th>کارشناس</th><th>درخواست‌ها</th><th>تماس‌ها</th><th>یادداشت‌ها</th><th>تکمیل‌شده</th><th>باز</th><th>معوق</th></tr></thead><tbody>'+[...owners.values()].sort((a,b)=>b.calls-a.calls||b.requests-a.requests).map(o=>'<tr><td>'+esc(o.name)+'</td><td>'+o.requests.toLocaleString('fa-IR')+'</td><td>'+o.calls.toLocaleString('fa-IR')+'</td><td>'+o.notes.toLocaleString('fa-IR')+'</td><td>'+o.completed.toLocaleString('fa-IR')+'</td><td>'+o.open.toLocaleString('fa-IR')+'</td><td>'+o.overdue.toLocaleString('fa-IR')+'</td></tr>').join('')+'</tbody></table>';
  }
  const list=el('cr-followup-list'),visible=scoped.slice().sort((a,b)=>{if(a.completed_at&&!b.completed_at)return 1;if(!a.completed_at&&b.completed_at)return -1;return (a.due_at?new Date(a.due_at).getTime():Infinity)-(b.due_at?new Date(b.due_at).getTime():Infinity)}).slice(0,100);
  list.innerHTML=visible.map(f=>{const r=byId.get(String(f.request_id)),isLate=!f.completed_at&&f.due_at&&new Date(f.due_at)<now,state=f.completed_at?'تکمیل‌شده':isLate?'عقب‌افتاده':f.due_at&&new Date(f.due_at).toDateString()===now.toDateString()?'امروز':'باز';return '<article class="cr-followup-item '+(isLate?'overdue':'')+'"><div><b>'+esc(r?.company||r?.external_id||'درخواست همکاری')+'</b><div class="cr-followup-meta">'+esc(ownerName(r?.owner_auth_id))+' · '+esc(f.next_action||'بدون اقدام')+' · '+fmtDate(f.due_at)+' · '+state+' · ثبت: '+fmtDate(f.created_at)+'</div></div><div class="cr-actions">'+(f.completed_at?'<span class="cr-pill">تکمیل‌شده</span>':'<button class="cr-btn sm" data-complete-followup="'+esc(f.id)+'">تکمیل پیگیری</button>')+(r?'<button class="cr-btn alt sm" data-history="'+esc(r.id)+'">سوابق</button>':'')+'</div></article>'}).join('')||'<p class="cr-muted">موردی با فیلترهای انتخاب‌شده پیدا نشد.</p>';
  list.querySelectorAll('[data-complete-followup]').forEach(b=>b.onclick=async()=>{if(!global.confirm('پیگیری انجام‌شده ثبت شود؟'))return;b.disabled=true;const {data,error}=await supabase.rpc('complete_collaboration_followup',{p_followup_id:b.dataset.completeFollowup});if(error){b.disabled=false;message('خطا: '+error.message);return}await loadFollowups();message(data?'پیگیری تکمیل شد.':'این پیگیری قبلاً تکمیل شده است.')});
  list.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>showHistory(records.find(r=>String(r.id)===b.dataset.history)));
 }
  function openFollowup(r){
  if(!r)return;
  const d=document.createElement('dialog');d.className='cr-edit';
  const selectOptions=(items,placeholder)=>'<option value="">'+esc(placeholder)+'</option>'+items.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
  const interactionOptions=[['call','تماس'],['note','یادداشت'],['website_request','درخواست همکاری سایت']];
  const callResults=['پاسخ نداد','شماره اشتباه','مشغول بود','تماس برقرار شد','علاقه‌مند','عدم تمایل','درخواست تماس مجدد'];
  const actions=['تماس مجدد','ارسال پیامک','ارسال واتساپ','ارسال تعرفه','برگزاری جلسه','ارسال قرارداد','پیگیری قرارداد','بستن پرونده','ساخت پنل','پیکاپ تست'];
  d.innerHTML='<form><h3>ثبت تماس و پیگیری</h3><p>'+esc(r.company||r.external_id)+'</p>'+
   '<label>نوع تعامل<select name="interaction_type" required>'+interactionOptions.map(([v,label])=>'<option value="'+v+'">'+esc(label)+'</option>').join('')+'</select></label>'+
   '<label>نتیجه تماس<select name="call_result">'+selectOptions(callResults,'انتخاب نتیجه تماس')+'</select></label>'+
   '<label>توضیحات<textarea name="notes" maxlength="5000"></textarea></label>'+
   '<label>اقدام بعدی<select name="next_action" required>'+selectOptions(actions,'انتخاب اقدام بعدی')+'</select></label>'+
   '<label>موعد پیگیری<input name="due_at" type="datetime-local" required></label>'+
   '<button class="cr-btn" type="submit">ذخیره</button><button class="cr-btn alt" type="button" data-cancel>انصراف</button></form>';
  host.append(d);d.showModal();
  window.ManagerNegarJalaliPicker?.enhance(d.querySelector('input[name="due_at"]'));
  d.querySelector('[data-cancel]').onclick=()=>d.close();
  d.querySelector('form').onsubmit=async e=>{
   e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget)),due=new Date(v.due_at);
   if(!interactionOptions.some(([value])=>value===v.interaction_type)||!actions.includes(v.next_action)|| (v.call_result&&!callResults.includes(v.call_result))||!v.due_at||Number.isNaN(due.getTime())){message('لطفاً گزینه‌های معتبر و موعد پیگیری را انتخاب کنید');return}
   const btn=e.submitter;btn.disabled=true;
   const {error}=await supabase.rpc('record_collaboration_followup',{p_request_id:r.id,p_interaction_type:v.interaction_type,p_call_result:v.call_result,p_notes:v.notes,p_next_action:v.next_action,p_due_at:due.toISOString()});
   if(error){btn.disabled=false;message('ثبت ناموفق: '+error.message);return}
   d.close();await load();message('پیگیری ثبت شد.');
  };
  d.onclose=()=>d.remove();
 }
 async function showHistory(r){if(!r)return;const d=document.createElement('dialog');d.className='cr-edit';d.innerHTML='<h3>تاریخچه پیگیری</h3><div id="cr-history-list">در حال دریافت…</div><button class="cr-btn alt">بستن</button>';host.append(d);d.showModal();d.querySelector('button').onclick=()=>d.close();const {data,error}=await supabase.from('collaboration_request_followups').select('*').eq('request_id',r.id).order('created_at',{ascending:false}).limit(100);const box=d.querySelector('#cr-history-list');box.innerHTML=error?'خطا در دریافت تاریخچه: '+esc(error.message):(data||[]).map(f=>'<article class="cr-history-item"><b>'+(f.interaction_type==='call'?'تماس':'یادداشت')+'</b> · '+fmtDate(f.created_at)+'<br>نتیجه: '+esc(f.call_result||'—')+'<br>توضیحات: '+esc(f.notes||'—')+'<br>اقدام بعدی: '+esc(f.next_action||'—')+'<br>موعد: '+fmtDate(f.due_at)+'<br>'+(f.completed_at?'تکمیل‌شده':'باز')+'</article>').join('')||'سابقه‌ای ثبت نشده است';d.onclose=()=>d.remove();}
 function exportDailyReport(){if(!XLSX?.utils?.json_to_sheet||!XLSX?.writeFile){message('کتابخانه اکسل در دسترس نیست');return}const s=new Date();s.setHours(0,0,0,0);const e=new Date(s);e.setDate(e.getDate()+1);const scopedRequestIds=new Set(ownerScopedRecords().map(r=>String(r.id)));const rows=followups.filter(f=>new Date(f.created_at)>=s&&new Date(f.created_at)<e&&(!selectedOwner()||scopedRequestIds.has(String(f.request_id)))).map(f=>{const r=records.find(x=>String(x.id)===String(f.request_id));return {تاریخ:fmtDate(f.created_at),شرکت:r?.company||'',شناسه:r?.external_id||'',کارشناس:r?.expert_name||'',نوع:f.interaction_type,نتیجه:f.call_result,توضیحات:f.notes,اقدام_بعدی:f.next_action,موعد:fmtDate(f.due_at),وضعیت:f.completed_at?'تکمیل‌شده':'باز'}});const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows),'گزارش روزانه');XLSX.writeFile(wb,'managernegar-daily-followups.xlsx');message(rows.length.toLocaleString('fa-IR')+' فعالیت خروجی گرفته شد');}
 function edit(r){
  if(!r)return;
  const dialog=document.createElement('dialog');dialog.className='cr-edit';
  const ownerField=isManager?'<label>کارشناس مسئول<select name="owner_auth_id"><option value="'+esc(userId)+'" '+(r.owner_auth_id===userId?'selected':'')+'>مدیر</option>'+expertProfiles.map(p=>'<option value="'+esc(p.id)+'" '+(r.owner_auth_id===p.id?'selected':'')+'>'+esc(p.display_name||p.username)+'</option>').join('')+'</select></label>':'';
  const fields=editable.map(k=>{const f=schema.find(x=>x[0]===k);
   if(k==='request_type')return '<label>'+esc(f[1])+'<select name="request_type">'+requestTypeOptions.map(v=>'<option value="'+v+'" '+((r.request_type||'unclassified')===v?'selected':'')+'>'+requestTypeLabels[v]+'</option>').join('')+'</select></label>';
   if(k==='request_status')return '<label>'+esc(f[1])+'<select name="request_status">'+requestStatusLabels.map(v=>'<option '+((r.request_status||'جدید')===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
   if(k==='call_count')return '<div class="cr-edit-call-row"><label for="cr-edit-call-count">'+esc(f[1])+'</label><div class="cr-call-stepper cr-call-stepper-edit" data-call-stepper><input id="cr-edit-call-count" name="call_count" type="number" min="1" max="9999" step="1" inputmode="numeric" value="'+esc(Math.max(1,Number(r.call_count)||1))+'" aria-label="تعداد تماس این درخواست"><div class="cr-call-step-actions"><button type="button" data-call-step="1" aria-label="افزایش تعداد تماس">⌃</button><button type="button" data-call-step="-1" aria-label="کاهش تعداد تماس">⌄</button></div></div><small>برای اصلاح این درخواست اسکرول کنید؛ شمارش تماس‌های ثبت پیگیری نیز همچنان خودکار انجام می‌شود.</small></div>';
   if(k==='province')return '<label>'+esc(f[1])+'<select name="province"><option value="">انتخاب استان</option>'+provinceOptions.map(v=>'<option value="'+esc(v)+'" '+(r.province===v?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
   if(dropdownFields[k])return '<label>'+esc(f[1])+dropdownMarkup(k,r[k])+'</label>';
   if(k==='last_contact_text'||k==='next_followup_text')return '<label>'+esc(f[1])+'<input type="datetime-local" data-date-field="'+k+'" aria-label="'+esc(f[1])+'"><small>مقدار قبلی: '+esc(r[k]||'ثبت نشده')+' — برای حفظ مقدار قبلی، تاریخ جدید انتخاب نکنید.</small></label>';
   return '<label>'+esc(f[1])+'<input name="'+k+'" value="'+esc(r[k])+'"></label>';
  }).join('');
  dialog.innerHTML='<form method="dialog"><h3>ویرایش درخواست همکاری</h3>'+fields+ownerField+'<button class="cr-btn" value="save">ذخیره تغییرات</button> <button class="cr-btn alt" value="cancel">انصراف</button></form><section class="cr-panel" id="cr-history">در حال دریافت تاریخچه…</section>';
  host.append(dialog);dialog.showModal();
  const typeSelect=dialog.querySelector('select[name="request_type"]');
  const stageLabel=document.createElement('label');stageLabel.innerHTML='مرحله استاندارد فروش <select name="commercial_stage_code" aria-label="مرحله استاندارد فروش"><option value="">بدون تعیین دستی (حفظ ثبت قبلی)</option>'+stage.STAGES.map(s=>'<option value="'+s.code+'">'+esc(s.label)+'</option>').join('')+'</select><small data-stage-proof></small>';
  const stageSelect=stageLabel.querySelector('select'),initialStage=String(stage.parseCode(r.commercial_stage_code)??'');stageSelect.value=initialStage;
  typeSelect.closest('label').insertAdjacentElement('afterend',stageLabel);
  function toggleStage(){const active=typeSelect.value==='commercial';stageLabel.hidden=!active;stageLabel.style.display=active?'':'none';stageSelect.disabled=!active;const old=stage.classify({...r,request_type:'commercial'});stageLabel.querySelector('[data-stage-proof]').textContent='مرحله گزارش فعلی: '+old.label+'؛ ثبت قبلی (بدون بازنویسی): '+(r.sales_stage||'ثبت‌نشده');}
  typeSelect.addEventListener('change',toggleStage);toggleStage();
  const referralLabel=document.createElement('label');
  referralLabel.innerHTML='واحد ارجاع <select name="referral_department" aria-label="واحد ارجاع"><option value="">انتخاب واحد</option>'+Object.entries(referralDepartmentLabels).map(([v,label])=>'<option value="'+v+'">'+label+'</option>').join('')+'</select>';
  const referralSelect=referralLabel.querySelector('select');
  typeSelect.closest('label').insertAdjacentElement('afterend',referralLabel);
  referralSelect.value=r.referral_department||'';
  function toggleReferral(){const active=typeSelect.value==='referral';referralLabel.hidden=!active;referralLabel.style.display=active?'':'none';referralSelect.disabled=!active;referralSelect.required=active;}
  typeSelect.addEventListener('change',toggleReferral);toggleReferral();
  wireCallStepper(dialog.querySelector('[data-call-stepper]'));
  dialog.querySelectorAll('[data-custom-select]').forEach(select=>{
   const input=dialog.querySelector('[data-custom-input="'+select.dataset.customSelect+'"]');
   const toggle=()=>{const custom=select.value==='__custom__';input.hidden=!custom;input.disabled=!custom;if(custom)input.focus();};
   select.addEventListener('change',toggle);
  });
  dialog.querySelectorAll('[data-date-field]').forEach(input=>global.ManagerNegarJalaliPicker?.enhance(input));
  const provinceSelect=dialog.querySelector('select[name="province"]');
  const cityLabel=document.createElement('label');
  cityLabel.innerHTML='شهر <select name="city" aria-label="شهر"></select>';
  const citySelect=cityLabel.querySelector('select');
  provinceSelect.closest('label').insertAdjacentElement('afterend',cityLabel);
  function refreshCities(preserve=false){
   const list=cityOptionsByProvince[provinceSelect.value]||[];
   const existing=preserve?String(r.city||''):'';
   citySelect.innerHTML='<option value="">انتخاب شهر</option>'+list.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
   if(existing&&list.includes(existing))citySelect.value=existing;
   else if(existing){const old=document.createElement('option');old.value=existing;old.textContent=existing+' (مقدار ثبت‌شده قبلی)';citySelect.append(old);citySelect.value=existing;}
   citySelect.disabled=!provinceSelect.value;
  }
  provinceSelect.addEventListener('change',()=>refreshCities());
  refreshCities(true);
  supabase.from('collaboration_request_events').select('created_at,event_type,changed_fields,old_values,new_values').eq('request_id',r.id).order('created_at',{ascending:false}).limit(50).then(({data,error})=>{
   const box=dialog.querySelector('#cr-history');if(!box)return;
   if(error){box.textContent='تاریخچه در دسترس نیست: '+error.message;return}
   box.innerHTML='<h4>تاریخچه تغییرات</h4>'+((data||[]).map(ev=>'<p><b>'+esc(ev.event_type)+'</b> · '+esc(new Date(ev.created_at).toLocaleString('fa-IR'))+'<br><small>'+esc((ev.changed_fields||[]).join('، '))+'</small></p>').join('')||'<p>هنوز سابقه‌ای ثبت نشده است.</p>');
  }).catch(()=>{const box=dialog.querySelector('#cr-history');if(box)box.textContent='تاریخچه بارگذاری نشد'});
  dialog.querySelector('form').onsubmit=async e=>{
   if(e.submitter?.value!=='save')return;e.preventDefault();
   const d=Object.fromEntries(new FormData(e.currentTarget));
   // The historical spreadsheet value must never be overwritten by this editor.
   delete d.sales_stage;delete d.commercial_stage_code;
   if(typeSelect.value==='commercial'&&stageSelect.value!==initialStage){const code=stage.parseCode(stageSelect.value);if(stageSelect.value&&code===null){message('مرحله استاندارد نامعتبر است');return}d.commercial_stage_code=code;}
   else if(typeSelect.value!=='commercial'&&initialStage)d.commercial_stage_code=null;
   dialog.querySelectorAll('[data-custom-select]').forEach(select=>{
    const key=select.dataset.customSelect;
    if(select.value==='__custom__')d[key]=dialog.querySelector('[data-custom-input="'+key+'"]').value.trim();
   });
   if(Object.keys(dropdownFields).some(key=>d[key]==='__custom__')){message('لطفاً مقدار دلخواه را وارد کنید');return}
   d.city=citySelect.value;
   if(d.city&&!(cityOptionsByProvince[d.province]||[]).includes(d.city)&&!(d.city===r.city&&d.province===r.province)){message('شهر باید متعلق به استان انتخاب‌شده باشد');return}
   const countInput=dialog.querySelector('[name="call_count"]');
   const correctedCount=Number(norm(countInput.value));
   if(!Number.isSafeInteger(correctedCount)||correctedCount<1||correctedCount>9999){message('تعداد تماس باید عددی از ۱ تا ۹۹۹۹ باشد');return}
   // Preserve existing data unless the user intentionally changes this control.
   if(countInput.dataset.dirty==='true')d.call_count=correctedCount;
   else delete d.call_count;
   dialog.querySelectorAll('[data-date-field]').forEach(input=>{
    const key=input.dataset.dateField;
    if(input.value){const parsed=new Date(input.value);if(!Number.isNaN(parsed.getTime())){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US-u-ca-persian',{year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(parsed).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));d[key]=parts.year+'/'+parts.month+'/'+parts.day+' '+input.value.slice(11,16);}}
   });
   if(!requestTypeOptions.includes(d.request_type)){message('نوع درخواست نامعتبر است');return}
   if(d.request_type==='referral'){
    if(!Object.hasOwn(referralDepartmentLabels,d.referral_department)){message('لطفاً واحد ارجاع را انتخاب کنید');return}
   }else d.referral_department=null;
   if(!requestStatusLabels.includes(d.request_status)){message('وضعیت درخواست نامعتبر است');return}
   if(isManager&&d.owner_auth_id){const p=expertProfiles.find(x=>x.id===d.owner_auth_id);d.expert_name=p?(p.display_name||p.username):'مدیر'}else delete d.owner_auth_id;
   // City is persisted only when the additive city-column migration has been applied.
   let q=supabase.from('collaboration_requests').update(d).eq('id',r.id);if(!isManager)q=q.eq('owner_auth_id',userId);
   const {data,error}=await q.select('id');if(error){message('خطا در ذخیره: '+error.message);return}if(!Array.isArray(data)||data.length!==1){message('درخواست ذخیره نشد؛ دسترسی یا تغییر همزمان رکورد را بررسی کنید');return}
   dialog.close();await load();
  };
  dialog.onclose=()=>dialog.remove();
 }
 el('cr-file').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{if(!XLSX?.read)throw Error('کتابخانه اکسل بارگذاری نشده است');if(file.size>10*1024*1024)throw Error('حداکثر حجم فایل ۱۰ مگابایت است');const wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:false});const sheet=wb.Sheets.CRM||wb.Sheets[wb.SheetNames[0]];if(!sheet)throw Error('شیت قابل خواندن نیست');const rows=XLSX.utils.sheet_to_json(sheet,{header:1,defval:'',raw:false});const parsed=parseRows(rows);if(!parsed.length)throw Error('هیچ ردیف داده‌ای پیدا نشد');const targetOwner=el('cr-import-owner').value||(!isManager?userId:'');if(!targetOwner)throw Error('برای فایل، مالک را انتخاب کنید');const ownerLabel=targetOwner===userId?(isManager?'مدیر':'شما'):(expertProfiles.find(p=>p.id===targetOwner)?.display_name||'کارشناس');if(!global.confirm(parsed.length+' درخواست به نام '+ownerLabel+' ثبت شود؟'))return;let existingQuery=supabase.from('collaboration_requests').select('external_id');if(!isManager)existingQuery=existingQuery.eq('owner_auth_id',userId);const existing=await existingQuery.in('external_id',parsed.map(r=>r.external_id));if(existing.error)throw existing.error;const known=new Set((existing.data||[]).map(r=>r.external_id));const fresh=parsed.filter(r=>!known.has(r.external_id));const skipped=parsed.length-fresh.length;if(!fresh.length){message('تمام '+skipped+' ردیف قبلاً ثبت شده‌اند؛ هیچ اطلاعاتی بازنویسی نشد');return}for(let i=0;i<fresh.length;i+=100){const payload=fresh.slice(i,i+100).map(r=>({...r,owner_auth_id:targetOwner}));const {error}=await supabase.from('collaboration_requests').insert(payload);if(error)throw error}await load();message(fresh.length.toLocaleString('fa-IR')+' درخواست جدید ثبت شد؛ '+skipped+' ردیف تکراری بدون بازنویسی رد شد. مقدار خام مرحله محفوظ و مرحله استاندارد پس از تعیین نوع قابل بازبینی است؛ '+fresh.filter(r=>r.sales_stage&&stage.classifyLegacy(r.sales_stage,'جدید').code===null).length.toLocaleString('fa-IR')+' مقدار غیر استاندارد محفوظ ماند.')}catch(err){message('خطا: '+(err.message||String(err)))}finally{e.target.value=''}};
 ['cr-search','cr-province','cr-result','cr-stage','cr-sales-stage','cr-priority','cr-expert','cr-category','cr-type','cr-referral-department'].forEach(id=>el(id).addEventListener(id==='cr-search'?'input':'change',render));
 ['cr-followup-from','cr-followup-to','cr-followup-status'].forEach(id=>el(id).addEventListener('change',renderFollowups));
 if(isManager){el('cr-followup-expert').addEventListener('change',renderFollowups);el('cr-owner-filter').addEventListener('change',()=>{syncFollowupOwner();render();renderFollowups();});}
 host.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;render()});
 el('cr-export-employment').onclick=()=>{const rows=ownerScopedRecords().filter(r=>r.request_type==='employment').map(r=>({شناسه:r.external_id,متقاضی:r.company,تلفن:r.phone,استان:r.province,کارشناس:r.expert_name,مالک:ownerName(r.owner_auth_id),وضعیت:r.request_status||'جدید',پیگیری:r.next_followup_text,اقدام:r.next_action,توضیحات:r.notes}));if(!XLSX?.utils?.json_to_sheet||!XLSX?.writeFile){message('کتابخانه اکسل در دسترس نیست');return}const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows),'استخدامی');XLSX.writeFile(wb,'managernegar-employment-requests.xlsx');message(rows.length.toLocaleString('fa-IR')+' درخواست استخدامی خروجی گرفته شد')};
 el('cr-reload').onclick=()=>load().catch(e=>message('خطا در دریافت اطلاعات: '+e.message));
 el('cr-followup-reload').onclick=()=>loadFollowups().catch(e=>message('خطا در دریافت پیگیری‌ها: '+e.message));
 el('cr-export-daily').onclick=exportDailyReport;
 load().catch(e=>message('خطا در اتصال دیتابیس درخواست همکاری: '+e.message));
}
global.OnboxCollaborationRequests={mount,parseRows,schema};
})(window);
