import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { phrase } = await req.json();
    if (!phrase || typeof phrase !== 'string') {
      return NextResponse.json({ error: 'No phrase provided' }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Service not configured' }, { status: 500 });
    }

    const systemPrompt = `You are a legal assistant that explains legal terms and phrases in plain English for non-lawyers. 
You always respond with a valid JSON object (no markdown, no backticks, just raw JSON) in this exact format:
{
  "term": "The exact legal term or a clean title for the clause",
  "meaning": "A clear, plain-English explanation in 2-4 sentences. Avoid jargon. Write as if speaking to someone with no legal background.",
  "usage": "How this term or clause is typically used in legal practice, in 1-3 sentences.",
  "example": "A brief realistic example sentence showing this term in context."
}
Keep each field concise. Be helpful, accurate, and warm in tone.`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 600,
        system: systemPrompt,
        messages: [{ role: 'user', content: `Explain this legal term or clause: "${phrase}"` }],
      }),
    });

    if (!response.ok) {
      throw new Error('Anthropic API error');
    }

    const data = await response.json();
    const text = data.content[0]?.text || '{}';

    // Strip markdown fences if present
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);

    return NextResponse.json(parsed);
  } catch (err) {
    console.error('Phrase lookup error:', err);
    return NextResponse.json({ error: 'Lookup failed' }, { status: 500 });
  }
}
