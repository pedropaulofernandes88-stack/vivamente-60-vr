# VivaMente 60+

**Boas lembranças. Novas descobertas.**

Memória, música e convivência em experiências acessíveis para pessoas com 60 anos ou mais. O projeto combina uma interface retrô moderna com uma proposta de evolução para realidade virtual, respeitando interesses, ritmo e autonomia de cada pessoa.

**[Abrir a demo pública](https://vivamente-60-demo.curlyfern4.chatgpt.site)** · [Experimentar a Sala de Vinil](https://vivamente-60-demo.curlyfern4.chatgpt.site/#vinyl) · [Guia de demonstração](docs/DEMO.md)

![Interface real da Sala de Vinil no navegador](docs/screenshots/tema-retro-moderno.jpg)

> A demo funciona no navegador, sem instalação ou óculos. A experiência imersiva completa planejada exige óculos VR compatíveis. A base Unity/OpenXR ainda não foi compilada nem validada em headset; não há APK disponível. Esta demo não é WebXR.

## Conheça em dois minutos

1. **Jardim da Memória:** escolha duas flores, pressione Começar, observe a sequência e repita a ordem. Experimente pausar ou rever a sequência.
2. **Sala de Vinil:** pressione Ouvir para tocar a melodia original de demonstração. Personalize o nome, a pergunta e a cor da sala ou selecione uma música do seu dispositivo.
3. **Acessibilidade:** use Ampliar texto, navegue pelo teclado e abra as instruções. Não há limite de tempo para responder.
4. **Módulos independentes:** explore a vistoria manual e a leitura de descrições, com as limitações indicadas na própria interface.

## O que está disponível

| Experiência | Implementado | Limite atual |
| --- | --- | --- |
| [Jardim da Memória](https://vivamente-60-demo.curlyfern4.chatgpt.site/#garden) | Sequências de 2 a 5 flores, dois ritmos, pausa, repetição e registro de atividade | Desempenho no jogo não mede benefício clínico |
| [Sala de Vinil](https://vivamente-60-demo.curlyfern4.chatgpt.site/#vinyl) | Áudio demonstrativo original, músicas locais, volume e personalização | Sem catálogo comercial; use músicas que tenha direito de reproduzir |
| [Danger Detect](https://vivamente-60-demo.curlyfern4.chatgpt.site/modules/danger-detect/) | Checklist por cômodo, achados, correções a revisar e exportação | Manual; não analisa imagens nem certifica segurança |
| [Descrição Falada](https://vivamente-60-demo.curlyfern4.chatgpt.site/modules/scene-voice/) | Ouvir, repetir e interromper texto fornecido por uma pessoa | Exige voz local em português; não reconhece a imagem de referência |
| Base Unity/OpenXR | Código das cenas Jardim e Vinil, navegação, seleção com controles/mouse e posição sentada | Importação, build, conforto e desempenho em Quest ainda não validados |

Os módulos assistivos têm páginas e estados separados do núcleo recreativo. Reconhecimento por câmera, indicação automática de possíveis perigos, hand tracking e passthrough são próximos desenvolvimentos, não funcionalidades demonstradas.

## Propósito e público

A proposta atende uso individual, lares de idosos, casas de repouso e associações de terceira idade. Busca ampliar o acesso a atividades cognitivas, inclusão digital, convivência e bem-estar mental. O baixo custo é uma meta de implantação, apoiada na alternativa em navegador e no possível compartilhamento de equipamentos; o custo total ainda precisa considerar apoio, higienização e manutenção.

O próximo passo de avaliação é um piloto acompanhado, medindo adesão, frequência, satisfação, uso dos exercícios e percepção de bem-estar. Não há comprovação de eficácia clínica, prevenção de quedas ou substituição de tratamentos e recursos de mobilidade.

## Executar localmente

Requer **Node.js 22 ou posterior**. Não há dependências externas para instalar.

```sh
git clone https://github.com/pedropaulofernandes88-stack/vivamente-60-vr.git
cd vivamente-60-vr
npm start
```

Abra **http://127.0.0.1:4173**. O servidor aceita apenas conexões locais. Para parar, use Ctrl+C. Se a porta estiver ocupada, encerre o processo anterior ou configure `PORT` com outra porta.

```sh
npm test
npm run build:demo
```

O segundo comando gera `dist/` com somente os arquivos públicos da demo. Essa pasta pode ser hospedada como site estático; o servidor Node não é necessário na hospedagem. O processo não inclui código de servidor, testes ou credenciais. Links dos módulos pressupõem publicação na raiz de um domínio. Detalhes em [DEMO.md](docs/DEMO.md).

## Organização do repositório

```text
web/                  Interface, áudio e lógica da demo
modules/              Vistoria manual e descrição falada
Assets/VivaMente/    Base Unity: núcleo, cenas e ferramentas
scripts/build-demo.mjs Empacotamento da demo estática
tests/ e web/tests/   Verificações automatizadas
docs/                 Arquitetura, métricas, limites e evidências
```

## Dados e privacidade

- Exercícios: registros em memória por padrão; salvar no navegador é opcional, com até 200 registros, exportação e exclusão.
- Músicas, imagens e textos personalizados não integram os registros de atividade e não são enviados para análise remota.
- Módulos independentes: não salvam automaticamente a vistoria ou a descrição.
- A hospedagem pública entrega os arquivos da aplicação; o aplicativo não implementa telemetria de participantes ou contas pessoais.

Voz local pode não estar instalada. Nessa situação, a Descrição Falada explica a indisponibilidade. A demo não solicita câmera ou microfone.

## Desenvolvimento VR

Abra a pasta no Unity **6000.0.66f2**, com Android Build Support, SDK/NDK e OpenJDK. Aguarde os pacotes e configure Active Input Handling para Input System Package (New) ou Both. Use **VivaMente > Criar cenas Jardim e Vinil** e teste com mouse.

Para Android, configure OpenXR, perfil de controles, IL2CPP/ARM64 e resolva Project Validation. Compile, instale e avalie em headset antes de declarar compatibilidade ou conforto. Meta XR SDK e hand tracking ainda não estão integrados. Veja [Personalização](docs/PERSONALIZACAO.md) e [Validação](docs/VALIDACAO.md).

Com PowerShell 7, o núcleo C# pode ser verificado por `pwsh -File tests/core-checks.ps1`. Com .NET SDK 8, use `dotnet run --project tests/MemorySession.Tests`. Esses testes não substituem o build Unity.

## Documentação e evidências

- [Guia da demo e gravação](docs/DEMO.md)
- [Registro de validação e pendências](docs/VALIDACAO.md)
- [Arquitetura](docs/ARQUITETURA.md) e [contrato de métricas](docs/METRICAS.md)
- [Danger Detect e Descrição Falada](docs/DANGER-DETECT.md)
- [Proposta completa](docs/PROJETO.md)
- [Imagens conceituais e procedência](docs/images/PROVENIENCIA.md): ilustrações geradas com IA, diferentes das capturas reais da interface

Nome internacional de referência: **LiveMind 60+**. Repositório público para avaliação e acompanhamento do desenvolvimento.
