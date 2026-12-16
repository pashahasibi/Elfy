# Product Requirements Document (PRD)
## Garage administratie- en facturatieplatform

**Versie:** 1.0  
**Datum:** 16 december 2026  
**Eerste gebruiker:** Pakosha Auto's  
**Productstatus:** Productdefinitie – nog geen code  
**Werknaam:** Nog te bepalen

---

## 1. Productvisie

We bouwen een gebruiksvriendelijke webapplicatie voor autobedrijven en garages, waarmee ze snel facturen en offertes kunnen maken en tegelijkertijd hun klant-, voertuig- en werkplaatshistorie kunnen bijhouden.

De applicatie wordt in eerste instantie ontwikkeld voor Pakosha Auto's. De technische basis moet vanaf het begin geschikt zijn om later ook door andere garages gebruikt te worden.

Het product moet niet voelen als een uitgebreid boekhoudpakket. De nadruk ligt op dagelijkse werkzaamheden in een garage: factureren, klantgegevens terugvinden, voertuigen herkennen en opvolging bijhouden.

### De belangrijkste ontwerpregel

**De gebruiker begint altijd direct met factureren.**

Klant- en voertuiggegevens worden tijdens het facturatieproces herkend, automatisch aangevuld of handmatig ingevoerd. Onvolledige CRM-gegevens mogen het opslaan van een concept niet blokkeren.

De database groeit vanzelf mee met ieder volgend bezoek.

---

## 2. Doelstellingen

### Hoofddoelen

1. Zo snel en eenvoudig mogelijk facturen kunnen maken.
2. Klant- en voertuiggegevens automatisch hergebruiken waar mogelijk.
3. Dubbele klant- en voertuigregistraties zo veel mogelijk voorkomen.
4. Een overzichtelijke historie per klant en voertuig opbouwen.
5. Offertes en facturen vanuit één herkenbare werkwijze beheren.
6. Belangrijke opvolgacties inzichtelijk maken op het dashboard.
7. Goed werken op zowel mobiel als desktop.
8. De basis leggen voor een toekomstige SaaS-oplossing voor meerdere garages.

### Hoe meten we of het product succesvol is?

- Een medewerker kan zonder voorafgaand CRM-registratieproces een factuur starten.
- Een eenvoudige factuur kan snel worden aangemaakt zonder onnodige stappen.
- Bestaande klanten en voertuigen worden correct herkend.
- Dezelfde informatie hoeft niet steeds opnieuw ingevoerd te worden.
- Medewerkers kunnen eerdere werkzaamheden eenvoudig terugvinden.
- Opvolgacties zijn duidelijk en raken niet onopgemerkt kwijt.
- De applicatie blijft betrouwbaar werken op mobiel en desktop.

---

## 3. Doelgroep en gebruikers

### Primaire doelgroep

Kleine en middelgrote autobedrijven en garages die behoefte hebben aan een overzichtelijk systeem voor facturatie, offertes, klanten, voertuigen en opvolging.

### Eerste gebruiker

Pakosha Auto's in Arnhem.

De eerste versie wordt afgestemd op een kleine garage met ongeveer 1 tot 3 gebruikers.

### Gebruikersrollen

**Eigenaar / beheerder**
- Beheert bedrijfsgegevens en instellingen.
- Beheert gebruikers.
- Heeft toegang tot alle relevante administratie.
- Kan klanten, voertuigen, facturen en offertes beheren.

**Medewerker**
- Kan klanten en voertuigen opzoeken.
- Kan facturen en offertes aanmaken.
- Kan werkzaamheden registreren.
- Kan opvolgacties beheren.

De exacte bevoegdheden worden tijdens het technisch ontwerp verder uitgewerkt.

---

## 4. Productscope

De applicatie bestaat uit de volgende hoofdmodules:

1. Dashboard
2. Facturen
3. Offertes
4. Klanten (CRM)
5. Voertuigen
6. Werkzaamheden / werkplaatshistorie
7. Opvolging / reminders
8. Instellingen

Facturatie is de belangrijkste module. De andere modules ondersteunen en verrijken deze functionaliteit.

### Prioriteiten

- **P0 – Essentieel:** noodzakelijk voor een bruikbare eerste versie.
- **P1 – Belangrijk:** toevoegen nadat de basis werkt.
- **P2 – Later:** uitbreiding voor verdere productontwikkeling.

---

## 5. Functionele eisen

### 5.1 Dashboard – P0

Het dashboard is het startscherm en moet vooral helpen bepalen wat er vandaag gedaan moet worden.

Het dashboard bevat:

- Snelle actie om een nieuwe factuur te maken.
- Openstaande facturen.
- Openstaande offertes.
- Opvolgacties voor vandaag.
- Belangrijke aankomende reminders.
- Recente facturen en activiteiten.

Het dashboard moet vooral een praktische takenlijst zijn. Grote grafieken en uitgebreide omzetrapportages zijn geen prioriteit.

### 5.2 Facturatie – P0

Facturatie is de belangrijkste functionaliteit van de volledige applicatie.

#### Nieuwe factuur starten

De gebruiker kan vanuit iedere belangrijke pagina direct een nieuwe factuur openen.

De factuur begint met één universeel zoekveld.

Dit zoekveld zoekt op:
- Klantnaam.
- Kenteken.
- Telefoonnummer.

De gebruiker is niet verplicht om eerst iets in te voeren. Het zoekveld is een hulpmiddel en geen verplichte stap.

#### Bestaande klant of voertuig herkennen

Wanneer een bestaande klant of voertuig wordt gevonden:

- Toon de relevante zoekresultaten.
- Laat de gebruiker de juiste klant of auto selecteren.
- Vul bekende gegevens automatisch in.
- Toon eventueel eerdere werkzaamheden of belangrijke voertuiggegevens.

Wanneer een kenteken exact overeenkomt met een bestaand voertuig, moet het systeem het bestaande voertuig hergebruiken en de bijbehorende klantrelatie tonen.

Wanneer een naam overeenkomt met meerdere klanten, mag het systeem niet zomaar één klant selecteren.

#### Nieuwe klant of voertuig invoeren

Wanneer er geen bestaande match wordt gevonden:

- Kan de gebruiker direct verder met handmatige invoer.
- Zijn niet alle velden verplicht.
- Kan de gebruiker alleen de gegevens invullen die op dat moment bekend zijn.
- Mag het aanmaken van een volledige CRM-registratie geen voorwaarde zijn om een conceptfactuur op te slaan.

Er mogen voorlopige of onvolledige CRM-profielen ontstaan wanneer dat nuttig is. Voorkom lege of betekenisloze registraties.

#### Factuurgegevens

De factuur bevat waar van toepassing:

- Klantgegevens.
- Voertuiggegevens.
- Kenteken.
- Kilometerstand.
- Factuurdatum.
- Vervaldatum.
- Factuurregels.
- Omschrijving van werkzaamheden.
- Onderdelen.
- Aantal en eenheidsprijs.
- Btw-tarief.
- Subtotaal en totaalbedrag.

De gebruiker moet gemakkelijk meerdere factuurregels kunnen toevoegen, aanpassen en verwijderen.

#### Factuurregels

Factuurregels kunnen onder andere bestaan uit:

- Arbeidsloon.
- Onderdelen.
- Reparaties.
- Onderhoud.
- Overige diensten.

De applicatie moet bedragen nauwkeurig berekenen en meerdere btw-tarieven per factuur ondersteunen.

Een standaardcatalogus met veelgebruikte werkzaamheden en onderdelen is gewenst, zodat veelvoorkomende regels snel kunnen worden toegevoegd.

De gebruiker moet prijzen en omschrijvingen op de factuur kunnen aanpassen zonder dat de originele catalogus onbedoeld verandert.

#### Concepten en definitieve facturen

Er is een duidelijk onderscheid tussen een conceptfactuur en een definitief uitgegeven factuur.

**Conceptfactuur:**
- Kan onvolledig zijn.
- Kan worden opgeslagen zonder alle klant- of voertuiggegevens.
- Krijgt nog geen definitief factuurnummer.
- Kan later verder worden aangepast.
- Mag niet verloren gaan wanneer de gebruiker de pagina verlaat.

**Definitieve factuur:**
- Wordt gecontroleerd op verplichte factuurgegevens.
- Krijgt een uniek factuurnummer.
- Wordt als PDF gegenereerd.
- Wordt inclusief de gebruikte gegevens opgeslagen.
- Mag achteraf niet ongemerkt worden gewijzigd.

Bij ontbrekende verplichte gegevens moet het systeem aangeven wat ontbreekt en de gebruiker terugbrengen naar het betreffende veld. De conceptfactuur moet behouden blijven.

Factuurnummers worden server-side toegekend en moeten uniek zijn binnen de betreffende garage en nummerreeks.

#### Factuur-PDF

Iedere definitieve factuur krijgt een professionele PDF met:

- Bedrijfsgegevens en logo.
- Klantgegevens.
- Factuurgegevens.
- Eventuele voertuiggegevens.
- Factuurregels.
- Btw-specificatie.
- Totaalbedrag.
- Betalingsgegevens en eventuele betaaltermijn.

De PDF moet op mobiel en desktop goed leesbaar zijn.

De PDF en de bijbehorende gegevens worden na uitgifte bewaard zoals ze daadwerkelijk zijn verstuurd.

### 5.3 Offertes – P0

Offertes gebruiken grotendeels dezelfde invoer als facturen.

Functionaliteiten:

- Nieuwe offerte maken.
- Bestaande klant en voertuig herkennen.
- Werkzaamheden en onderdelen toevoegen.
- Offerte als concept opslaan.
- Definitieve offerte als PDF genereren.
- Offerte als verzonden markeren.
- Offerte accepteren of afwijzen.
- Geaccepteerde offerte omzetten naar een factuur.

Bij het omzetten naar een factuur blijft de oorspronkelijke offerte behouden.

Een geaccepteerde offerte betekent niet automatisch dat de werkzaamheden zijn uitgevoerd. Dit moet apart worden bevestigd.

### 5.4 Klanten (CRM) – P0

De CRM-module bevat alle bekende klanten van de garage.

Per klant kunnen onder andere de volgende gegevens worden opgeslagen:

- Voor- en achternaam.
- Bedrijfsnaam.
- Klanttype: particulier of zakelijk.
- Telefoonnummer.
- E-mailadres.
- Factuuradres.
- Klantnummer.
- Notities.
- Gekoppelde voertuigen.
- Factuurhistorie.
- Offertehistorie.
- Contact- en opvolghistorie.

Niet alle gegevens hoeven direct bekend te zijn.

De gebruiker moet klantgegevens later kunnen aanvullen en wijzigen.

De klantpagina toont een overzicht van:
- Contactgegevens.
- Gekoppelde voertuigen.
- Eerdere facturen.
- Eerdere offertes.
- Uitgevoerde werkzaamheden.
- Openstaande opvolgacties.

### 5.5 Voertuigen – P0

De voertuigmodule bevat alle voertuigen die bij de garage bekend zijn.

Mogelijke gegevens:

- Kenteken.
- Merk.
- Model.
- Bouwjaar.
- VIN/chassisnummer.
- Brandstof.
- Kilometerstand.
- Datum laatste kilometerstand.
- APK-vervaldatum.
- Technische kenmerken die beschikbaar zijn.

Niet alle voertuiggegevens hoeven verplicht te worden ingevuld.

Een voertuig kan door verschillende klanten gebruikt of bezeten worden. Daarom mag een voertuig niet permanent aan slechts één klant gekoppeld zijn.

Het systeem moet een eigenaarshistorie kunnen bijhouden.

De voertuigpagina toont:
- Voertuiggegevens.
- Huidige en eerdere klantrelaties.
- Laatste bekende kilometerstand.
- Factuurhistorie.
- Uitgevoerde werkzaamheden.
- Belangrijke onderhoudsgegevens.
- Openstaande reminders.

### 5.6 Werkzaamheden en werkplaatshistorie – P0

Het systeem moet een overzicht opbouwen van werkzaamheden die daadwerkelijk aan een voertuig zijn uitgevoerd.

Werkzaamheden kunnen ontstaan vanuit facturen, maar moeten expliciet als uitgevoerd worden bevestigd.

Bijvoorbeeld:

Een factuur bevat:
- Olie verversen.
- Remblokken controleren.
- Distributieriem adviseren.

Alleen het verversen van olie en het controleren van de remblokken worden geregistreerd als uitgevoerd wanneer de medewerker dat bevestigt. Het advies over de distributieriem wordt niet automatisch als uitgevoerde reparatie opgeslagen.

Een werkplaatsregistratie bevat waar mogelijk:
- Klant.
- Voertuig.
- Datum.
- Kilometerstand.
- Uitgevoerde werkzaamheden.
- Gebruikte onderdelen.
- Opmerkingen.
- Gekoppelde factuur.

Zo ontstaat een bruikbare onderhoudshistorie per voertuig.

### 5.7 Opvolging en reminders – P0/P1

De opvolgingsmodule geeft medewerkers inzicht in acties die nog aandacht nodig hebben.

Er zijn twee soorten reminders:

**Automatische signalen**
- APK verloopt binnenkort.
- Periodiek onderhoud is mogelijk nodig.
- Een offerte staat al een aantal dagen open.
- Een factuur is over de vervaldatum.

**Handmatige reminders**
- Klant terugbellen.
- Klant informeren wanneer een onderdeel binnen is.
- Afspraak opvolgen.
- Offerte nabellen.
- Andere handmatige acties.

Mogelijke acties:
- Afgerond.
- Klant gebeld.
- Geen gehoor.
- Afspraak gemaakt.
- E-mail verstuurd.
- Later opvolgen.
- Niet meer relevant.

Het systeem moet dubbele actieve reminders zo veel mogelijk voorkomen en de afhandelgeschiedenis bewaren.

Automatische signalen moeten dagelijks opnieuw worden gecontroleerd. De gebruiker mag reminders zelf afhandelen.

**Belangrijk:** de eerste versie verstuurt geen automatische klantcommunicatie via e-mail of WhatsApp. De garage bepaalt zelf wanneer en hoe klanten worden benaderd.

### 5.8 Instellingen – P0

De beheerder kan instellen:

- Bedrijfsnaam.
- Adres.
- Contactgegevens.
- KvK-nummer.
- Btw-identificatienummer.
- Logo.
- Bankgegevens.
- Factuurinstellingen.
- Offerte-instellingen.
- Nummerreeksen.
- Standaard betalingstermijn.
- Standaardteksten op documenten.
- Gebruikers en rollen.

---

## 6. Belangrijkste gebruikersflows

### Flow A – Factuur na reparatie

1. Medewerker opent 'Nieuwe factuur'.
2. Medewerker zoekt optioneel op naam, kenteken of telefoonnummer.
3. Het systeem toont bestaande matches.
4. Medewerker selecteert een bestaande klant of vult handmatig gegevens in.
5. Medewerker selecteert een voertuig of vult voertuiggegevens in.
6. Medewerker voegt werkzaamheden en onderdelen toe.
7. Medewerker vult waar bekend de kilometerstand in.
8. Medewerker slaat de factuur op als concept.
9. Het systeem vult beschikbare CRM-gegevens aan.
10. Medewerker bevestigt welke werkzaamheden daadwerkelijk zijn uitgevoerd.
11. Medewerker controleert de verplichte factuurgegevens.
12. De factuur wordt definitief gemaakt.
13. Het systeem maakt een PDF en bewaart de factuurgegevens.
14. Uitgevoerde werkzaamheden worden in de werkplaatshistorie opgeslagen.
15. Relevante reminders worden bijgewerkt.

### Flow B – Nieuwe klant

1. Medewerker start een nieuwe factuur.
2. Er wordt geen bestaande klant gevonden.
3. Medewerker vult alleen de beschikbare gegevens in.
4. De factuur kan als concept worden opgeslagen.
5. Het systeem maakt waar verantwoord een nieuwe CRM-registratie.
6. Later kunnen klantgegevens worden aangevuld.

### Flow C – Bestaande klant met een nieuw voertuig

1. Medewerker zoekt op klantnaam of telefoonnummer.
2. Bestaande klant wordt gevonden.
3. Medewerker selecteert de klant.
4. Medewerker voert het nieuwe kenteken in.
5. Het systeem controleert of het voertuig al bekend is.
6. Bij een nieuwe auto wordt een voertuigregistratie aangemaakt.
7. Het voertuig wordt aan de klantrelatie gekoppeld.

### Flow D – Offerte omzetten naar factuur

1. Medewerker opent een bestaande offerte.
2. De offerte wordt als geaccepteerd gemarkeerd.
3. De medewerker opent de omzettingsactie.
4. De gegevens en regels worden overgenomen.
5. De medewerker controleert en past de factuur aan.
6. De definitieve factuur wordt aangemaakt.
7. De oorspronkelijke offerte blijft beschikbaar.

### Flow E – Reminder afhandelen

1. Medewerker opent het dashboard.
2. Een opvolgactie wordt getoond.
3. Medewerker opent de reminder.
4. Medewerker voert de actie uit.
5. Medewerker registreert het resultaat.
6. De reminder wordt afgerond, uitgesteld of aangepast.
7. De historie blijft beschikbaar.

---

## 7. UX/UI-eisen

De applicatie moet modern, overzichtelijk en praktisch zijn. Snelheid en gebruiksgemak zijn belangrijker dan veel visuele effecten.

### Desktop

- Vaste zijbalk met hoofdmodules.
- Duidelijke zoekfunctie.
- Tabellen voor facturen, klanten en voertuigen.
- Voldoende ruimte voor uitgebreide formulieren.
- Nieuwe factuur altijd gemakkelijk bereikbaar.

### Mobiel

- Responsive ontwerp.
- Geschikt voor gebruik in de werkplaats.
- Grote knoppen en invoervelden.
- Zo min mogelijk onnodige schermwisselingen.
- Nieuwe factuur met één duidelijke actie openen.
- Concepten automatisch bewaren.

Voorgestelde mobiele navigatie:
- Home.
- Klanten.
- Nieuwe factuur (centrale actie).
- Opvolging.
- Menu.

### Factuurformulier

Het factuurformulier wordt geen verplichte meerstappenwizard.

Het moet één flexibel formulier zijn waarin de gebruiker direct kan werken en aanvullende velden kan openen wanneer nodig.

---

## 8. Technische uitgangspunten

### Voorgestelde stack

| Onderdeel | Technologie |
|---|---|
| Frontend | Next.js + React |
| Programmeertaal | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase PostgreSQL |
| Authenticatie | Supabase Auth |
| Bestandsopslag | Supabase Storage |
| Hosting | Vercel |
| Versiebeheer | GitHub |
| Kentekengegevens | RDW Open Data |
| PDF-generatie | Server-side PDF-generatie |
| App-ervaring | Responsive PWA |

Er wordt één applicatie gebouwd. Geen losse applicaties of microservices.

### Multi-tenant architectuur

Hoewel Pakosha Auto's de eerste gebruiker is, moet de database vanaf het begin meerdere garages ondersteunen.

Belangrijke gegevens krijgen een `garage_id`.

Gebruikers kunnen alleen gegevens bekijken en aanpassen van garages waarvoor zij toegang hebben.

Databasebeveiliging met Row Level Security (RLS) is verplicht.

### Databasestructuur

De exacte structuur wordt in het technische ontwerp uitgewerkt. De belangrijkste entiteiten zijn:

- garages
- users / profiles
- customers
- vehicles
- vehicle_owners
- documents
- document_items
- service_records
- reminders
- customer_notes
- activity_logs
- service_catalogue

### Dataconsistentie

- Historische facturen mogen niet veranderen wanneer CRM-gegevens later worden aangepast.
- Definitieve documenten bewaren een snapshot van de gebruikte gegevens.
- Geldbedragen worden nauwkeurig berekend, zonder afhankelijkheid van onnauwkeurige floating-pointberekeningen.
- Factuurnummers worden veilig en uniek toegekend.
- Betalingsstatus en documentstatus worden apart bijgehouden.
- Back-ups en herstelmogelijkheden worden meegenomen in de technische opzet.

---

## 9. Niet-functionele eisen

### Betrouwbaarheid
De applicatie moet gegevens automatisch bewaren tijdens het werken. Een per ongeluk gesloten tabblad mag niet zomaar tot verlies van een conceptfactuur leiden.

### Beveiliging
- Beveiligde authenticatie.
- Beveiligde sessies.
- RLS op databasegegevens.
- Geen geheime API-sleutels in de frontend.
- Beperkte toegangsrechten.
- Logging van belangrijke wijzigingen.

### Privacy
- Alleen noodzakelijke gegevens opslaan.
- Persoonsgegevens beveiligen.
- Mogelijkheid om klantgegevens te corrigeren.
- Rekening houden met AVG-verplichtingen.
- Een passende bewaartermijn en verwijderprocedure ontwerpen.

### Prestaties
Veelgebruikte handelingen moeten snel reageren, waaronder:
- Nieuwe factuur openen.
- Klant zoeken.
- Kenteken zoeken.
- Factuurregels toevoegen.
- Historie bekijken.

### Compatibiliteit
De applicatie moet goed functioneren op:
- Moderne desktopbrowsers.
- Android-telefoons.
- iPhones.
- Tablets.

### Back-ups
Er moet een betrouwbare back-upstrategie zijn. Niet alleen back-ups maken, maar ook regelmatig controleren of gegevens daadwerkelijk hersteld kunnen worden.

---

## 10. Integraties en toekomstige uitbreidingen

### RDW – P1

Bij invoer van een kenteken kunnen beschikbare voertuiggegevens worden opgehaald.

Uitgangspunten:
- Handmatige invoer blijft altijd mogelijk.
- RDW-gegevens kunnen worden aangepast.
- Een tijdelijke storing mag facturatie niet blokkeren.
- Opgehaalde gegevens worden lokaal bewaard.

RDW levert geen gegevens over de eigenaar of diens contactinformatie.

### Mogelijke uitbreidingen – P2

- Voorraad- en onderdelenbeheer.
- Uitgebreidere rapportages.
- Betalingsregistratie en bankkoppelingen.
- Klantcommunicatie via e-mail en WhatsApp.
- Import van bestaande klantgegevens.
- Uitgebreidere onderhoudsplanning.
- Meerdere vestigingen.
- Abonnementen voor andere garages.
- Online klantportaal.

---

## 11. Buiten de scope van de eerste versie

De eerste versie wordt bewust beperkt gehouden.

Niet inbegrepen:
- Volledig boekhoudpakket.
- Salarisadministratie.
- Uitgebreid magazijnbeheer.
- Automatische marketingcampagnes.
- Automatische WhatsApp-berichten.
- Online betaalverwerking.
- Complexe rapportage- en BI-modules.
- Publieke registratie voor nieuwe garages.
- Abonnementsbeheer voor SaaS-klanten.

Deze functies kunnen later worden toegevoegd, maar mogen de eerste werkende versie niet vertragen.

---

## 12. Acceptatiecriteria voor de eerste bruikbare versie

De applicatie wordt pas als bruikbare MVP beschouwd wanneer onderstaande situaties werken:

1. Een gebruiker kan veilig inloggen.
2. De gebruiker kan direct een nieuwe factuur openen.
3. Zoeken op klantnaam, kenteken en telefoonnummer werkt.
4. Bestaande klanten en voertuigen worden correct herkend.
5. Een nieuwe klant of een nieuw voertuig kan tijdens facturatie worden ingevoerd.
6. Een conceptfactuur kan worden opgeslagen met onvolledige optionele gegevens.
7. Factuurregels, bedragen en btw worden correct berekend.
8. Een definitieve factuur krijgt een uniek nummer.
9. Een definitieve factuur wordt als PDF opgeslagen.
10. Historische facturen veranderen niet wanneer klant- of voertuiggegevens worden aangepast.
11. Een offerte kan worden aangemaakt en omgezet naar een factuur.
12. Uitgevoerde werkzaamheden kunnen expliciet worden geregistreerd.
13. Werkplaatshistorie is terug te vinden per voertuig.
14. Reminders kunnen worden aangemaakt, bekeken en afgehandeld.
15. De belangrijkste workflows werken op mobiel en desktop.
16. Gegevens van verschillende garages zijn strikt van elkaar gescheiden.

---

## 13. Bouwvolgorde

De ontwikkeling vindt plaats in deze volgorde:

| Fase | Onderdeel | Prioriteit |
|---|---|---|
| 1 | Definitief product- en technisch ontwerp | P0 |
| 2 | Projectstructuur en basisinterface | P0 |
| 3 | Database, authenticatie en beveiliging | P0 |
| 4 | Klanten- en voertuigbeheer | P0 |
| 5 | Facturatie en PDF-generatie | P0 |
| 6 | Offertes | P0 |
| 7 | Werkplaatshistorie | P0 |
| 8 | Dashboard en reminders | P0 |
| 9 | RDW-integratie en uitgebreide tests | P1 |
| 10 | Pilot bij Pakosha Auto's | P0 |
| 11 | Uitbreidingen en SaaS-functionaliteit | P2 |

De fases hoeven niet volledig los van elkaar gebouwd te worden. Waar logisch worden onderdelen samen getest.

---

## 14. Beslissingen die nog openstaan

Deze punten moeten vóór of tijdens de technische uitwerking definitief worden gemaakt:

1. **Factuurontwerp:** hoe moet de PDF eruitzien en welke huisstijl gebruiken we?
2. **Factuurvoorwaarden:** welke standaardbetalingstermijn en teksten worden gebruikt?
3. **Nummering:** welk format en welke nummerreeks wil Pakosha gebruiken?
4. **Betalingen:** houden we betalingen alleen handmatig bij of moet er later een bankkoppeling komen?
5. **Klantgegevens:** welke gegevens zijn in de dagelijkse praktijk echt noodzakelijk?
6. **Bestaande administratie:** moeten bestaande klanten en voertuigen geïmporteerd worden?
7. **Onderhoudsregels:** welke onderhoudsintervallen wil de garage zelf kunnen instellen?

Open punten mogen het bouwen van de basis niet onnodig blokkeren. Waar nodig werken we met configureerbare instellingen.

---

## 15. Werkwijze tijdens de ontwikkeling

De codebase op GitHub is altijd de centrale bron van waarheid.

AI-tools mogen de applicatie helpen ontwikkelen, maar moeten dit document en het technische ontwerp volgen.

### ChatGPT en Claude
- Product- en technische keuzes uitwerken.
- Databaseontwerp en architectuur voorbereiden.
- Grotere functionaliteiten implementeren.
- Code controleren en problemen analyseren.

### Google AI Studio
- Kleine bugs oplossen.
- UI-aanpassingen uitvoeren.
- Kleine QoL-features toevoegen.
- Experimenteren met onderdelen van de interface.

### Ontwikkelregels
- Werk aan één duidelijke feature tegelijk.
- Maak regelmatig Git-commits.
- Test wijzigingen voordat ze worden samengevoegd.
- Pas de architectuur niet onnodig aan voor kleine wijzigingen.
- Verander geen bestaande functionaliteit zonder de gevolgen te controleren.
- Test belangrijke workflows na iedere relevante wijziging.

---

**Einddoel:** een snelle en betrouwbare garage-applicatie waarmee Pakosha Auto's dagelijks kan factureren, klanten en voertuigen kan beheren en werkzaamheden en opvolging kan bijhouden. De eerste versie moet vooral goed werken voor de garage zelf. Pas daarna wordt het product verder uitgebouwd voor andere garages.