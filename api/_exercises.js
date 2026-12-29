// api/_exercises.js (Mixpult) — zadania, kritériá a referenčné údaje cvičení. Žijú LEN na serveri.
// Kritériá sú pre všetky cvičenia rovnaké (tech 30, audio 25, checklist 20, doc 25). Pri zmene uprav tento súbor AJ pole EX v index.html.
// noImageCap: kritérium, ktoré AI bez priloženého obrázka nevie overiť (zvuk) — najviac tento podiel maxima.
export const EXERCISES = {
 "1": {
  "id": "1",
  "title": "Základy signálovej cesty a USB smerovania",
  "goal": "Pochopiť, ako sa zvuk dostane z mikrofónu cez mixpult do DAW a späť do slúchadiel. Naučiť sa správne nastaviť Gain, routing a nahrať testovaciu vzorku.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Technik pultu",
   "Operátor DAW",
   "Hovoriaci"
  ],
  "plan": [
   {
    "r": "Technik pultu",
    "t": "zapojí mikrofón, nastaví GAIN a fadery"
   },
   {
    "r": "Operátor DAW",
    "t": "nastaví vstup USB Audio Codec a nahrá vzorku"
   },
   {
    "r": "Hovoriaci",
    "t": "hovorí do mikrofónu a kontroluje odposluch"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Správne zapojený mikrofón XLR-XLR do CH1",
   "Nastavený GAIN tak, aby signál neclipoval (špičky -12 až -6 dBFS)",
   "V DAW vytvorená mono stopa a nastavený vstup z USB Audio Codec",
   "Nahraná 10-sekundová vzorka s čistým, neskresleným signálom"
  ],
  "ref": "Fyzicky prepoj dynamický mikrofón s mixpultom Behringer X1222USB, správne nastav vstupnú citlivosť (Gain) na mono kanáli a nasmeruj digitálny stereo signál cez USB rozhranie do DAW na PC, kde nahráš testovaciu stopu. Očakávaný výsledok: Čistý, neskreslený digitálny záznam v DAW s optimálnou špičkovou úrovňou okolo −12 až −6 dBFS. Slúchadlový odposluch funguje bez počuteľného oneskorenia (latencie). Postup podľa učebnice: (1) Prepoj USB káblom zadný panel mixpultu s PC. V operačnom systéme aj v DAW nastav audio zariadenie na „USB Audio Codec“. (2) Stiahni šavle MAIN MIX a fader CH1 úplne nadol. (3) Zapoj mikrofón do XLR vstupu na kanáli 1 (CH1 MIC). (4) Hovor do mikrofónu a pomaly otáčaj potenciometrom GAIN v smere hodinových ručičiek, kým dióda LEVEL SET (CLIP) nezačne blikať výhradne pri najhlučnejších špičkách. (5) Vytiahni fader CH1 a fader MAIN MIX na úroveň 0 dB. (6) V hlavnej sekcii aktivuj tlačidlo 2-TR/USB TO MAIN (alebo PHONES) pre monitoring. (7) V DAW vytvor novú mono stopu, zapni nahrávanie (Record Arm) a nahraj 10 sekúnd textu.",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "2": {
  "id": "2",
  "title": "Slepý test mikrofónov a proximity efektu",
  "goal": "Naučiť sa vnímať rozdiely medzi dynamickým a kondenzátorovým mikrofónom a pochopiť vplyv vzdialenosti na frekvenčnú charakteristiku.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Technik pultu",
   "Hovoriaci",
   "Operátor DAW"
  ],
  "plan": [
   {
    "r": "Technik pultu",
    "t": "zapojí oba mikrofóny a zapne +48 V len pre kondenzátorový"
   },
   {
    "r": "Hovoriaci",
    "t": "hovorí z 2 cm, z 40 cm aj mimo hlavnej osi"
   },
   {
    "r": "Operátor DAW",
    "t": "nahráva a porovnáva stopy"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Nahraný test s dynamickým aj kondenzátorovým mikrofónom z rovnakej vzdialenosti",
   "Vykonaný 'slepý test' – opísané rozdiely vo farbe zvuku",
   "Nahraný text z tesnej blízkosti (2 cm) a z diaľky (50 cm)",
   "V komentári popísaný prejav proximity efektu (nárast basov)",
   "Otestovaná aj mimoakustická os (hovorenie zboku/zozadu mikrofónu) a opísaný rozdiel v zvuku"
  ],
  "ref": "Prakticky over rozdiely medzi dynamickým a kondenzátorovým mikrofónom. Nauč sa bezpečne aktivovať hardvérové fantómové napájanie +48 V a demonštruj zmenu frekvenčnej charakteristiky (nárast basov) pri zmene vzdialenosti od mikrofónu. Očakávaný výsledok: Kondenzátorový mikrofón vykáže vyšší detail na výškach. Pri nahrávke z 2 cm sa jasne prejaví proximity efekt – výrazné, až dunivé posilnenie nízkych frekvencií. Postup podľa učebnice: (1) Pred pripojením stíš hlavné výstupy (MAIN MIX). (2) Zapoj oba mikrofóny pomocou XLR káblov do CH1 a CH2. (3) Na zadnom paneli mixpultu prepni spínač PHANTOM do polohy ON (rozsvieti sa červená LED +48V). Upozornenie: nikdy nepoužívaj nesymetrické XLR káble pri zapnutom fantóme! (4) Vyrovnaj hlasitosti oboch kanálov pomocou GAIN (kondenzátorový mikrofón je citlivejší, bude vyžadovať menej Gainu). (5) V DAW nahraj stopu z tesnej blízkosti (2 cm od kapsuly) a následne zo vzdialenosti 40 cm. (6) Zopakuj krátky test aj mimo hlavnej akustickej osi (zboku/zozadu mikrofónu) a porovnaj farbu zvuku.",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "3": {
  "id": "3",
  "title": "Nahrávanie a réžia podcastu (Talkshow)",
  "goal": "Nasimulovať reálne nahrávanie diskusnej relácie s dvoma rečníkmi do samostatných stôp pomocou hardvérového panningu.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Moderátor",
   "Hosť",
   "Zvukový majster"
  ],
  "plan": [
   {
    "r": "Moderátor",
    "t": "vedie rozhovor"
   },
   {
    "r": "Hosť",
    "t": "odpovedá a hovorí do druhého mikrofónu"
   },
   {
    "r": "Zvukový majster",
    "t": "Gain staging, PAN a nahrávanie dvoch stôp"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Mikrofóny správne rozmiestnené bez presluchov",
   "Určené roly: Moderátor, Hosť, Zvukový majster",
   "Nahraný 2-minútový rozhovor s dvoma rečníkmi do samostatných stôp (L/R)",
   "V DAW vyrovnané pomery hlasitostí (level matching)"
  ],
  "ref": "Keďže integrovaná USB karta pultu X1222USB prenáša do PC iba výsledný stereo mix (Master L/R), vyrieš hardvérový „trik“: ako nahrať dvoch rečníkov do dvoch samostatných, odizolovaných stôp v DAW súčasne. Očakávaný výsledok: V DAW vzniknú dve nezávislé zvukové stopy: v stope 1 je počuť iba Rečníka 1 (ľavý kanál), v stope 2 iba Rečníka 2 (pravý kanál) — čo umožňuje ich samostatnú postprodukciu a vyrovnanie hlasitostí. Postup podľa učebnice: (1) Zapoj mikrofóny do vstupov CH1 a CH2. (2) Vykonaj presný Gain Staging: sleduj CLIP diódy na každom kanáli osobitne počas reči a nastav optimálny GAIN. (3) Na kanáli 1 otoč ovládač panorámy PAN úplne doľava, na kanáli 2 úplne doprava — tým rozdelíš rečníkov do samostatných L/R kanálov stereo zbernice. (4) V DAW vytvor stereo stopu, alebo dve mono stopy, kde jedna má vstup Input 1 (Left) a druhá Input 2 (Right). (5) Spusti nahrávanie rozhovoru (cca 2 minúty).",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "4": {
  "id": "4",
  "title": "Foley štúdio – Tvorba ruchov pre video",
  "goal": "Vytvoriť vlastnú zvukovú stopu pre krátke video pomocou synchrónnych ruchov nahratých naživo.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Foley umelec",
   "Zvukový majster",
   "Strihač"
  ],
  "plan": [
   {
    "r": "Foley umelec",
    "t": "vyrába ruchy pri premietaní videa"
   },
   {
    "r": "Zvukový majster",
    "t": "nastaví mikrofón a nahráva"
   },
   {
    "r": "Strihač",
    "t": "zarovná ruchy na obraz v DAW"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Importované video bez zvuku do DAW",
   "Spísaný zoznam potrebných ruchov (Cue sheet)",
   "Ruchy nahrané synchrónne s obrazom",
   "Ruchy časovo zarovnané (Time-alignment) s presnosťou na frame"
  ],
  "ref": "Vytvor zvukovú vrstvu pre krátku filmovú scénu. Importuj referenčné video do DAW, cez mikrofón synchrónne nahraj reálne mechanické zvuky (ruchy) a následne ich presne zarovnaj na obrazovú zmenu. Očakávaný výsledok: Kompletná foley stopa, ktorá dokonale synchrónne sedí s vizuálnym dejom bez počuteľného posunu. Postup podľa učebnice: (1) V DAW importuj video súbor (napr. scéna chôdze postavy a otvárania dverí) a spíš zoznam potrebných ruchov (Cue sheet). (2) Postav mikrofón na stojan smerom k pracovnému stolu s rekvizitami. Nastav GAIN tak, aby zachytil aj tichšie detaily (šuchot papiera). (3) Spusti prehrávanie videa a naživo, do rytmu obrazu, udieraj topánkami o podlahu (simulácia krokov). (4) Po nahraní použi nástroj Split/Cut v DAW, rozdeľ jednotlivé zvukové špičky (transienty) a manuálne ich posuň presne na políčko (frame), kedy sa noha herca dotkne zeme.",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "5": {
  "id": "5",
  "title": "Audio reštaurovanie – Čistenie šumu a chýb",
  "goal": "Zachrániť nekvalitný zvukový záznam pomocou EQ, šumovej brány a manuálneho strihu.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Technik pultu",
   "Hovoriaci",
   "Operátor DAW"
  ],
  "plan": [
   {
    "r": "Technik pultu",
    "t": "Low Cut a hardvérový kompresor"
   },
   {
    "r": "Hovoriaci",
    "t": "hovorí striedavo potichu a nahlas"
   },
   {
    "r": "Operátor DAW",
    "t": "porovná waveform pred a po"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Použitý Low-cut (High-pass) filter na odstránenie dunenia",
   "Aplikovaná šumová brána (Gate) na stíšenie pasívnych miest",
   "Odstránené nežiaduce zvuky (buchnutia, pukance)",
   "Výsledná nahrávka je čistá a zrozumiteľná"
  ],
  "ref": "Využi vstavané analógové nástroje mixpultu na úpravu signálu ešte pred jeho digitalizáciou — otestuj orezanie basových frekvencií (Low Cut) a vstavaný jedno-gombíkový hardvérový kompresor na mono kanáli. Očakávaný výsledok: So zapnutým LOW CUT filtrom zmizne nízkofrekvenčné dunenie z buchnutia do stola. So zapnutým COMPRESSOROM je vlna vyrovnanejšia — dynamické špičky sú skrotené a tiché pasáže hlasnejšie. Postup podľa učebnice: (1) Zapoj mikrofón do CH1. Zapni nahrávanie v DAW. (2) Počas reči buchni rukou do stola. Následne stlač žlté tlačidlo LOW CUT (pod Gainom, oreže frekvencie pod 80 Hz, 18 dB/oktáva) a zopakuj buchnutie. (3) Začni rozprávať striedavo veľmi potichu a veľmi nahlas. (4) Postupne otáčaj potenciometrom COMPRESSOR (čierny gombík COMP na CH1) v smere hodinových ručičiek. Sleduj, ako vedľa neho bliká LED kontrolka kompresie. (5) Porovnaj vizuálny tvar zvukovej vlny (waveform) v DAW pred a po zapnutí kompresora.",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "6": {
  "id": "6",
  "title": "Strih a Editácia – 'Dokonalý rečník'",
  "goal": "Vyčistiť nahrávku hovoreného slova od parazitných slabík a dychov bez straty prirodzenosti.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Strihač",
   "Kontrolór zvuku",
   "Dokumentátor"
  ],
  "plan": [
   {
    "r": "Strihač",
    "t": "odstrihne parazity a vloží crossfady"
   },
   {
    "r": "Kontrolór zvuku",
    "t": "overí prirodzenosť a či nepukajú strihy"
   },
   {
    "r": "Dokumentátor",
    "t": "urobí screenshoty pred a po strihu"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Vystrihnuté všetky parazitné zvuky (eeehm, čiže, nádychy)",
   "Použité jemné prelínanie (Crossfady) medzi strihmi",
   "Skrátené príliš dlhé pauzy medzi vetami",
   "Výsledný prejav je plynulý a dynamický",
   "Tiché pasáže nahradené prirodzeným ruchom miestnosti (room tone) namiesto úplného ticha"
  ],
  "ref": "Pracuj výhradne v DAW prostredí. Zober surovú nahrávku hovoreného slova plnú chýb a zeditu ju do finálnej podoby vhodnej pre rozhlasové vysielanie. Očakávaný výsledok: Plynulá, prirodzene znejúca reč bez rušivých elementov a bez počuteľných stôp po strihaní. Postup podľa učebnice: (1) Importuj do novej stopy nahrávku rečníka, ktorý zámerne robí chyby (napr. „Dobrý deň… eeem… dnes si povieme… *nádych*… o zvuku“). (2) Pomocou nástroja na strih (klávesová skratka S v Reaperi alebo Ctrl+I) presne odstrihni parazitné „eeem“. (3) Odstráň zbytočne dlhé pauzy a hlasné nádychy — tiché miesta nahraď krátkou vzorkou prirodzeného ruchu miestnosti (room tone), aby strih neznel ako digitálne ticho. (4) Na každom mieste rezu ručne prekríž okraje audio blokov tak, aby vznikol Crossfade (jemné prelínanie cca 10–20 ms), čím sa zabráni digitálnemu pukaniu (click/pop).",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "7": {
  "id": "7",
  "title": "Tvorba rozhlasovej reklamy (Jinglu)",
  "goal": "Skombinovať hlas, hudbu na pozadí a zvukový efekt s technikou ducking.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Hlasový talent",
   "Hudobný editor",
   "Technik sidechain"
  ],
  "plan": [
   {
    "r": "Hlasový talent",
    "t": "nahrá reklamný oznam"
   },
   {
    "r": "Hudobný editor",
    "t": "vloží podmaz a zvukový efekt na záver"
   },
   {
    "r": "Technik sidechain",
    "t": "nastaví kompresor a ducking"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Nahraný reklamný hlasový oznam",
   "Vložená hudba na pozadí s aplikovanou technikou Ducking",
   "Hudba sa automaticky stíši počas hovoreného slova",
   "Na konci reklamy umiestnený zvukový efekt presne na vyvrcholenie",
   "Nastavený Attack/Release kompresora tak, aby nedochádzalo k počuteľnému 'pumpovaniu'"
  ],
  "ref": "Skombinuj hovorené slovo s hudobným podmazom. Aplikuj techniku automatického potlačenia hlasitosti hudby (ducking) v momentoch, keď hovorí moderátor. Očakávaný výsledok: Profesionálny jingle, kde je moderátorovi bezchybne rozumieť a hudba ho akusticky neprekrýva, pričom v pauzách hrá nahlas. Postup podľa učebnice: (1) Na Stopu 1 vlož hudobný podmaz. Na Stopu 2 nahraj hlasový reklamný oznam. (2) Na Stopu 1 vlož plugin kompresora, ktorý podporuje externý Sidechain (napr. natívny kompresor v Reaperi). (3) Zo Stopy 2 (hlas) vytvor smerovanie (Send) do Stopy 1 na pomocné kanály 3/4 (sidechain vstup kompresora). (4) Na kompresore Stopy 1 nastav ako detekčný zdroj „Sidechain (Auxiliary Input)“. Nastav nízky Threshold a rýchly Attack/Release, aby nedochádzalo k pumpovaniu. (5) Spusti prehrávanie. Keď začne hovoriť hlas, kompresor automaticky stíši hudbu o cca 12 dB; po skončení reči sa hudba plynule vráti na pôvodnú úroveň. (6) Na koniec umiestni zvukový efekt (cinknutie/výbuch) presne na vyvrcholenie spotu.",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "8": {
  "id": "8",
  "title": "Simulácia živého zvučenia – Práca s AUX",
  "goal": "Pochopiť rozdiel medzi hlavným mixom (pre divákov) a odposluchovým mixom (pre účinkujúcich) pomocou AUX zbernice.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Technik pultu",
   "Spevák",
   "Technik odposluchu"
  ],
  "plan": [
   {
    "r": "Technik pultu",
    "t": "vytvorí hlavný mix pre divákov"
   },
   {
    "r": "Spevák",
    "t": "overí odposluch z monitora"
   },
   {
    "r": "Technik odposluchu",
    "t": "nastaví MON/AUX 1 a overí pre-fader"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Vytvorený vyvážený hlavný mix (Main Mix)",
   "Nastavený samostatný odposluchový mix cez AUX Send",
   "Overené, že AUX berie signál pred faderom (Pre-fader)",
   "Odposluch funguje nezávisle od hlavného mixu"
  ],
  "ref": "Simuluj situáciu na koncerte alebo v štúdiu — vytvor hlavný mix pre divákov (MAIN MIX) a úplne odlišný, nezávislý odposluchový mix pre speváka do javiskového monitora pomocou zbernice AUX 1 (MON). Očakávaný výsledok: Dva funkčné, nezávislé mixy. Zmena polohy hlavných faderov pre divákov nijako neovplyvní hlasitosť zvuku v pódiovom odposluchu speváka. Postup podľa učebnice: (1) Zapoj mikrofón do CH1 a hudbu do CH 9/10. Prepoj výstup MON SEND s odposluchovým reproduktorom. (2) Vytvor vyvážený zvuk pre divákov pomocou hlavných faderov kanálov a faderu MAIN MIX. (3) Nastav odposluch pre speváka: na kanáli 1 (CH1) otoč červený gombík MON (AUX 1) doprava na hodnotu 0 dB. Na kanáli 9/10 nechaj MON úplne stiahnutý. (4) Otáčaj červeným master potenciometrom MON SEND v hlavnej sekcii pultu, kým spevák nepočuje svoj hlas z monitora. (5) Over pre-fader vlastnosť: stiahni fader CH1 (hlas) úplne nadol — diváci hlas nepočujú, no spevák z odposluchu áno, pretože zbernica MON na X1222USB berie signál pred faderom.",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "9": {
  "id": "9",
  "title": "Základy frekvenčnej anatómie – Práca s EQ",
  "goal": "Naučiť sa sluchom identifikovať problémové frekvencie a fixovať ich pomocou techniky 'Sweeping' a parametrického ekvalizéra.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Technik EQ",
   "Hovoriaci",
   "Dokumentátor"
  ],
  "plan": [
   {
    "r": "Technik EQ",
    "t": "nastaví kanálový EQ a grafický EQ s FBQ"
   },
   {
    "r": "Hovoriaci",
    "t": "vyvolá spätnú väzbu priblížením k reproduktoru"
   },
   {
    "r": "Dokumentátor",
    "t": "zapíše frekvenciu v Hz a urobí screenshoty"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Použitá technika 'Sweeping' na nájdenie problémovej frekvencie",
   "Identifikovaná nepríjemná rezonancia (hučanie/pískanie)",
   "Problémová frekvencia potlačená o -3 až -6 dB",
   "Výsledný zvuk je čistejší a prirodzenejší",
   "V poznámke uvedená presná frekvencia (v Hz), ktorá bola potlačená"
  ],
  "ref": "Uprav farbu hlasu pomocou 3-pásmového ekvalizéra na kanáli a následne aktivuj hlavný 7-pásmový grafický EQ s funkciou FBQ Feedback Detection na bezpečné lokalizovanie a potlačenie akustickej spätnej väzby (pískania). Očakávaný výsledok: Úspešne identifikovaná kritická frekvencia spätnej väzby vďaka FBQ systému a jej manuálne odstránenie bez stíšenia celého systému. Postup podľa učebnice: (1) Na CH1 otestuj EQ: otoč HIGH (12 kHz) doprava pre jas, MID (2.5 kHz) doľava pre odstránenie „krabicového“ tónu hovoreného slova. (2) V strednej sekcii pultu stlač tlačidlo EQ IN pre aktiváciu 7-pásmového grafického ekvalizéra a prepínač MAIN MIX/MONITOR nechaj v hornej polohe. (3) Stlač tlačidlo FBQ FEEDBACK DETECTION — všetky LED diódy na faderoch grafického EQ sa rozsvietia. (4) Priblíž mikrofón k reproduktoru a pomaly zvyšuj hlasitosť, kým systém nezačne jemne pískať (spätná väzba). (5) Sleduj fader EQ — frekvencia, na ktorej vzniká pískanie, začne na grafe svietiť intenzívnejšie. Stiahni tento konkrétny fader o pár dB nadol, čím pískanie okamžite ustane. Poznač si presnú hodnotu frekvencie v Hz.",
  "noImageCap": {
   "audio": 0.4
  }
 },
 "10": {
  "id": "10",
  "title": "Hlasitosť a záverečný Export – Loudness Matching",
  "goal": "Pripraviť finálne audio tak, aby hralo rovnako hlasno ako profesionálne nahrávky na streamovacích platformách.",
  "team": true,
  "defMode": "solo",
  "roles": [
   "Technik FX",
   "Operátor DAW",
   "Hovoriaci"
  ],
  "plan": [
   {
    "r": "Technik FX",
    "t": "nastaví AUX 2/FX a efekt reverb"
   },
   {
    "r": "Operátor DAW",
    "t": "exportuje WAV 24-bit/48 kHz a MP3 320 kbps"
   },
   {
    "r": "Hovoriaci",
    "t": "hovorí alebo spieva pri nahrávaní"
   }
  ],
  "criteria": [
   {
    "n": "Technické zapojenie a nastavenie pultu",
    "k": "tech",
    "m": 30
   },
   {
    "n": "Kvalita a čistota výsledného zvuku",
    "k": "audio",
    "m": 25
   },
   {
    "n": "Splnenie kontrolného zoznamu úlohy",
    "k": "checklist",
    "m": 20
   },
   {
    "n": "Dokumentácia, komentár a pochopenie princípu",
    "k": "doc",
    "m": 25
   }
  ],
  "checklist": [
   "Aplikovaný Limiter na Master Bus s max. True Peak -1 dBTP",
   "Skontrolovaná priemerná hlasitosť (LUFS) podľa normy",
   "Vyexportovaný nekomprimovaný WAV súbor (archív)",
   "Vyexportovaný komprimovaný MP3 súbor (distribúcia)",
   "Priemerná hlasitosť exportu zodpovedá cieľovej norme (napr. -16 LUFS pre stream) a pri znížení bitovej hĺbky bol použitý dither"
  ],
  "ref": "Pracuj s integrovaným 24-bitovým efektovým procesorom. Aplikuj priestorový efekt (Reverb) na spev, nastav správne pomery zbernice FX a vykonaj export (Render) finálneho projektu do dvoch normovaných formátov. Očakávaný výsledok: Vyexportované dva finálne audio súbory. Nahrávka obsahuje čistý hlas s citlivo primiešaným hardvérovým reverbom, bez digitálneho skreslenia a s hlasitosťou zodpovedajúcou distribučnej norme. Postup podľa učebnice: (1) Na CH1 otoč žltý gombík FX (AUX 2) na úroveň 0 dB. Pozor — táto zbernica je post-fader, šavla kanálu musí byť otvorená! (2) V pravej efektovej sekcii otáčaj veľkým gombíkom PROGRAM a zvoľ napr. efekt Hall/Reverb. Stlač gombík pre potvrdenie výberu. (3) Otvor fader FX SEND a pomaly pridávaj úroveň ovládača FX TO MAIN, kým v slúchadlách nezačuješ priestorový efekt primiešaný k pôvodnému hlasu. Sleduj LEVEL meter — nesmie trvalo svietiť červená CLIP dióda. (4) Nahraj tento výsledný „mokrý“ (wet) mix do DAW. (5) V DAW otvor File → Export/Render. Nastav prvý export na formát WAV (nekomprimovaný archívny master: 24-bit, 48 kHz). Nastav druhý export na formát MP3 (komprimovaná distribučná vzorka: 320 kbps). Pri prípadnom prevode na nižšiu bitovú hĺbku nezabudni aplikovať dither a skontrolovať cieľovú hlasitosť v LUFS.",
  "noImageCap": {
   "audio": 0.4
  }
 }
};
export const TEAM_CK = "Úlohy v tíme rozdelené podľa rolí a v komentári je uvedené, kto čo urobil";
