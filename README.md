# ZHoppers Adventures

Et spil lavet ud fra børnenes egne tegninger. Hop, slå vildsvin og bjørne i skoven, køb et skib, og sejl rundt på havet som sørøver eller søsoldat!

## Sådan spiller du
Åbn `index.html` i en browser (computer, tablet eller telefon). Filen `three.min.js` skal ligge ved siden af.

**Computer:** WASD går, J eller mellemrum slår/skyder/går i land, B åbner rygsækken. Har man spist en frugt, er K og L to angreb, og Q skifter frugt.
På skibet: E slipper eller tager roret og kanonen, V skifter mellem at stå ved roret og se skibet ovenfra.
**Tablet og telefon:** brug styrepinden og knapperne på skærmen.

## Hvad kan man?
- Skov: vind over dyr og Po, og tag deres områder (100 byr hver).
- Skib: sejl, skyd, enter skibe og få mandskab.
- Øer, landsbyer, forter, skjulte markeder og hattebutik med 12 hatte. Kun gode pirater kan købe hatte. Onde pirater kan stjæle dem: 11 tryk på 5 sekunder.
- 13 frugter med hver sin kraft, for eksempel tråd, usynlig, operation, pote, lyn, jordskælv og sod (men kroppen bliver slap). Rygsæk og handel.
- Hver frugt giver to angreb på hver sin knap, for eksempel Ildkugle og Ildring. De skal lade op bagefter. På havet skyder skibet med kraften.
- Søsoldater får lov at vælge en hat, hver gang de stiger i rang.
- Alt ser ud, som om det er tegnet med farveblyant og tusch. ZHopper, Mimi og Po er bygget efter børnenes tegninger.
- Der er fugle i træerne og fisk i havet. Fuglene flyver væk, når man kommer tæt på.
- Står man stille lidt, vender figuren sig om og vinker.
- Skibet: stå bag roret, gå rundt på dækket, og skyd med kanonerne.
- Mandskab med navn og personlighed. Nogle er gode til sværd eller kanoner, og nogle har frugtkræfter.
- Når man har spist en frugt, kan man falde sammen. Tryk hurtigt flere gange, ellers dør man!
- Fjenderne slår igen. Et rødt felt på jorden viser, hvor slaget rammer. Vildsvin løber lige frem (spring til side), og bjørne slår i jorden (løb væk, eller hop).
- På fjendeskibene er der folk med sværd, folk med skjold (slå, når skjoldet er nede, eller bagfra), folk, der kaster kokosnødder, og på store skibe en kaptajn, der hvirvler rundt.
- Et nyt spil spørger "Er du sikker?", før det sletter det gamle.
- Først vælger man rolle, og så vælger man figur. God pirat: ZHopper (hopper ekstra højt) eller Mimi (hurtig). Ond pirat: en pige eller en dreng, der ser lidt onde ud. Søsoldat: en pige eller en dreng i uniform.
- Meget store øer med op til tre byer hver, bakker, klipper med ramper, floder med broer, stier, skov og gemte kister. Tryk på kortet for at se det stort.
- Når et nyt spil starter, vælger man god pirat, ond pirat eller søsoldat:
  - God pirat: starter i skoven og sparer op til et skib (1000 byr).
  - Dårlig pirat: starter i en celle i fængslet, skal snige sig forbi vagterne, finde nøglen og stjæle et skib.
  - Søsoldat: er vagt i fængslet og skal forpurre piraternes plan. Så får man et skib og et fuldt kort over havet.
- Havet er stort. Pirater skal selv udforske det, før øerne kommer på kortet.
- Øerne har hver sit landskab: strand, jungle, vulkan (pas på lavaen), bjerge, ørken og sump. Skatteøerne har ruiner eller sne og is.
- Man kan slå og hoppe på øerne. Vilde dyr bor ude i naturen, og et vundet område giver 100 byr. Der er krabber på stranden, skorpioner i ørkenen og krokodiller i sumpen. I byerne er man i sikkerhed, og de ældste lader dig hvile for 20 byr. Mister man alle hjerter, vågner man ved skibet og taber op til 50 byr.
- Den dårlige pirat får ingen missioner. Han kan kun røve byer: slå vagterne, og tag tre pengesække. En by kan røves igen, når man har røvet andre.
- De ældste med et gult udråbstegn har missioner: besejr en ond pirat, stop en ond marinesoldat, fang en ged, sejl medicin til en anden ø, eller vind over de vilde dyr.
- Den gule linje øverst viser altid dit næste mål, og pilen peger derhen. På telefon ligger resten i menuen øverst til højre.
- Vejret skifter (sol, skyer, regn, torden, tåge og sne). Det er kun for øjet. Alle spillere har samme vejr. Prøv `?vejr=sne`.
- Avisen "Den Daglige Bølge" viser din dusør.

Spillet gemmes i browseren. Bruger three.js r128 (MIT-licens).

## Spil sammen over nettet (2-4 spillere)
Tryk på **Spil sammen**. Én er vært og laver en invitation-kode. Vennen sætter koden ind og sender en svar-kode tilbage til værten. Så er I forbundet direkte (WebRTC), og ingen server skal bruges.
Værten kan vælge, om spillerne må skyde på hinanden, eller om de er venner, der hjælper hinanden mod fjender.
Man kan gå om bord på en vens skib (**Spil sammen**, og så **Gå om bord**). Så kan én styre, mens en anden skyder. Kampen på dæk, når man entrer et fjendeskib, er stadig hver for sig.
Man ser hinanden i skoven, på havet og på øerne. Fjendeskibene styres af værten og er de samme for alle, så I kæmper mod dem sammen.

### Til dem, der koder
Netlaget ligger sidst i `index.html` (`MP`, `mpSend`, `mpRecv`). Alt går gennem et "Link" med `send(objekt)`. Vil man senere bruge en WebSocket-server, skal man bare lave en Link, der virker på samme måde. Resten af spillet er det samme.

Grafikken tilpasser sig selv til computeren. Man kan låse den med `?q=0` (hurtigst), `?q=1` eller `?q=2` (flottest).

### Server (egen)
Se `server/README.md`. En lille Node-server giver 6-cifrede koder og kan vise spillet på `https://zhopper.useful.dk`.
