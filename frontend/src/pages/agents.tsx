import { useEffect, useState } from 'react';

export default function Agents() {
  const [agents, setAgents] = useState([]);
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents`)
      .then(res => res.json())
      .then(setAgents);
  }, []);
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Agent Squad Configurator</h2>
      <ul className="space-y-2">
        {agents.map((agent: any) => (
          <li key={agent.id} className="border p-2 rounded">
            <strong>{agent.name}</strong> - {agent.description}
          </li>
        ))}
      </ul>
    </div>
  );
}