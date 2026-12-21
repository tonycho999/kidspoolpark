// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:      { langName: "한국어",           mainTitle: "서산시 겨울테마파크",                    img: "KR" },
  en:      { langName: "English",          mainTitle: "Seosan Winter Theme Park",               img: "EN" },
  ja:      { langName: "日本語",           mainTitle: "瑞山市 冬のテーマパーク",                 img: "JA" },
  zh:      { langName: "中文 (简体)",      mainTitle: "瑞山市冬季主题公园",                      img: "ZH" },
  "zh-TW": { langName: "中文 (繁體)",      mainTitle: "瑞山市冬季主題樂園",                      img: "ZH-TW" },
  vi:      { langName: "Tiếng Việt",       mainTitle: "Công viên Mùa đông Thành phố Seosan",    img: "VI" },
  th:      { langName: "ไทย",              mainTitle: "สวนสนุกฤดูหนาวเมืองซอซาน",               img: "TH" },
  fil:     { langName: "Filipino",         mainTitle: "Seosan Winter Theme Park",               img: "PH" },
  id:      { langName: "Bahasa Indonesia", mainTitle: "Taman Tema Musim Dingin Kota Seosan",    img: "ID" },
  ru:      { langName: "Русский",          mainTitle: "Зимний тематический парк города Сосан",  img: "RU" },
  mn:      { langName: "Монгол",           mainTitle: "Сосан хотын өвлийн сэдэвчилсэн парк",    img: "MN" },
  uz:      { langName: "Oʻzbekcha",        mainTitle: "Sosan shahri qishki tematik parki",      img: "UZ" },
  es:      { langName: "Español",          mainTitle: "Parque Temático de Invierno de Seosan",  img: "ES" },
  ne:      { langName: "नेपाली",            mainTitle: "सोसान शहर शीतकालीन थिम पार्क",            img: "NE" },
  my:      { langName: "မြန်မာ",            mainTitle: "ဆိုဆန်မြို့ ဆောင်းရာသီ ပန်းခြံ",           img: "MY" },
  km:      { langName: "ខ្មែរ",              mainTitle: "សួនកម្សាន្តរដូវរងាក្រុងសូសាន",            img: "KM" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
