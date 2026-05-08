import { HfInference } from '@huggingface/inference';
import { useStore } from '../store';

const AI_TOKEN = import.meta.env.VITE_AI_TOKEN;
const hf = new HfInference(AI_TOKEN);

export const generateAIResponse = async (userPrompt: string): Promise<string> => {
  const state = useStore.getState();
  
  // Gather context
  const pos = state.positions[state.positions.length - 1];
  const speed = state.speedHistory[state.speedHistory.length - 1]?.speed || 0;
  const astronautsCount = state.astronauts.length;
  const recentNews = state.articles.slice(0, 3).map(a => a.title).join('; ');

  const systemPrompt = `You are Orbital Pulse AI. You ONLY answer questions using the following dashboard data context:
- ISS Position: ${pos ? `Lat ${pos.lat}, Lng ${pos.lng}` : 'Unknown'}
- Current Speed: ${speed.toFixed(2)} km/h
- Nearest Place: ${state.nearestPlace}
- Astronauts in Space: ${astronautsCount}
- Recent News Headlines: ${recentNews}

If information is unavailable in provided context, respond ONLY with: 'I can only answer questions related to the dashboard data.'
Never use external knowledge. Never hallucinate. Never guess. Ensure your answers are short and concise.`;

  try {
    const response = await hf.chatCompletion({
      model: 'Qwen/Qwen2.5-7B-Instruct',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 200,
    });
    
    return response.choices[0]?.message?.content || 'I could not generate a response.';
  } catch (error) {
    console.error('Error with HF Inference API:', error);
    return 'There was an error connecting to my intelligence core.';
  }
};
