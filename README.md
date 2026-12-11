# MINI FC27

Jogo de futebol 3D em desenvolvimento. Esta branch inicia a migração para **Godot 4**, mantendo a versão web original preservada no histórico do repositório.

## Projeto Godot
- Abra `project.godot` no Godot 4.x.
- Cena inicial: `scenes/main_menu.tscn`.
- Partida 3D inicial: campo de referência 105 × 68 m, jogador controlável, bola física, gols, câmera e HUD.
- Teclado: WASD ou setas para movimentar, E para ação curta, Espaço para chute, Esc para voltar.
- Controle: analógico esquerdo, A para ação curta e B para chute.

## Conteúdo já existente no repositório
- Visão e roteiro em `docs/VISAO_E_ROTEIRO_DO_JOGO.md`.
- Catálogo de clubes e elencos em `data/clubs-2026.json` (dados provisórios e não totalmente validados).
- Protótipo web Three.js e módulos de carreira, mercado, imprensa, torneios e gamepad preservados como referência.
- Modelo 3D GLB existente, ainda sujeito a inspeção e integração.

## Estado da migração
Esta é a fundação inicial do projeto Godot, não a versão completa do jogo. Carreiras, torneios, elencos conectados à partida, IA, goleiros, regras, VAR, árbitros, clima, estádios detalhados, torcida, áudio, multiplayer local, animações e exportação Android ainda precisam ser portados, integrados e testados.

Consulte `docs/MIGRACAO_GODOT.md` para o plano técnico e o estado real dos recursos.

## Plataformas
A prioridade continua sendo Android, com suporte a PC e controles externos. O renderizador Compatibility foi escolhido como ponto de partida para ampliar a compatibilidade móvel.