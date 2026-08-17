export interface TrainingItem {
  number: string;
  title: string;
  description: string;
  image: string;
}

export const trainingItems: TrainingItem[] = [
  {
    number: '01',
    title: 'STRENGTH',
    description: 'Build raw power with progressive overload and compound movements.',
    image: 'https://images.pexels.com/photos/116077/pexels-photo-116077.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    number: '02',
    title: 'FREE WEIGHTS',
    description: 'Dumbbells, barbells, and plates for unrestricted, functional strength.',
    image: 'https://images.pexels.com/photos/4753885/pexels-photo-4753885.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    number: '03',
    title: 'CARDIO',
    description: 'Treadmills and cardio machines to push your endurance and conditioning.',
    image: 'https://images.pexels.com/photos/5327557/pexels-photo-5327557.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    number: '04',
    title: 'MACHINE TRAINING',
    description: 'Targeted isolation work using modern, well-maintained resistance machines.',
    image: 'https://images.pexels.com/photos/17706037/pexels-photo-17706037.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    number: '05',
    title: 'FUNCTIONAL TRAINING',
    description: 'Ropes, racks, and open space for movement-based, real-world fitness.',
    image: 'https://images.pexels.com/photos/6388373/pexels-photo-6388373.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  {
    number: '06',
    title: 'GENERAL FITNESS',
    description: 'Everything you need for a consistent, well-rounded training routine.',
    image: 'https://images.pexels.com/photos/7031705/pexels-photo-7031705.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
];
