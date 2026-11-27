# Arquitetura do protótipo

## Dois executáveis, um produto

- **Unity/Meta Quest:** código C# do jardim e sala de vinil, Unity XR/OpenXR, entrada de controles e mouse. Importação e build Android dependem do Unity e da configuração XR descrita no README.
- **Demo web local:** interface em HTML/CSS/JavaScript, lógica de memória testável, áudio com Web Audio/arquivos locais. Executa em tela, não é emulador do Unity nem comprova funcionamento no Quest.

As regras são implementadas separadamente em C# e JavaScript; os testes de cada ambiente precisam continuar verificando os mesmos invariantes. A demo não é uma conversão automática do projeto Unity.

## Servidor e fronteiras

`node web/server.mjs` escuta somente em `127.0.0.1:4173`. Serve arquivos do frontend e o endpoint de saúde. Não recebe resultados de participantes, músicas ou relatos, não usa banco remoto e não requer segredo. A porta pode ser alterada pela variável PORT.

| Operação | Contrato |
|---|---|
| GET/HEAD `/` | Interface HTML |
| GET/HEAD `/api/health` | Status, nome, versão e indicação de armazenamento no navegador |
| GET/HEAD arquivo `.js`, `.css`, `.html`, `.svg` na raiz web | Recurso do frontend |
| Outros métodos | 405; nenhuma mutação |
| Caminhos fora da lista de formatos/raiz | 404 |
| Host externo | 403 |

O servidor aplica CSP, nosniff, frame-ancestors e política sem câmera/microfone/geolocalização. Recursos são locais; músicas escolhidas usam URLs blob no navegador. Scripts externos e envio de formulários são bloqueados. A personalização CSS dinâmica requer style-src unsafe-inline; scripts inline continuam proibidos.

## Dados

Sem cadastro, sem dado clínico e sem upload para o servidor. Resultados transitórios ficam em memória; a pessoa pode optar por guardar no próprio navegador, exportar ou apagar. LocalStorage não é armazenamento adequado para dados clínicos ou identificação pessoal. O escopo desta versão é demonstrar o exercício e sua medição operacional.

Para um piloto institucional com participantes identificados, uma futura API exigirá definição de finalidade, autenticação, autorização, retenção e consentimento apropriados antes da coleta. Não há necessidade de criar esse serviço para a demonstração atual.

## Testes e limites

Testes de domínio verificam as transições de estado. Testes HTTP verificam o contrato real do servidor em porta efêmera, inclusive entradas inválidas e tentativa de acessar arquivos internos. Inspeção no navegador verifica interface, navegação, interação e responsividade. Nenhuma dessas camadas substitui testes do Unity/Quest nem avaliação de usabilidade com pessoas idosas.
