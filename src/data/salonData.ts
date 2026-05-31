export const services = {
  hair: {
    title: "Hair Services",
    icon: "✂️",
    color: "from-pink-500 to-purple-600",
    items: [
      { name: "Hair Cut", price: "₹200", duration: "30 min", description: "Precision cuts tailored to your face shape and style", icon: "✂️" },
      { name: "Hair Styling", price: "₹500", duration: "45 min", description: "Professional styling for any occasion using premium products", icon: "💇‍♀️" },
      { name: "Hair Spa", price: "₹800", duration: "60 min", description: "Deep conditioning treatment for lustrous, healthy hair", icon: "🌿" },
      { name: "Hair Smoothening", price: "₹3000", duration: "3 hrs", description: "Long-lasting smooth and frizz-free hair treatment", icon: "✨" },
      { name: "Hair Coloring", price: "₹1500", duration: "2 hrs", description: "Global or highlight coloring with premium hair color brands", icon: "🎨" },
      { name: "Hair Extensions", price: "₹5000", duration: "3 hrs", description: "Premium quality extensions for length and volume", icon: "👑" },
    ]
  },
  skincare: {
    title: "Skin Care",
    icon: "🌸",
    color: "from-rose-400 to-pink-600",
    items: [
      { name: "Facial", price: "₹600", duration: "60 min", description: "Rejuvenating facial treatments for glowing, radiant skin", icon: "🌸" },
      { name: "Cleanup", price: "₹350", duration: "45 min", description: "Deep pore cleansing for fresh and clear skin", icon: "💦" },
      { name: "De-Tan", price: "₹400", duration: "45 min", description: "Effective tan removal for even skin tone", icon: "☀️" },
      { name: "Skin Treatment", price: "₹1200", duration: "60 min", description: "Specialized treatments for specific skin concerns", icon: "💎" },
      { name: "Bleach", price: "₹300", duration: "30 min", description: "Gentle lightening treatment for brighter complexion", icon: "⚡" },
    ]
  },
  makeup: {
    title: "Makeup Services",
    icon: "💄",
    color: "from-purple-500 to-pink-600",
    items: [
      { name: "Party Makeup", price: "₹2000", duration: "90 min", description: "Glamorous makeup for parties and special events", icon: "🎉" },
      { name: "Engagement Makeup", price: "₹5000", duration: "2 hrs", description: "Stunning makeup for your special engagement day", icon: "💍" },
      { name: "Bridal Makeup", price: "₹15000", duration: "4 hrs", description: "Complete bridal makeover for your dream wedding look", icon: "👰" },
      { name: "Reception Makeup", price: "₹8000", duration: "3 hrs", description: "Elegant and long-lasting reception night glamour", icon: "🥂" },
    ]
  },
  beauty: {
    title: "Beauty Services",
    icon: "💅",
    color: "from-amber-400 to-rose-500",
    items: [
      { name: "Eyebrow Threading", price: "₹50", duration: "15 min", description: "Perfect eyebrow shaping for a defined look", icon: "👁️" },
      { name: "Waxing", price: "₹200", duration: "30 min", description: "Smooth skin waxing with premium quality wax", icon: "✨" },
      { name: "Manicure", price: "₹400", duration: "45 min", description: "Complete nail care and beautification for hands", icon: "💅" },
      { name: "Pedicure", price: "₹500", duration: "60 min", description: "Relaxing foot care treatment with nail polish", icon: "🦶" },
      { name: "Nail Art", price: "₹300", duration: "30 min", description: "Creative and trendy nail art designs", icon: "🎨" },
      { name: "Acrylic Nails", price: "₹1200", duration: "90 min", description: "Flawless acrylic nail extensions with custom design", icon: "💎" },
    ]
  }
};

export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Bride",
    rating: 5,
    review: "Pallavi Beauty Parlor made my wedding day absolutely magical! The bridal makeup was stunning and lasted all day. I received so many compliments. Highly recommend for bridal services!",
    image: "https://images.pexels.com/photos/20695691/pexels-photo-20695691.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100",
    date: "March 2024"
  },
  {
    id: 2,
    name: "Anjali Patel",
    role: "Regular Customer",
    rating: 5,
    review: "I've been coming here for 2 years now. The hair spa treatment is exceptional! My hair feels so healthy and lustrous after every session. The staff is very professional and caring.",
    image: "https://images.pexels.com/photos/3985316/pexels-photo-3985316.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100",
    date: "February 2024"
  },
  {
    id: 3,
    name: "Meera Gupta",
    role: "Party Client",
    rating: 5,
    review: "Got my party makeup done here for my friend's reception. The makeup artist is incredibly talented and understood exactly what I wanted. Will definitely come back!",
    image: "https://images.pexels.com/photos/6810869/pexels-photo-6810869.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100",
    date: "January 2024"
  },
  {
    id: 4,
    name: "Sunita Verma",
    role: "Loyal Customer",
    rating: 5,
    review: "The facial treatments here are absolutely divine! My skin has never looked better. Clean, hygienic environment and the staff is so warm and welcoming. Best parlor in the city!",
    image: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100",
    date: "December 2023"
  },
  {
    id: 5,
    name: "Kavita Singh",
    role: "Engagement Client",
    rating: 5,
    review: "My engagement makeup was absolutely perfect! Pallavi ji has magic in her hands. The look was exactly what I dreamed of. The nail art was also gorgeous. 10/10 experience!",
    image: "https://images.pexels.com/photos/12959296/pexels-photo-12959296.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100",
    date: "November 2023"
  },
  {
    id: 6,
    name: "Deepika Nair",
    role: "Regular Customer",
    rating: 4,
    review: "Excellent services! The hair coloring turned out beautifully. The team is skilled and uses quality products. Very satisfied with the results and will definitely return.",
    image: "https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100",
    date: "October 2023"
  }
];

export const specialOffers = [
  {
    id: 1,
    title: "Bridal Bliss Package",
    subtitle: "Complete Wedding Makeover",
    price: "₹25,000",
    originalPrice: "₹35,000",
    discount: "29% OFF",
    features: [
      "Pre-bridal skincare treatments (3 sessions)",
      "Bridal Makeup + Hairstyling",
      "Mehendi appointment coordination",
      "Engagement makeup",
      "Reception makeup",
      "Hair spa treatment",
      "Manicure & Pedicure",
      "Complimentary trial makeup"
    ],
    color: "from-pink-600 to-purple-700",
    icon: "👰",
    badge: "Most Popular"
  },
  {
    id: 2,
    title: "Festival Glow Package",
    subtitle: "Celebrate in Style",
    price: "₹3,500",
    originalPrice: "₹5,000",
    discount: "30% OFF",
    features: [
      "Party Makeup",
      "Hair Styling",
      "Facial Treatment",
      "Eyebrow Threading",
      "Manicure",
      "Complimentary Lip Color"
    ],
    color: "from-amber-500 to-rose-600",
    icon: "🎉",
    badge: "Limited Time"
  },
  {
    id: 3,
    title: "Monthly Membership",
    subtitle: "Premium Beauty Club",
    price: "₹2,000/mo",
    originalPrice: "₹4,000/mo",
    discount: "50% OFF",
    features: [
      "2x Facial treatments",
      "4x Hair treatments",
      "Unlimited threading",
      "2x Manicure + Pedicure",
      "10% off on all services",
      "Priority booking",
      "Free hair consultation",
      "Birthday special discount"
    ],
    color: "from-purple-600 to-indigo-700",
    icon: "💎",
    badge: "Best Value"
  },
  {
    id: 4,
    title: "Seasonal Beauty Reset",
    subtitle: "Refresh Your Look",
    price: "₹1,800",
    originalPrice: "₹2,800",
    discount: "36% OFF",
    features: [
      "Deep Cleansing Facial",
      "De-Tan Treatment",
      "Hair Spa",
      "Eyebrow Shaping",
      "Hand & Foot Massage",
      "Complimentary Nail Paint"
    ],
    color: "from-rose-500 to-pink-700",
    icon: "🌺",
    badge: "New Season"
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "https://images.pexels.com/photos/28941551/pexels-photo-28941551.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Bridal",
    title: "Bridal Elegance"
  },
  {
    id: 2,
    url: "https://images.pexels.com/photos/36102603/pexels-photo-36102603.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Bridal",
    title: "Traditional Bride"
  },
  {
    id: 3,
    url: "https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Hair",
    title: "Hair Transformation"
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/3993320/pexels-photo-3993320.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Hair",
    title: "Hair Coloring"
  },
  {
    id: 5,
    url: "https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Skin",
    title: "Facial Treatment"
  },
  {
    id: 6,
    url: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Skin",
    title: "Skin Glow Treatment"
  },
  {
    id: 7,
    url: "https://images.pexels.com/photos/17056220/pexels-photo-17056220.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Nails",
    title: "Pedicure Session"
  },
  {
    id: 8,
    url: "https://images.pexels.com/photos/6435273/pexels-photo-6435273.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Bridal",
    title: "Bridal Preparation"
  },
  {
    id: 9,
    url: "https://images.pexels.com/photos/20695691/pexels-photo-20695691.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Bridal",
    title: "Bridal Portrait"
  },
  {
    id: 10,
    url: "https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Salon",
    title: "Our Beautiful Salon"
  },
  {
    id: 11,
    url: "https://images.pexels.com/photos/3065208/pexels-photo-3065208.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Hair",
    title: "Elegant Hairstyle"
  },
  {
    id: 12,
    url: "https://images.pexels.com/photos/35844822/pexels-photo-35844822.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "Salon",
    title: "Salon Interior"
  }
];

export const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM",
  "07:00 PM", "07:30 PM"
];

export const allServices = [
  "Hair Cut", "Hair Styling", "Hair Spa", "Hair Smoothening", "Hair Coloring", "Hair Extensions",
  "Facial", "Cleanup", "De-Tan", "Skin Treatment", "Bleach",
  "Party Makeup", "Engagement Makeup", "Bridal Makeup", "Reception Makeup",
  "Eyebrow Threading", "Waxing", "Manicure", "Pedicure", "Nail Art", "Acrylic Nails"
];
