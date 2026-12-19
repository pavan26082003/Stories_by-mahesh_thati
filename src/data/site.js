export const site = {
  name: 'Mahesh Thati',
  brand: 'Stories by Mahesh Thati',
  phoneDisplay: '86881 50186',
  phoneTel: '+918688150186',
  whatsapp: 'https://wa.me/918688150186',
  email: 'storiesbymaheshthati@gmail.com',
  location: 'Hyderabad',
  instagramOwner: 'https://www.instagram.com/mahesh_thati_official/',
  instagramOwnerHandle: '@mahesh_thati_official',
  instagramStories: 'https://www.instagram.com/storiesbymaheshthati/',
  instagramStoriesHandle: '@storiesbymaheshthati',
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
    image: '/media/gallery/wedding/07.webp',
    alt: 'Bride smiling in wedding jewellery',
  },
  {
    id: 'video',
    title: 'Videography',
    copy: 'Films that hold the vows, the laughter, and the in-between moments — cut to feel like memory, not coverage.',
    image: '/media/hero/golden-hour.webp',
    alt: 'Golden hour wedding film still',
  },
  {
    id: 'drone',
    title: 'Drone films',
    copy: 'Aerial views of venues, processions, and landscapes, flown with a licensed, steady hand.',
    image: '/media/gallery/pre-wedding/21.webp',
    alt: 'Couple walking through an open field',
  },
  {
    id: 'album',
    title: 'Album design',
    copy: 'Heirloom layouts that turn a full wedding into a book you will still open years later.',
    image: '/media/albums/wedding-spread.webp',
    alt: 'Wedding album spread',
  },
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
  { id: 'haldi', label: 'Haldi' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'teasers', label: 'Cinematic Teasers' },
  { id: 'preweddingsongs', label: 'Pre Wedding Songs' },
  { id: 'reception', label: 'Reception' },
  { id: 'prebirthday', label: 'Pre Birthday Shoot' },
  { id: 'birthdaysongs', label: 'Pre Birthday Songs' },
]
