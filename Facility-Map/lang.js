// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:  { langName: "한국어",           mainTitle: "시설 안내도",                 img: "KR" },
  en:  { langName: "English",          mainTitle: "Facility Map",               img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "施設案内図",                   img: "JA" },
  zh:  { langName: "中文",             mainTitle: "设施导览图",                   img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Sơ đồ cơ sở vật chất",       img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "แผนผังสิ่งอำนวยความสะดวก",      img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Mapa ng mga Pasilidad",      img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Peta Fasilitas",             img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Схема объектов",             img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Байгууламжийн бүдүүвч",      img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Inshootlar xaritasi",        img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "सुविधा नक्सा",                  img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "အဆောက်အအုံ လမ်းညွှန်မြေပုံ",     img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "ផែនទីសម្ភារៈបរិក្ខារ",           img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "خريطة المرافق",               img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Plan des installations",     img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
