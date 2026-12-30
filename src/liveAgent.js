// Opens the real Agentplace agent with a visitor's question.
// Nothing loads until someone sends one, so the page stays fast and the
// Agentplace bar never sits on top of the design.

const SCRIPT = 'https://agentplace.io/admin/embed/v1.js';
let loading;

function load() {
  loading ??= new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = SCRIPT;
    tag.onload = () => resolve(window.AgentplaceAssistant);
    tag.onerror = () => {
      loading = undefined; // lets the next try start fresh
      tag.remove();
      reject(new Error('Could not load the live agent'));
    };
    document.head.appendChild(tag);
  });
  return loading;
}

export async function askLive(agentUrl, text, onClose) {
  const Assistant = await load();
  const agent = Assistant.init({ agentUrl });
  try {
    await agent.ready;
    agent.on('closed', () => {
      agent.destroy();
      onClose();
    });
    await agent.sendMessage({ text });
  } catch (error) {
    agent.destroy();
    throw error;
  }
}
