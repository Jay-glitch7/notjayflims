import { PackageOption, PackageAddon } from '../types/film';

export const PACKAGES_DATA: PackageOption[] = [
  {
    id: 'keepsake',
    name: 'The Keepsake Film',
    tagline: 'Pure, intimate story focus for smaller celebrations and elopements.',
    price: 4800,
    coverageHours: '6 Hours Coverage',
    featured: false,
    idealFor: 'Intimate weddings, single-venue days & elopements',
    features: [
      '6 Hours Continuous Coverage by Lead Filmmaker Ashton',
      '4 - 5 Minute Cinematic Highlight Film in 4K',
      'High-Definition Audio Capture of Vows & Speeches',
      'Color Graded in Ashton’s Signature Golden Warm Tone',
      'Licensed Cinematic Music Score',
      'Online Private Cinema Gallery + Direct Downloads'
    ]
  },
  {
    id: 'feature',
    name: 'The Feature Cinema',
    tagline: 'Our flagship cinematic experience blending digital 8K & analog Super 8mm film.',
    price: 7200,
    coverageHours: '8 Hours Coverage',
    featured: true,
    idealFor: 'Full wedding day experience with ceremony & reception builds',
    features: [
      '8 Hours Coverage by Ashton + Associate Second Filmmaker',
      '7 - 9 Minute Cinematic Short Film in 4K',
      '1 Cartridge Authentic Kodak Super 8mm Analog Film Reel Included',
      'Full Multi-Cam Ceremony & Speeches Edit Video',
      'Includes 60-Second Social Media Teaser delivered in 48 Hours',
      'Licensed Score + Custom Voiceover/Audio Weaver',
      'Drone Aerial Cinematography (Weather & Location permitting)',
      'Custom Engraved Wood USB + Online Streaming Gallery'
    ]
  },
  {
    id: 'legacy',
    name: 'The Legacy Collection',
    tagline: 'The ultimate documentary archive for destination and multi-day celebrations.',
    price: 10500,
    coverageHours: 'Full Day Coverage (Up to 12 Hours)',
    featured: false,
    idealFor: 'Destination weddings, grand estate celebrations & multi-event weekends',
    features: [
      'Full Day Coverage (Up to 12 Hours) by 2 Senior Director Filmmakers',
      '12 - 15 Minute Documentary Feature Film',
      '3 Cartridges Kodak Super 8mm & 16mm Analog Film Reels',
      'Rehearsal Dinner or Welcome Cocktail Coverage (2 Hours)',
      'Full Length Ceremony, Speeches, & First Dances Video Archive',
      'RAW Video Footage Hard Drive Delivery',
      'Priority 4-Week Delivery Turnaround + 24-Hour Trailer Clip',
      'Travel Included within Continental US & Western Europe'
    ]
  }
];

export const ADDONS_DATA: PackageAddon[] = [
  {
    id: 'super8_reel',
    name: 'Additional Super 8mm Kodak Film Cartridge',
    price: 650,
    description: '3 minutes of genuine vintage analog film exposed on Kodak Vision3 50D/200T.',
    category: 'format'
  },
  {
    id: 'extra_hour',
    name: 'Additional Coverage Hour',
    price: 600,
    description: 'Extend coverage into late night party or early morning prep.',
    category: 'coverage'
  },
  {
    id: 'raw_drive',
    name: 'Complete RAW Footage Hard Drive',
    price: 950,
    description: '1TB Rugged SSD shipped to your home containing all raw unedited video files.',
    category: 'delivery'
  },
  {
    id: 'rehearsal_dinner',
    name: 'Rehearsal Dinner & Speeches Coverage',
    price: 1400,
    description: '3 hours coverage of Friday welcome toasts and intimate family moments.',
    category: 'event'
  },
  {
    id: 'instagram_teaser',
    name: '24-Hour Priority Instagram Reel Teaser',
    price: 500,
    description: 'A polished 60-second vertical teaser delivered the morning after your wedding.',
    category: 'delivery'
  }
];

export const FAQS_DATA = [
  {
    q: 'How would you describe Ashton’s filmmaking style?',
    a: 'We believe wedding films should feel like timeless indie cinema rather than glossy music videos. We combine natural light, subtle camera movement, candid emotional observation, and pristine audio capture of your vows and letters.'
  },
  {
    q: 'Why do you include Super 8mm analog film?',
    a: 'Super 8mm brings a tactile, nostalgia-inducing texture that digital cameras cannot duplicate. The organic grain, light leaks, and light flares feel like watching a treasured home movie from 1970.'
  },
  {
    q: 'How far in advance do couples book?',
    a: 'Most couples reach out 9 to 18 months in advance. To maintain our high artistic standard, Ashton strictly caps coverage to 18 weddings per calendar year.'
  },
  {
    q: 'Do you travel for destination weddings?',
    a: 'Yes! Over 60% of our films are shot outside of California. We frequently travel throughout Italy, France, the UK, New England, Hawaii, and Japan.'
  },
  {
    q: 'When and how do we receive our final films?',
    a: 'You will receive an online private cinema page where you can stream in 4K, share with family, and download high-resolution master files. Delivery time is 6 to 10 weeks.'
  }
];
