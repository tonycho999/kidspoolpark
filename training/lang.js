// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:  { langName: "한국어",           mainTitle: "강습 안내",                          img: "KR" },
  en:  { langName: "English",          mainTitle: "Lesson Guide",                      img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "講習のご案内",                         img: "JA" },
  zh:  { langName: "中文",             mainTitle: "培训指南",                            img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Hướng dẫn lớp học",                 img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "ข้อมูลคลาสเรียน",                      img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Impormasyon sa Klase",              img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Informasi Kursus",                  img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Информация о занятиях",             img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Сургалтын мэдээлэл",                img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Mashgʻulotlar haqida maʼlumot",     img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "प्रशिक्षण जानकारी",                    img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "သင်တန်း အချက်အလက်",                 img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "ព័ត៌មានវគ្គបណ្តុះបណ្តាល",                img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "معلومات الدروس",                     img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Informations sur les cours",        img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
