# Zolvency Labs — Roadmap definitivo V1.0

Status: planejamento congelado; execução ainda não iniciada nesta branch. Referência: ci/cinematic-selected-candidate, commit 95dbcfc371e8e5d2c71aa255217fa9783ad792e2. PR #270, run 46577564466: 296/296 testes unitários, 36/36 medições de startup, 33.684 comparações de pacing, cinco budgets aprovados. Dois visuais ainda pendentes na inspeção. Não confundir compilação aprovada com aprovação artística.

## Contrato de execução

- Escopo: oito frentes, 32 subfrentes; sete capítulos existentes; nenhum novo ambiente, feature ou dependência sem justificativa e aprovação.
- Branches exclusivamente ci/**. Sem chamadas, deploys ou mudanças de configuração Vercel; sem merge para main.
- Referência selecionada: Meshopt + pacing compacto e seletivo, diagnóstico mecânico lazy. Cache de letras e redução de shader holds permanecem experimentais e desativados. Rollback global mantido.
- Rodadas limitadas: diagnóstico → candidato → teste → comparação → correção. Máximo de três tentativas por subfrente antes de registrar bloqueio, reverter candidato ou revisar hipótese. Novo escopo vai para backlog pós-V1, não vira rodada automática.
- Paralelismo: F01/F02/F03/F05/F06/F07 iniciam com diagnóstico independente; F04 mede baseline em paralelo. Se arquivos se sobrepõem, produzir PRs isoladas, integração serial e requalificação. F08 depende de todas.
- Cada tarefa deve registrar commit, run, artefatos, métrica, resultado e limitações. Sem evidência = pendente. Um teste de software não substitui dispositivo físico, nem screenshot substitui aprovação de animação.

## Frentes

### F01 — Direção artística

Escopo: scene art, lights, materials, camera composition. Coordenação/integração: F02,F03.

- [ ] F01.01 — Auditar iluminação e contraste dos sete ambientes
- [ ] F01.02 — destacar equipamentos e elementos arquitetônicos
- [ ] F01.03 — refinar materiais, profundidade e composição
- [ ] F01.04 — comparar capturas desktop/mobile

Gate: Sete ambientes visualmente distintos e coerentes; revisão humana de capturas pareadas; nenhum aumento de orçamento gráfico não justificado.

### F02 — Tipografia espacial

Escopo: spatialNarrativeText, glyph choreography, portrait frames. Coordenação/integração: F01,F03,F05.

- [ ] F02.01 — Mapear cortes e oclusões
- [ ] F02.02 — refinar enquadramento por resolução
- [ ] F02.03 — aprimorar integração física/hierarquia
- [ ] F02.04 — validar leitura/movimento nos sete capítulos

Gate: Headline/body dentro da área segura nos sete holds, 320/390/430/1280px; registrar cortes intencionais de transição; sem ocultar texto necessário.

### F03 — Transições e câmera

Escopo: entry/exit, facility range, motion and authored rail. Coordenação/integração: F01,F02.

- [ ] F03.01 — Refinar entrada LP→3D
- [ ] F03.02 — qualificar aceleração/frenagem/inversão
- [ ] F03.03 — eliminar descontinuidades
- [ ] F03.04 — refinar saída para pesquisa

Gate: Entrada/saída contínuas; nenhum quadro vazio; reversão e scroll nativo aprovados; não reduzir garantias de preflight/fence.

### F04 — Experiência mobile

Escopo: mobile qualification, viewport, touch, device fallback. Coordenação/integração: F01,F02,F03.

- [ ] F04.01 — Testar 320–430px
- [ ] F04.02 — gestos/rotação/safe areas
- [ ] F04.03 — rede limitada e recuperação
- [ ] F04.04 — Android/iOS físicos

Gate: Sem overflow horizontal; navegação, fallback, reentrada e leitura; evidência de aparelhos físicos obrigatória antes de release público.

### F05 — Identidade institucional

Escopo: editorial copy, institutional sections. Coordenação/integração: F02.

- [ ] F05.01 — Revisar posicionamento
- [ ] F05.02 — narrativa dos sete capítulos
- [ ] F05.03 — inglês e consistência
- [ ] F05.04 — áreas de pesquisa/contato

Gate: Independent technology company; blockchain como foco inicial, IA/quântica como pesquisa; não inventar clientes, produtos lançados ou capacidades.

### F06 — Arquitetura e repositório

Escopo: branches, PRs, workflow consolidation, docs. Coordenação/integração: F01,F02,F03,F04,F05,F07.

- [ ] F06.01 — Mapear DAG de PRs
- [ ] F06.02 — consolidar ganhos
- [ ] F06.03 — excluir experimentos rejeitados da configuração selecionada
- [ ] F06.04 — consolidar workflows/docs

Gate: Uma candidata rastreável, npm ci, build único e hashes; sem alterações main/Vercel; histórico preservado até substituição validada.

### F07 — Qualificação de produção

Escopo: SEO, accessibility, security, compatibility. Coordenação/integração: F01,F02,F03,F05.

- [ ] F07.01 — Auditar SEO/metadados
- [ ] F07.02 — acessibilidade/teclado
- [ ] F07.03 — segurança/dependências/recursos
- [ ] F07.04 — regressão/compatibilidade

Gate: Zero falhas críticas abertas; gates de build, orçamento, auditoria, fallback, browser e regressão aprovados; SEO/acessibilidade auditados.

### F08 — Publicação V1.0

Escopo: release candidate and publication. Coordenação/integração: F01,F02,F03,F04,F05,F06,F07.

- [ ] F08.01 — Integrar sete frentes
- [ ] F08.02 — validar distribuição/hashes
- [ ] F08.03 — preview e rollback
- [ ] F08.04 — publicar somente com autorização

Gate: Todos os gates aprovados, inspeção visual, aparelhos físicos, preview real e autorização explícita; nenhuma publicação automática.

## Rodadas de integração

| Rodada | Execução | Saída |
| --- | --- | --- |
| V1-A | F01–F07 diagnóstico paralelo | inventário de problemas e baseline |
| V1-B | F01–F05 correções isoladas; F06/F07 auditoria | PRs pequenas com provas |
| V1-C | integração F05→F01/F02→F03; F04/F07 requalificam | candidata integrada |
| V1-D | F06 consolidação, regressão completa, leitura/desktop/mobile | release candidate única |
| V1-E | F08 preview, validação física e autorização | release ou bloqueio explícito |

## Limites e gates comuns

- 310000 B entry JS, 100000 B gzip entry, 80000 B CSS, 2500000 B total JS, 900000 B total gzip; pacing chunk <=150000 B. Não afrouxar limites para passar testes.
- Referência JS até ready 500358 B, transferência de modelos 2709001 B, medianas 4573.2 ms local / 19794.8 ms limitada. Comparações em mesmo build, 3 cold samples por condição; tempos software são diagnósticos, não SLA. Investigar regressões >10%; não declarar melhoria com variação inconclusiva.
- Cobertura visual: 7 holds, entradas de capítulo, passagem entre ambientes, scroll reverso, retorno à pesquisa; 320/390/430/1280. Capturas e diferenças de pixels são evidência parcial, revisar legibilidade e movimento.
- Qualificação obrigatória: unit, hashes, budget, audit produção, startup/rollback, recuperação WebGL, leitura nos três engines, relatórios visuais. Firefox/WebKit atuais são leitura, não prova de 3D completo. Gate físico é manual/externo.
- Final: revisar todas as tarefas, resolver bloqueios P0/P1, registrar limitações aceitas; não ampliar roadmap indefinidamente. Publicação exige autorização explícita.
