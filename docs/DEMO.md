# Demo pública e avaliação

Endereço: https://vivamente-60-demo.curlyfern4.chatgpt.site

## Roteiro sugerido para vídeo de até três minutos

- 0:00–0:25: apresentar público, necessidade de inclusão digital e objetivo de bem-estar.
- 0:25–1:10: concluir uma sequência curta no Jardim; mostrar pausa e instruções.
- 1:10–1:45: abrir `#vinyl`, tocar a melodia original e mostrar personalização.
- 1:45–2:20: mostrar um achado fictício na vistoria manual e o campo de descrição falada. Não apresentar como reconhecimento automático.
- 2:20–2:50: mostrar a proposta de uso em instituições e em casa, próximos testes e convite a parceiros.

Grave somente dados fictícios e músicas que tenha direito de reproduzir. Não mostre arquivos pessoais. A apresentação é da demo web, não de um APK VR. Se não houver voz local em português, mostre a mensagem de indisponibilidade.

## Compartilhar uma atividade

- Jardim: `/#garden`
- Vinil: `/#vinyl`
- Sobre: `/#sobre-projeto`

Trocar de atividade encerra a rodada atual e registra seu encerramento, sem marcar conclusão. O botão Voltar do navegador pode retornar à atividade anterior.

## Preparar a publicação

Execute `npm test` e `npm run build:demo` na raiz do repositório. Publique o conteúdo gerado em `dist/` na raiz do domínio. O empacotador inclui somente HTML, CSS, JavaScript e SVG das pastas de interface explicitamente permitidas. Ele não remove arquivos preexistentes da pasta de destino; use uma pasta dedicada à demo.

O checkout de hospedagem é separado do repositório Unity e contém sua própria identidade de publicação. Atualize seus arquivos públicos a partir de `dist/` após cada mudança, preservando a identidade do site. Nunca copie credenciais, `.git`, `.env`, registros pessoais ou o servidor local para a publicação.

## Limites

A versão estática não tem API de análise de imagens, banco de participantes, login próprio, modo VR ou backend de telemetria. Custos de implantação e resultados assistivos ainda precisam ser avaliados.
