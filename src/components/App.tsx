import React, { useState } from 'react';

export function App() {
  const [bal, setBal] = useState(50);
  const [prize, setPrize] = useState('Нажми кнопку ниже');
  const [spin, setSpin] = useState(false);

  const openCase = () => {
    if (spin || bal < 20) return;
    setBal(bal - 20);
    setSpin(true);
    setPrize('Крутим кейс...');
    setTimeout(() => {
      const items = [
        { name: 'Мишка 25⭐', val: 25 },
        { name: 'Ракета 50⭐', val: 50 },
        { name: '15 Звёзд ⭐', val: 15 },
        { name: 'Кубок 100⭐', val: 100 },
      ];
      const win = items[Math.floor(Math.random() * items.length)];
      setBal((b) => b + win.val);
      setPrize(`Выпало: ${win.name}`);
      setSpin(false);
    }, 1500);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#090d16', color: '#fff', padding: 20, fontFamily: 'sans-serif', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 30 }}>
        <b style={{ color: '#f59e0b', fontSize: 20 }}>LOOTUP</b>
        <span style={{ color: '#10b981' }}>Онлайн: 342</span>
      </div>
      <div style={{ background: '#111827', padding: 20, borderRadius: 16, marginBottom: 20 }}>
        <div style={{ fontSize: 24, fontWeight: 'bold' }}>Баланс: {bal} ⭐</div>
        <button onClick={() => setBal(bal + 50)} style={{ marginTop: 10, padding: '10px 20px', background: '#10b981', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 'bold' }}>
          + Пополнить 50 ⭐
        </button>
      </div>
      <div style={{ background: '#111827', padding: 30, borderRadius: 16 }}>
        <div style={{ fontSize: 50, marginBottom: 10 }}>🎁</div>
        <div style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 20 }}>{prize}</div>
        <button onClick={openCase} disabled={spin} style={{ width: '100%', padding: 15, background: '#ea580c', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 'bold' }}>
          {spin ? 'Открываем...' : 'Открыть кейс (20 ⭐)'}
        </button>
      </div>
    </div>
  );
}

export default App;
