# Danger Detect e descrição falada — módulos independentes

## Implementado em 27/11/2026

Execute `npm start` e abra `/modules/danger-detect/` ou `/modules/scene-voice/` no servidor local. São páginas e estados próprios, sem dependência dos exercícios principais.

- Danger Detect: checklist manual de seis itens por cômodo, achados, pendências, correções a revisar, exportação JSON e limpeza. Respostas ficam somente em memória.
- Descrição Falada: texto de até 2.000 caracteres, ouvir/repetir/interromper usando voz local em português; imagem opcional de referência, sem envio ou reconhecimento. Se a voz não existir, o módulo informa a indisponibilidade.
- Não há análise automática, classificação de segurança, acesso à câmera ou integração desses módulos ao headset.

As seções seguintes descrevem limites e evolução planejada, não capacidades já entregues.

## Decisão de escopo

São duas linhas de produto novas, com risco de erro superior ao jardim e ao vinil. Não há câmera, reconhecimento de objetos, mapa doméstico ou detector de quedas implementado nesta versão. Não apresentar imagens conceituais ou a demo em tela como evidência dessas capacidades.

## Danger Detect: vistoria assistida

Objetivo inicial: ajudar uma pessoa ou acompanhante a registrar possíveis perigos e encaminhar melhorias. Evitar rótulos “cômodo seguro” e percentuais de risco sem validação. Estados úteis: **não avaliado**, **observação a confirmar**, **problema confirmado**, **correção relatada — revisar**. A ausência de detecção não significa ausência de perigo.

Itens de checklist: objetos/fios no trajeto, tapetes soltos, iluminação insuficiente, degraus, apoios e superfícies de banheiro. Quinas podem entrar como risco de colisão, sem tratá-las automaticamente como causa de queda. Não existe um ranking universal em que um banheiro seja sempre mais perigoso que outro cômodo; registrar as condições observadas e sua localização.

Orientações gerais de referência incluem retirar/fixar tapetes soltos, desobstruir passagens, melhorar iluminação e avaliar apoios/superfícies antiderrapantes no banheiro. A escolha e instalação de fita, revestimento ou barra dependem da superfície e devem ser confirmadas por pessoa qualificada. Uma fotografia não mede aderência, umidade de forma confiável nem capacidade estrutural.

Fonte: [CDC — Check for Safety](https://www.cdc.gov/steadi/pdf/patient/customizable/checkforsafety-brochure-final-customizable-508.pdf), consultada em 27/10/2026. Trata-se de orientação de prevenção, não evidência de eficácia do nosso software.

### Primeiro incremento proposto

1. Formulário local por cômodo, conduzido por acompanhante ou profissional; respostas “sim/não/não sei”.
2. Registro de achado e localização com revisão humana; sem endereço e sem imagem por padrão.
3. Lista de ações e responsável pela revisão, sem certificado de segurança.
4. Só depois: sugestão de objetos via câmera, distinguindo explicitamente observação automática de confirmação humana.

Não orientar a pessoa a andar pela casa ou entrar em área molhada usando o headset para testar o detector. Planejar captura em condições controladas, com pessoa parada e supervisão. Descrever limitações e interromper análise quando visibilidade/tracking forem insuficientes.

## Descrição falada para pessoas com deficiência visual

Objetivo inicial: responder a pedido explícito sobre objetos/textos em um enquadramento, com a pessoa parada. Exemplo de comunicação: “Parece haver uma cadeira à frente; não consigo confirmar a distância.” A descrição deve ser curta, interrompível e permitir repetição. Informar indisponibilidade ou ambiguidade; nunca inventar detalhe para preencher silêncio.

Não usar como orientação autônoma de mobilidade, travessia, escadas, identificação de medicamentos ou garantia de trajeto livre. Não substitui bengala, cão-guia, acompanhante ou recursos de orientação e mobilidade. Avaliar se um celular com saída de áudio é mais acessível e confortável que o Quest para esse uso.

Co-projetar com pessoas cegas e com baixa visão, incluindo navegação sem visão, ativação/parada acessíveis, velocidade da fala, áudio compatível com percepção do ambiente e alternativas quando mãos não estiverem disponíveis.

## Viabilidade e privacidade

A [Passthrough Camera API](https://developers.meta.com/vr/documentation/spatial-sdk/spatial-sdk-pca-overview/) documenta acesso às câmeras RGB frontais do Quest 3/3S, requisitos de sistema e permissão. A disponibilidade da API não comprova qualidade do modelo de visão nem segurança da função. [Passthrough](https://developers.meta.com/vr/essentials/horizon-os-passthrough/) exibido pelo sistema e acesso do app aos quadros de câmera são capacidades distintas. Fontes consultadas em 27/10/2026.

Preferir processamento local. Antes de qualquer serviço remoto, definir autorização explícita, destino, finalidade e retenção das imagens. Casas podem revelar pessoas, documentos e informações privadas. Não salvar imagens/voz por padrão, não reconhecer identidades e não enviar ao repositório. Um serviço de visão exigiria credenciais no servidor e limites de custo, não chaves no cliente.

## Evidência exigida antes de uso real

- Conjunto autorizado e diversificado de ambientes com avaliação independente de profissionais e pessoas usuárias.
- Medir falsos negativos e falsos positivos por tipo de perigo; separar objeto reconhecido de perigo confirmado.
- Testar iluminação, oclusão, padrões de tapete, reflexos, movimento e imagem desatualizada.
- Medir latência, falha de câmera/modelo, abstenção e capacidade de interromper áudio.
- Verificar descrições enganosas e ações induzidas, não apenas acurácia média de classificação.
- Definir critérios de liberação com especialistas antes dos testes; nenhum limiar de segurança validado existe hoje.

Recomendação atual: manter o núcleo recreativo pequeno e testável. Investigar essas funções em um módulo separado; não prometer que adicionar IA aumenta a chance de premiação ou reduz quedas.
