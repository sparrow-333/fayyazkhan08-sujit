import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine, Area, AreaChart,
} from 'recharts';
import { FiTrendingUp, FiInfo } from 'react-icons/fi';
import { FaRupeeSign } from 'react-icons/fa';

/* ─── Simple Linear Regression helper ──────────────────────────────────────
   y = a + bx   where x = days of stay, y = effective price per night
   b = Σ(xi - x̄)(yi - ȳ) / Σ(xi - x̄)²
   a = ȳ - b·x̄
*/
function linearRegression(points) {
  const n = points.length;
  if (n < 2) return { a: 0, b: 0 };
  const xMean = points.reduce((s, p) => s + p.x, 0) / n;
  const yMean = points.reduce((s, p) => s + p.y, 0) / n;
  const num = points.reduce((s, p) => s + (p.x - xMean) * (p.y - yMean), 0);
  const den = points.reduce((s, p) => s + (p.x - xMean) ** 2, 0);
  const b = den === 0 ? 0 : num / den;
  const a = yMean - b * xMean;
  return { a, b };
}

export default function PricingCurve() {
  const [basePrice, setBasePrice] = useState(2000);
  const [weeklyDiscount, setWeeklyDiscount] = useState(10);
  const [monthlyDiscount, setMonthlyDiscount] = useState(25);
  const [demandFactor, setDemandFactor] = useState(1.2); // peak demand multiplier

  // Generate staywise data points
  const rawPoints = useMemo(() => {
    return [1, 3, 5, 7, 10, 14, 21, 30, 45, 60].map((days) => {
      let discount = 0;
      if (days >= 30) discount = monthlyDiscount;
      else if (days >= 7) discount = weeklyDiscount;
      // Demand curve: price increases for very short stays (peak demand)
      const demandBoost = days <= 3 ? demandFactor : 1;
      const effectivePerNight = Math.round(basePrice * (1 - discount / 100) * demandBoost);
      return { x: days, y: effectivePerNight };
    });
  }, [basePrice, weeklyDiscount, monthlyDiscount, demandFactor]);

  // Compute regression line
  const { a, b } = useMemo(() => linearRegression(rawPoints), [rawPoints]);

  // Build chart data
  const chartData = useMemo(() => {
    return rawPoints.map((p) => ({
      days: p.x,
      actualPrice: p.y,
      regressionPrice: Math.round(a + b * p.x),
      basePrice: basePrice,
    }));
  }, [rawPoints, a, b, basePrice]);

  // Savings table
  const savingsTable = useMemo(() => {
    return [
      { stay: '1 night', days: 1, price: rawPoints[0].y },
      { stay: '3 nights', days: 3, price: rawPoints[1].y },
      { stay: '7 nights', days: 7, price: rawPoints[3].y },
      { stay: '14 nights', days: 14, price: rawPoints[5].y },
      { stay: '30 nights', days: 30, price: rawPoints[7].y },
    ].map((r) => ({
      ...r,
      totalCost: r.price * r.days,
      savings: Math.round((basePrice - r.price) * r.days),
      savingsPct: Math.round(((basePrice - r.price) / basePrice) * 100),
    }));
  }, [rawPoints, basePrice]);

  const inputClass = 'w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800';

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Staywise <span className="text-orange-500">Pricing Curve</span>
          </h1>
          <p className="text-gray-600">Linear regression model — visualise how price per night decreases with longer stays</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 space-y-5 sticky top-24">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <FaRupeeSign className="text-orange-500" /> Pricing Parameters
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Base Price / night (₹) — <span className="text-orange-500">₹{basePrice.toLocaleString('en-IN')}</span>
                </label>
                <input type="range" min="200" max="10000" step="100" value={basePrice} onChange={(e) => setBasePrice(Number(e.target.value))} className="w-full accent-orange-500" />
                <input type="number" value={basePrice} onChange={(e) => setBasePrice(Number(e.target.value))} className={inputClass + ' mt-2'} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Weekly Discount (7+ days) — <span className="text-green-600">{weeklyDiscount}%</span>
                </label>
                <input type="range" min="0" max="50" step="1" value={weeklyDiscount} onChange={(e) => setWeeklyDiscount(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Monthly Discount (30+ days) — <span className="text-green-600">{monthlyDiscount}%</span>
                </label>
                <input type="range" min="0" max="70" step="1" value={monthlyDiscount} onChange={(e) => setMonthlyDiscount(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Peak Demand Multiplier (short stays) — <span className="text-red-500">×{demandFactor}</span>
                </label>
                <input type="range" min="1" max="3" step="0.1" value={demandFactor} onChange={(e) => setDemandFactor(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>

              {/* Regression formula */}
              <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                <p className="text-xs font-semibold text-orange-700 mb-1 flex items-center gap-1">
                  <FiTrendingUp /> Linear Regression Formula
                </p>
                <p className="text-sm font-mono text-gray-800">
                  y = {Math.round(a)} {b >= 0 ? '+' : '-'} {Math.abs(Math.round(b))}x
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  x = days stayed &nbsp;|&nbsp; y = price/night (₹)
                </p>
                <p className="text-xs text-gray-500">
                  Slope (b): {b < 0 ? '↓ Negative' : '↑ Positive'} — price {b < 0 ? 'decreases' : 'increases'} with stay length
                </p>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Area Chart */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Price per Night vs Stay Duration</h2>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="regGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="days" label={{ value: 'Days of Stay', position: 'insideBottom', offset: -2 }} tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={(v) => `₹${v}`} tick={{ fontSize: 11 }} width={70} />
                  <Tooltip formatter={(v, name) => [`₹${v.toLocaleString('en-IN')}`, name === 'actualPrice' ? 'Actual Price/night' : name === 'regressionPrice' ? 'Regression Line' : 'Base Price']} labelFormatter={(l) => `${l} day${l > 1 ? 's' : ''}`} />
                  <Legend formatter={(v) => v === 'actualPrice' ? 'Actual Price/night' : v === 'regressionPrice' ? 'Linear Regression' : 'Base Price'} />
                  <Area type="monotone" dataKey="basePrice" stroke="#d1d5db" strokeDasharray="4 4" fill="none" dot={false} />
                  <Area type="monotone" dataKey="regressionPrice" stroke="#6366f1" strokeWidth={2} fill="url(#regGrad)" dot={false} />
                  <Area type="monotone" dataKey="actualPrice" stroke="#f97316" strokeWidth={2.5} fill="url(#actualGrad)" dot={{ fill: '#f97316', r: 4 }} activeDot={{ r: 6 }} />
                  <ReferenceLine x={7} stroke="#22c55e" strokeDasharray="3 3" label={{ value: '7d', fill: '#22c55e', fontSize: 11 }} />
                  <ReferenceLine x={30} stroke="#3b82f6" strokeDasharray="3 3" label={{ value: '30d', fill: '#3b82f6', fontSize: 11 }} />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><span className="w-4 h-0.5 bg-green-500 inline-block" /> 7-day discount threshold</span>
                <span className="flex items-center gap-1"><span className="w-4 h-0.5 bg-blue-500 inline-block" /> 30-day discount threshold</span>
                <span className="flex items-center gap-1"><span className="w-4 h-0.5 bg-indigo-500 inline-block" /> Regression trend line</span>
              </div>
            </div>

            {/* Savings Table */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Total Cost & Savings Table</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-orange-50">
                      {['Stay', 'Price/night', 'Total Cost', 'Total Savings', 'Savings %'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-gray-600 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {savingsTable.map((row, i) => (
                      <tr key={i} className={`border-t border-gray-100 ${row.savingsPct > 0 ? 'hover:bg-green-50' : 'hover:bg-gray-50'}`}>
                        <td className="px-4 py-3 font-medium text-gray-800">{row.stay}</td>
                        <td className="px-4 py-3 text-orange-600 font-semibold">₹{row.price.toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3 text-gray-700">₹{row.totalCost.toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3">
                          <span className={`font-semibold ${row.savings > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                            {row.savings > 0 ? `₹${row.savings.toLocaleString('en-IN')}` : '—'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {row.savingsPct > 0 ? (
                            <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-semibold">
                              {row.savingsPct}% off
                            </span>
                          ) : (
                            <span className="text-gray-400 text-xs">Base rate</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Info card */}
            <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100 flex gap-3">
              <FiInfo className="text-orange-500 mt-0.5 flex-shrink-0 text-lg" />
              <div className="text-sm text-gray-700">
                <p className="font-semibold text-gray-800 mb-1">How this model works</p>
                <p>The <strong>linear regression</strong> line is fitted across actual staywise prices using least-squares. It captures the general downward trend — longer stays cost less per night. The <strong>peak demand multiplier</strong> simulates Kumbh Mela rush pricing for 1–3 night bookings. Hosts can use this tool to set competitive, data-driven prices.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}