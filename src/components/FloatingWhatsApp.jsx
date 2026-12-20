import { SITE_CONFIG } from '../config/siteConfig';

function FloatingWhatsApp() {
  const defaultMsg = encodeURIComponent(
    'Hello VD Solar Team, I would like to enquire about a solar installation.'
  );
  const href = `${SITE_CONFIG.social.whatsappUrl}?text=${defaultMsg}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label={`Chat with VD Solar on WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
      title={`WhatsApp VD Solar (${SITE_CONFIG.whatsappDisplay})`}
    >
      <svg
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.614 4.651 1.78 6.674L2.667 29.333l6.815-1.787a13.28 13.28 0 0 0 6.522 1.71c7.364 0 13.337-5.973 13.337-13.337 0-7.363-5.973-13.252-13.337-13.252zm7.767 18.81c-.324.912-1.904 1.744-2.62 1.855-.672.104-1.522.148-2.456-.15-.568-.18-1.298-.421-2.23-.824-3.924-1.696-6.486-5.647-6.682-5.908-.195-.261-1.595-2.123-1.595-4.05s1.008-2.874 1.366-3.266c.358-.391.782-.489 1.043-.489.261 0 .522.003.75.014.241.012.564-.092.882.674.324.782 1.108 2.708 1.205 2.903.098.196.163.424.033.685-.13.261-.196.424-.391.652-.196.228-.412.51-.587.685-.196.196-.4.408-.172.8.228.391 1.015 1.675 2.18 2.713 1.498 1.335 2.761 1.749 3.152 1.945.391.196.62.163.848-.098.228-.261.978-1.141 1.239-1.533.261-.391.522-.326.88-.196.359.13 2.283 1.076 2.674 1.272.391.196.652.293.75.456.097.163.097.946-.227 1.858z" />
      </svg>
    </a>
  );
}

export default FloatingWhatsApp;
