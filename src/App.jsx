import Poster from './components/Poster.jsx';
import Concierge from './components/Concierge.jsx';
import { contact } from './content.js';

export default function App() {
  return (
    <>
      <Poster />
      <main>
        <Concierge />
        <section className="close">
          <h2>Want it on your page?</h2>
          <p>I’ll set it up with your services, your prices and your booking link.</p>
          <a className="button button-light" href={contact.href}>{contact.label}</a>
        </section>
      </main>
      <footer>
        <span>Rosebud Co.</span>
        <span>Built by Martin Gomez</span>
      </footer>
    </>
  );
}
