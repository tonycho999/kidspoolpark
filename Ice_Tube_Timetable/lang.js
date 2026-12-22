// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:  { langName: "한국어",           mainTitle: "아이스튜브슬라이드 시간표",               img: "KR" },
  en:  { langName: "English",          mainTitle: "Ice Tube Slide Timetable",              img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "アイスチューブスライド時間表",               img: "JA" },
  zh:  { langName: "中文",             mainTitle: "冰上滑圈滑道时间表",                        img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Lịch hoạt động máng trượt phao băng",   img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "ตารางเวลาสไลเดอร์ห่วงยางน้ำแข็ง",           img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Iskedyul ng Ice Tube Slide",            img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Jadwal Ice Tube Slide",                 img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Расписание ледяной горки",              img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Мөсөн гулгуурын цагийн хуваарь",        img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Muzli tyubing tepaligi jadvali",        img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "आइस ट्युब स्लाइड समय तालिका",             img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "ရေခဲ တျူဘ်လျှောစီး အချိန်ဇယား",            img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "កាលវិភាគរអិលទឹកកក",                       img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "جدول مواعيد منزلق الأنابيب الجليدي",      img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Horaires de la glissade sur bouée",     img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
