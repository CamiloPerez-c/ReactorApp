import axios from 'axios';

export async function queryHuggingFace(prompt: string, model: string) {
  const response = await axios.post(
    `https://api-inference.huggingface.co/models/${model}`,
    { inputs: prompt },
    { headers: { Authorization: `Bearer ${process.env.HF_API_TOKEN}` } }
  );
  return response.data;
}