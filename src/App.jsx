import './App.css';
import {studio, rooms, members, trainers, sessions} from './data/studioData.js';

export default function App() {
  return (
    <main className="dashboard">
      <header>
        <p>{studio.name}</p>
        <h1>Yönetim Paneli</h1>
      </header>
      <section className="stats" aria-label="Stüdyo özeti">
        <article>
          <strong>{rooms.length}</strong>
          <p>Salon</p>
        </article>
        <article>
          <strong>{members.length}</strong>
          <p>Üye</p>
        </article>
        <article>
          <strong>{trainers.length}</strong>
          <p>Eğitmen</p>
        </article>
      </section>
      <section className="schedule">
        <h2>Bugünün ders Programı</h2>
        <table>
          <thead>
            <tr>
              <th>Saat</th><th>Ders</th>
              <th>Salon</th><th>Eğitmen</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((sessions) => (
              <tr key={sessions.id}>
                <td>{sessions.time}</td>
                <td>{sessions.lesson}</td>
                <td>{sessions.room}</td>
                <td>{sessions.trainer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}