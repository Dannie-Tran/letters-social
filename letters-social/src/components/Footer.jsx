import { useRef, useState } from "react";
import { sanitizeText } from "../utils/postUtils";
import { BrandLogo } from "./ChristmasDecor";
import MapView from "./MapView";

const FEATURES = [
  "Đăng bài & Validation",
  "Like & Lọc bài viết",
  "Xem thêm / Thu gọn",
  "Kết nối REST API",
  "Bản đồ & Vị trí",
  "Chế độ Sáng / Tối",
];

const TECH_STACK = [
  "React 19",
  "Vite 8",
  "JavaScript",
  "CSS3",
  "REST API",
  "Mapbox GL",
  "GitHub Pages",
];

function Footer() {
  const feedbackRef = useRef(null);
  const [feedbackNotice, setFeedbackNotice] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [footerLocation, setFooterLocation] = useState(null);

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const cleaned = sanitizeText(feedbackRef.current?.value ?? "");

    if (!cleaned) {
      setFeedbackError("Vui lòng nhập lời chúc hoặc góp ý trước khi gửi.");
      setFeedbackNotice("");
      return;
    }

    setFeedbackError("");
    setFeedbackNotice(`Cảm ơn góp ý của bạn: "${cleaned}"`);
    e.currentTarget.reset();
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Cột 1 (Trái): Logo, Thông tin nhà phát triển, GitHub & Góp ý nhanh */}
          <div className="footer-left">
            <div className="footer-brand">
              <BrandLogo className="footer-logo" />
              <div>
                <h3 className="footer-title">Letters Social Mini</h3>
                <p className="footer-tagline">
                  Mạng xã hội mini chia sẻ bài viết &amp; vị trí.
                </p>
              </div>
            </div>

            <div className="footer-dev-card">
              <h4 className="footer-section-label">Thông tin nhà phát triển</h4>
              <p className="footer-dev-name">
                <strong>Nhà phát triển:</strong> Trần Thanh Đạt
              </p>

              <div className="footer-links">
                <a
                  href="https://github.com/Dannie-Tran"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-github-link"
                >
                  <svg
                    className="footer-gh-icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                    />
                  </svg>
                  <span>GitHub: Dannie-Tran</span>
                </a>

                <a
                  href="https://github.com/Dannie-Tran/letters-social"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-repo-link"
                >
                  letters-social ↗
                </a>
              </div>

              <div className="footer-socials" aria-label="Mạng xã hội">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn social-fb"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.87.25-1.46 1.5-1.46h1.6V4.16c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.16H7.8v3h2.56V21h3.14Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn social-ig"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn social-tt"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn social-tw"
                  aria-label="Twitter"
                  title="Twitter / X"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M21.5 6.6c-.7.3-1.45.5-2.24.6a3.92 3.92 0 0 0 1.72-2.16 7.8 7.8 0 0 1-2.48.95 3.9 3.9 0 0 0-6.64 3.55A11.07 11.07 0 0 1 3.82 5.47a3.9 3.9 0 0 0 1.2 5.2c-.64-.02-1.24-.2-1.76-.49v.05a3.9 3.9 0 0 0 3.13 3.82c-.6.16-1.22.2-1.76.07a3.9 3.9 0 0 0 3.64 2.71A7.83 7.83 0 0 1 2.5 18.5 11.04 11.04 0 0 0 8.48 20.25c7.18 0 11.1-5.95 11.1-11.1 0-.17 0-.34-.01-.5A7.94 7.94 0 0 0 21.5 6.6Z" />
                  </svg>
                </a>
              </div>
            </div>

            <form className="footer-feedback" onSubmit={handleFeedbackSubmit} noValidate>
              <label htmlFor="footer-feedback-input">Góp ý nhanh:</label>
              <div className="footer-feedback-row">
                <input
                  id="footer-feedback-input"
                  type="text"
                  ref={feedbackRef}
                  placeholder="Gửi góp ý hoặc lời chúc..."
                />
                <button type="submit">Gửi</button>
              </div>
            </form>
            {feedbackError && <p className="field-error footer-msg">{feedbackError}</p>}
            {feedbackNotice && <p className="form-success footer-msg">{feedbackNotice}</p>}
          </div>

          {/* Cột 2 (Giữa - trái): Tính năng */}
          <div className="footer-col">
            <h4 className="footer-section-label">Tính năng</h4>
            <ul className="footer-plain-list">
              {FEATURES.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          {/* Cột 3 (Giữa - phải): Công nghệ */}
          <div className="footer-col">
            <h4 className="footer-section-label">Công nghệ</h4>
            <ul className="footer-plain-list">
              {TECH_STACK.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>

          {/* Cột 4 (Phải): Bản đồ Mapbox */}
          <div className="footer-right">
            <h4 className="footer-map-heading">Bản đồ vị trí</h4>
            <MapView compact onLocationChange={setFooterLocation} />
            <p className="footer-map-caption">
              {footerLocation
                ? `Đã chọn: ${footerLocation.lat.toFixed(5)}, ${footerLocation.lng.toFixed(5)}`
                : "TP. Hồ Chí Minh (10.77690, 106.70090)"}
            </p>
          </div>
        </div>

        <p className="footer-copy">
          © 2026 Letters Social Mini · Phát triển bởi Trần Thanh Đạt (@Dannie-Tran)
        </p>
      </div>
    </footer>
  );
}

export default Footer;
