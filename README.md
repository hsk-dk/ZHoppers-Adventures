# ZHoppers Adventures

Et spil lavet ud fra børnenes egne tegninger. Hop, slå vildsvin og bjørne i skoven, køb et skib, og sejl rundt på havet som sørøver eller søsoldat!

## Sådan spiller du
Åbn `index.html` i en browser (computer, tablet eller telefon). Filen `three.min.js` skal ligge ved siden af.

**Computer:** WASD går, J eller mellemrum slår/skyder/går i land, B åbner rygsækken.
**Tablet og telefon:** brug styrepinden og knapperne på skærmen.

## Hvad kan man?
- Skov: vind over dyr og Po, og tag deres områder (100 byr hver).
- Skib (1000 byr): vælg sørøver eller søsoldat, sejl, skyd, enter skibe og få mandskab.
- Øer, landsbyer, forter, skjulte markeder og hattebutik.
- Frugter med kræfter (men kroppen bliver slap). Rygsæk og handel.
- Avisen "Den Daglige Bølge" viser din dusør.

Spillet gemmes i browseren. Bruger three.js r128 (MIT-licens).

## Spil sammen over nettet (2-4 spillere)
Tryk på **Spil sammen**. Én er vært og laver en invitation-kode. Vennen sætter koden ind og sender en svar-kode tilbage til værten. Så er I forbundet direkte (WebRTC), og ingen server skal bruges.
Værten kan vælge, om spillerne må skyde på hinanden, eller om de er venner, der hjælper hinanden mod fjender.
Man ser hinanden i skoven, på havet og på øerne. Fjendeskibene styres af værten og er de samme for alle, så I kæmper mod dem sammen.

### Til dem, der koder
Netlaget ligger sidst i `index.html` (`MP`, `mpSend`, `mpRecv`). Alt går gennem et "Link" med `send(objekt)`. Vil man senere bruge en WebSocket-server, skal man bare lave en Link, der virker på samme måde. Resten af spillet er det samme.

### Server (egen)
Se `server/README.md`. En lille Node-server giver 6-cifrede koder og kan vise spillet på `https://zhopper.useful.dk`.
