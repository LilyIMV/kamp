# Kamp op de Mat

Een Nederlands klikspel (incremental game) over het organiseren van de zomervakantie met de turnclub.
Gemaakt met React 18, TypeScript en Vite. Geïnspireerd op [Incrafka](https://github.com/tijnschouten/incrafka).

## Draaien

```bash
npm install
npm run dev        # ontwikkelserver op http://localhost:5173
npm run build      # productiebuild in dist/
npm run preview    # de build lokaal bekijken
```

## Op een website zetten

Het is een statische site: upload de map `dist/` (die na `npm run build` ontstaat; een kant-en-klare
versie zit al in dit zipbestand) naar een willekeurige host.

- **Netlify / Cloudflare Pages / Vercel:** koppel de repo, build command `npm run build`, output directory `dist`.
  Of sleep de map `dist/` in Netlify Drop.
- **GitHub Pages (aanbevolen):** zet de projectmap in een GitHub-repo (branch `main`) en kies bij Settings → Pages → Source: *GitHub Actions*. De meegeleverde workflow `.github/workflows/deploy.yml` bouwt en publiceert dan bij elke push. Of zet de inhoud van `dist/` op de `gh-pages`-branch (of gebruik een Pages-workflow).
- **Eigen hosting:** kopieer de inhoud van `dist/` naar de webroot of een submap. De paden zijn relatief
  (`base: './'`), dus een submap werkt ook. De voortgang wordt in `localStorage` van de browser bewaard.

## Opbouw

```
src/
  data.ts        fases, vrienden, power-ups, appjes, scene-thema's en nieuwsregels
  chars.tsx      de zes personages en hun getekende gezichtjes (Avatar)
  engine.ts      pure spelregels: opbrengst per seconde, kopen, beloningen, fase-overgang
  quests.ts      de verplichte side quests per fase (incl. het vliegveld met zwart scherm en voucher)
  game.ts        klasse Game: de toestand, de acties en de hulpbot-adviezen
  useGame.ts     React-hook (useSyncExternalStore) die op wijzigingen in Game rendert
  components/    Header, Loket, Groepsapp, Doelen, Bot, Scene, Werk (tabbladen), Chrome (menu, melding, dialogen)
  styles.css     alle opmaak
```

Appjes toevoegen of aanpassen: `MSGS` in `src/data.ts` (`mc(...)` is multiple choice met het eerste antwoord goed,
`act(0|1|2, ...)` is antwoorden / duimpje / bellen).
