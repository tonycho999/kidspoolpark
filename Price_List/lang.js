// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:  { langName: "한국어",           mainTitle: "보행기·장갑 요금표",                          img: "KR" },
  en:  { langName: "English",          mainTitle: "Skating Aid & Gloves Price List",            img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "歩行補助具・手袋 料金表",                       img: "JA" },
  zh:  { langName: "中文",             mainTitle: "助行器·手套价目表",                             img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Bảng giá dụng cụ tập trượt & găng tay",      img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "ตารางราคาอุปกรณ์ช่วยพยุงและถุงมือ",              img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Presyo ng Skating Aid at Guwantes",          img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Daftar Harga Alat Bantu Seluncur & Sarung Tangan", img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Цены на ходунки и перчатки",                 img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Туслах хэрэгсэл ба бээлийний үнэ",           img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Yordamchi moslama va qoʻlqop narxlari",      img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "वाकर र पन्जा मूल्य सूची",                        img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "အထောက်အကူကိရိယာနှင့် လက်အိတ် စျေးနှုန်းဇယား",     img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "តារាងតម្លៃឧបករណ៍ជំនួយ និងស្រោមដៃ",              img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "قائمة أسعار أداة المساعدة والقفازات",          img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Tarifs des aides au patinage et des gants",  img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
