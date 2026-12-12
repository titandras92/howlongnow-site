// Polish pages. Same structure as the English home and how it works pages in src/content.js.
const S = (n) => `/img/play/pl/shot-0${n}.jpg`;
const ui = {
  code: "pl", hreflang: "pl", name: "Polski", hl: "pl",
  nav: { home: "Start", how: "Jak to działa", about: "O mnie (EN)" },
  foot: { get: "Pobierz How Long Now z Google Play", privacy: "Prywatność", terms: "Warunki", del: "Usuń swoje dane", contact: "Kontakt",
          made: "Autor:", indep: "to niezależna aplikacja, niezwiązana z Google.", updated: "Ostatnia aktualizacja" }
};
const pages = [
  {
    slug: "",
    searchTitle: "How Long Now: świadomy limit czasu w aplikacjach",
    description: "Zdecyduj, ile czasu, zanim otworzysz aplikację. Spokojny licznik odlicza i mówi, kiedy czas minie. Bez reklam, bez konta. Za darmo.",
    hero: {
      heading: "Zdecyduj, ile czasu, zanim otworzysz aplikację.",
      sub: "How Long Now pojawia się, gdy otwierasz wybraną aplikację, i pyta, ile czasu chcesz w niej spędzić. Spokojny licznik odlicza i mówi ci, kiedy czas minie. Czas przed ekranem, o którym decydujesz wcześniej, a nie liczba, którą czytasz potem.",
      cta: "Pobierz z Google Play"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "Ekran Ile teraz? z czasem od 5 do 30 minut i szybkim zerknięciem na 1 minutę", cap: "Wybierz czas, zanim wejdziesz." },
        { src: S(2), alt: "Cienki pasek licznika u góry, nad inną aplikacją", cap: "Spokojny pasek odlicza czas." },
        { src: S(3), alt: "Ekran końca czasu z przerwą, ekranem głównym lub jeszcze chwilą", cap: "Mówi ci, kiedy czas minie." }
      ]},
      { t: "h2", v: "Jak to działa" },
      { t: "p", v: "Wybierz aplikacje, z których chcesz korzystać bardziej świadomie. Gdy otworzysz jedną z nich, najpierw pojawi się How Long Now i zapyta, ile czasu chcesz tam spędzić. Pięć minut, pół godziny albo szybkie zerknięcie na minutę. Potem wchodzisz." },
      { t: "p", v: "Podczas korzystania z aplikacji cienki pasek u góry pokazuje, ile czasu zostało. Bez przerywania, bez kazań. Tylko limit, który sam ustawiłeś, zawsze na widoku. Gdy sesja się skończy, aplikacja pyta: zrobić przerwę, wrócić na ekran główny czy dodać jeszcze chwilę." },
      { t: "p", v: "Od drugiego tygodnia możesz, jeśli chcesz, dodać jeden krok: krótkie pytanie, dlaczego otwierasz aplikację. Nazwanie powodu często wystarczy, żeby go zmienić. Jeśli wolisz sam licznik, to też jest w porządku." },
      { t: "h2", v: "Dwa tryby" },
      { t: "ul", v: [
        "<strong>Tryb łagodny</strong> pyta, czy jesteś gotowy skończyć. Lekkie szturchnięcie, nie kara. Ty decydujesz.",
        "<strong>Tryb ścisły</strong> zamyka aplikację, gdy sesja się skończy, i zaczyna krótką przerwę, zanim będzie można wrócić. Ustalasz zasadę wcześniej, a aplikacja pilnuje, żebyś jej dotrzymał."
      ]},
      { t: "h2", v: "Patrz, jak minut ubywa" },
      { t: "shots", items: [
        { src: S(4), alt: "Ekran startowy z pierścieniem pokazującym 59 minut dzisiaj, według aplikacji", cap: "Twój dzień w skrócie, według aplikacji." },
        { src: S(5), alt: "Przegląd użycia porównujący dzienne użycie przed i po", cap: "Przed i po, w twoich aplikacjach." },
        { src: S(8), alt: "Widżet na ekran główny z dzisiejszym czasem w pierścieniu", cap: "Mały widżet na ekran główny." }
      ]},
      { t: "p", v: "Ekran startowy pokazuje dzisiejszy czas w wybranych aplikacjach, liczbę przerw i porównanie z wczoraj. Przegląd użycia porównuje twoją obecną średnią dzienną z miesiącem przed startem, żebyś widział, czy to naprawdę działa." },
      { t: "h2", v: "Czym się różni" },
      { t: "p", v: "Większość aplikacji do czasu przed ekranem pokazuje, co już zrobiłeś. How Long Now zmienia to, co zrobisz dalej. Bez punktów do zdobycia i bez poczucia winy. Tylko decyzja między impulsem a działaniem." },
      { t: "p", v: "To nie blokada. To nie cyfrowy detoks. To dla osób, które chcą spędzać mniej czasu z telefonem, nie dając się kontrolować czemuś innemu." },
      { t: "callout", v: "Bez reklam. Bez konta. Za darmo, nic do odblokowania." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now: jak działają przerwa i licznik czasu",
    description: "Jak działa How Long Now: wybór aplikacji, wybór czasu, spokojny licznik, koniec czasu, przerwy w trybie ścisłym i opcjonalne pytanie.",
    hero: {
      heading: "Cała droga, od początku do końca.",
      sub: "Kilka kroków, żaden nie trwa dłużej niż kilka sekund."
    },
    body: [
      { t: "h2", v: "1. Wybierasz aplikacje" },
      { t: "p", v: "Nic nie jest śledzone, dopóki nie wybierzesz. Konfiguracja proponuje aplikacje, których używasz najczęściej, a ty wybierasz te, które zasługują na pauzę. Zwykle to te dwie lub trzy, które otwierasz bez decyzji." },
      { t: "h2", v: "2. Wybierasz, ile czasu" },
      { t: "shot", src: S(1), alt: "Ekran Ile teraz? z opcjami od 5 do 30 minut, porównaniem z wczoraj i szybkim zerknięciem" },
      { t: "p", v: "Gdy otwierasz jedną z tych aplikacji, How Long Now jest pierwszy. Wybierz od pięciu do trzydziestu minut, póki myślisz jasno, a nie godzinę później. Chcesz tylko coś sprawdzić? Szybkie zerknięcie na minutę kończy się samo, gdy wyjdziesz z aplikacji." },
      { t: "h2", v: "3. Spokojny licznik" },
      { t: "shot", src: S(2), alt: "Cienki pasek sesji u góry, nad inną aplikacją" },
      { t: "p", v: "Podczas korzystania z aplikacji cienki pasek u góry pokazuje, ile czasu zostało. Dotknij go w dowolnej chwili, żeby skończyć wcześniej." },
      { t: "h2", v: "4. Czas minął" },
      { t: "shot", src: S(3), alt: "Ekran końca czasu z dzisiejszymi minutami i trzema opcjami" },
      { t: "p", v: "Gdy czas minie, aplikacja pyta. Pokazuje, ile czasu spędziłeś już dzisiaj, i jeśli go podałeś, powód otwarcia aplikacji. Wtedy wybierasz: przerwę, ekran główny albo jeszcze chwilę. Dodanie czasu więcej niż raz dziennie wiąże się z krótkim czekaniem, żeby był to wybór, a nie odruch." },
      { t: "h2", v: "5. Tryb ścisły, dla twardego końca" },
      { t: "shot", src: S(6), alt: "Ekran Zrób przerwę z odliczaniem i długością przerwy" },
      { t: "p", v: "W trybie łagodnym aplikacja pyta, czy jesteś gotowy skończyć. W trybie ścisłym zamyka aplikację i zaczyna krótką przerwę, zanim będzie można wrócić. Długość wybierasz sam: trzy, pięć, dziesięć lub piętnaście minut." },
      { t: "h2", v: "6. Zapytaj siebie dlaczego, jeśli chcesz" },
      { t: "shot", src: S(7), alt: "Ekran Dlaczego otwierasz aplikację? z powodami jak nuda, stres, nawyk, praca i kontakt" },
      { t: "p", v: "W pierwszym tygodniu jest tylko licznik. Od drugiego możesz dodać przed nim krótkie pytanie: dlaczego otwierasz tę aplikację? Nuda, stres, nawyk, praca, kontakt albo twój własny powód. To zajmuje sekundę, a przeczytanie \"nuda\" cztery razy w ciągu dnia działa inaczej niż \"2 godz. 14 min\". Włączysz lub wyłączysz to w Ustawieniach." },
      { t: "h2", v: "Dopasowane do twojego dnia" },
      { t: "ul", v: [
        "<strong>Jeden licznik dla wszystkich aplikacji.</strong> Jedna wspólna sesja dla wszystkich śledzonych aplikacji zamiast licznika dla każdej z osobna.",
        "<strong>Kiedy zaczyna się twój dzień.</strong> Jeśli chodzisz spać późno, pozostały czas może się odnawiać o 2, 3, 4 lub 5 zamiast o północy.",
        "<strong>Zapamiętany czas.</strong> Każda aplikacja zaczyna od czasu, który wybrałeś ostatnio."
      ]},
      { t: "h2", v: "Zobacz wzorzec" },
      { t: "shot", src: S(5), alt: "Przegląd użycia z wykresem tygodnia, porównaniem przed i po oraz dotrzymanymi dniami" },
      { t: "p", v: "Przegląd użycia pokazuje twój tydzień lub miesiąc, porównuje średnią dzienną z 30 dniami przed startem i liczy dni, w których zmieściłeś się w ustawionym czasie. Wszystko jest liczone na twoim telefonie." }
    ]
  }
];
module.exports = { ui, pages };
