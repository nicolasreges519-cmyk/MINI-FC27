# MINI FC27

Jogo de futebol 3D em desenvolvimento para navegador e Android, com foco em partidas e modos carreira.

## Como jogar
Abra `index.html` em um navegador com internet, ou publique com GitHub Pages (Settings → Pages → Deploy from a branch → main / root).

- Celular: joystick virtual e botões de ação.
- Computador: WASD/setas, E para passe, Espaço para chute e Q para trocar atleta.
- Controle USB/Bluetooth: analógico esquerdo, A para passe, B para chute e X para trocar atleta (mapeamento padrão).
- Reiniciar: botão de reinício da partida.

## Sistemas presentes no protótipo
- Partida 3D com equipes, bola, gols, placar, adversários automáticos e controles touchscreen/teclado.
- Física de bola experimental, clima e recursos de apresentação.
- Seleção de clubes, formações e uniformes de prévia.
- Central de transferências/gestão de mercado e coletivas de imprensa.
- **Fundação da Carreira de Jogador:** criação de atleta, escolha de clube e posição, evolução geral, condicionamento, moral, treinos, descanso, simulação textual de partidas, entrevistas e notícias; progresso salvo no navegador.
- Suporte básico à Gamepad API em navegadores compatíveis.

## Importante: estado real
O projeto ainda é um protótipo em evolução. A carreira de jogador já tem uma primeira base jogável, mas seus resultados de partida são simulados em texto e ainda não estão ligados às partidas 3D. A carreira de treinador completa, ligas e temporadas jogáveis, seleções, multiplayer local, VAR completo, lesões avançadas, diálogos extensos e dinâmicos e exportação Android empacotada ainda precisam ser desenvolvidos e testados.

Os clubes e jogadores atuais não devem ser considerados dados oficiais/licenciados. Usar conteúdo original ou devidamente autorizado.

## Desenvolvimento
Consulte:
- `docs/VISAO_E_ROTEIRO_DO_JOGO.md` — visão completa dos recursos desejados.
- `NEXT-GENERATION.md` — auditoria técnica e etapas.
- `src/player-career.js` — fundação da carreira de jogador.
- `src/gamepad.js` — suporte básico a controles.

Trabalhamos por etapas pequenas e testáveis, preservando o protótipo funcional.
