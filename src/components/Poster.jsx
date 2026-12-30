import Rose from './Rose.jsx';
import { useBloom } from '../useBloom.js';

export default function Poster() {
  const open = useBloom();
  return (
    <header className="poster">
      <div className="brand">Rosebud Co.</div>
      <h1>Turn<br />browsers<br />into<br />bookings.</h1>
      <div className="poster-lower">
        <Rose open={open} className="poster-rose" />
        <p>Rosebud Concierge answers your clients’ questions, helps them choose, and sends them to book.</p>
      </div>
      <a className="button" href="#talk">Talk to it</a>
    </header>
  );
}
