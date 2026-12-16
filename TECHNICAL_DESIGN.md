# Technisch Ontwerp – Garage App
## MVP voor Pakosha Auto's

**Versie:** 2.0  
**Datum:** 16 december 2026  
**Status:** Technisch ontwerp – klaar voor voorbereiding van de bouw  
**Eerste en enige gebruiker:** Pakosha Auto's

---

# 1. Doel van het technische ontwerp

We bouwen een webapplicatie voor Pakosha Auto's waarmee de garage facturen kan maken en klant- en voertuiggegevens kan beheren.

De applicatie moet eerst goed werken voor de dagelijkse praktijk van Pakosha. We bouwen dus geen algemeen SaaS-platform en proberen niet alvast alle toekomstige mogelijkheden te implementeren.

De technische basis moet:
- Eenvoudig te begrijpen zijn.
- Makkelijk aan te passen zijn met behulp van AI-tools.
- Betrouwbaar gegevens opslaan.
- Goed werken op mobiel en desktop.
- Uitbreidbaar blijven zonder onnodige complexiteit.

**Uitgangspunt: eerst een goede garage-app, daarna pas een platform.**

# 2. Technische architectuur

## 2.1 Technologiekeuze

We gebruiken de volgende stack:

| Onderdeel | Technologie | Functie |
|---|---|---|
| Frontend | Next.js + React | Applicatie en schermen |
| Programmeertaal | TypeScript | Code en typecontrole |
| Styling | Tailwind CSS | Vormgeving en responsive layout |
| UI-componenten | shadcn/ui | Herbruikbare interfacecomponenten |
| Database | Supabase PostgreSQL | Opslag van alle gegevens |
| Authenticatie | Supabase Auth | Inloggen |
| Bestandsopslag | Supabase Storage | Factuur-PDF's en afbeeldingen |
| Hosting | Vercel | Online beschikbaarheid |
| Versiebeheer | GitHub | Centrale codebase |
| Formulieren | React Hook Form + Zod | Invoer en validatie |

We gebruiken één Next.js-project. Er komt dus geen aparte backendapplicatie naast de frontend.

Supabase verzorgt de database, authenticatie en bestandsopslag.

Vercel host de applicatie en GitHub beheert de code.

## 2.2 Hoe de applicatie werkt

De globale gegevensstroom:

1. De gebruiker opent de webapplicatie.
2. De gebruiker logt in.
3. De interface toont de beschikbare gegevens.
4. Wanneer de gebruiker iets opslaat, wordt de invoer gecontroleerd.
5. De gegevens worden via Supabase opgeslagen.
6. De interface toont het opgeslagen resultaat.

Voor belangrijke handelingen, zoals een definitieve factuur maken en een factuurnummer toewijzen, gebruiken we serverfuncties.

De browser mag niet zelfstandig bepalen of een factuur definitief is of welk factuurnummer deze krijgt.

## 2.3 Eén applicatie, één garage

Voor de eerste versie gelden de volgende uitgangspunten:

- Eén garage: Pakosha Auto's.
- Eén administratie.
- Eén Supabase-database.
- Ongeveer 1 tot 3 gebruikers.
- Alle uitgenodigde gebruikers werken binnen dezelfde administratie.
- Er zijn voorlopig geen verschillende gebruikersrollen.

We gebruiken geen `garage_id` op iedere tabel en bouwen geen uitgebreide toegangsstructuur voor meerdere bedrijven.

Wanneer de applicatie later voor andere garages wordt opengesteld, kan de database worden uitgebreid.

# 3. Beveiliging en gebruikers

Ook een applicatie voor één garage moet veilig met klantgegevens omgaan. We houden de beveiliging daarom eenvoudig, maar slaan deze niet over.

## 3.1 Inloggen

Supabase Auth verzorgt het inlogsysteem.

Benodigde functionaliteit:
- Inloggen met e-mailadres en wachtwoord.
- Uitloggen.
- Wachtwoord herstellen.
- Alleen uitgenodigde gebruikers toelaten.
- Geen openbare registratie.

Er is voorlopig geen uitgebreid rollen- en rechtenbeheer.

Iedere toegelaten gebruiker heeft toegang tot de Pakosha-administratie.

## 3.2 Databasebeveiliging

We gebruiken Row Level Security (RLS) in Supabase.

Voor de eerste versie gelden eenvoudige regels:

- Alleen ingelogde gebruikers mogen applicatiegegevens bekijken.
- Alleen ingelogde gebruikers mogen gegevens aanpassen.
- Niet-ingelogde bezoekers hebben geen toegang.
- De database heeft geen publiek toegankelijke klant- of factuurgegevens.

We gebruiken geen Supabase service-role key in de frontend.

De service-role key mag uitsluitend server-side worden gebruikt wanneer dat echt nodig is.

## 3.3 Bestandsbeveiliging

Factuur-PDF's en andere interne documenten worden opgeslagen in een private Supabase Storage-bucket.

Gebruikers moeten ingelogd zijn om deze bestanden te bekijken of te downloaden.

# 4. Projectstructuur

We houden de mappenstructuur overzichtelijk. Iedere belangrijke functionaliteit krijgt een eigen map.

```text
garage-app/
│
├── docs/
│   ├── PRD.md
│   ├── TECHNICAL_DESIGN.md
│   └── DECISIONS.md
│
├── public/
│   └── assets/
│
├── src/
│   ├── app/
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── invoices/
│   │   ├── customers/
│   │   ├── vehicles/
│   │   ├── settings/
│   │   └── api/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── features/
│   │   ├── invoices/
│   │   ├── customers/
│   │   └── vehicles/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   ├── validation/
│   │   ├── pdf/
│   │   ├── money/
│   │   └── utils/
│   │
│   └── types/
│
├── supabase/
│   ├── migrations/
│   └── seed.sql
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

We maken geen ingewikkelde architectuur met tientallen losse services, repositories of abstracte lagen.

Wanneer een functionaliteit groter wordt, kunnen we de betreffende map verder indelen.

# 5. Databaseontwerp – eerste versie

De database begint met een beperkt aantal tabellen.

We bouwen alleen tabellen die nodig zijn voor de eerste werkende versie.

## 5.1 Customers

Bevat alle klantgegevens.

| Veld | Type | Omschrijving |
|---|---|---|
| id | UUID | Unieke klant-ID |
| customer_type | TEXT | Particulier of zakelijk |
| first_name | TEXT | Voornaam |
| last_name | TEXT | Achternaam |
| company_name | TEXT | Bedrijfsnaam |
| email | TEXT | E-mailadres |
| phone | TEXT | Telefoonnummer |
| address_street | TEXT | Straat |
| address_number | TEXT | Huisnummer |
| postal_code | TEXT | Postcode |
| city | TEXT | Plaats |
| country | TEXT | Land |
| notes | TEXT | Opmerkingen |
| created_at | TIMESTAMPTZ | Aanmaakdatum |
| updated_at | TIMESTAMPTZ | Laatste wijziging |

Niet alle klantgegevens hoeven verplicht te worden ingevuld.

Een klant mag gedeeltelijk zijn geregistreerd. De gebruiker kan gegevens later aanvullen.

## 5.2 Vehicles

Bevat de voertuigen die bij Pakosha bekend zijn.

| Veld | Type | Omschrijving |
|---|---|---|
| id | UUID | Unieke voertuig-ID |
| customer_id | UUID | Gekoppelde klant, optioneel |
| license_plate | TEXT | Kenteken |
| license_plate_normalized | TEXT | Kenteken zonder spaties/koppeltekens |
| make | TEXT | Merk |
| model | TEXT | Model |
| build_year | INTEGER | Bouwjaar |
| vin | TEXT | Chassisnummer |
| fuel_type | TEXT | Brandstof |
| transmission | TEXT | Transmissie |
| last_odometer_km | INTEGER | Laatste kilometerstand |
| apk_expiry_date | DATE | APK-vervaldatum |
| created_at | TIMESTAMPTZ | Aanmaakdatum |
| updated_at | TIMESTAMPTZ | Laatste wijziging |

Een voertuig kan zonder klantkoppeling bestaan.

Een voertuig met een bekend kenteken mag binnen de administratie niet dubbel worden geregistreerd.

Voor de eerste versie heeft ieder voertuig maximaal één actuele klantkoppeling. Een wijziging van de klant overschrijft die koppeling. Oude facturen bewaren hun eigen historische gegevens.

Een uitgebreidere eigenaarshistorie kan later worden toegevoegd.

## 5.3 Documents

Deze tabel bevat facturen en offertes.

| Veld | Type | Omschrijving |
|---|---|---|
| id | UUID | Unieke document-ID |
| document_type | TEXT | Invoice of quote |
| status | TEXT | Draft, issued, sent, accepted, rejected |
| document_number | TEXT | Definitief documentnummer |
| customer_id | UUID | Optionele klantkoppeling |
| vehicle_id | UUID | Optionele voertuigkoppeling |
| source_document_id | UUID | Oorspronkelijke offerte of document |
| document_date | DATE | Documentdatum |
| due_date | DATE | Vervaldatum |
| subtotal_cents | BIGINT | Bedrag exclusief btw |
| vat_total_cents | BIGINT | Btw-bedrag |
| total_cents | BIGINT | Totaalbedrag |
| payment_status | TEXT | Unpaid of paid |
| customer_data | JSONB | Ingevoerde klantgegevens van het concept |
| vehicle_data | JSONB | Ingevoerde voertuiggegevens van het concept |
| customer_snapshot | JSONB | Klantgegevens bij uitgifte |
| vehicle_snapshot | JSONB | Voertuiggegevens bij uitgifte |
| company_snapshot | JSONB | Bedrijfsgegevens bij uitgifte |
| pdf_path | TEXT | Locatie van PDF |
| created_at | TIMESTAMPTZ | Aanmaakdatum |
| updated_at | TIMESTAMPTZ | Laatste wijziging |
| issued_at | TIMESTAMPTZ | Definitieve uitgiftedatum |

De velden `customer_data` en `vehicle_data` zorgen ervoor dat een conceptfactuur ook gegevens kan bewaren wanneer er nog geen gekoppeld CRM-profiel bestaat.

De snapshots worden bij definitieve uitgifte vastgelegd.

Een definitief document mag niet ongemerkt worden aangepast wanneer de klant- of voertuiggegevens later veranderen.

De documenttabel kan later worden uitgebreid met creditnota's en aanvullende documentstatussen.

## 5.4 Document_items

Bevat de afzonderlijke regels op facturen en offertes.

| Veld | Type | Omschrijving |
|---|---|---|
| id | UUID | Unieke regel-ID |
| document_id | UUID | Gekoppeld document |
| description | TEXT | Omschrijving |
| item_type | TEXT | Arbeid, onderdeel of overig |
| quantity | NUMERIC(12,3) | Aantal |
| unit | TEXT | Eenheid |
| unit_price_cents | BIGINT | Prijs per eenheid |
| vat_rate | NUMERIC(5,2) | Btw-percentage |
| net_amount_cents | BIGINT | Bedrag exclusief btw |
| vat_amount_cents | BIGINT | Btw-bedrag |
| gross_amount_cents | BIGINT | Bedrag inclusief btw |

Een document kan meerdere regels bevatten.

Bijvoorbeeld:

- Arbeidsloon.
- Motorolie.
- Oliefilter.
- Reparatie.
- Overige werkzaamheden.

De omschrijving, prijs en het btw-tarief worden op de documentregel zelf bewaard. Een latere prijswijziging heeft geen invloed op bestaande facturen.

## 5.5 App_settings

Bevat algemene bedrijfsinstellingen voor Pakosha Auto's.

| Veld | Type | Omschrijving |
|---|---|---|
| id | UUID | Unieke instelling-ID |
| company_name | TEXT | Bedrijfsnaam |
| kvk_number | TEXT | KvK-nummer |
| vat_number | TEXT | Btw-identificatienummer |
| email | TEXT | E-mailadres |
| phone | TEXT | Telefoonnummer |
| street | TEXT | Straat |
| postal_code | TEXT | Postcode |
| city | TEXT | Plaats |
| iban | TEXT | Bankrekening |
| logo_path | TEXT | Locatie bedrijfslogo |
| default_payment_days | INTEGER | Standaard betalingstermijn |
| invoice_prefix | TEXT | Factuurnummer-prefix |
| next_invoice_number | BIGINT | Volgende factuurnummer |
| quote_prefix | TEXT | Offertenummer-prefix |
| next_quote_number | BIGINT | Volgende offertenummer |

Er is één instellingenrecord voor Pakosha.

De beheerder kan deze gegevens later via de instellingenpagina aanpassen.

## 5.6 Profiles

Bevat minimale gebruikersinformatie.

| Veld | Type | Omschrijving |
|---|---|---|
| id | UUID | Supabase Auth gebruikers-ID |
| full_name | TEXT | Naam medewerker |
| created_at | TIMESTAMPTZ | Aanmaakdatum |

Supabase Auth beheert de inloggegevens. We gebruiken `profiles` alleen voor aanvullende informatie.

---

# 6. Belangrijke facturatieprocessen

Facturatie is de belangrijkste functionaliteit. Deze moet daarom betrouwbaar zijn voordat we andere modules uitbreiden.

## 6.1 Universele zoekfunctie

De gebruiker opent direct een nieuwe factuur.

Bovenaan staat één zoekveld.

De zoekfunctie controleert:
- Klantnaam.
- Kenteken.
- Telefoonnummer.
- E-mailadres.

De volgorde van zoeken is:

1. Exact kenteken.
2. Exact telefoonnummer.
3. Exact e-mailadres.
4. Klantnaam.
5. Gedeeltelijke naam als suggestie.

Wanneer een bestaand voertuig wordt gevonden, toont het systeem de bijbehorende klant.

Wanneer meerdere klanten overeenkomen met een zoekopdracht, kan de gebruiker zelf de juiste selecteren.

Er vindt geen automatische samenvoeging plaats op basis van alleen een naam.

## 6.2 Nieuwe klant of voertuig

Wanneer er geen bestaande match wordt gevonden:

- Kan de gebruiker direct gegevens invullen.
- Zijn optionele gegevens niet verplicht.
- Kan de factuur als concept worden opgeslagen.
- Is het niet noodzakelijk om eerst naar het CRM te gaan.

Bij het opslaan wordt gecontroleerd of een bestaand record veilig kan worden hergebruikt.

Een nieuwe CRM-registratie kan worden aangemaakt wanneer er voldoende gegevens zijn en er geen dubbel record wordt gevonden.

Wanneer gegevens onvoldoende zijn om een betrouwbare registratie te maken, bewaart het systeem deze voorlopig op de conceptfactuur.

## 6.3 Conceptfacturen

Een conceptfactuur moet op ieder moment opgeslagen kunnen worden.

Het systeem bewaart:
- Klantgegevens.
- Voertuiggegevens.
- Factuurregels.
- Prijzen.
- Btw.
- Overige invoer.

De factuur hoeft nog geen definitief factuurnummer te hebben.

Het formulier krijgt autosave, zodat gegevens niet verloren gaan wanneer iemand de pagina verlaat.

## 6.4 Definitieve factuur

Wanneer de gebruiker een factuur definitief wil maken:

1. De server controleert of alle verplichte gegevens aanwezig zijn.
2. De server berekent de definitieve bedragen opnieuw.
3. De bedrijfsgegevens worden opgeslagen in een snapshot.
4. De klantgegevens worden opgeslagen in een snapshot.
5. Eventuele voertuiggegevens worden opgeslagen in een snapshot.
6. Het volgende factuurnummer wordt veilig toegewezen.
7. De factuurstatus wordt definitief.
8. De PDF wordt gegenereerd en opgeslagen.

Het definitieve document blijft behouden wanneer CRM-gegevens later worden aangepast.

### Factuurnummering

Factuurnummers worden pas toegewezen bij definitieve uitgifte.

De databasefunctie die het nummer toewijst gebruikt een transactie en vergrendelt de nummerinstelling tijdens het verhogen van het nummer.

Zo kunnen twee gebruikers niet hetzelfde factuurnummer krijgen.

Wanneer PDF-generatie mislukt, wordt de PDF opnieuw aangemaakt met hetzelfde documentnummer.

Een uitgegeven factuur wordt niet verwijderd of ongemerkt gewijzigd.

Correcties moeten via een afgesproken correctie- of creditnotaproces verlopen.

## 6.5 Bedragen en btw

Alle geldbedragen worden opgeslagen in gehele centen.

Voorbeelden:
- € 10,00 = 1000
- € 125,50 = 12550

Berekeningen worden centraal uitgevoerd met nauwkeurige decimale berekeningen. We gebruiken geen gewone JavaScript floating-pointberekeningen voor financiële totalen.

De btw wordt per factuurregel berekend en per tarief samengevat.

Voor het livegebruik moeten de btw-regels, afrondingsregels en bijzondere situaties met de boekhouder worden gecontroleerd.

---

# 7. PDF-generatie

De definitieve factuur wordt als PDF opgeslagen.

We gebruiken server-side PDF-generatie.

De eerste versie bevat:

- Logo en bedrijfsgegevens.
- Factuurnummer.
- Factuurdatum.
- Klantgegevens.
- Eventuele voertuiggegevens.
- Factuurregels.
- Btw-specificatie.
- Totaalbedrag.
- Betalingsgegevens.
- Betalingstermijn.

De PDF wordt bewaard in een private Supabase Storage-bucket.

Voorgestelde opslagstructuur:

```text
documents/
└── {document-id}/
    └── invoice.pdf
```

De PDF wordt niet automatisch vervangen wanneer klantgegevens later veranderen.

---

# 8. Ontwerp van de frontend

We bouwen één responsive interface voor desktop en mobiel.

## 8.1 Desktop

De desktopversie krijgt een vaste zijbalk met:

- Dashboard.
- Nieuwe factuur.
- Facturen.
- Offertes (na de eerste facturatiefase).
- Klanten.
- Voertuigen.
- Opvolging (later).
- Instellingen.

De hoofdinhoud wordt aan de rechterkant getoond.

## 8.2 Mobiel

De mobiele navigatie wordt eenvoudiger:

- Home.
- Klanten.
- Nieuwe factuur.
- Opvolging (later).
- Menu.

De nieuwe factuuractie moet altijd snel bereikbaar zijn.

Formulieren moeten geschikt zijn voor invoer op een telefoon, met grote invoervelden en zo min mogelijk onnodige schermwisselingen.

## 8.3 Componenten

We gebruiken shadcn/ui als basis voor veelvoorkomende interface-elementen.

We bouwen eigen componenten waar dat nodig is, bijvoorbeeld:

- CustomerSearch.
- VehicleSearch.
- InvoiceForm.
- InvoiceLineEditor.
- CustomerForm.
- VehicleForm.
- DocumentStatusBadge.

We voorkomen dat dezelfde functionaliteit op meerdere plekken opnieuw wordt gebouwd.

---

# 9. Ontwikkelomgeving en GitHub

## 9.1 GitHub

GitHub is de centrale plek waar de volledige codebase staat.

Aanbevolen branches:

- `main`: stabiele versie.
- Feature branches: nieuwe functionaliteiten en wijzigingen.

Maak regelmatig commits, zodat je altijd terug kunt naar een werkende versie.

## 9.2 Lokale ontwikkeling

De applicatie wordt lokaal ontwikkeld met VS Code en Node.js.

De lokale applicatie wordt verbonden met een ontwikkelproject in Supabase.

Voordat Pakosha de app echt gaat gebruiken, maken we een aparte productieomgeving aan.

Zo voorkom je dat testen en experimenteren invloed heeft op echte klantgegevens.

## 9.3 Databasewijzigingen

Databasewijzigingen worden vastgelegd in SQL-migrations binnen GitHub.

Voorbeeld:

```text
supabase/migrations/
├── 001_initial_setup.sql
├── 002_customers.sql
├── 003_vehicles.sql
├── 004_documents.sql
└── 005_rls_policies.sql
```

Een wijziging wordt eerst getest voordat deze naar productie gaat.

We passen de productiedatabase niet zomaar handmatig aan.

## 9.4 Omgaan met AI-tools

ChatGPT en Claude kunnen worden ingezet voor:
- Architectuur.
- Grotere functionaliteiten.
- Databaseontwerp.
- Complexe bugs.
- Code reviews.

Google AI Studio kan worden ingezet voor:
- Kleine bugs.
- Styling.
- UI-aanpassingen.
- Kleine QoL-features.

Alle tools werken vanuit dezelfde GitHub-codebase.

De PRD en dit technische ontwerp zijn de belangrijkste richtlijnen.

Bij iedere grotere wijziging wordt eerst gecontroleerd welke bestanden en bestaande functies geraakt kunnen worden.

---

# 10. Teststrategie

We testen tijdens het bouwen, niet alleen aan het einde.

## 10.1 Belangrijke tests

**Klantbeheer**
- Nieuwe klant toevoegen.
- Bestaande klant zoeken.
- Klantgegevens aanpassen.
- Onvolledige klant opslaan.

**Voertuigbeheer**
- Voertuig toevoegen.
- Zoeken op kenteken.
- Bestaand kenteken herkennen.
- Voertuig zonder klant opslaan.

**Facturatie**
- Nieuwe factuur openen.
- Bestaande klant herkennen.
- Nieuwe klant invoeren.
- Factuur als concept opslaan.
- Factuur opnieuw openen.
- Meerdere regels toevoegen.
- Btw berekenen.
- Definitieve factuur maken.
- PDF genereren.
- Historische factuur controleren na wijziging van klantgegevens.

**Beveiliging**
- Niet-ingelogde gebruiker kan geen gegevens bekijken.
- Gebruikers kunnen geen interne documenten publiek openen.
- Service-role key is niet aanwezig in de browser.
- Gebruikers die zijn uitgenodigd krijgen alleen de bedoelde toegang.

## 10.2 Responsive testen

Alle belangrijke schermen worden gecontroleerd op:

- Desktop.
- Tablet.
- Mobiel.

De factuurflow krijgt hierbij de meeste aandacht.

---

# 11. Bouwvolgorde – eerste versie

We bouwen de applicatie in kleine, afgeronde stappen.

| Stap | Onderdeel | Resultaat |
|---|---|---|
| 1 | Next.js-project opzetten | Werkend lokaal project |
| 2 | GitHub koppelen | Centrale codebase |
| 3 | Supabase koppelen | Databaseverbinding |
| 4 | Authenticatie | Veilig kunnen inloggen |
| 5 | Basislayout | Navigatie en responsive interface |
| 6 | Klantenbeheer | Klanten toevoegen en zoeken |
| 7 | Voertuigbeheer | Voertuigen toevoegen en zoeken |
| 8 | Universele zoekfunctie | Klanten en voertuigen herkennen |
| 9 | Factuurconcepten | Facturen kunnen opslaan |
| 10 | Factuurregels | Werkzaamheden en bedragen invoeren |
| 11 | Btw-berekening | Correcte factuurtotalen |
| 12 | Definitieve facturen | Nummering en uitgifte |
| 13 | PDF-generatie | Professionele factuur-PDF |
| 14 | Dashboard | Overzicht van belangrijke acties |
| 15 | Testen | Klaar voor pilotgebruik |

We gaan pas naar de volgende stap wanneer de vorige stap voldoende getest is.

---

# 12. Uitbreidingen op termijn

Deze onderdelen horen niet bij de eerste technische implementatie. We houden ze wel in gedachten bij toekomstige verbeteringen.

## Fase 2 – Dagelijks gebruik uitbreiden

### Offertes
- Offertes aanmaken.
- Offertes opslaan als concept.
- Offertes definitief maken en als PDF genereren.
- Offertes accepteren of afwijzen.
- Offertes omzetten naar facturen.

### Betalingen
- Betalingen registreren.
- Gedeeltelijke betalingen ondersteunen.
- Openstaand bedrag berekenen.
- Betalingshistorie bewaren.

### Werkplaatshistorie
- Uitgevoerde werkzaamheden registreren.
- Werkzaamheden koppelen aan voertuig en klant.
- Kilometerstanden bewaren.
- Eerdere reparaties bekijken.

### Opvolging
- Handmatige reminders.
- APK-signalen.
- Onderhoudssignalen.
- Openstaande offertes opvolgen.
- Vervallen facturen opvolgen.

## Fase 3 – Automatisering

### RDW-integratie
- Kenteken opzoeken.
- Merk en model automatisch invullen.
- Beschikbare voertuiggegevens ophalen.
- APK-vervaldatum ophalen.
- Handmatige invoer als alternatief behouden.

### Onderhoud en onderdelen
- Standaardwerkzaamheden.
- Onderdelencatalogus.
- Veelgebruikte factuurregels.
- Onderhoudsintervallen.
- Aanbevelingen voor toekomstig onderhoud.

### Uitgebreider dashboard
- Omzetoverzicht.
- Openstaande facturen.
- Maandelijkse rapportages.
- Werkplaatsoverzicht.

## Fase 4 – Voorbereiding op meerdere garages

Pas wanneer de applicatie goed werkt bij Pakosha onderzoeken we:

- Meerdere garages.
- Garageaccounts.
- Scheiding van klantgegevens.
- Verschillende gebruikersrollen.
- Uitgebreidere rechtenstructuur.
- Multi-tenant databasearchitectuur.
- Abonnementen en betalingen.
- Onboarding van nieuwe garages.

De bestaande database en applicatie worden dan stap voor stap aangepast. We bouwen dit nu niet alvast in.

---

# 13. Belangrijke aandachtspunten vóór livegebruik

### 13.1 Facturatie en btw

De eerste facturatiefunctie moet de normale facturen voor reparaties en onderhoud ondersteunen.

Pakosha verkoopt daarnaast ook auto's. Voor die verkoop moeten we afzonderlijk bepalen welke btw-regelingen nodig zijn, waaronder eventueel de margeregeling.

De eerste versie mag niet zonder controle worden gebruikt voor transacties waarvoor de juiste fiscale verwerking nog niet is uitgewerkt.

Ook correcties van definitieve facturen, creditnota's en de geldende bewaarplichten moeten vóór volledig productiegebruik zijn geregeld.

### 13.2 Back-ups

We moeten een betrouwbare back-upstrategie inrichten voor:
- Databasegegevens.
- Factuur-PDF's.
- Bedrijfslogo's en andere bestanden.

We testen ook of de gegevens daadwerkelijk hersteld kunnen worden.

### 13.3 Productieomgeving

Voor echt gebruik maken we een aparte productieomgeving aan.

In de ontwikkelomgeving gebruiken we fictieve gegevens.

Echte klantgegevens worden niet gebruikt voor experimenten met AI-tools of gedeeld in openbare repositories.

---

# 14. Besluit

De eerste versie wordt uitsluitend gebouwd voor Pakosha Auto's.

De technische basis blijft bewust eenvoudig:

- Eén Next.js-app.
- Eén Supabase-database.
- Eén administratie.
- Eenvoudige authenticatie.
- Basisbeveiliging met RLS.
- Een overzichtelijk databaseschema.
- Facturatie als centraal onderdeel.

We voegen geen functionaliteit toe alleen omdat die later misschien handig kan zijn.

De uitbreiding naar meerdere garages, extra automatiseringen en uitgebreid CRM-beheer komt pas wanneer de eerste versie stabiel en bruikbaar is.

**Het succes van de eerste versie wordt bepaald door hoe goed Pakosha er dagelijks mee kan werken, niet door hoeveel toekomstige functies de architectuur alvast ondersteunt.**