import { useEffect, useState } from 'react';
import { api } from './api.js';

const STAGES = ['Applied', 'Test', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const login = (t) => { localStorage.setItem('token', t); setToken(t); };
  const logout = () => { localStorage.removeItem('token'); setToken(null); };
  return token ? <Tracker logout={logout} /> : <Login login={login} />;
}

function Login({ login }) {
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    const path = e.nativeEvent.submitter.value;
    try {
      const data = await api(path, 'POST', Object.fromEntries(new FormData(e.target)));
      login(data.token);
    } catch (err) { setError(err.message); }
  }
  return (
    <main>
      <h1>Placement Tracker</h1>
      <form onSubmit={submit}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" minLength="6" required />
        <button value="/login">Log in</button>
        <button value="/register">Create account</button>
      </form>
      <p role="alert">{error}</p>
    </main>
  );
}

function Tracker({ logout }) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => api('/applications').then(setItems);
  const run = async (action) => {
    try { setError(''); await action(); await load(); } catch (err) { setError(err.message); }
  };
  useEffect(() => { load().catch((e) => setError(e.message)).finally(() => setLoading(false)); }, []);

  function add(e) {
    e.preventDefault();
    const form = e.target;
    run(async () => {
      await api('/applications', 'POST', Object.fromEntries(new FormData(form)));
      form.reset();
    });
  }

  const isSoon = (date) => {
    if (!date) return false;
    const days = (new Date(date) - new Date(new Date().toISOString().slice(0, 10))) / 86400000;
    return days >= 0 && days <= 2;
  };
  const shown = items.filter((i) => filter === 'All' || i.stage === filter);

  return (
    <main>
      <h1>Placement Tracker</h1>
      <button onClick={logout}>Log out</button>
      <form onSubmit={add}>
        <input name="company" placeholder="Company" required />
        <input name="role" placeholder="Role" required />
        <input name="nextDate" type="date" aria-label="Next date" />
        <button>Add application</button>
      </form>
      <label>Show <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        {['All', ...STAGES].map((s) => <option key={s}>{s}</option>)}
      </select></label>
      <p role="alert">{error}</p>
      {loading && <p>Loading...</p>}
      {!loading && !shown.length && <p>No applications here yet.</p>}
      <ul>
        {shown.map((i) => (
          <li key={i._id} className={isSoon(i.nextDate) ? 'soon' : ''}>
            <span><b>{i.company}</b>, {i.role} {i.nextDate && `(next: ${i.nextDate.slice(0, 10)})`}</span>
            <select aria-label="Stage" value={i.stage}
              onChange={(e) => run(() => api(`/applications/${i._id}`, 'PATCH', { stage: e.target.value }))}>
              {STAGES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => run(() => api(`/applications/${i._id}`, 'DELETE'))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
