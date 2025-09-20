import { useState, useEffect } from 'react';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const targetDate = new Date('2025-10-04T19:00:00');
    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft("Artık Başladı!");
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft(`${days}g ${hours}s ${minutes}d ${seconds}sn`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const guests = e.target.guests.value;
    fetch('/api/sendMail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, guests }),
    }).then(() => alert('Katılım bilginiz gönderildi.'));
  };

  return (
    <div>
      {/* 1. Sayfa */}
      <section className="page page1">
        <div className="overlay">
          <h1 className="title">Tuğçe <span>&</span> Tayfur</h1>
          <p className="subtitle">
            Bir ömür boyu sürecek mutluluğumuza ilk adımı atarken siz değerli dostlarımızı aramızda görmekten onur duyarız.
          </p>
          <p className="scroll">Detaylar için aşağı kaydırınız...</p>
        </div>
      </section>

      {/* 2. Sayfa */}
      <section className="page page2">
        <h2>Düğün Bilgileri</h2>
        <p><b>Adres:</b> Ezo Davet, 33 Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
        <p><b>Tarih:</b> 4 Ekim 2025 Cumartesi</p>
        <p><b>Saat:</b> 19:00</p>
        <p><b>Nikah:</b> 19:15</p>
        <a href="https://maps.google.com?q=Ezo+Davet+Avcılar" target="_blank" className="map-btn">Yol Tarifi</a>
        <div className="countdown">{timeLeft}</div>
      </section>

      {/* 3. Sayfa */}
      <section className="page page3">
        <form onSubmit={handleSubmit} className="rsvp-form">
          <label>Adınız Soyadınız:</label>
          <input type="text" name="name" required />
          <label>Katılımcı Sayısı:</label>
          <input type="number" name="guests" min="1" required />
          <button type="submit" className="submit-btn">Gönder</button>
        </form>
      </section>
    </div>
  );
}
