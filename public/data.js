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

const SOURCES = [
 ['Turun kaupunki: toimintasuunnitelma, talousarvioehdotus 2027 ja taloussuunnitelmaehdotus 2027–2030', TA_URL, 'Pääaineisto. Sivunumerot viittaavat tähän asiakirjaan.'],
 ['Åbo stad: bokslut 2025 (tilinpäätös 2025, ruotsinkielinen)', TP_URL, 'Kertynyt ylijäämä, lainakanta ja antolainasaamiset 31.12.2025.'],
 ['Turun kaupunki: osavuosikatsaus 1/2026', 'https://www.turku.fi/sites/default/files/document/osavuosikatsaus-1-2026.pdf', 'Oikaistu lainakanta 2025 (3 015 €/asukas).'],
 ['Pormestari Piia Elon talousarviopuhe valtuustossa (STT 17.11.2026)', 'https://www.sttinfo.fi/tiedote/72508699/', 'Puolivälitarkastelu keväällä 2027.'],
 ['Pormestariohjelma 2025–2029 "Turku uudelle vuosisadalle"', 'https://ah.turku.fi/kv/2025/0609006x/Images/2392511.pdf', 'Talouden perusura, velkakatto ja poikkeustilanteen menettely (toistettu talousarvion s. 39).']
];

const TOPICS = [
 { id:'inv', name:'Investoinnit ja velka', kind:'Investoinnit',
   lede:'Turku rakentaa kasvua varten: investointeja on suunniteltu 1,2 miljardia euroa vuosille 2027–2030. Tulorahoitus kattaa niistä vain 12–18 %, joten loput otetaan velaksi.',
   scale:{ v:309.1, of:1228.5, txt:'Investoinnit 2027: 309 milj. € eli noin neljännes kaupungin kaikesta rahankäytöstä (toimintamenot 919 + investoinnit 309 milj. €).' },
   info:{ title:'Mitä kaupunki rakentaa', lead:'Talousarvion mukaan investoinnit jakautuvat infraan, tiloihin ja maahan. Suurin osa velasta syntyy tästä.',
     facts:['Investointimenot: 309 milj. € (2027), 338 (2028), 274 (2029) ja 280 milj. € (2030). Yhteensä 1 200,7 milj. €. (s. 44–45, 48)','Infrainvestoinnit 2027: 196,7 milj. €, josta hankekokonaisuudet 124,2 milj. € ja korjausvelkaa alentavat 18,5 milj. €. (s. 86)','Merkittäviä hankkeita ovat Turun Tiedepuiston hankekokonaisuus Kupittaalla, sataman yhteisterminaalin edellyttämä infra ja joukkoliikennekäytävä, johon sisältyy Tuomiokirkkosillan remontti. Kaava-alueista mainitaan Karhunaukio, Pihlajaniemi, Vaasanpuisto, Harkkionmäki ja Särkilahti. (s. 46–47)','Lisäksi yhtiömuotoisia tilahankkeita on noin 454,4 milj. € ja pitkiä vuokrakohteita noin 137,1 milj. €. Ne eivät ole kaupungin omassa investointiosassa, vaan niiden kustannus maksetaan vuokrina. (s. 47)'],
     src:'Lähde: '+TA+'.' },
   cards:[
    { id:'i1', t:'Lykkää isot tilahankkeet, joiden toteutustapaa ei ole päätetty, vuoden 2030 yli', y:[0,0,0,0], inv:[8,59,115.75,120.6], conf:1, src:'ta', hit:'lapset',
      talous:'Talousarviossa on rivi "Suunnitellut hankkeet > 3 M€ (toteutusmuotoa ei ole päätetty)": 8,0 milj. € (2027), 59,0 (2028), 115,75 (2029) ja 120,6 milj. € (2030). Yhteensä 303,35 milj. €. Lykkäys pienentää lainanottoa saman verran. Tulos paranee vain korkojen kautta, koska poistot alkavat vasta, kun rakennus valmistuu. Pelin laskelma käyttää talousarvion 3,0 %:n korko-oletusta.',
      ihmiset:'Rivillä on tilahankkeita, eli kouluja, päiväkoteja ja muita palvelutiloja. Talousarvion mukaan asukasmäärä kasvaa 212 481:stä (2026) 224 897:ään (2030). Jos tiloja ei rakenneta, kasvava asukasmäärä on palveltava nykyisissä tai vuokratiloissa.',
      aika:'Lykkäys ei poista tarvetta. Rakennus valmistuu myöhemmin, ja sen hinta voi nousta tai laskea. Velka siirtyy vuoden 2030 jälkeiseen aikaan, jota peli ei tältä osin laske.',
      laki:'Kunnan on järjestettävä esimerkiksi perusopetus (perusopetuslaki 628/1998) ja varhaiskasvatus (varhaiskasvatuslaki 540/2018). Laki ei määrää, omistaako kunta tilat itse vai vuokraako ne.',
      esim:'Raisio linjasi talousarviokehyksessään 2027, että investoinnit tehdään ilman uutta velkaantumista ja lainamäärän kasvu taittuu vuodesta 2030 alkaen. (Raision kaupunki, talousarviokehys 2027, 22.4.2026)',
      lahde:TA+', s. 86 (Tilainvestoinnit, Kh/Tilaomaisuus 1603).' },
    { id:'i2', t:'Karsi neljännes infran hankekokonaisuuksista vuosina 2027–2028', y:[0,0,0,0], inv:[31.04,27.21,0,0], conf:2, src:'calc', hit:'tuleva',
      talous:'Hankekokonaisuuksiin on varattu 124,17 milj. € (2027) ja 108,86 milj. € (2028). Neljännes niistä on 31,0 ja 27,2 milj. €. Neljännes on pelin oma valinta; kaupunki ei ole esittänyt tällaista leikkausta.',
      ihmiset:'Hankekokonaisuudet ovat isoja kokonaisuuksia, kuten Kupittaan Tiedepuisto ja joukkoliikennekäytävä. Leikkaus viivästyttää niitä.',
      aika:'Jos uusien alueiden kunnallistekniikka viivästyy, myös tontinmyynti, asuntorakentaminen ja niistä tulevat verotulot voivat viivästyä. Tätä vaikutusta ei ole laskettu, joten se on epävarma.',
      laki:'Osa hankkeista on sidottu sopimuksiin, kuten MAL-hankkeena mainittu joukkoliikennekäytävä. Sopimusten ehdot pitää tarkistaa ennen leikkausta.',
      lahde:TA+', s. 86 (Infrainvestoinnit). Neljänneksen leikkaus on pelin laskelma.' },
    { id:'i3', t:'Puolita korjausvelkaa alentavat infrainvestoinnit', group:'korj', y:[0,0,0,0], inv:[9.26,8.25,9.65,9.70], conf:2, src:'calc', hit:'kaikki',
      talous:'Korjausvelkaa alentaviin infrainvestointeihin on varattu 18,5 milj. € (2027), 16,5 (2028), 19,3 (2029) ja 19,4 milj. € (2030). Puolet niistä on yhteensä 36,9 milj. €.',
      ihmiset:'Korjausvelka tarkoittaa katuja, siltoja ja muuta infraa, jonka kunto heikkenee. Se näkyy arjessa esimerkiksi katujen kunnossa.',
      aika:'Korjaamatta jätetty kohde voi tulla myöhemmin kalliimmaksi. Peli ei laske tätä, joten pitkän aikavälin vaikutus on epävarma.',
      lahde:TA+', s. 86 (Infrainvestoinnit, rivi Korjausvelkaa alentavat).' },
    { id:'i5', t:'Lisää korjausvelan vähentämiseen 10 milj. € vuodessa', group:'korj', y:[0,0,0,0], inv:[-10,-10,-10,-10], conf:1, src:'own', hit:'kaikki',
      talous:'Korjausvelkaa alentaviin infrainvestointeihin on varattu 18,5–19,4 milj. € vuodessa. Lisäys 10 milj. € on pelaajan valinta ja otetaan velaksi.',
      ihmiset:'Kadut, sillat ja muu infra kunnostuvat nopeammin.',
      aika:'Peli ei laske, paljonko myöhempiä korjauksia tämä säästää. Hyöty on epävarma ja tulee vasta pitkällä aikavälillä.',
      lahde:TA+', s. 86. Lisäyksen suuruus on pelaajan valinta.' },
    { id:'i4', t:'Myy kaupungin maata enemmän: luovutustulot 20 milj. € vuodessa 10 milj. euron sijaan', y:[0,0,0,0], inv:[0,10,10,10], conf:3, src:'calc', hit:'tuleva',
      talous:'Talousarviossa maan ja muun omaisuuden luovutustuloiksi arvioidaan 41 milj. € (2027) ja 10 milj. € vuodessa 2028–2030. Kaksinkertaistus on pelin oletus. Peli laskee vain velan pienenemisen. Myyntivoitto voisi parantaa myös tulosta, mutta sen osuutta ei tiedetä.',
      ihmiset:'Tontit menevät rakentajille ja yrityksille. Jos maa myydään vuokraamisen sijaan, kaupunki menettää tulevat maanvuokrat.',
      aika:'Myyntitulo tulee kerran. Se riippuu kysynnästä ja kaavoituksesta, joten arvio on epävarma.',
      lahde:TA+', s. 44–45 (rahoituslaskelma, Pysyvien vastaavien hyödykkeiden luovutustulot). Kaksinkertaistus on pelin oletus.' }
   ] },
 { id:'lnp', name:'Varhaiskasvatus ja koulut', kind:'Palvelut',
   lede:'Lasten ja nuorten palvelut ovat kaupungin suurin menoerä: varhaiskasvatus, perusopetus, lukiot, ammatillinen koulutus ja nuorisotyö. Kasvava kaupunki tarvitsee lisää paikkoja.',
   scale:{ v:458.2, of:919.4, txt:'Lasten ja nuorten palveluiden toimintamenot 2027: 458 milj. € eli noin puolet kaupungin toimintamenoista (919 milj. €). Luku sisältää lautakunnan sisäiset erät, joten osuus on suuntaa antava.' },
   info:{ title:'Mitä rahalla saadaan (tilinpäätös 2025)', lead:'Talousarvion tunnusluvut vuodelta 2025:',
     facts:['Varhaiskasvatus: 4 809 laskennallista lasta, ulkoiset toimintakulut 15 410 € lasta kohden.','Perusopetus: 14 769 oppilasta, 6 640 € oppilasta kohden (omat koulut).','Lukiokoulutus: 3 729 opiskelijaa, 5 860 € opiskelijaa kohden (päivälukiot).','Ammatillinen koulutus: 4 510 opiskelijatyövuotta, toimintakate 11 630 € opiskelijavuotta kohden.','Kansainvälinen päiväkoti avattiin elokuussa 2026, ja Taito-kampus valmistuu elokuussa 2028.'],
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
      esim:'Tampere tavoittelee talouden tasapaino-ohjelmallaan 37 milj. euron pysyviä säästöjä vuodelle 2026, noin 60 % neljän vuoden tavoitteesta. (Yle)',
      lahde:TA+', s. 106 (lautakunnan käyttötalous). Prosentin laskelma on pelin oma.' },
    { id:'b4', t:'Tehostusvaatimus: lasten ja nuorten palveluiden menot −3 %', group:'lnpmeno', y:[13.74,13.74,13.74,13.74], conf:3, src:'calc', hit:'lapset',
      talous:'Kolme prosenttia 458,2 milj. euron toimintamenoista on 13,7 milj. € vuodessa.',
      ihmiset:'Näin suuri säästö edellyttäisi todennäköisesti palveluverkon tai henkilöstön muutoksia samaan aikaan, kun lapsimäärä kasvaa.',
      aika:'Epävarma arvio: mitä suurempi leikkaus, sitä todennäköisemmin osa kustannuksista siirtyy muualle, esimerkiksi erityisen tuen tarpeena.',
      laki:'Lakisääteiset vähimmäistasot (henkilöstömitoitus, oppilaan oikeus tukeen) rajaavat leikkausta.',
      lahde:TA+', s. 106. Prosentin laskelma on pelin oma.' },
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
     facts:['Työttömiä työnhakijoita 15 060 (2025) ja 15 995 (2026). Arvio 2027: 15 835.','Pitkäaikaistyöttömiä 5 605 (2025) ja 7 064 (2026), eli 26 % enemmän. Arvio 2027: 6 923.','Nuoria työttömiä 1 888 (2025) ja 2 180 (2026).','Talousarvion mukaan kunnilla on merkittävä rahoitusvastuu, ja työllisyyden heikkeneminen on kasvattanut kuntien menoja. Pitkäaikaistyöttömyys nimetään vuoden 2027 suureksi haasteeksi.'],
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
    { id:'c3', t:'Lisää pitkäaikaistyöttömien palveluihin 2 milj. € vuodessa', group:'tyomeno', y:[-2,-2,-2,-2], conf:1, src:'own', hit:'tyo',
      talous:'Lisäys on pelaajan valinta. Vertailun vuoksi elinvoiman työllisyyspalveluiden toimintakate on 10,8 milj. € vuonna 2027.',
      ihmiset:'Pitkäaikaistyöttömiä oli 7 064 vuonna 2026, mikä on 1 459 enemmän kuin vuotta aiemmin.',
      aika:'Mahdollinen hyöty tulee viiveellä: työllistynyt maksaa veroja, ja kaupungin osuus työttömyyden kustannuksista pienenee. Peli ei laske tätä, koska kaupungilta ei ole arviota.',
      lahde:TA+', s. 71 ja 76. Lisäyksen suuruus on pelaajan valinta.' }
   ] },
 { id:'vero', name:'Kunnallisvero', kind:'Tulot',
   lede:'Kunnallisvero eli kunnan tulovero on kaupungin suurin yksittäinen tulo. Turun veroprosentti on 7,1, eikä sitä ole tarkoitus muuttaa vuonna 2027.',
   scale:{ v:354.9, of:953.5, txt:'Kunnan tulovero 2027: 354,9 milj. € eli 37 % kaupungin tuloista ilman lainanottoa (953,5 milj. €).' },
   info:{ title:'Verot ja vertailu', lead:'Talousarvion veroprosentit vuodelle 2027 (s. 40) ja vertailu naapureihin:',
     facts:['Tuloveroprosentti 7,1 (2026 ja 2027). Kiinteistöveroprosentit: yleinen 1,30, vakituinen asuinrakennus 0,45, rakentamaton rakennuspaikka 4,00.','Verotulot 2027: tulovero 354,9, osuus yhteisöverosta 103,6 ja kiinteistövero 81,5 milj. €.','Naantali pitää tuloveroprosenttinsa 6,4:ssä vuonna 2027 (kaupungin tiedote 22.10.2026). Helsinki pitää omansa 5,3:ssa (pormestarin tiedotustilaisuus 19.10.2026).','Prosentit eivät ole suoraan vertailukelpoisia, koska kuntien tehtävät ja valtionosuudet eroavat.'],
     src:'Lähde: '+TA+', s. 40 ja 44.' },
   cards:[
    { id:'v0', slide:'ktax', pos:0, sl:'Selvä kevennys: 6,60 %', d:-0.5, conf:2, src:'calc', hit:'kaikki' },
    { id:'v1', slide:'ktax', pos:1, sl:'Pieni kevennys: 6,85 %', d:-0.25, conf:2, src:'calc', hit:'kaikki' },
    { id:'v3', slide:'ktax', pos:3, sl:'Pieni korotus: 7,35 %', d:0.25, conf:2, src:'calc', hit:'kaikki' },
    { id:'v4', slide:'ktax', pos:4, sl:'Korotus: 7,60 %', d:0.5, conf:2, src:'calc', hit:'kaikki' },
    { id:'v5', slide:'ktax', pos:5, sl:'Iso korotus: 8,10 %', d:1.0, conf:2, src:'calc', hit:'kaikki' }
   ] }
];

// Veroprosentin kortit: tekstit muodostetaan muutoksesta d (prosenttiyksikköä).
const TAXBASE = { rate:7.1, yield:[354.913,371.621,390.087,401.790] }; // kunnan tulovero 2027–2030, s. 44
TOPICS.find(t=>t.id==='vero').cards.forEach(c=>{
  const k=c.d/TAXBASE.rate; c.y=TAXBASE.yield.map(v=>Math.round(v*k*100)/100); c.pay=c.d;
  const up=c.d>0, a=Math.abs(c.d).toString().replace('.',','), e=(TAXBASE.yield[0]/TAXBASE.rate*Math.abs(c.d)).toFixed(1).replace('.',',');
  c.t=(up?'Nosta':'Laske')+' tuloveroprosenttia '+a+' prosenttiyksikköä';
  c.talous='Turun tulovero tuottaa 354,9 milj. € vuonna 2027 veroprosentilla 7,1. Yksi prosenttiyksikkö vastaa siis noin 50 milj. euroa, ja '+a+' prosenttiyksikköä noin '+e+' milj. euroa. Vuosina 2028–2030 summa kasvaa veropohjan mukana. Laskelma on staattinen: se olettaa, ettei veroprosentti vaikuta muuttoliikkeeseen tai tuloihin.';
  c.ihmiset=up?'Korotus osuu kaikkiin, joilla on ansio- tai eläketuloa, samassa suhteessa verotettavaan tuloon. Kunnallisverossa ei ole progressiota, mutta vähennykset keventävät pienituloisten veroa.':'Kevennys hyödyttää kaikkia, joilla on ansio- tai eläketuloa, samassa suhteessa verotettavaan tuloon. Euroissa eniten hyötyvät suurituloiset.';
  c.aika='Muutos on pysyvä, kunnes valtuusto muuttaa prosenttia uudelleen. Vaikutusta asukkaiden ja yritysten sijoittumiseen seudulla ei ole arvioitu, joten se on epävarma.';
  c.laki='Kunnalla on perustuslain 121 §:n mukaan verotusoikeus. Valtuusto päättää veroprosentista vuosittain, ja se on ilmoitettava Verohallinnolle marraskuun puoliväliin mennessä. Vuoden 2027 prosentti on siis jo päätetty: muutos tulisi voimaan aikaisintaan vuonna 2028. Peli laskee sen yksinkertaisuuden vuoksi vuodesta 2027.';
  c.esim='Naantali pitää veroprosenttinsa 6,4:ssä ja Helsinki 5,3:ssa vuonna 2027. Kuntien tehtävät ja valtionosuudet eroavat, joten prosentit eivät ole suoraan vertailukelpoisia.';
  c.lahde=TA+', s. 40 ja 44 (verotulot). Prosenttiyksikön tuotto on pelin laskelma: tulovero jaettuna veroprosentilla.';
});
// Huom. veroprosenttimuutos 2027: korjataan alkamaan 2028, koska vuoden 2027 prosentti on jo ilmoitettu.
TOPICS.find(t=>t.id==='vero').cards.forEach(c=>{ c.y[0]=0; });

const SLIDES = { ktax:{ title:'Tuloveroprosentti', lead:'Valitse taso. Vasemmalla kevennykset, oikealla korotukset. Muutos tulee voimaan vuodesta 2028, koska vuoden 2027 prosentti on jo päätetty.', lo:'Kevennä', hi:'Nosta', zero:'Ennallaan: 7,10 %', zeroTxt:'Tuloveroprosentti pysyy 7,1:ssä, kuten talousarviossa.', n:6 } };
const PAYS = [2000,3000,4000,6000];

const HITS = { lapset:['Lapset, nuoret ja perheet','#3f8f8a'], tyo:['Työttömät ja työnhakijat','#6d5a9c'], kaikki:['Kaikki asukkaat','#1f4fa3'], tuleva:['Tulevat asukkaat ja rakentaminen','#b3401c'] };

// Päällekkäisyydet: cut = milj. € 2030, joka vähennetään, kun molemmat valittu (vain jos perusteltavissa).
const OVERLAPS = [
 { a:'i2', b:'i4', cut:0, txt:'Jos uusien alueiden kunnallistekniikkaa karsitaan, myytäviä tontteja on vähemmän. Lisämyynti voi silloin jäädä toteutumatta. Peli ei vähennä summaa, koska riippuvuutta ei ole laskettu.' },
 { a:'b1', b:'b3', cut:0, txt:'Molemmat leikkaavat samoja perusopetuksen menoja. Jos ryhmäkokoraha perutaan, tehostusvaatimus kohdistuu jo valmiiksi pienempään budjettiin.' },
 { a:'b1', b:'b4', cut:0, txt:'Molemmat leikkaavat samoja perusopetuksen menoja. Jos ryhmäkokoraha perutaan, tehostusvaatimus kohdistuu jo valmiiksi pienempään budjettiin.' },
 { a:'b2', b:'b4', cut:0, txt:'Oppikirjalisäys on osa samoja menoja, joihin tehostusvaatimus kohdistuu.' },
 { a:'c1', b:'c2', cut:0, txt:'Miljoonan euron lisäys on osa samoja työllisyysmenoja. Jos molemmat valitaan, leikkaukset osuvat samaan palveluun kahdesti.' },
 { a:'i1', b:'b5', cut:0, txt:'Lisäät lasten ja nuorten palveluihin rahaa mutta lykkäät tilahankkeita. Lisähenkilöstö tarvitsee tilat, joten tarkista, mihin raha käytännössä menee.' }
];

const ADVISORS = [
 { id:'kam', name:'Kamreeri', role:'Laskee, riittääkö', line:'Velkajarrulinja', color:'#6d5a9c',
   pitch:'Ensin velka kuriin: lykätään avoimet tilahankkeet, puolitetaan korjausinvestoinnit ja pieni veronkorotus päälle. Palveluihin vain maltillinen tehostus.',
   picks:['i1','i3','b3','c2','v3'] },
 { id:'rak', name:'Työmaapäällikkö', role:'Rakentaa kasvua', line:'Kasvulinja', color:'#b3401c',
   pitch:'Kasvava kaupunki tarvitsee rakentamista. Investoinnit pidetään, maata myydään enemmän ja korjausvelkaa puretaan. Lasku maksetaan veronkorotuksella.',
   picks:['i4','i5','c3','v4'] },
 { id:'ope', name:'Luokanopettaja', role:'Kertoo, missä leikkaus näkyy', line:'Palvelulinja', color:'#3f8f8a',
   pitch:'Kouluihin ja päiväkoteihin ei kosketa, vaan niihin lisätään. Säästö haetaan isoista hankkeista ja veroista.',
   picks:['i2','b5','c3','v4'] },
 { id:'opi', name:'Opiskelija', role:'Muistuttaa, kuka maksaa velan', line:'Sukupolvilinja', color:'#1f4fa3',
   pitch:'Velka on minun laskuni vuonna 2040. Investointeja karsitaan, maata myydään ja veroa nostetaan vähän. Kouluista ei leikata.',
   picks:['i1','i2','i4','c1','v3'] }
];

const SCENES = {
 inv:{ icon:'crane', stamp:'Kaupungintalo · maanantai klo 7.45', title:'Nosturi\u00ADlaskenta', text:'Lasket työhuoneen ikkunasta yksitoista nosturia. Talousjohtaja katsoo samasta ikkunasta ja laskee jotain aivan muuta.' },
 lnp:{ icon:'bag', stamp:'Koulun piha · tiistai klo 9.30', title:'Välitunti', text:'Ekaluokkalainen kysyy, onko pormestari sama asia kuin kuningas. Ei ole, vastaat. Kuninkaan ei tarvitse tehdä talousarviota.' },
 tyo:{ icon:'ferry', stamp:'Föri · keskiviikko klo 15.20', title:'Joen yli', text:'Föri vie Aurajoen yli ilmaiseksi ja perille pääsee parissa minuutissa. Uuteen työpaikkaan pääseminen vie yleensä hieman pidempään.' },
 vero:{ icon:'cup', stamp:'Kauppatori · torstai klo 12.00', title:'Torikahvi', text:'Kahvikojun myyjä kysyy, nouseeko vero. Lupaat vastata heti, kun olet laskenut. Korvapuusti ehtii jäähtyä.' },
 hext:{ icon:'phone', stamp:'Kotona · tiistai klo 6.10', title:'Mitä ihmettä?', text:'Aamun uutisotsikossa lukee taantuma. Verotuloennusteesta katoaa kahden vuoden kasvu ennen kuin kahvi on keitetty.' },
 hbad:{ icon:'slides', stamp:'Valtuustosali · maanantai klo 18.00', title:'Kaikki saavat kaiken', text:'Veroa lasketaan, palveluja lisätään ja jokainen hanke tehdään. Joku kysyy, millä tämä maksetaan. Kasvulla, vastaat. Salissa on hetken hyvin hiljaista.' },
 call:{ icon:'phone', stamp:'Kaupungintalo · perjantai klo 16.55', title:'Puhelin soi', text:'Pankki soittaa. Se kysyy aina samaa: paljonko ja mihin mennessä.' }
};

// Kauhuskenaariot: pelin omia havainnollistuksia, eivät ennusteita.
const HORRORS = {
 ext:{ name:'Taantuma iskee', kind:'Ulkoinen sokki', scene:'hext', opt:{ shock:{years:[2028,2029], d:-0.03}, rAdd:0.015 },
   text:'Pelin oletus: vuosina 2028 ja 2029 verotulot ja valtionosuudet kasvavat 3 prosenttiyksikköä talousarvion oletusta hitaammin, eikä menetys palaudu. Samalla korkotaso nousee 1,5 prosenttiyksikköä. Sinä et tehnyt mitään väärin.',
   ex:['Kuntien yhteenlaskettu vuosikate heikkeni vuonna 2025 noin 370 milj. eurolla. Talousarvion mukaan erityisesti työllisyyden heikkeneminen on kasvattanut kuntien menoja. (Talousarvio, s. 28 ja 39)','Turun pitkäaikaistyöttömien määrä kasvoi vuodessa 26 %. (Talousarvio, s. 71)'],
   lesson:'Velka tekee taloudesta herkän korolle. Katso, paljonko valintasi muuttavat käyrää tässä maailmassa.' },
 bad:{ name:'Kaikki saavat kaiken', kind:'Omat päätökset', scene:'hbad', opt:{ extra:45, rAdd:0.01 },
   text:'Pelin oletus: kaupunki päättää vuodesta 2028 alkaen 45 milj. euron vuotuisista lisämenoista ja veronkevennyksistä ilman rahoitusta. Se on suunnilleen puolen prosenttiyksikön veronalennus ja 20 milj. euron palvelulisäys. Lainanantajat vaativat prosenttiyksikön korkeampaa korkoa. Tämä ei ole huonoa onnea.',
   ex:['Pormestariohjelmassa on sovittu menettelystä yllättävässä negatiivisessa poikkeustilanteessa: se käynnistyy, jos vuosikate painuu negatiiviseksi tai kertyneet ylijäämät laskevat alle 100 milj. euron. (Talousarvio, s. 39)','Kuntalain (410/2015) mukaan taseeseen kertynyt alijäämä on katettava neljän vuoden kuluessa. Turun taseessa oli ylijäämää 269,5 milj. € vuoden 2025 lopussa. (Tilinpäätös 2025)'],
   lesson:'Turulla on vielä taseessa ylijäämää, mutta suunnitelma kuluttaa sitä joka vuosi. Puskuri loppuu nopeammin kuin velka.' }
};
