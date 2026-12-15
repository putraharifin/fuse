import { useLanguage } from "../context/LanguageContext";

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: { flexShrink: 0, opacity: 0.9 },
};

const socialLinks = [
  {
    label: "Threads (@fuse.center)",
    href: "https://threads.com",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="4" />
        <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg {...iconProps}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      id="kontak"
      className="text-start"
      style={{ padding: "3.5rem 0 1.75rem", textAlign: "left" }}
    >
      <div className="container">
        <div className="row gy-4 align-items-start text-start">
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "12px",
                  padding: "6px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                }}
              >
                <img src="/Logo.PNG" width="48" alt={t.brand.logoAlt} />
              </div>
              <h5 className="mb-0 fw-bold" style={{ fontSize: "1.05rem" }}>
                {t.footer.orgName}
              </h5>
            </div>

            <p
              className="small mb-0"
              style={{ lineHeight: 1.65, opacity: 0.9, maxWidth: "340px" }}
            >
              {t.footer.address.map((line, index) => (
                <span key={index}>
                  {line}
                  {index < t.footer.address.length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>

          <div className="col-lg-4">
            <h6
              className="fw-bold text-uppercase mb-3"
              style={{ fontSize: "0.82rem", letterSpacing: "0.06em" }}
            >
              {t.footer.contactTitle}
            </h6>

            <ul className="list-unstyled small mb-0 d-flex flex-column gap-2">
              <li className="d-flex align-items-center gap-2">
                <svg {...iconProps}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.19a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
                </svg>
                <a
                  href="tel:+6282375518851"
                  className="text-decoration-none"
                  style={{ color: "inherit" }}
                >
                  {t.footer.mobileLabel}: +62 823-7551-8851
                </a>
              </li>

              <li className="d-flex align-items-center gap-2">
                <svg {...iconProps}>
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none"
                  style={{ color: "inherit" }}
                >
                  WhatsApp: +62 823-7551-8851
                </a>
              </li>

              <li className="d-flex align-items-start gap-2">
                <svg {...iconProps} style={{ ...iconProps.style, marginTop: "3px" }}>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
                <div className="d-flex flex-column gap-1">
                  <a
                    href="mailto:admin@fusenergytech.org"
                    className="text-decoration-none"
                    style={{ color: "inherit" }}
                  >
                    admin@fusenergytech.org
                  </a>
                  <a
                    href="mailto:fusenergyandtech@gmail.com"
                    className="text-decoration-none"
                    style={{ color: "inherit" }}
                  >
                    fusenergyandtech@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h6
              className="fw-bold text-uppercase mb-3"
              style={{ fontSize: "0.82rem", letterSpacing: "0.06em" }}
            >
              {t.footer.socialTitle}
            </h6>

            <ul className="list-unstyled small mb-0 d-flex flex-column gap-2">
              {socialLinks.map((item) => (
                <li key={item.label} className="d-flex align-items-center gap-2">
                  {item.icon}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none"
                    style={{ color: "inherit" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-4 opacity-25" />

        <div className="small text-center" style={{ opacity: 0.85 }}>
          &copy; {new Date().getFullYear()} IETM
        </div>
      </div>
    </footer>
  );
}

export default Footer;
