import { useRef, useState } from "react";
import { sanitizeText } from "../utils/postUtils";
import { BrandLogo } from "./ChristmasDecor";
import MapView from "./MapView";

const FEATURES = [
  "Đăng bài Controlled / Uncontrolled, Validation & lọc HTML",
  "Like tương tác, lọc theo chủ đề & lọc bài đã thích",
  "Xem thêm / Thu gọn bài dài, ẩn hiện bảng tin",
  "Kết nối REST API (GET/POST, Loading/Error, tải lại)",
  "Bản đồ Mapbox, tìm địa điểm & đính kèm vị trí",
  "Chế độ Sáng / Tối, hiệu ứng tuyết rơi & Back to Top",
];

const TECH_STACK = [
  "React 19",
  "Vite 8",
  "JavaScript",
  "CSS3",
  "REST API",
  "Mapbox GL",
  "Geocoder",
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
    setFeedbackNotice(`🎄 Cảm ơn góp ý của bạn: "${cleaned}"`);
    e.currentTarget.reset();
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Cột bên trái: Logo website, Thông tin nhà phát triển, GitHub & Góp ý nhanh */}
          <div className="footer-left">
            <div className="footer-brand">
              <BrandLogo className="footer-logo" />
              <div>
                <h3 className="footer-title">Letters Social Mini</h3>
                <p className="footer-tagline">
                  Mạng xã hội mini chia sẻ bài viết, cảm xúc &amp; vị trí trực quan.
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
                  Mã nguồn: letters-social ↗
                </a>
              </div>
            </div>

            <form className="footer-feedback" onSubmit={handleFeedbackSubmit} noValidate>
              <label htmlFor="footer-feedback-input">🎁 Góp ý nhanh:</label>
              <div className="footer-feedback-row">
                <input
                  id="footer-feedback-input"
                  type="text"
                  ref={feedbackRef}
                  placeholder="Gửi góp ý hoặc lời chúc Giáng Sinh..."
                />
                <button type="submit">Gửi</button>
              </div>
            </form>
            {feedbackError && <p className="field-error footer-msg">{feedbackError}</p>}
            {feedbackNotice && <p className="form-success footer-msg">{feedbackNotice}</p>}
          </div>

          {/* Cột ở giữa: Tính năng & Công nghệ đang sử dụng */}
          <div className="footer-center">
            <h4 className="footer-section-label">✨ Tính năng nổi bật</h4>
            <ul className="footer-feature-list">
              {FEATURES.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <h4 className="footer-section-label footer-tech-heading">
              ⚙️ Công nghệ sử dụng
            </h4>
            <div className="footer-tech-tags">
              {TECH_STACK.map((tech) => (
                <span key={tech} className="footer-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Cột bên phải: Bản đồ Mapbox trực tiếp */}
          <div className="footer-right">
            <h4 className="footer-map-heading">📍 Bản đồ vị trí</h4>
            <MapView compact onLocationChange={setFooterLocation} />
            <p className="footer-map-caption">
              {footerLocation
                ? `Đã chọn: ${footerLocation.lat.toFixed(5)}, ${footerLocation.lng.toFixed(5)}`
                : "TP. Hồ Chí Minh (10.77690, 106.70090)"}
            </p>
          </div>
        </div>

        <p className="footer-copy">
          ❄ © 2026 | Letters Social Mini · Phát triển bởi Trần Thanh Đạt (@Dannie-Tran) ❄
        </p>
      </div>
    </footer>
  );
}

export default Footer;
