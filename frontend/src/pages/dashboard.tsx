import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <ul className="space-y-2">
        <li><Link href="/agents">Configure Agent Squad</Link></li>
        <li><Link href="/workflow-demo">Run Demo Workflow</Link></li>
        <li><Link href="/usage">View Usage & Costs</Link></li>
        <li><Link href="/marketplace">Agent Marketplace</Link></li>
      </ul>
    </div>
  );
}