export const SITE_URL = 'https://bludle.com';

export const games = [
  {
    slug: 'werdle', name: 'Werdle', category: 'Word', image: '/images/werdle.png',
    description: 'Play Werdle free: solve a five-letter daily word in five tries, reveal its origin, or switch to unlimited practice with no sign-up.',
    format: 'Daily puzzle and unlimited practice', round: 'About 3–5 minutes',
    how: 'Enter any five letters; guesses do not need to be valid words. Green letters are correct, amber letters belong elsewhere, and grey letters are not in the answer. Find the word within five tries.',
    why: 'Werdle keeps the familiar deduction loop but adds a word-origin reveal, so every solved puzzle ends with something worth learning.',
    related: ['glyph', 'borrowedletters', 'wordmash']
  },
  {
    slug: 'bludle', name: 'Bludle', category: 'Word', image: '/images/bludle.jpg',
    description: 'Play Bludle free and decode a five-letter word from shades of blue, with A at the light end and Z at the darkest end of the alphabet spectrum.',
    format: 'Daily visual word puzzle', round: 'About 2–4 minutes',
    how: 'Read each blue tile as a letter value: A is the lightest end of the scale and Z is the darkest. Translate the five shades, submit a word, and use the new colour evidence to refine it.',
    why: 'Bludle turns spelling into visual decoding. The alphabet-to-colour mapping never changes, so pattern recognition improves naturally with repeated play.',
    related: ['afterimage', 'colormatch', 'shiftyfades']
  },
  {
    slug: 'codle', name: 'Codle', category: 'Word', image: '/images/codle.jpg',
    description: 'Play Codle free and decode five-letter word ciphers built from shifting, mirroring, reversing and alternating alphabet rules.',
    format: 'Progressive code-breaking rounds', round: 'About 3–6 minutes',
    how: 'Study the encoded word and the active rule, then reverse that transformation to recover the answer. Later rounds combine less familiar rules and require closer comparison.',
    why: 'Each puzzle asks you to understand a transformation rather than memorise a single offset, making Codle a compact test of language and logical flexibility.',
    related: ['borrowedletters', 'wordmash', 'glyph']
  },
  {
    slug: 'connex', name: 'Connex', category: 'Word', image: '/images/connex.png',
    description: 'Looking for games like Connections? Play Connex free and sort sixteen words into four hidden groups by finding the precise link shared by each set.',
    format: 'Browser word-association puzzle', round: 'About 5–10 minutes',
    how: 'Select four words that share a precise connection and submit the group. Correct groups lock into place; incorrect attempts encourage you to reconsider overlaps and red herrings.',
    why: 'Connex rewards lateral thinking because plausible relationships often cross the intended groups. The challenge is finding the most exact explanation.',
    related: ['wordmash', 'borrowedletters', 'glyph']
  },
  {
    slug: 'wordmash', name: 'Word Mash', category: 'Word', image: '/images/wordmash.svg',
    description: 'Build a chain of overlapping words by finding the shared letters that join one answer to the next.',
    format: 'Daily overlap puzzle', round: 'About 3–5 minutes',
    how: 'Use the clues to solve neighbouring words, then inspect where the end of one answer can become the beginning of another. Every overlap must make the whole chain work.',
    why: 'Word Mash combines clue solving with structural reasoning: a likely answer is only useful when it also supports its neighbours.',
    related: ['borrowedletters', 'connex', 'werdle']
  },
  {
    slug: 'glyph', name: 'Glyph', category: 'Word', image: '/images/werdle.png',
    description: 'Guess five daily words from their typographic silhouettes. Use the shape of lowercase letters and optional clues before the answers are revealed.',
    format: 'Five daily silhouette puzzles', round: 'About 3–6 minutes',
    how: 'Inspect the outline made by ascenders, descenders and letter widths. Enter a word that fits the silhouette, or reveal an optional clue when shape alone is not enough.',
    why: 'Glyph makes the normally invisible shape of written language into the clue, producing a word game that feels distinct from letter-colour deduction.',
    related: ['bludle', 'werdle', 'borrowedletters']
  },
  {
    slug: 'borrowedletters', name: 'Borrowed Letters', category: 'Word', image: '/images/wordmash.svg',
    description: 'Repair five clue answers whose misplaced letters have been passed around a circular chain.',
    format: 'Daily circular word puzzle', round: 'About 5–8 minutes',
    how: 'Solve each clue, spot the letter that does not belong, and move the borrowed letters between neighbouring answers until every word is repaired.',
    why: 'Every answer affects two others, so progress comes from combining vocabulary with whole-system reasoning rather than solving clues in isolation.',
    related: ['wordmash', 'glyph', 'codle']
  },
  {
    slug: 'wordbridge', name: 'Word Bridge', category: 'Word', image: '/images/game-screens/wordbridge.png',
    description: 'Play a free daily linking word game. Find the one middle word that completes two familiar compound words or phrases in three attempts.',
    format: 'One daily linking-word puzzle', round: 'About 1–3 minutes',
    how: 'Read the two outer words and enter one bridge word that forms a familiar connection with both. You have three attempts, and a clue appears after the first miss.',
    why: 'Every answer must work in two directions at once, combining vocabulary with a compact flash of lateral thinking.',
    related: ['wordmash', 'connex', 'borrowedletters']
  },
  {
    slug: 'rulebreaker', name: 'Rulebreaker', category: 'Word', image: '/images/game-screens/rulebreaker.png',
    description: 'Play a free daily cipher game. Build, tune and reorder live transformation rules until an encrypted phrase becomes readable.',
    format: 'One daily cipher plus guided training', round: 'About 3–8 minutes',
    how: 'Add rule modules to the machine, adjust their direction or value, and change their order. Every edit updates the output instantly; lock the decode when the complete phrase is restored.',
    why: 'Rulebreaker makes the decoding method itself the answer. Players learn each transformation by experimenting with a live pipeline instead of typing a guessed phrase.',
    related: ['wordbridge', 'codle', 'borrowedletters']
  },
  {
    slug: 'shiftyfades', name: 'Shifty Fades', category: 'Colour', image: '/images/shifty.png',
    description: 'Find the exact target colour among near matches across fifty increasingly subtle levels.',
    format: 'Fifty progressive levels', round: 'About 2–8 minutes',
    how: 'Compare the target with the candidate swatches and select the exact match. Differences become smaller as the level rises, so early instinct gives way to careful comparison.',
    why: 'The difficulty curve is visible and immediate: the task never changes, but your eye must become more precise.',
    related: ['colormatch', 'guesshue', 'tintuition']
  },
  {
    slug: 'colormatch', name: 'Colour Match', category: 'Colour', image: '/images/cm.jpg',
    description: 'Play a free online colour matching game: mix red, green and blue (RGB) to match the target color, then see how close you got. New daily colour, no download.',
    format: 'One daily target and one submission', round: 'About 2–4 minutes',
    how: 'Study the target, adjust the red, green and blue controls, and submit your closest mix. The result reveals the target RGB beside your values and scores the total channel difference.',
    why: 'Colour Match turns an intuitive visual judgement into understandable numeric feedback without revealing the answer before commitment.',
    related: ['tintuition', 'afterimage', 'shiftyfades']
  },
  {
    slug: 'afterimage', name: 'Afterimage', category: 'Colour', image: '/images/cm.jpg',
    description: 'Take a free online colour memory test. Study a colour, let it disappear, then rebuild it from memory with RGB controls across five rounds.',
    format: 'Five daily memory rounds', round: 'About 4–7 minutes',
    how: 'Study each colour during the viewing phase. Once it vanishes, reconstruct it with the RGB controls and submit to see the target and your remembered mix together.',
    why: 'Removing the reference separates colour memory from ordinary matching and shows how quickly a precise visual impression drifts.',
    related: ['colormatch', 'deadcentre', 'seequence']
  },
  {
    slug: 'secondsight', name: 'Second Sight', category: 'Colour', image: '/images/game-screens/secondsight.png',
    description: 'Take a free colour perception test. Remember two fleeting colours and identify whether the second became brighter, darker or shifted in hue.',
    format: 'Ten daily colour comparisons', round: 'About 3–5 minutes',
    how: 'Study one colour, hold it through a blank interval, then study a second. Decide whether the second became lighter, darker, more vivid, more muted, redder, greener, yellower or bluer.',
    why: 'The colours never appear together until after the answer. Each round changes exactly one perceptual dimension, turning colour memory into clear, learnable feedback.',
    related: ['afterimage', 'colormatch', 'guesshue']
  },
  {
    slug: 'chromalock', name: 'Chroma Lock', category: 'Colour', image: '/images/shifty.png',
    description: 'Stop a cycling colour at the instant it matches the target in a compact visual timing puzzle.',
    format: 'Progressive timing challenge', round: 'About 2–5 minutes',
    how: 'Memorise the target colour, watch the active colour cycle, and lock it when the two match. Accurate stops advance the run while misses expose the difference.',
    why: 'Chroma Lock mixes perception with timing: recognising the correct colour is only half the problem; you must act at the right instant.',
    related: ['secondsight', 'shiftyfades', 'colormatch']
  },
  {
    slug: 'guesshue', name: 'Guess Hue', category: 'Colour', image: '/images/hue.png',
    description: 'Test your colour vision by spotting the different colour in four seconds. Each correct answer makes the next hue difference harder to see.',
    format: 'Endless four-second rounds', round: 'Usually 1–5 minutes',
    how: 'Scan the colour grid and select the tile whose hue differs from the rest. A correct choice extends the streak and reduces the colour gap; a miss ends the run.',
    why: 'The four-second limit keeps perception instinctive, while the adaptive hue gap gives every streak a natural difficulty curve.',
    related: ['colormatch', 'shiftyfades', 'secondsight']
  },
  {
    slug: 'tintuition', name: 'Tintuition', category: 'Colour', image: '/images/tintuition.png',
    description: 'Match colours by eye using HSL controls, build combos and climb through increasingly exact ranks.',
    format: 'Ranked colour-matching run', round: 'About 3–8 minutes',
    how: 'Adjust hue, saturation and lightness until your colour looks like the target, then lock the answer. Accuracy and remaining time combine into points and combo progress.',
    why: 'HSL mirrors the way people describe colour—tone, intensity and lightness—making the feedback easier to learn from than raw guessing.',
    related: ['colormatch', 'afterimage', 'shiftyfades']
  },
  {
    slug: 'hunt', name: 'XY Marks the Spot', category: 'Logic', image: '/images/hunt.png',
    description: 'Use coordinate, direction and distance clues to locate hidden treasure before your limited scans run out.',
    format: 'Guided demo then puzzle rounds', round: 'About 3–6 minutes',
    how: 'Choose a coordinate to scan. The game reports the direction and distance to the hidden point; combine successive clues to eliminate locations and make the final find.',
    why: 'The required demonstration teaches the coordinate idea with visible possibilities, while real rounds remove those highlights and leave the deduction to you.',
    related: ['deadcentre', 'seequence', 'heardle']
  },
  {
    slug: 'seequence', name: 'Seequence', category: 'Logic', image: '/images/seequence.jpg',
    description: 'Memorise a colour sequence, then reproduce the exact pattern after it disappears.',
    format: 'Progressive memory streak', round: 'About 2–6 minutes',
    how: 'Watch the sequence without making choices, hold the order in memory, and reproduce it only when playback ends. Longer patterns follow successful answers.',
    why: 'The interface separates watching from answering, so the challenge measures the sequence you retained rather than your ability to copy it live.',
    related: ['heardle', 'afterimage', 'deadcentre']
  },
  {
    slug: 'deadcentre', name: 'Dead Centre', category: 'Logic', image: '/images/hunt.png',
    description: 'Take a free spatial memory test. Memorise a target, wait for it to disappear and place its centre across eight increasingly difficult rounds.',
    format: 'Eight daily spatial rounds', round: 'About 3–5 minutes',
    how: 'Study the target while the canvas is passive. When it disappears and the guessing phase begins, place one marker where you remember its centre and receive a distance score.',
    why: 'Changing target sizes and positions make each round a clean test of spatial memory rather than cursor tracking.',
    related: ['afterimage', 'hunt', 'trak']
  },
  {
    slug: 'heardle', name: 'Heardle', category: 'Audio', image: '/images/heardle.png',
    description: 'Listen to a sequence of musical notes, then recreate the melody from memory before your lives run out.',
    format: 'Melody memory game', round: 'About 2–5 minutes',
    how: 'Play the target melody, remember the order of its notes, then select C, D, E, F and G to rebuild the sequence. Submit the composition to score it; successful rounds become longer and introduce more notes.',
    why: 'Heardle combines musical listening with sequence memory: it asks you to reproduce an original note pattern, not identify a commercial song or artist.',
    related: ['seequence', 'afterimage', 'deadcentre']
  },
  {
    slug: 'reaction', name: 'Reaction', category: 'Speed', image: '/images/reaction.jpg',
    description: 'Take a free online reaction time test, measure your response in milliseconds and compare each result with your personal reaction-speed history.',
    format: 'Repeatable reaction trials', round: 'Under 2 minutes',
    how: 'Start a trial, wait without anticipating, and respond the moment the visual signal changes. Repeated attempts produce a more useful picture than a single lucky click.',
    why: 'The restrained presentation keeps attention on the signal and makes it easy to compare attempts without downloads or setup.',
    related: ['alternate', 'guesshue', 'trak']
  },
  {
    slug: 'arcshift', name: 'Arc Shift', category: 'Speed', image: '/images/game-screens/arcshift.png',
    description: 'Time one tap as a runner crosses a shrinking target arc, then adapt as every successful hit reverses its direction and increases the speed.',
    format: 'Unlimited one-button arcade runs', round: 'Usually 1–4 minutes',
    how: 'Start the runner, then tap, click or press Space only while it is inside the bright target arc. Every hit scores, reverses direction and makes the next target smaller; three misses end the run.',
    why: 'A single action creates a demanding rhythm game because every success changes the direction, target position and timing window. There are no controls to learn, but the precision ceiling keeps rising.',
    related: ['reaction', 'alternate', 'chromalock']
  },
  {
    slug: 'alternate', name: 'Alternate', category: 'Speed', image: '/images/alternate.jpg',
    description: 'React to each colour switch and stretch a five-second time budget through a fast sequence of accurate responses.',
    format: 'Five-second reaction run', round: 'Under 1 minute',
    how: 'Wait for the state to switch, respond immediately, and repeat. Correct reactions preserve the run; hesitation consumes the shared clock.',
    why: 'Alternate replaces a conventional submitted score with an immediate personal run, keeping the ending quick and replayable.',
    related: ['reaction', 'arcshift', 'shiftyfades']
  },
  {
    slug: 'trak', name: 'Trak', category: 'Speed', image: '/images/trak.png',
    description: 'Follow a moving signal after it disappears and stop it inside changing targets on lines, curves, circles and shaped tracks.',
    format: 'Progressive visual tracking levels', round: 'About 2–6 minutes',
    how: 'Watch the signal establish its speed and path. Continue tracking it mentally after it vanishes, then stop it when you believe it has entered the target zone.',
    why: 'Later tracks add curves, loops, letter-like paths and smaller stopping zones, expanding one simple timing action into a varied focus challenge.',
    related: ['arcshift', 'reaction', 'deadcentre']
  }
];

export const gameBySlug = new Map(games.map(game => [game.slug, game]));

export const hubs = [
  ['wordle-alternatives', 'Wordle alternatives', ['werdle', 'bludle', 'codle', 'glyph']],
  ['daily-word-games', 'Daily word games', ['werdle', 'wordbridge', 'rulebreaker', 'glyph', 'borrowedletters']],
  ['colour-puzzle-games', 'Colour puzzle games', ['colormatch', 'afterimage', 'secondsight', 'tintuition']],
  ['reaction-games', 'Reaction games', ['reaction', 'arcshift', 'alternate', 'trak']],
  ['free-browser-games', 'Free browser games', ['werdle', 'wordbridge', 'colormatch', 'reaction']],
  ['no-download-games', 'No-download games', ['bludle', 'wordmash', 'tintuition', 'deadcentre']],
  ['brain-training-games', 'Brain training games', ['seequence', 'deadcentre', 'connex', 'codle']],
  ['logic-puzzle-games', 'Logic puzzle games', ['hunt', 'connex', 'borrowedletters', 'codle']]
].map(([slug, name, games]) => ({ slug, name, games }));

export function relatedHubsFor(hub) {
  const index = hubs.findIndex(candidate => candidate.slug === hub.slug);
  const neighbours = [hubs[(index - 1 + hubs.length) % hubs.length], hubs[(index + 1) % hubs.length]];
  const closest = hubs
    .filter(candidate => candidate.slug !== hub.slug)
    .map(candidate => ({ ...candidate, overlap: candidate.games.filter(slug => hub.games.includes(slug)).length }))
    .sort((a, b) => b.overlap - a.overlap || a.name.localeCompare(b.name))
    .slice(0, 2);
  return [...new Map([...closest, ...neighbours].map(candidate => [candidate.slug, candidate])).values()];
}

export const utilityPaths = [
  '404.html', 'alex/index.html', 'benefits/index.html', 'blogs/about.html',
  'game/nerdle.html', 'imageedit/index.html', 'push/index.html', 'shapecut/index.html'
];
