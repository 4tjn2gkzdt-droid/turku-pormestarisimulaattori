# Laskentamenetelmät: Turun pormestarisimulaattori

Tämä tiedosto kertoo, miten pelin tulos- ja velkalaskelma toimii, mihin se on kalibroitu ja mitä se jättää huomiotta. Koodi on tiedostossa `public/index.html`, lohkossa `/*MODEL*/ … /*END*/`. Kaikki summat ovat miljoonia euroja.

## 1. Lähtötaso: kaupungin oma suunnitelma

Vuodet 2027–2030 lähtevät suoraan kaupungin talousarvioehdotuksesta ja taloussuunnitelmaehdotuksesta (s. 43–45) sekä tilinpäätöksestä 2025.

| | 2027 | 2028 | 2029 | 2030 | Lähde |
|---|---|---|---|---|---|
| Tilikauden tulos | −23,4 | −27,1 | −38,6 | −50,7 | TA s. 43 |
| Lainakanta 31.12. | 1 705 | 2 119 | 2 547 | 2 761 | TA s. 45 |
| Verotulot ja valtionosuudet | 669,9 | 699,9 | 727,8 | 749,8 | TA s. 43–44 |
| Toimintakate | −659,2 | −678,6 | −694,7 | −711,4 | TA s. 43 |
| Asukkaita | 215 396 | 218 439 | 221 695 | 224 897 | TA |

Lisäksi laskelma käyttää vuoden 2026 lainakantaa (1 422,1, osavuosikatsaus 1/2026), kertynyttä ylijäämää 31.12.2025 (269,5) miinus vuoden 2026 talousarvion alijäämä (19,0), antolainauksen nettolisäystä (TA s. 45) sekä oikaistua lainakantaa 3 015 €/asukas vuonna 2025 (osavuosikatsaus 1/2026).

## 2. Laskenta vuosille 2027–2030

Laskelma ei rakenna kaupungin taloutta alusta, vaan **laskee muutoksen kaupungin suunnitelmaan**:

```
tulos(t) = suunnitelman tulos(t)
         + verotulojen ja valtionosuuksien muutos   (kasvusäädin)
         + pelaajan käyttötalouden toimet           (menot ja verot)
         − korkomenojen muutos                      ((korko − 3,0 %) × velka)
         − investointikorttien poistot              (tasapoistot seuraavasta vuodesta alkaen)

velka(t) = velka(t-1) + suunnitelman velanmuutos(t)
         − tuloksen paraneminen suunnitelmaan verrattuna
         − investointien karsinta tai omaisuuden myynti
```

- **Kasvusäädin** muuttaa talousarvion verorahoituksen kasvuoletusta (5,9 %, 4,5 %, 4,0 % ja 3,0 % vuosina 2027–2030).
- **Korko**: talousarvion laskentaoletus on 3,0 %. Pelaajan valitsema korkotaso siirtyy velan keskikorkoon tasaisesti neljän vuoden aikana, koska lainat uusiutuvat vähitellen.
- **Veroprosenttikortit** skaalautuvat veropohjan kasvun mukana.
- **Investointikortit** pienentävät velkaa heti, mutta tulosta vain vähitellen poistojen ja korkojen kautta.

## 3. Pelin oma jatke 2031–2036

Kaupungin suunnitelma loppuu vuoteen 2030. Sen jälkeen käyrä on pelin oma yksinkertaistus:

- investoinnit pysyvät vuoden 2030 tasolla (264,8 milj. €, josta korjausinvestointeja 9,8)
- toimintakate kasvaa 2,4 % vuodessa
- verotulot ja valtionosuudet kasvavat 3,0 % vuodessa plus säätimen muutos
- väestö kasvaa 1,44 % vuodessa (suunnitelmakauden keskiarvo)
- poistot pysyvät vuoden 2030 tasolla (96,4)

Pystyviiva erottaa kaupungin suunnitelman pelin jatkeesta.

## 4. Kalibroinnin tarkistus

Laskelma ajettiin ilman pelaajan toimia talousarvion oletuksilla (kasvu ennallaan, korko 3,0 %):

| Vuosi | Tulos | Lainakanta | € / asukas | Kertynyt ylijäämä | Vertailu |
|---|---|---|---|---|---|
| 2027 | −23,4 | 1 705 | 7 918 | 227 | = TA 2027 |
| 2028 | −27,1 | 2 119 | 9 700 | 200 | = TS 2028 |
| 2029 | −38,6 | 2 547 | 11 490 | 161 | = TS 2029 |
| 2030 | −50,7 | 2 761 | 12 275 | 111 | = TS 2030 |
| 2031 | −48,5 | 2 968 | 13 009 | 62 | pelin jatke |
| 2033 | −49,3 | 3 383 | 14 413 | −36 | pelin jatke |
| 2036 | −48,3 | 4 006 | 16 348 | −183 | pelin jatke |

Vuodet 2027–2030 vastaavat kaupungin suunnitelmaa täsmälleen. Pelin jatkeessa kertynyt ylijäämä loppuu vuonna 2033, jos mitään ei tehdä. Tämä on laskennallinen havainnollistus eikä kaupungin ennuste.

Huom: lainakanta tarkoittaa tässä **kaupungin** (peruskunnan) lainakantaa. Konsernin velka, johon kuuluvat myös tytäryhtiöt, on suurempi. Pelin oikaistu lainakanta (osavuosikatsauksen määritelmä) vähentää antolainasaamiset ja näytetään vain vuosille 2027–2030.

## 5. Mitä laskelma ei huomioi

- Toimien vaikutukset ovat pääosin **staattisia**: muuttoliikettä, työllisyyttä tai valtionosuusjärjestelmän takaisinkytkentöjä ei ole mallinnettu.
- Aiempien vuosien sopeutustoimien eurot (Turku 2024–2025, Tampere 2025) ovat suuntaa antavia. Sama toimi ei välttämättä tuota samaa summaa uudelleen.
- Osa toimista on päällekkäisiä. Peli merkitsee tunnetut päällekkäisyydet.
- Kauhuskenaariot ovat pelin omia havainnollistuksia, eivät ennusteita.

## 6. Lukujen tarkistus 3.12.2026

- Kaikilla 39 kortilla on lähdemerkintä ja varmuusluokka.
- Laskelman perusura toistaa talousarvion ja taloussuunnitelman tuloksen ja lainakannan vuosille 2027–2030.
- Ulkoinen tarkistus: talousarvioehdotuksen 2027 alijäämä 23,4 milj. € (talousarviopuhe 16.11.2026), lainakanta 2026 1 422,1 milj. € ja oikaistu lainakanta 2025 3 015 €/asukas (osavuosikatsaus 1/2026) täsmäävät pelin lukuihin.
