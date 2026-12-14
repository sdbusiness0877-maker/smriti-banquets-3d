/**
 * src/data/venueData.ts
 *
 * Smriti Banquets — verified facts ONLY, extracted from BUILD_SPEC.md.
 * Zero invented claims, testimonials, metrics, or unverified amenities.
 */

export interface VenuePhoto {
  src: string;
  alt: string;
}

export interface Landmark {
  name: string;
  distance: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface VenueData {
  name: string;
  tagline: string;
  description: string;
  address: string;
  phones: string[];
  phoneLinks: string[];
  whatsapp: string;
  whatsappUrl: string;
  email: string;
  emailLink: string;
  instagram: string;
  instagramUrl: string;
  hours: string;
  capacity: string;
  space: string;
  landmarks: Landmark[];
  closeTo: string[];
  exploreTags: string[];
  faqs: FAQ[];
  photos: VenuePhoto[];
}

export const venueData: VenueData = {
  name: 'Smriti Banquets',
  tagline: '7th Floor Banquet Hall & Open Rooftop Lawn · New Town, Kolkata',
  description:
    'A banquet hall and open rooftop lawn on the 7th floor, near City Centre 2, New Town (Rajarhat), Kolkata. Weddings, receptions and parties for 100 to 600 guests.',
  address:
    '7th Floor, Ecosuite Business Tower, Plot II D/22, Action Area IID, near City Centre 2, New Town, Kolkata, West Bengal 700156',
  phones: ['+91 97487 78838', '+91 98301 24838'],
  phoneLinks: ['tel:+919748778838', 'tel:+919830124838'],
  whatsapp: '+91 97487 78838',
  whatsappUrl: 'https://wa.me/919748778838',
  email: 'smritibanquets@gmail.com',
  emailLink: 'mailto:smritibanquets@gmail.com',
  instagram: '@smritibanquets',
  instagramUrl: 'https://www.instagram.com/smritibanquets/',
  hours: 'Open 24 hours, every day.',
  capacity: '100 to 600 guests',
  space: '10,000 sq ft (7th Floor Banquet Hall + Open Rooftop Lawn)',
  landmarks: [
    { name: 'City Centre 2 mall', distance: 'Nearby' },
    { name: 'New Town Cricket Ground', distance: 'Next door' },
    { name: 'Biswa Bangla Sarani', distance: 'One street away' },
    { name: 'Kolkata airport', distance: 'About 25-30 min by car' },
    { name: 'Salt Lake Sector V', distance: 'About 20 min by car' },
  ],
  closeTo: [
    'New Town',
    'Rajarhat',
    'Salt Lake',
    'Kestopur',
    'Baguiati',
    'Lake Town',
    'Chinar Park',
    'Dum Dum',
  ],
  exploreTags: [
    'Weddings',
    'The Lawn',
    'Parties & Events',
    'Gallery',
    'Contact',
    'Rice ceremony',
    'Near Eco Park',
    'Questions & answers',
    'Privacy',
  ],
  faqs: [
    {
      q: 'Where is Smriti Banquets?',
      a:
        'Smriti Banquets is on the 7th floor of Ecosuite Business Tower, Plot II D/22, Action Area IID, near City Centre 2, New Town, Kolkata, West Bengal 700156.',
    },
    {
      q: 'How far is Smriti Banquets from Kolkata airport?',
      a:
        'Kolkata airport is about 25-30 minutes by car from Smriti Banquets.',
    },
    {
      q: 'Is there parking?',
      a:
        'Please call +91 97487 78838 or WhatsApp to confirm tower parking availability at Ecosuite Business Tower.',
    },
    {
      q: 'Is the venue easy to reach for elderly guests?',
      a:
        'Smriti Banquets is near City Centre 2 mall, next door to New Town Cricket Ground, and one street away from Biswa Bangla Sarani. Call to confirm lift access at Ecosuite Business Tower.',
    },
    {
      q: 'Can we visit before booking?',
      a:
        'Yes. Smriti Banquets is open 24 hours, every day. Call +91 97487 78838 or WhatsApp to schedule a visit or arrange a lift-access walkthrough of the tower.',
    },
  ],
  photos: [
    {
      src: './images/entrance-night.jpg',
      alt: 'Ecosuite Tower floral entrance at night',
    },
    {
      src: './images/hall-interior.jpg',
      alt: '7th-floor banquet hall interior with crystal chandeliers & swirl carpet',
    },
    {
      src: './images/mandap-red-gold.jpg',
      alt: 'Royal crimson & gold wedding mandap stage',
    },
    {
      src: './images/floral-arch-stage.jpg',
      alt: 'Golden jaali & pastel floral stage backdrop',
    },
    {
      src: './images/hall-aisle.jpg',
      alt: 'Banquet hall floral aisle & seating perspective',
    },
    {
      src: './images/rooftop-evening.jpg',
      alt: 'Twilight hall + open rooftop lawn (10,000 sq ft)',
    },
    {
      src: './images/rooftop-day-lawn.jpg',
      alt: 'Open-air rooftop lawn canopy & dining setup',
    },
    {
      src: './images/birthday-decor.jpg',
      alt: 'Celebrations & themed balloon party setup',
    },
  ],
};

export default venueData;
