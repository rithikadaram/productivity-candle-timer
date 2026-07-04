chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "startCandle") {
    createCandle(message.duration);
  }
});

function createCandle(totalSeconds) {
  // 1. Remove any existing candle to avoid duplicates
  const existing = document.getElementById('prod-candle-container');
  if (existing) existing.remove();

  // 2. Inject the realistic CSS styles into the page
  const styleId = 'prod-candle-styles';
  let styleEl = document.getElementById(styleId);
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = styleId;
    styleEl.innerHTML = `
      #prod-candle-container {
        position: fixed;
        right: 30px;
        bottom: 50px;
        z-index: 2147483647; /* Ensures it stays on top of all website elements */
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 60px;
      }
      
      /* The Flickering Flame */
      .candle-flame {
        width: 16px;
        height: 26px;
        background: linear-gradient(to bottom, #fff 0%, #ffde6a 25%, #ff8e15 60%, #e63b00 100%);
        border-radius: 50% 50% 35% 35%;
        box-shadow: 0 0 15px #ff9d00, 0 0 30px #ff5100, 0 0 8px #fff inset;
        animation: flicker 0.15s ease-in-out infinite alternate;
        transform-origin: bottom center;
      }

      /* The Candle Wick */
      .candle-wick {
        width: 3px;
        height: 8px;
        background-color: #2c3e50;
        border-radius: 2px;
      }

      /* The Realistic 3D Candle Body */
      .candle-body {
        width: 34px;
        height: 150px; /* Base starting height */
        background: linear-gradient(to right, #e74c3c 0%, #ff6b6b 30%, #ff8787 70%, #c0392b 100%);
        border-radius: 4px 4px 2px 2px;
        box-shadow: inset 0 8px 10px rgba(255,255,255,0.4), 
                    inset 0 -8px 10px rgba(0,0,0,0.4), 
                    0 6px 12px rgba(0,0,0,0.3);
        transition: height 1s linear;
      }

      /* Custom CSS Keyframes for the fire flicker */
      @keyframes flicker {
        0% { transform: scale(0.95, 1.05) rotate(-1deg); filter: brightness(0.9); }
        100% { transform: scale(1.05, 0.95) rotate(1deg); filter: brightness(1.1); }
      }
    `;
    document.head.appendChild(styleEl);
  }

  // 3. Create the Candle structure
  const container = document.createElement('div');
  container.id = 'prod-candle-container';

  const flame = document.createElement('div');
  flame.className = 'candle-flame';

  const wick = document.createElement('div');
  wick.className = 'candle-wick';

  const candle = document.createElement('div');
  candle.className = 'candle-body';

  // Assemble the candle
  container.appendChild(flame);
  container.appendChild(wick);
  container.appendChild(candle);
  document.body.appendChild(container);

  // 4. Timer Mechanics
  const maxHeight = 150; 
  let secondsLeft = totalSeconds;

  const interval = setInterval(() => {
    secondsLeft--;
    
    // Smoothly scale down the height as time ticks away
    const percentage = secondsLeft / totalSeconds;
    candle.style.height = `${maxHeight * percentage}px`;

    if (secondsLeft <= 0) {
      clearInterval(interval);
      flame.remove(); // Put out the flame
      wick.style.backgroundColor = '#000'; // Charred wick
      candle.style.background = 'linear-gradient(to right, #7f8c8d, #95a5a6, #7f8c8d)'; // Cold gray wax
      alert("Time's up! Your candle has burned out. Take a well-deserved break!");
    }
  }, 1000);
}