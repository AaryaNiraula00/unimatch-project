import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { organizations } from '../../../data/organizations';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { answers } = await request.json();

    //prompt openai to get recommendations
    const prompt = `You are a university organization matching assistant. Based on the student's quiz responses, recommend the top 5-7 organizations that best match their preferences.

Student's Quiz Answers:
${JSON.stringify(answers, null, 2)}

Available Organizations:
${JSON.stringify(organizations, null, 2)}

IMPORTANT: Return ONLY a valid JSON array with NO additional text, explanation, or markdown formatting. The response must be pure JSON that can be directly parsed.

Return an array of recommended organizations with this exact structure:
[
  {
    "id": "org1",
    "name": "organization name",
    "matchReason": "brief explanation of why this matches their preferences (1-2 sentences)",
    "matchScore": 95
  }
]

Match organizations based on:
1. Academic field alignment with their selected interests
2. Focus type (social/professional/balanced/academic) matching their preference
3. Specific interests overlap
4. Meeting time compatibility
5. Organization size preference

Return 5-7 organizations ranked by match score (highest first).`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that returns ONLY valid JSON arrays with no additional text or formatting."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
    });

    const responseText = completion.choices[0].message.content?.trim() || '[]';
    
    //since openai can return markdown clean it pls
    let cleanedResponse = responseText;
    if (responseText.startsWith('```')) {
      cleanedResponse = responseText.replace(/```json\n?|\n?```/g, '').trim();
    }

    const recommendations = JSON.parse(cleanedResponse);

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return NextResponse.json(
      { error: 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}