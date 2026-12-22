// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:  { langName: "한국어",           mainTitle: "아이스링크 운영시간표",                    img: "KR" },
  en:  { langName: "English",          mainTitle: "Ice Rink Operating Schedule",           img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "アイスリンク運営時間表",                    img: "JA" },
  zh:  { langName: "中文",             mainTitle: "滑冰场运营时间表",                         img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Lịch hoạt động sân trượt băng",         img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "ตารางเวลาให้บริการลานสเก็ตน้ำแข็ง",          img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Iskedyul ng Ice Rink",                  img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Jadwal Operasional Arena Es",           img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Расписание работы катка",               img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Мөсөн талбайн ажиллах цагийн хуваарь",  img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Muz maydonchasi ish jadvali",           img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "आइस रिङ्क सञ्चालन समय तालिका",            img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "ရေခဲစကိတ်ကွင်း ဖွင့်ချိန်ဇယား",             img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "កាលវិភាគទីលានស្គីទឹកកក",                   img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "جدول مواعيد حلبة التزلج على الجليد",      img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Horaires de la patinoire",              img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
