import Link from "next/link";

// ── Types ────────────────────────────────────────────────────────────────────

interface NavLink {
  label: string;
  href: string;
}

interface FooterColumn {
  heading: string;
  links: NavLink[];
}

interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const columns: FooterColumn[] = [
  {
    heading: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Embroidery Digitizing", href: "/services/embroidery" },
      { label: "Logo Digitizing", href: "/services/logo" },
      { label: "Patches Digitizing", href: "/services/patches" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Order Tracking", href: "/tracking" },
    ],
  },
];

const socials: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/",
    icon: (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:hello@threadmastudio.com",
    icon: (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

// ── Sub-components ──

function Logo() {
  return (
    <Link href="/" className="footer-logo">
      <div className="logo-icon">
        <svg viewBox="0 0 28 22" width={28} height={22} fill="#fff">
          <text
            x="0"
            y="18"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="18"
          >
            TH
          </text>
        </svg>
      </div>
      <div className="logo-text">
        <span className="logo-name">Threadma</span>
        <span className="logo-sub">STUDIO</span>
      </div>
    </Link>
  );
}

function NavColumn({ column }: { column: FooterColumn }) {
  return (
    <div className="footer-col">
      <h4>{column.heading}</h4>
      <ul>
        {column.links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcons() {
  return (
    <div className="footer-col">
      <h4>Follow Us</h4>
      <div className="social-row">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            className="social-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            {s.icon}
          </a>
        ))}
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        .footer-root {
          font-family: 'Montserrat', sans-serif;
        }

        /* ── Main section ── */
        .footer-main {
          padding: 50px 80px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 40px;
        }

        /* Logo */
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .logo-icon {
          width: 60px;
          height: 60px;
          background: #e8651a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .logo-name {
          font-size: 30px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.5px;
        }

        .logo-sub {
          font-size: 15px;
          font-weight: 600;
          color: #aaaaaa;
          letter-spacing: 3px;
          margin-top: 4px;
        }

        /* Nav columns */
        .footer-col h4 {
          font-size: 11px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin: 0 0 18px 0;
        }

        .footer-col ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-col ul li a {
          font-size: 13px;
          color: #aaaaaa;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-col ul li a:hover {
          color: #e8651a;
        }

        /* Social */
        .social-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .social-btn {
          width: 38px;
          height: 38px;
          border: 1.5px solid #444444;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #cccccc;
          text-decoration: none;
          transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
        }

        .social-btn:hover {
          border-color: #e8651a;
          color: #e8651a;
          background: rgba(232, 101, 26, 0.08);
        }

        /* ── Bottom bar ── */
        .footer-bottom {
          background: #000000;
          border-top: 1px solid #1e1e1e;
          padding: 18px 80px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .footer-bottom p,
        .footer-credit {
          font-size: 12px;
          color: #666666;
          margin: 0;
        }

        .footer-credit {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .heart {
          color: #e8651a;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .footer-main {
            padding: 40px 24px;
            gap: 32px;
          }

          .footer-bottom {
            padding: 16px 24px;
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <footer className="footer-root">
        {/* Top */}
        <div className="footer-main">
          <Logo />
          {columns.map((col) => (
            <NavColumn key={col.heading} column={col} />
          ))}
          <SocialIcons />
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© {year} Threadma Studio. All rights reserved.</p>
          <div className="footer-credit">
            Designed &amp; Developed with{" "}
            <span className="heart" aria-label="love">
              ♥
            </span>{" "}
            by Bilal
          </div>
        </div>
      </footer>
    </>
  );
}