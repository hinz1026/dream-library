import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { COVER_PROMPT_PREFIX, SCENE_PROMPT_PREFIX } from '@/lib/constants';

export async function POST(req: NextRequest) {
  const { prompt, type } = await req.json();

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ imageUrl: '' });
  }

  const prefix = type === 'cover' ? COVER_PROMPT_PREFIX : SCENE_PROMPT_PREFIX;
  const fullPrompt = `${prefix}${prompt}`;

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: fullPrompt,
      size: '1024x1024',
      quality: 'standard',
      n: 1,
    });
    return NextResponse.json({ imageUrl: response.data?.[0]?.url ?? '' });
  } catch (err) {
    console.error('DALL-E error:', err);
    return NextResponse.json({ imageUrl: '' });
  }
}
