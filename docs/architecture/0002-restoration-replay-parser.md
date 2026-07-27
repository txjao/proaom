# ADR 0002 — Restoration como parser inicial de replays

- Status: aceito
- Data: 2026-07-27

## Contexto

O MVP precisa converter arquivos `.mythrec` em dados compreensíveis. O projeto
`jerkeeler/restoration` fornece um CLI em Go que recebe um replay e produz JSON
com metadados, jogadores e comandos da partida.

O parser acompanha o build atual do jogo. Replays antigos podem exigir uma
versão antiga do binário, e o projeto ainda declara limitações de cobertura e
testes automatizados.

## Decisão

O worker executará o `restoration` como um processo externo versionado. O
parser não será reimplementado em TypeScript no MVP.

O fluxo inicial será:

1. obter o replay e calcular seu checksum;
2. selecionar uma versão compatível do parser;
3. executar o binário com argumentos controlados;
4. capturar a saída JSON e os erros;
5. validar o contrato mínimo da saída;
6. preservar o artefato bruto;
7. normalizar eventos para o modelo interno;
8. registrar versão do jogo, versão do parser e data do processamento.

## Limites entre componentes

- BullMQ, se adotado, apenas agenda e acompanha o job.
- O worker NestJS orquestra download, execução, validação e persistência.
- O binário Go interpreta o formato `.mythrec`.
- O normalizador TypeScript converte a saída do parser em eventos do domínio.
- A API não executa o binário diretamente durante uma requisição HTTP.

## Segurança e operação

- Não montar comandos por concatenação de strings.
- Usar execução com lista explícita de argumentos.
- Aplicar timeout e limite de tamanho à saída.
- Executar em diretório temporário isolado.
- Não confiar que o JSON emitido seja válido ou completo.
- Registrar `stdout`, `stderr` e código de saída de forma controlada, sem
  expor caminhos ou dados sensíveis.
- Fixar e verificar a origem ou checksum do binário usado em produção.

## Compatibilidade e reprocessamento

Cada processamento deverá registrar:

- checksum do replay;
- build do jogo;
- versão do parser;
- status;
- erro estruturado;
- referência ao JSON bruto;
- versão do normalizador.

Uma nova versão do parser ou normalizador poderá gerar um novo processamento
sem sobrescrever o histórico anterior.

## Licença

O projeto `restoration` usa licença MIT. A cópia ou distribuição do binário ou
de partes substanciais do código deverá preservar o aviso de copyright e os
termos da licença.
