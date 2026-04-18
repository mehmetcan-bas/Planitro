# Planitro — İş Akışı Yönetimi

Planitro, projelerinizi ve görevlerinizi modern bir glassmorphism arayüz üzerinden takip edebileceğiniz, sürükle-bırak destekli ve analiz yetenekleriyle donatılmış gelişmiş bir Kanban panosu uygulamasıdır. 

## Özellikler
*   **Çoklu Proje Yönetimi**: Sınırsız sayıda proje (çalışma alanı) oluşturabilir ve aralarında anında geçiş yapabilirsiniz.
*   **Otomatik Durum Yönetimi**: Görevlerinize "İşe Başlandı" veya "Tamamlandı" statüsü verdiğinizde, kartlarınız otomatik olarak uygun sütunlara taşınır.
*   **Zaman Takibi & Analiz**: Görevlerin başlama ve bitiş tarihleri loglanır. Analiz panelinde hangi görevin ne kadar sürede tamamlandığını, en hızlı/en yavaş görevleri ve genel ilerleme yüzdelerini görebilirsiniz.
*   **Glassmorphism Tasarım**: Modern, şeffaf ve akıcı bir arayüz deneyimi sunar.
*   **Algoritma & Kurallar**: Kartların üzerine "Eğer - İse" kuralları not düşebilir, birbirine bağlı görevleri görsel olarak takip edebilirsiniz.

---

## 📖 Kullanım Kılavuzu

### 1. Yeni Proje Oluşturma
- Sol taraftaki açılır menüyü (Sidebar) açın.
- En alttaki **"Yeni Proje"** butonuna tıklayın.
- Projenizi temsil eden bir ikon (emoji) seçin, proje adını girin ve **"Oluştur"**a tıklayın.
- *İpucu:* Projenizin adını sonradan değiştirmek için sidebar üzerindeki proje isminin yanındaki kalem ikonunu kullanabilirsiniz.

### 2. Sütun ve Kart Ekleme
- Sağ üstte bulunan **"+ Yeni Adım"** butonunu kullanarak projenize "Yapılacaklar", "Test Edilecekler" gibi dilediğiniz kadar yeni sütun ekleyebilirsiniz.
- Sütunların altındaki **"+ Kart Ekle"** butonuna tıklayarak yeni bir görev tanımlayabilirsiniz.
- Kartları mouse ile tutarak (sürükle-bırak) dilediğiniz sütuna taşıyabilirsiniz. Aynı şekilde sütunların da sırasını sürükleyerek değiştirebilirsiniz.

### 3. Görevleri Otomatik Taşıma
- Bir görevin üzerine tıkladığınızda Görev Detayları (Modal) açılır.
- Modal içerisinde **Durum** bölümünde yer alan butonları kullanın:
  - **İşe Başlandı**: Tıkladığınız anda kronometre başlar ve görev otomatik olarak "Devam Edenler" (veya türevi) sütununa geçer.
  - **Tamamlandı**: Görev tamamlanma süresi hesaplanır ve otomatik olarak "Tamamlananlar" sütununa taşınır.

### 4. Analiz ve İstatistikleri Görüntüleme
- Ekranın sağ üst köşesinde bulunan grafik ikonuna (Analiz Paneli) tıklayın.
- Burada tüm projelerinizin ilerleme yüzdelerini, görev başına düşen ortalama harcanan zamanı ve projeye ait genel istatistikleri inceleyebilirsiniz.

---

## ❓ Sıkça Sorulan Sorular (SSS)

**S: Projelerimi veya görevlerimi silebilir miyim?**  
**C:** Evet. Sol menüde ilgili projenin üzerine geldiğinizde çıkan çöp tenekesi ikonu ile projeyi silebilirsiniz. Görevleri silmek için ise göreve tıklayıp sol alt köşedeki "Kartı Sil" butonunu kullanabilirsiniz.

**S: Verilerim nerede saklanıyor, uygulama internet gerektirir mi?**  
**C:** Uygulama tamamen tarayıcınızın yerel depolamasını (`localStorage`) kullanır. Verileriniz sunuculara gönderilmez ve internetiniz koptuğunda bile uygulamanız çalışmaya devam eder.

**S: Uygulamanın temasını değiştirebilir miyim?**  
**C:** Planitro şu an için yüksek kontrastlı ve modern Dark Mode (Karanlık Mod) üzerine inşa edilmiştir. İlerleyen güncellemelerde özel renk paletleri eklenebilecektir.

**S: Kartlardaki "Algoritma" alanı ne işe yarıyor?**  
**C:** Bir görevin başka bir göreve bağımlı olduğu durumları yazılı olarak belirtmek için kullanılır. Örn: "API yazılmadan bu işleme başlama." Bu notlar kartın ön yüzünde küçük bir uyarı rozeti olarak belirir.

---

*Geliştirici:* [Sizin Adınız/Kullanıcı Adınız]  
*Teknolojiler:* React.js, Tailwind CSS (v4), Zustand, dnd-kit.
