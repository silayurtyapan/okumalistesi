/*ilk değiştirilemez değişkenleri tanımla buton ve liste ve kategorikutusunu 

*/
const kategoriBtn = document.getElementById("kategoriBtn");
const kategoriListesi = document.getElementById("kategoriListesi");
const kategoriSecili = document.getElementById("kategoriSecili");

/*kategoriyi boş başlat seçilebilir olsun butona basınca menü aç kapa yapabilsin  */

let seciliKategori = "";
kategoriBtn.addEventListener("click", function (e) {
  e.preventDefault();
  kategoriListesi.classList.toggle("acik");
});
/*butona basınca yazıyı seç ve ekranda göstersin ve liste kapansın seçince   */

document.querySelectorAll(".kategori-item").forEach((item) => {
  item.addEventListener("click", function () {
    seciliKategori = this.textContent;
    kategoriSecili.textContent = seciliKategori;
    kategoriBtn.childNodes[0].textContent = "";
    kategoriListesi.classList.remove("acik");
  });
});
/* sayfanın heryerinde liste kapanabilir */
document.addEventListener("click", function (e) {
  if (!kategoriBtn.contains(e.target) && !kategoriListesi.contains(e.target)) {
    kategoriListesi.classList.remove("acik");
  }
});
/*fkitap özwllikleri seçilir ve tabbloya gider  */
const okumaForm = document.getElementById("okumaForm");
const kitapAdiInput = document.getElementById("kitapAdi");
const yazarAdiInput = document.getElementById("yazarAdi");
const okumaTablosu = document
  .getElementById("okumaTablosu")
  .querySelector("tbody");

/*listeden alır bilgileri ve js çevirir  */
function kitaplariGetir() {
  return JSON.parse(localStorage.getItem("okumaListesi") || "[]");
}
/* çevrilenleri yazdırır string halinde   */
function kitaplariKaydet(liste) {
  localStorage.setItem("okumaListesi", JSON.stringify(liste));
}
/*kitapları al ve tr ile tablo oluştur yazdır ve sil ekle  */
function tabloyuGuncelle() {
  okumaTablosu.innerHTML = "";
  const kitaplar = kitaplariGetir();
  kitaplar.forEach((kitap, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>${kitap.kitapAdi}</td>
            <td>${kitap.yazarAdi}</td>
            <td>${kitap.kategori}</td>
            
            <td><button class="silBtn" data-index="${i}">Sil</button></td>  
        ` /*index oluşturdum ki bunu silerken buradan indexine bakabiliyim */;
    okumaTablosu.appendChild(tr);
  });
}

tabloyuGuncelle();
/* kategori seçilmemişse  uyar  */
okumaForm.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!seciliKategori) {
    alert("Lütfen bir kategori seçin!");
    return;
  }
  /* eklenecek kitap ve özellikleir yeni nesne gibi kabul et ve nesne oluştur*/
  const kitap = {
    kitapAdi: kitapAdiInput.value.trim(),
    yazarAdi: yazarAdiInput.value.trim(),
    kategori: seciliKategori,
  };
  /* olan listeye kitabı ekle kaydet tabloyu yeni haline getirmiş ol form kısmını sıfırla  */
  const kitaplar = kitaplariGetir();
  kitaplar.push(kitap);
  kitaplariKaydet(kitaplar);
  tabloyuGuncelle();
  okumaForm.reset();
  kategoriSecili.textContent = "Seçiniz";
  seciliKategori = "";
});
/*sil basınca da  index i al ve sil ve güncelle sayfa yeniledndiğinde sildiklerim gözükmeyecek ama silmediklerim listede kalmaya devaö edecek */
okumaTablosu.addEventListener("click", function (e) {
  if (e.target.classList.contains("silBtn")) {
    const index = e.target.getAttribute("data-index");
    const kitaplar = kitaplariGetir();
    kitaplar.splice(index, 1);
    kitaplariKaydet(kitaplar);
    tabloyuGuncelle();
  }
});
