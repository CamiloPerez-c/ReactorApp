import { Injectable, HttpService } from '@nestjs/common';

@Injectable()
export class OrchestratorService {
  private n8nApiUrl = process.env.N8N_API_URL || 'http://orchestrator:5678';

  constructor(private http: HttpService) {}

  async triggerWorkflow(workflowId: string, data: any) {
    const url = `${this.n8nApiUrl}/api/v1/workflows/${workflowId}/run`;
    const response = await this.http.post(url, { data }).toPromise();
    return response.data;
  }
}