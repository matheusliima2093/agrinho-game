<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Agrinho: A Jornada do Fazendeiro</title>
  <link rel="stylesheet" href="src/style.css" />
</head>
<body>
  <div id="game-wrapper">
    <canvas id="gameCanvas" width="800" height="500"></canvas>
    <div id="ui-overlay">
      <div id="hud">
        <div id="hud-left">
          <span id="lives-display">❤️ x3</span>
          <span id="score-display">Pontos: 0</span>
        </div>
        <div id="hud-center">
          <span id="phase-display">Fase 1</span>
        </div>
        <div id="hud-right">
          <span id="power-display">Poder: <span id="power-name">Água</span></span>
          <div id="power-bar-container"><div id="power-bar"></div></div>
        </div>
      </div>
    </div>

    <!-- Tela inicial -->
    <div id="screen-start" class="screen active">
      <div class="screen-content">
        <h1 class="title-main">🌱 AGRINHO 🌱</h1>
        <h2 class="title-sub">A Jornada do Fazendeiro</h2>
        <p class="story-text">
          A Fazenda Verde está em perigo!<br/>
          Gafanhotos, fumaça tóxica e pragas estão destruindo as plantações.<br/>
          Você é Zé Fazendeiro — salve o campo!
        </p>
        <div class="controls-info">
          <h3>Controles:</h3>
          <p>← → : Mover &nbsp;|&nbsp; Z / Espaço: Pular &nbsp;|&nbsp; X: Atirar Poder</p>
          <p>1/2/3: Trocar Poder (Água 💧 | Adubo ⚗️ | Fogo 🔥)</p>
        </div>
        <button id="btn-start" class="btn-game">JOGAR</button>
      </div>
    </div>

    <!-- Tela de fase -->
    <div id="screen-phase" class="screen">
      <div class="screen-content">
        <h1 id="phase-title">Fase 1</h1>
        <h2 id="phase-subtitle">Os Campos do Cerrado</h2>
        <p id="phase-desc">Enfrente os gafanhotos invasores!</p>
        <button id="btn-phase-start" class="btn-game">INICIAR FASE</button>
      </div>
    </div>

    <!-- Tela de game over -->
    <div id="screen-gameover" class="screen">
      <div class="screen-content">
        <h1 class="title-gameover">💀 FIM DE JOGO</h1>
        <p id="final-score-text">Pontos: 0</p>
        <button id="btn-restart" class="btn-game">JOGAR NOVAMENTE</button>
      </div>
    </div>

    <!-- Tela de vitória -->
    <div id="screen-victory" class="screen">
      <div class="screen-content">
        <h1 class="title-victory">🏆 VOCÊ VENCEU!</h1>
        <p>A Fazenda Verde foi salva!</p>
        <p id="victory-score">Pontuação Final: 0</p>
        <button id="btn-victory-restart" class="btn-game">JOGAR NOVAMENTE</button>
      </div>
    </div>

    <!-- Tela de boss -->
    <div id="screen-boss" class="screen">
      <div class="screen-content boss-warning">
        <h1>⚠️ BOSS ⚠️</h1>
        <h2 id="boss-name-title">Rei Gafanhoto</h2>
        <p id="boss-desc-text">Um inimigo poderoso surge!</p>
        <button id="btn-boss-start" class="btn-game btn-danger">ENFRENTAR</button>
      </div>
    </div>
  </div>

  <script src="src/game.js"></script>
</body>
</html>
