/* Käyttöliittymän käännökset (erä 1). Avain on suomenkielinen teksti, arvo [sv, en].
   Sisältökäännökset (kortit, aiheet, apurit) ovat tiedostossa i18n-content.js ja täydentyvät erässä 2. */
const L_UI = {
 'Avoin lähdekoodi: ohjelmakoodi MIT-lisenssillä, tekstit ja kuvat CC BY 4.0 -lisenssillä. Peliä saa käyttää, upottaa ja kehittää vapaasti, kun lähde mainitaan. Kävijälaskuri tallentaa vain avauskertojen määrän päivittäin, ei evästeitä eikä henkilötietoja.':['Öppen källkod: programkoden under MIT-licens, texter och bilder under CC BY 4.0. Spelet får användas, bäddas in och vidareutvecklas fritt om källan anges. Besöksräknaren sparar bara antalet besök per dag, inga kakor och inga personuppgifter.','Open source: the code is under the MIT licence, texts and images under CC BY 4.0. You may use, embed and develop the game freely as long as you credit the source. The visitor counter only stores the number of visits per day: no cookies, no personal data.'],
 'Lähdekoodi, upotusohje ja laskentamenetelmät GitHubissa':['Källkod, inbäddningsinstruktioner och beräkningsmetoder på GitHub','Source code, embed instructions and calculation methods on GitHub'],
 'Kulttuuri, liikunta ja tapahtumat':['Kultur, idrott och evenemang','Culture, sport and events'],'Föli, kadut ja pysäköinti':['Föli, gator och parkering','Föli buses, streets and parking'],'Konserni ja omaisuus':['Koncernen och egendom','Group companies and property'],'Verot':['Skatter','Taxes'],
 'Turku ja muut suuret kaupungit':['Åbo och de andra stora städerna','Turku and the other big cities'],'Kasvu jatkuu: väestö 2045':['Tillväxten fortsätter: befolkningen 2045','Growth continues: population in 2045'],'Vuosikello: milloin päätetään':['Årshjulet: när besluten fattas','The annual cycle: when decisions are made'],
 'Kaupunki':['Stad','City'],'Investoinnit':['Investeringar','Investment'],'Tulos':['Resultat','Result'],'Väestö':['Befolkning','Population'],'Tulovero':['Inkomstskatt','Income tax'],'€/as 2025':['€/inv. 2025','€/resident 2025'],'milj. € 2025':['mn € 2025','€m 2025'],'Investoinnit 2025, €/as':['Investeringar 2025, €/inv.','Investment 2025, €/resident'],'Tulos 2025, milj. €':['Resultat 2025, mn €','Result 2025, €m'],'Väestön kasvu 2025':['Befolkningstillväxt 2025','Population growth 2025'],'Tulovero 2027':['Inkomstskatt 2027','Income tax 2027'],'Kuntien keskiarvo':['Kommunernas medeltal','Municipal average'],
 'Turun väestöennuste 2045':['Åbos befolkningsprognos 2045','Turku population forecast 2045'],'Hidastuva kasvu':['Långsammare tillväxt','Slower growth'],'Perusura':['Basbana','Baseline'],'Kasvu-ura':['Tillväxtbana','High growth'],
 'Mitä valtuustossa sanottiin marraskuussa 2026':['Vad som sades i fullmäktige i november 2026','What was said in the council in November 2026'],
 'Turun aiempi keino':['Åbos tidigare åtgärd','Earlier Turku measure'],
 'Tavoite 2030':['Mål 2030','Target 2030'],
 'Ylijäämäpuskuri 2030':['Överskottsbuffert 2030','Surplus buffer 2030'],
 'Velka 2030':['Skuld 2030','Debt 2030'],
 'Näytä velkanäkymä':['Visa skuldvyn','Show debt view'],
 'Turun pormestari­simulaattori':['Åbo borgmästar­simulator','Turku Mayor Simulator'],
 'Pelin vaiheet':['Spelets steg','Game steps'],
 'Tilannekuva':['Lägesbild','Situation'],
 'Ennen kuin aloitat: tavoite ja lähtötilanne':['Innan du börjar: mål och utgångsläge','Before you start: target and starting point'],
 'Valitse ensin, kuinka paljon aiot parantaa kaupungin tulosta vuoteen 2030 mennessä. Sen alla näet, mihin rahat menevät, mistä ne tulevat ja mikä taloutta painaa.':['Välj först hur mycket du tänker förbättra stadens resultat fram till 2030. Nedanför ser du vart pengarna går, varifrån de kommer och vad som tynger ekonomin.','First choose how much you plan to improve the city’s result by 2030. Below you can see where the money goes, where it comes from and what weighs on the finances.'],
 'Säästöt 2030, M€':['Sparat, M€','Saved, €M'],'Puskuri 2030, M€':['Buffert, M€','Buffer, €M'],'Seuraukset':['Följder','Consequences'],'Sulje':['Stäng','Close'],'Mihin pyrit vuonna 2030?':['Vad siktar du på år 2030?','What are you aiming for in 2030?'],'Puolita alijäämä':['Halvera underskottet','Halve the deficit'],'Tasapaino':['Balans','Balance'],'Tasapaino ja puskuri':['Balans och buffert','Balance and a buffer'],'Valitse tavoite vuodelle 2030':['Välj mål för 2030','Choose a target for 2030'],
 'Tavoite vuodelle 2030':['Mål för 2030','Target for 2030'],
 'puolita alijäämä':['halvera underskottet','halve the deficit'],
 'alijäämä nollaan':['underskottet till noll','deficit to zero'],
 'ylijäämää 20 milj. €':['överskott 20 mn €','€20m surplus'],
 'Kaupungilla ei ole virallista euromääräistä sopeutustavoitetta. Taloussuunnitelman mukaan vuoden 2030 alijäämä on 50,7 milj. €, ja jokainen vuosi 2027–2030 on alijäämäinen. Tavoitteet ovat pelin tarjoamia vaihtoehtoja. Kaupunki käsittelee talouden kehystä, velkakattoa ja verolinjaa puolivälitarkastelussa keväällä 2027.':['Staden har inget officiellt anpassningsmål i euro. Enligt ekonomiplanen är underskottet 50,7 mn € år 2030, och varje år 2027–2030 visar underskott. Målen är alternativ som spelet erbjuder. Staden behandlar ramen, skuldtaket och skattelinjen i halvtidsöversynen våren 2027.','The city has no official savings target in euros. Under the financial plan the 2030 deficit is €50.7m, and every year from 2027 to 2030 is in deficit. The targets are options offered by the game. The city will review the budget frame, the debt ceiling and the tax line in the mid-term review in spring 2027.'],
 'Mihin rahat menevät 2027: 1 229 milj. €':['Vart pengarna går 2027: 1 229 mn €','Where the money goes in 2027: €1,229m'],
 'Mistä rahat tulevat 2027: 1 237 milj. €':['Varifrån pengarna kommer 2027: 1 237 mn €','Where the money comes from in 2027: €1,237m'],
 'Henkilöstömenot':['Personalutgifter','Staff costs'],'Palvelujen ostot':['Köp av tjänster','Purchased services'],'Avustukset':['Understöd','Grants'],'Vuokrat':['Hyror','Rents'],'Aineet ja muut':['Material och övrigt','Materials and other'],'Investoinnit':['Investeringar','Investments'],
 'Kunnan tulovero':['Kommunal inkomstskatt','Municipal income tax'],'Osuus yhteisöverosta':['Andel av samfundsskatten','Share of corporate tax'],'Kiinteistövero':['Fastighetsskatt','Property tax'],'Valtionosuudet':['Statsandelar','State grants'],'Maksut, vuokrat ja myynti':['Avgifter, hyror och försäljning','Fees, rents and sales'],'Rahoitustulot (netto)':['Finansiella intäkter (netto)','Financial income (net)'],'Uusi velka':['Ny skuld','New borrowing'],
 'Mikä kuuluu kaupungille ja mikä ei':['Vad som hör till staden och vad som inte gör det','What the city is responsible for, and what it is not'],
 'Suurin rakenteellinen paine: kasvu rakennetaan velaksi':['Det största strukturella trycket: tillväxten byggs med lånade pengar','The biggest structural pressure: growth is built on debt'],
 'Turku kasvaa nopeasti ja investoi sen mukaan. Tulorahoitus ei riitä, joten velka ja sen kulut kasvavat.':['Åbo växer snabbt och investerar därefter. Inkomstfinansieringen räcker inte, så skulden och dess kostnader växer.','Turku is growing fast and investing accordingly. Operating income is not enough, so debt and its costs grow.'],
 'Miten luvut luetaan':['Hur siffrorna ska läsas','How to read the numbers'],
 'Pikapeli: valitse vain tärkeät aiheet':['Snabbspel: välj bara de viktiga ämnena','Quick play: pick only the topics that matter'],
 'Aiheet, jotka jätät pois, pysyvät kaupungin nykyisen suunnitelman mukaisina.':['Ämnen som du lämnar bort förblir enligt stadens nuvarande plan.','Topics you leave out stay as the city currently plans.'],
 'Tai kokeile apurin valmista linjaa':['Eller pröva en rådgivares färdiga linje','Or try an adviser’s ready-made line'],
 'Neljä keksittyä apuria ehdottaa kukin yhden kokonaisuuden. Ne ovat lähtökohtia, eivät suosituksia, ja voit muokata niitä vapaasti.':['Fyra påhittade rådgivare föreslår var sin helhet. De är utgångspunkter, inte rekommendationer, och du kan ändra dem fritt.','Four fictional advisers each suggest one package. They are starting points, not recommendations, and you can change them freely.'],
 'Kokeile tätä linjaa':['Pröva den här linjen','Try this line'],
 'Näytä välikohtaukset':['Visa mellanscener','Show cutscenes'],
 'Käy aiheet itse läpi':['Gå igenom ämnena själv','Go through the topics yourself'],
 'Valitse':['Välj','Choose'],'Valittu · poista':['Vald · ta bort','Chosen · remove'],
 'Tarkastele seurauksia':['Granska följderna','Look at the consequences'],'Sulje tarkastelu':['Stäng granskningen','Close'],
 'Talous':['Ekonomi','Finances'],'Ihmiset':['Människor','People'],'Aikajänne':['Tidsperspektiv','Time span'],'Laki ja sopimukset':['Lagar och avtal','Law and agreements'],'Muualla':['På annat håll','Elsewhere'],'Lähde':['Källa','Source'],
 'Varma luku':['Säker siffra','Firm figure'],'Staattinen arvio':['Statisk bedömning','Static estimate'],'Epävarma arvio':['Osäker bedömning','Uncertain estimate'],'Oma valinta':['Eget val','Own choice'],
 'Kaupungin luku':['Stadens siffra','City figure'],'Pelin laskelma':['Spelets beräkning','Game’s calculation'],'Pelaajan valinta':['Spelarens val','Player’s choice'],
 'Vaihtoehto: vain yksi voidaan valita':['Alternativ: bara ett kan väljas','Alternative: only one can be chosen'],
 'Edellinen':['Föregående','Previous'],'Seuraava':['Nästa','Next'],'Katso velka ja yhteenveto':['Se skulden och sammanfattningen','See debt and summary'],
 'Velka ja yhteenveto':['Skuld och sammanfattning','Debt and summary'],
 'Vuoden 2030 tavoite täyttyy':['Målet för 2030 uppfylls','The 2030 target is met'],
 'Lainakanta asukasta kohden 2026–2036':['Lånestock per invånare 2026–2036','Debt per resident 2026–2036'],
 'Sinun linjasi':['Din linje','Your line'],'Kaupungin suunnitelma':['Stadens plan','City’s plan'],'Epävarmuuden haarukka':['Osäkerhetsintervall','Uncertainty range'],'Sama linja ilman kauhuskenaariota':['Samma linje utan skräckscenario','Same line without the horror scenario'],
 'Tilikauden tulos 2030':['Räkenskapsperiodens resultat 2030','Result for 2030'],'Lainakanta 2030':['Lånestock 2030','Debt 2030'],'Kertynyt ylijäämä 2030':['Ackumulerat överskott 2030','Accumulated surplus 2030'],'Velkakatto 2029':['Skuldtak 2029','Debt ceiling 2029'],'Toimintakatteen kasvu 2026–2029':['Verksamhetsbidragets tillväxt 2026–2029','Net operating cost growth 2026–2029'],'Lainakanta 2036':['Lånestock 2036','Debt 2036'],
 'Miten mittarit lasketaan':['Hur mätarna beräknas','How the indicators are calculated'],
 'Verotulojen ja valtionosuuksien kasvu':['Tillväxt i skatteintäkter och statsandelar','Growth in tax revenue and state grants'],'Korkotaso':['Räntenivå','Interest rate'],
 'Mitä ihmettä täällä tapahtuu?':['Vad i hela friden händer här?','What on earth is going on here?'],
 'Kaksi kauhuskenaariota samalle linjalle. Toinen tulee ulkoa, toinen tehdään itse.':['Två skräckscenarier för samma linje. Det ena kommer utifrån, det andra skapar man själv.','Two horror scenarios for the same line. One comes from outside, the other is self-inflicted.'],
 'Taantuma iskee':['Recessionen slår till','Recession hits'],'Ulkoinen sokki':['Extern chock','External shock'],'Kaikki saavat kaiken':['Alla får allt','Everyone gets everything'],'Omat päätökset':['Egna beslut','Own decisions'],
 'Palaa tavalliseen maailmaan':['Tillbaka till den vanliga världen','Back to the normal world'],
 'Kuinka varmalla pohjalla linjasi on':['Hur säker grund din linje står på','How solid your line is'],
 'Kehen valintasi osuvat':['Vem dina val träffar','Who your choices affect'],
 'Lapset, nuoret ja perheet':['Barn, unga och familjer','Children, young people and families'],'Työttömät ja työnhakijat':['Arbetslösa och arbetssökande','Unemployed and jobseekers'],'Kaikki asukkaat':['Alla invånare','All residents'],'Tulevat asukkaat ja rakentaminen':['Framtida invånare och byggande','Future residents and construction'],
 'Päätöksesi':['Dina beslut','Your decisions'],'Toimi, milj. €':['Åtgärd, mn €','Measure, €m'],'Tulos 2030':['Resultat 2030','Result 2030'],'Yhteensä':['Totalt','Total'],
 'Minun valintani Turun pormestarina':['Mina val som borgmästare i Åbo','My choices as Mayor of Turku'],
 'Tallenna valintasi jaettavaksi: kuva sopii viestiin tai someen, koko raportissa ovat mukana perustelut ja lähteet.':['Spara dina val för att dela dem: bilden passar i ett meddelande eller sociala medier, den fullständiga rapporten innehåller motiveringar och källor.','Save your choices to share: the image fits a message or social media, and the full report includes reasoning and sources.'],
 'Nimi raporttiin (ei pakollinen)':['Namn i rapporten (frivilligt)','Name for the report (optional)'],
 'Lataa kuva jaettavaksi':['Ladda ner bild att dela','Download image to share'],'Lataa koko raportti':['Ladda ner hela rapporten','Download full report'],'Kopioi tekstinä':['Kopiera som text','Copy as text'],
 'Mitä laskuri ei huomioi.':['Vad räknaren inte beaktar.','What the calculator leaves out.'],
 'Aloita alusta':['Börja om','Start over'],'Jatka':['Fortsätt','Continue'],'Lähteet':['Källor','Sources'],
 'Peli ei ole Turun kaupungin tuottama eikä ota kantaa siihen, mitä pitäisi valita. Apurit ovat keksittyjä hahmoja.':['Spelet är inte producerat av Åbo stad och tar inte ställning till vad man borde välja. Rådgivarna är påhittade figurer.','The game is not produced by the City of Turku and takes no position on what should be chosen. The advisers are fictional characters.'],
 'Kevennä':['Sänk','Lower'],'Nosta':['Höj','Raise'],'Tuloveroprosentti':['Inkomstskattesats','Income tax rate'],'Ennallaan: 7,10 %':['Oförändrad: 7,10 %','Unchanged: 7.10%'],
 'Selvä kevennys: 6,60 %':['Tydlig sänkning: 6,60 %','Clear cut: 6.60%'],'Pieni kevennys: 6,85 %':['Liten sänkning: 6,85 %','Small cut: 6.85%'],'Pieni korotus: 7,35 %':['Liten höjning: 7,35 %','Small rise: 7.35%'],'Korotus: 7,60 %':['Höjning: 7,60 %','Rise: 7.60%'],'Iso korotus: 8,10 %':['Stor höjning: 8,10 %','Big rise: 8.10%'],
 'Bruttopalkka':['Bruttolön','Gross pay'],
 'Kattaa':['Täcker','Covers'],'Kasvattaa tarvetta':['Ökar behovet','Increases the need'],
 'Ei vielä säästöjä tai lisätuloja.':['Inga besparingar eller merinkomster ännu.','No savings or extra revenue yet.'],'Ei vielä valintoja.':['Inga val ännu.','No choices yet.'],
 'Investoinnit ja velka':['Investeringar och skuld','Investments and debt'],'Varhaiskasvatus ja koulut':['Småbarnspedagogik och skolor','Early education and schools'],'Työllisyys':['Sysselsättning','Employment'],'Kunnallisvero':['Kommunalskatt','Municipal tax'],
 'Palvelut':['Tjänster','Services'],'Tulot':['Intäkter','Revenue'],
 'Kamreeri':['Kamreraren','The Accountant'],'Laskee, riittääkö':['Räknar om det räcker','Checks whether it adds up'],'Työmaapäällikkö':['Arbetsplatschefen','The Site Manager'],'Rakentaa kasvua':['Bygger tillväxt','Builds growth'],'Luokanopettaja':['Klassläraren','The Teacher'],'Kertoo, missä leikkaus näkyy':['Berättar var nedskärningen syns','Says where the cut shows'],'Opiskelija':['Studeranden','The Student'],'Muistuttaa, kuka maksaa velan':['Påminner om vem som betalar skulden','Reminds who pays the debt'],
 'Velkajarrulinja':['Skuldbromslinjen','Debt brake line'],'Kasvulinja':['Tillväxtlinjen','Growth line'],'Palvelulinja':['Tjänstelinjen','Services line'],'Sukupolvilinja':['Generationslinjen','Generations line']
};
const L_RULES = [
 [/^(\d+) \/ (\d+)$/, '$1 / $2', '$1 / $2'],
 [/^Aihe (\d+)\/(\d+) · (.+)$/, 'Ämne $1/$2 · {3}', 'Topic $1/$2 · {3}'],
 [/^Edellinen: (.+)$/, 'Föregående: {1}', 'Previous: {1}'],
 [/^Seuraava: (.+)$/, 'Nästa: {1}', 'Next: {1}'],
 [/^\. (.+)$/, '. {1}', '. {1}'],
 [/^Valintasi parantavat vuoden 2030 tulosta (.+), kun tavoite on (.+)\. Tulos on silloin (.+) \(suunnitelmassa (.+)\)\. Luku on laskettu talousarvion kasvu- ja korko-oletuksilla; säätimet muuttavat alla olevia mittareita\.$/, 'Dina val förbättrar resultatet för 2030 med $1, när målet är $2. Resultatet blir då $3 (i planen $4). Förbättringen är beräknad med budgetens tillväxt- och ränteantaganden; reglagen ändrar mätarna nedan.', 'Your choices improve the 2030 result by $1, against a target of $2. The result is then $3 (plan: $4). The improvement uses the budget’s growth and interest assumptions; the sliders change the indicators below.'],
 [/^: (.+)$/, ': {1}', ': {1}'],
 [/^Linja muuttaa vuoden 2030 tulosta (.+), kun tavoite on (.+)\.$/, 'Linjen ändrar resultatet för 2030 med $1, när målet är $2.', 'The line changes the 2030 result by $1, against a target of $2.'],
 [/^Linja muuttaa vuoden 2030 tulosta (.+)\.$/, 'Linjen ändrar resultatet för 2030 med $1.', 'The line changes the 2030 result by $1.'],
 [/^Tilikauden tulos 2030: (.+)$/, 'Resultat 2030: $1', 'Result for 2030: $1'],
 [/^Tuloksen parannus 2030: (.+) \(ei tavoitetta\)$/, 'Resultatförbättring 2030: $1 (inget mål)', 'Result improvement 2030: $1 (no target)'],
 [/^Valintasi muuttavat vuoden 2030 tulosta (.+) talousarvion oletuksilla\. Tulos on silloin (.+) \(suunnitelmassa (.+)\)\.$/, 'Dina val ändrar resultatet för 2030 med $1 med budgetens antaganden. Resultatet blir då $2 (i planen $3).', 'Your choices change the 2030 result by $1 on the budget’s assumptions. The result is then $2 (plan: $3).'],
 [/^Valintasi muuttavat vuoden 2030 tulosta (.+) talousarvion oletuksilla\. Omilla oletuksillasi tulos on (.+) \(kaupungin suunnitelma samoilla oletuksilla (.+)\)\.$/, 'Dina val ändrar resultatet för 2030 med $1 med budgetens antaganden. Med dina antaganden blir resultatet $2 (stadens plan med samma antaganden $3).', 'Your choices change the 2030 result by $1 on the budget’s assumptions. On your assumptions the result is $2 (the city’s plan on the same assumptions: $3).'],
 [/^tulos 2030 (.+)$/, 'resultat 2030 $1', 'result 2030 $1'],
 [/^Tavoitteesta puuttuu (.+) omilla oletuksillasi$/, 'Det saknas $1 till målet med dina antaganden', '$1 short of the target with your assumptions'],
 [/^Vuoden 2030 tavoite täyttyy omilla oletuksillasi$/, 'Målet för 2030 nås med dina antaganden', 'The 2030 target is met with your assumptions'],
 [/^(\d+) % tavoitteesta$/, '$1 % av målet', '$1% of the target'],
 [/^Kasvattaa tarvetta (.+)$/, 'Ökar behovet med $1', 'Adds $1 to the gap'],
 [/^Säästää (.+)\/v$/, 'Sparar $1/år', 'Saves $1/yr'],
 [/^Maksaa (.+)\/v$/, 'Kostar $1/år', 'Costs $1/yr'],
 [/^(\d{4}): Säästää (.+)$/, '$1: sparar $2', '$1: saves $2'],
 [/^(\d{4}): Maksaa (.+)$/, '$1: kostar $2', '$1: costs $2'],
 [/^Säästää (.+) vuonna 2030$/, 'Sparar $1 år 2030', 'Saves $1 in 2030'],
 [/^Maksaa (.+) vuonna 2030$/, 'Kostar $1 år 2030', 'Costs $1 in 2030'],
 [/^Tuo (.+) vuonna 2030$/, 'Ger $1 år 2030', 'Brings in $1 in 2030'],
 [/^Vie tuloja (.+) vuonna 2030$/, 'Minskar intäkterna med $1 år 2030', 'Cuts revenue by $1 in 2030'],
 [/^Velkaa (.+) vähemmän 2030$/, '$1 mindre skuld 2030', '$1 less debt in 2030'],
 [/^Velkaa (.+) enemmän 2030$/, '$1 mer skuld 2030', '$1 more debt in 2030'],
 [/^tulos 2030 (.+) \(korot ja poistot, pelin laskelma\)$/, 'resultat 2030 $1 (räntor och avskrivningar, spelets beräkning)', 'result 2030 $1 (interest and depreciation, game’s calculation)'],
 [/^velka (.+) \(2030\)$/, 'skuld $1 (2030)', 'debt $1 (2030)'],
 [/^([+−]?[\d  ,]+ milj\. €) \(2030\)$/, '$1 (2030)', '$1 (2030)'],
 [/^haarukka (.+)–(.+)$/, 'intervall $1–$2', 'range $1–$2'],
 [/^Investointi: velka muuttuu heti, tulos poistojen kautta (\d+) vuoden ajan$/, 'Investering: skulden ändras direkt, resultatet via avskrivningar i $1 år', 'Investment: debt changes at once, the result through depreciation over $1 years'],
 [/^Jos valitset tämän, huomaa päällekkäisyys: (.+)$/, 'Om du väljer detta, observera överlappningen: {1}', 'If you pick this, note the overlap: {1}'],
 [/^Päällekkäinen: (.+)$/, 'Överlappar: {1}', 'Overlaps: {1}'],
 [/^Kertynyt ylijäämä 2030: (.+) \(hälytysraja 100 milj\. €\)$/, 'Ackumulerat överskott 2030: $1 (larmgräns 100 mn €)', 'Accumulated surplus 2030: $1 (alarm limit €100m)'],
 [/^Lainakanta 2030: (.+) asukasta kohden \(suunnitelmassa (.+)\)$/, 'Lånestock 2030: $1 per invånare (i planen $2)', 'Loan stock 2030: $1 per resident (plan: $2)'],
 [/^Lainakanta on (.+) asukasta kohden vuonna 2036\. Sen korot maksaa se, joka silloin asuu Turussa\.$/, 'Lånestocken är $1 per invånare år 2036. Räntan betalas av den som då bor i Åbo.', 'The loan stock is $1 per resident in 2036. The interest is paid by whoever lives in Turku then.'],
 [/^Lainakanta on (.+) asukasta kohden vuonna 2030\. (.+)$/, 'Lånestocken är $1 per invånare år 2030. {2}', 'The loan stock is $1 per resident in 2030. {2}'],
 [/^Linjassa on (\d+) valintaa, ja ne näkyvät alla kohdassa Päätöksesi\. Voit muuttaa niitä aihe kerrallaan\.$/, 'Linjen har $1 val, och de syns nedan under Mina beslut. Du kan ändra dem ett ämne i taget.', 'The line has $1 choices, listed below under Your decisions. You can change them one topic at a time.'],
 [/^Oletukset: verorahoituksen kasvu talousarvion oletus (.+), korko (.+?)\.?$/, 'Antaganden: skattefinansieringens tillväxt budgetens antagande $1, ränta $2.', 'Assumptions: tax revenue growth budget assumption $1, interest rate $2.'],
 [/^Oletukset: verorahoituksen kasvu (.+), korko (.+?)\.?$/, 'Antaganden: skattefinansieringens tillväxt $1, ränta $2', 'Assumptions: tax revenue growth $1, interest rate $2'],
 [/^Puuttuu (.+)\. Jokainen puuttuva miljoona on ensi valtuustokauden korkomenoissa\.$/, 'Det saknas $1. Varje miljon som saknas syns i nästa fullmäktigeperiods räntekostnader.', '$1 missing. Every missing million ends up in the next council term’s interest costs.'],
 [/^Päällekkäisiä valintoja: (\d+)\.?$/, 'Överlappande val: $1.', 'Overlapping choices: $1.'],
 [/^Tilikauden tulos 2030: (.+) \(suunnitelmassa (.+)\)$/, 'Räkenskapsperiodens resultat 2030: $1 (i planen $2)', 'Result for 2030: $1 (plan: $2)'],
 [/^Tuloksen parannus 2030: (.+) \(tavoite (.+)\)$/, 'Resultatförbättring 2030: $1 (mål $2)', 'Result improvement 2030: $1 (target $2)'],
 [/^Varmat luvut (.+), staattiset arviot (.+), epävarmat arviot (.+) \(vuoden 2030 tulosparannus\)\.$/, 'Säkra siffror $1, statiska uppskattningar $2, osäkra uppskattningar $3 (resultatförbättring 2030).', 'Certain figures $1, static estimates $2, uncertain estimates $3 (2030 result improvement).'],
 [/^• (.+): ((?:velka )?[+−]?[\d  ,]+ milj\. € \(\d{4}\)(?:, velka [+−]?[\d  ,]+ milj\. €)?) \((.+)\)$/, '• {1}: {2} ({3})', '• {1}: {2} ({3})'],
 [/^([+−]?[\d  ,]+ milj\. €) \((\d{4})\), velka (.+)$/, '$1 ($2), skuld $3', '$1 ($2), debt $3'],
 [/^([+−]?[\d  ,]+ milj\. €) \((\d{4})\)$/, '$1 ($2)', '$1 ($2)'],
 [/^Tuo (.+)\/v$/, 'Ger $1/år', 'Brings in $1/yr'],
 [/^(\d{4}): Tuo (.+)$/, '$1: ger $2', '$1: brings in $2'],
 [/^korkoineen (.+) \(pelin laskelma\)$/, 'med räntor $1 (spelets beräkning)', 'with interest $1 (game’s calculation)'],
 [/^Valintasi muuttavat vuoden 2030 tulosta (.+) talousarvion oletuksilla, kun tavoite on (.+)\. Omilla oletuksillasi tulos on (.+) \(kaupungin suunnitelma samoilla oletuksilla (.+)\)\.$/, 'Dina val ändrar resultatet för 2030 med $1 med budgetens antaganden, när målet är $2. Med dina antaganden blir resultatet $3 (stadens plan med samma antaganden $4).', 'Your choices change the 2030 result by $1 on the budget’s assumptions, against a target of $2. On your assumptions the result is $3 (the city’s plan on the same assumptions: $4).'],
 [/^Valintasi muuttavat vuoden 2030 tulosta (.+) talousarvion oletuksilla, kun tavoite on (.+)\. Tulos on silloin (.+) \(suunnitelmassa (.+)\)\.$/, 'Dina val ändrar resultatet för 2030 med $1 med budgetens antaganden, när målet är $2. Resultatet blir då $3 (i planen $4).', 'Your choices change the 2030 result by $1 on the budget’s assumptions, against a target of $2. The result is then $3 (plan: $4).'],
 [/^Varmuus: varmat (.+)$/, 'Säkerhet: säkra $1', 'Certainty: certain $1'],
 [/^staattiset arviot (.+)$/, 'statiska uppskattningar $1', 'static estimates $1'],
 [/^epävarmat (.+)$/, 'osäkra $1', 'uncertain $1'],
 [/^suunnitelma (.+)$/, 'i planen $1', 'plan $1'],
 [/^velka ([+−].+)$/, 'skuld $1', 'debt $1'],
 [/^ja (\d+) muuta päätöstä$/, 'och $1 andra beslut', 'and $1 more decisions'],
 [/^(\S+kuu) 2027, (\S+) klo (.+)$/, '{1} 2027, {2} kl. $3', '{1} 2027, {2} at $3'],
 [/^(maanantai|tiistai|keskiviikko|torstai|perjantai|lauantai|sunnuntai) klo (.+)$/, '{1} kl. $2', '{1} at $2'],
 [/^Aihe (\d+)\/(\d+)$/, 'Ämne $1/$2', 'Topic $1/$2'],
 [/^Tehty myös (\d{4})$/, 'Gjort även $1', 'Also done in $1'],
 [/^(Nosta|Laske) tuloveroprosenttia (.+) prosenttiyksikköä$/, '{1} inkomstskattesatsen med $2 procentenheter', '{1} the income tax rate by $2 percentage points'],
 [/^katto (.+)$/, 'tak $1', 'ceiling $1'],
 [/^tavoite (.+)$/, 'mål $1', 'target $1'],
 [/^hälytysraja (.+)$/, 'larmgräns $1', 'alarm limit $1'],
 [/^Linja (\d+)$/, 'Linje $1', 'Line $1'],
 [/^Piirros: pormestari ja linja (\d+)$/, 'Teckning: borgmästaren och linje $1', 'Drawing: the mayor and line $1'],
 [/^([+−]?[\d,]+) % tavoitteesta$/, '$1 % av målet', '$1% of the target'],
 [/^Tavoitteesta puuttuu (.+)$/, 'Det saknas $1 till målet', '$1 short of the target'],
 [/^(Ulkoinen sokki|Omat päätökset): (.+)$/, '{1}: {2}', '{1}: {2}'],
 [/^Prototyyppi (\d+)$/, 'Prototyp $1', 'Prototype $1'],
 [/^(\d+) aihetta$/, '$1 ämnen', '$1 topics'],
 [/^(\d+) korttia$/, '$1 kort', '$1 cards'],
 [/^tiedot (.+)$/, 'uppgifter $1', 'data as of $1'],
 [/^✓ (.+)$/, '✓ {1}', '✓ {1}'],
 [/^suunnitelmassa (.+)$/, 'i planen $1', 'in the plan $1'],
 [/^(\d+): (.+)$/, '$1: $2', '$1: $2']
];
let LANG = 'fi';
function trUnits(s){
  if(LANG==='sv') return s.replace(/milj\. €/g,'mn €').replace(/ M€/g,' mn €').replace(/%-yks\./g,'procentenh.').replace(/€\/kk/g,'€/mån').replace(/\/ v\b/g,'/ år').replace(/\/as\b/g,'/inv.');
  if(LANG==='en'){ const N='(\\d{1,3}(?:[  ]\\d{3})*(?:,\\d+)?)', num=x=>x.replace(',','.').replace(/[  ](?=\d{3})/g,'\u2009');
    return s.replace(new RegExp('([+−\\-±]?)'+N+'\\s?(?:milj\\. €|M€)','g'),(m,a,b)=>a+'€'+num(b)+'m')
     .replace(new RegExp('([+−\\-±]?)'+N+'\\s?€(\\/kk|\\/as)?','g'),(m,a,b,u)=>a+'€'+num(b)+(u==='/kk'?'/month':u==='/as'?'/resident':''))
     .replace(/\d{1,3}(?:[  ]\d{3})+(?:,\d+)?|\d+,\d+/g,m=>num(m))
     .replace(/milj\. €/g,'€ million').replace(/%-yks\./g,'pp').replace(/€\/kk/g,'€/month').replace(/\/ v\b/g,'/ yr').replace(/\/as\b/g,'/resident').replace(/(\d) %/g,'$1%').replace(/\u2009/g,','); }
  return s;
}
function tr(s){
  if(LANG==='fi'||!s) return s;
  const i = LANG==='sv'?0:1;
  const hit = L_UI[s] || L_CONTENT[s];
  if(hit && hit[i]) return hit[i];
  if(/[.:]$/.test(s)){ const b=s.slice(0,-1), h2=L_UI[b]||L_CONTENT[b]; if(h2&&h2[i]) return h2[i]+s.slice(-1); }
  if(s.includes(' · ')){ const p=s.split(' · '); if(p.length>1) return p.map(tr).join(' · '); }
  for(const [re,sv,en] of L_RULES){ const m=s.match(re); if(m){ let t=(i?en:sv); t=t.replace(/\{(\d)\}/g,(x,n)=>tr(m[+n])).replace(/\$(\d)/g,(x,n)=>trUnits(m[+n])); return t; } }
  return trUnits(s);
}
function trDom(root){
  if(!root) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; const nodes=[];
  while(n=w.nextNode()){ const p=n.parentElement; if(!p||p.closest('script,style,#intro,#title,.langs')) continue; nodes.push(n); }
  for(const n of nodes){
    if(n.__tr!==undefined && n.nodeValue===n.__tr){ /* jo käännetty: käännä alkuperäisestä uudelleen */ } else { n.__fi=n.nodeValue; }
    const src=n.__fi, core=src.replace(/\s+/g,' ').trim(); if(!core){ continue; }
    const out = LANG==='fi' ? src : src.replace(/^(\s*)[\s\S]*?(\s*)$/,(m,a,b)=>a+tr(core)+b);
    if(out!==n.nodeValue) n.nodeValue=out; n.__tr=out;
  }
  root.querySelectorAll && root.querySelectorAll('[aria-label],[placeholder]').forEach(e=>{ if(e.closest('#intro,#title')) return; ['aria-label','placeholder'].forEach(a=>{ const v=e.getAttribute(a); if(v==null) return; const k='data-fi-'+a; if(e.getAttribute('data-tr-'+a)!==v) e.setAttribute(k,v); const t=LANG==='fi'?e.getAttribute(k):tr(e.getAttribute(k)); e.setAttribute(a,t); e.setAttribute('data-tr-'+a,t); }); });
}
let trObs=null;
function trStart(){
  if(trObs) trObs.disconnect();
  trDom(document.body);
  trObs=new MutationObserver(()=>{ trObs.disconnect(); trDom(document.body); trObs.observe(document.body,{childList:true,subtree:true,characterData:true}); });
  trObs.observe(document.body,{childList:true,subtree:true,characterData:true});
}
if (typeof module !== 'undefined') module.exports = { L_UI, L_RULES, tr, trUnits, setLANG:l=>{LANG=l;} };
