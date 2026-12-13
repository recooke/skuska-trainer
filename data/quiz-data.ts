import { QuizData } from "@/types/quiz";

export const quizData: QuizData = {
  guaranteed: {
    title: "UI – Testy z minulého roka",
    description: "",
    questions: [
      {
        id: 1,
        type: "single",
        text: "Ktorý z nasledujúcich profilov má NAJVYŠŠIU PRAVDEPODOBNOSŤ, že prežije, podľa rozhodovacieho stromu? (Pohlavie: 0 = muž, 1 = žena)",
        image: "/images/question1.png",
        options: [
          { id: "a", text: "Muž starší ako 6.5 roka" },
          { id: "b", text: "Muž v 3. triede" },
          { id: "c", text: "Muž v 1. triede" },
          { id: "d", text: "Žena v 3. triede" },
          { id: "e", text: "Žena v 1. triede" },
        ],
        correctAnswers: ["e"],
        explanation:
          "Podľa rozhodovacieho stromu majú ženy v 1. triede najvyššiu pravdepodobnosť prežitia.",
      },
      {
        id: 2,
        type: "single",
        text: "Aký je hlavný predpoklad Naivného Bayesovho klasifikátora?",
        options: [
          {
            id: "a",
            text: "Predpokladá, že každá trieda má rovnakú pravdepodobnosť",
          },
          { id: "b", text: "Predpokladá, že všetky atribúty sú silne závislé" },
          {
            id: "c",
            text: "Predpokladá, že model nepotrebuje žiadne trénovanie",
          },
          {
            id: "d",
            text: "Predpokladá, že všetky vstupné atribúty (vlastnosti) sú na sebe nezávislé",
          },
        ],
        correctAnswers: ["d"],
        explanation:
          "Naivný Bayesov klasifikátor predpokladá nezávislosť vstupných atribútov, čo výrazne zjednodušuje výpočet pravdepodobností.",
      },
      {
        id: 3,
        type: "single",
        text: "Vypočítajte hodnotu RSS (Residual Sum of Squares) pre funkciu f(x) a tréningové príklady na obrázku.",
        image: "/images/question2.png",
        options: [
          { id: "a", text: "2" },
          { id: "b", text: "4" },
          { id: "c", text: "6" },
          { id: "d", text: "8" },
        ],
        correctAnswers: ["c"],
        explanation:
          "Z grafu vidíme, že f(x) ≈ x. Skutočné hodnoty sú (1,2), (2,3), (3,1). Predikcie sú (1,1), (2,2), (3,3). Reziduá: (2-1)^2=1, (3-2)^2=1, (1-3)^2=4. Súčet RSS = 1 + 1 + 4 = 6.",
      },
      {
        id: 4,
        type: "single",
        text: "Máme nasledujúci kód, ktorý vykonáva rozdelenie dátového súboru veľkosti 200 príkladov na dve množiny v rámci knižnice validácie:",
        codeLanguage: "python",
        codeSnippet:
          "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=80)",
        textAfterImage:
          "Koľko príkladov bude obsahovať tréningová a koľko testovacia množina?",
        options: [
          {
            id: "a",
            text: "Tréningová množina 80 príkladov a testovacia 20 príkladov",
          },
          {
            id: "b",
            text: "Tréningová množina 70 príkladov a testovacia 30 príkladov",
          },
          {
            id: "c",
            text: "Tréningová množina 120 príkladov a testovacia 80 príkladov",
          },
          {
            id: "d",
            text: "Tréningová množina 100 príkladov a testovacia 100 príkladov",
          },
          {
            id: "e",
            text: "Tréningová množina 140 príkladov a testovacia 60 príkladov",
          },
        ],
        correctAnswers: ["e"],
        explanation:
          "Parameter test_size=0.3 znamená, že 30 % dát ide do testovacej množiny. Z 200 príkladov je to 60 testovacích a 140 tréningových.",
      },
      {
        id: 5,
        type: "single",
        text: "",
        textBeforeTable:
          'Vlastnosti ("bohatý", "pekný") posledných štyroch priateľov Gertrúdy sú zaznamenané v jednoduchej dátovej matici. Vlastnosť alebo „vzťah“ udáva, či Gertrúda ostala s daným priateľom viac ako 1 mesiac, t. j. zaznamenáva dlhodobé vzťahy.',
        table: {
          headers: ["id", "bohatý", "pekný", "vzťah"],
          rows: [
            ["1", "nie", "nie", "áno"],
            ["2", "nie", "áno", "nie"],
            ["3", "áno", "nie", "nie"],
            ["4", "áno", "áno", "áno"],
          ],
        },
        textAfterTable:
          "Chceme vytvoriť model rozhodovacieho stromu, ktorý bude na základe zadaných vlastností „bohatý“ a „pekný“ predikovať, či Gertrúda ostáva v dlhodobom vzťahu. Teda budeme modelovať charakteristiku vzťah.\n\nKtorá vlastnosť („bohatý“ alebo „pekný“) bude vybraná ako prvá pre tvorbu takéhoto rozhodovacieho stromu? Teda, ktorá z týchto dvoch vlastností bude informatívne vhodnejšia na rozdelenie dát (výber rozdeľovacej vlastnosti)?",
        options: [
          { id: "a", text: "pekný" },
          { id: "b", text: "bohatý" },
          {
            id: "c",
            text: "obe vlastnosti sú rovnako vhodné, teda je pravdepodobné, že výber prebehne náhodne",
          },
        ],
        correctAnswers: ["c"],
        explanation:
          "Rozdelenie podľa vlastnosti „bohatý“ aj podľa vlastnosti „pekný“ dá v oboch vetvách rovnaké rozloženie tried. Informačný zisk je preto rovnaký, takže ani jedna z týchto vlastností nie je lepšia než druhá.",
      },
      {
        id: 6,
        type: "single",
        text: "Čo inšpirovalo vznik Turingovho testu?",
        options: [
          { id: "a", text: "Imitácia hry rozlišujúcej ľudí podľa pohlavia" },
          { id: "b", text: "Vynález prvého programovateľného počítača" },
          { id: "c", text: "Nárast algoritmov strojového učenia" },
          {
            id: "d",
            text: "Vývoj systémov na spracovanie prirodzeného jazyka",
          },
        ],
        correctAnswers: ["a"],
        explanation:
          "Turingov test bol inšpirovaný tzv. „imitačnou hrou“, kde sa účastníci snažili rozlíšiť medzi človekom a iným účastníkom na základe odpovedí.",
      },
      {
        id: 7,
        type: "single",
        text: "V spracovaní prirodzeného jazyka (NLP) sa rozkladanie textu na menšie, významové jednotky ako slová alebo vety nazýva:",
        options: [
          { id: "a", text: "Rozpoznávanie pomenovaných entít" },
          { id: "b", text: "Klasifikácia sentimentu" },
          { id: "c", text: "Oznacovanie slovnych druhov (POS tagging)" },
          { id: "d", text: "Tokenizácia" },
        ],
        correctAnswers: ["d"],
        explanation:
          "Tokenizácia je proces rozdelenia textu na menšie jednotky (tokeny), ako sú slová alebo vety.",
      },
      {
        id: 8,
        type: "multiple",
        text: "Ktorá úloha (z uvedených) je považovaná za náročnú pre roboty, ale jednoduchú pre ľudí?",
        options: [
          { id: "a", text: "Zdvihnutie a premiestnenie predmetov na stole" },
          { id: "b", text: "Prehľadávanie databáz" },
          { id: "c", text: "Hranie šachu" },
          { id: "d", text: "Riešenie matematických rovníc" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Pre roboty sú fyzické úlohy ako manipulácia s objektmi náročné, zatiaľ čo pre ľudí sú prirodzené. Naopak, úlohy ako šach alebo výpočty sú pre počítače jednoduchšie.",
      },
      {
        id: 9,
        type: "multiple",
        text: "Ako sa nazýva stratégia, ktorá využíva hĺbkové vyhľadávanie s postupným zvyšovaním limitu hĺbky pri každej iterácii?",
        options: [
          { id: "a", text: "Simulované žíhanie (Simulated annealing)" },
          {
            id: "b",
            text: "Iteratívne prehľadávanie do hĺbky (Iterative deepening search)",
          },
          {
            id: "c",
            text: "Hĺbkové vyhľadávanie s obmedzením (Bounded depth-first search)",
          },
          { id: "d", text: "Obojsmerné vyhľadávanie (Bidirectional search)" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Iteratívne prehľadávanie do hĺbky opakovane vykonáva DFS s postupne rastúcim limitom hĺbky, čím kombinuje výhody BFS a DFS.",
      },
      {
        id: 10,
        type: "single",
        text: 'Pri "Uniform-cost search" hľadáme najkratšiu cestu, t.j. vyhodnocovanie uzlov predstavuje aktuálnu dĺžku cesty z mesta A. Ak pri prehľadávaní máme nasledovný stav vývoja vyhľadávacieho stromu:',
        image: "/images/question3.png",
        textAfterImage:
          "Ktorý uzol bude stratégia rozvíjať v nasledujúcom (štvrtom) kroku?",
        options: [
          { id: "a", text: "Uzol B" },
          { id: "b", text: "Uzol D" },
          {
            id: "c",
            text: "Stratégia skončí a žiaden ďalší uzol sa nebude rozvíjať",
          },
          { id: "d", text: "Uzol E" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Uniform-cost search vždy rozvíja uzol s najmenšími doterajšími nákladmi (najnižšou hodnotou cesty). V danom stave má najnižšiu hodnotu uzol B.",
      },
      {
        id: 11,
        type: "multiple",
        text: "Čo je v umelej inteligencii pravidlový (rule-based) systém?",
        options: [
          { id: "a", text: "Typ genetického algoritmu na optimalizáciu" },
          { id: "b", text: "Sieť uzlov a hrán reprezentujúcich koncepty" },
          {
            id: "c",
            text: "Systém navrhnutý na spracovanie a analýzu veľkých obrázkov",
          },
          {
            id: "d",
            text: "Systém používajúci pravidlá „ak – potom“ na odvodenie záverov",
          },
        ],
        correctAnswers: ["d"],
        explanation:
          "Pravidlový systém využíva množinu pravidiel typu „ak – potom“ (if–then) na inferenciu a rozhodovanie.",
      },
      {
        id: 12,
        type: "single",
        text: "Model učenia s učiteľom dosahuje vysokú presnosť na tréningovej množine, ale nízku presnosť na testovacej. Ako sa nazýva tento jav?",
        options: [
          { id: "a", text: "Generalizácia" },
          { id: "b", text: "Preučenie (Overfitting)" },
          { id: "c", text: "Regularizácia" },
          { id: "d", text: "Nedotrénovanie (Underfitting)" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Preučenie (overfitting) nastáva, keď sa model príliš prispôsobí tréningovým dátam a nedokáže dobre generalizovať na nové (testovacie) dáta.",
      },
      {
        id: 13,
        type: "multiple",
        text: "Čo robí binarizácia s obrazom v rámci rozpoznávania textu?",
        options: [
          {
            id: "a",
            text: "Vytvára binárny obraz s rozlíšenými oblasťami textu a pozadia",
          },
          {
            id: "b",
            text: "Konvertuje text do odtieňov sivej pre jednoduchšie spracovanie",
          },
          {
            id: "c",
            text: "Segmentuje text na jednotlivé písmená pre klasifikáciu",
          },
          {
            id: "d",
            text: "Zarovnáva text horizontálne pre optické rozpoznanie",
          },
        ],
        correctAnswers: ["a"],
        explanation:
          "Binarizácia prevádza obraz na čiernobiely (binárny), čím oddeľuje text od pozadia a uľahčuje ďalšie spracovanie v OCR.",
      },
      {
        id: 14,
        type: "multiple",
        text: "Aký je dôvod tréningovej množiny v učení s učiteľom (supervised learning)?",
        options: [
          { id: "a", text: "Zoskupovať údaje do významových skupín" },
          { id: "b", text: "Zvýšiť výpočtovú efektivitu algoritmu" },
          {
            id: "c",
            text: "Poskytnúť príklady (spolu s target premennou), z ktorých sa model učí",
          },
          { id: "d", text: "Testovať presnosť modelu" },
        ],
        correctAnswers: ["c"],
        explanation:
          "Tréningová množina obsahuje vstupy aj správne výstupy (labely), na základe ktorých sa model učí vzťahy medzi nimi.",
      },
      {
        id: 15,
        type: "multiple",
        text: "Aký je hlavný cieľ lineárnej regresie?",
        options: [
          { id: "a", text: "Znižovať dimenzionalitu dát" },
          { id: "b", text: "Zhlukovať dáta do podobných skupín" },
          {
            id: "c",
            text: "Modelovať vzťah medzi nezávislými premennými a spojitou závislou premennou",
          },
          { id: "d", text: "Klasifikovať dáta do preddefinovaných kategórií" },
        ],
        correctAnswers: ["c"],
        explanation:
          "Lineárna regresia sa používa na modelovanie vzťahu medzi vstupnými premennými a spojitou (numerickou) výstupnou premennou.",
      },
      {
        id: 16,
        type: "single",
        text: "",
        textBeforeTable:
          "Predstavte si robota, ktorý sa nachádza v bludisku. Jeho aktuálny stav je A.\n\nBludisko je reprezentované pomocou nasledovnej Q-matice, ktorá bola vytvorená pomocou Q-learning algoritmu. Hodnoty naznačujú odmenu za prechod riadok → stĺpec, napr. z D do B je odmena 82.\n\nCieľom robota je dostať sa do Exit stavu.",
        table: {
          headers: ["", "A", "B", "C", "D", "E", "Exit"],
          rows: [
            ["A", "0", "0", "0", "69", "50", "0"],
            ["B", "0", "0", "0", "64", "78", "0"],
            ["C", "0", "0", "0", "64", "0", "0"],
            ["D", "0", "82", "51", "0", "72", "0"],
            ["E", "64", "0", "0", "70", "0", "100"],
            ["Exit", "0", "80", "0", "0", "80", "100"],
          ],
        },
        textAfterTable:
          "Akú postupnosť krokov robot zvolí, aby sa najrýchlejšie dostal z bodu A k východu (Exit) na základe Q-hodnôt?\n\nVyberte správnu postupnosť krokov.",
        options: [
          { id: "a", text: "A → D → B → E → Exit" },
          { id: "b", text: "A → E → Exit" },
          { id: "c", text: "A → D → E → Exit" },
          { id: "d", text: "A → D → B → D → E → Exit" },
        ],
        correctAnswers: ["a"],
        explanation:
          "V každom stave vyberáme prechod s najvyššou Q-hodnotou. Zo stavu A je najlepšie ísť do D (69), z D do B (82), z B do E (78) a z E do Exit (100). Správna cesta je teda A → D → B → E → Exit.",
      },
      {
        id: 17,
        type: "single",
        text: "Aký je účel fitness funkcie v genetickom algoritme?",
        options: [
          {
            id: "a",
            text: "Kombinovanie genetického materiálu rodičovských chromozómov",
          },
          {
            id: "b",
            text: "Určenie, ako dobre chromozóm rieši daný problém",
          },
          { id: "c", text: "Meranie diverzity populácie" },
          { id: "d", text: "Zavádzanie náhodných zmien do chromozómov" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Fitness funkcia hodnotí kvalitu kandidátskeho riešenia. V genetickom algoritme teda určuje, ako dobre daný chromozóm rieši daný problém.",
      },
      {
        id: 18,
        type: "single",
        text: "Ktorá z nasledujúcich možností je príkladom neinformovanej vyhľadávacej stratégie?",
        options: [
          { id: "a", text: "Vyhľadávanie do hĺbky (Depth-First Search)" },
          { id: "b", text: "Všetky uvedené" },
          {
            id: "c",
            text: "Stratégia rovnomernej ceny (Uniform Cost Search)",
          },
          { id: "d", text: "Vyhľadávanie do šírky (Breadth-First Search)" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Depth-First Search, Uniform Cost Search aj Breadth-First Search patria medzi neinformované vyhľadávacie stratégie, pretože nepoužívajú heuristickú informáciu o cieli.",
      },
      {
        id: 19,
        type: "single",
        text: "Ktorá z nasledujúcich vlastností je charakteristická pre umelú inteligenciu?",
        options: [
          { id: "a", text: "Autonómnosť" },
          { id: "b", text: "Adaptabilita" },
          { id: "c", text: "Škálovateľnosť" },
          { id: "d", text: "Obe Autonómnosť aj Adaptabilita" },
        ],
        correctAnswers: ["d"],
        explanation:
          "Pre systémy umelej inteligencie je typická schopnosť konať autonómne a zároveň sa prispôsobovať prostrediu alebo novým dátam.",
      },
      {
        id: 20,
        type: "single",
        text: "Čo znamená „priestor stavov“ (state space) v kontexte riešenia problémov?",
        options: [
          { id: "a", text: "Pamäťový priestor potrebný na riešenie problému" },
          { id: "b", text: "Množina všetkých možných konfigurácií problému" },
          { id: "c", text: "Množina riešení problému" },
          { id: "d", text: "Čas vykonania algoritmu" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Priestor stavov je množina všetkých možných stavov alebo konfigurácií, do ktorých sa problém môže počas riešenia dostať.",
      },
      {
        id: 21,
        type: "single",
        text: "Čo charakterizuje naivný Bayesov klasifikátor?",
        options: [
          {
            id: "a",
            text: "Je to pravdepodobnostný klasifikátor založený na Bayesovej vete",
          },
          { id: "b", text: "Je nevhodný na klasifikačné úlohy" },
          { id: "c", text: "Vyžaduje hlboké neurónové siete na fungovanie" },
          {
            id: "d",
            text: "Je to klasifikátor založený na rozhodovacích stromoch",
          },
        ],
        correctAnswers: ["a"],
        explanation:
          "Naivný Bayesov klasifikátor je pravdepodobnostný model založený na Bayesovej vete a predpoklade podmienenej nezávislosti príznakov.",
      },
      {
        id: 22,
        type: "single",
        text: "Aký je výstup binarizačného procesu aplikovaného na obraz s textom?",
        options: [
          {
            id: "a",
            text: "Binárny obraz, kde text je čierny a pozadie biele",
          },
          { id: "b", text: "3D model štruktúry textu" },
          {
            id: "c",
            text: "Segmentovaný obrázok, kde sú jednotlivé písmená oddelené",
          },
          { id: "d", text: "Obrázok so zvýraznenými farbami" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Binarizácia prevádza obraz na dve hodnoty, typicky čiernu a bielu. Pri texte tak vznikne binárny obraz s oddeleným textom a pozadím.",
      },
      {
        id: 23,
        type: "single",
        text: "Aká je úloha testovacej množiny v učení s učiteľom?",
        options: [
          {
            id: "a",
            text: "Vyhodnotenie výkonu modelu na dátach, ktoré neboli použité na trénovanie",
          },
          { id: "b", text: "Trénovanie modelu" },
          { id: "c", text: "Predspracovanie dát" },
          { id: "d", text: "Validácia hyperparametrov modelu" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Testovacia množina slúži na nezávislé vyhodnotenie modelu na dátach, ktoré model počas trénovania nevidel.",
      },
      {
        id: 24,
        type: "single",
        text: "Ktorá z nasledujúcich je výhodou rozhodovacích stromov?",
        options: [
          { id: "a", text: "Sú ľahko interpretovateľné a vizualizovateľné" },
          { id: "b", text: "Sú odolné voči preučeniu zo svojej podstaty" },
          { id: "c", text: "Vyžadujú veľké množstvo predspracovania" },
          { id: "d", text: "Fungujú dobre iba s lineárnymi údajmi" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Rozhodovacie stromy sú obľúbené najmä preto, že ich rozhodovanie sa dá jednoducho interpretovať a vizualizovať.",
      },
      {
        id: 25,
        type: "single",
        text: "Ktorá krivka má lepší výsledok RSS?",
        image: "/images/question4.png",
        options: [
          { id: "a", text: "Krivka f(x)" },
          { id: "b", text: "Krivka g(x)" },
          { id: "c", text: "Obe krivky majú rovnaký RSS" },
          { id: "d", text: "Nie je možné určiť bez ďalších informácií" },
        ],
        correctAnswers: ["a"],
        explanation:
          "RSS (Residual Sum of Squares) meria odchylku medzi predpovedanými a skutočnými hodnotami. Menšia hodnota RSS znamená lepší výsledok.",
      },
    ],
  },
  extra: {
    title: "UI – Možné otázky ohľadom obsahu prednášky",
    description: "",
    questions: [
      {
        id: 1,
        type: "single",
        text: "Čo podľa Minskyho (1967) predstavuje umelá inteligencia?",
        options: [
          { id: "a", text: "Systém na spracovanie dát" },
          {
            id: "b",
            text: "Veda o vytváraní strojov, ktoré sa správajú inteligentne",
          },
          { id: "c", text: "Programovanie neurónových sietí" },
          { id: "d", text: "Spracovanie prirodzeného jazyka" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Minsky definoval UI ako vedu o vytváraní strojov, ktoré vykazujú inteligentné správanie.",
      },
      {
        id: 2,
        type: "single",
        text: "Ktorý prístup je dnes považovaný za hlavný v UI?",
        options: [
          { id: "a", text: "Myslieť ako človek" },
          { id: "b", text: "Konať ako človek" },
          { id: "c", text: "Myslieť rozumne" },
          { id: "d", text: "Konať rozumne (racionálny agent)" },
        ],
        correctAnswers: ["d"],
        explanation:
          "Hlavný moderný prístup v UI je koncept racionálneho agenta.",
      },
      {
        id: 3,
        type: "single",
        text: "Čo NIE JE súčasťou Turingovho testu?",
        options: [
          { id: "a", text: "Spracovanie prirodzeného jazyka" },
          { id: "b", text: "Učenie sa" },
          { id: "c", text: "Grafické rozhranie" },
          { id: "d", text: "Reprezentácia znalostí" },
        ],
        correctAnswers: ["c"],
        explanation:
          "Turingov test nevyžaduje grafické rozhranie, ale schopnosti ako NLP či učenie.",
      },
      {
        id: 4,
        type: "single",
        text: "Čo robí racionálny agent?",
        options: [
          { id: "a", text: "Vyberá náhodné akcie" },
          { id: "b", text: "Kopíruje správanie človeka" },
          { id: "c", text: "Vyberá akciu s najvyšším úžitkom" },
          { id: "d", text: "Vždy minimalizuje chybu" },
        ],
        correctAnswers: ["c"],
        explanation:
          "Racionálny agent volí akciu, ktorá maximalizuje očakávaný úžitok.",
      },
      {
        id: 5,
        type: "single",
        text: "Čo znamená tokenizácia?",
        options: [
          { id: "a", text: "Preklad textu" },
          { id: "b", text: "Rozdelenie textu na menšie časti" },
          { id: "c", text: "Odstránenie chýb" },
          { id: "d", text: "Kompresia dát" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Tokenizácia je proces rozdelenia textu na tokeny (napr. slová alebo vety).",
      },
      {
        id: 6,
        type: "single",
        text: "Čo sú stopwords?",
        options: [
          { id: "a", text: "Dôležité odborné slová" },
          { id: "b", text: "Slová bez významu (napr. spojky)" },
          { id: "c", text: "Najdlhšie slová v texte" },
          { id: "d", text: "Slová s chybami" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Stopwords sú časté slová bez významnej informačnej hodnoty.",
      },
      {
        id: 7,
        type: "single",
        text: "Koľko komponentov má reprezentácia problému?",
        options: [
          { id: "a", text: "3" },
          { id: "b", text: "4" },
          { id: "c", text: "5" },
          { id: "d", text: "6" },
        ],
        correctAnswers: ["c"],
        explanation:
          "Reprezentácia problému obsahuje 5 komponentov (stav, operátory, priestor, cieľ, cena).",
      },
      {
        id: 8,
        type: "single",
        text: "Čo znamená úplnosť algoritmu?",
        options: [
          { id: "a", text: "Je najrýchlejší" },
          { id: "b", text: "Nájde riešenie, ak existuje" },
          { id: "c", text: "Má najmenšiu pamäť" },
          { id: "d", text: "Je deterministický" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Úplnosť znamená, že algoritmus nájde riešenie, ak existuje.",
      },
      {
        id: 9,
        type: "single",
        text: "Čo robí algoritmus MinMax?",
        options: [
          { id: "a", text: "Náhodne vyberá ťahy" },
          { id: "b", text: "Minimalizuje čas" },
          { id: "c", text: "Predpokladá najhorší ťah súpera" },
          { id: "d", text: "Ignoruje súpera" },
        ],
        correctAnswers: ["c"],
        explanation:
          "MinMax predpokladá, že súper vždy hrá optimálne proti nám.",
      },
      {
        id: 10,
        type: "single",
        text: "Čo robí alfa-beta pruning?",
        options: [
          { id: "a", text: "Zvyšuje presnosť" },
          { id: "b", text: "Odstraňuje zbytočné vetvy stromu" },
          { id: "c", text: "Mení výsledok algoritmu" },
          { id: "d", text: "Náhodne skracuje výpočty" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Alfa-beta pruning zrýchľuje MinMax odstránením vetiev, ktoré neovplyvnia výsledok.",
      },
      {
        id: 11,
        type: "single",
        text: "Čo znamená heuristika h(u)?",
        options: [
          { id: "a", text: "Skutočná cena cesty" },
          { id: "b", text: "Odhad ceny do cieľa" },
          { id: "c", text: "Maximálna cena" },
          { id: "d", text: "Náhodná hodnota" },
        ],
        correctAnswers: ["b"],
        explanation: "Heuristika odhaduje cenu najlacnejšej cesty do cieľa.",
      },
      {
        id: 12,
        type: "single",
        text: "Kedy je algoritmus A* optimálny?",
        options: [
          { id: "a", text: "Vždy" },
          { id: "b", text: "Nikdy" },
          { id: "c", text: "Ak heuristika neprecení skutočnú cenu" },
          { id: "d", text: "Ak g(u) = 0" },
        ],
        correctAnswers: ["c"],
        explanation: "A* je optimálny, ak heuristika je prípustná (neprecení).",
      },
      {
        id: 13,
        type: "single",
        text: "Čo je expertný systém?",
        options: [
          { id: "a", text: "Databáza" },
          { id: "b", text: "Program simulujúci experta" },
          { id: "c", text: "Neurónová sieť" },
          { id: "d", text: "Operačný systém" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Expertné systémy simulujú rozhodovanie odborníka pomocou znalostí.",
      },
      {
        id: 14,
        type: "single",
        text: "Čo je deklaratívna znalosť?",
        options: [
          { id: "a", text: "Ako niečo urobiť" },
          { id: "b", text: "Fakty o svete" },
          { id: "c", text: "Programovanie" },
          { id: "d", text: "Náhodné údaje" },
        ],
        correctAnswers: ["b"],
        explanation: "Deklaratívne znalosti opisujú fakty (čo je pravda).",
      },
      {
        id: 15,
        type: "single",
        text: "Čo je cieľom machine learningu?",
        options: [
          { id: "a", text: "Zvýšiť výkon systému na základe skúseností" },
          { id: "b", text: "Nahradiť programovanie" },
          { id: "c", text: "Znížiť pamäť" },
          { id: "d", text: "Zvýšiť výkon CPU" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Machine learning umožňuje systémom zlepšovať sa na základe dát a skúseností.",
      },
      {
        id: 16,
        type: "single",
        text: "Na čom je založený Naivný Bayes?",
        options: [
          { id: "a", text: "Na neurónových sieťach" },
          { id: "b", text: "Na pravdepodobnosti" },
          { id: "c", text: "Na genetike" },
          { id: "d", text: "Na grafoch" },
        ],
        correctAnswers: ["b"],
        explanation: "Naivný Bayes využíva Bayesovu vetu a pravdepodobnosť.",
      },
      {
        id: 17,
        type: "single",
        text: "Aký je hlavný predpoklad Naivného Bayesa?",
        options: [
          { id: "a", text: "Dáta sú lineárne" },
          { id: "b", text: "Atribúty sú nezávislé" },
          { id: "c", text: "Dáta sú malé" },
          { id: "d", text: "Model je deterministický" },
        ],
        correctAnswers: ["b"],
        explanation: "Model predpokladá nezávislosť atribútov.",
      },
      {
        id: 18,
        type: "single",
        text: "Čo znamená reinforcement learning?",
        options: [
          { id: "a", text: "Učenie bez dát" },
          { id: "b", text: "Učenie pomocou odmien a trestov" },
          { id: "c", text: "Učenie z textu" },
          { id: "d", text: "Učenie z obrázkov" },
        ],
        correctAnswers: ["b"],
        explanation: "RL sa učí na základe odmien a trestov za akcie.",
      },
      {
        id: 19,
        type: "single",
        text: "Čo robí Q-learning?",
        options: [
          { id: "a", text: "Klasifikuje text" },
          { id: "b", text: "Hľadá optimálne akcie pomocou odmien" },
          { id: "c", text: "Optimalizuje databázy" },
          { id: "d", text: "Kompresuje dáta" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Q-learning učí agenta, ktoré akcie vedú k najlepšiemu výsledku.",
      },
      {
        id: 20,
        type: "single",
        text: "Čo je rozpoznávanie vzorov?",
        options: [
          { id: "a", text: "Ukladanie dát" },
          { id: "b", text: "Triedenie objektov do tried" },
          { id: "c", text: "Kompresia obrázkov" },
          { id: "d", text: "Šifrovanie" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Rozpoznávanie obrazov je proces identifikácie a klasifikácie objektu do vopred stanovených tried na základe ich charakteristík.",
      },
      {
        id: 21,
        type: "single",
        text: "Čo robil prvý EchoBot z cvičenia?",
        options: [
          { id: "a", text: "Prekladal text do iného jazyka" },
          { id: "b", text: "Opakoval používateľovu správu vo svojej odpovedi" },
          { id: "c", text: "Trénoval neurónovú sieť" },
          { id: "d", text: "Vyhľadával najkratšiu cestu v grafe" },
        ],
        correctAnswers: ["b"],
        explanation:
          "EchoBot bol prvá jednoduchá konverzačná aplikácia: po prijatí správy vrátil odpoveď typu „I can hear you! You said: ...“.",
      },
      {
        id: 22,
        type: "single",
        text: "Akú úlohu mala funkcia chatbot_reply(message, state) v našom chatbote?",
        options: [
          { id: "a", text: "Vykresľovala HTML rozhranie notebooku" },
          {
            id: "b",
            text: "Na základe správy a stavu vytvorila odpoveď chatbota",
          },
          { id: "c", text: "Sťahovala dáta z internetu" },
          { id: "d", text: "Automaticky opravovala syntax Pythonu" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Rozhranie zavolalo chatbot_reply(message, state) pri odoslaní správy a výsledný text zobrazilo v histórii konverzácie.",
      },
      {
        id: 23,
        type: "single",
        text: "Čo sa malo stať, keď používateľ napísal správu „bye“?",
        options: [
          {
            id: "a",
            text: "Chatbot mal odpovedať „Goodbye!“ a ukončiť konverzáciu",
          },
          { id: "b", text: "Chatbot mal vymazať celý notebook" },
          { id: "c", text: "Chatbot mal zopakovať slovo „bye“ donekonečna" },
          { id: "d", text: "Chatbot mal vybrať novú tému zo zásobníka" },
        ],
        correctAnswers: ["a"],
        explanation:
          "V cvičení bola správa „bye“ špeciálny príkaz: chatbot odpovedal „Goodbye!“ a vstup sa deaktivoval.",
      },
      {
        id: 24,
        type: "single",
        text: "Prečo sme pri slovníkovom chatbote normalizovali vstup pomocou lower().strip()?",
        options: [
          { id: "a", text: "Aby sa správa zmenila na číslo" },
          {
            id: "b",
            text: "Aby presné porovnávanie menej záviselo od veľkých písmen a okrajových medzier",
          },
          { id: "c", text: "Aby sa odpovede zoradili abecedne" },
          { id: "d", text: "Aby sa automaticky našli synonymá" },
        ],
        correctAnswers: ["b"],
        explanation:
          "lower() zmení text na malé písmená a strip() odstráni medzery na začiatku/konci, takže slovníkový lookup je spoľahlivejší.",
      },
      {
        id: 25,
        type: "single",
        text: "Aká bola hlavná nevýhoda chatbota, ktorý používal iba slovník responses s presnými vetami ako kľúčmi?",
        options: [
          {
            id: "a",
            text: "Dokázal odpovedať iba na presne definované formulácie",
          },
          { id: "b", text: "Nikdy nemohol byť testovaný" },
          { id: "c", text: "Vyžadoval grafickú kartu" },
          { id: "d", text: "Nevedel ukladať Python dictionary" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Ak používateľ napísal inú formuláciu alebo malý preklep, presná zhoda v slovníku sa nenašla a chatbot nerozumel.",
      },
      {
        id: 26,
        type: "single",
        text: "Na čo slúžil zoznam no_responses?",
        options: [
          { id: "a", text: "Na ukladanie hesiel používateľov" },
          {
            id: "b",
            text: "Na fallback odpovede, keď chatbot nenašiel známu správu alebo vzor",
          },
          { id: "c", text: "Na výpočet skóre používateľa" },
          { id: "d", text: "Na vypnutie knižnice ipywidgets" },
        ],
        correctAnswers: ["b"],
        explanation:
          "no_responses obsahoval univerzálne reakcie typu „Tell me more!“, ktoré udržali rozhovor aj bez rozpoznanej témy.",
      },
      {
        id: 27,
        type: "single",
        text: "Prečo sme pri známych otázkach ukladali v responses zoznam viacerých odpovedí namiesto jednej odpovede?",
        options: [
          {
            id: "a",
            text: "Aby chatbot pôsobil menej mechanicky a mohol odpovedať rôznymi vetami",
          },
          { id: "b", text: "Aby sa otázky automaticky preložili" },
          { id: "c", text: "Aby sa vymazala história konverzácie" },
          { id: "d", text: "Aby sa zmenil typ premennej message na boolean" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Viac alternatívnych odpovedí spolu s random.choice() znižuje monotónnosť konverzácie.",
      },
      {
        id: 28,
        type: "single",
        text: "Čo robí funkcia random.choice(list) v našich chatbot príkladoch?",
        options: [
          { id: "a", text: "Vyberie jeden náhodný prvok zo zoznamu" },
          { id: "b", text: "Zoradí zoznam podľa dĺžky textu" },
          { id: "c", text: "Odstráni všetky prvky zo zoznamu" },
          { id: "d", text: "Skontroluje pravopis vo vete" },
        ],
        correctAnswers: ["a"],
        explanation:
          "random.choice() sme používali na náhodný výber fallback odpovede, konkrétnej odpovede pre intent alebo témy zo zásobníka.",
      },
      {
        id: 29,
        type: "single",
        text: "Kto vytvoril ELIZU a v ktorom období vznikla?",
        options: [
          { id: "a", text: "Alan Turing v roku 1950" },
          { id: "b", text: "Joseph Weizenbaum v 60. rokoch 20. storočia" },
          { id: "c", text: "Marvin Minsky v roku 1967" },
          { id: "d", text: "Geoffrey Hinton v 90. rokoch 20. storočia" },
        ],
        correctAnswers: ["b"],
        explanation:
          "V cvičení sa uvádzalo, že ELIZA vznikla na MIT v roku 1966 a vytvoril ju Joseph Weizenbaum.",
      },
      {
        id: 30,
        type: "single",
        text: "Na akom princípe bola založená ELIZA?",
        options: [
          { id: "a", text: "Na skutočnom porozumení významu viet" },
          {
            id: "b",
            text: "Na pattern matching, skriptoch a preformulovaní vstupu používateľa",
          },
          { id: "c", text: "Na hlbokom učení s veľkým datasetom" },
          { id: "d", text: "Na výpočte najkratšej cesty pomocou A*" },
        ],
        correctAnswers: ["b"],
        explanation:
          "ELIZA nepoužívala skutočné porozumenie; hľadala kľúčové slová alebo vzory a odpovedala podľa vopred pripraveného skriptu.",
      },
      {
        id: 31,
        type: "single",
        text: "Čo znamená ELIZA efekt?",
        options: [
          {
            id: "a",
            text: "Tendencia ľudí pripisovať jednoduchému programu porozumenie alebo úmysel",
          },
          { id: "b", text: "Automatické zrýchlenie regulárnych výrazov" },
          { id: "c", text: "Chyba pri importovaní knižnice random" },
          { id: "d", text: "Schopnosť chatbota učiť sa bez pravidiel" },
        ],
        correctAnswers: ["a"],
        explanation:
          "ELIZA efekt opisuje, že ľudia môžu vnímať aj pravidlový program ako inteligentný alebo empatický, hoci iba aplikuje vzory.",
      },
      {
        id: 32,
        type: "single",
        text: "Čo bol skript DOCTOR v kontexte ELIZY?",
        options: [
          { id: "a", text: "Skript simulujúci štýl psychoterapeuta" },
          { id: "b", text: "Program na diagnostiku hardvéru počítača" },
          { id: "c", text: "Dataset lekárskych obrázkov" },
          {
            id: "d",
            text: "Algoritmus pre klasifikáciu pomocou Naivného Bayesa",
          },
        ],
        correctAnswers: ["a"],
        explanation:
          "DOCTOR bol najznámejší skript ELIZY; často odpovedal otázkami a vracal výpovede používateľa späť.",
      },
      {
        id: 33,
        type: "single",
        text: "Ako fungovala verzia ELIZA s keyword matching v našom cvičení?",
        options: [
          {
            id: "a",
            text: "Rozdelila správu na slová, našla známe kľúčové slová a odpovedala podľa vybraného intentu",
          },
          { id: "b", text: "Preložila každé slovo do latinčiny" },
          {
            id: "c",
            text: "Vždy odpovedala iba poslednou správou používateľa",
          },
          {
            id: "d",
            text: "Vytvorila rozhodovací strom z histórie konverzácie",
          },
        ],
        correctAnswers: ["a"],
        explanation:
          "Prešli sme od modelu otázka → odpoveď k modelu kľúčové slovo → reakcia, kde známe slová reprezentovali intents.",
      },
      {
        id: 34,
        type: "single",
        text: 'Na čo sme použili výraz re.findall(r"\\b\\w+\\b", msg)?',
        options: [
          {
            id: "a",
            text: "Na jednoduchú tokenizáciu správy na slová bez interpunkcie",
          },
          { id: "b", text: "Na náhodný výber odpovede" },
          { id: "c", text: "Na vypnutie chatbota po každej správe" },
          { id: "d", text: "Na uloženie HTML histórie konverzácie" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Regex \\b\\w+\\b vyberá súvislé sekvencie znakov slova, čím ignoruje medzery a interpunkciu.",
      },
      {
        id: 35,
        type: "single",
        text: 'Prečo sme pridali „pamäť“ ako zásobník tém do state["intent_stack"]?',
        options: [
          {
            id: "a",
            text: "Aby chatbot nezahodil viacero rozpoznaných tém a mohol sa k nim neskôr vrátiť",
          },
          { id: "b", text: "Aby sa zakázali všetky fallback odpovede" },
          {
            id: "c",
            text: "Aby sa odpovede vždy vypisovali v abecednom poradí",
          },
          { id: "d", text: "Aby sa správy používateľa nikdy nespracovali" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Ak používateľ spomenul viac tém naraz, intent_stack ich uchoval a chatbot ich mohol postupne spracovať.",
      },
      {
        id: 36,
        type: "single",
        text: "Čo znamenal „random pop“ zo zásobníka tém?",
        options: [
          {
            id: "a",
            text: "Vybrať náhodný intent zo zásobníka, odstrániť ho a odpovedať podľa neho",
          },
          { id: "b", text: "Vymazať všetky odpovede z responses" },
          { id: "c", text: "Vždy vybrať prvú tému bez odstránenia" },
          { id: "d", text: "Náhodne ukončiť celý Jupyter Notebook" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Na rozdiel od klasického LIFO stacku sme vyberali náhodnú tému, potom ju odstránili zo zásobníka a použili jej odpovede.",
      },
      {
        id: 37,
        type: "single",
        text: "Načo slúžia regulárne výrazy (regex) v konverzačnom systéme typu ELIZA: DOCTOR?",
        options: [
          {
            id: "a",
            text: "Na rozpoznávanie štruktúr viet a zachytenie častí vstupu",
          },
          { id: "b", text: "Na výpočet pravdepodobnosti triedy" },
          { id: "c", text: "Na kreslenie grafického rozhrania" },
          { id: "d", text: "Na optimalizáciu hry MinMax" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Regex umožňuje zachytiť vzory typu „I feel ...“ alebo „I want ...“ a vložiť zachytený text do odpovede.",
      },
      {
        id: 38,
        type: "single",
        text: 'Čo zachytí regex r"i feel (.*)" vo vete „I feel happy today“?',
        options: [
          { id: "a", text: "Celý text „I feel happy today“ ako názov intentu" },
          { id: "b", text: "Časť „happy today“ ako zachytenú skupinu" },
          { id: "c", text: "Iba slovo „I“" },
          { id: "d", text: "Nič, pretože regexy nepracujú s textom" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Skupina (.*) zachytí text po fráze „i feel“, takže ho môžeme vložiť napríklad do odpovede „Why do you feel {}?“.",
      },
      {
        id: 39,
        type: "single",
        text: 'Prečo v zozname regex patternov záležalo na poradí a catch-all vzor r"(.*)" mal byť posledný?',
        options: [
          {
            id: "a",
            text: "Pretože prvý nájdený pattern sa použije a catch-all by inak zachytil všetko príliš skoro",
          },
          {
            id: "b",
            text: "Pretože Python vyžaduje zoradenie regexov podľa abecedy",
          },
          {
            id: "c",
            text: "Pretože random.choice() funguje iba na poslednom prvku",
          },
          { id: "d", text: "Pretože fallback odpoveď nesmie nikdy existovať" },
        ],
        correctAnswers: ["a"],
        explanation:
          'V DOCTOR verzii sa prechádzali patterny postupne. Ak by bol r"(.*)" skôr, zachytil by každú správu a špecifické vzory by sa nepoužili.',
      },
      {
        id: 40,
        type: "single",
        text: "Čo robilo matches.groups()[0] v príklade s regexom?",
        options: [
          { id: "a", text: "Vrátilo prvú zachytenú skupinu z nájdeného vzoru" },
          { id: "b", text: "Zmazalo prvý riadok notebooku" },
          { id: "c", text: "Vybralo prvú odpoveď bez náhody" },
          { id: "d", text: "Skontrolovalo, či je používateľ prihlásený" },
        ],
        correctAnswers: ["a"],
        explanation:
          "matches.groups() obsahuje zachytené časti regexu v zátvorkách; index [0] berie prvú z nich.",
      },
      {
        id: 41,
        type: "single",
        text: "Čo je stále obmedzením implementácie ELIZY z knižnice NLTK podľa cvičenia?",
        options: [
          {
            id: "a",
            text: "Stále ide o pravidlový systém bez skutočného porozumenia významu viet",
          },
          { id: "b", text: "Nedá sa spustiť v Pythone" },
          { id: "c", text: "Používa výhradne neurónové siete" },
          { id: "d", text: "Vie odpovedať iba na matematické rovnice" },
        ],
        correctAnswers: ["a"],
        explanation:
          "NLTK verzia je dobrý referenčný príklad, ale stále reaguje podľa pravidiel a môže zlyhávať pri nečakaných formuláciách.",
      },
      {
        id: 42,
        type: "single",
        text: "Čo je hlavným cieľom NLP?",
        options: [
          { id: "a", text: "Zrýchliť výpočty počítača" },
          { id: "b", text: "Umožniť počítačom porozumieť ľudskému jazyku" },
          { id: "c", text: "Zlepšiť grafiku aplikácií" },
          { id: "d", text: "Optimalizovať databázy" },
        ],
        correctAnswers: ["b"],
        explanation:
          "NLP sa snaží umožniť počítačom porozumieť ľudskému jazyku podobne ako ľudia.",
      },
      {
        id: 43,
        type: "single",
        text: "Ktorá z nasledujúcich NIE JE súčasťou NLP pipeline?",
        options: [
          { id: "a", text: "Zber dát" },
          { id: "b", text: "Čistenie textu" },
          { id: "c", text: "Renderovanie grafiky" },
          { id: "d", text: "Trénovanie modelov" },
        ],
        correctAnswers: ["c"],
        explanation:
          "NLP pipeline obsahuje spracovanie textu a modelovanie, nie grafiku.",
      },
      {
        id: 44,
        type: "single",
        text: "Prečo je potrebné transformovať text na číselné vektory?",
        options: [
          { id: "a", text: "Kvôli vizualizácii" },
          { id: "b", text: "Lebo ML modely nevedia pracovať s textom priamo" },
          { id: "c", text: "Aby bol text kratší" },
          { id: "d", text: "Kvôli uloženiu do databázy" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Modely strojového učenia pracujú s číslami, nie priamo s textom.",
      },
      {
        id: 45,
        type: "single",
        text: "Čo je tokenizácia?",
        options: [
          { id: "a", text: "Preklad textu" },
          { id: "b", text: "Rozdelenie textu na menšie časti" },
          { id: "c", text: "Odstránenie chýb" },
          { id: "d", text: "Šifrovanie textu" },
        ],
        correctAnswers: ["b"],
        explanation: "Tokenizácia je proces segmentácie textu na tokeny.",
      },
      {
        id: 46,
        type: "single",
        text: "Čo sa priraďuje každému tokenu pri tokenizácii?",
        options: [
          { id: "a", text: "Farba" },
          { id: "b", text: "Číselný identifikátor" },
          { id: "c", text: "Dĺžka slova" },
          { id: "d", text: "Typ vety" },
        ],
        correctAnswers: ["b"],
        explanation: "Každý token dostane ID, ktoré používa model.",
      },
      {
        id: 47,
        type: "single",
        text: "Aký je problém tokenizácie slov?",
        options: [
          { id: "a", text: "Text je príliš krátky" },
          { id: "b", text: "Veľký slovník a neznáme slová (OOV)" },
          { id: "c", text: "Nedostatok pamäte" },
          { id: "d", text: "Text je príliš jednoduchý" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Tokenizácia slov má problém s veľkým slovníkom a neznámymi slovami.",
      },
      {
        id: 48,
        type: "single",
        text: "Aká je výhoda znakovej tokenizácie?",
        options: [
          { id: "a", text: "Je rýchlejšia" },
          { id: "b", text: "Dokáže spracovať aj neznáme slová" },
          { id: "c", text: "Používa menej pamäte" },
          { id: "d", text: "Má menší počet tokenov" },
        ],
        correctAnswers: ["b"],
        explanation: "Znaková tokenizácia umožňuje spracovať aj neznáme slová.",
      },
      {
        id: 49,
        type: "single",
        text: "Čo je subword tokenizácia?",
        options: [
          { id: "a", text: "Rozdelenie textu na vety" },
          { id: "b", text: "Hybrid medzi znakmi a slovami" },
          { id: "c", text: "Šifrovanie textu" },
          { id: "d", text: "Odstránenie stopwords" },
        ],
        correctAnswers: ["b"],
        explanation: "Subword tokenizácia kombinuje znaky a slová.",
      },
      {
        id: 50,
        type: "single",
        text: "Prečo nestačí použiť split() na tokenizáciu?",
        options: [
          { id: "a", text: "Je príliš pomalá" },
          { id: "b", text: "Neodstraňuje interpunkciu správne" },
          { id: "c", text: "Nepodporuje Unicode" },
          { id: "d", text: "Je zastaraná" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Split() rozdeľuje podľa medzier, takže interpunkcia zostáva pri slovách.",
      },
      {
        id: 51,
        type: "single",
        text: "Čo je výstupom jazykového modelu (napr. Transformer)?",
        options: [
          { id: "a", text: "Preložený text" },
          { id: "b", text: "Pravdepodobnosť ďalšieho tokenu" },
          { id: "c", text: "Grafické znázornenie" },
          { id: "d", text: "Databáza slov" },
        ],
        correctAnswers: ["b"],
        explanation: "Model predikuje pravdepodobnosti ďalších tokenov.",
      },
      {
        id: 52,
        type: "single",
        text: "Na čo sa dá zredukovať veľa úloh v AI?",
        options: [
          { id: "a", text: "Na klasifikáciu dát" },
          { id: "b", text: "Na systematické prehľadávanie stavov" },
          { id: "c", text: "Na spracovanie textu" },
          { id: "d", text: "Na optimalizáciu pamäte" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Mnohé AI úlohy sa dajú chápať ako prehľadávanie stavového priestoru.",
      },
      {
        id: 53,
        type: "single",
        text: "Čo predstavuje začiatočný stav?",
        options: [
          { id: "a", text: "Konečný výsledok" },
          { id: "b", text: "Stav, v ktorom sa agent nachádza na začiatku" },
          { id: "c", text: "Najlepší možný stav" },
          { id: "d", text: "Náhodný stav" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Začiatočný stav je miesto, kde agent začína riešenie problému.",
      },
      {
        id: 54,
        type: "single",
        text: "Čo sú operátory v probléme?",
        options: [
          { id: "a", text: "Premenné v programe" },
          { id: "b", text: "Akcie, ktoré menia stav" },
          { id: "c", text: "Výsledky algoritmu" },
          { id: "d", text: "Pamäťové bloky" },
        ],
        correctAnswers: ["b"],
        explanation: "Operátory definujú prechody medzi stavmi.",
      },
      {
        id: 55,
        type: "single",
        text: "Čo je stavový priestor?",
        options: [
          { id: "a", text: "Množina všetkých možných riešení" },
          { id: "b", text: "Množina všetkých dosiahnuteľných stavov" },
          { id: "c", text: "Pamäť algoritmu" },
          { id: "d", text: "Grafické rozhranie" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Stavový priestor obsahuje všetky stavy, do ktorých sa môžeme dostať.",
      },
      {
        id: 56,
        type: "single",
        text: "Čo robí cieľový test?",
        options: [
          { id: "a", text: "Určuje rýchlosť algoritmu" },
          { id: "b", text: "Overuje, či bol dosiahnutý cieľ" },
          { id: "c", text: "Vyberá náhodný stav" },
          { id: "d", text: "Mení operátory" },
        ],
        correctAnswers: ["b"],
        explanation: "Cieľový test zisťuje, či sme dosiahli požadovaný cieľ.",
      },
      {
        id: 57,
        type: "single",
        text: "Aký je hlavný cieľ vyhľadávacieho algoritmu?",
        options: [
          { id: "a", text: "Minimalizovať pamäť" },
          { id: "b", text: "Nájsť cestu zo začiatočného stavu do cieľa" },
          { id: "c", text: "Zrýchliť CPU" },
          { id: "d", text: "Vykresliť graf" },
        ],
        correctAnswers: ["b"],
        explanation: "Vyhľadávací algoritmus hľadá cestu od začiatku k cieľu.",
      },
      {
        id: 58,
        type: "single",
        text: "Čo sa snaží optimalizovať vyhľadávací algoritmus?",
        options: [
          { id: "a", text: "Len rýchlosť" },
          { id: "b", text: "Len cenu" },
          { id: "c", text: "Rýchlosť, cenu a počet spracovaných stavov" },
          { id: "d", text: "Grafické zobrazenie" },
        ],
        correctAnswers: ["c"],
        explanation: "Algoritmy sa snažia byť rýchle, lacné a efektívne.",
      },
      {
        id: 59,
        type: "single",
        text: "Aký je rozdiel medzi neinformovaným a informovaným hľadaním?",
        options: [
          { id: "a", text: "Žiadny rozdiel" },
          { id: "b", text: "Informované používa heuristiky" },
          { id: "c", text: "Neinformované je rýchlejšie" },
          { id: "d", text: "Informované nepoužíva dáta" },
        ],
        correctAnswers: ["b"],
        explanation: "Informované hľadanie využíva heuristické informácie.",
      },
      {
        id: 60,
        type: "single",
        text: "Čo predstavuje A* algoritmus?",
        options: [
          { id: "a", text: "Náhodné hľadanie" },
          { id: "b", text: "Heuristické (informované) hľadanie" },
          { id: "c", text: "Triedenie dát" },
          { id: "d", text: "Šifrovanie" },
        ],
        correctAnswers: ["b"],
        explanation: "A* je informovaný algoritmus využívajúci heuristiky.",
      },
      {
        id: 61,
        type: "single",
        text: "Prečo majú rôzne typy terénu rôznu cenu?",
        options: [
          { id: "a", text: "Kvôli grafike" },
          { id: "b", text: "Aby algoritmus vedel vybrať najlepšiu cestu" },
          { id: "c", text: "Pre náhodnosť" },
          { id: "d", text: "Nemá to význam" },
        ],
        correctAnswers: ["b"],
        explanation: "Cena určuje, ktorá cesta je výhodnejšia.",
      },
      {
        id: 62,
        type: "single",
        text: "Aký charakter majú výstupy generatívnej umelej inteligencie?",
        options: [
          { id: "a", text: "Deterministický" },
          { id: "b", text: "Pravdepodobnostný" },
          { id: "c", text: "Lineárny" },
          { id: "d", text: "Binárny" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Generatívna AI produkuje výstupy na základe pravdepodobností.",
      },
      {
        id: 63,
        type: "single",
        text: "Čo je hlavný problém generatívnej AI z pohľadu znalostných systémov?",
        options: [
          { id: "a", text: "Je príliš pomalá" },
          { id: "b", text: "Neposkytuje logickú stopu odvodzovania" },
          { id: "c", text: "Nepodporuje text" },
          { id: "d", text: "Je drahá" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Generatívna AI často nevie vysvetliť, ako dospela k výsledku.",
      },
      {
        id: 64,
        type: "single",
        text: "Čo sú deklaratívne znalosti?",
        options: [
          { id: "a", text: "Postupy riešenia problému" },
          { id: "b", text: "Fakty o svete" },
          { id: "c", text: "Algoritmy" },
          { id: "d", text: "Grafické dáta" },
        ],
        correctAnswers: ["b"],
        explanation: "Deklaratívne znalosti popisujú, čo platí.",
      },
      {
        id: 65,
        type: "single",
        text: "Čo sú procedurálne znalosti?",
        options: [
          { id: "a", text: "Fakty o objektoch" },
          { id: "b", text: "Opis stavu sveta" },
          { id: "c", text: "Postupy riešenia (napr. IF–THEN)" },
          { id: "d", text: "Dáta v databáze" },
        ],
        correctAnswers: ["c"],
        explanation: "Procedurálne znalosti opisujú, ako riešiť problém.",
      },
      {
        id: 66,
        type: "single",
        text: "Aký tvar majú pravidlá v znalostných systémoch?",
        options: [
          { id: "a", text: "FOR–WHILE" },
          { id: "b", text: "IF–THEN" },
          { id: "c", text: "TRY–CATCH" },
          { id: "d", text: "INPUT–OUTPUT" },
        ],
        correctAnswers: ["b"],
        explanation: "Pravidlá sú zapisované vo forme IF–THEN.",
      },
      {
        id: 67,
        type: "single",
        text: "Čo je dopredné zreťazenie?",
        options: [
          { id: "a", text: "Od cieľa k faktom" },
          { id: "b", text: "Od faktov k novým faktom" },
          { id: "c", text: "Náhodné usudzovanie" },
          { id: "d", text: "Optimalizácia pamäte" },
        ],
        correctAnswers: ["b"],
        explanation: "Dopredné zreťazenie je riadené údajmi.",
      },
      {
        id: 68,
        type: "single",
        text: "Čo je spätné zreťazenie?",
        options: [
          { id: "a", text: "Od faktov k cieľu" },
          { id: "b", text: "Od cieľa k podmienkam" },
          { id: "c", text: "Bez pravidiel" },
          { id: "d", text: "Lineárne spracovanie" },
        ],
        correctAnswers: ["b"],
        explanation: "Spätné zreťazenie začína cieľom a hľadá podmienky.",
      },
      {
        id: 69,
        type: "single",
        text: "Aký je problém implementácie pravidiel priamo v kóde?",
        options: [
          { id: "a", text: "Je príliš rýchla" },
          { id: "b", text: "Je neprehľadná a ťažko rozšíriteľná" },
          { id: "c", text: "Nepodporuje text" },
          { id: "d", text: "Je bezpečná" },
        ],
        correctAnswers: ["b"],
        explanation: "Pri väčších systémoch sa kód stáva neprehľadný.",
      },
      {
        id: 70,
        type: "single",
        text: "Na čom je založené logické programovanie?",
        options: [
          { id: "a", text: "Na grafike" },
          { id: "b", text: "Na logike prvého rádu" },
          { id: "c", text: "Na šifrovaní" },
          { id: "d", text: "Na databázach" },
        ],
        correctAnswers: ["b"],
        explanation: "Logické programovanie využíva logiku prvého rádu.",
      },
      {
        id: 71,
        type: "single",
        text: "Čo je fakt v znalostnom systéme?",
        options: [
          { id: "a", text: "Algoritmus" },
          { id: "b", text: "Elementárne tvrdenie považované za pravdivé" },
          { id: "c", text: "Cyklus" },
          { id: "d", text: "Graf" },
        ],
        correctAnswers: ["b"],
        explanation: "Fakt je základná pravdivá informácia o svete.",
      },
      {
        id: 72,
        type: "single",
        text: "Prečo musí AI vedieť rozlíšiť, čo sa nachádza na obrázku?",
        options: [
          { id: "a", text: "Aby vedela zrýchliť výpočty" },
          { id: "b", text: "Aby vedela generovať obrazy alebo video" },
          { id: "c", text: "Aby znížila pamäť" },
          { id: "d", text: "Aby vedela ukladať dáta" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Model musí najskôr pochopiť obsah obrazu, aby ho vedel generovať.",
      },
      {
        id: 73,
        type: "single",
        text: "Čo sa AI učí zachytávať v obraze?",
        options: [
          { id: "a", text: "Len farby" },
          { id: "b", text: "Tvary, objekty, textúry a vzťahy" },
          { id: "c", text: "Len text" },
          { id: "d", text: "Len veľkosť obrázka" },
        ],
        correctAnswers: ["b"],
        explanation:
          "AI zachytáva rôzne vizuálne vzory a vzťahy medzi objektmi.",
      },
      {
        id: 74,
        type: "single",
        text: "Ako sa v minulosti získavali príznaky z obrázkov?",
        options: [
          { id: "a", text: "Automaticky neurónovou sieťou" },
          { id: "b", text: "Ručne navrhnuté človekom" },
          { id: "c", text: "Náhodne" },
          { id: "d", text: "Pomocou databázy" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Pred nástupom deep learningu sa príznaky extrahovali ručne.",
      },
      {
        id: 75,
        type: "single",
        text: "Aká bola nevýhoda ručnej extrakcie príznakov?",
        options: [
          { id: "a", text: "Bola príliš rýchla" },
          { id: "b", text: "Závisela od návrhu človeka" },
          { id: "c", text: "Nepoužívala dáta" },
          { id: "d", text: "Bola automatická" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Výsledok závisel od schopností človeka navrhnúť príznaky.",
      },
      {
        id: 76,
        type: "single",
        text: "Čo priniesol prelom ImageNet?",
        options: [
          { id: "a", text: "Rýchlejšie CPU" },
          { id: "b", text: "Veľké označené datasety obrázkov" },
          { id: "c", text: "Nový programovací jazyk" },
          { id: "d", text: "Menšie modely" },
        ],
        correctAnswers: ["b"],
        explanation: "ImageNet umožnil trénovať modely na veľkých datasetoch.",
      },
      {
        id: 77,
        type: "single",
        text: "Koľko približne obrázkov obsahoval ImageNet dataset?",
        options: [
          { id: "a", text: "10 000" },
          { id: "b", text: "100 000" },
          { id: "c", text: "1,3 milióna" },
          { id: "d", text: "10 miliónov" },
        ],
        correctAnswers: ["c"],
        explanation: "Dataset obsahoval približne 1,3 milióna obrázkov.",
      },
      {
        id: 78,
        type: "single",
        text: "Čo je AlexNet?",
        options: [
          { id: "a", text: "Databáza obrázkov" },
          { id: "b", text: "Konvolučná neurónová sieť (CNN)" },
          { id: "c", text: "Algoritmus triedenia" },
          { id: "d", text: "Programovací jazyk" },
        ],
        correctAnswers: ["b"],
        explanation: "AlexNet je CNN model, ktorý vyhral ImageNet súťaž.",
      },
      {
        id: 79,
        type: "single",
        text: "Čo bolo hlavnou zmenou pri nástupe CNN?",
        options: [
          { id: "a", text: "Príznaky sa navrhujú ručne" },
          { id: "b", text: "Príznaky sa učia automaticky z dát" },
          { id: "c", text: "Modely nepoužívajú dáta" },
          { id: "d", text: "Používajú sa len texty" },
        ],
        correctAnswers: ["b"],
        explanation: "CNN sa učia príznaky automaticky bez zásahu človeka.",
      },
      {
        id: 80,
        type: "single",
        text: "Ako sa príznaky učia v CNN?",
        options: [
          { id: "a", text: "Náhodne" },
          { id: "b", text: "Po vrstvách od jednoduchých po komplexné" },
          { id: "c", text: "Len raz" },
          { id: "d", text: "Bez dát" },
        ],
        correctAnswers: ["b"],
        explanation: "Najprv sa učia hrany, potom zložitejšie objekty.",
      },
      {
        id: 81,
        type: "single",
        text: "Čo ukazuje jednoduchá klasifikácia obrázka?",
        options: [
          { id: "a", text: "AI vždy robí chyby" },
          { id: "b", text: "AI vie rozpoznať aj zjednodušené vzory" },
          { id: "c", text: "AI nerozumie obrázkom" },
          { id: "d", text: "AI nevie pracovať s pixelmi" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Model dokáže rozpoznať aj jednoduché alebo šumové reprezentácie.",
      },
      {
        id: 82,
        type: "single",
        text: "Čo je hlavným cieľom strojového učenia?",
        options: [
          { id: "a", text: "Zvýšiť výkon procesora" },
          { id: "b", text: "Umožniť systému učiť sa zo skúseností" },
          { id: "c", text: "Zmenšiť databázu" },
          { id: "d", text: "Zlepšiť grafiku" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Machine learning umožňuje systémom zlepšovať výkon na základe dát.",
      },
      {
        id: 83,
        type: "single",
        text: "Čo znamená pojem dataset?",
        options: [
          { id: "a", text: "Programovací jazyk" },
          { id: "b", text: "Množina dát použitá na učenie" },
          { id: "c", text: "Algoritmus" },
          { id: "d", text: "Pamäť počítača" },
        ],
        correctAnswers: ["b"],
        explanation: "Dataset je súbor dát, na ktorých sa model učí.",
      },
      {
        id: 84,
        type: "single",
        text: "Čo je tréningová množina?",
        options: [
          { id: "a", text: "Dáta na testovanie modelu" },
          { id: "b", text: "Dáta, na ktorých sa model učí" },
          { id: "c", text: "Výsledky modelu" },
          { id: "d", text: "Parametre modelu" },
        ],
        correctAnswers: ["b"],
        explanation: "Model sa trénuje na tréningovej množine.",
      },
      {
        id: 85,
        type: "single",
        text: "Na čo slúži testovacia množina?",
        options: [
          { id: "a", text: "Na učenie modelu" },
          { id: "b", text: "Na vyhodnotenie modelu" },
          { id: "c", text: "Na zmenu dát" },
          { id: "d", text: "Na optimalizáciu CPU" },
        ],
        correctAnswers: ["b"],
        explanation: "Testovacia množina slúži na overenie kvality modelu.",
      },
      {
        id: 86,
        type: "single",
        text: "Čo je model v strojovom učení?",
        options: [
          { id: "a", text: "Databáza" },
          { id: "b", text: "Matematická reprezentácia naučených vzťahov" },
          { id: "c", text: "Programovací jazyk" },
          { id: "d", text: "Graf" },
        ],
        correctAnswers: ["b"],
        explanation: "Model reprezentuje vzťahy medzi vstupmi a výstupmi.",
      },
      {
        id: 87,
        type: "single",
        text: "Čo je overfitting (preučenie)?",
        options: [
          { id: "a", text: "Model je príliš jednoduchý" },
          {
            id: "b",
            text: "Model si zapamätá tréningové dáta a zle generalizuje",
          },
          { id: "c", text: "Model je rýchly" },
          { id: "d", text: "Model nemá dáta" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Preučenie znamená, že model nefunguje dobre na nových dátach.",
      },
      {
        id: 88,
        type: "single",
        text: "Čo je underfitting?",
        options: [
          { id: "a", text: "Model sa učí príliš veľa" },
          { id: "b", text: "Model je príliš jednoduchý a nezachytí vzťahy" },
          { id: "c", text: "Model je optimálny" },
          { id: "d", text: "Model má veľa dát" },
        ],
        correctAnswers: ["b"],
        explanation: "Model nedokáže zachytiť komplexitu dát.",
      },
      {
        id: 89,
        type: "single",
        text: "Čo vyjadruje accuracy?",
        options: [
          { id: "a", text: "Rýchlosť modelu" },
          { id: "b", text: "Podiel správnych predikcií" },
          { id: "c", text: "Počet dát" },
          { id: "d", text: "Veľkosť modelu" },
        ],
        correctAnswers: ["b"],
        explanation: "Accuracy = správne predikcie / všetky predikcie.",
      },
      {
        id: 90,
        type: "single",
        text: "Prečo nestačí sledovať len accuracy?",
        options: [
          { id: "a", text: "Je príliš presná" },
          { id: "b", text: "Nezohľadňuje napr. nevyvážené dáta" },
          { id: "c", text: "Je pomalá" },
          { id: "d", text: "Nepoužíva sa" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Accuracy môže byť zavádzajúca pri nevyvážených datasetoch.",
      },
      {
        id: 91,
        type: "single",
        text: "Čo znamená generalizácia modelu?",
        options: [
          { id: "a", text: "Model si pamätá dáta" },
          { id: "b", text: "Model funguje dobre na nových dátach" },
          { id: "c", text: "Model je rýchly" },
          { id: "d", text: "Model je malý" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Generalizácia znamená schopnosť aplikovať naučené vzory na nové dáta.",
      },
    ],
  },
  dti: {
    title: "DTI – Otázky z prvej prednášky",
    description: "Distribuované technológie",
    questions: [
      {
        id: 1,
        type: "single",
        text: "Hybridný cloud je tvorený z cloudov:",
        options: [
          { id: "a", text: "Public + Private" },
          { id: "b", text: "Public + Government" },
          { id: "c", text: "Government + Community" },
          { id: "d", text: "Community + Private" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Podľa knihy hybridný cloud „poskytuje to najlepšie z modelov privátneho a verejného cloudu“ – citlivé dáta ostávajú v privátnom cloude, podporné služby idú do verejného. Vládny cloud kniha uvádza len ako príklad komunitného cloudu, nie ako súčasť hybridného. (Kniha DTI, s. 88–89)",
      },
      {
        id: 2,
        type: "single",
        text: "3-vrstvová architektúra klient–server má tieto vrstvy:",
        options: [
          { id: "a", text: "dátová, prezentačná, aplikačná" },
          { id: "b", text: "transportná, relačná, aplikačná" },
          { id: "c", text: "prezentačná, transportná, relačná" },
          { id: "d", text: "dátová, relačná, aplikačná" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Trojvrstvová architektúra sa skladá z prezentačnej vrstvy (UI), aplikačnej vrstvy (biznis logika) a dátovej vrstvy (databáza). Transportná a relačná vrstva patria do modelu OSI. (Kniha DTI, s. 33 – obr. 5-9: prezentačná, aplikačná a databázová vrstva)",
      },
      {
        id: 3,
        type: "multiple",
        text: "Distribuované databázové systémy sa vyznačujú:",
        options: [
          { id: "a", text: "DSRBD" },
          { id: "b", text: "Nízkou redundanciou dát" },
          { id: "c", text: "Automatickou replikáciou dát" },
          { id: "d", text: "Častou fragmentáciou dát" },
        ],
        correctAnswers: ["a", "c", "d"],
        explanation:
          "DDBS sú riadené distribuovaným systémom riadenia báz dát (DSRBD), dáta sa fragmentujú medzi uzly a automaticky replikujú. Replikácia redundanciu naopak zvyšuje, preto „nízka redundancia“ neplatí.",
      },
      {
        id: 4,
        type: "multiple",
        text: "DSD podľa spôsobu distribúcie delíme na systémy s:",
        options: [
          { id: "a", text: "centralizovanými dátami" },
          { id: "b", text: "individuálnymi dátami" },
          { id: "c", text: "opakovanými dátami" },
          { id: "d", text: "rozčlenenými dátami" },
        ],
        correctAnswers: ["a", "c", "d"],
        explanation:
          "Podľa spôsobu distribúcie dát rozlišujeme systémy s centralizovanými dátami, s opakovanými (replikovanými) dátami a s rozčlenenými (fragmentovanými) dátami. (Kniha DTI, s. 39–40 – kap. 5.4 uvádza aj systémy s hierarchiou údajov, s nezávislými, separátnymi a heterogénnymi dátami; „individuálne dáta“ medzi nimi nie sú.)",
      },
      {
        id: 5,
        type: "multiple",
        text: "Distribuované výpočtové prostredie DCE používa rozptýlené služby:",
        options: [
          { id: "a", text: "Remote Procedure Call – RPC" },
          { id: "b", text: "Distribuované časové služby" },
          { id: "c", text: "Správa mien a adresárov" },
          { id: "d", text: "Súborový systém NTFS" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "DCE poskytuje RPC, distribuovanú časovú službu (DTS), adresárové a menné služby (CDS/GDS), bezpečnostnú službu a distribuovaný súborový systém DFS. NTFS je lokálny súborový systém Windows.",
      },
      {
        id: 6,
        type: "single",
        text: "Ktorý systém sa vyznačuje paralelným spracovaním?",
        options: [
          { id: "a", text: "cluster" },
          { id: "b", text: "grid" },
          { id: "c", text: "cloud" },
          { id: "d", text: "stanica–server" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Podľa učebnice tvorí cluster skupina PC vzájomne prepojených sieťou, ktorá pracuje spolu ako paralelný počítač. GRID je definovaný inak – ako spojenie zdrojov geograficky nezávislých uzlov. (Učebnica, s. 53, 64) Kniha DTI (s. 108) tiež uvádza, že klastre sa uplatňujú v paralelných výpočtoch, kým grid je zameraný na distribuované vedecké výpočty z geograficky rozptýlených zdrojov.",
      },
      {
        id: 7,
        type: "single",
        text: "Čo je Distributed Hash Table (DHT)?",
        options: [
          { id: "a", text: "Distribuovaná databáza na efektívne ukladanie dát" },
          { id: "b", text: "Štruktúrovaný spôsob ukladania súborov v cloude" },
          { id: "c", text: "Metóda na sledovanie poradia udalostí" },
          { id: "d", text: "Algoritmus na zabezpečenie transakcií" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Kniha definuje DHT ako distribuovanú databázu, ktorá poskytuje mechanizmus na ukladanie a vyhľadávanie záznamov; je to typický príklad štruktúrovanej prekryvnej siete. „Sledovanie poradia udalostí“ je definícia Vector Clocks. (Kniha DTI, s. 9, 17)",
      },
      {
        id: 8,
        type: "multiple",
        text: "Podľa homogénnosti uzlov DSD delíme na:",
        options: [
          { id: "a", text: "homogénne" },
          { id: "b", text: "heterogénne" },
          { id: "c", text: "hybridné" },
        ],
        correctAnswers: ["a", "b"],
        explanation:
          "Homogénne DSD majú na všetkých uzloch rovnaký SRBD, heterogénne používajú na uzloch rôzne SRBD. (Kniha DTI, s. 26–27 – kap. 5.1 uvádza len homogénne a heterogénne DSD.)",
      },
      {
        id: 9,
        type: "multiple",
        text: "Transakcia sa vyznačuje:",
        options: [
          { id: "a", text: "atomicitou" },
          { id: "b", text: "permanentnosťou" },
          { id: "c", text: "náhodnosťou" },
          { id: "d", text: "ľubovoľným poradím podtransakcií" },
          { id: "e", text: "izolovanou návratnosťou" },
        ],
        correctAnswers: ["a", "b", "e"],
        explanation:
          "Učebnica uvádza štyri vlastnosti transakcie: atomicita (vykoná sa celá alebo vôbec), izolovaná návratnosť (odvolanie jednej transakcie neovplyvní ostatné), permanentnosť (úspešné zmeny sa zachovajú) a usporiadanosť (výsledok zodpovedá sériovému vykonaniu). Náhodnosť ani ľubovoľné poradie podtransakcií medzi ne nepatria. (Učebnica, s. 27) Kniha DTI (s. 63) uvádza vlastnosti ACID: atomicita, konzistencia, izolácia a trvanlivosť (= permanentnosť).",
      },
      {
        id: 10,
        type: "multiple",
        text: "Ktoré sú hlavné charakteristiky distribuovaných systémov?",
        options: [
          { id: "a", text: "Transparentnosť" },
          { id: "b", text: "Otvorenosť" },
          { id: "c", text: "Súťaživosť o zdroje" },
          { id: "d", text: "Bezpečnosť" },
        ],
        correctAnswers: ["a", "b", "c", "d"],
        explanation:
          "Kniha uvádza ako hlavné charakteristiky DS: transparentnosť, zdieľanie zdrojov, otvorenosť, konkurenciu/súperenie o zdroje, škálovateľnosť, odolnosť voči chybám a bezpečnosť. Všetky štyri možnosti sú teda správne. (Kniha DTI, s. 46, kap. 6.1–6.7)",
      },
      {
        id: 11,
        type: "multiple",
        text: "Ktoré modely nasadenia sú bežné v cloud computingu?",
        options: [
          { id: "a", text: "Verejný cloud" },
          { id: "b", text: "Privátny cloud" },
          { id: "c", text: "Hybridný cloud" },
          { id: "d", text: "Blockchain cloud" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Kniha uvádza modely nasadenia Public, Private, Hybrid a Community cloud computing. „Blockchain cloud“ nie je model nasadenia. (Kniha DTI, s. 88–89)",
      },
      {
        id: 12,
        type: "multiple",
        text: "Ktoré z uvedených riešení patria medzi konsenzuálne algoritmy?",
        options: [
          { id: "a", text: "Paxos" },
          { id: "b", text: "Raft" },
          { id: "c", text: "HTTP" },
          { id: "d", text: "Zookeeper" },
        ],
        correctAnswers: ["a", "b"],
        explanation:
          "Paxos a Raft sú konsenzuálne algoritmy. HTTP je aplikačný protokol a ZooKeeper je koordinačná služba (interne používa protokol ZAB), nie samotný algoritmus. (Kniha DTI, s. 71–72 – kap. 7.1.8 Konsenzusné algoritmy: Raft a Paxos.)",
      },
      {
        id: 13,
        type: "single",
        text: "Pri voľne viazaných systémoch:",
        options: [
          { id: "a", text: "má každý počítač vlastnú RAM aj OS" },
          { id: "b", text: "má každý počítač vlastnú RAM a spoločný OS" },
          { id: "c", text: "majú všetky počítače spoločnú RAM aj OS" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Vo voľne viazaných (loosely coupled) systémoch má každý uzol vlastnú pamäť aj vlastný operačný systém a komunikujú cez sieť. Spoločnú pamäť majú tesne viazané systémy. (Kniha DTI, s. 20: v multipočítačových systémoch má každý stroj vlastnú pamäť a hodiny – voľne viazané; multiprocesorové systémy zdieľajú pamäť – silne viazané.)",
      },
    ],
  },
  dtiBook: {
    title: "DTI – Otázky z učebnice",
    description: "Peter Schmidt: Distribuované spracovanie dát",
    questions: [
      {
        id: 1,
        type: "single",
        text: "Ktoré tri základné časti podľa učebného materiálu tvoria aplikáciu?",
        options: [
          { id: "a", text: "Používateľské rozhranie, aplikačné programy, dáta" },
          { id: "b", text: "Transportná, relačná a aplikačná vrstva" },
          { id: "c", text: "Používateľské rozhranie, sieťový protokol, firewall" },
          { id: "d", text: "Dátový procesor, časový server, operačný systém" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Aplikáciu tvorí používateľské rozhranie, aplikačné programy (logika systému) a dáta. (Učebnica, s. 35)",
      },
      {
        id: 2,
        type: "multiple",
        text: "Ktoré priradenia služieb sú správne podľa učebného materiálu?",
        options: [
          { id: "a", text: "TEaaS – poskytovanie testovacieho prostredia" },
          { id: "b", text: "Desktop as a Service – outsourcing virtuálnej desktopovej infraštruktúry" },
          { id: "c", text: "BaaS (Backend as a Service) – podpora vývoja mobilných aplikácií" },
          { id: "d", text: "STaaS – riadenie distribuovaných transakcií" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "TEaaS poskytuje testovacie prostredie, Desktop as a Service virtuálne desktopy a BaaS urýchľuje vývoj mobilných aplikácií. STaaS je prenájom úložného priestoru, nie riadenie transakcií. (Učebnica, s. 48, 51–52)",
      },
      {
        id: 3,
        type: "multiple",
        text: "K cieľom distribuovaného spracovania dát patria (podľa učebného materiálu)",
        options: [
          { id: "a", text: "zvýšenie objemu prenášaných dát" },
          { id: "b", text: "rozloženie záťaže" },
          { id: "c", text: "minimalizácia nákladov na komunikáciu" },
          { id: "d", text: "zvýšenie spoľahlivosti spracovania" },
        ],
        correctAnswers: ["b", "c", "d"],
        explanation:
          "Cieľmi DSD sú rozloženie záťaže, zníženie nákladov na komunikáciu a zvýšenie spoľahlivosti. Väčší objem prenášaných dát cieľom nie je. (Učebnica, s. 3)",
      },
      {
        id: 4,
        type: "multiple",
        text: "Multiprocesorové systémy sa vyznačujú (podľa učebného materiálu)",
        options: [
          { id: "a", text: "tesnou väzbou procesorov" },
          { id: "b", text: "vlastnou nezávislou RAM každého samostatného PC" },
          { id: "c", text: "jedným operačným systémom" },
          { id: "d", text: "spoločnou pamäťou a taktom" },
        ],
        correctAnswers: ["a", "c", "d"],
        explanation:
          "Tesne viazané procesory zdieľajú pamäť a taktovací systém a pracujú pod jedným OS. Samostatné PC s vlastnou RAM patria k voľne viazaným systémom. (Učebnica, s. 4)",
      },
      {
        id: 5,
        type: "multiple",
        text: "Pri systémoch s opakovanými dátami (podľa učebného materiálu)",
        options: [
          { id: "a", text: "sú rovnaké dáta uložené vo viacerých uzloch" },
          { id: "b", text: "je aktualizácia dát náročnejšia" },
          { id: "c", text: "sa všetky dáta nachádzajú výhradne v jednom uzle" },
          { id: "d", text: "sa môže zvýšiť spoľahlivosť systému" },
        ],
        correctAnswers: ["a", "b", "d"],
        explanation:
          "Replikácia ukladá rovnaké dáta vo viacerých uzloch – zvyšuje spoľahlivosť, ale sťažuje konzistentnú aktualizáciu kópií. (Učebnica, s. 7)",
      },
      {
        id: 6,
        type: "multiple",
        text: "Virtuálna privátna sieť VPN podľa materiálu využíva (podľa učebného materiálu)",
        options: [
          { id: "a", text: "zapuzdrenie IP" },
          { id: "b", text: "šifrovanú autentizáciu" },
          { id: "c", text: "šifrovanie dátovej časti" },
          { id: "d", text: "odstránenie kontroly prístupu" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "VPN využíva zapuzdrenie IP, šifrovanú autentizáciu a šifrovanie dátovej časti – vytvára zabezpečený tunel. (Učebnica, s. 14)",
      },
      {
        id: 7,
        type: "multiple",
        text: "Prispôsobivosť distribuovaných operačných systémov zahŕňa (podľa učebného materiálu)",
        options: [
          { id: "a", text: "autonómiu počítačov" },
          { id: "b", text: "migráciu procesov a prostriedkov" },
          { id: "c", text: "vyvažovanie výpočtovej záťaže" },
          { id: "d", text: "povinné riadenie každého rozhodnutia jediným procesorom" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Prispôsobivosť zabezpečuje autonómia počítačov, decentralizácia rozhodovania, migrácia procesov a automatické vyvažovanie záťaže. (Učebnica, s. 17)",
      },
      {
        id: 8,
        type: "multiple",
        text: "Distribuovaný OS s vrstvovou štruktúrou (podľa učebného materiálu)",
        options: [
          { id: "a", text: "využíva služby nižšej vrstvy" },
          { id: "b", text: "poskytuje služby vyššej vrstve" },
          { id: "c", text: "má výhradne jednu vrstvu" },
          { id: "d", text: "môže byť rozšírený ďalšími vrstvami" },
        ],
        correctAnswers: ["a", "b", "d"],
        explanation:
          "Každá vrstva využíva rozhranie nižšej vrstvy a poskytuje služby vyššej; ďalšie vrstvy systém rozširujú. (Učebnica, s. 18, 21)",
      },
      {
        id: 9,
        type: "multiple",
        text: "Cieľom fragmentácie a vhodnej alokácie dát je (podľa učebného materiálu)",
        options: [
          { id: "a", text: "zvýšenie dostupnosti dát" },
          { id: "b", text: "umiestnenie často používaných dát bližšie k miestu spotreby" },
          { id: "c", text: "zvýšenie zbytočnej sieťovej prevádzky" },
          { id: "d", text: "minimalizácia nákladov na komunikáciu" },
        ],
        correctAnswers: ["a", "b", "d"],
        explanation:
          "Fragmentácia a umiestnenie dát bližšie k miestu použitia znižujú prenos po sieti, zvyšujú dostupnosť a efektivitu spracovania požiadaviek. (Učebnica, s. 24, 27)",
      },
      {
        id: 10,
        type: "multiple",
        text: "K pesimistickým metódam synchronizácie patria (podľa učebného materiálu)",
        options: [
          { id: "a", text: "zámka" },
          { id: "b", text: "časová značka" },
          { id: "c", text: "hlasovanie" },
          { id: "d", text: "odklad kontroly konfliktu výhradne do zápisu" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Pesimistické metódy sú zámky, časové značky, hlasovanie a time-out. Kontrola konfliktu až pri zápise je optimistický prístup. (Učebnica, s. 30)",
      },
      {
        id: 11,
        type: "multiple",
        text: "Systém master–slave sa vyznačuje (podľa učebného materiálu)",
        options: [
          { id: "a", text: "jedným riadiacim procesom rozdeľujúcim požiadavky" },
          { id: "b", text: "špecializáciou podriadených procesorov" },
          { id: "c", text: "možným zahltením riadiaceho procesu" },
          { id: "d", text: "úplnou absenciou riadiaceho procesu" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Master rozdeľuje požiadavky, podriadené procesory sú špecializované. Úzkym miestom je možné zahltenie riadiaceho procesu. (Učebnica, s. 32)",
      },
      {
        id: 12,
        type: "multiple",
        text: "K hlavným charakteristikám cloud computingu patria (podľa učebného materiálu)",
        options: [
          { id: "a", text: "škálovateľnosť" },
          { id: "b", text: "merateľnosť služieb" },
          { id: "c", text: "platba za spotrebované prostriedky (pay as you go)" },
          { id: "d", text: "pevná kapacita bez možnosti prispôsobenia záťaži" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Cloud sa dynamicky škáluje, meria spotrebu a umožňuje platiť len za skutočne využité prostriedky. (Učebnica, s. 40–41)",
      },
      {
        id: 13,
        type: "multiple",
        text: "Ktoré priradenia cloudových služieb sú správne (podľa učebného materiálu)",
        options: [
          { id: "a", text: "STaaS – prenájom úložného priestoru" },
          { id: "b", text: "SECaaS – bezpečnostné služby" },
          { id: "c", text: "Data as a Service – poskytovanie dát na požiadanie" },
          { id: "d", text: "Desktop as a Service – výhradne fyzický predaj PC" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "STaaS poskytuje úložisko, SECaaS bezpečnostné služby, Data as a Service prístup k dátam. Desktop as a Service poskytuje virtuálne desktopy. (Učebnica, s. 48–51)",
      },
      {
        id: 14,
        type: "multiple",
        text: "GRID computing sa vyznačuje (podľa učebného materiálu)",
        options: [
          { id: "a", text: "využívaním nevyužitých výpočtových zdrojov zariadení" },
          { id: "b", text: "heterogénnymi architektúrami a OS" },
          { id: "c", text: "využívaním middleware na spoluprácu uzlov" },
          { id: "d", text: "povinným umiestnením všetkých uzlov do jednej miestnosti" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "GRID spája geograficky nezávislé, aj heterogénne zdroje; spoluprácu uzlov riadi middleware a využíva sa voľný výpočtový výkon. (Učebnica, s. 53–54)",
      },
      {
        id: 15,
        type: "multiple",
        text: "Ktoré tvrdenia o klastroch a gridových projektoch sú správne (podľa učebného materiálu)",
        options: [
          { id: "a", text: "klaster tvoria počítače prepojené sieťou a pracujúce ako paralelný počítač" },
          { id: "b", text: "Folding@home sa zaoberá skladaním proteínov" },
          { id: "c", text: "BOINC je otvorená platforma distribuovaných výpočtov" },
          { id: "d", text: "SETI@home sa zaoberá výhradne zálohovaním podnikových databáz" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Klaster spája počítače na paralelné úlohy; Folding@home skúma skladanie proteínov, BOINC je platforma distribuovaných výpočtov a SETI@home analyzuje rádiové signály. (Učebnica, s. 59–61, 64)",
      },
      {
        id: 16,
        type: "multiple",
        text: "SOA (servisne orientovaná architektúra) je založená na (podľa učebného materiálu)",
        options: [
          { id: "a", text: "integrácii procesov a aplikácií pomocou špecifických IT služieb" },
          { id: "b", text: "jedinom veľkom nedeliteľnom programe" },
          { id: "c", text: "malých modulárnych komponentoch a službách" },
          { id: "d", text: "zákaze opakovaného využitia služieb" },
        ],
        correctAnswers: ["a", "c"],
        explanation:
          "SOA skladá systém z modulárnych služieb, ktoré umožňujú integrovať procesy a aplikácie, namiesto jedného veľkého monolitu. (Učebnica, s. 64)",
      },
      {
        id: 17,
        type: "multiple",
        text: "Ktoré tvrdenia o OLTP, OLAP a úrovniach riadenia sú správne (podľa učebného materiálu)",
        options: [
          { id: "a", text: "OLTP spracúva veľké množstvo drobných transakcií v reálnom čase" },
          { id: "b", text: "OLAP podporuje analytické spracovanie agregovaných a historických dát" },
          { id: "c", text: "EIS podporuje strategické riadenie, MIS taktické" },
          { id: "d", text: "OLAP slúži výhradne na rutinné zadávanie aktuálnych transakcií" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "OLTP obsluhuje bežné operačné transakcie, OLAP analýzu pre taktické a strategické riadenie. EIS zodpovedá strategickej, MIS taktickej úrovni; TPS spracúva transakcie. (Učebnica, s. 65–67)",
      },
    ],
  },
  dtiBookExtra: {
    title: "DTI – Ďalšie možné otázky",
    description: "Peter Schmidt: Distribuované spracovanie dát",
    questions: [
      {
        id: 1,
        type: "multiple",
        text: "Čo je charakteristické pre cloud computing podľa jeho definície?",
        options: [
          { id: "a", text: "Fyzická infraštruktúra je pre užívateľa skrytá" },
          { id: "b", text: "Užívateľ musí vlastniť všetky fyzické servery" },
          { id: "c", text: "Výpočtový výkon možno poskytovať ako službu cez internet" },
          { id: "d", text: "Diskovú kapacitu nemožno poskytovať ako službu" },
        ],
        correctAnswers: ["a", "c"],
        explanation:
          "Fyzická infraštruktúra je pred používateľom skrytá; výpočtový výkon aj disková kapacita sa poskytujú ako služba cez internet pomocou virtualizácie. (Učebnica, s. 39)",
      },
      {
        id: 2,
        type: "multiple",
        text: "Ktoré vlastnosti DDBS sú uvedené na snímkach „Charakteristika vlastností DDBS“?",
        options: [
          { id: "a", text: "Nezávislosť od fragmentácie" },
          { id: "b", text: "Závislosť od centrálneho uzla" },
          { id: "c", text: "Nezávislosť od duplikácie" },
          { id: "d", text: "Nezávislosť od umiestnenia dát" },
        ],
        correctAnswers: ["a", "c", "d"],
        explanation:
          "Učebnica uvádza nezávislosť od fragmentácie, od duplikácie a od umiestnenia dát. Uvádza tiež nezávislosť od centrálneho uzla – závislosť od neho vlastnosťou DDBS nie je. (Učebnica, s. 23–24)",
      },
      {
        id: 3,
        type: "multiple",
        text: "Aké druhy fragmentácie dát uvádza učebný materiál?",
        options: [
          { id: "a", text: "Horizontálna" },
          { id: "b", text: "Vertikálna" },
          { id: "c", text: "Kombinovaná" },
          { id: "d", text: "Transakčná" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Fragmentácia môže byť horizontálna (delenie riadkov), vertikálna (delenie stĺpcov) alebo kombinovaná. Transakčná fragmentácia neexistuje. (Učebnica, s. 27)",
      },
      {
        id: 4,
        type: "multiple",
        text: "Ktoré tvrdenia sú uvedené na snímke „Vlastnosti DSD“?",
        options: [
          { id: "a", text: "Procesory sú územne rozložené a vzájomne prepojené" },
          { id: "b", text: "Distribuované sú dáta aj výpočtové kapacity" },
          { id: "c", text: "Procesy vzájomne súťažia o zdroje" },
          { id: "d", text: "Všetky dáta aj výpočtové kapacity musia byť v jedinom uzle" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Procesory sú územne rozložené a prepojené systémom prenosu dát, distribuované sú dáta aj výpočtové kapacity a procesy vzájomne súťažia o zdroje. (Učebnica, s. 4)",
      },
      {
        id: 5,
        type: "multiple",
        text: "Pri centralizovanom spracovaní dát",
        options: [
          { id: "a", text: "sa spracovanie vykonáva len v jednom uzle" },
          { id: "b", text: "sú všetky funkcie rozptýlené medzi uzlami" },
          { id: "c", text: "sú dáta a riadenie centralizované" },
          { id: "d", text: "je nevyhnutná autonómia všetkých uzlov" },
        ],
        correctAnswers: ["a", "c"],
        explanation:
          "Centralizované spracovanie prebieha v jednom uzle, v ktorom sú sústredené technické prostriedky, dáta, riadenie aj funkcie aplikácií. (Učebnica, s. 2)",
      },
      {
        id: 6,
        type: "single",
        text: "Čo znamená transparencia DSD?",
        options: [
          { id: "a", text: "povinnosť používateľa poznať adresu každého uzla" },
          { id: "b", text: "schopnosť systému javiť sa používateľovi ako jeden celok" },
          { id: "c", text: "spracovanie bez komunikácie medzi uzlami" },
          { id: "d", text: "úplné odstránenie všetkých porúch" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Transparencia znamená jednotný vonkajší obraz systému – jeho distribuovaná vnútorná štruktúra je pred používateľom skrytá. (Učebnica, s. 2)",
      },
      {
        id: 7,
        type: "single",
        text: "Transparencia umiestnenia umožňuje",
        options: [
          { id: "a", text: "prístup k objektom bez znalosti ich umiestnenia" },
          { id: "b", text: "iba lokálny prístup k dátam" },
          { id: "c", text: "zmenu prístupových práv pri každom presune" },
          { id: "d", text: "povinné zadávanie fyzickej adresy zdroja" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Používateľ pristupuje k objektu bez toho, aby vedel, v ktorom uzle je fyzicky uložený. (Učebnica, s. 3)",
      },
      {
        id: 8,
        type: "multiple",
        text: "Pri architektúre klient/server",
        options: [
          { id: "a", text: "sa požiadavky spracúvajú na serveri" },
          { id: "b", text: "klient požaduje službu od iného softvérového procesu" },
          { id: "c", text: "server nikdy nespolupracuje s ďalším serverom" },
          { id: "d", text: "spracovanie prebieha výhradne na pracovnej stanici" },
        ],
        correctAnswers: ["a", "b"],
        explanation:
          "Klient požaduje službu, server požiadavku spracuje. Servery môžu spolupracovať aj navzájom. (Učebnica, s. 8)",
      },
      {
        id: 9,
        type: "single",
        text: "Na rozdiel od bežnej počítačovej siete sa DSD používateľovi javí ako",
        options: [
          { id: "a", text: "sústava diskov s povinným manuálnym výberom" },
          { id: "b", text: "virtuálny jednopočítačový systém" },
          { id: "c", text: "systém bez riadiacich funkcií" },
          { id: "d", text: "samostatný nesieťový počítač" },
        ],
        correctAnswers: ["b"],
        explanation:
          "DSD sám zabezpečuje riadenie, skrýva umiestnenie uzlov a dát a javí sa ako virtuálny jednopočítačový systém. (Učebnica, s. 8)",
      },
      {
        id: 10,
        type: "multiple",
        text: "Informačná bezpečnosť chráni dáta pred",
        options: [
          { id: "a", text: "stratou" },
          { id: "b", text: "zanesením chýb" },
          { id: "c", text: "zneužitím" },
          { id: "d", text: "každým oprávneným čítaním" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Informačná bezpečnosť chráni dáta pred stratou, zanesením chýb a zneužitím – nie pred oprávneným čítaním. (Učebnica, s. 10)",
      },
      {
        id: 11,
        type: "multiple",
        text: "Autorizácia určuje",
        options: [
          { id: "a", text: "ktorý používateľ má prístup ku ktorým súborom" },
          { id: "b", text: "či je povolené čítanie alebo aj zápis" },
          { id: "c", text: "či má server verejný šifrovací kľúč" },
          { id: "d", text: "totožnosť používateľa pomocou hesla" },
        ],
        correctAnswers: ["a", "b"],
        explanation:
          "Autorizácia určuje prístupové práva a povolené operácie. Overenie totožnosti (napr. heslom) je autentifikácia. (Učebnica, s. 12)",
      },
      {
        id: 12,
        type: "single",
        text: "Pri symetrickom šifrovaní sa používa",
        options: [
          { id: "a", text: "verejný kľúč na šifrovanie a súkromný na dešifrovanie" },
          { id: "b", text: "jeden kľúč na šifrovanie aj dešifrovanie" },
          { id: "c", text: "iba kontrolný súčet bez kľúča" },
          { id: "d", text: "výhradne verejný kľúč bez možnosti dešifrovania" },
        ],
        correctAnswers: ["b"],
        explanation:
          "Symetrické šifrovanie používa jeden tajný kľúč na šifrovanie aj dešifrovanie. Pár verejný/súkromný kľúč je asymetrické šifrovanie. (Učebnica, s. 11)",
      },
      {
        id: 13,
        type: "multiple",
        text: "Podľa štruktúry distribuované OS rozlišujeme",
        options: [
          { id: "a", text: "s monolitickým jadrom" },
          { id: "b", text: "s vrstvovou štruktúrou" },
          { id: "c", text: "s modelom klient/server" },
          { id: "d", text: "s modelom OLAP" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Distribuované OS majú monolitické jadro, vrstvovú štruktúru alebo model klient/server. OLAP je analytické spracovanie dát. (Učebnica, s. 14)",
      },
      {
        id: 14,
        type: "single",
        text: "Distribuovaný databázový systém je",
        options: [
          { id: "a", text: "množina logicky zviazaných databáz v uzloch prepojených sieťou" },
          { id: "b", text: "databáza bez akejkoľvek logickej väzby medzi uzlami" },
          { id: "c", text: "výhradne jedna tabuľka na jednom počítači" },
          { id: "d", text: "iba komunikačný protokol" },
        ],
        correctAnswers: ["a"],
        explanation:
          "DDBS je množina logicky zviazaných lokálnych databáz v uzloch prepojených sieťou. (Učebnica, s. 22)",
      },
      {
        id: 15,
        type: "multiple",
        text: "Lokálna autonómia DDBS znamená, že",
        options: [
          { id: "a", text: "všetky činnosti uzla riadi iný centrálny uzol" },
          { id: "b", text: "činnosti daného uzla sú riadené týmto uzlom" },
          { id: "c", text: "lokálnemu uzlu prináleží ochrana a integrita jeho dát" },
          { id: "d", text: "lokálne dáta nesmú byť dostupné z iných uzlov" },
        ],
        correctAnswers: ["b", "c"],
        explanation:
          "Uzol riadi vlastné činnosti a zodpovedá za ochranu a integritu svojich dát, ktoré však môžu byť dostupné aj z iných uzlov. (Učebnica, s. 23)",
      },
      {
        id: 16,
        type: "multiple",
        text: "K základným komponentom funkčného modelu DSRBD patria",
        options: [
          { id: "a", text: "časový server" },
          { id: "b", text: "používateľský procesor UP" },
          { id: "c", text: "dátový procesor DP" },
          { id: "d", text: "sieťový firewall" },
        ],
        correctAnswers: ["b", "c"],
        explanation:
          "Používateľský procesor (UP) interpretuje požiadavky, kontroluje práva a globálne optimalizuje dopyt. Dátový procesor (DP) zabezpečuje lokálny prístup, konzistenciu a fyzickú prácu s databázou. (Učebnica, s. 25–26)",
      },
      {
        id: 17,
        type: "single",
        text: "Kde je podľa snímky „Efektívne spracovanie požiadavky“ umiestnený replikovaný katalóg slovníka dát?",
        options: [
          { id: "a", text: "len v uzle používateľa" },
          { id: "b", text: "v jednom centrálnom uzle" },
          { id: "c", text: "v každom uzle" },
          { id: "d", text: "iba mimo distribuovanej siete" },
        ],
        correctAnswers: ["c"],
        explanation:
          "Replikovaný katalóg je v každom uzle. Centralizovaný katalóg je v jednom uzle, lokálny má každý uzol vlastný. (Učebnica, s. 26)",
      },
      {
        id: 18,
        type: "single",
        text: "Globálna (distribuovaná) transakcia",
        options: [
          { id: "a", text: "pracuje so zdrojmi rozptýlenými do viacerých uzlov" },
          { id: "b", text: "má všetky zdroje iba v jednom uzle" },
          { id: "c", text: "je vždy iba dávková" },
          { id: "d", text: "nemôže obsahovať podtransakcie" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Globálna transakcia pracuje so zdrojmi viacerých uzlov. Lokálna transakcia je obmedzená na jeden uzol. (Učebnica, s. 28)",
      },
      {
        id: 19,
        type: "multiple",
        text: "Úlohou modulu riadenia transakcií je",
        options: [
          { id: "a", text: "analyzovať požiadavky transakcie" },
          { id: "b", text: "rozdeliť transakcie na podtransakcie" },
          { id: "c", text: "spojiť medzivýsledky a odovzdať výsledok používateľovi" },
          { id: "d", text: "nahradiť operačný systém všetkých uzlov" },
        ],
        correctAnswers: ["a", "b", "c"],
        explanation:
          "Modul analyzuje transakciu, rozdelí ju na podtransakcie, spojí medzivýsledky a odovzdá výsledok. Operačný systém nenahrádza. (Učebnica, s. 28)",
      },
      {
        id: 20,
        type: "single",
        text: "Optimistické metódy synchronizácie sú vhodné najmä",
        options: [
          { id: "a", text: "pri nízkej pravdepodobnosti kolízie" },
          { id: "b", text: "ak je nutné uzamknúť objekt už pri každom čítaní" },
          { id: "c", text: "ak systém nemá kontrolovať konflikty" },
          { id: "d", text: "pri povinnom zablokovaní všetkých uzlov" },
        ],
        correctAnswers: ["a"],
        explanation:
          "Optimistický prístup predpokladá zriedkavé konflikty – kontroluje ich až pri zápise namiesto vopred zamknutého objektu. (Učebnica, s. 30)",
      },
      {
        id: 21,
        type: "multiple",
        text: "Pri dvojfázovom potvrdzovacom protokole (2PC)",
        options: [
          { id: "a", text: "sa v prvej fáze zisťuje úspešnosť čiastkových transakcií" },
          { id: "b", text: "sa pri úspechu všetkých účastníkov vykoná Commit" },
          { id: "c", text: "sa pri neúspechu účastníka vždy zachovajú čiastočné zmeny" },
          { id: "d", text: "sa pri neúspechu vykoná Rollback" },
        ],
        correctAnswers: ["a", "b", "d"],
        explanation:
          "V prvej fáze čiastkové transakcie hlásia primárnej transakcii úspech alebo neúspech. V druhej fáze sa pri úspechu všetkých vykoná Commit, inak Rollback. (Učebnica, s. 31)",
      },
      {
        id: 22,
        type: "multiple",
        text: "K nevýhodám distribuovaného aplikačného podsystému patria",
        options: [
          { id: "a", text: "náročnejšia aktualizácia a synchronizácia dát" },
          { id: "b", text: "nižšia zložitosť každého distribuovaného systému" },
          { id: "c", text: "vyššie nároky na ochranu dát" },
          { id: "d", text: "väčšie nároky na riadenie distribuovaných transakcií" },
        ],
        correctAnswers: ["a", "c", "d"],
        explanation:
          "Distribuované aplikácie sú náročnejšie na synchronizáciu dát, riadenie transakcií, ochranu dát a správu. (Učebnica, s. 35)",
      },
      {
        id: 23,
        type: "multiple",
        text: "Remote Procedure Call (RPC) umožňuje",
        options: [
          { id: "a", text: "volanie procedúry na vzdialenom uzle" },
          { id: "b", text: "skryť pred používateľom, či procedúra beží lokálne alebo vzdialene" },
          { id: "c", text: "výhradne lokálne spracovanie bez siete" },
          { id: "d", text: "nahradiť všetky mechanizmy autentizácie" },
        ],
        correctAnswers: ["a", "b"],
        explanation:
          "RPC umožňuje volať vzdialenú procedúru ako lokálnu – miesto vykonania je skryté. Bezpečnostné mechanizmy nenahrádza. (Učebnica, s. 38)",
      },
      {
        id: 24,
        type: "single",
        text: "Ktorý model poskytuje CPU, RAM, dátový priestor a sieťové služby ako infraštruktúru?",
        options: [
          { id: "a", text: "SaaS" },
          { id: "b", text: "PaaS" },
          { id: "c", text: "IaaS" },
          { id: "d", text: "TEaaS" },
        ],
        correctAnswers: ["c"],
        explanation:
          "IaaS poskytuje výpočtovú, sieťovú a úložnú infraštruktúru. PaaS je vývojová platforma, SaaS hotový softvér, TEaaS testovacie prostredie. (Učebnica, s. 43–45, 51)",
      },
      {
        id: 25,
        type: "single",
        text: "PaaS (Platform as a Service) poskytuje",
        options: [
          { id: "a", text: "výhradne hotovú koncovú aplikáciu" },
          { id: "b", text: "platformu na návrh, vývoj, testovanie a nasadenie aplikácií" },
          { id: "c", text: "iba prenájom diskového priestoru" },
          { id: "d", text: "iba ochranu pred malvérom" },
        ],
        correctAnswers: ["b"],
        explanation:
          "PaaS poskytuje prostredie pre celý životný cyklus aplikácie – návrh, vývoj, testovanie a nasadenie – bez lokálnej inštalácie platformy. (Učebnica, s. 45)",
      },
      {
        id: 26,
        type: "multiple",
        text: "Pre SaaS je charakteristické",
        options: [
          { id: "a", text: "poskytovanie softvéru cez internet" },
          { id: "b", text: "centrálna správa softvéru poskytovateľom" },
          { id: "c", text: "nutnosť prevádzkovať celú infraštruktúru u zákazníka" },
          { id: "d", text: "využívanie služby prostredníctvom internetového pripojenia" },
        ],
        correctAnswers: ["a", "b", "d"],
        explanation:
          "SaaS je hotová aplikácia ako služba spravovaná poskytovateľom; zákazník sa pripája cez internet a infraštruktúru neprevádzkuje. (Učebnica, s. 45–46)",
      },
    ],
  },
};
