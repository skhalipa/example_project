import { createRoot } from 'react-dom/client';
import '@/i18n';
import './index.css';
import Application from "./Application.tsx";


// Render the app
const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(<Application/>);
}

