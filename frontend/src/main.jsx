import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [adult, setAdult] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function send() {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true); setError('');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: messages, isAdult: adult }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessages([...messages, { role: 'user', text: message }, { role: 'model', text: data.reply }]);
      setText('');
    } catch (e) {
      setError(e.message || 'Could not reach the tutor. Check your connection.');
    } finally { setBusy(false); }
  }

  return (
    <main>
      <h1>EcoSphere tutor</h1>
      <label><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} /> I am 18 or older</label>
      <section aria-live="polite">
        {messages.length === 0 && <p>Ask about a concept you’re stuck on, or ask for practice questions.</p>}
        {messages.map((m, i) => <p key={i} className={m.role}>{m.text}</p>)}
        {busy && <p>Thinking…</p>}
      </section>
      {error && <p role="alert">{error}</p>}
      <textarea rows="3" value={text} onChange={(e) => setText(e.target.value)} aria-label="Your question" />
      <button onClick={send} disabled={!adult || busy}>Ask tutor</button>
      <footer>Need urgent help? Call 112, the suicide crisis line 0800 567 567 or the GBV Command Centre 0800 428 428.</footer>
    </main>
  );
}
createRoot(document.getElementById('root')).render(<App />);
