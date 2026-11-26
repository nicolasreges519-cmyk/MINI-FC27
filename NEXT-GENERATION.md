# MINI FC27 — Nova geração

Referência: 1000630121.mp4, 652,55 s. Inspeção por amostragem de quadros, não análise quadro a quadro.

| Observação visual | Sistema alvo |
|---|---|
| 0–110 s: abertura verde/azul, clube favorito, menu, seleção de equipes | Interface e catálogo |
| 110–240 s: carreira, cartões de clube, uniformes, identidade de liga, calendário | Carreira e recursos licenciados |
| 240–420 s: gestão de elenco, configuração de torneios, grupos, seleção de equipes | Táticas e competições |
| 420–653 s: apresentação, árbitros, escalações, câmera TV, HUD móvel, cenas próximas ao gol | Transmissão e gameplay |

Clubes visíveis em amostras incluem Barcelona, Real Madrid, Chelsea, Liverpool, Bayern, Borussia Dortmund, Botafogo, Brighton, Newcastle e Angers. Lista não exaustiva; dados oficiais e licenças ainda precisam de validação.

## Estado inicial
Backup: backup/pre-next-generation. HTML monolítico, módulos de mercado, coletiva e apresentação; catálogo incompleto; modelo GLB de 18 MB. Binários não auditados integralmente. Não assumir que telas equivalem a modos completos.

## Etapa 1
Módulo src/ball-physics.js integrado à bola livre. Subpassos limitados a 1/120 s, gravidade, amortecimento, curva e clima. Teste isolado de 600 passos aprovado. Não é ainda timestep fixo global, nem física independente durante condução. Colisões de traves, redes, IK, modelos novos, carreira e torneios completos pendentes.

## Aceitação
Antes de declarar versão final: partida completa com gols, faltas, intervalo, substituições e fim; testar controles móveis e físicos, salvamento, expulsões, FPS, carregamento, publicação e comparação visual. Não inventar dados ou usar assets sem autorização.
