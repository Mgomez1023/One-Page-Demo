import { useEffect, useRef, useState } from 'react';
import Rose from './Rose.jsx';
import { businesses } from '../content.js';
import { reply } from '../agent.js';

const HELLO = { from: 'us', text: 'Hi! What can I help you with today?' };

export default function Concierge() {
  const [key, setKey] = useState('spa');
  const [messages, setMessages] = useState([HELLO]);
  const [asked, setAsked] = useState([]);
  const [pick, setPick] = useState(null);
  const [thinking, setThinking] = useState(false);
  const log = useRef(null);
  const turn = useRef(0); // ignores a late reply after switching business

  const business = businesses[key];
  const say = (...next) => setMessages((all) => [...all, ...next]);

  useEffect(() => {
    // Scrolls the chat only, never the page.
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pick, thinking]);

  async function ask(question) {
    const mine = ++turn.current;
    setPick(null);
    setAsked((all) => [...all, question.chip]);
    say({ from: 'them', text: question.ask });
    setThinking(true);
    try {
      const res = await reply(business, question);
      if (mine !== turn.current) return;
      say({ from: 'us', text: res.answer });
      setPick(res.pick);
    } catch {
      if (mine !== turn.current) return;
      say({ from: 'us', text: 'I couldn’t get an answer just now. Try that one again.' });
      setAsked((all) => all.filter((chip) => chip !== question.chip));
    }
    setThinking(false);
  }

  function switchTo(next) {
    turn.current += 1;
    setKey(next);
    setMessages([HELLO]);
    setAsked([]);
    setPick(null);
    setThinking(false);
  }

  function book() {
    setPick(null);
    say(
      { from: 'them', text: business.cta },
      { from: 'us', text: 'On your site, this is where I’d send them to your booking page. If it’s a tricky one, I hand it to you.' },
    );
  }

  const left = business.questions.filter((q) => !asked.includes(q.chip));

  return (
    <section className="talk" id="talk">
      <div className="talk-intro">
        <h2>Ask what your clients ask.</h2>
        <p>Pick a business, then a question. This demo is scripted and the businesses are made up.</p>
        <div className="tabs" role="group" aria-label="Business">
          {Object.entries(businesses).map(([id, b]) => (
            <button key={id} type="button" className="chip" aria-pressed={id === key} onClick={() => switchTo(id)}>
              {b.chip}
            </button>
          ))}
        </div>
      </div>

      <div className="chat">
        <div className="chat-head">
          <Rose stem={false} viewBox="82 72 236 236" />
          <div>
            <h3>Rosebud Concierge</h3>
            <div className="muted">Demo for {business.name}</div>
          </div>
        </div>

        <div className="log" ref={log} role="log" aria-label="Chat" tabIndex={0}>
          {messages.map((m, i) => (
            <div key={i} className={`bubble ${m.from}`}>{m.text}</div>
          ))}
          {thinking && <div className="bubble us muted">Typing…</div>}
          {pick && (
            <div className="pick">
              <h4>{pick}</h4>
              <div className="muted">Your times and prices show here</div>
              <button type="button" className="button" onClick={book}>{business.cta}</button>
            </div>
          )}
        </div>

        <div className="ask">
          <div className="muted">{left.length ? 'Ask as a client' : 'That’s the demo. Try another business, or start over.'}</div>
          <div className="chips">
            {left.map((q) => (
              <button key={q.chip} type="button" className="chip" disabled={thinking} onClick={() => ask(q)}>{q.chip}</button>
            ))}
            {!left.length && <button type="button" className="chip" onClick={() => switchTo(key)}>Start over</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
