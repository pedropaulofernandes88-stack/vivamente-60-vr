# VivaMente 60+ — Tecnologia para um envelhecimento ativo

Nome internacional: **LiveMind 60+**. Experiências acessíveis de memória, música e convivência, com espaço para preferências individuais.

## Estado da entrega

- **Demonstração web funcional:** Jardim da Memória, Sala de Vinil, personalização e registros locais opcionais.
- **Dois módulos independentes:** Danger Detect (vistoria manual) e Descrição Falada (leitura de texto fornecido por uma pessoa).
- **Base Unity/OpenXR:** cenas Jardim e Vinil, controles/mouse, posição sentada e navegação entre cenas. Ainda sem compilação Unity, APK ou teste em Meta Quest. A demonstração web não é emulação de headset nem WebXR.

## Experimentar no computador

Requer Node.js 22 ou posterior. Não há dependências externas para instalar.

```powershell
npm start
```

Abra http://127.0.0.1:4173. O servidor aceita somente conexões locais.

| Experiência | Caminho | Funções disponíveis |
| --- | --- | --- |
| VivaMente | `/` | Memória com pausa/repetição, vinil com áudio demonstrativo original ou arquivos locais, título e cor personalizados |
| Danger Detect | `/modules/danger-detect/` | Seis perguntas por cômodo, achados e pendências, exportação e limpeza |
| Descrição Falada | `/modules/scene-voice/` | Texto, ouvir/repetir/interromper, imagem local de referência |

Danger Detect não determina que um cômodo é seguro nem calcula risco de queda. Descrição Falada ainda não reconhece imagens: lê um texto informado, usando voz local em português quando disponível. Não há câmera, modelo de visão ou envio de imagens.

## Capturas reais da versão web

Estas capturas mostram o aplicativo no navegador, não a versão Unity/Quest. A vistoria e a descrição usam entradas fictícias de teste.

![Sala de Vinil no navegador](docs/screenshots/sala-vinil-web.jpg)
![Jardim da Memória no navegador](docs/screenshots/jardim-web.jpg)
![Danger Detect — vistoria manual](docs/screenshots/danger-detect-web.jpg)
![Descrição Falada — voz indisponível no ambiente de teste](docs/screenshots/descricao-falada-web.jpg)

As [ilustrações conceituais anteriores](docs/images/PROVENIENCIA.md) foram geradas com IA e não comprovam execução do aplicativo.

## Personalização

Escolha músicas e temas com a pessoa, sem presumir preferências pela idade. A Sala de Vinil permite áudio local e traz uma melodia sintética original de demonstração. Não inclui gravações comerciais. Use arquivos que tenha direito de reproduzir. Rádio, cinema e fotografias são possibilidades futuras, não ambientes já implementados.

No Unity, crie um perfil em **Assets > Create > VivaMente > Perfil de experiência** e associe ao campo Profile da sala. Consulte [Personalização](docs/PERSONALIZACAO.md).

## Abrir a base Unity

1. Abra esta pasta no Unity **6000.0.66f2**, com Android Build Support, SDK/NDK e OpenJDK.
2. Aguarde a importação e configure Active Input Handling como Input System Package (New) ou Both.
3. Use **VivaMente > Criar cenas Jardim e Vinil**. O comando preserva cenas existentes e inclui as duas na lista de build.
4. Execute Play e teste com mouse. Para Android, configure OpenXR, perfil dos controles, IL2CPP/ARM64 e resolva Project Validation.
5. Gere e teste o APK em headset antes de declarar compatibilidade ou conforto.

Meta XR SDK, hand tracking, passthrough e reconhecimento de câmera ainda não estão integrados. Não há validação de desempenho em Quest 3/3S.

## Dados e testes

O histórico dos exercícios fica em memória por padrão. Salvar no navegador é opcional, com até 200 registros, exportação JSON e opção de apagar. Não registra músicas, imagens, nome ou textos personalizados. Os módulos independentes não compartilham esse histórico e não salvam automaticamente seus dados.

```powershell
npm test
# Alternativa para verificar apenas o núcleo C#, com PowerShell 7:
pwsh -File tests/core-checks.ps1
# Com .NET SDK 8:
dotnet run --project tests/MemorySession.Tests
```

Em 27/11/2026: 15 testes web e 8 verificações do núcleo C# passaram. Voz local em português indisponível no computador de teste; a interface informou a limitação. Veja [registro de validação](docs/VALIDACAO.md).

## Documentação

- [Arquitetura](docs/ARQUITETURA.md)
- [Métricas e limites de interpretação](docs/METRICAS.md)
- [Módulos assistivos e próximas etapas](docs/DANGER-DETECT.md)
- [Análise histórica do concurso, consultada em 27/10/2026](docs/COMPETICAO.md)
- [Proposta do projeto](docs/PROJETO.md)

O repositório é público para avaliação. Não há alegação de eficácia clínica, prevenção comprovada de quedas ou substituição de tratamento e recursos de mobilidade.
