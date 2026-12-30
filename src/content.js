// All the words and links you're likely to change live here.

// Where "Want it on your page?" sends people.
// Swap for a booking link, 'tel:+1...' or 'mailto:...' when you have one.
export const contact = { label: 'Talk to Martin', href: 'https://martingomez.dev' };

// Made-up businesses for the demo. Each key also picks its look:
// colors and fonts in themes.css, artwork in components/Scenes.jsx.
export const businesses = {
  spa: {
    chip: 'A spa',
    name: 'Linden Skin Studio',
    headline: 'Skin, unhurried.',
    line: 'Facials and lashes in a quiet room.',
    services: ['Facials', 'Lash lifts', 'Waxing'],
    hello: 'Hi, welcome to Linden. What’s your skin been up to?',
    handoff: 'booking page',
    cta: 'See open times',
    questions: [
      {
        chip: 'Dull skin',
        ask: 'My skin looks really dull lately. What should I book?',
        answer: 'Sounds like a hydrating facial is a good place to start. Any allergies or recent treatments? I can pass those to your esthetician.',
        pick: 'Hydrating facial',
      },
      {
        chip: 'Lashes and a facial',
        ask: 'Can I do a lash lift and a facial together?',
        answer: 'Yes, you can do both in one visit. I’ll line them up back to back.',
        pick: 'Lash lift + facial',
      },
    ],
  },
  floors: {
    chip: 'Flooring',
    name: 'Oak & Main Floors',
    headline: 'Good floors start underneath.',
    line: 'Hardwood laid, sanded and finished.',
    services: ['Install', 'Refinish', 'Repair'],
    hello: 'Hey, Oak & Main here. What’s going on with your floors?',
    handoff: 'quote form',
    cta: 'Request a quote',
    questions: [
      {
        chip: 'Scratched floors',
        ask: 'My hardwood is all scratched up. Do I need new floors?',
        answer: 'Often not. If the boards are solid, refinishing may be enough. Someone should take a look first.',
        pick: 'On-site floor check',
      },
      {
        chip: 'Empty rental',
        ask: 'I have a rental turning over. How fast can you start?',
        answer: 'I can get the details to the crew now: address, square footage and your move-in date.',
        pick: 'Rental turnover quote',
      },
    ],
  },
  salon: {
    chip: 'A salon',
    name: 'Marlowe Hair',
    headline: 'Leave looking like you meant it.',
    line: 'Cuts and color with a point of view.',
    services: ['Cut', 'Color', 'Gloss'],
    hello: 'Hey! Thinking about a change?',
    handoff: 'booking page',
    cta: 'See open times',
    questions: [
      {
        chip: 'First visit',
        ask: 'I’ve never been before. What do I book for a big change?',
        answer: 'Start with a consultation, so your stylist can see your hair before you commit.',
        pick: 'New client consult',
      },
      {
        chip: 'Color or gloss',
        ask: 'Do I need full color or just a gloss?',
        answer: 'A gloss refreshes tone and shine. Full color covers or changes it. If you’re not covering gray, start with the gloss.',
        pick: 'Gloss appointment',
      },
    ],
  },
};
