# Arena bez granic

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22.11.2026

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilna (2.2.0). Opcjonalne szyfrowanie kluczy API hasłem oraz demonstracyjne zestawy promptów są nowością; szyfrowanie **nie zostało zaudytowane przez stronę trzecią**.

**Offline:** częściowo. Interfejs ładuje się offline po pierwszej wizycie, a modele demonstracyjne i silniki w przeglądarce działają bez sieci; modele w chmurze i serwery lokalne wymagają połączenia.

Ślepe pojedynki modeli sztucznej inteligencji z lokalnym rankingiem Elo — w jednym pliku HTML.

**Działająca aplikacja:** https://chiuta.github.io/ARENA/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

ARENA to aplikacja w jednym pliku (`index.html`, czysty JavaScript), w której porównujesz dwa modele językowe, nie wiedząc, który jest który: wysyłasz ten sam prompt do dwóch anonimowych „zawodników”, głosujesz na lepszą odpowiedź, a następnie aplikacja pokazuje, kim byli, i aktualizuje ranking Elo. Modelami mogą być usługi w chmurze (z twoim kluczem API), serwery lokalne lub silniki w przeglądarce; są też modele demonstracyjne, które działają bez żadnego klucza.

## Funkcje

- **Ewaluacja (2.0):** zestawy promptów (jeden wiersz = jeden prompt, opcjonalnie `kategoria | prompt`), kolejne sesje ślepych pojedynków, ranking Elo według kategorii (przeliczany z historii) oraz eksportowalny raport JSON (bez kluczy API, bez tekstów promptów). Wszystko lokalnie.
- Cztery karty: **Pojedynek**, **Porównanie**, **Ranking**, **Ustawienia**.
- Ślepy pojedynek: przyciski „A jest lepszy”, „B jest lepszy”, „Remis”, „Oba złe”; po głosowaniu modele zostają ujawnione.
- Porównanie: sam wybierasz dwóch zawodników, bez głosu i bez Elo.
- Lokalny ranking Elo (zaczyna od 1000, K=32; remis i „oba złe” liczą się jako remis), z przyciskiem „Zresetuj ranking”.
- Ustawienia: dodawanie/edycja/usuwanie modeli (nazwa, dostawca, ID modelu, Base URL, klucz API), przycisk „Test”, „Przetestuj wszystkie aktywne modele”.
- Typy dostawców: kompatybilne z OpenAI, Anthropic, Ollama (lokalnie), Pollinations (opcjonalny klucz), WebLLM (WebGPU), AI wbudowana w przeglądarkę (Gemini Nano), Transformers.js oraz modele demonstracyjne.
- Katalog AI możliwych do zintegrowania (z datą 29 lipca 2026, 176 pozycji, 65 dostawców, policzonych z katalogu w kodzie 2 listopada 2026; dane katalogu z datą 29 lipca 2026), z filtrami, „+ Dodaj wszystkie” i „⟳” do synchronizacji listy modeli od dostawcy.
- „Eksportuj wszystko (JSON)”, „Importuj”, „Usuń wszystko”.
- Skróty klawiszowe: `1` / `2` / `3` / `4` głosują (A, B, remis, oba złe), gdy nie jesteś w polu tekstowym; `Ctrl`/`Cmd`+`Enter` w polu tekstowym uruchamia pojedynek lub porównanie.
- „Eksportuj ranking (CSV)” (na karcie Ranking): plik generowany lokalnie; nazwy zaczynające się od `=`, `+`, `-`, `@` są neutralizowane.
- Opcja w Ustawieniach: „Przechowuj klucze API tylko w sesji” — klucze nie są już zapisywane w `localStorage` (pozostają w `sessionStorage` i znikają po zamknięciu karty).
- Interfejs w 8 językach (przełącznik RO / EN / FR / IT / ES / PT / DE / HU w nagłówku; zawodnicy demonstracyjni odpowiadają w wybranym języku; notatki do grup w katalogu AI pozostają po rumuńsku).

## Instrukcja obsługi

1. Otwórz kartę **Ustawienia** i dodaj co najmniej dwóch aktywnych zawodników: naciśnij „+ Dodaj model”, wypełnij dostawcę, ID modelu, Base URL i klucz API, a następnie „Zapisz”. Możesz też użyć modeli demonstracyjnych, bez klucza.
2. Naciśnij „Test”, aby sprawdzić model, lub „⚡ Przetestuj wszystkie aktywne modele” (uwaga: każdy test zużywa jedno wywołanie z limitu dostawcy; aplikacja prosi o potwierdzenie).
3. Przejdź do karty **Pojedynek**, wpisz pytanie lub zadanie i naciśnij „Rozpocznij pojedynek”. „Stop” przerywa generowanie.
4. Przeczytaj obie odpowiedzi (A i B) i zagłosuj. Następnie zobaczysz tożsamość modeli i wynik; „Nowy pojedynek” rozpoczyna kolejny.
5. Karta **Porównanie**: wybierz ręcznie dwóch zawodników i naciśnij „Porównaj”, aby uzyskać bezpośrednie porównanie bez punktacji.
6. Karta **Ranking**: zobacz wynik Elo, liczbę pojedynków oraz zwycięstwa/remisy/porażki; „Zresetuj ranking” go opróżnia.
7. Kopia zapasowa: w **Ustawienia → Twoje dane** „Eksportuj wszystko (JSON)” zapisuje modele, klucze i ranking; „Importuj” wczytuje je ponownie. Wyeksportowany plik zawiera klucze API, przechowuj go bezpiecznie.
8. Język zmieniasz przełącznikiem w nagłówku.

## Prywatność i sieć

- **Pamięć lokalna:** wszystkie dane (modele, klucze API, ranking, historia) są zapisywane w `localStorage` pod kluczem `arena-ff-v1`. Klucze API można przechowywać osobno, tylko w `sessionStorage`, z poziomu Ustawień. Jeśli `localStorage` jest niedostępne, dane giną po zamknięciu strony.
- **Sieć:** aplikacja nie ma własnego serwera i nie wysyła telemetrii. Żądania czatu trafiają bezpośrednio z przeglądarki do skonfigurowanego przez ciebie dostawcy (na przykład `api.openai.com`, `api.anthropic.com`, `gen.pollinations.ai`, `router.huggingface.co`, lokalny serwer `localhost` itd.), z twoim kluczem.
- **CDN:** tylko jeśli wybierzesz silniki w przeglądarce, moduły są ładowane z `vendor/` tego samego źródła (`@mlc-ai/web-llm@0.2.84`, `@huggingface/transformers@4.2.0`, bez CDN); następnie pobierana jest biblioteka modeli WebLLM (`.wasm`, przypięty commit `binary-mlc-llm-libs`, weryfikowany przez SHA-256 SRI) lub `.wasm` ONNX Runtime (przypięty adres URL jsDelivr, weryfikowany SHA-256, odrzucany przy niezgodności) oraz wagi modelu (np. z Hugging Face, bez przypiętego skrótu).
- **Modele w chmurze domyślnie wyłączone:** modele z katalogu, które nie wymagają klucza (Kilo Gateway, `api.kilo.ai`: Kilo Auto, GLM-5, MiniMax M2.5, StepFun Step 3.5 Flash), są dodawane do listy, ale **wyłączone**; ich włączenie (przełącznik w **Ustawieniach**) wymaga wyraźnego potwierdzenia i dopiero wtedy pojedynek może wysłać im prompt. Przy pierwszym uruchomieniu po tej wersji modele tego rodzaju pozostawione jako aktywne z poprzedniej wersji są jednorazowo wyłączane. Bez zgody aktywne są tylko modele demonstracyjne (offline).
- **Klucze API:** domyślnie są przechowywane jawnym tekstem w `localStorage` (`arena-ff-v1`); z opcją „tylko sesja” (Ustawienia → Twoje dane) są przechowywane wyłącznie w `sessionStorage` (`arena-ff-v1-keys`) i nie są zapisywane na dysku, a przy „Eksportuj wszystko” aplikacja pyta, czy dołączyć klucze (Anuluj = eksport bez kluczy). Każdy, kto ma dostęp do profilu przeglądarki lub uruchomi skrypt w tym źródle, może je odczytać.
- Linki w katalogu (dokumentacja, konsole kluczy) otwierają się tylko po kliknięciu.
- Modele demonstracyjne nie wykonują żadnych wywołań sieciowych.

- **CSP:** strona ma politykę CSP: skrypty tylko inline, według skrótu SHA-256 (bez `'unsafe-inline'`), plus `'self'` (silniki w przeglądarce pochodzą z `vendor/`), połączenia `https:`/`http:`/`ws:` (adresy bazowe dostawców konfiguruje użytkownik, więc nie można ich wyliczyć), brak obiektów, `base`/`form` zablokowane.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce. Modele demonstracyjne działają w pełni offline. Dostawcy w chmurze, import silników WebLLM/Transformers.js i synchronizacja katalogu wymagają internetu; Ollama lub inny serwer lokalny działa w sieci lokalnej, jeśli serwer akceptuje wywołania z przeglądarki (CORS).

## Szyfrowanie kluczy API hasłem (od 2.1.0, opcjonalne)

W **Ustawienia → Twoje dane** znajduje się karta „Ochrona hasłem”. **Domyślnie wyłączona**: klucze działają jak dotąd (zwykły `localStorage` lub `sessionStorage` z opcją „tylko sesja”).

- Po włączeniu klucze wszystkich modeli są szyfrowane algorytmem **AES-256-GCM**, kluczem wyprowadzonym z twojego hasła za pomocą **PBKDF2-SHA256, 600 000 iteracji i losowej 16-bajtowej soli**, i zapisywane jako jedna koperta w `arena-ff-v1-vault`. `arena-ff-v1` nie zawiera wtedy żadnych kluczy, a kopia w `sessionStorage` jest usuwana. Stare kopie są zastępowane dopiero po tym, jak koperta zostanie ponownie odczytana i pomyślnie odszyfrowana (migracja bez strat). „Wyłącz ochronę” przywraca klucze po potwierdzeniu hasła.
- Aplikacja prosi o hasło przy otwarciu (możesz zamknąć okno i odblokować później w Ustawieniach). Odblokowane klucze istnieją tylko w pamięci; „Zablokuj teraz” je porzuca. „Usuń wszystkie dane” usuwa także sejf. Niezaszyfrowana kopia zapasowa zestawu (kit) nigdy nie zawiera sejfu.
- **Szczere ograniczenia:** komponent jest mały i **nie został zaudytowany przez stronę trzecią**; hasła nie da się odzyskać (jeśli je zapomnisz, wprowadź klucze ponownie); nie chroni przed złośliwym skryptem lub rozszerzeniem działającym na stronie, gdy klucze są odblokowane; krótkie hasło można odgadnąć offline. Jeśli przy eksporcie zaznaczysz „Dołącz klucze API”, klucze opuszczą sejf jawnym tekstem w tym pliku: twój wybór i twoja odpowiedzialność. Tekst karty istnieje po rumuńsku i angielsku (inne języki wracają do angielskiego).
- Testy: `node tests/keyvault-core.test.mjs` i `node tests/keyvault-ui.test.mjs`.
- Języki: karta i okna dialogowe są dostępne we wszystkich 8 językach interfejsu (RO i EN pisane ręcznie; FR/IT/ES/PT/DE/HU to **tłumaczenia maszynowe, niezweryfikowane przez native speakerów**). Test: `node tests/keyvault-i18n.test.mjs`.

## Demonstracyjne zestawy promptów po rumuńsku (od 2.1.0)

Na karcie **Ewaluacja** „Dodaj zestawy demonstracyjne (RO)” kopiuje do twojej listy trzy zestawy ze stałymi ID (`demo-ro-1`, `demo-ro-2`, `demo-ro-3`), aby różne osoby (lub ty, w różnych terminach) mogły porównywać modele na **tych samych promptach**:

| ID | Zawartość (po 10 promptów, każdy z kategorią) |
|---|---|
| `demo-ro-1` | Wiedza i rozumowanie: geografia, historia, nauka, logika, matematyka, kultura, zdrowie, niepewność (pytanie-pułapka), etyka, przeliczanie jednostek |
| `demo-ro-2` | Pisanie i język rumuński: korekta, streszczenie, e-mail, wers, tłumaczenie, ton, gramatyka, przysłowie, tytuły, ograniczenie |
| `demo-ro-3` | Kod, dane i instrukcje: Python, SQL, regex, ścisły JSON, ponumerowane kroki, arytmetyka, prawdopodobieństwo, debugowanie, bezpieczeństwo |

**To zestawy demonstracyjne**: krótkie, pisane ręcznie, nie jest to statystycznie zwalidowany benchmark. Są kopiowane, więc możesz je edytować lub usuwać; przycisk „Eksportuj raport (JSON)” na karcie Ewaluacja zapisuje zestaw i wyniki. Dla powtarzalności zachowaj te same wersje modeli, te same zestawy i, tam gdzie dostawca na to pozwala, tę samą temperaturę: aplikacja nie kontroluje losowości modeli.

## Nowe funkcje (v1.1.0)

- **Czytanie odpowiedzi na głos** (przyciski „Słuchaj A” / „Słuchaj B” / „Stop”, pod pojedynkiem i pod porównaniem; FFF.tts): używa głosu systemowego, a tekst nie opuszcza przeglądarki. Jeśli przeglądarka nie ma syntezatora, pojawia się komunikat, a nie błąd.
- **Eksport pojedynku / porównania jako Markdown** („Eksport (.md)”): pytanie i dwie odpowiedzi. Przed głosowaniem pojedynek pozostaje ślepy: plik nie zawiera nazw modeli i mówi o tym; po głosowaniu nazwy są dołączone.
- **Etykieta przejrzystości i kopia `.fff.json`** (wspólny zestaw: core, label, bundle, tts): kliknij `v 1.1.0 · 2026-10-14`. **Uwaga:** kopia zawiera także klucze API zapisane w `localStorage`; użyj „Zaszyfruj hasłem” lub istniejącej opcji „Przechowuj klucze API tylko w sesji”.
- Naprawiono: kontrast czerwonego koloru ujemnego wyniku w nagłówkach paneli (axe-core color-contrast).
- Nowe teksty są w ro, en, fr, it, es, pt, hu, de; tłumaczenia fr/it/es/pt/hu/de są automatyczne i niezweryfikowane przez native speakerów (dotychczasowy interfejs pozostaje ro/en/fr).
- Testy: `tests/fff-r8.test.mjs` (zablokowana sieć, 1280 i 360 px, axe 0 naruszeń, pojedynek z modelami demonstracyjnymi).

## Historia / Dziennik zmian

### 1.3.9 — 2026-10-23

- Dostępność: na ekranach dotykowych (`pointer:coarse`) przyciski języka, kart, sugestii, mini i chip, pola wyboru (select) i pola wyszukiwania mają co najmniej 44 px; przełączniki modeli otrzymują obszar dotyku 44 px. Bez zmian na komputerze stacjonarnym.

### 1.3.6 — 2026-10-22
- Silniki w przeglądarce nie zależą już od CDN: WebLLM 0.2.84 i Transformers.js 4.2.0 (z loaderami ONNX Runtime) znajdują się w `vendor/`. Biblioteki modeli WebLLM (`.wasm`) pochodzą z przypiętego commitu `binary-mlc-llm-libs` i są weryfikowane przez SHA-256 SRI; `.wasm` ONNX Runtime jest weryfikowany SHA-256 przed użyciem (odrzucany przy niezgodności). CSP usuwa `esm.run` i `cdn.jsdelivr.net` z `script-src`.
- Strona nie jest już pojedynczym plikiem, gdy używasz tych silników (silniki są w `vendor/`, +6,4 MB). Nowy `NOTICE.md`.

### 1.3.5 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.3.2 — 2026-10-22
- Informacja o prywatności modeli w chmurze (Ustawienia i Pojedynek) jest teraz wyświetlana tylko w bieżącym języku interfejsu zamiast dwujęzycznego tekstu rumuński · angielski, przetłumaczona na fr, it, es, pt, de i hu.

### 1.3.1 — 2026-10-22
- Katalog dostawców w Ustawieniach (nazwy grup, notatki do dostawców, etykiety modeli, opcje dostawców i kody błędów) jest teraz przetłumaczony na wszystkie osiem języków zamiast pozostawać po rumuńsku.

### 1.2.0 — 2026-10-18
- Bezpieczeństwo: eksport z Ustawień NIE ZAWIERA już kluczy API, chyba że zaznaczysz „Dołącz klucze API…” i potwierdzisz; niezaszyfrowana kopia zapasowa z zestawu (1.1.0) opróżnia klucze (zaszyfrowana hasłem je zachowuje). Przywrócenie niezaszyfrowanej kopii nie przywraca już kluczy: wprowadza się je ponownie ręcznie.

### 1.1.0 — 2026-10-14
- Nowość: czytanie odpowiedzi na głos, eksport pojedynku/porównania do Markdown, etykieta przejrzystości i kopia `.fff.json` (wspólny zestaw); poprawiony kontrast.

### 12 października 2026 (v1.0.0)
- 1.3.3 — 2026-10-22: Sześć okien window.confirm (reset, usunięcie modelu, zgoda na chmurę, eksport kluczy, wyczyszczenie danych, test zbiorczy) zastąpiono oknami dialogowymi na stronie; komunikat o nieprawidłowym imporcie JSON został przetłumaczony; minimalny rozmiar tekstu 12 px.

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji

### 11 października 2026 (trzeci wpis)
- Interfejs po francusku (≈110 tekstów, w tym zawodnicy demonstracyjni i notatka w katalogu), obok rumuńskiego i angielskiego.
- Naprawiono: tekst poprzedniego powiadomienia (toast) pozostawał w obszarze `aria-live` po jego zniknięciu; zapisanie modelu bez nazwy wyświetla teraz komunikat i oznacza pole `aria-invalid` (wcześniej nie działo się nic widocznego).

### 11 października 2026 (drugi wpis)
- Bezpieczeństwo: CSP z `script-src` według skrótu (bez `'unsafe-inline'`); opcja „klucze API tylko w sesji”.
- Skróty klawiszowe do głosowania i uruchamiania, eksport rankingu do CSV; nowe teksty po rumuńsku i angielsku.

### 11 października 2026
- Dostępność: dodano nagłówek `h1`, przełącznik języka jako opisana nawigacja <nav> (axe: 0 naruszeń).
- Odpowiedzi demonstracyjne mają teraz widoczną notatkę, że są generowane z szablonu stylu, a nie przez prawdziwy model.
- Katalog AI: notatka w aplikacji (RO/EN) podaje, że ostatnia weryfikacja miała miejsce 29 lipca 2026 i że nie została ponownie zweryfikowana 11 października 2026.
- Dodano CSP (skrypty tylko inline + esm.run/cdn.jsdelivr.net; brak obiektów).

## Licencja

MIT dla kodu i struktury aplikacji — zob. plik `LICENSE`. Wszelkie biblioteki stron trzecich zawarte w pliku zachowują własne licencje.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf.

## Podsumowanie

ARENA to aplikacja HTML w jednym pliku do ślepych pojedynków modeli sztucznej inteligencji twarzą w twarz z lokalnym rankingiem Elo. Modelami mogą być API w chmurze (twój własny klucz), serwery lokalne (np. Ollama) lub silniki w przeglądarce; modele demonstracyjne działają offline. Dane pozostają w localStorage (`arena-ff-v1`); żądania trafiają bezpośrednio z przeglądarki do skonfigurowanego przez ciebie dostawcy. Interfejs w 8 językach. Licencja: MIT (zob. LICENSE).

Audyt: 2026-10-10 (runda 2: 2026-10-11, modele w chmurze domyślnie wyłączone, eksport z kluczami/bez kluczy) — zweryfikowano kod (żądania sieciowe, sanityzacja importowanego stanu, renderowanie odpowiedzi przez textContent), dostępność (axe: kontrast poprawiony) i działanie (pojedynek z modelami demonstracyjnymi, karty). Silniki w przeglądarce (WebLLM/Transformers.js) są opcjonalne i ładowane z `vendor/` tylko na żądanie.
