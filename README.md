# Audio Lab: Mixpult — odovzdávací systém s AI hodnotením

Statická webová aplikácia (`index.html`) + Vercel serverless funkcie v `api/`, ktoré bezpečne volajú Anthropic API,
ukladajú hodnotenie do databázy a poskytujú učiteľovi tabuľku známok. API kľúč sa nikdy neposiela do prehliadača.
Rovnaká architektúra ako MIDI Keys, OBS Lab a Insta360 Lab (kód triedy, osobný PIN, tímy aj samostatná práca,
Google Drive odkaz, ručné známky, CSV export, ústne preskúšanie).

## Štruktúra projektu

```
.
├── index.html                  # aplikácia: odovzdávanie (žiaci) + tabuľka známok (učiteľ)
├── mixpult_tutorial.html       # učebnica (teória → zadanie → riešenie, 10 kapitol)
├── mixpult_tutorial_links.js   # mapa: cvičenie → kapitola učebnice + súvisiace témy
├── img/                        # 10 ilustrácií zapojenia (mx01.jpg … mx10.jpg)
├── api/
│   ├── evaluate.js             # overí PIN a odovzdanie, SÁM zloží prompt, zavolá Anthropic API, uloží výsledok
│   ├── config.js               # verejne: zoznam žiakov triedy podľa KÓDU TRIEDY
│   ├── teacher.js              # chránené heslom: tabuľka, triedy, PIN-y, ústne preskúšanie, ručné známky
│   ├── _prompt.js              # systémový prompt (pôvodná rubrika Audio Labu) + bezpečnostné pravidlá — len na serveri
│   ├── _exercises.js           # zadania, kritériá a referenčné údaje — len na serveri
│   ├── _pin.js, _similar.js, _oral.js, _guard.js, _db.js
├── test/                       # automatické testy (npm test)
├── package.json, package-lock.json
├── .gitignore
└── README.md
```

## Cvičenia a hodnotenie

Všetkých 10 cvičení môže žiak robiť **samostatne alebo v tíme (2–4 členovia)**. Kritériá sú pre všetky rovnaké:
technická funkčnosť a nastavenie pultu 30, kvalita zvuku (audio) 25, splnenie kontrolného zoznamu 20, dokumentácia
a pochopenie 25 (spolu 100 b.). Známka: 86–100 = 1, 70–85 = 2, 56–69 = 3, 40–55 = 4, 0–39 = 5.

Pravidlá z pôvodného Audio Labu ostali: samotný Selfcheck nestačí na vysoké skóre, bez dôkazu (obrázok alebo konkrétny
komentár) je strop nízky, a AI nevie posúdiť zvuk z videa ani audio súborov — preto je kritérium **audio bez priloženého
obrázka obmedzené na 40 %** maxima (10 b.). Nastavuje sa v `api/_exercises.js` (`noImageCap`).

Zadania, kritériá a checklisty sú v `api/_exercises.js` aj v poli `EX` v `index.html` — pri úprave zmeň oba súbory.

## Učebnica

`mixpult_tutorial.html` a `mixpult_tutorial_links.js` musia ležať v rovnakom priečinku ako `index.html`. Aplikácia z nich
ponúka tlačidlo „Otvoriť celú učebnicu“ v hlavičke a pri každom cvičení odkaz na jeho kapitolu, súvisiace témy a slovník.
Odkazy sa upravujú v `mixpult_tutorial_links.js`.

## Bezpečnosť

Server rozhoduje o všetkom dôležitom, prehliadač posiela len údaje žiaka (`meta` + obrázky).
- **Prompt, model (`claude-haiku-4-5-20251001`) a limity určuje server.** Požiadavka so `system`, `messages`, `model` alebo
  `max_tokens` sa odmietne. Kritériá a ich maximá sú na serveri.
- **Osobný PIN** (4 číslice) pri každom odovzdaní; v databáze je len hash so soľou; 5 chýb = zámok na 5 minút.
- **Komentár žiaka je nedôveryhodný údaj**: pokus o ovplyvnenie AI (🚩) obmedzí výsledok a označí odovzdanie.
- **Kontrola kopírovania (🔁)** a **ústne preskúšanie (🗣)**: pomôcky pre učiteľa, známku samy nemenia.
- **Limity:** 6 odovzdaní na žiaka a cvičenie za 5 minút; 300 požiadaviek na IP za 5 minút.

Zmeny oproti predošlej verzii sú v `README-ZMENY.md`.

## Nasadenie

1. **GitHub:** nahraj všetko z tohto balíka **naraz v jednom commite** (vrátane `api/`, `img/`, `test/`,
   `package-lock.json` a súboru `.gitignore`). Priečinky pretiahni celé, nie po jednom súbore.
2. **Vercel:** Add New → Project → repozitár, Framework Preset **Other**.
3. **Environment Variables** (Production, Preview aj Development), potom Redeploy:
   - `ANTHROPIC_API_KEY` — **nový kľúč len pre tento projekt**, `TEACHER_PASSWORD`,
   - `PIN_SALT` — dlhý náhodný text, **rovnaký ako v ostatných projektoch** so spoločnou databázou; neskôr ho nemeň,
   - premenné databázy (`KV_REST_API_URL` + `KV_REST_API_TOKEN` alebo `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`).
     Ak už databázu máš z iného projektu, pripoj tú istú — triedy aj PIN-y sa zdieľajú.
4. **Prvé spustenie:** Učiteľský prehľad → heslo → vyber triedu. Ak trieda vznikla ešte v starom Mixpulte a nemá kód,
   klikni **Nový kód**. Potom **PIN-y žiakov** → *Vytvoriť chýbajúce PIN-y* → *Vytlačiť lístky* a daj žiakom kód triedy.
5. Anthropic Console: dedikovaný Workspace, mesačný limit a upozornenia na 50 % a 80 %.
6. Testy na vlastnom počítači: `npm install` a `npm test`.

## Ako to funguje

- **Povinné pri odovzdaní:** meno zo zoznamu, osobný PIN, aspoň jeden súbor, komentár (min. 15 znakov) a odkaz na Google Drive.
- **Hodnotenie ukladá server.** Body kritérií a známku prepočíta server (kritériá sa orežú na maximum, `total` je súčet).
- **Opakované odovzdanie:** uchová sa posledných 10 pokusov, do tabuľky ide najlepší.
- **Ak AI zlyhá,** odovzdanie sa zaznamená ako „čaká na ručné hodnotenie“ a známku zadáš ručne.
- **Model:** predvolene `claude-haiku-4-5-20251001`; zmena cez premennú prostredia `EVAL_MODEL` + Redeploy.
