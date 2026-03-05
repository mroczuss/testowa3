/* ===================================================
   EMAILJS KONFIGURACJA – Apartamenty Idzak
   ===================================================
   
   JAK SKONFIGUROWAĆ (5 minut):
   
   1. Wejdź na https://www.emailjs.com i zarejestruj się (darmowe)
   
   2. Dodaj Email Service:
      → Dashboard → Email Services → Add New Service
      → Wybierz Gmail (lub inny) → połącz swoje konto
      → Skopiuj "Service ID" i wklej poniżej jako EMAILJS_SERVICE_ID
   
   3. Stwórz Email Template:
      → Dashboard → Email Templates → Create New Template
      → Ustaw Subject np: "Nowe zapytanie z Apartamenty Idzak"
      → W treści wklej:
      
         Od: {{from_name}} ({{from_email}})
         Telefon: {{phone}}
         Apartament: {{apartment}}
         Przyjazd: {{checkin}}
         Wyjazd: {{checkout}}
         
         Wiadomość:
         {{message}}
      
      → Zapisz i skopiuj "Template ID" → wklej poniżej jako EMAILJS_TEMPLATE_ID
   
   4. Pobierz Public Key:
      → Dashboard → Account → General → Public Key
      → Wklej poniżej jako EMAILJS_PUBLIC_KEY
   
   5. Gotowe! Formularz będzie wysyłał maile na adres
      powiązany z Twoim kontem EmailJS.
   =================================================== */

const EMAILJS_SERVICE_ID  = 'service_71lebod';
const EMAILJS_TEMPLATE_ID = 'template_rtkvzhc';
const EMAILJS_PUBLIC_KEY  = '91QQOu6ISyG-rznYp';

// ← Wpisz tutaj swój adres e-mail na który mają przychodzić wiadomości z formularza
const OWNER_EMAIL = 'TWOJ_EMAIL@gmail.com';
