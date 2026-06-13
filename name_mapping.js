const fs = require("fs");

// input
const data = require("./countries.js").default;
// [["Auz.", "Australia"], ...]

/**
 * 1. unique country name set
 */
const uniqueNames = new Set();

data.forEach(([abbr, name]) => {
  uniqueNames.add(name);
});

/**
 * 2. 번역 사전 (여기만 API or 수동/캐시 사용)
 */
const koDict = {};

// 🚨 실제 번역 함수 (placeholder)
async function translate(en) {
  const res = await fetch("https://api-free.deepl.com/v2/translate", {
    method: "POST",
    headers: {
      Authorization: "294f4045-03a5-4bc9-9ee1-10b9e13ed392:fx",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: [name],
      target_lang: "KO",
    }),
  });

  const data = await res.json();
  return data.translations[0].text;
}

/**
 * 3. build dictionary
 */
(async () => {
  for (const name of uniqueNames) {
    if (!koDict[name]) {
      koDict[name] = await translate(name);
    }
  }

  /**
   * 4. save dictionary
   */
  fs.writeFileSync(
    "./country-ko.json",
    JSON.stringify(koDict, null, 2),
    "utf-8",
  );
})();
