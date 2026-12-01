# Zolvency Labs — Roadmap de fechamento definitivo V1

2026-12-01 | Escopo congelado: sete capítulos, direção artística atual, carregamento integral experimental com renderização sob demanda. Não é um compromisso de publicação. Complementa docs/roadmap-v1-final.md e seus F01–F08.

## Baseline verificável
- #277: run 46625705667, 24/24 jobs; reaproveitamento do corredor 84804 B, selecionado após comparações pareadas. Shader holds, glyph cache e warm-yield não selecionados.
- #278: run 46628125654, 24/24 jobs; V1 com Meshopt, cache de layout, transição sincronizada e corredor compartilhado.
- #280: run 46629971246, 25/25 jobs; abertura integral, motor residente, 0 quadros em 1.5 s no hero, retomada 41/32 ms, 306/306 testes.
- #281: run 46631090049, 23 jobs aprovados e um visual pendente na inspeção; full_entry aprovado. Primeiro/retorno 7638/6365 ms local, 21512/7198 ms limitado, 2624197 → 4500 B no retorno.
- #282: run 46632926685, full_entry aprovado; 20 jobs aprovados e quatro visuais pendentes na inspeção. Local/limitado unlock 5935/20370 ms, entrada 36/25 ms, 15 model resources antes/depois, 0 novos quadros no hero, 16 compiles, 2 draws, GPU fence. Primeiro/retorno 5412/4947 ms local, 20346/5773 ms limitado. Inventário estável geometryBytes 2249218, compressedMipBytes 6150592, uncompressedPixelEstimate 10485760, 31 textures/31 sources. Falha real, retry, timeout, teclado, deep link e reduced motion aprovados. Não são medições de RAM/VRAM, FPS físico, SLA ou CDN de produção.
- #279 foi substituída pela correção #280; preservar histórico da falha do roteiro de clique no skip link.
- Meta experimental: primeira entrada <=3 s local/<=10 s limitado, retorno <=2 s local/<=6 s limitado, retomada <=100 ms. Não confundir metas com gates já cumpridos, nem atrasar indefinidamente a V1 por meta de pesquisa; aceitar desvio apenas com decisão explícita e alternativa leve.

## Contrato
Branches ci/** exclusivamente; sem alterações ou chamadas Vercel, sem merge main, sem deploy; não adicionar funcionalidades novas, dependências, analytics, assets pagos ou mudar identidade visual. Apenas selecionar ganhos reproduzíveis em mesmo build e runner. Toda tarefa: estado, evidência, métrica, decisão, limitações e rollback. Uma tentativa inicial + até 2 correções por hipótese; sem aprovação, reverter ou registrar bloqueio. Paralelizar jobs independentes; alterações em mesmos arquivos integram serialmente. Não multiplicar matrizes completas: aproveitar build único, anexar relatórios e usar testes dirigidos para correções quando possível. Não criar trabalho assíncrono prometido. Estados: VERIFICADO, CANDIDATO, EM TESTE, PENDENTE, EXTERNO, REJEITADO.

## 16 frentes / 80 entregáveis
Cada frente tem cinco entregáveis e gate verificável. P39–P45 mapeados a C01–C04/C08. F01–F08 históricos permanecem obrigatórios.

### C01 — Rede e caminho crítico (P39/P40/P44) | EM TESTE
1. Comparar prefetch de abertura vs referência, sem download duplicado.
2. Comparar 2 vs 3 carregamentos simultâneos, preservar save-data e conexões lentas.
3. Comparar duração/bytes/latência de GLB, WASM, fontes e scripts com Resource Timing.
4. Identificar dependências serializadas (manifesto, modelo inicial, montagem dependente); otimizar somente se houver hipótese isolada.
5. Selecionar por mediana pareada e consistência de quatro amostras por rede.
Gate: 32 amostras balanceadas no total com C02; 16 compiles/2 draws/fence, 7 textos, uma transferência de hangar, sem regressão funcional; nenhum ganho assumido.

### C02 — CPU e preparação gráfica (P41) | CANDIDATO
1. Sobrepor prebuild de tipografia ao download ainda pendente.
2. Medir prebuild antecipado e residual, registrar quantas oportunidades executaram.
3. Registrar tempo de decodificação e preparação de texturas; investigar custo do KTX2/WASM sem trocar codec às cegas.
4. Auditar compilações/programas e GPU fence, manter conjunto de 16 e dois draws.
5. Comparar variantes vencedoras combinadas em mesma máquina; não somar ganhos independentes como previsão.
Gate: mesmo resultado visual, mesma prontidão, ausência de regressão >10% sem justificativa; nenhum shader removido. Warm-yield e glyph-cache rejeitados anteriormente.

### C03 — Cache e distribuição | VERIFICADO PARCIAL
1. Preservar cache HTTP nativo e wordmark inline.
2. Repetir visitas frias/quentes, separar 304, cache hit e transferência.
3. Auditar identidade de arquivos GLB/WASM/fontes; manifesto e hashes.
4. Simular atualização entre builds e impedir mistura de versões; sem SW por padrão.
5. Documentar política de cache para futura hospedagem autorizada.
Gate: distribuição íntegra, retorno sem conteúdo obsoleto; ganho observado no Vite não prova cache CDN. Não alterar vercel.json.

### C04 — Memória e ciclo de vida (P43) | VERIFICADO PARCIAL
1. Registrar inventário de geometria/mips/texturas e contagem de objetos.
2. Repetir entradas/saídas (mín. 5 ciclos) e observar crescimento de objetos e liberações.
3. Auditar propriedade do motor durante createThreeScene antes de a Promise retornar: cancelamento/timeout com primeiro GLB pendente pode remover DOM sem liberar imediatamente recursos do motor ainda não entregue ao Stage.
4. Testar interrupção de download, desmontagem, perda/restauração de contexto, background/foreground.
5. Medir RAM/VRAM/temperatura em aparelho físico se disponível; evitar atribuir estimativas de payload ao consumo real.
Gate: nenhum segundo motor residente, descarte idempotente, sem render invisível, sem crescimento persistente atribuível ao ciclo; resolver C04.3 antes do release.

### C05 — Admissão, fallback e navegação (P42) | VERIFICADO PARCIAL
1. Manter overlay integral, progresso por fases reais, 35s experimental.
2. Validar falha, retry, timeout real e escape/teclado (já passou #282; repetir após mudanças).
3. Testar mudança de preferência reduced-motion, save-data, 2g e deep links.
4. Testar scroll restaurado, hash top/gateway/research/work, ida/volta e reentrada após pesquisa.
5. Comparar carregamento integral e lazy em UX: tempo até acesso, abandono observável em teste consentido, não tracking de visitantes.
Gate: nunca liberar 3D antes de apresentação pronta; sempre alternativa leitura; sem bloqueio indefinido, foco devolvido.

### C06 — Transições e câmera | VERIFICADO PARCIAL
1. Confirmar último quadro 2D/primeiro 3D e título sem salto.
2. Repetir scroll lento/rápido, flick, interrupção, reversão em entrada/saída.
3. Qualificar continuidade de todos os sete ambientes e rails.
4. Verificar resize/orientação durante gate/hero/portal/interior.
5. Capturar sequência temporal e inspecionar quadros; não usar screenshot isolado como prova de suavidade.
Gate: sem branco, salto, perda de controle, dupla renderização ou entrada tardia; mesmos 7 capítulos e poses.

### C07 — Qualidade visual e identidade | VERIFICADO PARCIAL
1. Revisar iluminação e destaque de equipamentos sem trocar arte.
2. Validar todos os 7 holds a 320/390/430/1280 (56 roles).
3. Comparar tipografia, safe areas, composição, contraste e orientação.
4. Rever wordmark/progresso/primeiro quadro em rede limitada.
5. Aprovação humana das capturas e vídeo da experiência final.
Gate: direção atual preservada, texto legível, revisão humana explícita; nenhum novo cenário.

### C08 — Dispositivos e compatibilidade (P45) | EXTERNO PARCIAL
1. Manter Chromium software matrix e leitura Firefox/WebKit.
2. Testar 3D real em WebKit/Firefox onde WebGL suportado; documentar fallback se não.
3. Testar Android físico intermediário e iOS Safari.
4. Capturar frame intervals p50/p95/p99, long tasks e temperatura em sessões repetidas.
5. Testar 3g, 4g, Wi-Fi, orientação, baixo consumo e retorno do background.
Gate: nenhuma falha bloqueante em aparelhos alvo; metas de frame time p95 <=33.3 ms mobile e <=16.7 ms desktop como objetivos, registrar desvios. Software Chromium não substitui aparelhos reais.

### C09 — Acessibilidade e inclusão | PENDENTE PARCIAL
1. Revisar dialog focus trap, Escape, leitura, progress label e status.
2. Testar zoom 200%, teclado, screen reader, contraste e foco.
3. Confirmar movimento reduzido, save-data e ausência de audio automático.
4. Verificar semântica heading/nav/landmarks, navegação sem WebGL e links.
5. Auditoria WCAG 2.2 AA focada, correções P0/P1; não afirmar conformidade completa sem revisão.
Gate: todos caminhos essenciais acessíveis sem 3D; sem armadilha de foco; alternativa não degradada.

### C10 — Conteúdo institucional e SEO | PENDENTE PARCIAL
1. Revisar inglês, sete capítulos, blockchain foco inicial e AI/quantum pesquisa.
2. Checar links, headings, favicon, OG e metadados.
3. Revisar conteúdo do work/mandate demo e afirmações factuais, sem clientes fictícios.
4. Confirmar contatos oficiais e canonical/social asset com responsável.
5. Preservar noindex até decisão de publicação.
Gate: nenhuma promessa não confirmada; dados de contato e publicação validados pelo responsável.

### C11 — Segurança, privacidade e resiliência | PENDENTE PARCIAL
1. Auditoria npm produção; lockfile, licenças, integridade dos assets.
2. Verificar entradas URL/hash, falhas de rede e GLB inválido.
3. Auditar ausência de segredos e dados pessoais em dist, logs e client.
4. Revisar dependências remotas, CSP/headers propostos (não editar Vercel).
5. Inspecionar rate/timeout/rollback e ausência de tracking novo.
Gate: zero falha crítica/alta não resolvida, licenças verificadas e nenhuma quebra de fallback.

### C12 — CI, testes e evidências | EM TESTE
1. Um build, inventário SHA256, npm ci, cinco budgets mantidos.
2. Consolidar testes unitários, startup frio/quente, visual, recovery, compatibility.
3. Separar gates obrigatórios de métricas diagnósticas; evitar testes instáveis e retries que escondem falhas.
4. Registrar artefatos/commit/run/ambiente, comparar distribuição; corrigir relatórios e manter amostras parciais.
5. Auditar tempo/custo das pipelines e reduzir repetição sem remover cobertura.
Gate: qualificação integral em candidata única, nenhuma falha ou skipped inesperado; budgets entry JS 310000, gzip 100000, CSS 80000, total JS 2500000, gzip 900000 B.

### C13 — Arquitetura e limpeza | PENDENTE
1. Inventariar PRs e branches da cadeia #270–#282 e sucessoras.
2. Fixar configuração selecionada em uma branch integrada, flags opt-in e rollback.
3. Remover dependências/arquivos mortos apenas com prova de não uso; histórico experimental preservado.
4. Atualizar README, comandos de execução, documentação de arquitetura e testes.
5. Auditar ciclo de vida e ownership, evitar duplicação de renderizador e prefetch.
Gate: uma candidata rastreável; nenhum merge main; excluir flags rejeitadas do perfil selecionado, não apagar evidência.

### C14 — Performance real e critérios de aceitação | PENDENTE
1. Definir cenário reproduzível e registrar hardware/browser/network.
2. Medir FCP/LCP/CLS/INP em contexto adequado; separar site bloqueado, apresentação 3D e conteúdo acessível.
3. Medir primeira interação, unlock, entrada, scroll, retorno e reentrada.
4. Comparar baseline com candidata final no mesmo runner e aparelhos quando possível.
5. Tomar decisão de full vs lazy com evidência; metas não cumpridas explicitadas.
Gate: não trocar velocidade inicial por fluidez sem decisão; nenhum claim de Core Web Vitals campo sem dados reais.

### C15 — Distribuição final e rollback | PENDENTE/EXTERNO
1. Congelar commit e pacote local imutável com hashes.
2. Executar smoke tests do pacote final e checar caminhos base.
3. Documentar recuperação, rollback e procedimento de publicação.
4. Preparar checklist de preview hospedado, cache e headers para futura autorização.
5. Inspecionar artefato final e confirmar ausência de arquivos desnecessários.
Gate: pacote íntegro, rollback testado localmente; preview hospedado e CDN dependem de autorização.

### C16 — Encerramento V1 | BLOQUEADO POR DEPENDÊNCIAS
1. Consolidar C01–C15 e F01–F08 com matriz de evidência.
2. Classificar P0 (bloqueante), P1 (alta), P2 (aceitável/backlog) e resolver P0/P1.
3. Registrar hipóteses rejeitadas, objetivos não alcançados e limites.
4. Revisão final técnica, visual, institucional e dispositivos físicos.
5. Obter decisão explícita sobre preview/publicação; se não houver, entregar pacote candidato e relatório, encerrar sem publicar.
Gate: todos os gates mandatórios aprovados; não chamar V1 pública de pronta sem evidência externa/autorizações.

## Ondas de execução e paralelismo real
| Onda | Frentes paralelas | Dependências / resultado |
| --- | --- | --- |
| R1 | C01+C02 benchmark, C03 cache, C04+C05 lifecycle/recovery, C06+C07 visual, C09+C10+C11 auditorias, C12 CI | mesma referência; #282 full_entry e #278/#280 já aprovados; overlap em PR isolada |
| R2 | C04 correções de ownership, C05 recuperação, C08 matriz, C09–C11 correções, C12 melhorias, C13 limpeza diagnóstica | arquivos compartilhados integram serialmente; não expandir features |
| R3 | C01+C02 seleção combinada, C03 versão/cache, C06+C07 requalificação, C14 benchmarks | depende de resultados isolados e correções críticas |
| R4 | C08 física, C09 revisão humana, C10 aprovação institucional, C15 pacote/rollback | candidata congelada; físico e humano externos |
| R5 | C12 gate único final, C16 matriz/decisão | todos os gates; sem deploy automático |

### Critério de seleção quantitativa (proposto)
Para cold startup, comparar pares por bloco na mesma máquina, mediana convencional, quatro repetições; selecionar somente se efeito favorável consistente (>=3/4 pares em rede alvo), sem regressão relevante (>10% mediana) na outra rede, mesma transferência ou justificativa e aprovação visual/recovery. Se inconclusivo, manter referência. Comparar combinação separadamente. Meta de <=3s/<=10s não substitui critério; evitar falsos ganhos por deslocar espera. Para ausência de oportunidade de prebuild antecipado, registrar not exercised, não declarar vitória. Se falha, reproduzir, corrigir causa, reexecutar teste focal, requalificar uma vez; após limite, revert/blocked.

### Novos pontos críticos identificados
- C04.3: propriedade/cancelamento do motor antes da Promise de construção resolver; remover nó DOM não garante liberação do contexto. Teste específico de aquisição/liberação necessário.
- C05.4: reentrada de pesquisa e restauração de scroll; hoje motor é descartado na pesquisa, portanto não prometer preparação única em toda sessão.
- C08: Firefox/WebKit leitura ≠ 3D; aparelhos físicos não disponíveis.
- C14: definir o que significa "carregou tudo": modelos, tipografia, shaders, texturas e frame pronto da rota selecionada; recursos opcionais como áudio e páginas futuras não devem bloquear.
- C10/C15: contato, revisão humana, hosted preview e autorização permanecem externos.
- C03: não criar SW ou cache persistente customizado sem necessidade comprovada.

## Primeira rodada executável
PR de overlap: benchmark local/limitado em dois jobs, 4 variantes × 4 repetições × 2 redes. Recovery PR #282 já executou a frente de timeout/retry/memória com sucesso no job full_entry. Demais frentes não são declaradas feitas por existir roadmap. O trabalho termina quando os gates forem satisfeitos ou os bloqueios forem explicitamente documentados; backlog pós-V1 separado.
