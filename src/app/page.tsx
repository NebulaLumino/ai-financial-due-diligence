'use client';

import { useState } from 'react';

const TRANSACTION_TYPES = [
  'M&A Acquisition (Strategic)',
  'Merger',
  'Private Equity Buyout',
  'VC / Growth Equity Investment',
  'Real Estate Transaction',
  'Asset Purchase',
  'Joint Venture',
  'Management Buyout (MBO)',
];

export default function FinancialDueDiligencePage() {
  const [transactionType, setTransactionType] = useState(TRANSACTION_TYPES[0]);
  const [companyProfile, setCompanyProfile] = useState('');
  const [financials, setFinancials] = useState('');
  const [targetMarket, setTargetMarket] = useState('');
  const [legalRegulatory, setLegalRegulatory] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!companyProfile.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactionType, companyProfile, financials, targetMarket, legalRegulatory, additionalNotes }),
      });
      const text = await res.text();
      setOutput(text);
    } catch {
      setOutput('Error generating due diligence report. Please try again.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent mb-2">
            📊 Financial Due Diligence Report Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate comprehensive financial due diligence reports for M&A, investments, and acquisitions.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 col-span-2">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Transaction Type</label>
            <select
              value={transactionType}
              onChange={e => setTransactionType(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {TRANSACTION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="col-span-2 bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Company Profile <span className="text-red-400">*</span>
              <span className="text-gray-500 font-normal"> — Business description, industry, size, history</span>
            </label>
            <textarea
              value={companyProfile}
              onChange={e => setCompanyProfile(e.target.value)}
              placeholder="e.g., SaaS company in B2B fintech space, $12M ARR, 180 customers, 6 years operating, 85 employees, bootstrapped until Series A..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="col-span-2 bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Financial Data
              <span className="text-gray-500 font-normal"> — Revenue, EBITDA, debt, cash, growth rates</span>
            </label>
            <textarea
              value={financials}
              onChange={e => setFinancials(e.target.value)}
              placeholder="e.g., Revenue: $15M (FY23), $11M (FY22), +36% YoY. Gross margin: 78%. EBITDA: $3.2M. Net Income: $1.1M. Total Debt: $4.5M. Cash: $2.8M. ARR: $14M. NRR: 115%..."
              rows={5}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="col-span-2 bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Target Market & Competitive Landscape
              <span className="text-gray-500 font-normal"> — Market size, competitors, positioning</span>
            </label>
            <textarea
              value={targetMarket}
              onChange={e => setTargetMarket(e.target.value)}
              placeholder="e.g., Global fintech software market: $25B TAM, $8B SAM, $1.2B SOM. Competitors: Company A (enterprise), Company B (mid-market). Differentiation: vertical SaaS approach focused on community banks..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="col-span-2 bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Legal & Regulatory Considerations
              <span className="text-gray-500 font-normal"> — Key contracts, litigation, compliance</span>
            </label>
            <textarea
              value={legalRegulatory}
              onChange={e => setLegalRegulatory(e.target.value)}
              placeholder="e.g., Three material customer contracts (>15% revenue each). No ongoing litigation. SOC 2 Type II certified. GDPR compliant. Two co-founders with equal equity (50/50). IP assigned to company..."
              rows={3}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="col-span-2 bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Additional Notes
              <span className="text-gray-500 font-normal"> — Other context useful for the analysis</span>
            </label>
            <textarea
              value={additionalNotes}
              onChange={e => setAdditionalNotes(e.target.value)}
              placeholder="e.g., Buyer is strategic acquirer in adjacent space. Target is open to earnout structure. Board requires independent valuation. Target team likely to stay post-acquisition..."
              rows={2}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="col-span-2">
            <button
              onClick={handleGenerate}
              disabled={loading || !companyProfile.trim()}
              className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30"
            >
              {loading ? '🔄 Generating Due Diligence Report...' : '📊 Generate Due Diligence Report'}
            </button>
          </div>
        </div>

        {output && (
          <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="font-bold text-purple-300">📋 Generated Due Diligence Report</h2>
              <button
                onClick={handleCopy}
                className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition-colors"
              >
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <div className="p-6">
              <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed text-sm">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
