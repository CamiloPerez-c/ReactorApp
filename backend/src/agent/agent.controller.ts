import { Controller, Get, Post, Body } from '@nestjs/common';
import { AgentService } from './agent.service';

@Controller('agents')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Get()
  async getAgents() {
    return this.agentService.listAgents();
  }

  @Post()
  async createAgent(@Body() body: any) {
    return this.agentService.createAndDeployAgent(body);
  }
}