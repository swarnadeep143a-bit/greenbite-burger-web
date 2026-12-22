import burger1 from '../assets/burger-1.png';
import burger2 from '../assets/burger-2.png';
import burger3 from '../assets/burger-3.png';
import burger4 from '../assets/burger-4.png';

export const HOT_ITEMS = [
  {
    id: 'smoky-truffle-melt',
    name: 'Smoky Truffle Melt',
    price: 249,
    image: burger1,
    calories: '480 kcal',
    tag: 'Bestseller',
    description:
      'Char-grilled plant patty glazed with black truffle aioli, aged cheddar, vine tomato, and crisp butter lettuce on a toasted sesame brioche.',
  },
  {
    id: 'fiery-crunch-stack',
    name: 'Fiery Crunch Stack',
    price: 279,
    image: burger2,
    calories: '520 kcal',
    tag: 'Spicy Hit',
    description:
      'Golden spiced crisp patty layered with pepper-jack melt, pickled jalapeños, crunchy greens, and smoky chili mayo.',
  },
  {
    id: 'avocado-herb-smash',
    name: 'Avocado Herb Smash',
    price: 259,
    image: burger3,
    calories: '440 kcal',
    tag: 'Fresh Pick',
    description:
      'Double seared herb patties topped with Hass avocado slices, wild arugula, melted cheddar, and garden basil dressing.',
  },
  {
    id: 'double-briar-brioche',
    name: 'Double Briar Brioche',
    price: 319,
    image: burger4,
    calories: '590 kcal',
    tag: 'Chef Special',
    description:
      'Double flame-seared patties stacked with crispy golden onion rings, double cheddar melt, and house hickory BBQ glaze.',
  },
  {
    id: 'maple-chipotle-crunch',
    name: 'Maple Chipotle Crunch',
    price: 269,
    image: burger2,
    calories: '495 kcal',
    tag: 'Limited',
    description:
      'Crispy garden fillet brushed in sweet maple chipotle glaze with sharp cheddar, charred scallions, and iceberg slaw.',
  },
  {
    id: 'harvest-pesto-melt',
    name: 'Harvest Pesto Melt',
    price: 289,
    image: burger3,
    calories: '460 kcal',
    tag: 'Organic',
    description:
      'Herb-roasted plant patty paired with walnut basil pesto, heirloom tomato, melted gouda, and crisp baby greens.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    id: 'choose',
    title: 'Choose Your Meals',
    description:
      'Browse handcrafted plant-based burgers, crispy sides, and fresh house sauces made daily.',
    icon: 'utensils',
  },
  {
    id: 'track',
    title: 'Track Order',
    description:
      'Follow every stage from hot grill to dispatch with live kitchen prep and rider updates.',
    icon: 'truck',
  },
  {
    id: 'collect',
    title: 'Collect Order',
    description:
      'Receive your eco-packaged meal piping hot at your doorstep or nearest GreenBite counter.',
    icon: 'package',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'Every bite tastes genuinely flame-grilled and fresh. The Smoky Truffle Melt won over our entire studio team on Friday lunch.',
    name: 'Aarav Mehta',
    role: 'Founder, Studio Kora',
    rating: 4.5,
  },
  {
    id: 2,
    quote:
      'Fastest eco-friendly delivery in town, and the Avocado Herb Smash still arrives crisp, warm, and bursting with flavor every single time.',
    name: 'Naina Kapoor',
    role: 'Design Lead, Mintleaf',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'Finally a plant-forward burger kitchen that nails char texture, bold sauces, and zero-waste packaging without compromise.',
    name: 'Rohan Kulkarni',
    role: 'Product Director, CraftGrid',
    rating: 4.5,
  },
  {
    id: 4,
    quote:
      'Our go-to spot for client workshops. The Double Briar Brioche converts even die-hard classic burger fans on the first bite.',
    name: 'Meera Sen',
    role: 'Creative Producer, Verve Labs',
    rating: 5,
  },
];
