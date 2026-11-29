# Registro de validação

## Ambiente de criação — 27/10/2026

- Arquivos e lógica revisados estaticamente.
- Núcleo C# compilado com Add-Type no PowerShell; passaram verificações executadas de bloqueio durante apresentação, pausa, erro sem avanço, conclusão e reset. Manifest JSON analisado sem erro. Isso não substitui a compilação Unity.
- .NET runtime presente; SDK ausente. Testes console preparados, mas execução indisponível neste ambiente.
- Unity não localizado no caminho padrão. Importação, resolução de pacotes, compilação C#, aparência e APK ainda não validados.
- Nenhum teste em Meta Quest ou simulador executado.
- GitHub CLI falhou na execução restrita; a checagem fora dela confirmou autenticação válida. Repositório remoto criado e posteriormente tornado público a pedido do responsável.
- Primeira execução do GitHub Actions não iniciou: a plataforma reportou falha de pagamentos recentes ou necessidade de aumentar o limite da conta. Não foi falha dos testes; o workflow não executou.
- Duas ilustrações conceituais geradas com IA e inspecionadas visualmente; ambas trazem aviso de que não são capturas do aplicativo. Não validam a interface Unity.

## Critérios antes de declarar protótipo VR funcional

- Importar sem erros no Unity de referência e registrar packages-lock.json e arquivos .meta gerados.
- Executar os testes do núcleo com SDK .NET.
- Criar a cena pelo menu e concluir uma rodada com mouse.
- Habilitar OpenXR e executar Project Validation sem problemas impeditivos.
- Gerar e instalar APK; confirmar tracking, escala e orientação com a pessoa sentada.
- Selecionar cada alvo com controles esquerdo/direito, sem duplicação por gatilho mantido.
- Pausar durante apresentação e resposta; garantir que progresso não avance; retomar e concluir.
- Encerrar durante apresentação; reiniciar sem animações ou contadores da rodada anterior.
- Confirmar números e instruções legíveis, distinguindo flores sem depender somente da cor.
- Verificar altura, alcance, fadiga, desconforto e facilidade de interromper com usuários; registrar resultados antes de expandir.

Até concluir estes itens, a entrega é uma base de implementação, não um aplicativo VR validado.

## Verificação de 27/11/2026

- `npm test`: 15 testes aprovados, incluindo estados do jardim, registros locais, contratos da vistoria e servidor HTTP.
- `tests/core-checks.ps1` executado em PowerShell 7: 8 verificações C# aprovadas. Windows PowerShell 5 falhou por usar compilador antigo; o script agora exige versão 7.
- Navegador: registrar tapete na Sala gerou um achado; Banheiro continuou sem respostas; voltar à Sala preservou o registro.
- Descrição Falada: exemplo fictício carregado; tentativa de leitura informou ausência de voz local em português. Reprodução audível não validada.
- Capturas reais dos dois módulos salvas em docs/screenshots. Capturas Jardim/Vinil são da etapa anterior de 27/10/2026.
- Política de imagens ajustada para permitir prévia local por blob. Seleção de imagem ainda não testada pela interface.
- Unity, APK, headset, hand tracking e reconhecimento automático continuam não validados/não implementados conforme README.

## Revisão de 29/11/2026

- Repositório local comparado ao origin/main, sem divergência antes das alterações.
- `npm test`: 16 testes aprovados, incluindo o novo empacotamento estático e exclusão de arquivos não públicos.
- `npm run build:demo`: gerou 17 arquivos públicos.
- Navegador: entrada por `#vinyl`, troca para Jardim e botão Voltar confirmaram atividade, endereço e foco no título.
- README reestruturado com demo pública, captura atual, tabela de capacidades e roteiro de avaliação; criado docs/DEMO.md.
- Não foi realizado novo build Unity, teste em Quest ou avaliação clínica.
