import { useState } from 'react';

export default function CreateAgent() {
  const [name, setName] = useState('');
  const [type, setType] = useState('text');
  const [provider, setProvider] = useState('openai');
  const [model, setModel] = useState('gpt-3.5-turbo');
  const [trigger, setTrigger] = useState('manual');
  const [action, setAction] = useState('reply');
  const [status, setStatus] = useState('');

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setStatus('Creating...');
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, type, provider, model, trigger, action }),
    });
    if (res.ok) setStatus('Agent deployed!');
    else setStatus('Error deploying agent');
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Create New AI Agent</h2>
      <form onSubmit={handleCreate} className="flex flex-col space-y-2 w-96">
        <input placeholder="Agent Name" value={name} onChange={e => setName(e.target.value)} className="p-2 border" />
        <select value={type} onChange={e => setType(e.target.value)} className="p-2 border">
          <option value="text">Text LLM</option>
          <option value="voice">Voice (Twilio)</option>
          <option value="sms">SMS Bot</option>
        </select>
        {type === 'text' && (
          <>
            <select value={provider} onChange={e => setProvider(e.target.value)} className="p-2 border">
              <option value="openai">OpenAI</option>
              <option value="openrouter">OpenRouter</option>
              <option value="huggingface">Hugging Face</option>
              <option value="ollama">Ollama</option>
            </select>
            <input placeholder="LLM Model" value={model} onChange={e => setModel(e.target.value)} className="p-2 border" />
          </>
        )}
        <select value={trigger} onChange={e => setTrigger(e.target.value)} className="p-2 border">
          <option value="manual">Manual</option>
          <option value="webhook">Webhook</option>
          <option value="schedule">Scheduled</option>
        </select>
        <select value={action} onChange={e => setAction(e.target.value)} className="p-2 border">
          <option value="reply">Reply</option>
          <option value="call">Call</option>
          <option value="sms">Send SMS</option>
        </select>
        <button className="btn" type="submit">Create & Deploy Agent</button>
        {status && <div className="mt-2">{status}</div>}
      </form>
    </div>
  );
}