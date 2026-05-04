import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "welcome": "Welcome",
      "onboarding_desc": "Start your journey to turn your dreams into vision and reality.",
      "continue": "Continue",
      "finish_setup": "Finish Setup",
      "choose_lang": "Choose Language",
      "create_profile": "Create Profile",
      "create_profile_desc": "How should we call you?",
      "your_name": "Your Name",
      "secure_app": "Secure Your App",
      "set_pin_hint": "Set a 4-6 digit PIN to protect your data (Optional).",
      "pin_placeholder": "••••••",
      "skip_pin_hint": "Leave blank to skip password.",
      "recovery_code": "Recovery Code",
      "recovery_desc": "Use this code if you forget your password.",
      "download_code": "Download Recovery Code",
      "warning_download": "Do not proceed without saving this code!",
      "security_code_title": "YOUR SECURITY CODE",
      
      "login_title": "Welcome Back",
      "login_desc": "Enter your PIN to continue.",
      "recovery_mode": "Recovery Mode",
      "recovery_input_desc": "Please enter your 10-digit security code.",
      "forgot_password": "Forgot Password?",
      "back_to_login": "Back to Login",
      "invalid_pin": "Invalid PIN. Try again.",
      "invalid_recovery": "Invalid recovery code.",
      "login_btn": "Login",
      "reset_login_btn": "Reset and Login",
      "recovery_success": "Security code verified. Logging in...",

      "visions": "Visions",
      "journal": "Journal",
      "stats": "Analysis",
      "settings": "Settings",
      "streak_label": "Day Streak",
      "logout": "Logout",

      "vision_subtitle": "Track your goals and realize your vision.",
      "journal_subtitle": "Record your thoughts and experiences.",
      "stats_subtitle": "Analyze your progress and habits.",
      "settings_subtitle": "Personalize your experience and manage data.",

      "new_entry": "New Entry",
      "new_vision": "New Vision",
      "save": "Save",
      "save_success": "Saved successfully",
      "all": "All",
      "all_time": "All Time",
      "timed": "Timed",
      "untimed": "Untimed",
      "completed": "Completed",
      "done_today": "Done Today",
      "check_in": "Check-in",
      "editing_entry": "Editing Entry",
      "journal_placeholder": "Pour your thoughts here...",
      "search_placeholder": "Search...",
      "week": "Week",

      "profile": "Profile",
      "preferences": "Preferences",
      "language": "Language",
      "current_pin": "Current PIN",
      "new_pin": "New PIN",
      "update_pin": "Update PIN",
      "security_data": "Security & Data",
      "export": "Export Data",
      "export_desc": "Backup your data as a JSON file.",
      "import": "Import Data",
      "import_desc": "Restore data from a backup file.",
      "reset_system": "Reset System",
      "confirm_reset": "WARNING: All data will be permanently deleted. Are you sure?",
      "confirm_delete": "Are you sure you want to delete this?",
      
      "weekly_activity": "Weekly Activity",
      "yearly_activity": "Yearly Activity Map",
      "mind_map": "Mind Map",
      "no_data": "Not enough data yet.",

      "mon": "Mon", "tue": "Tue", "wed": "Wed", "thu": "Thu", "fri": "Fri", "sat": "Sat", "sun": "Sun",
      "jan": "Jan", "feb": "Feb", "mar": "Mar", "apr": "Apr", "may_short": "May", "jun": "Jun", 
      "jul": "Jul", "aug": "Aug", "sep": "Sep", "oct": "Oct", "nov": "Nov", "dec": "Dec",
      "less": "Less", "more": "More",

      "recovery_file_header": "VISION JOURNAL RECOVERY INFO",
      "recovery_file_user": "User",
      "recovery_file_pin": "PIN",
      "recovery_file_code": "Security Code",
      "recovery_file_footer": "Keep this code safe. Use it to reset if you forget your password."
    }
  },
  tr: {
    translation: {
      "welcome": "Hoş Geldiniz",
      "onboarding_desc": "Hayallerinizi gerçeğe dönüştürme yolculuğuna başlayın.",
      "continue": "Devam Et",
      "finish_setup": "Kurulumu Tamamla",
      "choose_lang": "Dil Seçin",
      "create_profile": "Profil Oluştur",
      "create_profile_desc": "Size nasıl hitap edelim?",
      "your_name": "Adınız",
      "secure_app": "Güvenliği Sağlayın",
      "set_pin_hint": "Verilerinizi korumak için 4-6 haneli bir PIN belirleyin (Opsiyonel).",
      "pin_placeholder": "••••••",
      "skip_pin_hint": "Şifresiz geçmek için boş bırakabilirsiniz.",
      "recovery_code": "Kurtarma Kodu",
      "recovery_desc": "Şifrenizi unutursanız bu kod ile giriş yapabilirsiniz.",
      "download_code": "Kurtarma Kodunu İndir",
      "warning_download": "Bu kodu kaydetmeden ilerlemeyin!",
      "security_code_title": "GÜVENLİK KODUNUZ",

      "login_title": "Hoş Geldiniz",
      "login_desc": "Devam etmek için PIN kodunuzu girin.",
      "recovery_mode": "Kurtarma Modu",
      "recovery_input_desc": "Lütfen 10 haneli güvenlik kodunuzu girin.",
      "forgot_password": "Şifremi Unuttum",
      "back_to_login": "Giriş Ekranına Dön",
      "invalid_pin": "Hatalı PIN. Tekrar deneyin.",
      "invalid_recovery": "Geçersiz güvenlik kodu.",
      "login_btn": "Giriş Yap",
      "reset_login_btn": "Sıfırla ve Giriş Yap",
      "recovery_success": "Güvenlik kodu onaylandı. Giriş yapılıyor...",

      "visions": "Vizyonlar",
      "journal": "Günlük",
      "stats": "Analiz",
      "settings": "Ayarlar",
      "streak_label": "Günlük Seri",
      "logout": "Çıkış Yap",

      "vision_subtitle": "Hedeflerini takip et ve vizyonunu gerçekleştir.",
      "journal_subtitle": "Düşüncelerini ve deneyimlerini kaydet.",
      "stats_subtitle": "Gelişimini ve alışkanlıklarını analiz et.",
      "settings_subtitle": "Deneyiminizi kişiselleştirin ve verileri yönetin.",

      "new_entry": "Yeni Yazı Başlat",
      "new_vision": "Yeni Vizyon",
      "save": "Kaydet",
      "save_success": "Başarıyla kaydedildi",
      "all": "Hepsi",
      "all_time": "Tüm Zamanlar",
      "timed": "Süreli",
      "untimed": "Süresiz",
      "completed": "Tamamlandı",
      "done_today": "Bugün Tamam",
      "check_in": "Check-in",
      "editing_entry": "Kayıt Düzenleniyor",
      "journal_placeholder": "Düşüncelerini buraya dök...",
      "search_placeholder": "Ara...",
      "week": "Hafta",

      "profile": "Profil",
      "preferences": "Tercihler",
      "language": "Dil",
      "current_pin": "Mevcut Şifre",
      "new_pin": "Yeni Şifre",
      "update_pin": "Şifreyi Güncelle",
      "security_data": "Güvenlik ve Veri",
      "export": "Verileri Yedekle (Export)",
      "export_desc": "Verilerinizi JSON dosyası olarak yedekleyin.",
      "import": "Verileri Geri Yükle (Import)",
      "import_desc": "Yedek dosyasından verileri geri yükleyin.",
      "reset_system": "Sistemi Sıfırla",
      "confirm_reset": "DİKKAT: Tüm verileriniz kalıcı olarak silinecek. Emin misiniz?",
      "confirm_delete": "Silmek istediğine emin misin?",

      "weekly_activity": "Haftalık Aktivite",
      "yearly_activity": "Yıllık Aktivite Haritası",
      "mind_map": "Zihin Haritası",
      "no_data": "Henüz yeterli veri yok.",

      "mon": "Pzt", "tue": "Sal", "wed": "Çar", "thu": "Per", "fri": "Cum", "sat": "Cmt", "sun": "Paz",
      "jan": "Oca", "feb": "Şub", "mar": "Mar", "apr": "Nis", "may_short": "May", "jun": "Haz", 
      "jul": "Tem", "aug": "Ağu", "sep": "Eyl", "oct": "Eki", "nov": "Kas", "dec": "Ara",
      "less": "Az", "more": "Çok",

      "recovery_file_header": "VISION JOURNAL GÜVENLİK KODUNUZ",
      "recovery_file_user": "Kullanıcı",
      "recovery_file_pin": "Şifre (PIN)",
      "recovery_file_code": "Güvenlik Kodu",
      "recovery_file_footer": "Bu kodu güvenli bir yerde saklayın. Şifrenizi unutursanız bu kod ile sıfırlayabilirsiniz."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr',
    fallbackLng: 'tr',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false,
      bindI18n: 'languageChanged loaded',
      bindI18nStore: 'added removed',
      nsMode: 'default'
    }
  });

export default i18n;
