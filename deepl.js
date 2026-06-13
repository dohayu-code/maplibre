async function translateCountry(name) {
  const res = await fetch("https://api-free.deepl.com/v2/translate", {
    method: "POST",
    headers: {
      "Authorization": "294f4045-03a5-4bc9-9ee1-10b9e13ed392:fx",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: [name],
      target_lang: "KO"
    })
  });

  const data = await res.json();
  return data.translations[0].text;
}