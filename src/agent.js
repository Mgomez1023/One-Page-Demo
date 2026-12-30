// Answers the sample question chips from content.js.
// Typed questions go to the real agent instead: see liveAgent.js.

export async function reply(business, question) {
  await new Promise((done) => setTimeout(done, 1000)); // feels like a reply, not a page swap
  return { answer: question.answer, pick: question.pick };
}
