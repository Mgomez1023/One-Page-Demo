import { useRef } from 'react';
import Rose from './Rose.jsx';
import { useBloom } from '../useBloom.js';
import { useInView } from '../useInView.js';
import { contact, promises } from '../content.js';

// Small closed bud, used as the bullet for each point.
function Bud() {
  return (
    <svg className="bud" viewBox="140 106 122 146" aria-hidden="true">
      <path d="M204 112C160 140 146 214 200 242C254 214 246 146 204 112Z" />
      <path d="M200 242C262 220 254 158 226 134C222 172 190 190 200 242Z" />
      <path d="M200 242C140 222 144 160 172 138C176 170 226 184 200 242Z" />
    </svg>
  );
}

export default function Close() {
  const section = useRef(null);
  const open = useBloom(2800, useInView(section, 0.35));
  const { phone } = contact;
  const digits = phone.replace(/\D/g, '');
  const intl = digits.length === 10 ? `+1${digits}` : `+${digits}`;

  return (
    <section className="close" id="contact" ref={section}>
      <div className="close-copy">
        <h2>Want it on your page?</h2>
        <p>I’ll set it up with your services, your prices and your booking link.</p>
        {digits ? (
          <div className="close-actions">
            <a className="button button-light" href={`sms:${intl}?&body=${encodeURIComponent(contact.message)}`}>Text Martin</a>
            <a className="call" href={`tel:${intl}`}>or call {phone}</a>
          </div>
        ) : (
          <a className="button button-light" href={contact.fallback}>Talk to Martin</a>
        )}
        <div className="close-points">
          <Rose open={open} tone="red" className="close-rose" />
          <dl>
            {promises.map((p) => (
              <div key={p.title}><dt><Bud />{p.title}</dt><dd>{p.text}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
