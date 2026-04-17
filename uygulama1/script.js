// Harf notu hesaplama fonksiyonu
function harfNotuHesapla(ortalama) {
    if (ortalama >= 90) return "AA";
    else if (ortalama >= 80) return "BA";
    else if (ortalama >= 70) return "BB";
    else if (ortalama >= 60) return "CB";
    else if (ortalama >= 50) return "CC";
    else if (ortalama >= 40) return "DC";
    else if (ortalama >= 30) return "DD";
    else return "FF";
}

// Durum kontrolü (Geçti / Kaldı)
function durumKontrol(ortalama) {
    return ortalama >= 50 ? "Geçti" : "Kaldı";
}

// Ana hesaplama fonksiyonu
function hesapla() {
    // Form elemanlarını al
    const adSoyadInput = document.getElementById("adSoyad");
    const vizeInput = document.getElementById("vizeNotu");
    const finalInput = document.getElementById("finalNotu");

    // Önceki hata stillerini temizle
    adSoyadInput.classList.remove("error");
    vizeInput.classList.remove("error");
    finalInput.classList.remove("error");

    // Değerleri oku
    const adSoyad = adSoyadInput.value.trim();
    const vizeNotu = parseFloat(vizeInput.value);
    const finalNotu = parseFloat(finalInput.value);

    // Doğrulama
    let hataVar = false;

    if (adSoyad === "") {
        adSoyadInput.classList.add("error");
        hataVar = true;
    }

    if (isNaN(vizeNotu) || vizeNotu < 0 || vizeNotu > 100) {
        vizeInput.classList.add("error");
        hataVar = true;
    }

    if (isNaN(finalNotu) || finalNotu < 0 || finalNotu > 100) {
        finalInput.classList.add("error");
        hataVar = true;
    }

    if (hataVar) {
        alert("Lütfen tüm alanları doğru şekilde doldurun. Notlar 0-100 arasında olmalıdır.");
        return;
    }

    // Ortalama hesabı: Vize %40 + Final %60
    const ortalama = vizeNotu * 0.4 + finalNotu * 0.6;
    const harfNotu = harfNotuHesapla(ortalama);
    const durum = durumKontrol(ortalama);

    // Sonuçları ekrana yaz
    document.getElementById("sonucAd").textContent = adSoyad;
    document.getElementById("sonucOrtalama").textContent = ortalama.toFixed(2);
    document.getElementById("sonucHarf").textContent = harfNotu;

    const durumSpan = document.getElementById("sonucDurum");
    durumSpan.textContent = durum;
    durumSpan.className = durum === "Geçti" ? "durum-gecti" : "durum-kaldi";

    // Sonuç kutusunu göster
    document.getElementById("sonucKutusu").style.display = "block";
}

// Enter tuşuna basıldığında hesapla
document.addEventListener("DOMContentLoaded", function () {
    const inputs = document.querySelectorAll("#notFormu input");
    inputs.forEach(function (input) {
        input.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                hesapla();
            }
        });
    });
});
