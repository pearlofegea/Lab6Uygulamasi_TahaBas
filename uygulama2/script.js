// Tüm dönüşüm fonksiyonları bir tabloda tutuluyor
const donusumler = {
    // Sıcaklık
    "celsius-fahrenheit": (v) => v * 9 / 5 + 32,
    "fahrenheit-celsius": (v) => (v - 32) * 5 / 9,
    "celsius-kelvin":     (v) => v + 273.15,
    "kelvin-celsius":     (v) => v - 273.15,

    // Uzunluk
    "metre-kilometre":    (v) => v / 1000,
    "kilometre-metre":    (v) => v * 1000,
    "metre-mil":          (v) => v / 1609.344,
    "mil-metre":          (v) => v * 1609.344,

    // Ağırlık
    "kilogram-gram":      (v) => v * 1000,
    "gram-kilogram":      (v) => v / 1000
};

// Her dönüşüm için hedef birim (sonuç etiketinde kullanmak için)
const birimEtiketleri = {
    "celsius-fahrenheit": "°F",
    "fahrenheit-celsius": "°C",
    "celsius-kelvin":     "K",
    "kelvin-celsius":     "°C",
    "metre-kilometre":    "km",
    "kilometre-metre":    "m",
    "metre-mil":          "mil",
    "mil-metre":          "m",
    "kilogram-gram":      "g",
    "gram-kilogram":      "kg"
};

// Sayıyı okunabilir biçimlendirme (gereksiz sıfırları atar, en fazla 3 ondalık)
function sayiFormatla(sayi) {
    if (Number.isInteger(sayi)) {
        return sayi.toString();
    }
    // En fazla 3 basamak, sonraki sıfırları at
    return parseFloat(sayi.toFixed(3)).toString();
}

// Ana dönüşüm fonksiyonu
function donustur() {
    const degerInput = document.getElementById("deger");
    const donusumTipi = document.getElementById("donusumTipi").value;
    const sonucKutusu = document.getElementById("sonucKutusu");
    const sonucMetni = document.getElementById("sonucMetni");

    // Önceki hata stillerini temizle
    degerInput.classList.remove("error");
    sonucKutusu.classList.remove("error");

    // Değeri oku ve doğrula
    const deger = parseFloat(degerInput.value.replace(",", "."));

    if (isNaN(deger)) {
        degerInput.classList.add("error");
        sonucKutusu.classList.add("error");
        sonucMetni.textContent = "Hata: Lütfen geçerli bir sayı giriniz.";
        sonucKutusu.style.display = "block";
        return;
    }

    // Dönüşümü yap
    const donusumFn = donusumler[donusumTipi];
    const sonuc = donusumFn(deger);
    const birim = birimEtiketleri[donusumTipi];

    // Ekrana yaz
    sonucMetni.textContent = "Sonuç: " + sayiFormatla(sonuc) + " " + birim;
    sonucKutusu.style.display = "block";
}

// Enter tuşuyla hesapla
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("deger").addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            donustur();
        }
    });
});
