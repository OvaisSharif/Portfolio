import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { siteConfig } from '@/data/site'

const WHATSAPP_NUMBER = siteConfig.phone.replace(/\D/g, '') // strips non-digits
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Ovais! I came across your portfolio and I'd love to connect. Could we have a quick chat?"
)
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

export function Layout({ children }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip">
      <Header />
      <main className="flex-auto">{children}</main>
      <Footer />

      {/* Fixed WhatsApp floating button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat with Ovais on WhatsApp"
        className="whatsapp-fab group"
      >
        {/* WhatsApp SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.83.74 5.5 2.04 7.83L.5 31.5l7.87-2.06A15.44 15.44 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.18a13.6 13.6 0 0 1-6.95-1.9l-.5-.3-5.17 1.36 1.37-5.03-.32-.52A13.63 13.63 0 1 1 16 28.68zm7.47-10.2c-.41-.2-2.42-1.19-2.8-1.33-.37-.13-.64-.2-.9.2-.27.4-1.04 1.33-1.27 1.6-.23.27-.47.3-.88.1-.41-.2-1.72-.64-3.28-2.03-1.21-1.08-2.03-2.42-2.27-2.83-.23-.4-.02-.62.18-.82.18-.18.41-.47.61-.7.2-.23.27-.4.4-.67.14-.27.07-.5-.03-.7-.1-.2-.9-2.18-1.24-2.98-.32-.78-.65-.67-.9-.68H9.4c-.27 0-.7.1-1.07.5-.37.4-1.4 1.37-1.4 3.33 0 1.96 1.44 3.86 1.63 4.13.2.27 2.82 4.3 6.84 6.03.96.41 1.7.66 2.28.85.96.3 1.83.26 2.52.16.77-.11 2.37-.97 2.7-1.9.34-.95.34-1.76.24-1.93-.1-.17-.37-.27-.78-.47z" />
        </svg>

        {/* Tooltip bubble */}
        <span className="whatsapp-tooltip">
          Chat on WhatsApp
        </span>

        {/* Pulse ring */}
        <span className="whatsapp-pulse" aria-hidden="true" />
      </a>
    </div>
  )
}
