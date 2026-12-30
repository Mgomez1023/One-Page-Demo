// The one place the chat gets its answers.
//
// Right now it returns the scripted answers from content.js. To go live, replace
// the body of reply() with a call to your own server route, for example:
//
//   const res = await fetch('/api/concierge', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ business: business.name, question: question.ask }),
//   });
//   if (!res.ok) throw new Error('Concierge is unavailable');
//   return res.json();   // { answer, pick }
//
// Keep API keys in that server route. Anything in src/ ships to the browser.

export async function reply(business, question) {
  await new Promise((done) => setTimeout(done, 1000)); // feels like a reply, not a page swap
  return { answer: question.answer, pick: question.pick };
}
