import { BrandLogo, ChristmasLights } from "./ChristmasDecor";

function Header({ theme, onToggleTheme, snowEnabled, onToggleSnow }) {
  return (
    <header className="header">
      <ChristmasLights />
      <div className="header-inner">
        <div className="brand-lockup">
          <BrandLogo />
          <div className="brand-text">
            <h1>Letters Social Mini</h1>
            <p>Bảng tin lớp Ứng dụng Web · Giáng Sinh An Lành</p>
          </div>
        </div>

        <div className="header-controls">
          <button
            type="button"
            className="header-pill-btn"
            onClick={onToggleTheme}
            aria-label="Chuyển đổi chế độ sáng tối"
          >
            {theme === "dark" ? "☀️ Sáng" : "🌙 Tối"}
          </button>
          <button
            type="button"
            className="header-pill-btn"
            onClick={onToggleSnow}
            aria-pressed={snowEnabled}
          >
            {snowEnabled ? "❄️ Tắt tuyết" : "❄️ Bật tuyết"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
