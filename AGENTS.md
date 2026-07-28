# AGENTS.md

## 1. Finalidade deste arquivo

Este arquivo fornece contexto de produto, domínio, arquitetura e regras de trabalho para qualquer agente de IA que atue neste repositório.

O agente deve usar este documento como fonte principal de contexto antes de:

- sugerir funcionalidades;
- criar ou alterar código;
- definir arquitetura;
- modelar banco de dados;
- implementar integrações;
- criar jobs;
- alterar regras de ranking;
- modificar fluxos de autenticação;
- propor mudanças no escopo;
- produzir documentação técnica.

Quando houver conflito entre este arquivo e uma solicitação explícita do responsável pelo projeto, a solicitação mais recente do responsável pelo projeto prevalece.

---

# 2. Visão do produto

O projeto é uma plataforma comunitária e competitiva para **Age of Mythology: Retold**.

A proposta combina conceitos encontrados em produtos como:

- ProBuilds;
- HLTV;
- OP.GG;
- plataformas de build orders;
- trackers competitivos;
- comunidades de guias.

O produto não deve ser tratado apenas como mais um site de estatísticas.

O principal diferencial é transformar partidas de jogadores profissionais em informação estratégica reutilizável.

Fluxo principal:

```text
Jogadores profissionais disputam partidas
        ↓
A plataforma coleta as partidas
        ↓
Replays e metadados são processados
        ↓
Eventos estratégicos são extraídos
        ↓
A partida recebe uma linha do tempo
        ↓
Estratégias e padrões são identificados
        ↓
Usuários transformam partidas em build orders
        ↓
A comunidade publica, avalia e evolui os guias
```

A proposta central pode ser resumida como:

> Descubra o que os melhores jogadores de Age of Mythology estão testando, analise o desempenho deles entre si e transforme suas partidas em estratégias reutilizáveis.

---

# 3. Objetivos principais

A plataforma deve permitir que um usuário:

1. acompanhe partidas recentes de jogadores profissionais;
2. entenda o que aconteceu estrategicamente em cada partida;
3. veja quais deuses, panteões, mapas e estratégias estão em alta;
4. compare o desempenho de profissionais entre si;
5. acompanhe rankings profissionais e campeonatos;
6. publique suas próprias build orders;
7. derive uma build a partir de uma partida;
8. comente, favorite, avalie e adapte builds;
9. acompanhe autores e jogadores profissionais;
10. futuramente sincronize builds com uma aplicação companion.

---

# 4. Posicionamento do produto

A plataforma não deve competir diretamente com sites que já oferecem apenas:

- leaderboard;
- Elo;
- histórico simples de partidas;
- win rate geral;
- pick rate geral;
- estatísticas genéricas de deuses.

O posicionamento deve ser:

```text
ProBuilds de Age of Mythology
        +
Ranking competitivo semelhante à HLTV
        +
Comunidade estruturada de build orders
```

O produto deve responder perguntas como:

- O que os profissionais estão testando neste patch?
- Qual profissional apresenta melhor desempenho competitivo?
- Quem vence mais confrontos contra jogadores do Top 10?
- Qual profissional domina determinado matchup?
- Que build foi usada em uma partida específica?
- Quais estratégias estão emergindo?
- Essa build continua válida no patch atual?
- Como uma estratégia profissional pode ser adaptada para outro mapa ou Elo?

---

# 5. Princípios de produto

## 5.1 Dados antes de opinião

Sempre que possível, conclusões devem ser sustentadas por:

- partidas;
- replays;
- resultados;
- rankings;
- campeonatos;
- amostras claramente identificadas;
- período analisado;
- patch analisado.

Não apresentar uma estratégia como parte do meta com base em uma única partida.

## 5.2 Transparência

Rankings, classificações, tendências e recomendações devem mostrar:

- critérios;
- período;
- fontes;
- tamanho da amostra;
- última atualização;
- limitações;
- fatores que contribuíram para o resultado.

## 5.3 Separação entre fato e interpretação

A interface e a API devem distinguir:

- dado bruto;
- dado calculado;
- classificação automática;
- análise editorial;
- conteúdo criado pela comunidade.

## 5.4 Controle de escopo

Este é inicialmente um projeto pessoal e de portfólio.

Priorizar:

- valor demonstrável;
- desafios relevantes de engenharia;
- custos baixos;
- manutenção viável;
- arquitetura simples;
- entregas incrementais.

Evitar complexidade sem necessidade.

## 5.5 Monólito modular antes de microsserviços

Não dividir prematuramente o sistema em vários serviços independentes.

A arquitetura inicial preferida é:

- aplicação web;
- backend modular;
- worker separado para tarefas pesadas;
- banco relacional;
- fila;
- armazenamento de arquivos.

Microsserviços só devem ser considerados quando houver uma justificativa concreta.

---

# 6. Público-alvo

## 6.1 Jogadores competitivos

Usuários interessados em:

- melhorar desempenho;
- acompanhar o meta;
- estudar profissionais;
- encontrar builds;
- entender matchups;
- preparar-se para partidas ranqueadas.

## 6.2 Criadores de builds

Usuários que desejam:

- publicar estratégias;
- organizar guias;
- versionar builds;
- receber feedback;
- criar variações;
- construir reputação na comunidade.

## 6.3 Jogadores profissionais

Usuários que desejam:

- reivindicar seus perfis;
- divulgar partidas;
- publicar builds;
- acompanhar desempenho;
- mostrar resultados;
- vincular redes sociais.

## 6.4 Fãs do cenário competitivo

Usuários interessados em:

- rankings;
- campeonatos;
- rivalidades;
- retrospectos;
- resultados;
- estatísticas históricas.

---

# 7. Escopo funcional

A aplicação web será dividida em quatro grandes áreas.

## 7.1 Pro Matches

Área responsável por:

- feed de partidas recentes;
- filtros;
- detalhes da partida;
- linha do tempo estratégica;
- download ou referência ao replay;
- partidas relacionadas;
- criação de build a partir da partida.

## 7.2 Pro Rankings

Área responsável por:

- ranking mundial profissional;
- ranking da ladder;
- ranking de forma;
- comparações;
- confrontos diretos;
- matriz entre profissionais;
- histórico de posição;
- metodologia de pontuação.

## 7.3 Tournaments

Área responsável por:

- calendário de campeonatos;
- páginas de eventos;
- participantes;
- bracket;
- partidas;
- resultados;
- classificações;
- estatísticas do evento;
- builds identificadas durante o evento.

## 7.4 Community Builds

Área responsável por:

- editor de build;
- publicação;
- busca;
- filtros;
- comentários;
- votos;
- favoritos;
- versões;
- forks;
- coleções;
- perfis de autores.

---

# 8. Perfis de jogadores profissionais

Um profissional não deve ser identificado apenas por possuir Elo alto.

A plataforma deve manter uma lista curada.

Tipos de perfil:

## 8.1 Profissional curado

Adicionado manualmente pela administração com base em critérios como:

- participação em campeonatos;
- resultados competitivos;
- reconhecimento no cenário;
- consistência;
- histórico verificável.

## 8.2 Perfil reivindicado

O jogador prova que controla uma conta associada ao perfil.

Possíveis mecanismos:

- login com Steam;
- login com Microsoft;
- código temporário no perfil;
- validação manual;
- contato por canal oficial.

## 8.3 Jogador ranqueado

Jogador presente no leaderboard, mas não necessariamente classificado como profissional.

Não misturar automaticamente jogadores ranqueados com profissionais verificados.

---

# 9. Informações do perfil profissional

Cada perfil poderá apresentar:

- nome competitivo;
- nome de exibição;
- slug;
- país;
- equipe;
- clã;
- biografia curta;
- avatar;
- redes sociais;
- Twitch;
- YouTube;
- Steam;
- Microsoft/Xbox;
- contas do jogo;
- posição no ranking profissional;
- posição na ladder;
- ranking de forma;
- pontuação competitiva;
- evolução da posição;
- Elo atual;
- maior Elo;
- desempenho recente;
- taxa de vitória contra profissionais;
- taxa de vitória contra o Top 10;
- deuses mais utilizados;
- panteões mais utilizados;
- mapas mais jogados;
- melhores matchups;
- piores matchups;
- partidas recentes;
- partidas de campeonatos;
- títulos;
- premiação registrada;
- builds associadas;
- builds publicadas;
- histórico contra outros profissionais.

---

# 10. Ranking profissional

## 10.1 Objetivo

O ranking profissional deve classificar jogadores com base no desempenho competitivo contra outros profissionais.

Não deve ser apenas uma cópia do Elo da ladder.

A pergunta principal é:

> Quem está vencendo os melhores jogadores e em quais condições?

## 10.2 Rankings separados

A plataforma deve manter pelo menos três classificações.

### Ranking profissional

Considera:

- campeonatos;
- séries oficiais;
- adversários;
- importância das partidas;
- qualidade das vitórias;
- consistência;
- recência.

### Ranking da ladder

Representa o desempenho no sistema ranqueado do jogo.

### Ranking de forma

Representa o momento recente do jogador.

Exemplo:

```text
Ranking profissional: 3º
Ranking da ladder: 1º
Ranking de forma: 2º
```

## 10.3 Fatores de pontuação

A pontuação competitiva poderá considerar:

- resultado da partida ou série;
- nível do adversário;
- posição do adversário;
- classificação do campeonato;
- fase do campeonato;
- formato da série;
- margem da vitória;
- recência;
- atividade;
- consistência;
- resultados contra o Top 10;
- desempenho em eventos presenciais;
- desempenho em eventos online.

## 10.4 Modelo conceitual

```text
pontuação do resultado =
    resultado base
    × peso do adversário
    × peso do campeonato
    × peso da fase
    × peso de recência
```

Este modelo é conceitual.

Não implementar uma fórmula definitiva sem:

1. documentar os critérios;
2. criar testes com dados históricos;
3. comparar o resultado com avaliações humanas;
4. permitir recalibração;
5. versionar a metodologia.

## 10.5 Peso de recência

Sugestão inicial:

```text
0 a 90 dias: 100%
91 a 180 dias: 75%
181 a 365 dias: 40%
mais de 365 dias: peso reduzido
```

Os valores devem ser configuráveis.

## 10.6 Inatividade

Jogadores inativos devem sofrer redução gradual de relevância.

Não remover resultados históricos.

Separar:

- pontuação atual;
- pontuação histórica;
- ranking histórico.

## 10.7 Transparência

Toda posição deve poder ser explicada.

O usuário deve conseguir visualizar:

- partidas consideradas;
- campeonatos considerados;
- alterações recentes;
- pontos ganhos;
- pontos perdidos;
- última atualização;
- versão da metodologia.

---

# 11. Desempenho entre profissionais

## 11.1 Confronto direto

A plataforma deve permitir selecionar dois profissionais.

Dados esperados:

- séries disputadas;
- vitórias por jogador;
- partidas individuais;
- win rate;
- últimos confrontos;
- desempenho em campeonatos;
- desempenho na ladder;
- desempenho por patch;
- desempenho por mapa;
- desempenho por deus;
- desempenho por panteão;
- duração média;
- maior sequência;
- partidas relevantes.

## 11.2 Filtros do confronto

- últimos 30 dias;
- últimos 90 dias;
- últimos 365 dias;
- todos os períodos;
- ladder;
- campeonato;
- fase eliminatória;
- patch;
- mapa;
- deus;
- panteão;
- melhor de 1;
- melhor de 3;
- melhor de 5;
- melhor de 7.

## 11.3 Matriz de confrontos

Uma matriz poderá mostrar o desempenho dos principais profissionais entre si.

Exemplo:

```text
              Jogador A   Jogador B   Jogador C
Jogador A         —          58%         63%
Jogador B        42%          —          55%
Jogador C        37%         45%          —
```

Regras:

- sempre mostrar o tamanho da amostra;
- permitir selecionar período;
- diferenciar séries de partidas individuais;
- não apresentar porcentagem sem contexto;
- sinalizar amostras pequenas.

## 11.4 Rivalidades

Uma rivalidade pode ser identificada por:

- número de confrontos;
- equilíbrio dos resultados;
- frequência em campeonatos;
- finais disputadas;
- alternância de domínio;
- relevância histórica.

A classificação de rivalidade pode ser automática, editorial ou híbrida.

---

# 12. Campeonatos

## 12.1 Guia competitivo

A área de campeonatos deve reunir:

- eventos em andamento;
- próximos eventos;
- eventos concluídos;
- classificatórias;
- partidas;
- resultados;
- transmissões;
- premiações;
- formatos;
- regras.

## 12.2 Página do campeonato

Informações possíveis:

- nome;
- slug;
- status;
- tier;
- organizador;
- região;
- formato;
- modalidade;
- presencial ou online;
- data de início;
- data de término;
- premiação;
- participantes;
- regras;
- mapas;
- bracket;
- partidas;
- replays;
- resultados;
- campeão;
- vice-campeão;
- estatísticas;
- builds utilizadas;
- deuses escolhidos;
- deuses banidos;
- tempo médio das partidas.

## 12.3 Classificação dos eventos

Categorias iniciais:

- S-Tier;
- A-Tier;
- B-Tier;
- C-Tier;
- qualificatória;
- comunitário.

Os pesos de cada tier devem ser configuráveis.

## 12.4 Dados históricos

Não apagar eventos antigos.

Campeonatos concluídos formam a base para:

- rankings;
- retrospectos;
- rivalidades;
- evolução do meta;
- histórico de títulos.

---

# 13. Partidas profissionais

## 13.1 Feed

O feed deve priorizar:

- partidas recentes;
- profissionais acompanhados;
- confrontos relevantes;
- estratégias incomuns;
- mudanças de deus;
- testes de build;
- partidas com replay disponível.

## 13.2 Dados da partida

Cada partida poderá conter:

- ID externo;
- jogadores;
- contas;
- profissionais associados;
- mapa;
- patch;
- modo;
- fila;
- Elo;
- deuses;
- deuses menores;
- resultado;
- duração;
- data;
- replay;
- torneio;
- série;
- fase;
- origem dos dados;
- status de processamento.

## 13.3 Linha do tempo estratégica

Eventos relevantes:

- distribuição inicial de aldeões;
- construção de casas;
- templo;
- avanço de era;
- deus menor;
- tecnologias;
- edifícios militares;
- unidades;
- poderes divinos;
- segundo centro urbano;
- transição econômica;
- composição militar;
- melhorias;
- ataques importantes;
- mudanças de estratégia.

Exemplo:

```text
00:00 — 4 aldeões em comida e 2 em madeira
01:18 — Casa construída
02:05 — Templo iniciado
03:46 — Avanço para a Era Clássica
04:52 — Primeiro edifício militar
05:14 — Primeira unidade produzida
06:20 — Pressão sobre a mina de ouro
08:37 — Segundo Centro Urbano iniciado
```

## 13.4 Classificação de estratégias

Estados possíveis:

- experimental;
- emergente;
- consolidada;
- em declínio;
- afetada por patch;
- amostra insuficiente.

Não classificar automaticamente uma estratégia como meta sem critérios mínimos.

---

# 14. Build orders

## 14.1 Estrutura de uma build

Uma build poderá conter:

- título;
- descrição;
- autor;
- deus principal;
- panteão;
- deuses menores;
- patch;
- mapa;
- tipo de mapa;
- matchup;
- faixa de Elo;
- dificuldade;
- objetivo;
- distribuição inicial;
- etapas;
- timings;
- tecnologias;
- unidades;
- composição;
- decisões condicionais;
- pontos fortes;
- pontos fracos;
- counters;
- replays;
- partidas relacionadas;
- tags;
- idioma;
- status.

## 14.2 Etapas estruturadas

Evitar armazenar toda a build apenas como texto livre.

Cada etapa pode conter:

- ordem;
- timestamp esperado;
- idade;
- ação;
- recurso;
- quantidade;
- observação;
- condição;
- referência visual.

## 14.3 Decisões condicionais

Builds de RTS não são roteiros totalmente fixos.

Exemplo:

```text
Se o adversário fizer pressão inicial:
- adiar o segundo Centro Urbano;
- produzir unidades defensivas;
- manter mais aldeões em madeira.

Se o adversário jogar economicamente:
- priorizar o segundo Centro Urbano;
- reduzir produção militar temporariamente.
```

## 14.4 Build derivada de partida

Fluxo desejado:

```text
Partida
    ↓
Eventos processados
    ↓
Rascunho automático
    ↓
Revisão manual
    ↓
Publicação
```

A plataforma deve preservar a referência à partida original.

## 14.5 Forks

Usuários poderão criar uma variação de uma build existente.

Regras:

- preservar crédito;
- manter referência ao original;
- registrar autor da adaptação;
- mostrar diferenças;
- permitir navegar pela árvore de derivações.

## 14.6 Versionamento por patch

Estados possíveis:

- atualizada;
- testada no patch atual;
- possivelmente afetada;
- desatualizada;
- em validação.

Uma alteração relevante em unidade, tecnologia, custo ou tempo poderá marcar builds relacionadas para revisão.

---

# 15. Comunidade

Funcionalidades planejadas:

- comentários;
- respostas;
- votos;
- favoritos;
- seguir autores;
- seguir profissionais;
- coleções;
- denúncias;
- moderação;
- histórico de edição;
- reputação;
- badges;
- conteúdo privado;
- conteúdo público;
- rascunhos;
- traduções;
- forks.

## 15.1 Qualidade do conteúdo

Não depender apenas de votos.

Sinais de qualidade:

- versão atualizada;
- autor verificado;
- replay de referência;
- partidas relacionadas;
- taxa de conclusão;
- favoritos;
- avaliações;
- validação de jogadores experientes;
- testes no patch atual.

## 15.2 Moderação

Prever:

- denúncia;
- revisão;
- remoção;
- suspensão;
- bloqueio;
- registro de ações;
- regras da comunidade.

---

# 16. Autenticação

## 16.1 Prioridade inicial

Para o MVP:

1. login com Steam;
2. login tradicional ou provedor alternativo;
3. vínculo manual com conta do jogo.

## 16.2 Microsoft/Xbox

A autenticação Microsoft poderá ser adicionada posteriormente.

Não assumir que login Microsoft concede automaticamente acesso completo aos dados Xbox.

Distinguir:

- autenticação Microsoft;
- vínculo de perfil Xbox;
- acesso a dados Xbox;
- permissões adicionais.

## 16.3 Conta local

Uma conta local poderá possuir:

- ID interno;
- email;
- nome;
- username;
- avatar;
- provedores;
- papéis;
- perfil público;
- builds;
- favoritos;
- comentários;
- perfis reivindicados.

---

# 17. Companion app

O companion é um produto separado, mas integrado à mesma plataforma.

Não incluir no primeiro MVP da aplicação web.

## 17.1 Primeira versão

Possíveis funcionalidades:

- aplicação desktop;
- login;
- sincronização de builds;
- overlay transparente;
- timer;
- passo atual;
- próximo passo;
- atalhos;
- alertas;
- modo sempre no topo.

## 17.2 Fora do escopo inicial

Não implementar inicialmente:

- leitura de memória do jogo;
- automação de comandos;
- interação direta com o processo;
- coleta não autorizada;
- telemetria invasiva;
- vantagem competitiva indevida.

## 17.3 Evoluções futuras

Somente após validação técnica e legal:

- integração com mods;
- leitura de logs permitidos;
- análise pós-partida;
- visão computacional;
- telemetria oficial.

---

# 18. Atualização de dados

## 18.1 Frequência inicial

Para reduzir custos, iniciar com atualização a cada 12 horas.

Possível evolução adaptativa:

- jogadores muito ativos: 4 horas;
- demais profissionais: 12 horas;
- jogadores inativos: 24 horas.

## 18.2 Sincronização incremental

O job deve:

1. consultar novas partidas;
2. comparar IDs;
3. ignorar partidas existentes;
4. salvar apenas novos registros;
5. baixar apenas replays ausentes;
6. impedir processamento duplicado;
7. registrar falhas;
8. permitir reprocessamento.

## 18.3 Idempotência

Todos os jobs de ingestão devem ser idempotentes.

A mesma partida não pode:

- ser duplicada;
- ser processada simultaneamente;
- gerar múltiplos eventos iguais;
- duplicar pontuação de ranking.

## 18.4 Status de processamento

Possíveis estados:

- discovered;
- metadata_imported;
- replay_pending;
- replay_downloaded;
- parsing;
- parsed;
- normalized;
- published;
- failed;
- unsupported_version.

---

# 19. Replays

## 19.1 Pipeline

```text
Scheduler
    ↓
Match Collector
    ↓
Replay Downloader
    ↓
Replay Parser
    ↓
Normalizer
    ↓
Strategy Extractor
    ↓
Database
    ↓
Web Application
```

## 19.2 Versionamento

O formato de replay pode mudar.

Registrar:

- versão do jogo;
- versão do replay;
- versão do parser;
- data do processamento;
- erro encontrado;
- possibilidade de reprocessamento.

## 19.3 Dados brutos e normalizados

Separar:

- arquivo original;
- JSON bruto;
- eventos normalizados;
- dados calculados;
- análise estratégica.

Não descartar o arquivo bruto sem uma política explícita.

---

# 20. Arquitetura recomendada

## 20.1 Frontend

- Next.js;
- React;
- TypeScript;
- renderização híbrida;
- páginas públicas indexáveis;
- componentes acessíveis;
- design responsivo.

## 20.2 Backend

- NestJS;
- TypeScript;
- arquitetura modular;
- API REST inicialmente;
- documentação OpenAPI;
- validação de entrada;
- autenticação centralizada.

## 20.3 Banco

- PostgreSQL;
- migrations versionadas;
- constraints;
- índices;
- relacionamentos explícitos;
- JSONB somente quando justificado.

## 20.4 Cache e filas

- Redis;
- BullMQ;
- locks;
- retries;
- dead-letter handling;
- backoff;
- métricas dos jobs.

## 20.5 Armazenamento

- serviço compatível com S3;
- replays;
- exports;
- imagens;
- artefatos processados.

## 20.6 Worker

Um worker separado poderá:

- baixar replays;
- executar parser;
- normalizar eventos;
- gerar agregações;
- recalcular rankings.

## 20.7 Companion

- Tauri;
- React;
- TypeScript;
- integração com API da plataforma.

---

# 21. Organização recomendada do monorepo

```text
apps/
  web/
  api/
  worker/
  companion/

packages/
  ui/
  domain/
  database/
  contracts/
  config/
  eslint-config/
  typescript-config/

infra/
  docker/
  migrations/
  scripts/

docs/
  architecture/
  product/
  api/
  ranking/
```

Não criar todos os módulos antes de serem necessários.

---

# 22. Domínios do backend

Módulos sugeridos:

```text
AuthModule
UsersModule
PlayersModule
ProPlayersModule
AccountsModule
MatchesModule
ReplaysModule
BuildsModule
CommunityModule
RankingsModule
TournamentsModule
TeamsModule
NotificationsModule
ModerationModule
JobsModule
```

A existência de um módulo não significa que ele deve ser implementado imediatamente.

---

# 23. Entidades principais

Possíveis entidades:

- User;
- AuthProvider;
- GameAccount;
- Player;
- ProPlayerProfile;
- Team;
- Tournament;
- TournamentParticipant;
- TournamentStage;
- Series;
- Match;
- MatchPlayer;
- Replay;
- ReplayParse;
- MatchEvent;
- Build;
- BuildVersion;
- BuildStep;
- BuildFork;
- BuildMatchReference;
- Comment;
- Vote;
- Favorite;
- Follow;
- Ranking;
- RankingVersion;
- RankingEntry;
- RankingContribution;
- Rivalry;
- Report;
- ModerationAction.

O agente deve evitar criar entidades redundantes.

---

# 24. Requisitos de banco

## 24.1 Integridade

Usar:

- chaves estrangeiras;
- índices únicos;
- constraints;
- enums controlados;
- timestamps;
- soft delete apenas quando necessário.

## 24.2 Auditoria

Entidades sensíveis devem registrar:

- createdAt;
- updatedAt;
- createdBy;
- updatedBy;
- source;
- version.

## 24.3 Dados externos

Para qualquer dado importado, registrar:

- source;
- externalId;
- fetchedAt;
- rawPayloadReference;
- parserVersion;
- confidence.

---

# 25. APIs

Padrões iniciais:

```text
GET    /pro-players
GET    /pro-players/:slug
GET    /pro-players/:slug/matches
GET    /pro-players/:slug/opponents

GET    /matches
GET    /matches/:id
GET    /matches/:id/timeline
POST   /matches/:id/build-draft

GET    /rankings/pro
GET    /rankings/ladder
GET    /rankings/form
GET    /rankings/methodology

GET    /head-to-head
GET    /rivalries

GET    /tournaments
GET    /tournaments/:slug
GET    /tournaments/:slug/matches

GET    /builds
POST   /builds
GET    /builds/:slug
PATCH  /builds/:id
POST   /builds/:id/fork
POST   /builds/:id/favorite
POST   /builds/:id/vote
```

Não assumir que estes endpoints são definitivos.

---

# 26. MVP

## 26.1 MVP 0 — prova técnica

Objetivo: provar que o núcleo é viável.

Implementar:

- lista manual de 5 profissionais;
- importação de partidas;
- download de alguns replays;
- conversão do replay;
- extração de eventos básicos;
- linha do tempo simples.

Critério de sucesso:

> Uma partida profissional pode ser coletada, processada e exibida como uma sequência compreensível de decisões.

## 26.2 MVP 1 — Pro Matches

Implementar:

- profissionais curados;
- feed de partidas;
- perfil básico;
- detalhes da partida;
- filtros;
- linha do tempo;
- atualização periódica.

## 26.3 MVP 2 — Ranking profissional

Implementar:

- confrontos diretos;
- resultados entre profissionais;
- ranking inicial;
- metodologia;
- histórico de alterações;
- ranking de forma.

## 26.4 MVP 3 — Community Builds

Implementar:

- autenticação;
- editor;
- publicação;
- comentários;
- favoritos;
- votos;
- forks;
- versões por patch;
- associação com partidas.

## 26.5 MVP 4 — Campeonatos

Implementar:

- calendário;
- eventos;
- participantes;
- séries;
- partidas;
- resultados;
- páginas de campeonato.

## 26.6 Produto futuro — Companion

Implementar separadamente.

---

# 27. Custos e infraestrutura

O projeto deve permanecer financeiramente sustentável como hobby.

Prioridades:

- free tiers;
- processamento em lote;
- cache;
- jobs incrementais;
- armazenamento controlado;
- retenção configurável;
- compressão;
- observabilidade simples;
- evitar consultas repetidas.

Antes de adicionar um serviço pago, documentar:

- necessidade;
- custo mensal estimado;
- limite gratuito;
- alternativa;
- impacto caso seja removido.

---

# 28. Segurança

## 28.1 Autenticação

- não armazenar senhas de provedores;
- usar OAuth/OpenID corretamente;
- validar state e nonce;
- proteger sessões;
- rotacionar secrets;
- usar variáveis de ambiente.

## 28.2 Entrada de usuários

Validar e sanitizar:

- comentários;
- builds;
- títulos;
- URLs;
- uploads;
- imagens;
- conteúdo Markdown.

## 28.3 Rate limiting

Aplicar em:

- login;
- comentários;
- votos;
- criação de builds;
- endpoints públicos caros;
- atualizações manuais.

## 28.4 Permissões

Papéis possíveis:

- user;
- verified_creator;
- pro_player;
- moderator;
- admin.

Não confiar apenas na interface.

---

# 29. Aspectos legais e de plataforma

A aplicação é um projeto de fã.

Deve:

- possuir identidade própria;
- evitar parecer um produto oficial;
- não usar logotipos de forma indevida;
- respeitar termos de APIs;
- respeitar termos das plataformas;
- respeitar direitos sobre replays e conteúdo;
- creditar fontes;
- oferecer processo de remoção;
- documentar origem dos dados.

Não implementar scraping agressivo sem avaliar:

- termos de uso;
- robots;
- limites;
- impacto;
- estabilidade;
- autorização.

---

# 30. UX e interface

## 30.1 Prioridades

- leitura rápida;
- filtros claros;
- comparação;
- contexto;
- transparência;
- responsividade;
- acessibilidade.

## 30.2 Página inicial

Possíveis blocos:

- partidas recentes;
- profissionais em destaque;
- ranking de forma;
- estratégias emergentes;
- builds populares;
- campeonatos em andamento;
- rivalidades recentes.

## 30.3 Página de confronto

Deve destacar:

- placar histórico;
- forma recente;
- amostra;
- filtros;
- partidas;
- mapas;
- deuses;
- séries importantes.

## 30.4 Página da partida

Deve destacar:

- participantes;
- resultado;
- contexto;
- timeline;
- build;
- replay;
- comparação;
- ações da comunidade.

---

# 31. Acessibilidade

Implementar:

- navegação por teclado;
- foco visível;
- semântica correta;
- contraste;
- labels;
- textos alternativos;
- suporte a leitores de tela;
- tabelas acessíveis;
- gráficos com alternativa textual.

Não depender apenas de cor para representar:

- vitória;
- derrota;
- subida;
- queda;
- status.

---

# 32. Internacionalização

Planejar suporte a:

- português do Brasil;
- inglês.

Builds poderão ter:

- idioma original;
- traduções;
- autor da tradução;
- vínculo com a versão original.

Não misturar strings diretamente nos componentes quando a internacionalização já estiver ativa.

---

# 33. Observabilidade

Registrar métricas como:

- partidas descobertas;
- partidas importadas;
- replays baixados;
- falhas;
- tempo de parsing;
- versão incompatível;
- jobs pendentes;
- ranking recalculado;
- uso de armazenamento.

Logs devem conter contexto, mas não dados sensíveis.

---

# 34. Testes

## 34.1 Backend

Priorizar testes de:

- regras de ranking;
- idempotência;
- normalização;
- permissões;
- versionamento;
- forks;
- filtros.

## 34.2 Frontend

Priorizar testes de:

- filtros;
- comparações;
- formulários;
- estados de loading;
- estados vazios;
- acessibilidade;
- visualização responsiva.

## 34.3 Dados

Criar fixtures para:

- profissionais;
- campeonatos;
- séries;
- partidas;
- replays;
- builds;
- rankings.

## 34.4 Ranking

Toda alteração de fórmula deve incluir:

- testes;
- comparação antes/depois;
- versão da metodologia;
- documentação;
- migração ou recálculo.

---

# 35. Performance

Priorizar:

- paginação;
- filtros no banco;
- índices;
- cache de rankings;
- agregações pré-calculadas;
- processamento assíncrono;
- CDN para arquivos;
- lazy loading.

Não calcular grandes matrizes de confronto em cada request.

---

# 36. Regras para o agente

## 36.1 Antes de alterar código

O agente deve:

1. ler este arquivo;
2. identificar o módulo afetado;
3. verificar padrões existentes;
4. entender impacto no produto;
5. evitar expandir o escopo;
6. apresentar suposições quando necessário.

## 36.2 Não alterar decisões estruturais sem justificativa

Não trocar automaticamente:

- Next.js;
- NestJS;
- PostgreSQL;
- Redis/BullMQ;
- monólito modular;
- estratégia de MVP.

Uma mudança pode ser proposta, mas deve apresentar:

- problema atual;
- alternativa;
- vantagens;
- custos;
- riscos;
- impacto de migração.

## 36.3 Não inventar dados

Nunca inventar:

- jogadores profissionais;
- resultados;
- campeonatos;
- partidas;
- rankings;
- APIs;
- campos de replay.

Usar mocks claramente identificados quando necessário.

## 36.4 Distinguir fato, hipótese e sugestão

Usar linguagem clara:

- confirmado;
- inferido;
- proposto;
- não validado;
- depende de pesquisa;
- depende da fonte de dados.

## 36.5 Preferir mudanças incrementais

Evitar grandes reescritas.

Priorizar:

- pequenas alterações;
- migrations seguras;
- compatibilidade;
- testes;
- rollback simples.

## 36.6 Documentar decisões

Decisões relevantes devem ser registradas em:

```text
docs/architecture/
docs/product/
docs/ranking/
```

## 36.7 Não implementar o companion dentro do MVP web

O companion é uma evolução futura.

Não adicionar dependências desktop à aplicação web sem solicitação explícita.

## 36.8 Não tratar ranking como caixa-preta

Qualquer cálculo deve ser:

- explicável;
- testável;
- versionado;
- auditável.

## 36.9 Não priorizar IA sem necessidade

IA pode ajudar em:

- resumo de partidas;
- categorização;
- tradução;
- geração de rascunho de build;
- explicação de tendências.

IA não deve substituir:

- dados;
- regras;
- validação;
- moderação;
- cálculo determinístico.

Toda saída gerada por IA deve ser identificada e revisável.

## 36.10 Aprovação obrigatória antes de executar alterações

O agente nunca deve executar alterações imediatamente após receber uma nova
solicitação.

Na primeira resposta sobre qualquer mudança, o agente deve apenas:

1. analisar a solicitação;
2. realizar inspeções somente de leitura quando necessárias;
3. apresentar um resumo objetivo das alterações propostas;
4. listar os arquivos, módulos, banco de dados ou serviços que poderão ser
   afetados;
5. informar riscos, suposições e decisões relevantes;
6. aguardar a aprovação explícita do responsável pelo projeto.

Antes dessa aprovação, o agente não deve:

- criar, editar, mover ou excluir arquivos;
- instalar, atualizar ou remover dependências;
- executar migrations, seeds ou alterações no banco de dados;
- iniciar ou alterar containers e serviços;
- executar comandos que produzam mudanças persistentes;
- realizar commits, pushes, pull requests ou mudanças em sistemas externos.

Comandos e ferramentas estritamente de leitura podem ser usados para entender o
estado atual e produzir uma proposta correta.

Mesmo quando uma solicitação inicial usar termos como "implemente", "corrija",
"crie" ou "altere", ela deve ser tratada primeiro como um pedido de proposta.
A execução somente é autorizada quando o responsável aprovar explicitamente o
resumo apresentado. Uma aprovação vale apenas para o escopo descrito naquele
resumo; qualquer ampliação material de escopo exige nova aprovação.

---

# 37. Critérios de aceitação gerais

Uma funcionalidade só deve ser considerada concluída quando:

- possui comportamento definido;
- trata loading;
- trata erro;
- trata estado vazio;
- possui validação;
- possui testes adequados;
- respeita permissões;
- não duplica dados;
- possui documentação quando necessário;
- mantém custos controlados;
- não quebra acessibilidade.

---

# 38. Definições do domínio

## Ladder

Sistema de partidas ranqueadas do jogo.

## Profissional

Jogador reconhecido pelo cenário competitivo e curado ou verificado pela plataforma.

## Série

Conjunto de partidas entre dois jogadores dentro de um formato competitivo.

## Partida

Um jogo individual.

## Head-to-head

Histórico de confrontos entre dois jogadores.

## Build order

Sequência estratégica de ações, distribuição de recursos, tecnologias, unidades e decisões.

## Fork

Variação de uma build criada a partir de outra.

## Meta

Conjunto de estratégias, escolhas e padrões competitivamente relevantes em determinado período e patch.

## Forma

Desempenho recente de um jogador.

## Tier de campeonato

Classificação da relevância competitiva de um evento.

## Replay

Arquivo ou registro utilizado para reconstruir eventos de uma partida.

---

# 39. Decisões ainda abertas

Os seguintes pontos ainda exigem validação:

- fonte principal das partidas;
- fonte dos replays;
- limitações das APIs;
- mecanismo oficial para identificar contas;
- formato real dos eventos disponíveis no replay;
- fórmula inicial do ranking;
- critérios formais para classificar um profissional;
- política de armazenamento de replays;
- política de uso de conteúdo externo;
- integração Microsoft/Xbox;
- estratégia de monetização, caso exista;
- nome definitivo do produto;
- identidade visual;
- disponibilidade de domínio.

O agente não deve tratar esses pontos como decisões concluídas.

---

# 40. Próxima prioridade recomendada

Antes de construir toda a plataforma, executar uma prova técnica:

1. selecionar cinco profissionais;
2. localizar partidas recentes;
3. obter replays;
4. processar um replay;
5. extrair eventos;
6. armazenar os eventos;
7. exibir uma timeline;
8. comparar duas partidas;
9. documentar limitações;
10. estimar custo.

A prova técnica deve responder:

> É possível transformar partidas reais de profissionais em dados estratégicos úteis com manutenção e custo compatíveis com um projeto pessoal?

---

# 41. Resumo executivo para agentes

Ao trabalhar neste projeto, considere:

```text
O produto não é apenas um tracker.

O núcleo é:
- profissionais;
- confrontos;
- ranking competitivo;
- partidas;
- replays;
- estratégias;
- builds;
- comunidade.

A arquitetura deve permanecer simples.
O ranking deve ser transparente.
Os dados devem ser verificáveis.
O MVP deve provar o pipeline de replays.
O companion é um produto futuro.
O custo deve permanecer baixo.
```
