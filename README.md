# Turun pormestarisimulaattori

**Pelaa:** https://turku-pormestarisimulaattori.fym5tctscr-1d5.workers.dev

Selainpeli, jossa pelaaja on Turun pormestari ja tekee kaupungin linjan vuosille 2027–2030 kaupungin omilla talousluvuilla. Peliä ei voi voittaa. Sen tarkoitus on näyttää, millaisia valintoja kunnan budjetti vaatii ja mitä niistä seuraa veroille, palveluille ja velalle. Lopuksi pelaaja saa jaettavan raportin "Minun valintani Turun pormestarina".

Kieliversiot: suomi, ruotsi ja englanti.

Sisarpeli: [Valtiovarainministerisimulaattori](https://github.com/4tjn2gkzdt-droid/vm-simulaattori).

> **Miksi osoite on niin kummallinen?** Peli on harrastusprojekti, eikä sillä ole rahoitusta. Se pyörii Cloudflaren ilmaisella palvelulla, jonka antama osoite on muotoa `*.workers.dev`. Osoite on aito ja turvallinen. Pelillä ei ole vielä omaa verkkotunnusta, koska siitä pitäisi maksaa.

## Toimittajille ja muille käyttäjille

Peli on avointa lähdekoodia. Sitä saa käyttää, upottaa juttuun, kopioida ja kehittää eteenpäin vapaasti, kunhan lähde mainitaan. Rakenteen voi kopioida myös toisen kunnan peliksi.

- **Ohjelmakoodi:** MIT-lisenssi (`LICENSE`)
- **Tekstit, kuvat ja animaatiot:** CC BY 4.0 (`LICENSE-SISALTO.md`)
- **Lähdemerkintä esimerkiksi:** *Peli: Samuli Pasanen, CC BY 4.0*

### Upotuskoodi

Liitä tämä verkkojutun HTML-lohkoon:

```html
<iframe
  src="https://turku-pormestarisimulaattori.fym5tctscr-1d5.workers.dev/"
  title="Turun pormestarisimulaattori"
  style="width:100%;height:85vh;min-height:640px;border:0;border-radius:8px"
  loading="lazy"
  allow="clipboard-write"
  referrerpolicy="no-referrer"></iframe>
<p style="font-size:13px">Peli: Samuli Pasanen, CC BY 4.0 ·
  <a href="https://turku-pormestarisimulaattori.fym5tctscr-1d5.workers.dev/" target="_blank" rel="noopener">Avaa koko näytölle</a></p>
```

Peli toimii myös puhelimessa. Jos sivustonne julkaisujärjestelmä ei salli upotuksia, pelkkä linkki riittää.

### Oma kopio omalle palvelimelle

Peli on pelkkiä staattisia tiedostoja kansiossa `public/`. Mikä tahansa verkkopalvelin kelpaa.

```bash
git clone https://github.com/4tjn2gkzdt-droid/turku-pormestarisimulaattori
cd turku-pormestarisimulaattori/public
python3 -m http.server 8000      # avaa http://localhost:8000
```

Cloudflaren kautta julkaiseminen: `npx wrangler deploy`. Poista ensin `wrangler.jsonc`:stä `d1_databases`-lohko tai vaihda siihen oma tietokanta. Ilman tietokantaa peli toimii, mutta kävijälaskuri ei.

## Luvut ja lähteet

Jokaisessa kortissa näkyy, mistä luku tulee ja kuinka varma se on:

| Merkintä | Merkitys | Kortteja |
|---|---|---|
| Budjettiluku tai oma valinta | suoraan talousarviosta tai pelaajan valitsema summa | 9 |
| Staattinen arvio | laskettu kaupungin luvuista ilman käyttäytymisvaikutuksia | 10 |
| Epävarma arvio | nojaa oletuksiin tai aiempien vuosien toimiin | 20 |

Kaikilla 39 kortilla on lähdemerkintä. Lähteenä on 4 kortissa talousarvion oma luku ja 15 kortissa Turun tai Tampereen aiemmin toteutettu sopeutustoimi euroineen. 14 kortin luku on pelin laskelma kaupungin luvuista, ja 6 kortin summan valitsee pelaaja.

Pääaineistot:

- Turun kaupunki: toimintasuunnitelma, talousarvioehdotus 2027 ja taloussuunnitelmaehdotus 2027–2030 (sivunumerot viittaavat tähän)
- Åbo stad: bokslut 2025 (tilinpäätös 2025)
- Turun kaupunki: osavuosikatsaus 1/2026
- Pormestariohjelma 2025–2029 ja talousarviopuhe 16.11.2026
- Turun sopeutustoimet 2024 ja 2025 (kaupunginhallitus), Tampereen tasapaino-ohjelma 2025
- Kuntaliitto, Tilastokeskus ja VM:n valtionosuuslaskelmat

Täydellinen lähdeluettelo linkkeineen näkyy pelin alalaidassa (`SOURCES` tiedostossa `public/data.js`). Velkalaskurin toiminta, kalibrointi ja rajoitukset on selitetty tiedostossa **[MENETELMAT.md](MENETELMAT.md)**.

Peli ei ole Turun kaupungin tuottama eikä ota kantaa siihen, mitä pitäisi valita. Apurihahmot ovat keksittyjä, eikä pelissä esiinny todellisten poliitikkojen karikatyyrejä.

## Kävijälaskuri

Pieni Worker (`src/index.js`) laskee, montako kertaa peli avataan, aloitetaan ja pelataan loppuun. Tallentuu vain päivä, tapahtuman nimi ja lukumäärä. Laskuri ei käytä evästeitä eikä tallenna IP-osoitteita tai selaintietoja. Yhteenvedon näkee osoitteesta [`/api/stats`](https://turku-pormestarisimulaattori.fym5tctscr-1d5.workers.dev/api/stats).

## Tiedostot

- `public/index.html` – peli: ulkoasu, velkalaskuri (`/*MODEL*/`-lohko), logiikka ja raportti
- `public/data.js` – aiheet, kortit, lähteet, apurit, välikohtaukset, päällekkäisyydet ja kauhuskenaariot
- `public/i18n.js`, `public/i18n-content.js` – ruotsin- ja englanninkieliset käännökset (avaimena suomenkielinen teksti)
- `src/index.js` – Worker: staattiset tiedostot ja kävijälaskuri
- `wrangler.jsonc` – Cloudflare Workers -asetukset

## Kehittäminen

Korjaukset, lähdehuomiot ja uudet ideat ovat tervetulleita issueina tai pull requesteina. Jos löydät luvun, joka ei vastaa lähdettä, kerro sivunumero, niin se korjataan.
