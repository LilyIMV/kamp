import { DESTS, NAMES } from './data'
import type { Game } from './game'

export interface Quest { id: string; i: string; n: string; d: string; run: (g: Game) => void }

const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1])

/** Verplichte side quests per fase. */
export const QUESTS: Quest[][] = [
  [
    {
      id: 'airbnb', i: '🚫', n: 'Airbnb gecanceld!', d: 'Vind een nieuwe. Met zwembad. Elke keuze heeft een eigen voordeel.',
      run(g) {
        const panic = () => { g.setText('PANIEK!! GEEN ZWEMBAD!! De groepsapp ontploft. Lilianne ademt in een papieren zak. Kies snel opnieuw.'); g.shake() }
        g.choose('🚫 Je Airbnb is geannuleerd', 'Welke nieuwe Airbnb boek je? Let op het zwembad.', [
          ...DESTS.map((d): [string, () => void] => [d.n + ' — ' + d.b, () => {
            g.S.dest = d.n; g.S.destId = d.id
            g.solve('airbnb', 'Gered!', d.n + '. Iedereen haalt weer adem.\nVoordeel: ' + d.b + '.')
          }]),
          ['Boshut met teiltje, zonder zwembad', panic],
        ])
      },
    },
    {
      id: 'excel', i: '📊', n: 'De Excel met alle opties', d: 'Nog niet iedereen heeft gereageerd.',
      run(g) {
        const need: Record<string, number> = { Lilianne: 1, Parne: 1, Fakaka: 1, Rosanus: 1, Tjallerino: 3, Hidster: 0 }
        let open = 5
        const excuses = ['Tjallerino: "Ik kijk morgen."', 'Tjallerino: "Ik zit dubbel geboekt, momentje."']
        g.dialog('📊 Kamp_opties_v7.xlsx', 'Porren die hap! Tik iedereen aan die nog niet heeft gereageerd.\n(Hidster heeft de Excel gemaakt en staat al op groen.)',
          NAMES.map((n): [string, (b: import('./game').Btn) => void, string] => [(need[n] ? '⬜ ' : '✅ ') + n, (b) => {
            if (!need[n]) return
            if (--need[n]) { g.setText(excuses[2 - need[n]]); return }
            b.label = '✅ ' + n
            if (!--open) g.solve('excel', 'Iedereen heeft gereageerd!', 'Een historisch moment. Hidster maakt er een grafiek van.')
          }, 'alt']))
      },
    },
  ],
  [
    {
      id: 'datum', i: '📅', n: 'Prik de datum', d: 'Welk weekend kunnen alle zes?',
      run(g) {
        const no = (t: string) => () => { g.setText(t); g.shake() }
        g.dialog('📅 Welk weekend?', 'Tjallerino: "5 juli heb ik een bruiloft. Denk ik."\nParne: "19 juli is het partijcongres."\nRosanus: "26 juli heb ik Lean-examen."\nLilianne: "Ik kan altijd!!"', [
          ['5 juli', no('Tjallerino is op een bruiloft. Waarschijnlijk.'), 'alt'],
          ['12 juli', () => g.solve('datum', '12 juli!', 'Alle zes kunnen. Niemand mag nu nog iets anders plannen. Ja, jij ook, Tjallerino.'), 'alt'],
          ['19 juli', no('Parne zit op het congres (of kijkt ernaar).'), 'alt'],
          ['26 juli', no('Rosanus heeft examen.'), 'alt'],
        ])
      },
    },
    {
      id: 'porren', i: '🔔', n: 'Nog één handtekening', d: 'Tjallerino moet zich vastleggen.',
      run(g) {
        let n = 0
        const lines = ['Tjallerino: "Ja ja, komt goed."', 'Tjallerino: "Ik doe het vanavond."', 'Tjallerino: "Oké oké, waar moet ik tekenen."']
        g.dialog('🔔 Porren', 'Hoe vaak durf je te porren?', [['Nog een keer porren', () => {
          g.setText(lines[n++])
          if (n === 3) g.solve('porren', 'Getekend!', 'Tjallerino heeft zich vastgelegd. Op papier. Met een getuige.')
        }]])
      },
    },
  ],
  [
    {
      id: 'card', i: '💳', n: 'Wie betaalt de boeking?', d: 'Er moet een creditcard aan te pas komen.',
      run(g) {
        g.dialog('💳 Creditcard vereist', 'Wie voert de gegevens in?', NAMES.map((n): [string, () => void, string] => [n, () => {
          if (n === 'Hidster') return g.solve('card', 'Geboekt!', 'Hidster betaalt, als enige mens met een creditcard. Hij rekent de rente al uit.')
          g.setText(n + ' heeft geen creditcard. Niemand heeft een creditcard. Behalve...'); g.shake()
        }, 'alt']))
      },
    },
    {
      id: 'paspoort', i: '🛂', n: 'Liliannes paspoort', d: 'Ze had het nét nog.',
      run(g) {
        const spot = Math.floor(Math.random() * 6)
        const list = [['🧳 Handbagage', 'Vier opladers en een verdwaalde sok.'], ['🧥 Jaszak', 'Drie bonnetjes en een haarelastiek.'], ['🎒 Turntas', 'Magnesium. Leuk bij de douane.'], ['📚 In een boek', 'Een boek over Python, nog in folie.'], ['🧴 Toilettas', 'Zes miniflesjes, allemaal te groot.'], ['🍬 Tankstationtasje', "Een macaron-servetje. Zo'n goede herinnering."]]
        g.dialog('🛂 Waar is het paspoort?', 'Lilianne: "Niet boos worden."', list.map(([l, miss], i): [string, (b: import('./game').Btn) => void, string] => [l, (b) => {
          if (i === spot) return g.solve('paspoort', 'Gevonden!', 'Het paspoort is terecht. Lilianne vindt dit het leukste zoekspel ooit.')
          b.disabled = true; g.setText(miss); g.shake()
        }, 'alt']))
      },
    },
  ],
  [
    {
      id: 'koffer', i: '🧳', n: 'De koffer is te zwaar', d: '23,4 kg. Maximaal 23. Er moet iets uit.',
      run(g) {
        const no = (t: string) => () => { g.setText(t); g.shake() }
        g.dialog('🧳 Bagagebalie', 'De weegschaal piept. Wat gaat eruit?', shuffle<[string, () => void]>([
          ['De borrelplank van Parne', no('Parne kijkt je aan. Je bent er zelf niet blij mee. Kies iets anders.')],
          ['Een extra paar schoenen', () => g.solve('koffer', 'Precies 22,9 kg!', 'De weegschaal knikt. Rosanus klapt zacht, ze is al half in slaap.')],
          ['Het traagschuim van Fakaka', no('Fakaka: "Zonder matras vlieg ik niet." Kies iets anders.')],
        ]).map(([l, f]): [string, () => void, string] => [l, f, 'alt']))
      },
    },
    { id: 'vertraging', i: '✈️', n: 'Vlucht KOM 404', d: 'Boarding… Iedereen kijkt naar het bord.', run: (g) => g.flight() },
  ],
  [
    {
      id: 'radslag', i: '🤸', n: 'Sportactiviteit: radslag', d: 'Aan het zwembad. Hidster jureert.',
      run(g) {
        let pos = 0
        const tries: number[] = []
        g.dialog('🤸 Radslag!', 'Druk als het streepje in het groene vak staat. Drie pogingen.', [['Radslag!', () => {
          const sc = Math.max(1, Math.round(10 - Math.max(0, Math.abs(pos - 50) - 6) / 5))
          tries.push(sc)
          if (tries.length < 3) { g.setText('Poging ' + tries.length + ': een ' + sc + '.'); return }
          const sum = tries[0] + tries[1] + tries[2]
          g.solve('radslag', sum + ' van de 30', sum >= 24 ? 'Turnclubwaardig!' : sum >= 15 ? 'Netjes geland, ongeveer.' : 'Lilianne vond het evengoed de mooiste radslag ooit.')
        }]])
        g.startMeter((p) => { pos = p })
      },
    },
    {
      id: 'groen', i: '🏊', n: 'Het zwembad is groen', d: 'PANIEK. Wie stuur je eropaf?',
      run(g) {
        const lines: Record<string, string> = {
          Lilianne: 'Lilianne vindt groen ook een heel mooie kleur.',
          Fakaka: 'Fakaka raakt niets viezigs aan.',
          Rosanus: 'Rosanus tekent een procesdiagram. Zij weigert alleen de ladder op.',
          Tjallerino: 'Tjallerino heeft dan net een andere afspraak.',
          Hidster: 'Hidster googelt "groen water" en zegt dat hij dit al wist.',
        }
        g.dialog('🏊 HET ZWEMBAD IS GROEN', 'Wie stuur je eropaf?', NAMES.map((n): [string, () => void, string] => [n, () => {
          if (n === 'Parne') return g.solve('groen', 'Weer blauw!', 'Parne belde de verhuurder, een zwembadman en bijna de minister. Go getter.')
          g.setText(lines[n]); g.shake()
        }, 'alt']))
      },
    },
    {
      id: 'googel', i: '🔎', n: 'Betrap Hidster', d: 'Hij googelt zijn gelijk, midden in de discussie.',
      run(g) {
        let on = false
        let timer: ReturnType<typeof setTimeout>
        let dlgId = 0
        const next = () => {
          clearTimeout(timer)
          timer = setTimeout(() => {
            if (!g.dlg || g.dlg.id !== dlgId) return
            on = !on
            g.setText(on ? '📱 Hidster kijkt onder tafel op zijn telefoon!' : '🧐 Hidster: "Nee hoor, dat weet ik gewoon."')
            next()
          }, on ? 900 : 700 + Math.random() * 1300)
        }
        g.dialog('🔎 De discussie', '🧐 Hidster: "Een flamingo slaapt nooit op twee benen. Zeker weten."', [['BETRAPT!', () => {
          if (on) { clearTimeout(timer); g.solve('googel', 'Betrapt!', '"Ik keek alleen hoe laat het was." Op Wikipedia. Over flamingo\'s.') }
          else { g.setText('Te vroeg! Hij kijkt je heel onschuldig aan.'); g.shake() }
        }]])
        dlgId = g.dlg!.id
        next()
      },
    },
  ],
  [
    {
      id: 'lean', i: '🥋', n: 'Lean uitchecken', d: 'Zet de stappen in de goede volgorde.',
      run(g) {
        const steps = ['Koelkast leegeten', 'Afwassen', 'Vloer dweilen', 'Sleutel inleveren']
        let at = 0
        g.dialog('🥋 Het uitcheckproces', 'Rosanus: "Tik de stappen aan in de juiste volgorde. Geen verspilling."', shuffle(steps).map((t): [string, (b: import('./game').Btn) => void, string] => [t, (b) => {
          if (t !== steps[at]) { g.setText('Rosanus zucht. Dat is verspilling.'); g.shake(); return }
          b.disabled = true
          if (++at === 4) g.solve('lean', 'Vlekkeloos!', 'Rosanus overweegt jou een yellow belt te geven.')
          else g.setText('Stap ' + at + ' van 4 klopt.')
        }, 'alt']))
      },
    },
    {
      id: 'poets', i: '🧽', n: 'Grote schoonmaak', d: 'Zes plekken, zes paar handen.',
      run(g) {
        let left = 6
        const moan = ['Fakaka: "Alles behalve het afvoerputje."', 'Rosanus: "Ik schrob alleen als ik daarna mag slapen."', 'Parne: "Ik regel een schoonmaker. O wacht, dat zijn wij."', 'Lilianne: "Wat een geweldige spons!"', 'Hidster: "Volgens mijn berekening is het nu 83% schoon."']
        g.dialog('🧽 Poetsen!', 'Tik alle plekken schoon.', ['🍳 Keuken', '🚿 Badkamer', '🛋️ Bank', '🗑️ Vuilnis', '🏊 Zwembadrand', '🧀 Borrelplank'].map((t): [string, (b: import('./game').Btn) => void, string] => [t, (b) => {
          b.disabled = true; b.label = '✨ ' + t
          if (!--left) g.solve('poets', 'Spic en span!', 'Iedereen heeft meegeholpen. Tjallerino zat al op de achterbank, klaar om naar huis gereden te worden.')
          else g.setText(moan[5 - left])
        }, 'alt']))
      },
    },
  ],
]
