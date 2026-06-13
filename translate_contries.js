
import fs from 'fs';

// input
import data from './countries.js';

// DeepL API KEY
const DEEPL_KEY = "294f4045-03a5-4bc9-9ee1-10b9e13ed392:fx";

// unique set
const uniqueNames = new Set();

// 1. 중복 제거용 수집
data.forEach(([abbr, name]) => {
  uniqueNames.add(name);
});

// 2. 번역 캐시
const cache = {};

// DeepL 번역
async function translate(text) {
  if (cache[text]) return cache[text];

  const res = await fetch("https://api-free.deepl.com/v2/translate", {
    method: "POST",
    headers: {
      "Authorization": `DeepL-Auth-Key ${DEEPL_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: [text],
      target_lang: "KO"
    })
  });

  const data = await res.json();
  const ko = data.translations[0].text;

  cache[text] = ko;

  return ko;
}

(async () => {

  const result = [];

  for (const [abbr, name] of data) {

    try {
      const ko = await translate(name);

      result.push({
        abbr,
        name,
        ko_name: ko
      });

      console.log(`✔ ${name} → ${ko}`);

      await new Promise(r => setTimeout(r, 300));

    } catch (err) {
      console.error(`❌ error: ${name}`, err.message);

      result.push({
        abbr,
        name,
        ko_name: name
      });
    }
  }

  fs.writeFileSync(
    "./countries-ko.json",
    JSON.stringify(result, null, 2),
    "utf-8"
  );

  console.log("DONE → countries-ko.json 생성 완료");

})();