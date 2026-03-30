'use client';

import { useState } from 'react';

const ACCENT = 'from-rose-500 to-rose-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-rose-400';
const ACCENT_BORDER = 'border-rose-500/30';
const ACCENT_BG = 'bg-rose-500/10';

interface FormState {
  yardType: string;
  climate: string;
  primaryUse: string;
  budget: string;
  style: string;
}

export default function LandscapingPage() {
  const [form, setForm] = useState<FormState>({ yardType: '', climate: '', primaryUse: '', budget: '', style: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional landscape designer. Generate a comprehensive landscaping concept based on:

**Yard Type:** ${form.yardType || 'Not specified'}
**Climate Zone:** ${form.climate || 'Not specified'}
**Primary Use Goals:** ${form.primaryUse || 'Not specified'}
**Budget Range:** ${form.budget || 'Not specified'}
**Design Style:** ${form.style || 'Not specified'}

Please provide:
1. Conceptual master plan with zone descriptions
2. Recommended plants by zone (trees, shrubs, perennials, groundcovers)
3. Native and drought-tolerant plant suggestions
4. Hardscape elements (patio, pathways, retaining walls)
5. Irrigation and water management plan
6. Soil preparation recommendations
7. Seasonal color and interest calendar
8. Maintenance requirements by season
9. Wildlife/ pollinator-friendly plant selections
10. Budget breakdown by phase
11. DIY vs. professional recommendations

Format with clear markdown sections, plant lists, and phased implementation plan.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Landscaping Concept Generator</h1>
          <p className="text-gray-400 text-sm">Complete garden plans with plant selections and seasonal planning</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Yard Details</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Yard Type</label>
              <select value={form.yardType} onChange={update('yardType')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-rose-500/60">
                <option value="">Select yard type...</option>
                {['Small Urban Lot', 'Medium Suburban Yard', 'Large Estate', 'Sloped/Hillside', 'Courtyard/Patio', 'Rooftop/Balcony', 'Commercial Property'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Climate Zone</label>
              <select value={form.climate} onChange={update('climate')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-rose-500/60">
                <option value="">Select climate...</option>
                {['Tropical (Florida, Hawaii)', 'Mediterranean (California)', 'Desert (Arizona, Nevada)', 'Humid Subtropical (Southeast)', 'Continental/Mild (Pacific NW)', 'Continental/Cold (Midwest, Northeast)', 'Mountain (Colorado, Appalachia)'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Primary Use Goals</label>
              <textarea value={form.primaryUse} onChange={update('primaryUse')} rows={2} placeholder="e.g., Kids play area, outdoor dining/entertaining, pollinator garden, vegetable garden, low maintenance, privacy screening..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-rose-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Budget Range</label>
              <select value={form.budget} onChange={update('budget')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-rose-500/60">
                <option value="">Select budget...</option>
                {['DIY Budget ($500-2,000)', 'Moderate ($2,000-10,000)', 'Mid-Range ($10,000-30,000)', 'Professional Install ($30,000+)'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Design Style</label>
              <select value={form.style} onChange={update('style')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-rose-500/60">
                <option value="">Select style...</option>
                {['Modern/Minimalist', 'Cottage/English Garden', 'Native/Wildlife', 'Mediterranean', 'Japanese/Zen', 'Tropical', 'Xeriscape/Drought-Tolerant', 'Formal/Traditional', 'Food Garden/Edible'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-white hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Designing Landscape...' : 'Generate Landscaping Concept'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
