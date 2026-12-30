// All the words and links you're likely to change live here.

// Add your number, e.g. '(312) 555-0123', and the red section's button becomes
// "Text Martin" with the message already written, plus a call link.
// While it's empty the button goes to `fallback`.
export const contact = {
  phone: '224-247-8165',
  message: 'Hi Martin, I saw the Rosebud demo. Can you tell me more?',
  fallback: 'https://martingomez.dev',
};

// The three points under the button. Only keep what you'll really do.
export const promises = [
  { title: 'Keeps your booking tool', text: 'It sends people to the link you already use.' },
  { title: 'Knows when to stop', text: 'Tricky questions go to you, not a guess.' },
  { title: 'Sounds like you', text: 'Your services, your prices, your words.' },
];

// Made-up businesses for the demo. Each key also picks its look:
// colors and fonts in themes.css, artwork in components/Scenes.jsx.
export const businesses = {
  spa: {
    chip: 'A spa',
    name: 'Linden Skin Studio',
    // A published Agentplace agent. Add one to any business to give it a text box.
    agentUrl: 'https://jkum3weh4glx.run.agentplace.io/',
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
      {
        chip: 'First time',
        ask: 'I’ve never had a facial. What happens?',
        answer: 'Your esthetician looks at your skin first, then picks what suits it. You just lie back. A classic facial is an easy first one.',
        pick: 'Classic facial',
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
      {
        chip: 'Pets',
        ask: 'We have two big dogs. What holds up?',
        answer: 'Harder woods like oak and hickory take scratches better, and a matte finish hides them. We can bring samples to you.',
        pick: 'In-home samples',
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
      {
        chip: 'Short on time',
        ask: 'I only have my lunch break. What can I get done?',
        answer: 'A trim or a fringe tidy is the quickest thing we do. Tell me when you’re free and I’ll point you to the short slots.',
        pick: 'Express trim',
      },
    ],
  },
};
