import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/site'

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1fad5a] px-4 py-3 text-sm font-medium text-white shadow-lg shadow-black/20"
      aria-label="Chat with Mahesh on WhatsApp"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
