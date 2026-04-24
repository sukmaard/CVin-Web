import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey || apiKey === 'your_openai_api_key_here') {
  console.error('API key tidak ditemukan atau belum diatur');
}

const openai = new OpenAI({
  apiKey: apiKey,
  dangerouslyAllowBrowser: true,
});

function getErrorMessage(error) {
  if (error.message?.includes('Incorrect API key')) {
    return 'API key salah. Periksa file .env';
  }
  if (error.message?.includes('rate limit')) {
    return 'Rate limit terlampaui. Coba lagi nanti';
  }
  if (error.message?.includes('billing')) {
    return 'Akun OpenAI perlu tambahan credits';
  }
  if (error.message?.includes('image input') || error.message?.includes('vision')) {
    return 'Model tidak mendukung input gambar';
  }
  return 'Gagal terhubung ke OpenAI. Periksa API key.';
}

export async function enhanceDescription(description) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional CV writer. Enhance job descriptions to be more professional, impactful, and achievement-focused. Keep it concise and use bullet points if appropriate.',
        },
        {
          role: 'user',
          content: `Enhance this job description: ${description}`,
        },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error(getErrorMessage(error));
  }
}

export async function generateProfileSummary(cvData) {
  try {
    const prompt = `Generate a professional profile summary for a CV based on this information:
    
Name: ${cvData.personalData?.fullName || 'N/A'}
Education: ${cvData.education?.map(e => `${e.major} at ${e.institution}`).join(', ') || 'N/A'}
Experience: ${cvData.experience?.map(e => `${e.position} at ${e.company}`).join(', ') || 'N/A'}
Skills: ${cvData.skills?.join(', ') || 'N/A'}

Create a compelling 2-3 sentence professional summary.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional CV writer. Generate compelling, concise profile summaries that highlight key strengths and career objectives.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error(getErrorMessage(error));
  }
}
