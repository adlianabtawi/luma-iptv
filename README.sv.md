# Luma IPTV

*[English](README.md) · Svenska*

Gratis IPTV-spelare för Samsung-TV (Tizen) som körs som en modul i **TizenBrew**. Upplägget liknar TiviMate: programguide i rutnät, förhandsvisning, snabb kanalbyte och favoriter.

Appen innehåller inga kanaler. Du använder din egen spellista (M3U eller Xtream Codes).

> Appen finns på engelska, svenska och arabiska. Byt språk under Inställningar → Utseende → Språk.

## Funktioner

- **Spellistor:** M3U/M3U8-länkar och Xtream Codes (server + användarnamn + lösenord). Du kan ha flera spellistor och byta mellan dem.
- **Lägg till från mobilen:** TV:n visar en QR-kod. Du fyller i länken på mobilen i stället för att skriva med fjärrkontrollen.
- **Programguide (EPG):** XMLTV (`.xml` och `.xml.gz`). Den hämtas automatiskt från spellistan (`url-tvg`) eller från Xtream-servern, och du kan även ange en egen adress. Kanaler matchas på `tvg-id`, och annars på kanalnamnet.
- **Guide i rutnät** med programdetaljer och en förhandsvisning i hörnet. Tryck OK för att spela kanalen i förhandsvisningen och OK igen för helskärm.
- **Helskärm:** byt kanal med upp/ner eller CH+/CH−, öppna kanallistan med OK, välj kanal med siffror, och visa infobannern med nu/sedan och förloppsindikator.
- **Grupper**, **Favoriter**, **Senast sedda** och **Sök**.
- **Redigera grupper:** byt namn på grupper, ändra ordningen, dölj grupper och ta bort enskilda kanaler från en grupp.
- **Uppspelning:** TV:ns inbyggda spelare används först. Om en kanal inte startar byter appen automatiskt till HLS.js eller mpegts.js.
- Spellistan sparas på TV:n och uppdateras i bakgrunden en gång per dygn.

## Installera på TV:n

TizenBrew måste redan vara installerat (det har du om TizenTube fungerar).

1. Starta TizenBrew på TV:n och tryck på den **gröna** knappen för att öppna modulhanteraren.
2. Välj **Add GitHub module** och skriv `adlianabtawi/luma-iptv@main`.
3. Tryck på grön knapp igen för att komma till modullistan och starta **Luma IPTV**.

Har du gjort en egen kopia (fork) av projektet skriver du `ditt-användarnamn/luma-iptv@main` i steg 2 i stället.

Ta med `@main` på slutet. Utan det kan jsDelivr, som TizenBrew hämtar modulen genom, fortsätta att lämna ut en gammal version länge. Med `@main` räcker det att starta om appen för att få senaste versionen.

## Fjärrkontrollen

| Knapp | Guide | Helskärm |
|---|---|---|
| Upp/ner | Flytta mellan kanaler | Byt kanal |
| Vänster/höger | Bläddra i tiden (vänster vid aktuellt program öppnar grupperna) | Vänster: kanallista, höger: info |
| OK | Spela i förhandsvisning. OK igen ger helskärm | Kanallista (byt grupp med vänster/höger) |
| Håll in OK | Kanalmeny (favorit, ta bort från gruppen, redigera gruppen) | Kanallista |
| CH+ / CH− | Bläddra en sida | Byt kanal |
| Siffror | Hoppa till kanalnummer | Byt till kanalnummer |
| Röd | Lägg till eller ta bort favorit | Favorit |
| Grön | Sök | Sök |
| Gul | Grupper | Kanallista |
| Blå | Inställningar | Inställningar |
| Tillbaka | Tillbaka till nu → avsluta | Dölj banner → guiden |

## Så fungerar det

Modulen består av två delar:

- **`dist/index.html` + `dist/app.js`**: själva appen, som TizenBrew öppnar i sin webbvy. Koden kompileras till ES5 så att den fungerar även på äldre TV-apparater (Tizen 3, Chromium 47).
- **`dist/service.js`**: en liten Node.js-tjänst som TizenBrew startar på TV:n när appen öppnas. Den gör tre saker:
  - **Proxy** på `127.0.0.1:18765`. IPTV-servrar skickar sällan CORS-huvuden, så appen hämtar spellistor och EPG via proxyn.
  - **EPG-tolkning.** XMLTV-filer kan vara hundratals MB stora. Tjänsten läser dem strömmande, sparar bara program för dina kanaler inom några dygn och skickar till appen bara det som syns på skärmen.
  - **Mobilsidan** på port `18766` i hemnätverket. Den tar emot spellistor från mobilen.

TizenBrew-moduler får inte tillgång till Tizens egna API:er (som AVPlay). Därför spelas video upp med HTML5-videoelementet, som på Samsung-TV klarar HLS direkt.

## Utveckla

```bash
npm install
npm run build      # bygger dist/
npm run dev        # startar appen, tjänsten och en testserver med testkanaler
```

Öppna sedan `http://127.0.0.1:8081/` i Chrome. Testspellistan finns på `http://127.0.0.1:9000/playlist.m3u`, och Xtream-testkontot är server `127.0.0.1:9000`, användare `test`, lösenord `test`. Testströmmarna skapas med ffmpeg i mappen `../fixtures` (se `scripts/dev.mjs`).

På datorn styr du med piltangenterna, Enter och Esc (tillbaka). F1–F4 motsvarar de färgade knapparna, PgUp/PgDn är CH+/CH−, och siffrorna fungerar som på fjärrkontrollen.

## Kända begränsningar

- Bara live-TV. Film och serier (VOD) från Xtream och catch-up är inte inbyggda än.
- EPG i `.xz`-format stöds inte. Använd `.xml` eller `.xml.gz`.
- Påminnelser och inspelning saknas.
- Ljudspår och undertexter kan inte väljas.
- På arabiska går texten från höger till vänster, men själva skärmlayouten är inte spegelvänd.

## Juridiskt

Luma IPTV är bara en spelare. Använd den med spellistor som du har rätt att använda.

Licens: MIT.
