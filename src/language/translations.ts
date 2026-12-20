import type { Language } from '@/language/useLanguage'

const en = {
    nav: {
        about: 'About',
        skills: 'Skills',
        experience: 'Experience',
        contact: 'Contact',
        language: 'Language',
        lightMode: 'Switch to light mode',
        darkMode: 'Switch to dark mode',
    },
    hero: {
        badge: 'Available for B2B projects',
        title: 'Senior Java Developer',
        contact: 'Contact me',
        downloadCv: 'Download CV',
    },
    about: {
        title: 'About',
        loading: 'Loading…',
        failed: 'Could not load this section.',
        empty: 'No description yet.',
        stats: [
            { value: '5+ years', label: 'commercial experience' },
            { value: 'Banking', label: '& financial services' },
            { value: 'AWS', label: 'certified' },
        ],
    },
    skills: {
        title: 'Skills',
        loading: 'Loading…',
        failed: 'Could not load skills.',
        empty: 'No skills yet.',
    },
    experience: {
        title: 'Experience',
        loading: 'Loading…',
        failed: 'Could not load experience.',
        empty: 'No experience yet.',
        present: 'Present',
    },
    certificates: {
        title: 'Certifications',
        loading: 'Loading…',
        failed: 'Could not load certificates.',
        empty: 'No certificates yet.',
    },
    contact: {
        title: "Let's work together",
        email: 'Email',
        name: 'Name',
        surname: 'Surname',
        about: 'About',
        send: 'Send message',
        sending: 'Sending…',
        sent: 'Thank you! Your message has been sent.',
        duplicate: 'I have already received this message, so there is no need to send it again. Thank you!',
        limited: 'Thank you for your messages! To send another one, please try again later or contact me on LinkedIn.',
        blank: 'Please fill in all fields.',
        invalid: 'Please check your details: the name and surname may contain only letters, the email address must be valid, and the message cannot contain HTML tags.',
        failed: 'Something went wrong on our side. Please try again in a moment or contact me on LinkedIn.',
    },
    footer: 'Built with React + Spring Boot',
}

export type Translations = typeof en

// The type makes the build fail when a Polish text is missing.
const pl: Translations = {
    nav: {
        about: 'O mnie',
        skills: 'Umiejętności',
        experience: 'Doświadczenie',
        contact: 'Kontakt',
        language: 'Język',
        lightMode: 'Włącz jasny motyw',
        darkMode: 'Włącz ciemny motyw',
    },
    hero: {
        badge: 'Otwarta na projekty B2B',
        title: 'Senior Java Developer',
        contact: 'Napisz do mnie',
        downloadCv: 'Pobierz CV',
    },
    about: {
        title: 'O mnie',
        loading: 'Wczytywanie…',
        failed: 'Nie udało się wczytać tej sekcji.',
        empty: 'Brak opisu.',
        stats: [
            { value: '5+ lat', label: 'doświadczenia komercyjnego' },
            { value: 'Bankowość', label: 'i usługi finansowe' },
            { value: 'AWS', label: 'certyfikat' },
        ],
    },
    skills: {
        title: 'Umiejętności',
        loading: 'Wczytywanie…',
        failed: 'Nie udało się wczytać umiejętności.',
        empty: 'Brak umiejętności.',
    },
    experience: {
        title: 'Doświadczenie',
        loading: 'Wczytywanie…',
        failed: 'Nie udało się wczytać doświadczenia.',
        empty: 'Brak doświadczenia.',
        present: 'obecnie',
    },
    certificates: {
        title: 'Certyfikaty',
        loading: 'Wczytywanie…',
        failed: 'Nie udało się wczytać certyfikatów.',
        empty: 'Brak certyfikatów.',
    },
    contact: {
        title: 'Porozmawiajmy o współpracy',
        email: 'Email',
        name: 'Imię',
        surname: 'Nazwisko',
        about: 'W czym mogę pomóc?',
        send: 'Wyślij wiadomość',
        sending: 'Wysyłanie…',
        sent: 'Dziękuję! Wiadomość została wysłana.',
        duplicate: 'Ta wiadomość już do mnie dotarła, nie musisz wysyłać jej ponownie. Dziękuję!',
        limited: 'Dziękuję za wiadomości! Kolejną możesz wysłać później albo napisać do mnie na LinkedIn.',
        blank: 'Wypełnij wszystkie pola.',
        invalid: 'Sprawdź dane: imię i nazwisko mogą zawierać tylko litery, adres email musi być poprawny, a wiadomość nie może zawierać znaczników HTML.',
        failed: 'Coś poszło nie tak po naszej stronie. Spróbuj ponownie za chwilę albo napisz do mnie na LinkedIn.',
    },
    footer: 'Zbudowane w React + Spring Boot',
}

export const translations: Record<Language, Translations> = { en, pl }
