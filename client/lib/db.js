// Mock Database for Visal Jewellers Products
export const products = [
  // Rings
  {
    id: 'ring-1',
    category: 'rings',
    brand: 'Classic Cut',
    title: 'Round Engagement Ring with Diamond Halo',
    description: 'An exquisite 18K gold band showcasing a brilliant-cut center diamond framed by a delicate halo of smaller sparkling pavé gems. A classic choice for an everlasting pledge.',
    stars: 5,
    price: '$450.00',
    oldPrice: null,
    tag: null,
    svgType: 'ring',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Yellow Gold' },
      { label: 'Diamond Weight', value: '0.75 Carats' },
      { label: 'Clarity Grade', value: 'VS1' },
      { label: 'Certification', value: 'GIA Certified' },
    ]
  },
  {
    id: 'ring-2',
    category: 'rings',
    brand: 'Silver Heritage',
    title: 'Patria Sterling Silver Solitaire Ring',
    description: 'Crafted from premium 925 sterling silver, this minimal solitaire band holds a flawless cubic zirconia gem that captures the light at every angle. Modern elegance at its finest.',
    stars: 4,
    price: '$152.00',
    oldPrice: '$190.00',
    tag: '-20%',
    svgType: 'ring',
    color: '#E5E5E5',
    specs: [
      { label: 'Metal', value: '925 Sterling Silver' },
      { label: 'Stone', value: 'Brilliant Cut Zirconia' },
      { label: 'Band Width', value: '2.5 mm' },
      { label: 'Setting', value: '4-Prong Solitaire' },
    ]
  },
  {
    id: 'ring-3',
    category: 'rings',
    brand: 'Signature Line',
    title: 'Grand Gold Eternity Band Ring',
    description: 'A continuous circle of custom-cut diamonds represents eternal devotion. Every detail of this solid 18K yellow gold band is polished by our master craftsmen.',
    stars: 5,
    price: '$580.00',
    oldPrice: null,
    tag: 'Popular',
    svgType: 'ring',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Solid Gold' },
      { label: 'Diamond Count', value: '24 Round Cuts' },
      { label: 'Total Weight', value: '1.20 Carats' },
      { label: 'Thickness', value: '4.0 mm' },
    ]
  },
  {
    id: 'ring-4',
    category: 'rings',
    brand: 'Bespoke Line',
    title: 'Floral Rose Gold Band Set',
    description: 'Delicately styled rose gold band featuring hand-carved floral vine reliefs and micro-pavé diamonds. Captures the romantic essence of spring in gold.',
    stars: 5,
    price: '$467.50',
    oldPrice: '$550.00',
    tag: '-15%',
    svgType: 'ring',
    color: '#8F6E30',
    specs: [
      { label: 'Metal', value: '18K Rose Gold' },
      { label: 'Diamond Weight', value: '0.40 Carats' },
      { label: 'Engraving', value: 'Floral Filigree' },
      { label: 'Warranty', value: 'Lifetime Guarantee' },
    ]
  },

  // Earrings
  {
    id: 'earring-1',
    category: 'earrings',
    brand: 'Visal Salon',
    title: 'Givenchy Crystal Drop Medium Earrings',
    description: 'Elegant dangle earrings featuring pear-shaped sapphire blue crystals suspended from a polished silver hook, bordered by white sparkling rhinestones.',
    stars: 5,
    price: '$252.00',
    oldPrice: '$280.00',
    tag: '-10%',
    svgType: 'earrings',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Gold Plated' },
      { label: 'Main Stone', value: 'Sapphire Crystal' },
      { label: 'Drop Length', value: '32 mm' },
      { label: 'Weight', value: '4.2 grams per pair' },
    ]
  },
  {
    id: 'earring-2',
    category: 'earrings',
    brand: 'Bespoke Line',
    title: 'Diamond Studded Gold Chandelier Earrings',
    description: 'Stunning drop earrings with intricate diamond-studded links cascading into a teardrop setting. An absolute statement piece for formal high-society galas.',
    stars: 4,
    price: '$272.00',
    oldPrice: '$320.00',
    tag: '-15%',
    svgType: 'earrings',
    color: '#8F6E30',
    specs: [
      { label: 'Metal', value: '18K Gold-Bronze' },
      { label: 'Stone Type', value: 'Certified Pavé Diamonds' },
      { label: 'Length', value: '45 mm' },
      { label: 'Style', value: 'Chandelier Dangle' },
    ]
  },
  {
    id: 'earring-3',
    category: 'earrings',
    brand: 'Venetian Collection',
    title: 'Roberto Coin Venetian Princess Earrings',
    description: 'A masterwork of Italian design, these earrings showcase a square floral frame crafted in 18K yellow gold, detailed with hand-twisted thread accents.',
    stars: 5,
    price: '$350.00',
    oldPrice: null,
    tag: null,
    svgType: 'earrings',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Yellow Gold' },
      { label: 'Collection', value: 'Venetian Princess' },
      { label: 'Design', value: 'Brushed Gold Thread' },
      { label: 'Origin', value: 'Handmade in Italy' },
    ]
  },
  {
    id: 'earring-4',
    category: 'earrings',
    brand: 'Classic Cut',
    title: 'Oval Dangle Leverback Gold Earrings',
    description: 'Simple yet premium leverback earrings with high-quality oval-cut crystal centers. Sits comfortably on the earlobe with a secure clip mechanism.',
    stars: 4,
    price: '$189.00',
    oldPrice: '$210.00',
    tag: '-10%',
    svgType: 'earrings',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '14K Gold' },
      { label: 'Stone', value: 'Oval Aquamarine Crystal' },
      { label: 'Clasp Type', value: 'Leverback Closure' },
      { label: 'Finish', value: 'High Polish' },
    ]
  },

  // Pendants & Necklaces
  {
    id: 'pendant-1',
    category: 'pendants',
    brand: 'Visal Salon',
    title: 'Malabar Diamond Rose Gold Pendant',
    description: 'An elegant circular pendant crafted in rose gold and inset with a sparkling diamond solitaire. Hangs gracefully from a thin, adjustable rose gold link chain.',
    stars: 5,
    price: '$171.00',
    oldPrice: '$180.00',
    tag: '-5%',
    svgType: 'pendant',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Rose Gold' },
      { label: 'Chain Length', value: '18 inches (adjustable)' },
      { label: 'Stone Weight', value: '0.20 Carats' },
      { label: 'Clarity', value: 'VVS2' },
    ]
  },
  {
    id: 'pendant-2',
    category: 'necklaces',
    brand: 'Signature Line',
    title: 'Diamond Triple Pear Pendant Necklace',
    description: 'A breathtaking necklace showing three descending pear-shaped diamond drops connected by gold links, creating a gorgeous line of sparkle along the collarbone.',
    stars: 5,
    price: '$610.00',
    oldPrice: null,
    tag: 'Best Seller',
    svgType: 'necklace',
    color: '#8F6E30',
    specs: [
      { label: 'Metal', value: '18K Solid Gold' },
      { label: 'Stone Shape', value: 'Pear Cut Diamonds' },
      { label: 'Total Carats', value: '1.50 Carats' },
      { label: 'Certification', value: 'IGI Certified' },
    ]
  },
  {
    id: 'pendant-3',
    category: 'pendants',
    brand: 'Visal Salon',
    title: 'Sapphire Halo Pendant in White Gold',
    description: 'A beautiful deep blue oval sapphire gemstone surrounded by a sparkling halo of diamonds, suspended on a polished white gold box chain.',
    stars: 5,
    price: '$369.60',
    oldPrice: '$420.00',
    tag: '-12%',
    svgType: 'pendant',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K White Gold' },
      { label: 'Main Gem', value: '0.80ct Blue Sapphire' },
      { label: 'Accents', value: '16 Round Cut Diamonds' },
      { label: 'Setting', value: 'Prong Setting' },
    ]
  },

  // Necklaces
  {
    id: 'necklace-1',
    category: 'necklaces',
    brand: 'Signature Line',
    title: 'Royal Choker Diamond Necklace',
    description: 'A spectacular choker necklace showcasing overlapping gold leaves and brilliant pavé diamonds. Designed for high fashion and bridal wear.',
    stars: 5,
    price: '$1250.00',
    oldPrice: null,
    tag: 'Exclusive',
    svgType: 'necklace',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Solid Yellow Gold' },
      { label: 'Diamond Weight', value: '4.50 Carats' },
      { label: 'Closure', value: 'Luxury Box Clasp' },
      { label: 'Collection', value: 'Royal Bridal' },
    ]
  },
  {
    id: 'necklace-2',
    category: 'necklaces',
    brand: 'Bespoke Line',
    title: 'Sleek Platinum Diamond Pendant Necklace',
    description: 'An elegant platinum chain holding a single cushion-cut diamond solitaire suspended in a secure tension setting. Pure minimalist luxury.',
    stars: 5,
    price: '$890.00',
    oldPrice: '$980.00',
    tag: '-10%',
    svgType: 'necklace',
    color: '#E5E5E5',
    specs: [
      { label: 'Metal', value: '950 Platinum' },
      { label: 'Solitaire Weight', value: '0.90 Carats' },
      { label: 'Color Grade', value: 'F (Colorless)' },
      { label: 'Clarity', value: 'IF (Internally Flawless)' },
    ]
  },

  // Bracelets
  {
    id: 'bracelet-1',
    category: 'bracelets',
    brand: 'Bespoke Line',
    title: 'Gold Diamond Encrusted Tennis Bracelet',
    description: 'A classic tennis bracelet with a single row of matching brilliant diamonds linked in a flexible 18K yellow gold band. Refined, classic, and premium.',
    stars: 5,
    price: '$790.00',
    oldPrice: null,
    tag: 'Trending',
    svgType: 'bracelet',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Gold' },
      { label: 'Length', value: '7 inches' },
      { label: 'Diamond Count', value: '48 Round Cuts' },
      { label: 'Total Carat', value: '2.40 Carats' },
    ]
  },
  {
    id: 'bracelet-2',
    category: 'bracelets',
    brand: 'Classic Cut',
    title: 'Elite Solid Gold Bangle Cuff',
    description: 'A solid gold cuff bangle featuring a brushed satin finish and double-ring borders, stamped with the Visal hallmark of authenticity.',
    stars: 4,
    price: '$450.00',
    oldPrice: '$500.00',
    tag: 'Sale',
    svgType: 'bracelet',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Solid Gold' },
      { label: 'Finish', value: 'Brushed Satin & High Polish' },
      { label: 'Weight', value: '12.5 grams' },
      { label: 'Diameter', value: '62 mm' },
    ]
  },
  {
    id: 'bracelet-3',
    category: 'bracelets',
    brand: 'Silver Heritage',
    title: 'Sterling Silver Woven Link Bracelet',
    description: 'A beautifully woven sterling silver link chain bracelet with a heavy toggle clasp. Offers a modern, tactile luxury weight on the wrist.',
    stars: 4,
    price: '$210.00',
    oldPrice: null,
    tag: null,
    svgType: 'bracelet',
    color: '#E5E5E5',
    specs: [
      { label: 'Metal', value: '925 Sterling Silver' },
      { label: 'Width', value: '6.5 mm' },
      { label: 'Clasp', value: 'Toggle Clasp' },
      { label: 'Link Type', value: 'Byzantine Woven' },
    ]
  },

  // Charms & Bangles
  {
    id: 'charm-1',
    category: 'charms',
    brand: 'Bespoke Line',
    title: 'Gold Starburst Diamond Charm',
    description: 'A diamond-set starburst charm pendant that can be added to any necklace or bracelet, detailed with custom rays of gold and a central pavé star.',
    stars: 5,
    price: '$135.00',
    oldPrice: '$150.00',
    tag: '-10%',
    svgType: 'charm',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Yellow Gold' },
      { label: 'Stone', value: '0.08 Carat Accent Diamond' },
      { label: 'Attachment', value: 'Hinged Clasp Ring' },
      { label: 'Height', value: '15 mm' },
    ]
  },
  {
    id: 'charm-2',
    category: 'charms',
    brand: 'Signature Line',
    title: 'Diamond Initial Monogram Charm',
    description: 'A customized monogram letter charm paved in diamonds and bordered in high-polished gold, personalizing your signature bracelet collection.',
    stars: 5,
    price: '$190.00',
    oldPrice: null,
    tag: 'Bespoke',
    svgType: 'charm',
    color: '#C5A059',
    specs: [
      { label: 'Metal', value: '18K Yellow Gold' },
      { label: 'Accents', value: 'Micro Pavé Diamonds' },
      { label: 'Customization', value: 'Letters A-Z Available' },
      { label: 'Clarity', value: 'VS2' },
    ]
  }
];

// Helper functions
export function getProductById(id) {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category) {
  return products.filter(p => p.category === category);
}

export function getRelatedProducts(category, currentId) {
  return products.filter(p => p.category === category && p.id !== currentId).slice(0, 4);
}
