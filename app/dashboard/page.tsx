'use client';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, blocked: 0 });

  // Poll the API every 2 seconds
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        const data = await res.json();
        setStats(data);
      } catch (e) {
        console.error("Failed to fetch stats");
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 2000);
    return () => clearInterval(interval);
  }, []);

  const blockRate = stats.total > 0 
    ? ((stats.blocked / stats.total) * 100).toFixed(1) 
    : '0';

  return (
    <div style={styles.pageBackground}>
      <div style={styles.container}>
        <h1 style={styles.title}>🚦 API Gateway Monitor</h1>
        
        <div style={styles.grid}>
          {/* Card 1: Total Traffic */}
          <div style={styles.card}>
            <h3 style={{...styles.cardLabel, color: '#60a5fa'}}>Total Requests</h3>
            <p style={styles.number}>{stats.total}</p>
          </div>

          {/* Card 2: Blocked Traffic */}
          <div style={styles.card}>
            <h3 style={{...styles.cardLabel, color: '#f87171'}}>Blocked Requests</h3>
            <p style={styles.number}>{stats.blocked}</p>
          </div>

          {/* Card 3: Block Rate */}
          <div style={styles.card}>
            <h3 style={{...styles.cardLabel, color: '#facc15'}}>Block Rate</h3>
            <p style={styles.number}>{blockRate}%</p>
          </div>
        </div>

        <div style={styles.footer}>
          <p>Live data updating every 2 seconds via Redis</p>
        </div>
      </div>
    </div>
  );
}

// High Contrast Dark Theme Styles
const styles: any = {
  pageBackground: {
    minHeight: '100vh',
    backgroundColor: '#111827', // Very dark blue/gray
    color: '#ffffff', // Pure white text
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  container: {
    width: '100%',
    maxWidth: '900px',
    padding: '40px',
  },
  title: {
    textAlign: 'center',
    marginBottom: '50px',
    fontSize: '2.5rem',
    fontWeight: '800',
    letterSpacing: '-1px',
    color: '#f3f4f6',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
  },
  card: {
    backgroundColor: '#1f2937', // Dark gray card
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
    border: '1px solid #374151', // Subtle border
    textAlign: 'center',
  },
  cardLabel: {
    margin: '0 0 10px 0',
    fontSize: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '600',
  },
  number: {
    margin: 0,
    fontSize: '3.5rem',
    fontWeight: '700',
    color: '#ffffff',
  },
  footer: {
    marginTop: '40px',
    textAlign: 'center',
    color: '#9ca3af', // Gray text
    fontSize: '0.9rem',
  }
};