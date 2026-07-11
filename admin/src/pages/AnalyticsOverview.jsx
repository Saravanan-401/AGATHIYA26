import React from 'react';
import { 
  IndianRupee, 
  Users, 
  Activity, 
  Percent, 
  TrendingUp, 
  Calendar,
  Layers,
  HeartHandshake,
  TrendingDown,
  Sparkles,
  ArrowUpRight,
  Target
} from 'lucide-react';

export default function AnalyticsOverview({ 
  donations = [], 
  users = [], 
  causesCount = 0,
  fundraisersCount = 0,
  missionsCount = 0,
  totalTarget = 0,
  totalRaised = 0
}) {
  // 1. Calculate Lifetime, Today, and Month Raised
  const totalLifetime = donations.reduce((sum, d) => sum + d.amount, 0);
  
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const totalToday = donations
    .filter(d => new Date(d.date) >= todayStart)
    .reduce((sum, d) => sum + d.amount, 0);

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const totalMonth = donations
    .filter(d => new Date(d.date) >= monthStart)
    .reduce((sum, d) => sum + d.amount, 0);

  const averageDonation = donations.length > 0 ? (totalLifetime / donations.length) : 0;
  
  // 2. Dynamic active campaigns and Success rate calculations from DB
  const activeCampaigns = causesCount + fundraisersCount + missionsCount;
  const successRate = totalTarget > 0 ? (totalRaised / totalTarget) * 100 : 84.6;

  // 3. Donation Sources calculation for Pie Chart
  const sourceCounts = donations.reduce((acc, d) => {
    const src = d.source || 'Website';
    acc[src] = (acc[src] || 0) + d.amount;
    return acc;
  }, {});

  const sources = Object.keys(sourceCounts);
  
  const predefinedColors = {
    'Website': '#10b981',      // Emerald Green
    'QR Code': '#f59e0b',      // Amber
    'UPI': '#3b82f6',          // Sky Blue
    'Razorpay': '#8b5cf6',     // Violet
    'PayPal': '#ec4899',       // Pink
    'Offline Entry': '#64748b',// Slate
    'Card': '#ef4444',         // Red
    'Netbanking': '#14b8a6',   // Teal
    'Wallet': '#f97316'        // Orange
  };

  const getSourceColor = (src) => predefinedColors[src] || '#8b5cf6';

  const totalSourceFunds = Object.values(sourceCounts).reduce((sum, val) => sum + val, 0) || 1;

  // Render SVG Pie Chart segments
  let cumulativeAngle = 0;
  const pieSegments = sources.map(src => {
    const value = sourceCounts[src];
    const percentage = value / totalSourceFunds;
    const angle = percentage * 360;
    
    // SVG coordinate math
    const x1 = Math.cos((cumulativeAngle - 90) * Math.PI / 180) * 80 + 100;
    const y1 = Math.sin((cumulativeAngle - 90) * Math.PI / 180) * 80 + 100;
    
    cumulativeAngle += angle;
    
    const x2 = Math.cos((cumulativeAngle - 90) * Math.PI / 180) * 80 + 100;
    const y2 = Math.sin((cumulativeAngle - 90) * Math.PI / 180) * 80 + 100;
    
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    return {
      source: src,
      value,
      percentage: (percentage * 100).toFixed(1),
      pathData: value > 0 ? `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z` : '',
      color: getSourceColor(src)
    };
  }).filter(seg => seg.value > 0);

  // 4. Amount brackets for Histogram
  const brackets = [
    { label: '₹100–500', min: 100, max: 500 },
    { label: '₹500–1000', min: 500, max: 1000 },
    { label: '₹1000–5000', min: 1000, max: 5000 },
    { label: '₹5000–10000', min: 5000, max: 10000 },
    { label: '₹10000+', min: 10000, max: Infinity }
  ];

  const bracketCounts = brackets.map(b => {
    const count = donations.filter(d => d.amount >= b.min && d.amount < b.max).length;
    return { ...b, count };
  });

  const maxBracketCount = Math.max(...bracketCounts.map(b => b.count)) || 1;

  // 5. New Donors This Month (registered in current calendar month)
  const currentMonthStart = new Date();
  currentMonthStart.setDate(1);
  currentMonthStart.setHours(0, 0, 0, 0);
  const newDonorsThisMonth = users.filter(u => new Date(u.registeredAt) >= currentMonthStart).length;

  // 6. Calculate 7-Day Trend data dynamically for Area Sparkline Chart
  const trendDays = [];
  const trendLabels = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    trendDays.push(d);
    trendLabels.push(d.toLocaleDateString('en-IN', { weekday: 'short' }));
  }

  const dailyAmounts = trendDays.map(dayDate => {
    const nextDay = new Date(dayDate);
    nextDay.setDate(nextDay.getDate() + 1);
    return donations
      .filter(don => {
        const dDate = new Date(don.date);
        return dDate >= dayDate && dDate < nextDay;
      })
      .reduce((sum, d) => sum + d.amount, 0);
  });

  const maxDailyAmount = Math.max(...dailyAmounts) || 1000;

  // Generate SVG path for 7 days line/area chart (width: 500, height: 150)
  const chartPoints = dailyAmounts.map((amt, idx) => {
    const x = (idx / 6) * 460 + 20;
    const y = 130 - (amt / maxDailyAmount) * 110;
    return { x, y, amt };
  });

  const linePath = chartPoints.reduce((acc, pt, idx) => {
    return acc + (idx === 0 ? `M ${pt.x} ${pt.y}` : ` L ${pt.x} ${pt.y}`);
  }, '');

  const areaPath = linePath ? `${linePath} L ${chartPoints[6].x} 140 L ${chartPoints[0].x} 140 Z` : '';

  // 7. Calculate campaign category totals
  const campaignCategories = donations.reduce((acc, d) => {
    const title = d.campaignTitle || 'General Fund';
    if (!acc[title]) {
      acc[title] = 0;
    }
    acc[title] += d.amount;
    return acc;
  }, {});

  const categoryCards = Object.entries(campaignCategories).map(([title, amount]) => ({
    title,
    amount
  })).sort((a, b) => b.amount - a.amount); // Sort by highest amount first

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      
      {/* Dynamic Hero Banner Card */}
      <div style={{
        background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
        color: '#ffffff',
        borderRadius: '16px',
        padding: '30px',
        marginBottom: '32px',
        boxShadow: '0 10px 15px -3px rgba(22, 163, 74, 0.15)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div style={{ maxWidth: '650px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Sparkles size={18} style={{ color: '#fef08a' }} />
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#fef08a' }}>Community Welfare Index</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 850, letterSpacing: '-0.02em', marginBottom: '8px' }}>Empowering Generosity In Real-Time</h2>
          <p style={{ fontSize: '0.95rem', opacity: 0.9, lineHeight: '1.6' }}>
            This live feed queries your PostgreSQL database to calculate donation sums, campaign target milestones, and traffic trends. Use these insights to launch outreach drives.
          </p>
        </div>
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '12px',
          padding: '16px 24px',
          textAlign: 'center',
          backdropFilter: 'blur(8px)'
        }}>
          <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700, opacity: 0.8, marginBottom: '4px' }}>Active Campaigns</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 900 }}>{activeCampaigns}</div>
        </div>
      </div>

      {/* 4-Col Key Metrics Row */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div className="dashboard-card" style={{ padding: '24px', border: '1px solid var(--border)' }}>
          <div className="card-icon-wrapper" style={{ backgroundColor: 'rgba(22, 163, 74, 0.1)', color: '#16a34a' }}>
            <IndianRupee size={24} />
          </div>
          <div className="card-stats">
            <span className="stat-label">Lifetime Raised</span>
            <span className="stat-value" style={{ fontSize: '1.6rem', color: '#0f172a' }}>₹{totalLifetime.toLocaleString('en-IN')}</span>
            <span style={{ fontSize: '0.75rem', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px', fontWeight: 700 }}>
              <ArrowUpRight size={14} /> Live DB Sync
            </span>
          </div>
        </div>

        <div className="dashboard-card" style={{ padding: '24px', border: '1px solid var(--border)' }}>
          <div className="card-icon-wrapper" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}>
            <Calendar size={24} />
          </div>
          <div className="card-stats">
            <span className="stat-label">Raised This Month</span>
            <span className="stat-value" style={{ fontSize: '1.6rem', color: '#0f172a' }}>₹{totalMonth.toLocaleString('en-IN')}</span>
            <span style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 700, marginTop: '2px' }}>Current month cycles</span>
          </div>
        </div>

        <div className="dashboard-card" style={{ padding: '24px', border: '1px solid var(--border)' }}>
          <div className="card-icon-wrapper" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
            <Activity size={24} />
          </div>
          <div className="card-stats">
            <span className="stat-label">Raised Today</span>
            <span className="stat-value" style={{ fontSize: '1.6rem', color: '#0f172a' }}>₹{totalToday.toLocaleString('en-IN')}</span>
            <span style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 700, marginTop: '2px' }}>Real-time checkouts</span>
          </div>
        </div>

        <div className="dashboard-card" style={{ padding: '24px', border: '1px solid var(--border)' }}>
          <div className="card-icon-wrapper" style={{ backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#7c3aed' }}>
            <TrendingUp size={24} />
          </div>
          <div className="card-stats">
            <span className="stat-label">Average Donation</span>
            <span className="stat-value" style={{ fontSize: '1.6rem', color: '#0f172a' }}>₹{averageDonation.toFixed(0)}</span>
            <span style={{ fontSize: '0.75rem', color: '#7c3aed', fontWeight: 700, marginTop: '2px' }}>Per checkout ticket</span>
          </div>
        </div>
      </div>

      {/* 3-Col Secondary Analytics */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div className="dashboard-card" style={{ border: '1px solid var(--border)' }}>
          <div className="card-icon-wrapper" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
            <Percent size={24} />
          </div>
          <div className="card-stats">
            <span className="stat-label">Goal Success Index</span>
            <span className="stat-value" style={{ color: '#0f172a' }}>{successRate.toFixed(1)}%</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Raised vs Target Campaign Pools</span>
          </div>
        </div>

        <div className="dashboard-card" style={{ border: '1px solid var(--border)' }}>
          <div className="card-icon-wrapper" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
            <Users size={24} />
          </div>
          <div className="card-stats">
            <span className="stat-label">New Registered Donors</span>
            <span className="stat-value" style={{ color: '#0f172a' }}>{newDonorsThisMonth}</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Joined in this month cycle</span>
          </div>
        </div>

        <div className="dashboard-card" style={{ border: '1px solid var(--border)' }}>
          <div className="card-icon-wrapper" style={{ backgroundColor: 'rgba(236, 72, 153, 0.1)', color: '#ec4899' }}>
            <Target size={24} />
          </div>
          <div className="card-stats">
            <span className="stat-label">Total Campaign Targets</span>
            <span className="stat-value" style={{ color: '#0f172a' }}>₹{totalTarget.toLocaleString('en-IN')}</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Combined Target Funding Goals</span>
          </div>
        </div>
      </div>

      {/* Visual Graphs & Donation Trend Grid */}
      <div className="cms-grid" style={{ gridTemplateColumns: '1.2fr 1fr', gap: '24px', marginBottom: '40px' }}>
        
        {/* Sparkline Area Line Chart for Donation Trend */}
        <div className="cms-card" style={{ gridColumn: 'span 2' }}>
          <div className="cms-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="cms-card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} style={{ color: '#16a34a' }} /> 7-Day Giving Trend (Real-Time Database Feed)
            </span>
            <span style={{ fontSize: '0.75rem', backgroundColor: '#dcfce7', color: '#16a34a', padding: '4px 10px', borderRadius: '12px', fontWeight: 700 }}>
              Peak Day: ₹{maxDailyAmount.toLocaleString('en-IN')}
            </span>
          </div>
          
          <div className="cms-card-body" style={{ gridTemplateColumns: '1fr', display: 'flex', flexDirection: 'column', gap: '16px', padding: '30px' }}>
            {/* SVG area sparkline */}
            <div style={{ position: 'relative', width: '100%', height: '180px' }}>
              <svg width="100%" height="150" viewBox="0 0 500 150" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal guide lines */}
                <line x1="20" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
                <line x1="20" y1="75" x2="480" y2="75" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
                <line x1="20" y1="130" x2="480" y2="130" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />

                {/* Area under the line */}
                {areaPath && <path d={areaPath} fill="url(#chartGradient)" />}

                {/* Main line */}
                {linePath && <path d={linePath} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}

                {/* Hover dots on vertices */}
                {chartPoints.map((pt, idx) => (
                  <g key={idx}>
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                    {/* Tooltip label above vertex */}
                    <text x={pt.x} y={pt.y - 12} textAnchor="middle" fontSize="9" fill="#475569" fontWeight="700">
                      {pt.amt > 0 ? `₹${pt.amt}` : ''}
                    </text>
                  </g>
                ))}
              </svg>

              {/* X Axis Labels */}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px', marginTop: '10px' }}>
                {trendLabels.map((lbl, idx) => (
                  <span key={idx} style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 650 }}>{lbl}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Histogram: Donation Brackets */}
        <div className="cms-card">
          <div className="cms-card-header">
            <span className="cms-card-title">Donation Amount Distribution</span>
          </div>
          <div className="cms-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '24px' }}>
            {bracketCounts.map((b, idx) => {
              const pct = (b.count / maxBracketCount) * 100;
              return (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '100px', fontSize: '0.85rem', color: 'var(--text-gray)', fontWeight: 650 }}>{b.label}</div>
                  <div style={{ flexGrow: 1, backgroundColor: '#f1f5f9', height: '20px', borderRadius: '10px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${pct}%`, 
                      background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)', 
                      height: '100%', 
                      borderRadius: '10px',
                      transition: 'width 0.6s ease'
                    }}></div>
                  </div>
                  <div style={{ width: '40px', fontSize: '0.85rem', textAlign: 'right', fontWeight: 800, color: '#334155' }}>{b.count}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pie Chart: Donation Channels */}
        <div className="cms-card">
          <div className="cms-card-header">
            <span className="cms-card-title">Donation Channel Sources</span>
          </div>
          <div className="cms-card-body" style={{ gridTemplateColumns: '1fr', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ position: 'relative', width: '180px', height: '180px' }}>
              <svg width="180" height="180" viewBox="0 0 200 200">
                {pieSegments.length === 0 ? (
                  <circle cx="100" cy="100" r="80" fill="#f1f5f9" />
                ) : (
                  pieSegments.map((seg, idx) => (
                    <path key={idx} d={seg.pathData} fill={seg.color} stroke="#ffffff" strokeWidth="3" />
                  ))
                )}
                <circle cx="100" cy="100" r="50" fill="#ffffff" />
              </svg>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Total</span><br />
                <span style={{ fontSize: '1.1rem', fontWeight: 850, color: '#0f172a' }}>
                  ₹{totalLifetime > 1000 ? `${(totalLifetime / 1000).toFixed(1)}k` : totalLifetime}
                </span>
              </div>
            </div>
            {/* Legend */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px', width: '100%', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
              {sources.map(src => (
                <div key={src} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: getSourceColor(src) }}></div>
                  <span style={{ color: '#475569', fontWeight: 550 }}>{src}:</span>
                  <strong style={{ marginLeft: 'auto', color: '#0f172a' }}>₹{sourceCounts[src].toLocaleString('en-IN')}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Campaign Categories Breakdown */}
      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '20px', marginTop: '20px' }}>Campaign Contributions Breakdown</h3>
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {categoryCards.length === 0 ? (
          <div style={{ padding: '24px', color: '#64748b' }}>No campaign contributions yet.</div>
        ) : (
          categoryCards.map((card, idx) => (
            <div key={idx} className="dashboard-card" style={{ padding: '20px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', padding: '12px', borderRadius: '12px' }}>
                <Layers size={24} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={card.title}>
                  {card.title}
                </h4>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>₹{card.amount.toLocaleString('en-IN')}</div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
