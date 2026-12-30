import { useEffect, useRef, useState } from 'react';
import Rose from './Rose.jsx';
import Scene from './Scenes.jsx';
import { businesses } from '../content.js';
import { reply } from '../agent.js';
import { askLive } from '../liveAgent.js';
import { useInView } from '../useInView.js';

const greet = (key) => [{ from: 'us', text: businesses[key].hello }];

export default function Concierge() {
  const [key, setKey] = useState('spa');
  const [messages, setMessages] = useState(() => greet('spa'));
  const [asked, setAsked] = useState([]);
  const [pick, setPick] = useState(null);
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState('');
  const stage = useRef(null);
  const seen = useInView(stage); // artwork and sample chat wait until it's on screen
  const touched = useRef(false); // once they tap a question, stop playing by itself
  const log = useRef(null);
  const turn = useRef(0); // ignores a late reply after switching business

  const business = businesses[key];
  const say = (...next) => setMessages((all) => [...all, ...next]);

  useEffect(() => {
    // Scrolls the chat only, never the page.
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pick, thinking]);

  // Plays the first question by itself, so people get it without tapping anything.
  useEffect(() => {
    if (!seen) return undefined;
    const id = setTimeout(() => {
      if (!touched.current) ask(business.questions[0]);
    }, 1300);
    return () => clearTimeout(id);
  }, [seen, key]);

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

  function askFromTap(question) {
    touched.current = true;
    ask(question);
  }

  async function askOwn(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || thinking) return;
    touched.current = true;
    const mine = ++turn.current;
    const reply = (words) => {
      if (mine !== turn.current) return;
      setThinking(false);
      say({ from: 'us', text: words });
    };
    setDraft('');
    setPick(null);
    say({ from: 'them', text });
    setThinking(true);
    try {
      await askLive(business.agentUrl, text, () => reply('That was the live agent. Ask it something else, or try a sample question below.'));
    } catch {
      reply('The live agent isn’t answering right now. The sample questions below still work.');
    }
  }

  function switchTo(next) {
    turn.current += 1;
    touched.current = false;
    setKey(next);
    setMessages(greet(next));
    setAsked([]);
    setPick(null);
    setThinking(false);
    setDraft('');
  }

  function book() {
    setPick(null);
    say(
      { from: 'them', text: business.cta },
      { from: 'us', text: `On your site, this is where I’d send them to your ${business.handoff}. If it’s a tricky one, I hand it to you.` },
    );
  }

  const left = business.questions.filter((q) => !asked.includes(q.chip));

  return (
    <section className="talk" id="talk">
      <div className="talk-intro">
        <h2>Ask what your clients ask.</h2>
        <p>Pick a business and see it in their colors. On the spa, type your own question and a real AI answers. The businesses are made up.</p>
        <div className="tabs" role="group" aria-label="Business">
          {Object.entries(businesses).map(([id, b]) => (
            <button key={id} type="button" className="chip" aria-pressed={id === key} onClick={() => switchTo(id)}>
              {b.chip}
            </button>
          ))}
        </div>
      </div>

      <div className="stage" data-theme={key} data-seen={seen} ref={stage}>
        {/* The made-up business's own page. Hidden on phones, where the chat fills the space. */}
        <div className="site" key={key}>
          <Scene name={key} />
          <div className="site-copy">
            <div className="site-name">{business.name}</div>
            <div>
              <h3>{business.headline}</h3>
              <p>{business.line}</p>
            </div>
            <ul>{business.services.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>

        <div className="chat">
          <div className="chat-head">
            <span className="monogram" aria-hidden="true">{business.name[0]}</span>
            <div>
              <h3>{business.name}</h3>
              <div className="powered"><Rose stem={false} viewBox="82 72 236 236" /> Rosebud Concierge</div>
            </div>
          </div>

          <div className="log" ref={log} role="log" aria-label="Chat" tabIndex={0}>
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>{m.text}</div>
            ))}
            {thinking && <div className="bubble us typing"><span className="sr">Typing</span><i /><i /><i /></div>}
            {pick && (
              <div className="pick">
                <h4>{pick}</h4>
                <div className="muted">Your times and prices show here</div>
                <button type="button" className="button" onClick={book}>{business.cta}</button>
              </div>
            )}
          </div>

          <div className="ask">
            {business.agentUrl && (
              <form className="own" onSubmit={askOwn}>
                <label className="sr" htmlFor="own-question">Ask your own question</label>
                <input
                  id="own-question"
                  value={draft}
                  maxLength={300}
                  autoComplete="off"
                  enterKeyHint="send"
                  placeholder="Ask your own question"
                  onFocus={() => { touched.current = true; }}
                  onChange={(event) => setDraft(event.target.value)}
                />
                <button type="submit" aria-label="Send" disabled={thinking || !draft.trim()}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
                </button>
              </form>
            )}
            <div className="muted">{left.length ? (business.agentUrl ? 'Or try a sample' : 'Ask as a client') : 'That’s every sample. Try another business, or start over.'}</div>
            <div className="chips">
              {left.map((q) => (
                <button key={q.chip} type="button" className="chip" disabled={thinking} onClick={() => askFromTap(q)}>{q.chip}</button>
              ))}
              {!left.length && <button type="button" className="chip" onClick={() => switchTo(key)}>Start over</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
