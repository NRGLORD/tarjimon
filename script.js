const fromText = document.getElementById("from-text");
const toText = document.getElementById("to-text");
const fromLang = document.getElementById("from-lang");
const toLang = document.getElementById("to-lang");
const translateBtn = document.getElementById("translate-btn");

translateBtn.addEventListener("click", () => {
    const text = fromText.value.trim();
    const langFrom = fromLang.value;
    const langTo = toLang.value;

    if (!text) {
        alert("Iltimos, avval matn kiriting!");
        return;
    }

    toText.value = "";
    toText.placeholder = "Google Translate orqali tarjima qilinmoqda...";

    // Google Translate-ning rasmiy va ochiq ishlaydigan muqobil API havolasi
    const apiUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${langFrom}&tl=${langTo}&dt=t&q=${encodeURIComponent(text)}`;

    fetch(apiUrl)
        .then(res => {
            if (!res.ok) {
                throw new Error("Google xizmati bilan bog'lanib bo'lmadi");
            }
            return res.json();
        })
        .then(data => {
            // Google API javobi massiv (array) ko'rinishida keladi, uni to'g'ri ajratib olamiz
            if (data && data[0]) {
                let translatedResult = "";
                data[0].forEach(row => {
                    if (row[0]) {
                        translatedResult += row[0];
                    }
                });
                toText.value = translatedResult;
            } else {
                toText.value = "Xatolik: Tarjima natijasi bo'sh.";
            }
        })
        .catch(err => {
            console.error(err);
            toText.placeholder = "Tarjima...";
            toText.value = "Google Translate xizmatida xatolik yuz berdi! Internetni tekshiring.";
        });
});