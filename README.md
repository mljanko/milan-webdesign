# Milan Webdesign

Next.js Website fuer Milan Webdesign.

## Development

```bash
npm run dev
```

Lokale Vorschau: http://localhost:3000

## Netlify

Build command:

```bash
npm run build
```

Die Website nutzt eine Next.js API-Route fuer das Kontaktformular. Deshalb darf
kein statischer Export (`output: "export"`) aktiviert werden.

## Environment Variables

Diese Variablen muessen in Netlify gesetzt werden:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_TO_EMAIL=info@milan-webdesign.ch
CONTACT_FROM_EMAIL=Milan Webdesign <kontakt@milan-webdesign.ch>
```

Keine echten API-Keys im Repository speichern.

## Prüfung der Optimierung

Node.js 24 wird über `.nvmrc` gewählt. Nach `npm ci`:

```bash
npm run lint
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

Die Verarbeitungstests ersetzen den E-Mail-Anbieter vollständig. Die Browser-
Formulartests fangen `/api/contact` lokal ab. Dabei werden keine echten Nachrichten
versendet. Ein echter Zustelltest benötigt eine gesonderte Freigabe und eine
anschliessende Kontrolle des Posteingangs.

## Vorschau und Freigabe

Der Optimierungsbranch ist `codex/website-optimierung-2026-12-06`. Ein Pull Request
gegen `main` kann bei bestehender Netlify-Verbindung eine Deploy Preview auslösen.
Nicht mergen und keine Produktionsveröffentlichung auslösen, bevor Milan die
Vorschau ausdrücklich freigegeben hat.

Bei einem Netlify-Build mit `CONTEXT=deploy-preview`, `branch-deploy` oder
`preview-server` wird `MILAN_PREVIEW_BUILD=true` in den Build eingebettet. Der
Formularversand ist dann auch ohne Laufzeitvariable `CONTEXT` gesperrt. Vorschauen
zeigen einen Hinweis, liefern `X-Robots-Tag: noindex, nofollow` und sperren Crawler
in `robots.txt`. Das ist keine Zugriffsbeschränkung; Vorschauinhalte können mit
Kenntnis der Adresse angesehen werden.

## Inhalte

Die Seiteninhalte und Konzeptbeispiele liegen im Repository. Es besteht keine
Sanity-Integration im geprüften Quellcode. Die Beispiele sind ausdrücklich
Konzepte und belegen keine Kundenprojekte oder gemessene Kundenwirkung.
