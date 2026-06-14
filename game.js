* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #1a1a2e;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: 'Courier New', monospace;
  overflow: hidden;
}

#game-wrapper {
  position: relative;
  width: 800px;
  height: 500px;
  border: 3px solid #4CAF50;
  box-shadow: 0 0 30px #4CAF5077, 0 0 60px #2196F322;
}

#gameCanvas {
  display: block;
  width: 800px;
  height: 500px;
  image-rendering: pixelated;
}

/* HUD */
#ui-overlay {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  pointer-events: none;
}

#hud {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: linear-gradient(to bottom, rgba(0,0,0,0.7), transparent);
  color: #fff;
  font-size: 13px;
  font-weight: bold;
}

#hud-left { display: flex; gap: 16px; }
#hud-center { font-size: 15px; color: #FFD700; text-shadow: 0 0 8px #FFD70099; }
#hud-right { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; }

#power-bar-container {
  width: 100px;
  height: 8px;
  background: #333;
  border-radius: 4px;
  border: 1px solid #666;
}
#power-bar {
  height: 100%;
  width: 100%;
  background: linear-gradient(to right, #2196F3, #00BCD4);
  border-radius: 4px;
  transition: width 0.1s;
}

/* SCREENS */
.screen {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  display: none;
  justify-content: center;
  align-items: center;
  background: rgba(0,0,0,0.88);
  z-index: 10;
}
.screen.active { display: flex; }

.screen-content {
  text-align: center;
  color: #fff;
  padding: 30px;
  max-width: 600px;
}

.title-main {
  font-size: 52px;
  color: #4CAF50;
  text-shadow: 0 0 20px #4CAF50, 0 0 40px #4CAF5088;
  letter-spacing: 6px;
  margin-bottom: 4px;
}
.title-sub {
  font-size: 20px;
  color: #8BC34A;
  margin-bottom: 20px;
}
.story-text {
  font-size: 14px;
  color: #ccc;
  line-height: 1.8;
  margin-bottom: 20px;
  background: rgba(255,255,255,0.05);
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #4CAF5033;
}
.controls-info {
  margin-bottom: 24px;
  font-size: 13px;
  color: #aaa;
}
.controls-info h3 { color: #FFD700; margin-bottom: 6px; }

#phase-title {
  font-size: 40px;
  color: #FFD700;
  text-shadow: 0 0 16px #FFD70099;
  margin-bottom: 8px;
}
#phase-subtitle { font-size: 22px; color: #8BC34A; margin-bottom: 12px; }
#phase-desc { font-size: 14px; color: #ccc; margin-bottom: 24px; }

.title-gameover {
  font-size: 44px;
  color: #f44336;
  text-shadow: 0 0 20px #f4433688;
  margin-bottom: 14px;
}
.title-victory {
  font-size: 44px;
  color: #FFD700;
  text-shadow: 0 0 20px #FFD70099;
  margin-bottom: 14px;
}
#final-score-text, #victory-score { font-size: 18px; color: #aaa; margin-bottom: 22px; }

.boss-warning h1 {
  font-size: 42px;
  color: #ff5722;
  text-shadow: 0 0 20px #ff572299;
  animation: pulse 0.8s infinite alternate;
}
.boss-warning h2 { font-size: 26px; color: #FF9800; margin: 10px 0; }
.boss-warning p { color: #ccc; margin-bottom: 24px; }

@keyframes pulse {
  from { transform: scale(1); }
  to { transform: scale(1.05); }
}

/* BUTTONS */
.btn-game {
  padding: 12px 36px;
  font-size: 16px;
  font-family: 'Courier New', monospace;
  font-weight: bold;
  color: #fff;
  background: linear-gradient(135deg, #388E3C, #4CAF50);
  border: 2px solid #81C784;
  border-radius: 6px;
  cursor: pointer;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: all 0.15s;
  box-shadow: 0 4px 14px #4CAF5044;
}
.btn-game:hover {
  background: linear-gradient(135deg, #4CAF50, #66BB6A);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px #4CAF5066;
}
.btn-game:active { transform: translateY(0); }

.btn-danger {
  background: linear-gradient(135deg, #c62828, #f44336);
  border-color: #ef9a9a;
  box-shadow: 0 4px 14px #f4433644;
}
.btn-danger:hover {
  background: linear-gradient(135deg, #f44336, #ef5350);
  box-shadow: 0 6px 20px #f4433666;
}
