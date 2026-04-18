# Planitro — İş Akışı Yönetimi / Workflow Management

[🇹🇷 Türkçe](#türkçe) | [🇬🇧 English](#english)

---

<h2 id="türkçe">🇹🇷 Türkçe</h2>

Planitro, projelerinizi ve görevlerinizi modern bir glassmorphism arayüz üzerinden takip edebileceğiniz, sürükle-bırak destekli ve analiz yetenekleriyle donatılmış gelişmiş bir Kanban panosu uygulamasıdır. 

### Özellikler
*   **Çoklu Proje Yönetimi**: Sınırsız sayıda proje (çalışma alanı) oluşturabilir ve aralarında anında geçiş yapabilirsiniz.
*   **Otomatik Durum Yönetimi**: Görevlerinize "İşe Başlandı" veya "Tamamlandı" statüsü verdiğinizde, kartlarınız otomatik olarak uygun sütunlara taşınır.
*   **Zaman Takibi & Analiz**: Görevlerin başlama ve bitiş tarihleri loglanır. Analiz panelinde hangi görevin ne kadar sürede tamamlandığını, en hızlı/en yavaş görevleri ve genel ilerleme yüzdelerini görebilirsiniz.
*   **Glassmorphism Tasarım**: Modern, şeffaf ve akıcı bir arayüz deneyimi sunar.
*   **Algoritma & Kurallar**: Kartların üzerine "Eğer - İse" kuralları not düşebilir, birbirine bağlı görevleri görsel olarak takip edebilirsiniz.

### 📖 Kullanım Kılavuzu

#### 1. Yeni Proje Oluşturma
- Sol taraftaki açılır menüyü (Sidebar) açın.
- En alttaki **"Yeni Proje"** butonuna tıklayın.
- Projenizi temsil eden bir ikon (emoji) seçin, proje adını girin ve **"Oluştur"**a tıklayın.
- *İpucu:* Projenizin adını sonradan değiştirmek için sidebar üzerindeki proje isminin yanındaki kalem ikonunu kullanabilirsiniz.

#### 2. Sütun ve Kart Ekleme
- Sağ üstte bulunan **"+ Yeni Adım"** butonunu kullanarak projenize "Yapılacaklar", "Test Edilecekler" gibi dilediğiniz kadar yeni sütun ekleyebilirsiniz.
- Sütunların altındaki **"+ Kart Ekle"** butonuna tıklayarak yeni bir görev tanımlayabilirsiniz.
- Kartları mouse ile tutarak (sürükle-bırak) dilediğiniz sütuna taşıyabilirsiniz. Aynı şekilde sütunların da sırasını sürükleyerek değiştirebilirsiniz.

#### 3. Görevleri Otomatik Taşıma
- Bir görevin üzerine tıkladığınızda Görev Detayları (Modal) açılır.
- Modal içerisinde **Durum** bölümünde yer alan butonları kullanın:
  - **İşe Başlandı**: Tıkladığınız anda kronometre başlar ve görev otomatik olarak "Devam Edenler" (veya türevi) sütununa geçer.
  - **Tamamlandı**: Görev tamamlanma süresi hesaplanır ve otomatik olarak "Tamamlananlar" sütununa taşınır.

#### 4. Analiz ve İstatistikleri Görüntüleme
- Ekranın sağ üst köşesinde bulunan grafik ikonuna (Analiz Paneli) tıklayın.
- Burada tüm projelerinizin ilerleme yüzdelerini, görev başına düşen ortalama harcanan zamanı ve projeye ait genel istatistikleri inceleyebilirsiniz.

### ❓ Sıkça Sorulan Sorular (SSS)

**S: Projelerimi veya görevlerimi silebilir miyim?**  
**C:** Evet. Sol menüde ilgili projenin üzerine geldiğinizde çıkan çöp tenekesi ikonu ile projeyi silebilirsiniz. Görevleri silmek için ise göreve tıklayıp sol alt köşedeki "Kartı Sil" butonunu kullanabilirsiniz.

**S: Verilerim nerede saklanıyor, uygulama internet gerektirir mi?**  
**C:** Uygulama tamamen tarayıcınızın yerel depolamasını (`localStorage`) kullanır. Verileriniz sunuculara gönderilmez ve internetiniz koptuğunda bile uygulamanız çalışmaya devam eder.

**S: Kartlardaki "Algoritma" alanı ne işe yarıyor?**  
**C:** Bir görevin başka bir göreve bağımlı olduğu durumları yazılı olarak belirtmek için kullanılır. Örn: "API yazılmadan bu işleme başlama." Bu notlar kartın ön yüzünde küçük bir uyarı rozeti olarak belirir.

---

<h2 id="english">🇬🇧 English</h2>

Planitro is an advanced Kanban board application equipped with drag-and-drop support, analytics capabilities, and a modern glassmorphism interface, allowing you to track your projects and tasks effortlessly.

### Features
*   **Multi-Project Management**: Create an unlimited number of projects (workspaces) and switch between them instantly.
*   **Automated Status Management**: When you mark your tasks as "Started" or "Completed", your cards will automatically move to the appropriate columns.
*   **Time Tracking & Analytics**: Task start and end dates are logged. In the analytics panel, you can see how long each task took, the fastest/slowest tasks, and overall progress percentages.
*   **Glassmorphism Design**: Offers a modern, transparent, and fluid interface experience.
*   **Algorithms & Rules**: Add "If - Then" rules as notes on cards to visually track interdependent tasks.

### 📖 User Manual

#### 1. Creating a New Project
- Open the collapsible menu (Sidebar) on the left.
- Click the **"Yeni Proje" (New Project)** button at the bottom.
- Select an icon (emoji) representing your project, enter the project name, and click **"Oluştur" (Create)**.
- *Tip:* You can rename your project later by clicking the pencil icon next to the project name on the sidebar.

#### 2. Adding Columns and Cards
- Use the **"+ Yeni Adım" (+ New Step)** button on the top right to add as many new columns as you want to your project.
- Click the **"+ Kart Ekle" (+ Add Card)** button under the columns to define a new task.
- You can move cards to any column by dragging and dropping them with your mouse. Similarly, you can change the order of columns by dragging them.

#### 3. Automatically Moving Tasks
- Clicking on a task opens the Task Details (Modal).
- Use the buttons in the **Durum (Status)** section within the modal:
  - **İşe Başlandı (Started)**: The timer starts immediately, and the task automatically moves to the "In Progress" column.
  - **Tamamlandı (Completed)**: The task completion time is calculated, and it automatically moves to the "Completed" column.

#### 4. Viewing Analytics and Statistics
- Click the chart icon (Analytics Panel) in the top right corner of the screen.
- Here, you can review the progress percentages of all your projects, the average time spent per task, and the general statistics of the project.

### ❓ Frequently Asked Questions (FAQ)

**Q: Can I delete my projects or tasks?**  
**A:** Yes. You can delete a project using the trash can icon that appears when you hover over the relevant project in the left menu. To delete tasks, click on the task and use the "Kartı Sil" (Delete Card) button in the bottom left corner.

**Q: Where is my data stored, does the app require the internet?**  
**A:** The application completely uses your browser's local storage (`localStorage`). Your data is not sent to servers, and your application continues to work even when you lose your internet connection.

**Q: What is the "Algorithm" field on the cards for?**  
**A:** It is used to state in writing when a task is dependent on another task. E.g., "Do not start this process without writing the API." These notes appear as a small warning badge on the front of the card.
