import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useReveal } from '../hooks/useReveal';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function GitHubGraph() {
  const [ref, visible] = useReveal();
  const [data, setData] = useState([]);
  const [status, setStatus] = useState('loading');

  const currentYear = new Date().getFullYear();
  const lastYear = currentYear - 1;

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://github-contributions-api.jogruber.de/v4/adith-v-c', {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((resData) => {
        if (!Array.isArray(resData?.contributions)) {
          throw new Error('Invalid contributions payload');
        }

        const chartData = MONTHS.map((m) => ({
          name: m,
          [lastYear]: 0,
          [currentYear]: 0,
        }));

        resData.contributions.forEach((d) => {
          const [y, mStr] = d.date.split('-');
          const year = parseInt(y, 10);
          if (year === currentYear || year === lastYear) {
            const monthIndex = parseInt(mStr, 10) - 1;
            if (chartData[monthIndex]) {
              chartData[monthIndex][year] += d.count;
            }
          }
        });

        setData(chartData);
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        console.error('GitHubGraph fetch error:', err);
        setStatus('error');
      });

    return () => controller.abort();
  }, [currentYear, lastYear]);

  const renderChartBody = (yearKey, strokeColor, gradientId) => {
    if (status === 'error') {
      return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.9rem' }}>
          <span>Unable to load GitHub activity right now.</span>
          <a
            href="https://github.com/adith-v-c"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: strokeColor, fontWeight: 600 }}
          >
            View profile on GitHub ↗
          </a>
        </div>
      );
    }

    if (!visible || status === 'loading' || data.length === 0) {
      return (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          Loading Activity...
        </div>
      );
    }

    return (
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.45} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="name"
              stroke="var(--text-muted)"
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              stroke="var(--text-muted)"
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--nav-bg)',
                borderColor: 'var(--border)',
                borderRadius: '8px',
                color: 'var(--text-h)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
              }}
              itemStyle={{ color: 'var(--text-h)' }}
              labelStyle={{ color: 'var(--text-muted)', fontWeight: 600 }}
              cursor={{ stroke: 'var(--border)', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey={yearKey}
              stroke={strokeColor}
              strokeWidth={3}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
              name={`${yearKey}`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <section id="github-graph" className="section section-alt">
      <div className="section-header">
        <span className="section-label">Consistency</span>
        <h2 className="section-title">GitHub <span className="gradient-text">Activity</span></h2>
        <p className="section-sub">Monthly coding contributions for {lastYear} and {currentYear}</p>
      </div>

      <div
        ref={ref}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          padding: '2rem',
          maxWidth: '1100px',
          margin: '0 auto',
          background: 'var(--surface)',
          borderRadius: '16px',
          border: '1px solid var(--border)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <div style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ textAlign: 'center', color: 'var(--primary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
            {lastYear} Contributions
          </h3>
          {renderChartBody(lastYear, 'var(--primary)', 'colorLastYear')}
        </div>

        <div style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ textAlign: 'center', color: 'var(--secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
            {currentYear} Contributions
          </h3>
          {renderChartBody(currentYear, 'var(--secondary)', 'colorCurrentYear')}
        </div>
      </div>
    </section>
  );
}
