function buildN8nWorkflow(config: any) {
  const llmNode = config.type === 'text'
    ? {
        parameters: {
          prompt: '{{ $json.prompt }}',
          model: config.model,
          provider: config.provider, // "openai", "openrouter", "huggingface", etc.
        },
        id: "llm",
        name: "LLM",
        type: "custom.llm", // Custom node type, or use n8n community node for LLMs
        typeVersion: 1,
        position: [400, 300]
      }
    : null;
  
  const twilioNode = (config.type === 'voice' || config.type === 'sms')
    ? {
        parameters: {
          to: '{{ $json.to }}',
          message: '{{ $json.message }}',
          accountSid: process.env.TWILIO_ACCOUNT_SID,
          authToken: process.env.TWILIO_AUTH_TOKEN,
          type: config.type
        },
        id: "twilio",
        name: "Twilio",
        type: "n8n-nodes-base.twilio",
        typeVersion: 1,
        position: [600, 300]
      }
    : null;

  // Connections: Start -> LLM/Twilio
  return {
    name: config.name,
    active: true,
    nodes: [
      {
        parameters: {},
        id: "start",
        name: "Start",
        type: "n8n-nodes-base.start",
        typeVersion: 1,
        position: [200, 300]
      },
      ...(llmNode ? [llmNode] : []),
      ...(twilioNode ? [twilioNode] : [])
    ],
    connections: {
      start: {
        main: [[{ node: llmNode ? "LLM" : "Twilio", type: "main", index: 0 }]]
      }
    }
  };
}