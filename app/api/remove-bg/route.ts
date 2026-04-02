import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get('image') as File | null;

    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const apiKey = process.env.REMOVE_BG_API_KEY;
    if (!apiKey) {
      // Fallback: return a clear message
      return NextResponse.json(
        { error: 'Background removal service is not configured. Please add a REMOVE_BG_API_KEY to the environment.' },
        { status: 503 }
      );
    }

    const rbFormData = new FormData();
    rbFormData.append('image_file', image);
    rbFormData.append('size', 'auto');

    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: { 'X-Api-Key': apiKey },
      body: rbFormData,
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('remove.bg error:', errText);
      return NextResponse.json({ error: 'Background removal failed. Please try a different photo.' }, { status: 400 });
    }

    const resultBuffer = await response.arrayBuffer();
    return new NextResponse(resultBuffer, {
      status: 200,
      headers: { 'Content-Type': 'image/png' },
    });
  } catch (err) {
    console.error('BG removal error:', err);
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 });
  }
}
