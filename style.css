:root {
    --bg-gradient: linear-gradient(145deg, #0f172a 0%, #1e1b4b 50%, #2e1065 100%);
    --glass-bg: rgba(255, 255, 255, 0.05);
    --glass-border: rgba(255, 255, 255, 0.1);
    --text-main: #f8fafc;
    --text-muted: #94a3b8;
    --accent: #3b82f6;
    --accent-hover: #2563eb;
}

* {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
}

body {
    margin: 0;
    padding: 20px;
    background: var(--bg-gradient);
    background-attachment: fixed;
    color: var(--text-main);
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
    display: flex;
    justify-content: center;
    min-height: 100vh;
    overflow-x: hidden;
}

#snowCanvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    pointer-events: none;
}

.container {
    width: 100%;
    max-width: 380px;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.premium-badge {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    color: #fff;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 25px;
    background: rgba(255, 255, 255, 0.08);
    padding: 8px 16px;
    border-radius: 30px;
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

h1 {
    font-size: 36px;
    margin: 0 0 10px 0;
    text-align: center;
    line-height: 1.1;
    background: linear-gradient(to bottom, #ffffff, #a5b4fc);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.subtitle {
    color: var(--text-muted);
    font-size: 14px;
    margin: 0 0 30px 0;
    text-align: center;
}

.glass-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 24px;
    width: 100%;
    padding: 10px 20px;
    margin-bottom: 15px;
    box-shadow: 0 15px 35px rgba(0,0,0,0.2);
}

.setting-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
}

.setting-info {
    display: flex;
    flex-direction: column;
}

.setting-title {
    font-size: 16px;
    font-weight: 600;
}

.setting-desc {
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 4px;
}

.switch {
    position: relative;
    display: inline-block;
    width: 54px;
    height: 32px;
}

.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.1);
    transition: .4s;
    border-radius: 34px;
    border: 1px solid rgba(255,255,255,0.05);
}

.slider:before {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    left: 3px;
    bottom: 2px;
    background-color: #fff;
    transition: .4s cubic-bezier(0.4, 0.0, 0.2, 1);
    border-radius: 50%;
    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
}

input:checked + .slider {
    background-color: var(--accent);
    border-color: var(--accent);
}

input:checked + .slider:before {
    transform: translateX(22px);
}

.warning-text {
    color: #f59e0b;
    font-size: 12px;
    margin-bottom: 20px;
    font-weight: 500;
}

.preview-area {
    width: 100%;
    height: 100px;
    border-radius: 24px;
    background: rgba(0, 0, 0, 0.2);
    border: 1px dashed rgba(255,255,255,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 25px;
}

.preview-text {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--text-muted);
    font-size: 14px;
    font-weight: 500;
}

.icon {
    font-size: 20px;
    filter: drop-shadow(0 0 8px rgba(255,255,255,0.4));
}

.save-button {
    width: 100%;
    padding: 18px 24px;
    border-radius: 20px;
    border: none;
    background: linear-gradient(135deg, var(--accent) 0%, #8b5cf6 100%);
    color: white;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.1s, box-shadow 0.3s;
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.4);
    margin-bottom: 25px;
}

.save-button:active {
    transform: scale(0.97);
    box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
}

.footer-note {
    color: rgba(255,255,255,0.4);
    font-size: 11px;
    text-align: center;
    line-height: 1.5;
    padding: 0 10px;
}

.footer-note p { margin: 0; }
