export const FOOD_CATEGORIES = [
  {
    id: 'biryani',
    name: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80',
    tagline: 'Aromatic & Rich'
  },
  {
    id: 'pizza',
    name: 'Pizzas',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&auto=format&fit=crop&q=80',
    tagline: 'Cheesy & Crisp'
  },
  {
    id: 'burger',
    name: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&auto=format&fit=crop&q=80',
    tagline: 'Juicy & Loaded'
  },
  {
    id: 'chinese',
    name: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&auto=format&fit=crop&q=80',
    tagline: 'Noodles & Wok'
  },
  {
    id: 'rolls',
    name: 'Rolls & Wraps',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&auto=format&fit=crop&q=80',
    tagline: 'Quick Bites'
  },
  {
    id: 'dessert',
    name: 'Desserts',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&auto=format&fit=crop&q=80',
    tagline: 'Sweet Indulgence'
  },
  {
    id: 'healthy',
    name: 'Healthy Bowls',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&auto=format&fit=crop&q=80',
    tagline: 'Fresh & Green'
  },
  {
    id: 'south-indian',
    name: 'South Indian',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=300&auto=format&fit=crop&q=80',
    tagline: 'Crispy Dosa & Idli'
  },
  {
    id: 'north-indian',
    name: 'North Indian',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=80',
    tagline: 'Curries & Naan'
  }
];

export const SPECIAL_OFFERS = [
  {
    id: 1,
    code: 'CRAVE50',
    discount: '50% OFF',
    maxDiscount: 100,
    minOrder: 199,
    description: 'Use code CRAVE50 for 50% discount up to ₹100 on your meal',
    bgGradient: 'from-orange-600 to-amber-600'
  },
  {
    id: 2,
    code: 'DASHFREE',
    discount: 'FREE DELIVERY',
    maxDiscount: 45,
    minOrder: 249,
    description: 'Zero delivery fee on orders above ₹249 across all partner hubs',
    bgGradient: 'from-emerald-600 to-teal-700'
  },
  {
    id: 3,
    code: 'FLAT100',
    discount: 'FLAT ₹100 OFF',
    maxDiscount: 100,
    minOrder: 399,
    description: 'Flat ₹100 discount on family and group meals',
    bgGradient: 'from-purple-600 to-indigo-700'
  },
  {
    id: 4,
    code: 'GOURMET30',
    discount: '30% OFF',
    maxDiscount: 150,
    minOrder: 499,
    description: 'Special weekend feast discount on premium restaurants',
    bgGradient: 'from-rose-600 to-pink-700'
  }
];

export const INITIAL_RESTAURANTS = [
  {
    id: 1,
    name: 'The Royal Biryani & Kebab Co.',
    address: '100 Ft Road, Indiranagar, Bengaluru',
    phone: '+91 98765 43210',
    isOpen: true,
    rating: 4.6,
    ratingCount: '1.2K+',
    deliveryTime: '25-30 mins',
    distance: '2.4 km',
    costForTwo: 450,
    cuisines: ['Biryani', 'Mughlai', 'North Indian', 'Kebabs'],
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    discountTag: '50% OFF up to ₹100',
    isPureVeg: false,
    categories: ['Biryani Special', 'Starters & Kebabs', 'Curries & Breads', 'Desserts', 'Beverages'],
    menu: [
      {
        id: 101,
        name: 'Hyderabadi Dum Chicken Biryani',
        description: 'Authentic dum cooked basmati rice with succulent chicken pieces, slow cooked with royal spices and saffron. Served with mirchi ka salan and raita.',
        price: 320,
        isVeg: false,
        rating: 4.8,
        ratingCount: 520,
        inStock: true,
        category: 'Biryani Special',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 102,
        name: 'Shahi Lucknowi Mutton Biryani',
        description: 'Tender lamb chunks marinated overnight in yoghurt and rose water, layered with long grain basmati rice.',
        price: 440,
        isVeg: false,
        rating: 4.9,
        ratingCount: 310,
        inStock: true,
        category: 'Biryani Special',
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 103,
        name: 'Paneer Tikka Dum Biryani',
        description: 'Marinated cottage cheese cubes grilled in tandoor and layered with saffron-infused basmati rice.',
        price: 280,
        isVeg: true,
        rating: 4.5,
        ratingCount: 180,
        inStock: true,
        category: 'Biryani Special',
        image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      },
      {
        id: 104,
        name: 'Galouti Kebab Melt (4 Pcs)',
        description: 'Mouth-melting smoked kebabs infused with 24 secret Awadhi spices, served on mini sheermaal breads.',
        price: 350,
        isVeg: false,
        rating: 4.7,
        ratingCount: 220,
        inStock: true,
        category: 'Starters & Kebabs',
        image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 105,
        name: 'Butter Naan Basket (2 Pcs)',
        description: 'Clay oven baked fluffy bread brushed with generous dollop of dairy butter.',
        price: 80,
        isVeg: true,
        rating: 4.4,
        ratingCount: 140,
        inStock: true,
        category: 'Curries & Breads',
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      },
      {
        id: 106,
        name: 'Shahi Tukda with Rabri',
        description: 'Crispy fried bread soaked in saffron cardamom syrup, topped with thickened rich rabri and pistachios.',
        price: 150,
        isVeg: true,
        rating: 4.9,
        ratingCount: 410,
        inStock: true,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      }
    ]
  },
  {
    id: 2,
    name: 'Pizza Paradiso Artisan Pizzeria',
    address: 'Koramangala 5th Block, Bengaluru',
    phone: '+91 98451 12345',
    isOpen: true,
    rating: 4.7,
    ratingCount: '2.5K+',
    deliveryTime: '20-25 mins',
    distance: '1.8 km',
    costForTwo: 600,
    cuisines: ['Pizzas', 'Italian', 'Pasta', 'Garlic Breads'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
    discountTag: 'FLAT ₹100 OFF',
    isPureVeg: false,
    categories: ['Wood-Fired Pizzas', 'Appetizers & Sides', 'Artisan Pastas', 'Beverages & Shakes'],
    menu: [
      {
        id: 201,
        name: 'Classic Margherita Classico',
        description: 'San Marzano tomato sauce, fresh buffalo mozzarella, fresh sweet basil leaves, and cold-pressed extra virgin olive oil.',
        price: 360,
        isVeg: true,
        rating: 4.8,
        ratingCount: 650,
        inStock: true,
        category: 'Wood-Fired Pizzas',
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 202,
        name: 'Smoked Pepperoni Diablo',
        description: 'Loaded with Italian pork pepperoni, spicy jalapenos, hot honey drizzle, and mozzarella on hand-stretched crust.',
        price: 520,
        isVeg: false,
        rating: 4.9,
        ratingCount: 890,
        inStock: true,
        category: 'Wood-Fired Pizzas',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 203,
        name: 'Truffle Mushroom & Caramelized Onion',
        description: 'Wild forest button & shiitake mushrooms, white truffle oil, mozzarella, and thyme.',
        price: 480,
        isVeg: true,
        rating: 4.7,
        ratingCount: 320,
        inStock: true,
        category: 'Wood-Fired Pizzas',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      },
      {
        id: 204,
        name: 'Cheesy Stuffed Garlic Bread',
        description: 'Freshly baked pull-apart bread stuffed with garlic herb butter, corn, and gooey mozzarella.',
        price: 180,
        isVeg: true,
        rating: 4.6,
        ratingCount: 480,
        inStock: true,
        category: 'Appetizers & Sides',
        image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 205,
        name: 'Creamy Penne Alfredo Chicken',
        description: 'Penne pasta tossed in garlic parmesan white sauce with grilled herb chicken and parsley.',
        price: 390,
        isVeg: false,
        rating: 4.5,
        ratingCount: 210,
        inStock: true,
        category: 'Artisan Pastas',
        image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      }
    ]
  },
  {
    id: 3,
    name: 'Burger Bistro & Shake Yard',
    address: 'CMH Road, Indiranagar, Bengaluru',
    phone: '+91 97412 88990',
    isOpen: true,
    rating: 4.5,
    ratingCount: '980+',
    deliveryTime: '20-30 mins',
    distance: '3.1 km',
    costForTwo: 400,
    cuisines: ['Burgers', 'American', 'Fries', 'Beverages'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    discountTag: '30% OFF on Combos',
    isPureVeg: false,
    categories: ['Gourmet Burgers', 'Crispy Fries & Dips', 'Thick Milkshakes'],
    menu: [
      {
        id: 301,
        name: 'The Big Boss Double Cheeseburger',
        description: 'Two smashed tender patties, double cheddar cheese, caramelized onions, gherkins, and house secret sauce in toasted brioche bun.',
        price: 340,
        isVeg: false,
        rating: 4.8,
        ratingCount: 450,
        inStock: true,
        category: 'Gourmet Burgers',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 302,
        name: 'Crispy Peri Peri Paneer Crunch',
        description: 'Golden fried herb crust cottage cheese steak, tangy slaw, peri peri dusting, chipotle mayo.',
        price: 260,
        isVeg: true,
        rating: 4.4,
        ratingCount: 290,
        inStock: true,
        category: 'Gourmet Burgers',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      },
      {
        id: 303,
        name: 'Cajun Spiced Loaded Fries',
        description: 'Crispy skin-on french fries tossed in smoky cajun mix, topped with melted jalapeno cheese sauce and bacon bits.',
        price: 190,
        isVeg: false,
        rating: 4.6,
        ratingCount: 380,
        inStock: true,
        category: 'Crispy Fries & Dips',
        image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 304,
        name: 'Belgian Dark Chocolate Mudshake',
        description: 'Thick, creamy blend of 70% dark Belgian cocoa, vanilla ice cream, and brownie crumble.',
        price: 210,
        isVeg: true,
        rating: 4.9,
        ratingCount: 520,
        inStock: true,
        category: 'Thick Milkshakes',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      }
    ]
  },
  {
    id: 4,
    name: 'Wok & Roll Pan Asian Kitchen',
    address: 'Church Street, Brigade Road, Bengaluru',
    phone: '+91 99010 33445',
    isOpen: true,
    rating: 4.6,
    ratingCount: '1.8K+',
    deliveryTime: '25-35 mins',
    distance: '4.2 km',
    costForTwo: 550,
    cuisines: ['Chinese', 'Pan-Asian', 'Dim Sum', 'Thai'],
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=80',
    discountTag: 'FREE DUMPLINGS',
    isPureVeg: false,
    categories: ['Steamed Dim Sums', 'Wok Tossed Noodles & Rice', 'Main Course Gravies'],
    menu: [
      {
        id: 401,
        name: 'Schezwan Chilli Garlic Noodles',
        description: 'Wok tossed hand-pulled noodles with scallions, crunchy bell peppers, and fiery homemade Schezwan sauce.',
        price: 240,
        isVeg: true,
        rating: 4.7,
        ratingCount: 390,
        inStock: true,
        category: 'Wok Tossed Noodles & Rice',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 402,
        name: 'Crystal Steamed Chicken Dim Sums (6 Pcs)',
        description: 'Translucent steamed wrappers filled with minced lemongrass chicken and ginger, served with chilli dip.',
        price: 290,
        isVeg: false,
        rating: 4.8,
        ratingCount: 410,
        inStock: true,
        category: 'Steamed Dim Sums',
        image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 403,
        name: 'Kung Pao Chicken Gravy with Peanuts',
        description: 'Diced chicken wok tossed in sweet, sour, and spicy sauce with toasted peanuts, dried red chillies, and bell peppers.',
        price: 360,
        isVeg: false,
        rating: 4.6,
        ratingCount: 270,
        inStock: true,
        category: 'Main Course Gravies',
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      }
    ]
  },
  {
    id: 5,
    name: 'Green Soul Healthy Bowls & Salads',
    address: 'HSR Layout Sector 3, Bengaluru',
    phone: '+91 91234 56789',
    isOpen: true,
    rating: 4.8,
    ratingCount: '740+',
    deliveryTime: '20-25 mins',
    distance: '3.0 km',
    costForTwo: 500,
    cuisines: ['Healthy', 'Salads', 'Keto', 'Smoothie Bowls'],
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80',
    discountTag: '20% OFF Healthy Eats',
    isPureVeg: true,
    categories: ['Nutri Bowls', 'Super Salads', 'Cold-Pressed Juices'],
    menu: [
      {
        id: 501,
        name: 'Mediterranean Quinoa & Avocado Bowl',
        description: 'Tri-color organic quinoa, fresh Hass avocado, Greek feta cheese, cherry tomatoes, kalamata olives, lemon herb dressing.',
        price: 380,
        isVeg: true,
        rating: 4.9,
        ratingCount: 280,
        inStock: true,
        category: 'Nutri Bowls',
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 502,
        name: 'Acai Berry Energy Booster Bowl',
        description: 'Organic acai pureed with banana and almond milk, topped with chia seeds, granola, fresh berries, and honey drizzle.',
        price: 320,
        isVeg: true,
        rating: 4.7,
        ratingCount: 190,
        inStock: true,
        category: 'Nutri Bowls',
        image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&auto=format&fit=crop&q=80',
        bestseller: false
      }
    ]
  },
  {
    id: 6,
    name: 'Dakshin Heritage Tiffin & Filter Coffee',
    address: 'Malleswaram 8th Cross, Bengaluru',
    phone: '+91 99887 66554',
    isOpen: true,
    rating: 4.7,
    ratingCount: '3.4K+',
    deliveryTime: '15-20 mins',
    distance: '1.5 km',
    costForTwo: 250,
    cuisines: ['South Indian', 'Breakfast', 'Filter Coffee'],
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=800&auto=format&fit=crop&q=80',
    discountTag: 'FASTEST DELIVERY',
    isPureVeg: true,
    categories: ['Crispy Dosas', 'Steamed Tiffin', 'Beverages'],
    menu: [
      {
        id: 601,
        name: 'Ghee Roast Masala Dosa',
        description: 'Crispy golden crepe roasted in pure cow ghee, spread with spicy red chutney and stuffed with spiced potato masala.',
        price: 130,
        isVeg: true,
        rating: 4.9,
        ratingCount: 1420,
        inStock: true,
        category: 'Crispy Dosas',
        image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 602,
        name: 'Steamed Button Ghee Idli (14 Pcs)',
        description: 'Bite-sized soft idlis soaked in piping hot sambar, topped with melted pure ghee and gunpowder podi.',
        price: 110,
        isVeg: true,
        rating: 4.8,
        ratingCount: 980,
        inStock: true,
        category: 'Steamed Tiffin',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      },
      {
        id: 603,
        name: 'Authentic Degree Filter Kaapi',
        description: 'Freshly decocted chicory blend brewed with frothy whole milk, served in traditional brass dabarah.',
        price: 55,
        isVeg: true,
        rating: 4.9,
        ratingCount: 840,
        inStock: true,
        category: 'Beverages',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80',
        bestseller: true
      }
    ]
  }
];

export const DEMO_USERS = {
  customer: {
    username: 'john_customer',
    password: 'password123',
    role: 'ROLE_CUSTOMER',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 98765 43210',
    address: 'Flat 402, Green Glen Layout, Bellandur, Bengaluru - 560103'
  },
  restaurant: {
    username: 'biryani_partner',
    password: 'password123',
    role: 'ROLE_RESTAURANT',
    name: 'The Royal Biryani Manager',
    restaurantId: 1,
    email: 'partner@royalbiryani.com',
    phone: '+91 98765 11223'
  }
};

export const CITIES = [
  'Bengaluru, Indiranagar',
  'Bengaluru, Koramangala',
  'Bengaluru, HSR Layout',
  'Bengaluru, Whitefield',
  'Mumbai, Bandra West',
  'Delhi, Connaught Place',
  'Hyderabad, Hitec City',
  'Pune, Koregaon Park',
  'Chennai, Anna Nagar'
];
