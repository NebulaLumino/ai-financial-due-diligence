import { createDeepSeek } from '@ai-sdk/deepseek';
import { generateText } from 'ai';

function getDeepSeekClient() {
  return createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY ?? '' });
}

export async function POST(req: Request) {
  const { transactionType, companyProfile, financials, targetMarket, legalRegulatory, additionalNotes } = await req.json();

  const prompt = `You are a senior financial analyst specializing in M&A due diligence and corporate finance. Generate a comprehensive financial due diligence report.

**Transaction Type:** ${transactionType}
**Company Profile:** ${companyProfile}
**Financial Data:** ${financials}
**Target Market & Competitive Landscape:** ${targetMarket}
**Legal & Regulatory Considerations:** ${legalRegulatory}
**Additional Notes:** ${additionalNotes}

**INSTRUCTIONS:**
Generate a comprehensive financial due diligence report with the following sections:

1. **Executive Summary** — Key findings, deal breakers, and critical concerns in 3-5 bullet points

2. **Company Overview** — Business description, history, ownership structure, key products/services, market position

3. **Financial Analysis:**
   - Revenue quality and trend analysis
   - EBITDA adjustments and normalization
   - Working capital analysis
   - Capital expenditure requirements
   - Debt structure and covenants
   - Cash flow generation and quality
   - Quality of earnings (QoE) highlights

4. **Valuation Analysis:**
   - Comparable company analysis approach
   - Precedent transaction approach
   - DCF assumptions and intrinsic value
   - Implied multiple ranges
   - Key value drivers and risks

5. **Risk Assessment Matrix:**
   | Risk Category | Description | Likelihood | Impact | Mitigation |
   Present as a formatted markdown table

6. **Synergy Analysis** — Potential cost and revenue synergies for acquirer

7. **Transaction Structure Recommendations** — Asset vs. stock, earnout considerations, escrow recommendations

8. **Key Deal Points & Negotiating Leverage** — What buyer should push for

9. **Red Flag Summary** — Critical issues requiring further investigation before closing

10. **Recommendations** — Go/No-Go guidance with conditions

Format as clean professional markdown. Use tables for quantitative data. Be thorough and specific.`;

  const client = getDeepSeekClient();
  const model = client('deepseek-chat');

  const { text } = await generateText({ model, prompt });

  return new Response(text, { status: 200, headers: { 'Content-Type': 'text/plain' } });
}
