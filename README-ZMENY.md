# Mixpult: verzia 3 (server rozhoduje, kód triedy, osobný PIN)

## Prečo
Predošlá verzia posielala z prehliadača celý prompt, model, `max_tokens` aj správy (`evaluate.js` ich len preposlal Anthropicu).
Kto poznal adresu, mohol cez konzolu meniť hodnotenie aj používať tvoj API kľúč na čokoľvek; žiaci si mohli vybrať meno spolužiaka
a odovzdať za neho.

## Čo je nové
- Server skladá prompt (pôvodná rubrika Audio Labu doslovne + bezpečnostné pravidlá), model a limity sú pevné.
- Kód triedy namiesto „aktívnej triedy“: žiak vidí len zoznam svojej triedy; žiaci z viacerých tried môžu používať appku naraz.
- Osobný PIN, výber odovzdávajúceho pri tíme, kontrola kopírovania (🔁), upozornenie na pokus o manipuláciu (🚩), ústne preskúšanie (🗣).
- Limity počtu odovzdaní a požiadaviek.
- Ilustrácie zapojenia sú súbory v `img/` (nie vložené v `index.html`): `index.html` má asi 130 KB namiesto 867 KB.
- Tutoriál je priamo pri cvičení (zadanie, vybavenie, schéma zapojenia, postup, očakávaný výsledok, odkazy do učebnice).

## Čo ostalo
Všetkých 10 cvičení, ich texty, checklisty, tutoriály, schémy zapojenia, ilustrácie, učebnica `mixpult_tutorial.html` aj
`mixpult_tutorial_links.js`. Kritériá 30 / 25 / 20 / 25 a pravidlá hodnotenia z Audio Labu.

## Čo je iné
- Odkaz na Google Drive je povinný (bol aj predtým) a PIN je nový.
- Roly v tíme sú nové (návrh pre každé cvičenie v `plan` v `index.html` a `api/_exercises.js`); uprav podľa seba.
- Metodická príručka v aplikácii pre Mixpult nie je.
- Staré odovzdania z predošlej verzie ostanú v databáze (rovnaký kľúč `mixpult` a rovnaký formát záznamu). Ich zobrazenie v novej tabuľke som s reálnymi starými dátami neskúšala; po nasadení si otvor starú triedu a skontroluj.
- `.gitignore`: tvoj stiahnutý súbor sa volal `download`. V tomto balíku je správne pomenovaný.
