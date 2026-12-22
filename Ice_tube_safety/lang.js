// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:  { langName: "한국어",           mainTitle: "아이스튜브슬라이드 안전수칙",                        img: "KR" },
  en:  { langName: "English",          mainTitle: "Ice Tube Slide Safety Rules",                     img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "アイスチューブスライド安全規則",                      img: "JA" },
  zh:  { langName: "中文",             mainTitle: "冰上滑圈滑道安全守则",                               img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Quy tắc an toàn máng trượt phao băng",            img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "กฎความปลอดภัยสไลเดอร์ห่วงยางน้ำแข็ง",                 img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Mga Panuntunan sa Kaligtasan ng Ice Tube Slide",  img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Peraturan Keselamatan Ice Tube Slide",            img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Правила безопасности ледяной горки",              img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Мөсөн гулгуурын аюулгүй байдлын дүрэм",           img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Muzli tyubing tepaligi xavfsizlik qoidalari",     img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "आइस ट्युब स्लाइड सुरक्षा नियम",                     img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "ရေခဲ တျူဘ်လျှောစီး လုံခြုံရေး စည်းကမ်းများ",           img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "វិធានសុវត្ថិភាពរអិលទឹកកក",                            img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "قواعد السلامة لمنزلق الأنابيب الجليدي",             img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Consignes de sécurité de la glissade sur bouée",  img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
