# ADR 0001 — PostgreSQL como banco primário

- Status: aceito
- Data: 2026-07-27

## Contexto

O produto possui dados fortemente relacionados: jogadores, contas, perfis
profissionais, partidas, participantes, séries, campeonatos, builds, versões,
forks, rankings e contribuições de pontuação.

Além das relações, o domínio exige:

- impedir a duplicação de partidas importadas;
- preservar integridade entre entidades;
- atualizar múltiplos registros atomicamente;
- executar filtros, agregações e comparações;
- auditar e explicar rankings;
- manter migrations versionadas.

Os dados brutos de fontes externas e do parser de replay podem ter formato
variável, mas não representam a maior parte do modelo transacional.

## Decisão

Usar PostgreSQL como banco de dados primário.

Dados centrais serão modelados de forma relacional, com chaves estrangeiras,
constraints e índices únicos. JSONB será reservado para payloads externos ou
artefatos sem estrutura estável, quando houver justificativa.

Arquivos de replay não serão armazenados diretamente no banco. Eles deverão
ser mantidos em armazenamento de objetos ou, durante o desenvolvimento local,
em um diretório de artefatos controlado.

O ORM e a estrutura inicial das migrations ainda serão escolhidos em uma
decisão separada.

## Alternativa considerada: MongoDB

MongoDB é tecnicamente aplicável aos payloads brutos e documentos derivados,
mas não será o banco primário. O modelo do produto contém muitas relações
muitos-para-muitos e invariantes entre registros. Usar referências entre
coleções ou duplicar esses dados transferiria parte relevante da consistência
para a aplicação.

Adicionar MongoDB apenas para guardar JSON bruto aumentaria o custo operacional
sem benefício comprovado no MVP. PostgreSQL com JSONB cobre essa necessidade
inicial.

## Consequências

- O banco passa a ser a última barreira contra duplicação e referências
  inválidas.
- Jobs continuam obrigatoriamente idempotentes; constraints complementam, mas
  não substituem, essa regra.
- Alterações de schema exigem migrations.
- Payloads brutos não devem virar JSONB por conveniência quando possuírem
  estrutura relacional útil.
- A necessidade de um banco documental separado deverá ser comprovada por
  volume, formato ou padrão de consulta real.
