import Poster from './components/Poster.jsx';
import Concierge from './components/Concierge.jsx';
import Close from './components/Close.jsx';

export default function App() {
  return (
    <>
      <Poster />
      <main>
        <Concierge />
        <Close />
      </main>
      <footer>
        <span>Rosebud Co.</span>
        <span>Built in Chicago by <a href="https://martingomez.dev">Martin Gomez</a></span>
      </footer>
    </>
  );
}
