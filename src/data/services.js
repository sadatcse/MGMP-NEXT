// Text content for the club's services. Visuals (icons, images, videos) live in
// src/views/Services.jsx and are matched by `id`.
// Also used by JSON-LD, llms.txt, Markdown pages and agent tools.

export const services = [
  {
    id: 'inbody',
    title: 'InBody Composition Test',
    description:
      'Track your fitness transformation with medical-grade precision. Our advanced InBody scanner measures body fat percentage, skeletal muscle mass, visceral fat level, segmental lean mass, and basal metabolic rate (BMR) to optimize your training.',
    pricing: [
      { label: 'On Admission', price: 'FREE', amount: 0, highlight: true },
      { label: 'Regular Member Test', price: '1,000 BDT', amount: 1000 },
      { label: 'Without Membership', price: '2,000 BDT', amount: 2000 },
    ],
  },
  {
    id: 'nutrition',
    title: 'Nutrition Service',
    description:
      'Get personalized nutrition advice and meal plans from our certified nutritionists to complement your fitness regime.',
  },
  {
    id: 'free-weights',
    title: 'Large Free Weight Center',
    description:
      'Unlock your inner strength in our state-of-the-art free weight center! Work with our staff to find the right program to power your results.',
  },
  {
    id: 'cardio',
    title: 'Huge Cardio Center',
    description:
      'Are you all about your daily treadmill sprints or looking to wind down on an elliptical? Whatever your favorite machine is, we are here to help you get moving with the best cardio equipment.',
  },
  {
    id: 'group-classes',
    title: 'Group Exercise Classes',
    description:
      'As part of our commitment to being the best FIT for your family, Multigym premium offers a variety of classes at our fitness clubs. Our group fitness classes are fun, cutting-edge, and driven by community.',
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    description:
      'Meet your goals with private personal training and Ignite group fitness. Our passionate and skilled personal trainers will customize a fitness program based on your needs.',
  },
  {
    id: 'parking',
    title: 'Parking Space',
    description:
      'Convenient and ample parking space for all our members. Easy access ensures that you can get to your workout without any hassle.',
  },
  {
    id: 'locker',
    title: 'Personal Locker Service',
    description:
      'Keep your belongings safe and secure with our personal locker service. Enjoy peace of mind while you work out.',
  },
];
