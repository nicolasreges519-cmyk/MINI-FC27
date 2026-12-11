# MINI FC27 — migração para Godot 4

## Decisão
Esta branch inicia a migração do protótipo web Three.js para um projeto nativo Godot 4, mantendo a versão web e seus arquivos intactos na branch original.

## Base reaproveitada
- Visão e roteiro oficiais em `docs/VISAO_E_ROTEIRO_DO_JOGO.md`.
- Catálogo de clubes e elencos em `data/clubs-2026.json` (dados provisórios, precisam de validação).
- Módulos web de carreira de jogador, treinador, mercado, imprensa, torneios e Gamepad como referência funcional e de regras de negócio.
- Modelo 3D GLB existente, sujeito a inspeção de compatibilidade e licença.

## Estrutura Godot inicial
- `project.godot`: projeto Godot 4, renderizador Compatibility para ampliar compatibilidade móvel.
- `scenes/main_menu.tscn`: menu inicial.
- `scenes/match.tscn`: cena 3D de partida.
- `scripts/main_menu.gd`: navegação do menu.
- `scripts/match.gd`: criação inicial de campo 105 × 68 m, iluminação, gols, bola, câmera e HUD.
- `scripts/player_controller.gd`: movimentação básica por teclado e analógico de controle.

## Estado real desta etapa
É apenas a fundação executável do projeto Godot. O menu e a cena inicial de campo/jogador/bola foram criados; isso ainda não é um jogo completo. Carreiras, torneios, equipes completas, IA, goleiros, regras, VAR, arbitragem, clima, estádios detalhados, áudio, multiplayer local, animações e Android ainda precisam ser portados, integrados e testados no Godot.

## Próximas etapas
1. Validar abertura e execução no Godot 4.x; corrigir erros de importação e GDScript.
2. Criar entidades de atleta, bola, equipe, estádio e competição orientadas a dados.
3. Integrar o JSON de clubes ao seletor de equipes e elencos.
4. Evoluir a partida: posse, passe, chute, IA, goleiros, colisões, gols, relógio e reinícios.
5. Portar progressivamente carreiras, mercado, entrevistas, notícias e torneios para GDScript e recursos nativos.
6. Implementar regras, arbitragem, VAR, clima, torcida, áudio, câmera e multiplayer local.
7. Testar em Android e PC, otimizar e gerar builds.

## Critério de conclusão
Nenhum sistema será marcado como concluído antes de estar ligado ao jogo, validado no editor e testado em dispositivos-alvo. Os dados provisórios e assets sem licença confirmada não serão apresentados como conteúdo oficial.
