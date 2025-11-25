import { PrismaClient, UserRole, AgentType, AgentLevel, LlmProfile } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'demo-company' },
    update: {},
    create: {
      name: 'Demo Company',
      slug: 'demo-company',
      plan: 'PRO',
      isActive: true,
      settings: {
        timezone: 'UTC',
        currency: 'USD',
      },
    },
  });

  console.log('✅ Created tenant:', tenant.name);

  // Create owner user
  const passwordHash = await bcrypt.hash('Demo123!', 10);

  const owner = await prisma.user.upsert({
    where: { id: 'seed-owner-id' },
    update: {},
    create: {
      id: 'seed-owner-id',
      tenantId: tenant.id,
      email: 'owner@demo.com',
      name: 'Demo Owner',
      role: UserRole.OWNER,
      passwordHash,
      isActive: true,
    },
  });

  console.log('✅ Created owner user:', owner.email);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { id: 'seed-admin-id' },
    update: {},
    create: {
      id: 'seed-admin-id',
      tenantId: tenant.id,
      email: 'admin@demo.com',
      name: 'Demo Admin',
      role: UserRole.ADMIN,
      passwordHash,
      isActive: true,
    },
  });

  console.log('✅ Created admin user:', admin.email);

  // Create demo agents
  const salesAgent = await prisma.agent.create({
    data: {
      tenantId: tenant.id,
      name: 'Sales Lead Qualifier',
      type: AgentType.SALES,
      description: 'Qualifies incoming sales leads and schedules meetings',
      level: AgentLevel.PRO,
      llmProfile: LlmProfile.PRO,
      createdBy: owner.id,
      config: {
        tone: 'professional',
        language: 'en',
        rules: ['Always be polite', 'Ask qualifying questions', 'Schedule follow-ups'],
      },
    },
  });

  console.log('✅ Created agent:', salesAgent.name);

  const marketingAgent = await prisma.agent.create({
    data: {
      tenantId: tenant.id,
      name: 'Content Marketing Agent',
      type: AgentType.MARKETING,
      description: 'Creates marketing content and social media posts',
      level: AgentLevel.STANDARD,
      llmProfile: LlmProfile.STANDARD,
      createdBy: owner.id,
      config: {
        tone: 'friendly',
        language: 'en',
        platforms: ['twitter', 'linkedin', 'blog'],
      },
    },
  });

  console.log('✅ Created agent:', marketingAgent.name);

  // Create demo orchestration
  const orchestration = await prisma.orchestration.create({
    data: {
      tenantId: tenant.id,
      name: 'Lead Processing Pipeline',
      description: 'Automated pipeline for processing and qualifying new leads',
      entrypoint: 'WEBHOOK',
      status: 'DRAFT',
      createdBy: owner.id,
      diagram: {
        nodes: [
          { id: '1', type: 'trigger', label: 'New Lead' },
          { id: '2', type: 'agent', label: 'Qualify Lead', agentId: salesAgent.id },
          { id: '3', type: 'hitl', label: 'Human Review' },
          { id: '4', type: 'action', label: 'Send Email' },
        ],
        edges: [
          { from: '1', to: '2' },
          { from: '2', to: '3' },
          { from: '3', to: '4' },
        ],
      },
    },
  });

  console.log('✅ Created orchestration:', orchestration.name);

  // Create initial usage record
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  await prisma.usageRecord.create({
    data: {
      tenantId: tenant.id,
      periodStart: startOfMonth,
      periodEnd: endOfMonth,
      agentExecutions: 0,
      llmTokensUsed: 0,
      voiceMinutes: 0,
      hitlTasksCreated: 0,
    },
  });

  console.log('✅ Created usage record');

  console.log('\n🎉 Seed completed successfully!');
  console.log('\n📝 Demo Credentials:');
  console.log('   Owner: owner@demo.com / Demo123!');
  console.log('   Admin: admin@demo.com / Demo123!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
