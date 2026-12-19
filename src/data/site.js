export const site = {
  name: 'Mahesh Thati',
  brand: 'Stories by Mahesh Thati',
  phoneDisplay: '86881 50186',
  phoneTel: '+918688150186',
  whatsapp: 'https://wa.me/918688150186',
  email: 'storiesbymaheshthati@gmail.com',
  location: 'Hyderabad',
}

export const whatsappLink = (message = 'Hi Mahesh, I would like to book a shoot.') =>
  `${site.whatsapp}?text=${encodeURIComponent(message)}`

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#albums', label: 'Albums' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export const services = [
  {
    id: 'photo',
    title: 'Photography',
    copy: 'Weddings, engagements, pre-wedding stories, and portraits with a cinematic eye and quiet, honest frames.',
  },
  {
    id: 'video',
    title: 'Videography',
    copy: 'Films that hold the vows, the laughter, and the in-between moments — cut to feel like memory, not coverage.',
  },
  {
    id: 'drone',
    title: 'Drone films',
    copy: 'Aerial views of venues, processions, and landscapes, flown with a licensed, steady hand.',
  },
  {
    id: 'album',
    title: 'Album design',
    copy: 'Heirloom layouts that turn a full wedding into a book you will still open years later.',
  },
]

export const gallery = [
  { src: '/media/gallery/prewedding/25.webp', alt: 'Couple at a night temple under the moon', category: 'prewedding', tall: true },
  { src: '/media/gallery/prewedding/18.webp', alt: 'Golden hour silhouette of a couple', category: 'prewedding' },
  { src: '/media/gallery/prewedding/30.webp', alt: 'Couple framed by a palace arch', category: 'prewedding', tall: true },
  { src: '/media/gallery/prewedding/13.webp', alt: 'Couple seated on temple steps', category: 'prewedding' },
  { src: '/media/gallery/prewedding/10.webp', alt: 'Couple in a misty forest clearing', category: 'prewedding' },
  { src: '/media/gallery/prewedding/24.webp', alt: 'Couple near Charminar', category: 'prewedding', tall: true },
  { src: '/media/gallery/prewedding/27.webp', alt: 'Vintage car portrait by a clock tower', category: 'prewedding' },
  { src: '/media/gallery/prewedding/36.webp', alt: 'Night portrait with a vintage car and palace', category: 'prewedding' },
  { src: '/media/gallery/prewedding/21.webp', alt: 'Couple walking through an open field', category: 'prewedding' },
  { src: '/media/gallery/prewedding/35.webp', alt: 'Dance portrait in a flowing gown', category: 'prewedding', tall: true },
  { src: '/media/gallery/prewedding/20.webp', alt: 'Close pre-wedding portrait', category: 'prewedding' },
  { src: '/media/gallery/prewedding/40.webp', alt: 'Couple among flowers', category: 'prewedding' },
  { src: '/media/gallery/prewedding/42.webp', alt: 'Sunset portrait among flowers', category: 'prewedding' },

  { src: '/media/gallery/engagement/05.webp', alt: 'Engagement silhouette at sunset by a temple', category: 'engagement', tall: true },
  { src: '/media/gallery/engagement/07.webp', alt: 'Engaged couple in traditional wear under trees', category: 'engagement', tall: true },
  { src: '/media/gallery/engagement/09.webp', alt: 'Forest engagement portrait', category: 'engagement' },
  { src: '/media/gallery/engagement/10.webp', alt: 'Blue-hour engagement portrait', category: 'engagement' },
  { src: '/media/gallery/engagement/11.webp', alt: 'Portrait by a red window', category: 'engagement', tall: true },
  { src: '/media/gallery/engagement/13.webp', alt: 'Engaged couple portrait', category: 'engagement' },
  { src: '/media/gallery/engagement/15.webp', alt: 'Hands holding rings beside LOVE letters', category: 'engagement' },
  { src: '/media/gallery/engagement/16.webp', alt: 'Close-up of engagement rings', category: 'engagement' },
  { src: '/media/gallery/engagement/17.webp', alt: 'Outdoor engagement portrait', category: 'engagement' },
  { src: '/media/gallery/engagement/20.webp', alt: 'Couple walking outdoors', category: 'engagement' },
  { src: '/media/gallery/engagement/21.webp', alt: 'Intimate engagement portrait', category: 'engagement' },
  { src: '/media/gallery/engagement/22.webp', alt: 'Silhouette of hands and rings', category: 'engagement' },
  { src: '/media/gallery/engagement/24.webp', alt: 'Engagement portrait', category: 'engagement', tall: true },
  { src: '/media/gallery/engagement/26.webp', alt: 'Ritual engagement portrait', category: 'engagement' },
  { src: '/media/gallery/engagement/28.webp', alt: 'Closing engagement portrait', category: 'engagement' },

  { src: '/media/gallery/wedding/07.webp', alt: 'Bride smiling in wedding jewellery', category: 'wedding', tall: true },
  { src: '/media/gallery/wedding/02.webp', alt: 'Bride seated in a yellow saree', category: 'wedding', tall: true },
  { src: '/media/gallery/wedding/05.webp', alt: 'Wedding couple portrait outdoors', category: 'wedding', tall: true },
  { src: '/media/gallery/wedding/06.webp', alt: 'Bride and groom in a close portrait', category: 'wedding' },
  { src: '/media/gallery/wedding/10.webp', alt: 'Rice shower during the wedding ritual', category: 'wedding' },
  { src: '/media/gallery/wedding/11.webp', alt: 'Bride during a floral ritual', category: 'wedding', tall: true },
  { src: '/media/gallery/wedding/12.webp', alt: 'Bride under an umbrella', category: 'wedding' },
  { src: '/media/gallery/wedding/13.webp', alt: 'Groom during the wedding ritual', category: 'wedding' },
  { src: '/media/gallery/wedding/14.webp', alt: 'Bride in focus during the ceremony', category: 'wedding' },
  { src: '/media/gallery/wedding/15.webp', alt: 'Groom portrait', category: 'wedding', tall: true },
  { src: '/media/gallery/wedding/16.webp', alt: 'Bridal close-up with henna', category: 'wedding' },
  { src: '/media/gallery/wedding/17.webp', alt: 'Bride seated among green chairs', category: 'wedding' },
  { src: '/media/gallery/wedding/18.webp', alt: 'Bridal jewellery close-up', category: 'wedding' },
  { src: '/media/gallery/wedding/19.webp', alt: 'Bride holding a ceremonial coconut', category: 'wedding', tall: true },
  { src: '/media/gallery/wedding/20.webp', alt: 'Wedding ritual with family', category: 'wedding' },
  { src: '/media/gallery/wedding/22.webp', alt: 'Couple during the wedding ceremony', category: 'wedding' },

  { src: '/media/gallery/birthday/one.webp', alt: 'First birthday portrait with letter blocks', category: 'portraits', tall: true },
  { src: '/media/gallery/birthday/family.webp', alt: 'Family lifting a child at a birthday shoot', category: 'portraits' },
  { src: '/media/gallery/birthday/bike.webp', alt: 'Child on a toy bike', category: 'portraits' },
  { src: '/media/gallery/birthday/piano.webp', alt: 'Child at a piano', category: 'portraits' },
]

export const albums = [
  { src: '/media/albums/prewedding-spread.webp', title: 'Pre-wedding spread', alt: 'Pre-wedding album spread' },
  { src: '/media/albums/prewedding-jeep.webp', title: 'Golden hour layout', alt: 'Pre-wedding album layout with a jeep at sunset' },
  { src: '/media/albums/engagement-spread.webp', title: 'Engagement story', alt: 'Engagement album spread' },
  { src: '/media/albums/engagement-layout.webp', title: 'Engagement layout', alt: 'Engagement album layout' },
  { src: '/media/albums/wedding-spread.webp', title: 'Wedding story', alt: 'Wedding album spread' },
  { src: '/media/albums/wedding-ritual.webp', title: 'Ritual pages', alt: 'Wedding ritual album spread' },
]

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'prewedding', label: 'Pre-wedding' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'portraits', label: 'Portraits' },
]
