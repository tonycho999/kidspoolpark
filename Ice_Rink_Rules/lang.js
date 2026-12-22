// 이미지 폴더 경로 (index.html 위치 기준)
const IMG_PATH = "public/images/";

const langData = {
  ko:  { langName: "한국어",           mainTitle: "아이스링크 준수사항",              img: "KR" },
  en:  { langName: "English",          mainTitle: "Ice Rink Rules",                 img: "EN" },
  ja:  { langName: "日本語",           mainTitle: "アイスリンク遵守事項",              img: "JA" },
  zh:  { langName: "中文",             mainTitle: "滑冰场遵守事项",                    img: "ZH" },
  vi:  { langName: "Tiếng Việt",       mainTitle: "Quy định tại sân trượt băng",    img: "VI" },
  th:  { langName: "ไทย",              mainTitle: "ข้อปฏิบัติในลานสเก็ตน้ำแข็ง",         img: "TH" },
  fil: { langName: "Filipino",         mainTitle: "Mga Patakaran sa Ice Rink",      img: "PH" },
  id:  { langName: "Bahasa Indonesia", mainTitle: "Peraturan Arena Es",             img: "ID" },
  ru:  { langName: "Русский",          mainTitle: "Правила посещения катка",        img: "RU" },
  mn:  { langName: "Монгол",           mainTitle: "Мөсөн талбайн дүрэм",            img: "MN" },
  uz:  { langName: "Oʻzbekcha",        mainTitle: "Muz maydonchasi qoidalari",      img: "UZ" },
  ne:  { langName: "नेपाली",            mainTitle: "आइस रिङ्क नियमहरू",                img: "NE" },
  my:  { langName: "မြန်မာ",            mainTitle: "ရေခဲစကိတ်ကွင်း စည်းကမ်းများ",       img: "MY" },
  km:  { langName: "ខ្មែរ",              mainTitle: "វិធានទីលានស្គីទឹកកក",              img: "KM" },
  ar:  { langName: "العربية",          mainTitle: "قواعد حلبة التزلج على الجليد",     img: "AR" },
  fr:  { langName: "Français",         mainTitle: "Règlement de la patinoire",      img: "FR" }
};

// 기기 언어 코드 보정 (필리핀어는 기기에서 tl 또는 fil로 잡힘)
const langAlias = { tl: "fil" };
