import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const publicationLinks = [
  {
    key: "jiste",
    title: "JISTE",
    subtitle: "Journal of Integrated Science, Technology, and Engineering",
    href: "https://ojs.fusenergytech.org/index.php/jiste",
  },
  {
    key: "rintis",
    title: "RINTIS",
    subtitle: "Jurnal Pengabdian kepada Masyarakat",
    href: "https://ojs.fusenergytech.org/index.php/rintis/id",
  },
];

const menuItems = [
  { key: "home", href: "#home" },
  { key: "about", href: "#tentang" },
  { key: "vision", href: "#visi" },
  { key: "organization", href: "#organisasi" },
  { key: "research", href: "#" },
  { key: "publications", href: "#publikasi", children: publicationLinks },
  { key: "partnership", href: "#" },
  { key: "contact", href: "#kontak" },
];

function Navbar() {
  const { t } = useLanguage();
  const menuRef = useRef(null);
  const [pubOpen, setPubOpen] = useState(false);

  const handleLinkClick = () => {
    setPubOpen(false);
    const menu = menuRef.current;
    if (menu && menu.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top fuse-navbar">
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center text-decoration-none"
          href="#home"
          style={{ flexShrink: 0 }}
        >
          <img
            src="/Logo.PNG"
            width="52"
            className="me-2"
            alt={t.brand.logoAlt}
          />

          <div>
            <div
              className="company-name mb-0 fw-bold"
              style={{ fontSize: "0.82rem", lineHeight: 1.2 }}
            >
              {t.brand.line1}
            </div>
            <div
              className="company-name mb-0 fw-bold"
              style={{ fontSize: "0.82rem", lineHeight: 1.2 }}
            >
              {t.brand.line2}
            </div>
          </div>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu" ref={menuRef}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            {menuItems.map((item, index) =>
              item.children ? (
                <li
                  key={item.key}
                  className="nav-item"
                  style={{ position: "relative" }}
                  onMouseEnter={() => setPubOpen(true)}
                  onMouseLeave={() => setPubOpen(false)}
                >
                  <a
                    className="nav-link"
                    href={item.href}
                    aria-expanded={pubOpen}
                    style={{
                      fontSize: "0.82rem",
                      whiteSpace: "nowrap",
                      padding: "0.5rem 0.55rem",
                      color: pubOpen ? "#9ca3af" : undefined,
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      setPubOpen((prev) => !prev);
                    }}
                  >
                    {t.nav[item.key]}
                  </a>

                  {pubOpen && (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        minWidth: "290px",
                        backgroundColor: "#ffffff",
                        borderTop: "3px solid #facc15",
                        borderBottom: "3px solid #facc15",
                        boxShadow: "0 12px 28px rgba(0, 0, 0, 0.14)",
                        padding: "0.45rem 0",
                        zIndex: 1080,
                      }}
                    >
                      {item.children.map((sub) => (
                        <a
                          key={sub.key}
                          href={sub.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleLinkClick}
                          className="d-block text-decoration-none fuse-pub-item"
                          style={{
                            padding: "0.7rem 1.15rem",
                            color: "#111827",
                            lineHeight: 1.35,
                          }}
                        >
                          <div
                            style={{
                              fontSize: "0.84rem",
                              fontWeight: 700,
                            }}
                          >
                            {sub.title}
                          </div>
                          <div
                            style={{
                              fontSize: "0.74rem",
                              color: "#4b5563",
                              marginTop: "2px",
                            }}
                          >
                            {sub.subtitle}
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ) : (
                <li className="nav-item" key={item.key}>
                  <a
                    className={`nav-link${index === 0 ? " active" : ""}`}
                    href={item.href}
                    style={{
                      fontSize: "0.82rem",
                      whiteSpace: "nowrap",
                      padding: "0.5rem 0.55rem",
                    }}
                    onClick={handleLinkClick}
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              )
            )}
          </ul>

          <div className="ms-lg-2 mt-2 mt-lg-0" style={{ flexShrink: 0 }}>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
