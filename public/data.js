// Turun pormestarisimulaattori: sisältö.
// Kaikki eurot miljoonia euroja. Positiivinen = parantaa kaupungin tulosta tai pienentää velkaa.
// y  = vaikutus tilikauden tulokseen vuosina 2027–2030 (käyttötalous)
// inv = investointien tai luovutustulojen muutos 2027–2030: pienentää lainanottoa, ei suoraan tulosta
// conf: 1 budjettiluku tai oma valinta, 2 staattinen arvio, 3 epävarma arvio
// src: ta = kaupungin talousarvion luku, calc = pelin laskelma kaupungin luvuista, own = pelaajan valinta
// hit: kehen ensisijaisesti osuu (ks. HITS)

const TA = 'Turun kaupungin toimintasuunnitelma: vuoden 2027 talousarvioehdotus ja vuosien 2027–2030 taloussuunnitelmaehdotus';
const TA_URL = 'https://www.turku.fi/sites/default/files/document/turun-kaupungin-toimintasuunnitelma-vuoden-2027-talousarvioehdotus-ja-vuosien-2027-2030-taloussuunnitelmaehdotus.pdf';
const TP_URL = 'https://www.turku.fi/sites/default/files/document/abo-stad-bokslut-2025.pdf';

const L24 = 'Turun kaupunki: Kohdentamattomaan sopeutustavoitteeseen vastaavat toimenpiteet (kaupunginhallitus 18.12.2023, talousarvio 2024)';
const L24_URL = 'https://ah.turku.fi/kh/2023/1218031p/Images/2267926.pdf';
const L25 = 'Turun kaupunki: Vuoden 2025 pormestariohjelman toimenpiteet ja sopeuttamistoimenpiteet (kaupunginhallitus 19.12.2024)';
const L25_URL = 'https://ah.turku.fi/kh/2024/1219031p/Images/2352990.pdf';
const TRE = 'Tampereen kaupunki: talousarvioehdotuksen sisältämä talouden tasapaino-ohjelma (kaupunginvaltuusto 10.11.2025)';
const TRE_URL = 'https://tampere.cloudnc.fi/download/noname/{10af26c3-31ac-491b-9e67-687a82b690b2}/10194888';
const SOURCES = [
 ['Turun kaupunki: toimintasuunnitelma, talousarvioehdotus 2027 ja taloussuunnitelmaehdotus 2027–2030', TA_URL, 'Pääaineisto. Sivunumerot viittaavat tähän asiakirjaan.'],
 ['Åbo stad: bokslut 2025 (tilinpäätös 2025, ruotsinkielinen)', TP_URL, 'Kertynyt ylijäämä, lainakanta ja antolainasaamiset 31.12.2025.'],
 ['Turun kaupunki: osavuosikatsaus 1/2026', 'https://www.turku.fi/sites/default/files/document/osavuosikatsaus-1-2026.pdf', 'Oikaistu lainakanta 2025 (3 015 €/asukas).'],
 ['Pormestari Piia Elon talousarviopuhe valtuustossa (STT 17.11.2026)', 'https://www.sttinfo.fi/tiedote/72508699/', 'Puolivälitarkastelu keväällä 2027.'],
 ['Pormestariohjelma 2025–2029 "Turku uudelle vuosisadalle"', 'https://ah.turku.fi/kv/2025/0609006x/Images/2392511.pdf', 'Talouden perusura, velkakatto ja poikkeustilanteen menettely (toistettu talousarvion s. 39).'],
 [L24, L24_URL, 'Turun toteuttamat sopeutustoimet vuodelle 2024 (65 toimenpidettä, yhteensä noin 11,5 milj. €).'],
 [L25, L25_URL, 'Turun sopeutustoimet vuodelle 2025 (124 riviä).'],
 [TRE, TRE_URL, 'Vertailukohta: Tampereen tasapaino-ohjelman toimenpiteet euroineen.'],
 ['Yle: Valtuusto hyväksyi Turun talousarvion äänestyksittä (16.11.2026)', 'https://yle.fi/a/74-20257275', 'Valtuustokeskustelu talousarviosta 2027.'],
 ['Kuntaliitto: kuntien tilinpäätökset 2025, laaja tietopaketti', 'https://www.kuntaliitto.fi/sites/default/files/media/file/Laaja%20tietopaketti%20tp2025_0.pdf', 'Suurten kaupunkien investoinnit asukasta kohden ja tulokset 2025.'],
 ['Kuntaliitto: kuntien veroprosentit 2027 (tiedote 18.11.2026)', 'https://www.sttinfo.fi/tiedote/72513169/', 'Keskimääräinen tuloveroprosentti 7,59.'],
 ['Turun kaupunki: Muutoksen tuulet, toimintaympäristökatsaus 4/2025', 'https://www.turku.fi/sites/default/files/document/muutoksen-tuulet-toimintaymparistokatsaus-4_2025_v2.pdf', 'Väestö ikäryhmittäin 12/2025.'],
 ['Turun kaupunki: ajankohtaiskatsaus järjestöille 9.6.2026', 'https://www.turku.fi/sites/default/files/document/infotilaisuus-jarjestoille-9.6.2026-ajankohtaiskatsaus.pdf', 'Väestöennuste 2024–2045.'],
 ['Työmarkkinatori: Varsinais-Suomen työllisyyskatsaus toukokuu 2026', 'https://tyomarkkinatori.fi/en/regional-news/varsinais-suomen_tyottomyys_laski_kausivaihtelun_mukaan_toukokuussa?a=7052', 'Turun työttömyysaste 14,5 %.'],
 ['VM: Kunnan peruspalvelujen valtionosuus 2027, lopullinen laskelma (joulukuu 2026, Excel)', 'https://vm.fi/valtionosuuslaskelmia', 'Turun valtionosuus, sote-erät, tasaus ja ikäryhmähinnat.'],
 ['Turun asukasbudjetti 2026–2027', 'https://asukasbudjetti.turku.fi/processes/budjetti-2026/f/14/budgets/30/projects', 'Asukasbudjetti 3 milj. €.'],
 ['Naantalin kaupunki: tiedote talousarviosta 2027 (STT)', 'https://www.sttinfo.fi/tiedote/72433753/naantalin-kuntatalous-pohjaa-koko-maan-talouden-kasvunakymiin?lang=fi', 'Naantalin tuloveroprosentti 6,4 vuonna 2027.'],
 ['Helsingin kaupunki: pormestarin talousarvioehdotus 2027 (tiedotustilaisuus 19.10.2026)', 'https://www.hel.fi/fi/uutiset/pormestari-sazonovin-ehdotus-helsingin-talousarvioksi-vuodelle-2027-parempaa-lukutaitoa-nopeampaa', 'Helsingin tuloveroprosentti 5,3 vuonna 2027.'],
 ['Helsingin kaupunki: Kaupunginvaltuusto hyväksyi Helsingin veroprosentit vuodelle 2027 (4.11.2026)', 'https://www.hel.fi/fi/uutiset/kaupunginvaltuusto-hyvaksyi-helsingin-veroprosentit-vuodelle-2027', 'Helsingin kiinteistöveroprosentit 2027.'],
 ['Helsingin kaupunki: Kuutoskaupunkien palvelut ovat laajassa käytössä (kuutoskaupunkivertailu)', 'https://www.hel.fi/fi/uutiset/kuutoskaupunkien-palvelut-ovat-laajassa-kaytossa-uutta-vertailutietoa-julkaistu', 'Kirjasto- ja uimahallikäynnit kuutoskaupungeissa 2025.'],
 ['Raision kaupunki: talousarviokehys 2027 (22.4.2026)', 'https://julkaisut.raisio.fi/dynasty10/kokous/2026701-6-56088.PDF', 'Investoinnit ilman uutta velkaantumista.'],
 ['Taloustaito: Kunnallisvero nousee 29 kunnassa (18.11.2026)', 'https://www.taloustaito.fi/Vero/kunnallisvero-nousee-29-kunnassa--suurin-korotus-koski-tlssa/', 'Veroprosentit 2027 ja korottajat.'],
 ['Yle: Tampereen pormestarin talousarvioesitys 2026 (tuloveroprosentti 7,60)', 'https://yle.fi/a/74-20189729', 'Tampereen tuloveroprosentti; vuoden 2027 lukua ei löytynyt.'],
 ['Tilastokeskus: Väestörakenne 2025 (1.4.2026)', 'https://stat.fi/fi/tilasto/vaerak', 'Väkiluku ja väestönkasvu kunnittain. Pelin vertailutaulukon kasvuluvut ovat ennakkotietoja Espoon tilinpäätöksen kautta.'],
 ['Verohallinto: kiinteistön arvo ja kiinteistöveroprosentit', 'https://vero.fi/henkiloasiakkaat/omaisuus/kiinteistovero/kiinteiston-arvo-ja-kiinteistoveroprosentit/', 'Kiinteistöveroprosenttien ala- ja ylärajat.']
];

const TOPICS = [
 { id:'inv', name:'Investoinnit ja velka', kind:'Investoinnit',
   lede:'Turku rakentaa kasvua varten: investointeja on suunniteltu 1,2 miljardia euroa vuosille 2027–2030. Tulorahoitus kattaa niistä vain 12–18 %, joten loput otetaan velaksi.',
   scale:{ v:309.1, of:1228.5, txt:'Investoinnit 2027: 309 milj. € eli noin neljännes kaupungin kaikesta rahankäytöstä (toimintamenot 919 + investoinnit 309 milj. €).' },
   info:{ title:'Mitä kaupunki rakentaa', lead:'Talousarvion mukaan investoinnit jakautuvat infraan, tiloihin ja maahan. Suurin osa velasta syntyy tästä.',
     facts:['Investointimenot: 309 milj. € (2027), 338 (2028), 274 (2029) ja 280 milj. € (2030). Yhteensä 1 200,7 milj. €. (s. 44–45, 48)','Infrainvestoinnit 2027: 196,7 milj. €, josta hankekokonaisuudet 124,2 milj. € ja korjausvelkaa alentavat 18,5 milj. €. (s. 86)','Merkittäviä hankkeita ovat Turun Tiedepuiston hankekokonaisuus Kupittaalla, sataman yhteisterminaalin edellyttämä infra ja joukkoliikennekäytävä, johon sisältyy Tuomiokirkkosillan remontti. Kaava-alueista mainitaan Karhunaukio, Pihlajaniemi, Vaasanpuisto, Harkkionmäki ja Särkilahti. (s. 46–47)','Lisäksi yhtiömuotoisia tilahankkeita on noin 454,4 milj. € ja pitkiä vuokrakohteita noin 137,1 milj. €. Ne eivät ole kaupungin omassa investointiosassa, vaan niiden kustannus maksetaan vuokrina. (s. 47)'],
     src:'Lähde: '+TA+'.' },
   cards:[
    { id:'i1', life:40, t:'Lykkää isot tilahankkeet, joiden toteutustapaa ei ole päätetty, vuoden 2030 yli', y:[0,0,0,0], inv:[8,59,115.75,120.6], conf:2, src:'ta', hit:'lapset',
      talous:'Talousarviossa on rivi "Suunnitellut hankkeet > 3 M€ (toteutusmuotoa ei ole päätetty)": 8,0 milj. € (2027), 59,0 (2028), 115,75 (2029) ja 120,6 milj. € (2030). Yhteensä 303,35 milj. €. Lykkäys pienentää lainanottoa saman verran. Tulos paranee korkojen ja poistojen kautta. Peli olettaa poistojen alkavan vuosi menon jälkeen ja kestävän 40 vuotta (Turun poistosuunnitelma, palvelurakennukset), ja se käyttää talousarvion 3,0 %:n korko-oletusta.',
      ihmiset:'Rivillä on tilahankkeita, eli kouluja, päiväkoteja ja muita palvelutiloja. Talousarvion mukaan asukasmäärä kasvaa 212 481:stä (2026) 224 897:ään (2030). Jos tiloja ei rakenneta, kasvava asukasmäärä on palveltava nykyisissä tai vuokratiloissa.',
      aika:'Lykkäys ei poista tarvetta. Rakennus valmistuu myöhemmin, ja sen hinta voi nousta tai laskea. Velka siirtyy vuoden 2030 jälkeiseen aikaan, jota peli ei tältä osin laske.',
      laki:'Kunnan on järjestettävä esimerkiksi perusopetus (perusopetuslaki 628/1998) ja varhaiskasvatus (varhaiskasvatuslaki 540/2018). Laki ei määrää, omistaako kunta tilat itse vai vuokraako ne.',
      esim:'Raisio linjasi talousarviokehyksessään 2027, että investoinnit tehdään ilman uutta velkaantumista ja lainamäärän kasvu taittuu vuodesta 2030 alkaen. (Raision kaupunki, talousarviokehys 2027, 22.4.2026)',
      lahde:TA+', s. 86 (Tilainvestoinnit, Kh/Tilaomaisuus 1603).' },
    { id:'i2', life:20, t:'Karsi neljännes infran hankekokonaisuuksista vuosina 2027–2028', y:[0,0,0,0], inv:[31.04,27.21,0,0], conf:2, src:'calc', hit:'tuleva',
      talous:'Hankekokonaisuuksiin on varattu 124,17 milj. € (2027) ja 108,86 milj. € (2028). Neljännes niistä on 31,0 ja 27,2 milj. €. Neljännes on pelin oma valinta; kaupunki ei ole esittänyt tällaista leikkausta.',
      ihmiset:'Hankekokonaisuudet ovat isoja kokonaisuuksia, kuten Kupittaan Tiedepuisto ja joukkoliikennekäytävä. Leikkaus viivästyttää niitä.',
      aika:'Jos uusien alueiden kunnallistekniikka viivästyy, myös tontinmyynti, asuntorakentaminen ja niistä tulevat verotulot voivat viivästyä. Tätä vaikutusta ei ole laskettu, joten se on epävarma.',
      laki:'Osa hankkeista on sidottu sopimuksiin, kuten MAL-hankkeena mainittu joukkoliikennekäytävä. Sopimusten ehdot pitää tarkistaa ennen leikkausta.',
      lahde:TA+', s. 86 (Infrainvestoinnit). Neljänneksen leikkaus on pelin laskelma.' },
    { id:'i3', life:20, t:'Puolita korjausvelkaa alentavat infrainvestoinnit', group:'korj', y:[0,0,0,0], inv:[9.26,8.25,9.65,9.70], conf:2, src:'calc', hit:'kaikki',
      talous:'Korjausvelkaa alentaviin infrainvestointeihin on varattu 18,5 milj. € (2027), 16,5 (2028), 19,3 (2029) ja 19,4 milj. € (2030). Puolet niistä on yhteensä 36,9 milj. €.',
      ihmiset:'Korjausvelka tarkoittaa katuja, siltoja ja muuta infraa, jonka kunto heikkenee. Se näkyy arjessa esimerkiksi katujen kunnossa.',
      aika:'Korjaamatta jätetty kohde voi tulla myöhemmin kalliimmaksi. Peli ei laske tätä, joten pitkän aikavälin vaikutus on epävarma.',
      lahde:TA+', s. 86 (Infrainvestoinnit, rivi Korjausvelkaa alentavat).' },
    { id:'i5', life:20, t:'Lisää korjausvelan vähentämiseen 10 milj. € vuodessa', group:'korj', y:[0,0,0,0], inv:[-10,-10,-10,-10], conf:1, src:'own', hit:'kaikki',
      talous:'Korjausvelkaa alentaviin infrainvestointeihin on varattu 18,5–19,4 milj. € vuodessa. Lisäys 10 milj. € on pelaajan valinta ja otetaan velaksi.',
      ihmiset:'Kadut, sillat ja muu infra kunnostuvat nopeammin.',
      aika:'Peli ei laske, paljonko myöhempiä korjauksia tämä säästää. Hyöty on epävarma ja tulee vasta pitkällä aikavälillä.',
      lahde:TA+', s. 86. Lisäyksen suuruus on pelaajan valinta.' },
    { id:'i4', t:'Myy kaupungin maata enemmän: luovutustulot 20 milj. € vuodessa 10 milj. euron sijaan', y:[0,0,0,0], inv:[0,10,10,10], conf:3, src:'calc', hit:'tuleva',
      talous:'Talousarviossa maan ja muun omaisuuden luovutustuloiksi arvioidaan 41 milj. € (2027) ja 10 milj. € vuodessa 2028–2030. Kaksinkertaistus on pelin oletus. Peli laskee vain velan pienenemisen. Myyntivoitto voisi parantaa myös tulosta, mutta sen osuutta ei tiedetä.',
      ihmiset:'Tontit menevät rakentajille ja yrityksille. Jos maa myydään vuokraamisen sijaan, kaupunki menettää tulevat maanvuokrat.',
      aika:'Jokaisesta tontista saadaan myyntitulo vain kerran. Tulo riippuu kysynnästä ja kaavoituksesta, joten arvio on epävarma.',
      lahde:TA+', s. 44–45 (rahoituslaskelma, Pysyvien vastaavien hyödykkeiden luovutustulot). Kaksinkertaistus on pelin oletus.' }
   ] },
 { id:'lnp', name:'Varhaiskasvatus ja koulut', kind:'Palvelut',
   lede:'Lasten ja nuorten palvelut ovat kaupungin suurin menoerä: varhaiskasvatus, perusopetus, lukiot, ammatillinen koulutus ja nuorisotyö. Kasvava kaupunki tarvitsee lisää paikkoja.',
   scale:{ v:458.2, of:919.4, txt:'Lasten ja nuorten palveluiden toimintamenot 2027: 458 milj. € eli noin puolet kaupungin toimintamenoista (919 milj. €). Luku sisältää lautakunnan sisäiset erät, joten osuus on suuntaa antava.' },
   info:{ title:'Mitä rahalla saadaan (tilinpäätös 2025)', lead:'Talousarvion tunnusluvut vuodelta 2025:',
     facts:['Lapsia ja nuoria 12/2025: 0–6-vuotiaita 11 292 (+208 vuodessa), 7–12-vuotiaita 10 371 (+46), 13–15-vuotiaita 5 386 (+133) ja 16–19-vuotiaita 8 433 (+223). Kaupungin mukaan alle kouluikäisten määrä on kääntynyt kasvuun aiempia ennusteita nopeammin. (Muutoksen tuulet 4/2025)','Valtionosuuden laskennallinen hinta on 9 109 € jokaista 0–5-vuotiasta, 8 304 € jokaista 7–12-vuotiasta ja 14 068 € jokaista 13–15-vuotiasta kohden. Kunnan omarahoitusosuus on 1 584,69 € jokaisesta asukkaasta. Kasvava lapsimäärä tuo siis myös valtionosuutta. VM:n laskelmassa Turun 0–5-vuotiaita on 9 729 ja 7–12-vuotiaita 10 379 (31.12.2025; luku poikkeaa hieman kaupungin omasta tilastosta). (VM, valtionosuuslaskelma 2027, joulukuu 2026)','Varhaiskasvatus: 4 809 laskennallista lasta, ulkoiset toimintakulut 15 410 € lasta kohden.','Perusopetus: 14 769 oppilasta, 6 640 € oppilasta kohden (omat koulut).','Lukiokoulutus: 3 729 opiskelijaa, 5 860 € opiskelijaa kohden (päivälukiot).','Ammatillinen koulutus: 4 510 opiskelijatyövuotta, toimintakate 11 630 € opiskelijavuotta kohden.','Kansainvälinen päiväkoti avattiin elokuussa 2026, ja Taito-kampus valmistuu elokuussa 2028.'],
     src:'Lähde: '+TA+', s. 98, 101 ja 103.' },
   cards:[
    { id:'b1', t:'Peru perusopetuksen ryhmäkokojen pienentämisen lisäraha', y:[0.5,0.5,0.5,0.5], conf:1, src:'ta', hit:'lapset',
      talous:'Talousarviolausekkeen mukaan vuodelle 2026 myönnettyä rahoitusta jatketaan: +0,5 milj. € vuodelle 2027, ja sen jälkeen resurssi sisällytetään lasten ja nuorten palveluiden budjettiin. Peli laskee 0,5 milj. € jokaiselle vuodelle. Pormestarin talousarviopuheessa summaksi mainitaan 1 milj. €; ero voi johtua siitä, että puheessa on mukana myös vuoden 2026 raha.',
      ihmiset:'Resurssi kohdennetaan alueellisesti tarpeen mukaan. Perusopetuksessa on noin 14 800 oppilasta.',
      aika:'Säästö on pieni mutta pysyvä.',
      laki:'Perusopetuslaki ei määrää enimmäisryhmäkokoa. Oppimisen tuen uudistuksen vaikutuksia seurataan talousarviolausekkeen mukaan kouluittain.',
      lahde:TA+', s. 106 (talousarviolausekkeet). Pormestarin talousarviopuhe, STT 17.11.2026.' },
    { id:'b2', t:'Peru perusopetuksen oppikirjahankintojen lisäys', y:[0.3,0,0,0], conf:1, src:'ta', hit:'lapset',
      talous:'Talousarviolausekkeella oppikirjahankintoihin lisätään 300 000 €. Lausekkeessa mainitaan vain vuosi 2027, joten peli laskee säästön vain sille vuodelle.',
      ihmiset:'Lisäyksen tarkoitus on vahvistaa oppimistuloksia. Samassa lausekkeessa selvitetään hankintojen keskittämistä kustannusten säästämiseksi.',
      lahde:TA+', s. 106 (talousarviolausekkeet).' },
    { id:'b3', t:'Tehostusvaatimus: lasten ja nuorten palveluiden menot −1 %', group:'lnpmeno', y:[4.58,4.58,4.58,4.58], conf:2, src:'calc', hit:'lapset',
      talous:'Lautakunnan toimintamenot ovat 458,2 milj. € vuonna 2027. Prosentti siitä on 4,6 milj. € vuodessa. Peli pitää summan samana koko kauden.',
      ihmiset:'Säästön kohde jää lautakunnan päätettäväksi. Henkilöstömenot ovat kaupungin suurin menolaji (378 milj. € vuonna 2027), joten tehostus näkyy todennäköisesti myös niissä.',
      aika:'Staattinen arvio: oletetaan, että säästö saadaan ilman, että palvelutarve siirtyy muualle.',
      laki:'Varhaiskasvatuslaki ja -asetus määräävät henkilöstön ja lasten määrän suhteen. Perusopetuslaki takaa oppilaalle oikeuden tukeen. Säästöä ei voi tehdä näistä vähimmäistasoista.',
      esim:'Tampereen tasapaino-ohjelmassa varhaiskasvatuksen ja esiopetuksen toimet ovat yhteensä 2,54 milj. € ja perusopetuksen 2,61 milj. € vuosille 2026–2028. Niihin kuuluvat esimerkiksi sijaisten käytön tehostaminen (0,6 milj. €) ja oppimateriaalimäärärahojen vähentäminen (0,47 milj. €).',
      lahde:TA+', s. 106 (lautakunnan käyttötalous). Prosentin laskelma on pelin oma.' },
    { id:'b4', t:'Tehostusvaatimus: lasten ja nuorten palveluiden menot −3 %', group:'lnpmeno', y:[13.74,13.74,13.74,13.74], conf:3, src:'calc', hit:'lapset',
      talous:'Kolme prosenttia 458,2 milj. euron toimintamenoista on 13,7 milj. € vuodessa.',
      ihmiset:'Näin suuri säästö edellyttäisi todennäköisesti palveluverkon tai henkilöstön muutoksia samaan aikaan, kun lapsimäärä kasvaa.',
      aika:'Epävarma arvio: mitä suurempi leikkaus, sitä todennäköisemmin osa kustannuksista siirtyy muualle, esimerkiksi erityisen tuen tarpeena.',
      laki:'Lakisääteiset vähimmäistasot (henkilöstömitoitus, oppilaan oikeus tukeen) rajaavat leikkausta.',
      lahde:TA+', s. 106. Prosentin laskelma on pelin oma.' },
    { id:'b6', t:'Nosta päiväkotien käyttöastetta', y:[1.2,1.2,1.2,1.2], conf:3, src:'hist', hist:'2024', hit:'lapset',
      talous:'Vuoden 2024 sopeutuslistassa Turku arvioi säästävänsä varhaiskasvatuksen henkilöstökuluista 1,2 milj. € nostamalla päiväkotien käyttöastetta. Peli käyttää samaa summaa. Arvio on epävarma, koska sama keino on jo käytetty kerran: uusi säästö voi olla pienempi.',
      ihmiset:'Ryhmät täytetään tiiviimmin. 0–6-vuotiaita oli vuoden 2025 lopussa 11 292, eli 208 enemmän kuin vuotta aiemmin. Kun lapsia tulee lisää, käyttöaste nousee osin itsestään.',
      aika:'Säästö on pysyvä, jos päiväkotiverkko ei kasva samaan tahtiin lapsimäärän kanssa.',
      laki:'Henkilöstömitoitus (varhaiskasvatuslaki ja -asetus) rajaa, kuinka monta lasta ryhmässä voi olla.',
      lahde:L24+', toimenpide 3. Väestö: Muutoksen tuulet 4/2025.' },
    { id:'b7', t:'Tarkastele perusopetuksen ryhmäkokoja', y:[1.1,1.1,1.1,1.1], conf:3, src:'hist', hist:'2025', hit:'lapset',
      talous:'Vuoden 2025 sopeutuslistassa "perusopetuksen ryhmäkokojen tarkastelu" tuotti Turun arvion mukaan 1,1 milj. €. Peli käyttää samaa summaa, mutta uusi säästö voi olla pienempi, koska keinoa on jo käytetty.',
      ihmiset:'Tämä vie päinvastaiseen suuntaan kuin talousarvion 2027 lisäraha ryhmäkokojen pienentämiseen.',
      aika:'Pysyvä, jos ryhmäkoot pysyvät suurempina.',
      lahde:L25+', toimenpide S 45.' },
    { id:'b8', t:'Lisää opetusresurssiin ja oppilaiden tukeen 1,5 milj. € vuodessa, kuten 2025', y:[-1.5,-1.5,-1.5,-1.5], conf:1, src:'own', hit:'lapset',
      talous:'Vuoden 2025 listassa Turku lisäsi opetusresurssin vahvistamiseen ja oppilaiden tukeen 1,5 milj. €. Kortti lisää saman summan uudelleen.',
      ihmiset:'Talousarvion mukaan oppimisen tuen uudistuksen vaikutuksia ja tuen riittävyyttä seurataan kouluittain.',
      lahde:L25+', toimenpide S 65.' },
    { id:'b5', t:'Lisäpanostus: lasten ja nuorten palveluiden menot +1 %', group:'lnpmeno', y:[-4.58,-4.58,-4.58,-4.58], conf:1, src:'own', hit:'lapset',
      talous:'Prosentti 458,2 milj. euron toimintamenoista on 4,6 milj. € vuodessa. Lisäys on pelaajan valinta.',
      ihmiset:'Lisäraha voidaan käyttää esimerkiksi ryhmäkokoihin, tukeen tai uusiin paikkoihin kasvavilla alueilla.',
      aika:'Peli ei laske mahdollisia myöhempiä hyötyjä, koska niistä ei ole kaupungin arviota.',
      lahde:TA+', s. 106. Lisäyksen suuruus on pelaajan valinta.' }
   ] },
 { id:'tyo', name:'Työllisyys', kind:'Palvelut',
   lede:'Työllisyyspalvelut siirtyivät valtiolta kunnille vuoden 2025 alussa. Turun työllisyysalue palvelee 23 kunnan asukkaita, ja pitkäaikaistyöttömien määrä on kasvanut nopeasti.',
   scale:{ v:63.6, of:919.4, txt:'Työllisyysaluelautakunta 52,8 milj. € ja elinvoiman työllisyyspalvelut 10,8 milj. € (toimintamenot 2027). Yhteensä noin 7 % toimintamenoista.' },
   info:{ title:'Työttömyys Turussa', lead:'Talousarvion tilannekuva (vuosikeskiarvot):',
     facts:['Valtionosuudesta vähennetään Turun rahoitusosuus perustoimeentulotuesta, 22,2 milj. € vuonna 2027. Työttömyysetuuksien rahoitusvastuun laajentamisesta Turku saa korvausta 8,2 milj. €. (VM, valtionosuuslaskelma 2027, joulukuu 2026)','Turun työttömyysaste oli toukokuussa 2026 14,5 %, Varsinais-Suomen korkein. Matalin oli Ruskolla, 5,1 %. (Työllisyyskatsaus 5/2026)','Työttömiä työnhakijoita 15 060 (2025) ja 15 995 (2026). Arvio 2027: 15 835.','Pitkäaikaistyöttömiä 5 605 (2025) ja 7 064 (2026), eli 26 % enemmän. Arvio 2027: 6 923.','Nuoria työttömiä 1 888 (2025) ja 2 180 (2026).','Talousarvion mukaan kunnilla on merkittävä rahoitusvastuu, ja työllisyyden heikkeneminen on kasvattanut kuntien menoja. Pitkäaikaistyöttömyys nimetään vuoden 2027 suureksi haasteeksi.'],
     src:'Lähde: '+TA+', s. 39, 70–71.' },
   cards:[
    { id:'c1', t:'Peru miljoonan euron lisäys työllisyyden edistämiseen', y:[1,0,0,0], conf:1, src:'ta', hit:'tyo',
      talous:'Talousarviossa työllisyyden edistämiseen lisätään 1,0 milj. €, painopisteenä meriteollisuuden tarpeet. Erä on merkitty vuodelle 2027, joten peli laskee säästön vain sille vuodelle.',
      ihmiset:'Lisäyksellä on tarkoitus vastata alan työvoimatarpeeseen. Perumisen vaikutusta työllisyyteen ei ole arvioitu.',
      aika:'Jos lisäys auttaa työllistymään, se voi myöhemmin vähentää kaupungin menoja ja lisätä verotuloja. Tätä ei ole laskettu.',
      lahde:TA+', s. 65 (talousarviolausekkeet: työllisyys).' },
    { id:'c2', t:'Tehosta työllisyysalueen menoja 5 %', group:'tyomeno', y:[2.64,2.64,2.64,2.64], conf:3, src:'calc', hit:'tyo',
      talous:'Työllisyysaluelautakunnan toimintamenot ovat 52,8 milj. € vuonna 2027. Viisi prosenttia niistä on 2,6 milj. €. Arvio on epävarma: lautakunta palvelee 23 kunnan yhteistoiminta-aluetta, ja sen toimintatuloihin (23,1 milj. €) sisältyy todennäköisesti muiden kuntien maksuja. Turun oma osuus säästöstä voi siis olla pienempi.',
      ihmiset:'Palvelut kohdistuvat erityisesti nuoriin, muunkielisiin ja pitkäaikaistyöttömiin.',
      aika:'Jos palvelujen leikkaus pidentää työttömyyttä, kaupungin rahoitusvastuu työttömyydestä voi kasvaa. Tätä ei ole laskettu.',
      laki:'Työvoimapalvelujen järjestäminen on kunnan lakisääteinen tehtävä. Turun työllisyysalue perustuu yhteistoimintasopimukseen 23 kunnan kanssa.',
      lahde:TA+', s. 77–78 (Työllisyysaluelautakunta). Prosentin laskelma on pelin oma.' },
    { id:'c4', t:'Tarkastele työpisteen palvelutuotantoa', y:[2.0,2.0,2.0,2.0], conf:3, src:'hist', hist:'2025', hit:'tyo',
      talous:'Vuoden 2025 sopeutuslistassa "työpisteen palvelutuotannon tarkastelu" oli Turun arvion mukaan 2,0 milj. €. Peli käyttää samaa summaa, mutta toistaminen tuottaa todennäköisesti vähemmän.',
      ihmiset:'Työpajat ja kuntouttava työtoiminta palvelevat erityisesti pitkäaikaistyöttömiä ja osatyökykyisiä.',
      aika:'Jos palveluista karsiminen pidentää työttömyyttä, kaupungin rahoitusvastuu työttömyydestä voi kasvaa. Tätä ei ole laskettu.',
      esim:'Tampere vähentää työllisyysalueen henkilöstöä (0,85 milj. €) sekä lakisääteisiä TE-ostopalveluja ja palkkatukia (0,57 milj. € kumpaakin).',
      lahde:L25+', toimenpide S 41. Vertailu: '+TRE+'.' },
    { id:'c5', t:'Tekoälytyökalu TE-asiantuntijoille', y:[0.2,0.2,0.2,0.2], conf:3, src:'hist', hist:'2025', hit:'tyo',
      talous:'Vuoden 2025 listassa tekoälytyökalun arvioitiin säästävän 0,2 milj. €. Peli käyttää samaa summaa.',
      ihmiset:'Tavoite on vapauttaa asiantuntijoiden aikaa asiakastyöhön.',
      lahde:L25+', toimenpide S 34.' },
    { id:'c3', t:'Lisää pitkäaikaistyöttömien palveluihin 2 milj. € vuodessa', group:'tyomeno', y:[-2,-2,-2,-2], conf:1, src:'own', hit:'tyo',
      talous:'Lisäys on pelaajan valinta. Vertailun vuoksi elinvoiman työllisyyspalveluiden toimintakate on 10,8 milj. € vuonna 2027.',
      ihmiset:'Pitkäaikaistyöttömiä oli 7 064 vuonna 2026, mikä on 1 459 enemmän kuin vuotta aiemmin.',
      aika:'Mahdollinen hyöty tulee viiveellä: työllistynyt maksaa veroja, ja kaupungin osuus työttömyyden kustannuksista pienenee. Peli ei laske tätä, koska kaupungilta ei ole arviota.',
      lahde:TA+', s. 71 ja 76. Lisäyksen suuruus on pelaajan valinta.' }
   ] },
 { id:'kult', name:'Kulttuuri, liikunta ja tapahtumat', kind:'Palvelut',
   lede:'Kirjastot, museot, orkesteri, uimahallit ja urheilukentät ovat pieni osa menoista, mutta ne näkyvät arjessa. Valmistelussa on myös Turun 800-vuotisjuhla vuonna 2029.',
   scale:{ v:85.8, of:919.4, txt:'Kulttuurilautakunta 55,1 milj. € ja liikuntalautakunta 30,7 milj. € (toimintamenot 2027, sisältävät sisäiset erät). Yhteensä noin 9 % toimintamenoista.' },
   info:{ title:'Mitä kulttuuriin ja liikuntaan käytetään', lead:'Talousarvion ja muiden lähteiden lukuja:',
     facts:['Kulttuurilautakunnan toimintamenot kasvavat 48,3 milj. eurosta (2026) 55,1 milj. euroon (2027). (s. 112–113)','Liikuntapaikoilla käytiin 1 546 500 kertaa vuonna 2025. Ulkoiset toimintakulut olivat 2,94 € käyntiä kohden. (s. 114)','Turku 800 -juhlavuoden hankebudjetti Turku 2029 -säätiössä kasvaa 0,82 milj. eurosta (2027) 3,43 milj. euroon (2029). Säätiön sijoitusvarallisuus on noin 39,7 milj. €. (s. 148)','Asukasbudjettiin on varattu 3 milj. € vuosille 2026–2027. Vuonna 2027 rakennetaan 16 asukkaiden äänestämää liikuntapaikkaa. (asukasbudjetti.turku.fi, talousarvio s. 116)','Kuutoskaupungeissa käytiin vuonna 2025 kirjastoissa keskimäärin noin 11 kertaa ja uimahalleissa 3,6 kertaa asukasta kohden. (Kuutoskaupunkien palveluvertailu)'],
     src:'Lähde: '+TA+'; Turun asukasbudjetti; Helsingin kaupunki 26.11.2026 (kuutoskaupunkivertailu).' },
   cards:[
    { id:'k1', inc:true, t:'Nosta liikuntatilojen hintoja 7–19-vuotiaiden ryhmille', y:[1.1,1.1,1.1,1.1], conf:3, src:'hist', hist:'2025', hit:'lapset',
      talous:'Vuoden 2025 sopeutuslistan "uudet tilahinnat 7–19 v." toi Turun arvion mukaan 1,1 milj. € lisää tuloja. Peli käyttää samaa summaa, mutta uusi korotus voi tuottaa vähemmän, jos seurat vähentävät vuorojaan.',
      ihmiset:'Korotus osuu seuroihin ja niiden kautta lasten ja nuorten harrastusmaksuihin.',
      esim:'Tampere tarkisti harjoitusvuorojen hintoja (0,2 milj. €) ja nosti uimahallien kausirannekkeen hintaa 10 eurolla vuodessa (0,2 milj. €).',
      lahde:L25+', toimenpide S 87. Vertailu: '+TRE+'.' },
    { id:'k2', inc:true, t:'Korota museoiden, orkesterin ja kirjaston maksuja', y:[0.26,0.26,0.26,0.26], conf:3, src:'hist', hist:'2025', hit:'kaikki',
      talous:'Vuonna 2025 Turku korotti Luostarinmäen ja Turun linnan pääsylippuja (0,09 milj. €), kirjaston maksuja (0,03 milj. €) sekä orkesterin lipunhintoja ja konserttitalon vuokria (0,135 milj. €). Yhteensä noin 0,26 milj. €.',
      ihmiset:'Korotus osuu kävijöihin ja matkailijoihin.',
      esim:'Tampere kasvatti museoiden pääsymaksutuloja 0,6 milj. eurolla.',
      lahde:L25+', toimenpiteet S 67–69. Vertailu: '+TRE+'.' },
    { id:'k3', t:'Leikkaa kulttuurin yhteisiä menoja', y:[0.25,0.25,0.25,0.25], conf:3, src:'hist', hist:'2025', hit:'kaikki',
      talous:'Vuoden 2025 listassa kulttuurin palvelukokonaisuuden yhteisistä menoista leikattiin 0,25 milj. €, josta kaupunginteatterin osuus oli 0,2 milj. €.',
      ihmiset:'Leikkaus voi näkyä ohjelmistossa tai aukioloajoissa.',
      lahde:L25+', toimenpide S 79.' },
    { id:'k4', t:'Sopeuta tapahtumapalveluita', y:[0.25,0.25,0.25,0.25], conf:3, src:'hist', hist:'2024', hit:'kaikki',
      talous:'Vuoden 2024 listassa tapahtumapalvelujen kustannustason sopeutus oli 0,25 milj. €.',
      ihmiset:'Kaupungin omat tapahtumat voivat supistua juuri ennen juhlavuotta 2029.',
      esim:'Tampere leikkaa suurtapahtumamäärärahaansa asteittain yhteensä 1 milj. eurolla.',
      lahde:L24+', toimenpide 13. Vertailu: '+TRE+'.' },
    { id:'k5', t:'Lopeta asukasbudjetti', y:[0,0,0,0], inv:[1.5,1.5,1.5,1.5], conf:3, src:'calc', hit:'kaikki',
      talous:'Asukasbudjettiin on varattu 3 milj. € kahdelle vuodelle (2026–2027), eli 1,5 milj. € vuodessa. Peli olettaa, että asukasbudjetti jatkuisi samalla tasolla myös 2028–2030 (pelin oletus). Peli ei tiedä, miten summa jakautuu käyttötalouden ja investointien kesken, joten se laskee säästön investointina: velka pienenee, ja tulos paranee vain korkojen kautta.',
      ihmiset:'Asukkaat äänestävät kohteista itse, esimerkiksi penkeistä ja liikuntapaikoista. Oma määräraha on varattu muun muassa Nummi-Haliselle, Runosmäki-Raunistulalle, Pansio-Jyrkkälälle ja Varissuo-Laustelle (330 000 € kullekin).',
      aika:'Vuoden 2025 listassa oli jo kohta "osallistuvan budjetoinnin toimintamallin arviointi".',
      esim:'Tampere lopetti osallistuvan budjetoinnin perusopetuksessa (15 000 €).',
      lahde:'Turun asukasbudjetti 2026–2027; '+L25+', toimenpide S 7. Jako vuosille on pelin laskelma.' },
    { id:'k6', t:'Lisää kulttuuriin ja liikuntaan 1 milj. € vuodessa', y:[-1,-1,-1,-1], conf:1, src:'own', hit:'kaikki',
      talous:'Lisäys on pelaajan valinta.',
      ihmiset:'Raha voidaan käyttää esimerkiksi aukioloaikoihin, avustuksiin tai juhlavuoden ohjelmaan.',
      lahde:'Pelaajan valinta.' }
   ] },
 { id:'foli', name:'Föli, kadut ja pysäköinti', kind:'Palvelut',
   lede:'Kaupunkiympäristö kerää maksuja ja vuokria ja maksaa joukkoliikenteen, katujen kunnossapidon ja puistot. Turkulaiset tekevät Fölillä yli 24 miljoonaa matkaa vuodessa.',
   scale:{ v:39.2, of:919.4, txt:'Joukkoliikennelautakunnan toimintakate −39,2 milj. € (2027): menot 90,0 ja tulot 50,9 milj. €. Kaupunkiympäristölautakunnan tulot ovat menoja suuremmat: toimintakate +20,4 milj. €.' },
   info:{ title:'Föli ja kaupunkiympäristö luvuin', lead:'Talousarvion tunnusluvut:',
     facts:['Turkulaiset tekivät vuonna 2025 yhteensä 24 338 924 matkaa. Joukkoliikenteen ulkoiset kustannukset olivat 1,21 € matkaa kohden. (s. 88)','Joukkoliikennelautakunnan menot kasvavat 75,7 milj. eurosta (2025) 90,0 milj. euroon (2027). (s. 93)','Föli on seudullinen joukkoliikenne, jota Turun lautakunta järjestää myös naapurikuntiin. Lipputulojen osuutta ei ole talousarviossa eritelty.'],
     src:'Lähde: '+TA+', s. 88–93.' },
   cards:[
    { id:'f1', inc:true, t:'Kasvata Fölin matkustajamäärää ja lipputuloja', y:[0.94,0.94,0.94,0.94], conf:3, src:'hist', hist:'2024', hit:'kaikki',
      talous:'Vuoden 2024 sopeutuslistassa "Fölin matkustajamäärän ja lipputulojen lisäys" oli Turun arvion mukaan 0,936 milj. €. Kaupunki ei ole eritellyt, mikä osa tuli hinnoista ja mikä matkustajista.',
      ihmiset:'Jos lisätulo haetaan hinnoista, se osuu niihin, jotka liikkuvat paljon bussilla. Matkustajamäärän kasvu taas riippuu palvelutasosta.',
      esim:'Tampere arvioi lipputulojen kasvun ja hinnannoston tuovan 4,3 milj. € vuosina 2026–2028 ja vuoden 2027 erillisen lipunhintojen korotuksen 1,6 milj. €. Tampereella on myös raitiotie, joten luvut eivät ole suoraan verrattavissa.',
      lahde:L24+', toimenpide 60. Vertailu: '+TRE+'.' },
    { id:'f2', t:'Vähennä liikennöintiä ja siirrä palvelutason parannuksia', y:[0.28,0.28,0.28,0.28], conf:3, src:'hist', hist:'2025', hit:'kaikki',
      talous:'Vuoden 2025 listassa liikennöintikustannuksia vähennettiin 0,15 milj. € ja suunniteltuja palvelutason parannuksia siirrettiin eteenpäin (0,065 milj. € joukkoliikenteessä ja 0,06 milj. € kaupunkiympäristössä). Yhteensä noin 0,28 milj. €.',
      ihmiset:'Vuorot harvenevat tai uudet yhteydet viivästyvät.',
      esim:'Tampere supistaa liikennöintiaikoja (0,5 milj. €) ja vähäisen kysynnän palveluja (0,4 milj. €).',
      lahde:L25+', toimenpiteet S 119, S 121 ja S 122. Vertailu: '+TRE+'.' },
    { id:'f3', inc:true, t:'Korota pysäköinnin ja lupien taksoja', y:[0.47,0.47,0.47,0.47], conf:3, src:'hist', hist:'2024', hit:'kaikki',
      talous:'Vuoden 2024 listassa ajoneuvosiirtojen, kaivu- ja aitaamislupien, lumensiirron, asukaspysäköinnin ja kaupunkipyörien taksojen korotus toi Turun arvion mukaan 0,468 milj. €.',
      ihmiset:'Korotus osuu autoileviin asukkaisiin, rakentajiin ja kaupunkipyörän käyttäjiin.',
      esim:'Tampere korottaa taksoja keskimäärin 5 % (1,05 milj. €) ja pysäköintimaksuja (0,4 milj. €).',
      lahde:L24+', toimenpide 46. Vertailu: '+TRE+'.' },
    { id:'f4', inc:true, t:'Lisää maanvuokratuloja', y:[0.3,0.3,0.3,0.3], conf:3, src:'hist', hist:'2024', hit:'tuleva',
      talous:'Vuoden 2024 listassa maanvuokratulojen pysyvä lisäys oli 0,3 milj. €. Vuoden 2025 listassa uusien asuintonttien maanvuokrasopimukset toivat 0,1 milj. €.',
      ihmiset:'Vuokratonteilla asuvien ja yritysten maanvuokra nousee.',
      lahde:L24+', toimenpide 49; '+L25+', toimenpide S 117.' }
   ] },
 { id:'kons', name:'Konserni ja omaisuus', kind:'Tulot',
   lede:'Turku omistaa yhtiöitä, kuten Turku Energian, sataman ja vuokrataloyhtiö TVT:n. Ne tuottavat kaupungille osinkoja ja korkoja. Kaupunki omistaa myös paljon kiinteistöjä ja maata.',
   scale:{ v:25.4, of:953.5, txt:'Muut rahoitustulot 2027: noin 25,4 milj. €, josta Turku Energian osingon arvioidaan olevan 20 milj. €. (s. 41)' },
   info:{ title:'Mitä yhtiöt tuottavat', lead:'Talousarvion konserniosa:',
     facts:['Turku Energian osinkotavoite on 20,5 milj. € vuonna 2027 ja nousee 0,5 milj. € vuodessa 22,0 milj. euroon vuoteen 2030 mennessä. Antolainojen korot kaupungille ovat 7,9 milj. € (2027). (s. 150)','Turun Teknologiakiinteistöjen osinkotuoton arvioidaan kasvavan noin 2,5 milj. euroon vuodessa, ja TVT Asunnot maksaa noin 0,6 milj. € vuodessa. (s. 149)','Kaupungin todellinen tuotto antolainojen koroista on vain korkomarginaali, koska antolainat on rahoitettu pääosin lainalla. (s. 149)','Vuonna 2025 kaupunki myi sote-kiinteistöjä omalle yhtiölleen 12,5 milj. eurolla. Tulo oli kertaluonteinen. (sopeutuslista 2025, S 1)'],
     src:'Lähde: '+TA+', s. 41, 149–150; '+L25+'.' },
   cards:[
    { id:'o1', t:'Korota konserniyhtiöiden osinkotavoitteita 5 milj. eurolla vuodessa', y:[0,5,5,5], conf:3, src:'own', hit:'kaikki',
      talous:'Summa on pelaajan valinta. Osinko on kaupungille rahoitustulo, joten se parantaa tulosta suoraan. Vuoden 2027 osinkotavoitteet on jo päätetty, joten peli laskee korotuksen vuodesta 2028.',
      ihmiset:'Suurempi osinko voi näkyä yhtiöiden hinnoissa, esimerkiksi energiassa tai vuokrissa, tai niiden investointikyvyssä.',
      aika:'Jos yhtiö maksaa osingon velaksi, konsernin kokonaisvelka kasvaa.',
      esim:'Tampereen tasapaino-ohjelmassa konserniyhteisöjen osinkotuottotavoite on 7,5 milj. € eli noin viidennes vuoden 2026 37 milj. euron pysyvistä toimista.',
      lahde:TA+', s. 150. Vertailu: Tampereen kaupunki, talousarvion 2026 tasapaino-ohjelma.' },
    { id:'o2', t:'Luovu ulkoisista vuokratiloista', rev:false, y:[0.3,0.3,0.3,0.3], conf:3, src:'hist', hist:'2025', hit:'kaikki',
      talous:'Vuoden 2025 listassa ulkoisista vuokratiloista luopuminen ja toiminnan tiivistäminen omiin tiloihin säästi 0,3 milj. €.',
      ihmiset:'Palvelut voivat siirtyä kauemmas, tai tiloja jaetaan useamman toiminnon kesken.',
      lahde:L25+', toimenpide S 6.' },
    { id:'o3', t:'Karsi tilojen kunnossapidosta', rev:false, y:[0.5,0.5,0.5,0.5], conf:3, src:'hist', hist:'2025', hit:'kaikki',
      talous:'Vuoden 2025 listassa tilojen kunnossapidosta karsittiin 0,5 milj. €.',
      aika:'Lykätty kunnossapito kasvattaa korjausvelkaa, joka voi tulla myöhemmin kalliimmaksi. Tätä ei ole laskettu.',
      lahde:L25+', toimenpide S 5.' },
    { id:'o4', t:'Myy kiinteistöjä ja osakkeita', y:[0,0,0,0], inv:[1,1,1,1], conf:3, src:'hist', hist:'2025', hit:'tuleva',
      talous:'Vuoden 2025 listassa uusien kiinteistöjen ja osakkeiden myynti toi 1,0 milj. €. Peli olettaa saman summan joka vuosi 2027–2030 (pelin oletus) ja laskee sen luovutustulona, joka pienentää velkaa. Myyntivoitto voisi parantaa myös tulosta, mutta sen osuutta ei tiedetä.',
      aika:'Myyty omaisuus ei enää tuota vuokraa.',
      lahde:L25+', toimenpide S 3.' }
   ] },
 { id:'vero', name:'Verot', kind:'Tulot',
   lede:'Kunnallisvero eli kunnan tulovero on kaupungin suurin yksittäinen tulo, ja kiinteistövero tuo lisäksi yli 80 milj. €. Turun veroprosentit pysyvät ennallaan vuonna 2027.',
   scale:{ v:354.9, of:953.5, txt:'Kunnan tulovero 2027: 354,9 milj. € eli 37 % kaupungin tuloista ilman lainanottoa (953,5 milj. €).' },
   info:{ title:'Verot ja vertailu', lead:'Talousarvion veroprosentit vuodelle 2027 (s. 40) ja vertailu naapureihin:',
     facts:['Valtionosuuden verotuloihin perustuva tasaus lasketaan koko maan keskimääräisellä tuloveroprosentilla (7,54, VM:n laskennassa käytetty luku; vuoden 2027 keskiarvo on 7,59), ei kunnan omalla. Turun oma veroprosentin muutos ei siis muuta tasausta. Turun laskennalliset verotulot ovat 2 341 € asukasta kohden, hieman yli tasausrajan 2 327,50 €, joten Turku maksaa pienen tasausvähennyksen: 0,29 milj. €. (VM, valtionosuuslaskelma 2027, joulukuu 2026)','Manner-Suomen verotuloilla painotettu keskimääräinen tuloveroprosentti on 7,59 vuonna 2027. Tuloveroa nostaa 29 kuntaa, mutta niiden joukossa on poikkeuksellisen vähän suuria kaupunkeja. Naapureista Kaarina nostaa omaansa 0,2 prosenttiyksikköä. (Kuntaliitto 18.11.2026; Taloustaito)','Valtuuston talousarviokeskustelussa marraskuussa 2026 esitettiin sekä näkemys, että verotulot pitää ottaa mukaan sopeutusneuvotteluihin, että näkemys, ettei väestönkasvu lisää verotuloja ja hyvätuloiset pitää pitää kaupungissa. (Yle 16.11.2026)','Tuloveroprosentti 7,1 (2026 ja 2027). Kiinteistöveroprosentit: yleinen 1,30, vakituinen asuinrakennus 0,45, rakentamaton rakennuspaikka 4,00.','Verotulot 2027: tulovero 354,9, osuus yhteisöverosta 103,6 ja kiinteistövero 81,5 milj. €.','Naantali pitää tuloveroprosenttinsa 6,4:ssä vuonna 2027 (kaupungin tiedote 22.10.2026). Helsinki pitää omansa 5,3:ssa (pormestarin tiedotustilaisuus 19.10.2026).','Prosentit eivät ole suoraan vertailukelpoisia, koska kuntien tehtävät ja valtionosuudet eroavat.'],
     src:'Lähde: '+TA+', s. 40 ja 44.' },
   cards:[
    { id:'v0', slide:'ktax', pos:0, sl:'Selvä kevennys: 6,60 %', d:-0.5, conf:2, src:'calc', hit:'kaikki' },
    { id:'v1', slide:'ktax', pos:1, sl:'Pieni kevennys: 6,85 %', d:-0.25, conf:2, src:'calc', hit:'kaikki' },
    { id:'v3', slide:'ktax', pos:3, sl:'Pieni korotus: 7,35 %', d:0.25, conf:2, src:'calc', hit:'kaikki' },
    { id:'v4', slide:'ktax', pos:4, sl:'Korotus: 7,60 %', d:0.5, conf:2, src:'calc', hit:'kaikki' },
    { id:'v5', slide:'ktax', pos:5, sl:'Iso korotus: 8,10 %', d:1.0, conf:2, src:'calc', hit:'kaikki' },
    { id:'p1', t:'Nosta kaikkia kiinteistöveroprosentteja 10 % (esim. 0,45 → 0,495)', group:'kv', y:[0,8.32,8.48,8.74], conf:2, src:'calc', hit:'kaikki',
      talous:'Kiinteistövero tuottaa 81,5 milj. € vuonna 2027 ja 83,2–87,4 milj. € vuosina 2028–2030. Jos jokaista prosenttia nostetaan kymmenesosalla (esimerkiksi vakituinen asuinrakennus 0,45 → 0,495 ja yleinen 1,30 → 1,43), tuotto kasvaa noin 10 %. Laskelma on staattinen. Vuoden 2027 prosentit on jo päätetty, joten korotus alkaa vuodesta 2028.',
      ihmiset:'Korotus osuu kiinteistöjen omistajiin ja vuokrien kautta myös vuokralaisiin.',
      laki:'Eduskunta säätää kiinteistöveroprosenteille ala- ja ylärajat, joiden puitteissa kunta päättää omat prosenttinsa. Korotus on mahdollinen vain rajojen sisällä.',
      esim:'Helsingissä vakituisten asuinrakennusten veroprosentti on 0,41 ja rakentamattoman rakennuspaikan 4,30 vuonna 2027. Turussa ne ovat 0,45 ja 4,00.',
      lahde:TA+', s. 40 ja 44. Laskelma on pelin oma. Helsinki: kaupungin tiedote 4.11.2026. Ala- ja ylärajat: Verohallinto.' },
    { id:'p2', t:'Laske kaikkia kiinteistöveroprosentteja 10 % (esim. 0,45 → 0,405)', group:'kv', y:[0,-8.32,-8.48,-8.74], conf:2, src:'calc', hit:'kaikki',
      talous:'Kymmenesosan alennus pienentää tuottoa noin 10 % eli 8,3–8,7 milj. € vuodessa vuosina 2028–2030. Laskelma on staattinen.',
      ihmiset:'Alennus hyödyttää kiinteistöjen omistajia ja mahdollisesti vuokralaisia.',
      lahde:TA+', s. 40 ja 44. Laskelma on pelin oma.' }
   ] }
];

// Veroprosentin kortit: tekstit muodostetaan muutoksesta d (prosenttiyksikköä).
const TAXBASE = { rate:7.1, yield:[354.913,371.621,390.087,401.790] }; // kunnan tulovero 2027–2030, s. 44
TOPICS.find(t=>t.id==='vero').cards.filter(c=>c.slide==='ktax').forEach(c=>{
  const k=c.d/TAXBASE.rate; c.y=TAXBASE.yield.map(v=>Math.round(v*k*100)/100); c.pay=c.d;
  const up=c.d>0, a=Math.abs(c.d).toString().replace('.',','), e=(TAXBASE.yield[0]/TAXBASE.rate*Math.abs(c.d)).toFixed(1).replace('.',',');
  c.t=(up?'Nosta':'Laske')+' tuloveroprosenttia '+a+' prosenttiyksikköä';
  c.talous='Turun tulovero tuottaa 354,9 milj. € vuonna 2027 veroprosentilla 7,1. Yksi prosenttiyksikkö vastaa siis noin 50 milj. euroa, ja '+a+' prosenttiyksikköä noin '+e+' milj. euroa. Vuosina 2028–2030 summa kasvaa veropohjan mukana. Laskelma on staattinen: se olettaa, ettei veroprosentti vaikuta muuttoliikkeeseen tai tuloihin.';
  c.ihmiset=up?'Korotus osuu kaikkiin, joilla on ansio- tai eläketuloa, samassa suhteessa verotettavaan tuloon. Euroissa eniten maksavat suurituloiset. Kunnallisverossa ei ole progressiota, mutta vähennykset keventävät pienituloisten veroa.':'Kevennys hyödyttää kaikkia, joilla on ansio- tai eläketuloa, samassa suhteessa verotettavaan tuloon. Euroissa eniten hyötyvät suurituloiset.';
  c.aika='Muutos on pysyvä, kunnes valtuusto muuttaa prosenttia uudelleen. Vaikutusta asukkaiden ja yritysten sijoittumiseen seudulla ei ole arvioitu, joten se on epävarma.';
  c.laki='Kunnalla on perustuslain 121 §:n mukaan verotusoikeus. Valtuusto päättää veroprosentista vuosittain, ja se on ilmoitettava Verohallinnolle marraskuun puoliväliin mennessä. Vuoden 2027 prosentti on siis jo päätetty: muutos tulisi voimaan aikaisintaan vuonna 2028.';
  c.esim='Naantali pitää veroprosenttinsa 6,4:ssä ja Helsinki 5,3:ssa vuonna 2027. Kuntien tehtävät ja valtionosuudet eroavat, joten prosentit eivät ole suoraan vertailukelpoisia.';
  c.lahde=TA+', s. 40 ja 44 (verotulot). Prosenttiyksikön tuotto on pelin laskelma: tulovero jaettuna veroprosentilla.';
});
// Huom. veroprosenttimuutos 2027: korjataan alkamaan 2028, koska vuoden 2027 prosentti on jo ilmoitettu.
TOPICS.find(t=>t.id==='vero').cards.filter(c=>c.slide==='ktax').forEach(c=>{ c.y[0]=0; });

const SLIDES = { ktax:{ base:7.1, title:'Tuloveroprosentti', lead:'Valitse taso. Vasemmalla kevennykset, oikealla korotukset. Muutos tulee voimaan vuodesta 2028, koska vuoden 2027 prosentti on jo päätetty.', lo:'Kevennä', hi:'Nosta', zero:'Ennallaan: 7,10 %', zeroTxt:'Tuloveroprosentti pysyy 7,1:ssä, kuten talousarviossa.', n:6 } };
const PAYS = [2000,3000,4000,6000];

const HITS = { lapset:['Lapset, nuoret ja perheet','#3f8f8a'], tyo:['Työttömät ja työnhakijat','#6d5a9c'], kaikki:['Kaikki asukkaat','#1f4fa3'], tuleva:['Tulevat asukkaat ja rakentaminen','#b3401c'] };

// Päällekkäisyydet: cut = milj. € 2030, joka vähennetään, kun molemmat valittu (vain jos perusteltavissa).
const OVERLAPS = [
 { a:'b1', b:'b7', cut:0, txt:'Perut ryhmäkokojen pienentämisen lisärahan ja kasvatat samalla ryhmäkokoja. Molemmat osuvat samoihin luokkiin.' },
 { a:'b8', b:'b7', cut:0, txt:'Lisäät opetusresurssia mutta kasvatat ryhmäkokoja. Vaikutukset kumoavat osin toisensa.' },
 { a:'c2', b:'c4', cut:0, txt:'Molemmat leikkaavat työllisyyspalveluja. Yhdessä ne lisäävät riskiä, että pitkäaikaistyöttömyys pitkittyy.' },
 { a:'i3', b:'o3', cut:0, txt:'Karsit sekä infran että tilojen korjauksia. Korjausvelka kasvaa kahdesta suunnasta.' },
 { a:'o4', b:'i4', cut:0, txt:'Molemmat myyvät kaupungin omaisuutta. Mitä enemmän myydään, sitä vähemmän jää myöhemmin myytävää ja vuokrattavaa.' },
 { a:'i2', b:'i4', cut:0, txt:'Jos uusien alueiden kunnallistekniikkaa karsitaan, myytäviä tontteja on vähemmän. Lisämyynti voi silloin jäädä toteutumatta. Peli ei vähennä summaa, koska riippuvuutta ei ole laskettu.' },
 { a:'b1', b:'b3', cut:0, txt:'Molemmat leikkaavat samoja perusopetuksen menoja. Jos ryhmäkokoraha perutaan, tehostusvaatimus kohdistuu jo valmiiksi pienempään budjettiin.' },
 { a:'b1', b:'b4', cut:0, txt:'Molemmat leikkaavat samoja perusopetuksen menoja. Jos ryhmäkokoraha perutaan, tehostusvaatimus kohdistuu jo valmiiksi pienempään budjettiin.' },
 { a:'b2', b:'b4', cut:0, txt:'Oppikirjalisäys on osa samoja menoja, joihin tehostusvaatimus kohdistuu.' },
 { a:'c1', b:'c2', cut:0, txt:'Miljoonan euron lisäys on osa samoja työllisyysmenoja. Jos molemmat valitaan, leikkaukset osuvat samaan palveluun kahdesti.' },
 { a:'i1', b:'b5', cut:0, txt:'Lisäät lasten ja nuorten palveluihin rahaa mutta lykkäät tilahankkeita. Lisähenkilöstö tarvitsee tilat, joten tarkista, mihin raha käytännössä menee.' }
];

const ADVISORS = [
 { id:'kam', cost:'Koulu- ja päiväkotihankkeet viivästyvät, vaikka kaupunki kasvaa. Korjausvelka kasvaa, kun infran korjauksia ja tilojen kunnossapitoa karsitaan. Lasten palveluilta ja työllisyyspalveluilta vaaditaan tehostusta. Tulovero nousee 0,25 prosenttiyksikköä.', who:'Lapsiperheet, työnhakijat, kaikki tuloveron maksajat sekä ne, jotka käyttävät katuja ja tiloja myöhemmin.', name:'Kamreeri', role:'Laskee, riittääkö', line:'Velkajarrulinja', color:'#6d5a9c',
   pitch:'Ensin velka kuriin: lykätään avoimet tilahankkeet, puolitetaan korjausinvestoinnit ja pieni veronkorotus päälle. Palveluihin vain maltillinen tehostus.',
   picks:['i1','i3','b3','c2','k4','f2','o3','v3'] },
 { id:'rak', cost:'Tulovero nousee 0,5 prosenttiyksikköä ja kiinteistövero 10 %. Maanvuokrat nousevat, ja konserniyhtiöiltä vaaditaan suurempia osinkoja. Maata myydään enemmän, joten tulevia maanvuokria jää saamatta. Velkaa otetaan 40 milj. € enemmän korjausvelan purkamiseen.', who:'Kaikki tuloveron maksajat, kiinteistöjen omistajat ja vuokralaiset, vuokratonteilla asuvat ja yritykset sekä konserniyhtiöiden asiakkaat.', name:'Työmaapäällikkö', role:'Rakentaa kasvua', line:'Kasvulinja', color:'#b3401c',
   pitch:'Kasvava kaupunki tarvitsee rakentamista. Investoinnit pidetään, maata myydään enemmän ja korjausvelkaa puretaan. Lasku maksetaan veronkorotuksella.',
   picks:['i4','i5','c3','f4','o1','v4','p1'] },
 { id:'ope', cost:'Tulovero nousee 0,5 prosenttiyksikköä. Isoja infrahankkeita, kuten Kupittaan Tiedepuistoa ja joukkoliikennekäytävää, karsitaan ja ne viivästyvät. Konserniyhtiöiltä vaaditaan suurempia osinkoja.', who:'Kaikki tuloveron maksajat, joukkoliikenteen ja uusien alueiden käyttäjät sekä konserniyhtiöiden asiakkaat.', name:'Luokanopettaja', role:'Kertoo, missä leikkaus näkyy', line:'Palvelulinja', color:'#3f8f8a',
   pitch:'Kouluihin ja päiväkoteihin ei kosketa, vaan niihin lisätään. Säästö haetaan isoista hankkeista ja veroista.',
   picks:['i2','b5','b8','c3','k6','o1','v4'] },
 { id:'opi', cost:'Koulu- ja päiväkotihankkeet sekä isot infrahankkeet viivästyvät. Maata ja kiinteistöjä myydään, joten tulevia vuokratuloja jää saamatta. Työllisyyden edistämisen lisäraha perutaan. Fölin lipputuloja kasvatetaan, ja tulovero nousee 0,25 prosenttiyksikköä ja kiinteistövero 10 %.', who:'Lapsiperheet, työnhakijat, bussimatkustajat, kaikki tuloveron maksajat sekä kiinteistöjen omistajat ja vuokralaiset.', name:'Opiskelija', role:'Muistuttaa, kuka maksaa velan', line:'Sukupolvilinja', color:'#1f4fa3',
   pitch:'Velka on minun laskuni vuonna 2040. Investointeja karsitaan, myös avoimia koulu- ja päiväkotihankkeita lykätään, maata myydään ja veroa nostetaan vähän. Opetuksen käyttömenoista ei leikata.',
   picks:['i1','i2','i4','c1','f1','o4','v3','p1'] },
];

const SCENES = {
 kult:{ icon:'castle', stamp:'Turun linna · huhtikuu 2027, lauantai klo 14.00', title:'Juhla\u00ADvuoden kokous', text:'Juhlavuoden työryhmä esittelee idean 800 kynttilästä. Kysyt, kuka ne sytyttää. Työryhmä ehdottaa, että pormestari aloittaa.' },
 foli:{ icon:'bus', stamp:'Kauppatorin pysäkki · toukokuu 2027, maanantai klo 7.58', title:'Linja 1', text:'Odotat bussia muiden kanssa. Viereinen matkustaja kertoo, mitä mieltä hän on vuoroväleistä. Hän ei tunnista sinua, ja kuuntelet tarkasti.' },
 kons:{ icon:'chimney', stamp:'Yhtiökokous · kesäkuu 2027, torstai klo 10.00', title:'Omistajan ääni', text:'Energiayhtiön toimitusjohtaja kertoo, että osinko on tänä vuonna erinomainen. Sitten hän esittelee investointisuunnitelman, joka on vielä erinomaisempi.' },
 inv:{ icon:'crane', stamp:'Kaupungintalo · tammikuu 2027, maanantai klo 7.45', title:'Nosturi\u00ADlaskenta', text:'Lasket työhuoneen ikkunasta yksitoista nosturia. Talousjohtaja katsoo samasta ikkunasta ja laskee jotain aivan muuta.' },
 lnp:{ icon:'bag', stamp:'Koulun piha · helmikuu 2027, tiistai klo 9.30', title:'Välitunti', text:'Ekaluokkalainen kysyy, onko pormestari sama asia kuin kuningas. Ei ole, vastaat. Kuninkaan ei tarvitse tehdä talousarviota.' },
 tyo:{ icon:'ferry', stamp:'Föri · maaliskuu 2027, keskiviikko klo 15.20', title:'Joen yli', text:'Föri vie Aurajoen yli ilmaiseksi ja perille pääsee parissa minuutissa. Uuteen työpaikkaan pääseminen vie yleensä hieman pidempään.' },
 vero:{ icon:'cup', stamp:'Kauppatori · lokakuu 2027, torstai klo 12.00', title:'Torikahvi', text:'Kahvikojun myyjä kysyy, nouseeko vero. Lupaat vastata heti, kun olet laskenut. Korvapuusti ehtii jäähtyä.' },
 hext:{ icon:'phone', stamp:'Kotona · tiistai klo 6.10', title:'Mitä ihmettä?', text:'Aamun uutisotsikossa lukee taantuma. Verotuloennusteesta katoaa kahden vuoden kasvu ennen kuin kahvi on keitetty.' },
 hbad:{ icon:'slides', stamp:'Valtuustosali · maanantai klo 18.00', title:'Kaikki saavat kaiken', text:'Veroa lasketaan, palveluja lisätään ja jokainen hanke tehdään. Joku kysyy, millä tämä maksetaan. Kasvulla, vastaat. Salissa on hetken hyvin hiljaista.' },
 hcut:{ icon:'crane', stamp:'Kaupungintalo · tiistai klo 8.15', title:'Leikataan liikaa', text:'Ensimmäisen vuoden luvut näyttävät hyviltä. Toisena vuonna koulu soittaa erityisen tuen tarpeesta, ja silta pyytää remonttia. Silta ei tosin soita, se vain natisee.' },
 call:{ icon:'phone', stamp:'Kaupungintalo · marraskuu 2027, perjantai klo 16.55', title:'Puhelin soi', text:'Pankki soittaa. Se kysyy aina samaa: paljonko ja mihin mennessä.' }
};

// Kauhuskenaariot: pelin omia havainnollistuksia, eivät ennusteita.
const HORRORS = {
 ext:{ name:'Taantuma iskee', kind:'Ulkoinen sokki', scene:'hext', opt:{ shock:{years:[2028,2029], d:-0.03}, rAdd:0.015 },
   text:'Pelin oletus: vuosina 2028 ja 2029 verotulot ja valtionosuudet kasvavat 3 prosenttiyksikköä talousarvion oletusta hitaammin, eikä menetys palaudu. Samalla korkotaso nousee 1,5 prosenttiyksikköä. Sinä et tehnyt mitään väärin.',
   ex:['Kuntien yhteenlaskettu vuosikate heikkeni vuonna 2025 noin 370 milj. eurolla. Talousarvion mukaan erityisesti työllisyyden heikkeneminen on kasvattanut kuntien menoja. (Talousarvio, s. 28 ja 39)','Turun pitkäaikaistyöttömien määrä kasvoi vuodessa 26 %. (Talousarvio, s. 71)'],
   lesson:'Velka tekee taloudesta herkän korolle. Katso, paljonko valintasi muuttavat käyrää tässä maailmassa.' },
 cut:{ name:'Leikataan liikaa', kind:'Omat päätökset', scene:'hcut', opt:{ extra:-22.5, shock:{years:[2029,2030,2031], d:-0.01} },
   text:'Pelin oletus: kaupunki leikkaa palveluista ja kunnossapidosta 45 milj. € vuodessa vuodesta 2028. Puolet säästöstä palaa kuluina muualle, esimerkiksi erityisenä tukena, työttömyyden rahoitusvastuuna ja kalliimpina korjauksina, joten nettosäästö on 22,5 milj. €. Samalla kaupungin vetovoima heikkenee: verotulot ja valtionosuudet kasvavat vuosina 2029–2031 prosenttiyksikön talousarvion oletusta hitaammin. Luvut ovat kuvitteellisia, eivät ennuste.',
   ex:['Pelin korteissa arvioidaan, että mitä suurempi leikkaus, sitä todennäköisemmin osa kustannuksista siirtyy muualle, esimerkiksi erityisen tuen tarpeena. (Pelin arvio)','Talousarvion mukaan kunnilla on merkittävä rahoitusvastuu, ja työllisyyden heikkeneminen on kasvattanut kuntien menoja. Pitkäaikaistyöttömyys nimetään vuoden 2027 suureksi haasteeksi. (Talousarvio, s. 39 ja 70–71)'],
   lesson:'Säästö näkyy heti, mutta sen haitat tulevat viiveellä. Vertaa käyriä vuonna 2036.' },
 bad:{ name:'Kaikki saavat kaiken', kind:'Omat päätökset', scene:'hbad', opt:{ extra:45, rAdd:0.01 },
   text:'Pelin oletus: kaupunki päättää vuodesta 2028 alkaen 45 milj. euron vuotuisista lisämenoista ja veronkevennyksistä ilman rahoitusta. Se on suunnilleen puolen prosenttiyksikön veronalennus ja 20 milj. euron palvelulisäys. Lainanantajat vaativat prosenttiyksikön korkeampaa korkoa. Tämä ei ole huonoa onnea.',
   ex:['Pormestariohjelmassa on sovittu menettelystä yllättävässä negatiivisessa poikkeustilanteessa: se käynnistyy, jos vuosikate painuu negatiiviseksi tai kertyneet ylijäämät laskevat alle 100 milj. euron. (Talousarvio, s. 39)','Kuntalain (410/2015) mukaan taseeseen kertynyt alijäämä on katettava neljän vuoden kuluessa. Turun taseessa oli ylijäämää 269,5 milj. € vuoden 2025 lopussa. (Tilinpäätös 2025)'],
   lesson:'Turulla on vielä taseessa ylijäämää, mutta suunnitelma kuluttaa sitä joka vuosi. Puskuri loppuu nopeammin kuin velka.' }
};
