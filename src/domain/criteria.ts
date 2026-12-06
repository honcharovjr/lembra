// Rating questions per media (SPEC §2). Anchor texts are for values 1–3 / 4–6 / 7–8 / 9–10.
import type { Media } from './types.ts'

export interface Criterion {
  label: string
  /** Hidden one-line question, shown in a tooltip. */
  question: string
  anchors: readonly [string, string, string, string]
}

const ATMOSPHERE: Criterion = {
  label: 'Atmosphere',
  question: 'How deep did it pull you in? Multiplies the rest.',
  anchors: ['Left me cold', 'Pleasant', 'It hit me', 'Stays for days'],
}

export const CRITERIA: Record<Media, readonly [Criterion, Criterion, Criterion, Criterion, Criterion]> = {
  music: [
    { label: 'Lyrics and imagery', question: 'Do the words paint something?', anchors: ['Flat, nothing sticks', 'A few lines stick', "Vivid, I'd quote it", 'Every line paints'] },
    { label: 'Structure and rhythm', question: 'Does it flow, do the parts fit?', anchors: ['Messy, many skips', 'Uneven', 'Flows, rare skips', 'Seamless'] },
    { label: 'Sound and performance', question: 'Vocals, beats, mix.', anchors: ['Sounds off', 'Fine', 'Great delivery', 'Every sound is right'] },
    { label: 'Personality', question: 'Could only this artist make it?', anchors: ['Anyone could', 'Familiar formula', 'Clearly them', 'Instantly theirs'] },
    ATMOSPHERE,
  ],
  film: [
    { label: 'Story', question: 'Does it pull you forward?', anchors: ['Lost me', 'Predictable', 'Gripping', "Couldn't stop"] },
    { label: 'Acting', question: 'Do you believe them?', anchors: ['Wooden', 'Fine', 'Strong', 'Unforgettable'] },
    { label: 'Visuals', question: 'Shots, color, design.', anchors: ['Flat', 'Decent', 'Beautiful', 'Every frame works'] },
    { label: 'Sound and score', question: 'Music and sound design.', anchors: ['Forgettable', 'Fine', 'Memorable', 'Iconic'] },
    ATMOSPHERE,
  ],
  book: [
    { label: 'Writing', question: 'How do the sentences feel?', anchors: ['Clunky', 'Plain', 'Beautiful', 'Every line lands'] },
    { label: 'Plot', question: 'Does it keep you turning pages?', anchors: ['Dragged', 'Okay', 'Page-turner', "Couldn't put it down"] },
    { label: 'Characters', question: 'Do they feel alive?', anchors: ['Cardboard', 'Fine', 'Real', 'Like people I know'] },
    { label: 'Ideas', question: 'Does it leave you thinking?', anchors: ['Nothing new', 'Some ideas', 'Thought-provoking', 'Changed how I see things'] },
    { label: 'Immersion', question: 'How deep did the world pull you in? Multiplies the rest.', anchors: ['Never got in', 'Pleasant', 'Lost in it', 'Still living there'] },
  ],
}
