# Contrato de métricas do protótipo

Este contrato mede apenas a utilização e o funcionamento dos exercícios. Não mede saúde, cognição no cotidiano, humor, diagnóstico ou eficácia clínica. Nenhum alvo numérico é definido sem dados de linha de base e sem um protocolo de piloto aprovado.

## Decisões que estas métricas apoiam

| Decisão | Evidência mínima | Limite |
| --- | --- | --- |
| Corrigir o fluxo do Jardim da Memória | Rodadas concluídas, encerradas, pausadas e tentativas | Concluir uma sequência não demonstra benefício fora do exercício. |
| Ajustar nível e ritmo | Comprimento da sequência, ritmo, duração ativa e erros da rodada | Erros podem refletir interação, instrução ou preferência; não são diagnóstico. |
| Verificar controles da Sala de Vinil | Iniciar, pausar, retomar, encerrar e duração ativa | Não inferir gosto, lembranças ou bem-estar pelo uso. |
| Decidir se o registro local é útil no piloto | Consentimento para salvar, exportação e limpeza local | Não há coleta remota, identificador pessoal ou painel neste protótipo. |

## Princípios de privacidade

- O comportamento padrão é somente memória: os dados desaparecem ao recarregar ou fechar a página.
- Persistência é opcional, com controle visível e desativado. Quando aceita, fica exclusivamente no `localStorage` do navegador atual.
- Exportar cria um arquivo JSON no dispositivo; apagar remove todos os registros e preferências métricas locais daquela origem.
- Não registrar nome, e-mail, idade, data de nascimento, texto de personalização, músicas enviadas, conteúdo de áudio, endereço, IP, voz, imagem, dados de saúde ou identificadores de headset.
- Não enviar dados a servidor, análise de terceiros ou repositório. Uma futura coleta de dados pessoais ou de saúde exige definir base, consentimento, responsáveis, retenção, segurança e protocolo antes da implementação.

## Unidade de observação

Uma **rodada** é uma tentativa de exercício com início explícito e término explícito ou interrupção observável. A sessão agrupa rodadas ocorridas enquanto a página está aberta e recebe apenas um identificador aleatório efêmero. Ela não identifica uma pessoa.

`activeDurationMs` conta tempo de atividade entre o início e o término, descontando todo o período pausado. O relógio também pausa quando a página fica oculta. Nunca usar duração ativa como medida de esforço, capacidade ou benefício.

## Registro de rodada

Campos comuns:

| Campo | Tipo | Regra |
| --- | --- | --- |
| `schemaVersion` | inteiro | Versão do contrato; iniciar em `1`. |
| `sessionId` | string aleatória | Criada ao abrir a página; não persistir fora de um registro aceito. |
| `roundId` | string aleatória | Única por rodada. |
| `experienceId` | enum | `jardim_memoria` ou `sala_vinil`. |
| `startedAt` | ISO 8601 | Horário local do dispositivo no início explícito. |
| `endedAt` | ISO 8601 | Horário no fim da rodada; ausente enquanto aberta. |
| `activeDurationMs` | inteiro não negativo | Parede entre início e término menos pausas e página oculta. |
| `pauseCount` | inteiro não negativo | Incrementar uma vez para cada transição ativa → pausada. |
| `completed` | boolean | `true` somente quando o critério do exercício foi atingido. |
| `endReason` | enum | `completed`, `ended_by_person`, `reset`, `navigation` ou `page_hidden`. |
| `repeatCount` | inteiro não negativo no Jardim | Reapresentações da sequência na mesma rodada; preservam o progresso e não criam outra rodada. |

Campos do Jardim da Memória:

| Campo | Tipo | Regra |
| --- | --- | --- |
| `sequenceLength` | inteiro 2–5 | Número de flores definido antes do início. |
| `pace` | enum | `calmo` ou `lento`. |
| `attemptCount` | inteiro não negativo | Somente seleção avaliada enquanto a rodada aguarda entrada e não está pausada. |
| `correctSelections` | inteiro não negativo | Seleções avaliadas que correspondem ao próximo item. |
| `incorrectSelections` | inteiro não negativo | Seleções avaliadas que não correspondem ao próximo item. |

Invariantes: `attemptCount = correctSelections + incorrectSelections`; `correctSelections ≤ sequenceLength`; `completed = true` requer `correctSelections = sequenceLength`; após `completed = true`, não aceitar novas seleções na mesma rodada.

Campos da Sala de Vinil:

| Campo | Tipo | Regra |
| --- | --- | --- |
| `sequenceLength`, `pace`, `attemptCount`, `correctSelections`, `incorrectSelections` | `null` | Não são aplicáveis, não são zero. |
| `playCount` | inteiro não negativo | Inícios ou retomadas de reprodução após ação da pessoa. |
| `pauseCount` | inteiro não negativo | Pausas de reprodução, inclusive perda de foco quando o app pausa automaticamente. |
| `stopCount` | inteiro não negativo | Ações explícitas de encerrar. |

Não registrar o título, arquivo, artista, letra ou qualquer metadado de uma faixa.

## Nulo, zero e ausência

- **Zero** significa que a métrica se aplica e ocorreu zero vezes: por exemplo, `incorrectSelections: 0` em rodada concluída sem erros.
- **`null`** significa que a métrica não se aplica: por exemplo, sequência na Sala de Vinil.
- **Campo ausente** significa que a versão do schema não suportava o campo ou que a rodada ainda está em curso; não interpretar como zero.
- Não transformar rodadas incompletas em concluídas. `endReason` explica a interrupção sem imputar motivo pessoal.

## Ciclo de vida e qualidade

1. Criar a rodada somente após a ação explícita de começar ou ouvir.
2. Atualizar contadores em memória durante a interação. Pausa deve impedir a contagem de tentativas e o tempo ativo.
3. Fechar a rodada uma vez. Falhas de recarregamento ou navegação preservam `endReason: navigation` apenas se o runtime puder gravá-lo localmente; caso contrário, não inventar registro.
4. Antes de persistir, validar enums, números finitos e invariantes. Registros inválidos não devem ser exportados.
5. Exportar somente uma cópia JSON local com `schemaVersion` e `exportedAt`; não modificar nem apagar os dados durante a exportação.
6. Ao importar ou analisar futuramente, deduplicar por `roundId`, manter registros de versões diferentes separados e tratar campos desconhecidos como não interpretados.

## Leitura responsável em um piloto

Relate contagens de rodadas e proporções com denominadores claros, por exemplo: “x de y rodadas iniciadas foram concluídas”. Separe Jardim e Vinil; não some as duas experiências. Exiba distribuição de duração ativa e tamanho da sequência antes de resumir médias. Não compare pessoas, dias ou grupos sem confirmar a mesma versão, mesma elegibilidade, mesmo período de observação e consentimento.

As métricas são sinais operacionais. Mudança em conclusão, tempo ou erro não estabelece causa e não autoriza alegar melhoria cognitiva, motora, emocional ou social.

## Checagens antes de uso

- Iniciar, pausar, retomar, errar, concluir, repetir, encerrar e mudar de experiência; conferir uma rodada para cada fim.
- Confirmar que 10 segundos pausados não aumentam `activeDurationMs` e que a página oculta também interrompe o relógio.
- Conferir invariantes em rodada sem erro, com erro, incompleta e repetida.
- Confirmar toggle desligado: atualizar página não restaura registros. Com toggle ligado: exportar, apagar e atualizar página nos três estados.
- Examinar JSON exportado: nenhuma preferência textual, faixa, nome ou outro dado pessoal deve aparecer.
