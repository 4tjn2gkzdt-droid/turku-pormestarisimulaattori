/* Käyttöliittymän käännökset (erä 1). Avain on suomenkielinen teksti, arvo [sv, en].
   Sisältökäännökset (kortit, aiheet, apurit) ovat tiedostossa i18n-content.js ja täydentyvät erässä 2. */
const L_UI = {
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
 'Säästöt 2030, M€':['Besparingar 2030, M€','Savings 2030, €M'],'Puskuri 2030, M€':['Buffert 2030, M€','Buffer 2030, €M'],'Seuraukset':['Följder','Consequences'],'Sulje':['Stäng','Close'],'Mihin pyrit vuonna 2030?':['Vad siktar du på år 2030?','What are you aiming for in 2030?'],'Puolita alijäämä':['Halvera underskottet','Halve the deficit'],'Tasapaino':['Balans','Balance'],'Tasapaino ja puskuri':['Balans och buffert','Balance and a buffer'],'Valitse tavoite vuodelle 2030':['Välj mål för 2030','Choose a target for 2030'],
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
 [/^Tavoitteesta puuttuu (.+)$/, 'Det saknas $1 till målet', '$1 short of the target'],
 [/^(Ulkoinen sokki|Omat päätökset): (.+)$/, '{1}: {2}', '{1}: {2}'],
 [/^Prototyyppi (\d+)$/, 'Prototyp $1', 'Prototype $1'],
 [/^(\d+) aihetta$/, '$1 ämnen', '$1 topics'],
 [/^(\d+) korttia$/, '$1 kort', '$1 cards'],
 [/^tiedot (.+)$/, 'uppgifter $1', 'data as of $1'],
 [/^✓ (.+)$/, '✓ {1}', '✓ {1}'],
 [/^suunnitelmassa (.+)$/, 'i planen $1', 'in the plan $1'],
 [/^Turun keino (\d{4})$/, 'Åbos åtgärd $1', 'Turku measure $1'],
 [/^(\d+): (.+)$/, '$1: $2', '$1: $2']
];
let LANG = 'fi';
function trUnits(s){
  if(LANG==='sv') return s.replace(/milj\. €/g,'mn €').replace(/%-yks\./g,'procentenh.').replace(/€\/kk/g,'€/mån').replace(/\/ v\b/g,'/ år').replace(/\/as\b/g,'/inv.');
  if(LANG==='en') return s.replace(/([+−\-±]?)(\d[\d  ]*(?:,\d+)?)\s?milj\. €/g,(m,a,b)=>a+'€'+b.trim().replace(/ /g,',')+'m').replace(/milj\. €/g,'€ million').replace(/%-yks\./g,'pp').replace(/€\/kk/g,'€/month').replace(/\/ v\b/g,'/ yr').replace(/\/as\b/g,'/resident').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d) (\d{3})\b/g,'$1,$2').replace(/(\d) %/g,'$1%');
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
