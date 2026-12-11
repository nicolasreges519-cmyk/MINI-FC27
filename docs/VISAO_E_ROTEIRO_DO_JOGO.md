# MINI FC27 — visão oficial do projeto

> Documento mestre de visão, requisitos e roteiro de desenvolvimento.
> Este documento registra o escopo desejado. **Não significa que todos os recursos já estejam implementados.**

## 1. Identidade e direção

**MINI FC27** é um jogo de futebol 3D com foco em partidas imersivas, modos carreira profundos e um universo de futebol vivo. A experiência deve funcionar primeiro em celulares Android e também oferecer suporte a computador e controles externos sempre que a arquitetura permitir.

- Visual 3D de qualidade, câmera de transmissão esportiva e apresentação de TV.
- Interface em português, com possibilidade de ampliar para outros idiomas.
- Identidade visual, nomes, escudos, uniformes e conteúdos originais, sem copiar marcas, ativos ou materiais protegidos de outros jogos.
- Construção incremental: manter o protótipo atual funcional enquanto os sistemas são adicionados.

## 2. Plataformas, tecnologia e controles

### Plataforma e base técnica
- Prioridade inicial: Android.
- Protótipo atual: aplicação web 3D, executada pelo navegador e publicável via GitHub Pages.
- Preservar a arquitetura web existente durante a evolução. Uma migração de motor/tecnologia só deve ocorrer após avaliação técnica e decisão explícita, não automaticamente.
- Considerar desempenho, memória, tamanho de download, compatibilidade e aquecimento em celulares.

### Controles
- Touchscreen: joystick virtual e botões contextuais.
- Teclado e mouse: movimentação, ações e navegação de menus.
- Gamepads USB e Bluetooth.
- Permitir remapeamento de botões e ajustes de sensibilidade.
- Multiplayer local para duas pessoas na mesma partida, cada uma com seu controle, quando suportado pela plataforma.

## 3. Modos de jogo

### Partida amistosa
- Escolha de equipes, estádio, condições e duração.
- Configurações antes da partida e opções de câmera e controles.

### Carreira de jogador
- Protagonista criado/personalizado com o nome de carreira **Niccolas**.
- Evolução ao longo de temporadas, desempenho, reputação e objetivos.
- Treinos, escalações, minutos jogados, lesões, contratos, propostas, transferências e empréstimos.
- Relação com treinador, colegas, torcida, imprensa e diretoria.
- Diálogos numerosos, variados e dinâmicos: devem mudar conforme desempenho recente, evolução, decisões, fase da temporada, resultados, rivalidades e acontecimentos. Evitar repetir sempre as mesmas falas.

### Carreira de treinador
- Gestão de elenco, tática, formação, titulares, reservas e substituições.
- Treinos, desenvolvimento de atletas, moral, finanças e objetivos da diretoria.
- Negociação de contratos, transferências, empréstimos e categorias de base.
- Entrevistas, coletiva de imprensa e reações da torcida.

## 4. Universo do futebol

- Ligas nacionais e internacionais, começando pelas principais e expandindo para divisões inferiores.
- Copas nacionais e continentais, competições internacionais e torneios de seleções.
- Seleções nacionais, convocações e calendário internacional.
- Mercado de transferências, empréstimos, contratos, janelas e negociações.
- Categorias de base e desenvolvimento de jovens jogadores.
- Rivalidades, clássicos, tabela, classificação, artilharia e estatísticas.
- Temporadas completas, calendário coerente, histórico de clubes e jogadores, recordes e hall da fama.
- Premiações individuais e coletivas.

A implementação do universo deve ser escalável por dados, evitando codificar cada liga ou temporada manualmente.

## 5. Jogadores e individualidade

Cada atleta deverá ter identidade futebolística própria:
- Altura baseada na referência definida para o atleta no banco de dados.
- Pé dominante: direito, esquerdo ou ambidestro.
- Qualidade do pé fraco separada da qualidade do pé dominante.
- Atributos separados para passe, chute, domínio, condução, velocidade, aceleração, força, resistência, marcação, cabeceio e demais capacidades necessárias.
- Características físicas e técnicas que influenciam a movimentação e as animações.
- Aparência, posição, função tática, idade, nacionalidade e histórico.
- Animações e estilos individuais, dentro de um conjunto de animações original.

Os dados reais devem ser usados somente quando obtidos de fontes apropriadas e permitidas. Quando não houver dados confiáveis, usar valores fictícios coerentes.

## 6. Partida, regras e realismo

- Campo de referência com dimensões de 105 × 68 metros em todos os estádios.
- Bola com física consistente: peso percebido, quique, rolamento, colisões, curva e resposta a passes e chutes.
- Regras de futebol: laterais, escanteios, tiros de meta, faltas, pênaltis, impedimento, cartões e substituições.
- Arbitragem com decisões coerentes, vantagem e disciplina.
- VAR para situações apropriadas, com apresentação visual e decisão explicada.
- Acréscimos, intervalos, reinícios e encerramento.
- Lesões e substituições relacionadas ao contexto da partida.
- Comemorações, reações e interações pós-gol.
- Clima dinâmico e condições do gramado que influenciam a partida de forma equilibrada.

## 7. Estádios, torcida e apresentação

- Estádios originais inspirados em características arquitetônicas gerais de arenas de futebol, sem reproduzir integralmente ativos protegidos.
- Exemplos de nomes fictícios desejados: Campo Nou, Wembley Arena e Maracana Arena.
- Cada estádio deve ter identidade própria: arquitetura, capacidade aproximada, cobertura, telões, iluminação e disposição das arquibancadas.
- Gramado, marcações, redes, túneis, bancos e áreas técnicas.
- Torcida com densidade, sons, bandeiras e reações contextuais.
- Câmera no estilo transmissão de TV, com enquadramento que acompanhe a jogada e opções adicionais.
- Replays e apresentação de gols, escalações e resultados.

## 8. Imprensa, diálogos e mundo dinâmico

- Jornalistas, entrevistas antes e depois dos jogos e coletivas.
- Notícias esportivas com manchetes que reflitam acontecimentos da temporada.
- Redes sociais simuladas, com comentários e reações fictícias de torcedores.
- Reações coerentes a vitórias, derrotas, gols, recordes, lesões, transferências e decisões.
- Diálogos com variedade, memória de contexto e mudanças ao longo da carreira.
- Conteúdo fictício original; não simular publicação real nem usar dados pessoais reais.

## 9. Áudio, interface e acessibilidade

- Narração e comentários como objetivo futuro, com falas contextuais e não repetitivas.
- Sons de estádio, torcida, bola, apito e ambiente.
- Menus claros, configurações de áudio, câmera, dificuldade e acessibilidade.
- Escala de interface adequada a diferentes tamanhos de tela.
- Opções para reduzir efeitos visuais e ajustar volume separadamente.

## 10. Multiplayer local

- Duas pessoas na mesma partida, com dois controles conectados ao mesmo dispositivo.
- Identificação e configuração independentes dos controles.
- Seleção de equipes e lados antes da partida.
- Regras e interface adaptadas à tela disponível.
- Priorizar estabilidade e desempenho; multiplayer online não é requisito inicial.

## 11. Roteiro de desenvolvimento sugerido

### Etapa A — consolidar o protótipo
- Garantir inicialização e funcionamento em celular e computador.
- Organizar código, cenas/componentes, dados e configurações.
- Melhorar movimentação, colisão, bola, gols, placar e cronômetro.
- Criar testes básicos e documentar limitações.

### Etapa B — núcleo da partida
- Jogadores e animações melhores.
- Passe, chute, corrida, troca de atleta e goleiros.
- Adversários com posicionamento e comportamento tático.
- Regras essenciais, faltas e reinícios.
- Câmera de transmissão.

### Etapa C — apresentação
- Estádio mais detalhado, arquibancadas, iluminação e torcida.
- Uniformes, modelos e personalização.
- Áudio, replays, comemorações e interface de jogo.

### Etapa D — modos e dados
- Menu principal e partida amistosa completa.
- Banco de dados de atletas, clubes, estádios e competições originais.
- Temporadas, ligas, copas e seleções.

### Etapa E — carreiras e mundo dinâmico
- Carreira de jogador e carreira de treinador.
- Transferências, contratos, empréstimos e base.
- Entrevistas, notícias, redes sociais e diálogos condicionais.
- Histórico, premiações e hall da fama.

### Etapa F — sistemas avançados e lançamento
- VAR, clima, lesões e refinamento de arbitragem.
- Multiplayer local com dois controles.
- Otimização, testes em aparelhos reais e empacotamento Android.
- Verificação de desempenho, acessibilidade e estabilidade.

## 12. Critérios de qualidade

- Não apresentar um recurso como pronto antes de estar implementado e testado.
- Não quebrar funcionalidades existentes ao adicionar novas.
- Priorizar versões pequenas, testáveis e reversíveis.
- Separar sistemas de jogo, interface, dados e apresentação.
- Usar assets originais ou devidamente licenciados.
- Registrar mudanças importantes no histórico do repositório.

## 13. Estado atual conhecido

O README do repositório descreve um protótipo inicial de futebol 3D para navegador e Android, com campo, jogadores simples, adversários automáticos, bola, gols, placar e controles. O projeto usa Three.js via CDN. Carreira, regras completas, goleiros e multiplayer ainda não são descritos como implementados.

**Próximo passo técnico recomendado:** examinar e testar o código atual de `index.html`, mapear sua estrutura e então desenvolver a próxima melhoria sobre essa base, em vez de substituir o protótipo.
