# MINI FC27

Jogo de futebol 3D em desenvolvimento para navegador e Android.

## Como jogar
Abra `index.html` em um navegador com internet, ou publique com GitHub Pages (Settings → Pages → Deploy from a branch → main / root).

- Celular: joystick virtual e botões de ação.
- Computador: WASD/setas, E para passe, Espaço para chute e Q para trocar atleta.
- Controle USB/Bluetooth: analógico esquerdo, A para passe, B para chute e X para trocar atleta (mapeamento padrão).
- Reiniciar: botão de reinício da partida.

## Recursos do protótipo e novas fundações
- Partida 3D, equipes, bola, gols, placar, adversários automáticos, controles touchscreen e teclado.
- Física experimental de bola, clima e apresentação.
- Seleção de clubes, formações e uniformes de prévia.
- Central de mercado com busca, lista de observação, negociação, orçamento, contratos e apresentações.
- Coletivas de imprensa e entrevistas pós-jogo.
- Carreira de jogador: criação de atleta, escolha de clube/posição, evolução, potencial, condicionamento, moral, treino, descanso, estatísticas, notícias e salvamento local.
- Carreira de treinador: painel de clube, calendário de liga, tabela classificativa, simulação de rodadas, moral do elenco, confiança da diretoria e torcida, formação, estilo tático, treino coletivo, notícias e acesso ao mercado.
- Central de torneios personalizados: copas mata-mata e ligas por pontos corridos, com clubes ou seleções nacionais escolhidas pelo usuário.
- Suporte inicial à Gamepad API em navegadores compatíveis.

## Limitações conhecidas
O projeto continua em desenvolvimento. As novas temporadas, resultados de ligas e torneios e a carreira de jogador são simulações de gestão em texto/interface; ainda não estão conectadas integralmente aos resultados da partida 3D. A carreira de treinador ainda não tem todos os sistemas de temporada, contratos, objetivos e demissão. O catálogo de seleções ainda não possui elencos reais. Multiplayer local, integração completa de regras/VAR, impedimento avançado, árbitros, lesões avançadas, estádios completos, diálogos extensos e dinâmicos, narração e empacotamento Android ainda precisam ser implementados e testados.

Os dados de clubes e atletas podem ser incompletos ou provisórios; não são uma garantia de licenciamento oficial. Utilizar identidade visual e conteúdo originais ou devidamente autorizados.

## Documentação
- `docs/VISAO_E_ROTEIRO_DO_JOGO.md` — visão completa dos recursos desejados.
- `NEXT-GENERATION.md` — auditoria técnica e etapas.
- `src/player-career.js` — carreira de jogador.
- `src/manager-career-hub.js` — painel de treinador e simulador de liga.
- `src/tournament-center.js` — competições personalizadas e seleções.
- `src/gamepad.js` — suporte inicial a controles.
- `src/career-market.js` — mercado e contratos.

As alterações são feitas por etapas, com salvamento local e revisão antes de publicar na versão principal.
