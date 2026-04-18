import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Çeviri dosyaları
const resources = {
  tr: {
    translation: {
      common: {
        edit: "Düzenle",
        confirm: "Onayla",
        cancel: "İptal",
        delete: "Sil",
        add: "Ekle"
      },
      header: {
        title: "Planitro",
        subtitle: "İş Akışı Yönetimi",
        progress: "İlerleme",
        cards: "{{completed}}/{{total}} kart",
        analytics: "Analiz Paneli",
        newStep: "Yeni Adım",
        addStepPlaceholder: "Adım adı...",
        add: "Ekle",
      },
      sidebar: {
        projects: "Projeler",
        tasks: "{{count}} görev",
        edit: "Düzenle",
        deleteConfirm: "Emin misiniz?",
        cancel: "İptal",
        newProject: "Yeni Proje",
        projectPlaceholder: "Proje adı...",
        create: "Oluştur",
      },
      board: {
        noProject: "Proje Seçilmedi",
        noProjectDesc: "Sol panelden bir proje seçin veya yeni bir proje oluşturun.",
        noSteps: "Henüz adım eklenmedi",
        noStepsDesc: "Üstteki \"Yeni Adım\" butonunu kullanın",
      },
      column: {
        addCard: "Kart Ekle",
        noCard: "Henüz kart yok",
        noCardDesc: "Aşağıdan kart ekleyin",
        titlePlaceholder: "Sütun adı...",
        todo: "Yapılacaklar",
        inProgress: "Devam Edenler",
        done: "Tamamlananlar",
      },
      card: {
        status: {
          todo: "Yapılacak",
          "in-progress": "Devam Ediyor",
          done: "Tamamlandı"
        }
      },
      modal: {
        title: "Başlık",
        titlePlaceholder: "Kart başlığı...",
        desc: "Açıklama",
        descPlaceholder: "Kart açıklaması...",
        algo: "Algoritma / Eğer-İse Kuralları",
        algoPlaceholder: "Örn: \"Eğer API entegrasyonu bittiyse Test kartını aktif et\"",
        status: "Durum",
        timeInfo: "Zaman Bilgisi",
        start: "Başlangıç",
        end: "Bitiş",
        totalTime: "Toplam Süre:",
        elapsedTime: "Geçen Süre:",
        deleteConfirm: "Silmek istediğinize emin misiniz?",
        yesDelete: "Evet, Sil",
        deleteCard: "Kartı Sil",
        save: "Kaydet",
        column: "Sütun",
        statusBtns: {
          todo: "Yapılacak",
          "in-progress": "İşe Başlandı",
          done: "Tamamlandı"
        }
      },
      analytics: {
        title: "Analiz Paneli",
        desc: "Proje ve görev istatistikleri",
        globalTotal: "Toplam Görev",
        globalCompleted: "Tamamlanan",
        globalInProgress: "Devam Eden",
        globalProgress: "Genel İlerleme",
        detailAnalysis: "Detaylı Analiz",
        avgTime: "Ort. Tamamlanma Süresi",
        fastest: "En Hızlı Görev",
        slowest: "En Yavaş Görev",
        recentlyCompleted: "Son Tamamlanan Görevler",
        allProjects: "Tüm Projeler",
        endPrefix: "Bitiş:",
        startPrefix: "Başlangıç:",
        timeFormat: {
          d: "g",
          h: "s",
          m: "dk",
          s: "sn"
        },
        months: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
      },
      store: {
        sampleProject: "Örnek Proje",
        sampleCard1Title: "Proje planını hazırla",
        sampleCard1Desc: "Tüm görevlerin zaman çizelgesini belirle.",
        sampleCard2Title: "UI tasarımını oluştur",
        sampleCard2Desc: "Figma üzerinde wireframe ve mockup hazırla.",
        sampleCard2Algo: "Eğer proje planı bittiyse bu kartı aktif et",
        sampleCard3Title: "API entegrasyonu",
        sampleCard3Desc: "Backend servislerini frontend ile bağla.",
        sampleCard4Title: "Veritabanı şeması",
        sampleCard4Desc: "PostgreSQL tabloları ve ilişkileri oluşturuldu."
      }
    }
  },
  en: {
    translation: {
      common: {
        edit: "Edit",
        confirm: "Confirm",
        cancel: "Cancel",
        delete: "Delete",
        add: "Add"
      },
      header: {
        title: "Planitro",
        subtitle: "Workflow Management",
        progress: "Progress",
        cards: "{{completed}}/{{total}} cards",
        analytics: "Analytics Panel",
        newStep: "New Step",
        addStepPlaceholder: "Step name...",
        add: "Add",
      },
      sidebar: {
        projects: "Projects",
        tasks: "{{count}} tasks",
        edit: "Edit",
        deleteConfirm: "Are you sure?",
        cancel: "Cancel",
        newProject: "New Project",
        projectPlaceholder: "Project name...",
        create: "Create",
      },
      board: {
        noProject: "No Project Selected",
        noProjectDesc: "Select a project from the left panel or create a new one.",
        noSteps: "No steps added yet",
        noStepsDesc: "Use the \"New Step\" button above",
      },
      column: {
        addCard: "Add Card",
        noCard: "No cards yet",
        noCardDesc: "Add a card below",
        titlePlaceholder: "Column name...",
        todo: "To Do",
        inProgress: "In Progress",
        done: "Done",
      },
      card: {
        status: {
          todo: "To Do",
          "in-progress": "In Progress",
          done: "Done"
        }
      },
      modal: {
        title: "Title",
        titlePlaceholder: "Card title...",
        desc: "Description",
        descPlaceholder: "Card description...",
        algo: "Algorithm / If-Then Rules",
        algoPlaceholder: "E.g.: \"Activate Test card if API integration is done\"",
        status: "Status",
        timeInfo: "Time Info",
        start: "Start",
        end: "End",
        totalTime: "Total Time:",
        elapsedTime: "Elapsed Time:",
        deleteConfirm: "Are you sure you want to delete?",
        yesDelete: "Yes, Delete",
        deleteCard: "Delete Card",
        save: "Save",
        column: "Column",
        statusBtns: {
          todo: "To Do",
          "in-progress": "Started",
          done: "Completed"
        }
      },
      analytics: {
        title: "Analytics Panel",
        desc: "Project and task statistics",
        globalTotal: "Total Tasks",
        globalCompleted: "Completed",
        globalInProgress: "In Progress",
        globalProgress: "Overall Progress",
        detailAnalysis: "Detailed Analysis",
        avgTime: "Avg. Completion Time",
        fastest: "Fastest Task",
        slowest: "Slowest Task",
        recentlyCompleted: "Recently Completed Tasks",
        allProjects: "All Projects",
        endPrefix: "End:",
        startPrefix: "Start:",
        timeFormat: {
          d: "d",
          h: "h",
          m: "m",
          s: "s"
        },
        months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      },
      store: {
        sampleProject: "Sample Project",
        sampleCard1Title: "Prepare project plan",
        sampleCard1Desc: "Determine the timeline for all tasks.",
        sampleCard2Title: "Create UI design",
        sampleCard2Desc: "Prepare wireframe and mockup on Figma.",
        sampleCard2Algo: "Activate this card if project plan is done",
        sampleCard3Title: "API integration",
        sampleCard3Desc: "Connect backend services with frontend.",
        sampleCard4Title: "Database schema",
        sampleCard4Desc: "PostgreSQL tables and relations created."
      }
    }
  }
};

// localStorage'dan dili oku veya varsayılanı kullan
const savedLang = localStorage.getItem('i18nextLng') || 'tr';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLang,
    fallbackLng: 'tr',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

// Dili değiştirdiğimizde localStorage'a da kaydedelim
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('i18nextLng', lng);
});

export default i18n;
