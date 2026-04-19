import { QuizData } from "@/types/quiz";

export const quizData: QuizData = {
  guaranteed: {
    title: "Testy z minulého roka",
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
        text: "Aký je hlavný predpoklad Naívneho Bayesovho klasifikátora?",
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
          "Naivný Bayesov klasifikátor predpokladá nezávislosť vstupných atribútov, čo zjednodušuje výpočet pravdepodobností.",
      },
      {
        id: 6,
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
        id: 7,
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
        id: 8,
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
        id: 9,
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
        id: 10,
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
        id: 11,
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
        correctAnswers: ["b"],
        explanation:
          "Uniform-cost search vždy rozvíja uzol s najmenšími doterajšími nákladmi (najnižšou hodnotou cesty). V danom stave má najnižšiu hodnotu uzol D.",
      },
      {
        id: 12,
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
        id: 13,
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
        id: 14,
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
        id: 15,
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
        id: 16,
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
        id: 17,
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
        id: 18,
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
        id: 19,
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
        id: 20,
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
        id: 21,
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
        id: 22,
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
        id: 23,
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
        id: 24,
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
        id: 25,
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
        id: 26,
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
    title: "Možné otázky ohľadom obsahu prednášky",
    description: "",
    questions: [],
  },
};
