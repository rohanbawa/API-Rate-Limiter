// Simple component to test fetching
'use client';
import { useState } from 'react';

export default function Home() {
  const [data, setData] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      // We fetch from the Gateway (Port 4000), NOT directly from 3000
      const res = await fetch('http://localhost:4000/api/hello'); 
      if (res.status === 429) {
        setData('❌ RATE LIMIT EXCEEDED');
      } else {
        setData('✅ Request Successful');
      }
    } catch (err) {
      setData('Error fetching');
    }
  };

  return (
    <main style={{ padding: '50px' }}>
      <h1>Rate Limit Tester</h1>
      <button onClick={fetchData} style={{ padding: '10px 20px', fontSize: '16px' }}>
        Click me fast!
      </button>
      <p style={{ marginTop: '20px', fontSize: '20px', fontWeight: 'bold' }}>
        Status: {data}
      </p>
    </main>
  );
}