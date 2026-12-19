import { whatsappLink } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-medium text-white shadow-lg shadow-black/25"
      aria-label="Chat with Mahesh on WhatsApp"
    >
      <WhatsAppIcon size={20} />
      <span>WhatsApp</span>
    </a>
  )
}
