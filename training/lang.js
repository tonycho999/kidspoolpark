// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

// mainTitle: 안내문 제목 (행사명에 맞게 수정하세요)
const langData = {
  ko:  { langName: "한국어",           mainTitle: "이용 안내",              img: "KR" },
  en:  { langName: "English",          mainTitle: "Information",           img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "ご利用案内",              img: "JA" },
  zh:  { langName: "中文",             mainTitle: "使用指南",                img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Hướng dẫn sử dụng",     img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "ข้อมูลการใช้บริการ",       img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Impormasyon",           img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Informasi",             img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Информация",            img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Мэдээлэл",              img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Maʼlumot",              img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "जानकारी",                 img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "သတင်းအချက်အလက်",        img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "ព័ត៌មាន",                 img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "معلومات",                img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Informations",          img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
