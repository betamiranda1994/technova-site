export interface ContactMessage {
  nome: string;
  email: string;
  telefone?: string;
  mensagem: string;
}

export async function sendContactMessage(message: ContactMessage): Promise<{ success: boolean; message: string }> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulating validation
  if (!message.nome || !message.email || !message.mensagem) {
    return {
      success: false,
      message: 'Nome, E-mail e Mensagem são campos obrigatórios.'
    };
  }

  // Simple email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(message.email)) {
    return {
      success: false,
      message: 'Por favor, informe um endereço de e-mail válido.'
    };
  }

  // Success response mockup
  console.log('[Contact Service] Mensagem recebida com sucesso:', message);
  return {
    success: true,
    message: 'Sua mensagem foi enviada com sucesso! Nossa equipe entrará em contato em breve.'
  };
}
