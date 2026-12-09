/* Shared catalog for the Porto Shop 1 clone. */
window.PORTO_PRODUCTS = [
  {
    id: 'new-balance-fresh-foam',
    title: 'New Balance Fresh Foam',
    category: 'Cloth, Watches',
    tags: ['cloth', 'watches', 'shoes'],
    price: 199,
    priceMax: 399,
    priceHTML: '$199.00 &ndash; $399.00',
    rating: 5,
    reviews: 1,
    badge: 'Hot',
    related: ['beach-force-sunglasses', 'mens-showtheway-shoes', 'panelled-lace-up-sneakers', 'sky-blue-women-suits'],
    image: 'assets/img/p4-1.jpg',
    imageHover: 'assets/img/p4-2.jpg',
    gallery: ['assets/img/p4-1.jpg', 'assets/img/p4-2.jpg', 'assets/img/p4-3.jpg', 'assets/img/p4-4.jpg'],
    sku: 'PT0007',
    colors: [
      { name: 'Black', hex: '#222529' },
      { name: 'Blue', hex: '#0088cc' },
      { name: 'Red', hex: '#ab6e6e' }
    ],
    sizes: ['XL', 'LG', 'MD'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, nostrud ipsum consectetur sed do, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat.'
  },
  {
    id: 'womens-jumper',
    title: 'Women’s Jumper',
    category: 'Dress, Trousers',
    tags: ['dress', 'cloth'],
    price: 88,
    priceMax: 199,
    priceHTML: '$88.00 &ndash; $199.00',
    rating: 4,
    reviews: 2,
    badge: 'Hot',
    image: 'assets/img/p14-1.jpg',
    imageHover: 'assets/img/p14-2.jpg',
    gallery: ['assets/img/p14-1.jpg', 'assets/img/p14-2.jpg'],
    sku: 'PT0014',
    colors: [
      { name: 'Black', hex: '#222529' },
      { name: 'Beige', hex: '#d8c3a5' },
      { name: 'Grey', hex: '#8f9498' }
    ],
    sizes: ['XS', 'SM', 'MD', 'LG', 'XL'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'leather-women-tote-bag',
    title: 'Leather women Tote Bag',
    category: 'Bags, Accessories',
    tags: ['bags', 'accessories'],
    price: 88,
    priceMax: 99,
    priceHTML: '$88.00 &ndash; $99.00',
    rating: 5,
    reviews: 1,
    badge: 'Hot',
    image: 'assets/img/p3-1.jpg',
    imageHover: 'assets/img/p3-2.jpg',
    gallery: ['assets/img/p3-1.jpg', 'assets/img/p3-2.jpg'],
    sku: 'PT0003',
    colors: [
      { name: 'White', hex: '#f5f5f5' },
      { name: 'Camel', hex: '#b9855c' },
      { name: 'Black', hex: '#222529' }
    ],
    sizes: ['One Size'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'sky-blue-women-suits',
    title: 'Sky Blue Women Suits',
    category: 'Dress, Cloth',
    tags: ['dress', 'cloth'],
    price: 88,
    priceMax: 99,
    priceHTML: '$88.00 &ndash; $99.00',
    rating: 4,
    reviews: 1,
    badge: 'Hot',
    image: 'assets/img/p11-1.jpg',
    imageHover: 'assets/img/p11-2.jpg',
    gallery: ['assets/img/p11-1.jpg', 'assets/img/p11-2.jpg'],
    sku: 'PT0011',
    colors: [
      { name: 'Green', hex: '#2f7d4f' },
      { name: 'Blue', hex: '#4f7ca8' },
      { name: 'Black', hex: '#222529' }
    ],
    sizes: ['SM', 'MD', 'LG'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'beach-force-sunglasses',
    title: 'Beach Force Sunglasses',
    category: 'Accessories, Sunglasses',
    tags: ['accessories'],
    price: 299,
    priceMax: 299,
    priceHTML: '$299.00',
    rating: 5,
    reviews: 1,
    badge: '',
    image: 'assets/img/p8-1.jpg',
    imageHover: 'assets/img/p8-2.jpg',
    gallery: ['assets/img/p8-1.jpg', 'assets/img/p8-2.jpg'],
    sku: 'PT0008',
    colors: [
      { name: 'Black', hex: '#222529' },
      { name: 'Tortoise', hex: '#8a5a3b' }
    ],
    sizes: ['One Size'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'mens-showtheway-shoes',
    title: "Men's Showtheway Shoes",
    category: 'Cloth, Shoes',
    tags: ['cloth', 'shoes'],
    price: 55,
    priceMax: 55,
    priceHTML: '$55.00',
    rating: 4,
    reviews: 3,
    badge: '',
    image: 'assets/img/p5-1.jpg',
    imageHover: 'assets/img/p5-2.jpg',
    gallery: ['assets/img/p5-1.jpg', 'assets/img/p5-2.jpg'],
    sku: 'PT0005',
    colors: [
      { name: 'Black', hex: '#222529' },
      { name: 'Blue', hex: '#0088cc' }
    ],
    sizes: ['40', '41', '42', '43'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'batwing-sleeve-romper',
    title: 'Batwing Sleeve Romper',
    category: 'Dress, Cloth',
    tags: ['dress', 'cloth'],
    price: 259,
    oldPrice: 299,
    priceMax: 259,
    priceHTML: '<del>$299.00</del> $259.00',
    rating: 0,
    reviews: 0,
    badge: '',
    image: 'assets/img/p12-1.jpg',
    imageHover: 'assets/img/p12-2.jpg',
    gallery: ['assets/img/p12-1.jpg', 'assets/img/p12-2.jpg'],
    sku: 'PT0012',
    colors: [
      { name: 'Cream', hex: '#e9ded0' },
      { name: 'Black', hex: '#222529' }
    ],
    sizes: ['XS', 'SM', 'MD', 'LG'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'mens-shoulder-bags',
    title: "Men's Shoulder Bags",
    category: 'Bags, Accessories',
    tags: ['bags', 'accessories'],
    price: 299,
    priceMax: 299,
    priceHTML: '$299.00',
    rating: 4,
    reviews: 2,
    badge: '',
    image: 'assets/img/p2-1.jpg',
    imageHover: 'assets/img/p2-2.jpg',
    gallery: ['assets/img/p2-1.jpg', 'assets/img/p2-2.jpg'],
    sku: 'PT0002',
    colors: [
      { name: 'Black', hex: '#222529' },
      { name: 'Brown', hex: '#7a4a2d' }
    ],
    sizes: ['One Size'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'panelled-lace-up-sneakers',
    title: 'Panelled Lace-Up Sneakers',
    category: 'Cloth, Shoes',
    tags: ['cloth', 'shoes'],
    price: 101,
    priceMax: 111,
    priceHTML: '$101.00 &ndash; $111.00',
    rating: 4,
    reviews: 2,
    badge: '',
    image: 'assets/img/p6-1.jpg',
    imageHover: 'assets/img/p6-2.jpg',
    gallery: ['assets/img/p6-1.jpg', 'assets/img/p6-2.jpg'],
    sku: 'PT0006',
    colors: [
      { name: 'White', hex: '#f2f2f2' },
      { name: 'Black', hex: '#222529' }
    ],
    sizes: ['39', '40', '41', '42', '43', '44'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    id: 'sneakers-converse',
    title: 'Sneakers CONVERSE',
    category: 'Cloth, Shoes',
    tags: ['cloth', 'shoes'],
    price: 118,
    priceMax: 188,
    priceHTML: '$118.00 &ndash; $188.00',
    rating: 4,
    reviews: 1,
    badge: '',
    image: 'assets/img/p7-1.jpg',
    imageHover: 'assets/img/p7-2.jpg',
    gallery: ['assets/img/p7-1.jpg', 'assets/img/p7-2.jpg'],
    sku: 'PT0009',
    colors: [
      { name: 'White', hex: '#f2f2f2' },
      { name: 'Blue', hex: '#5b7fa3' }
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    short: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  }
];

window.PORTO_PRODUCTS_BY_ID = window.PORTO_PRODUCTS.reduce(function (map, product) {
  map[product.id] = product;
  return map;
}, {});
