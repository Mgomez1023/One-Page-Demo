import { createRoot } from 'react-dom/client';
import '@fontsource/gloock/400.css';
import '@fontsource-variable/hanken-grotesk';
// One display font per demo theme
import '@fontsource/marcellus/latin-400.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource-variable/syne';
import './styles.css';
import './themes.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
