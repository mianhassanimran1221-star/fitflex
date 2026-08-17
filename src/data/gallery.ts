export interface GalleryItem {
  id: number;
  branchId: 'valencia' | 'lake-city' | 'shared';
  category: 'interior' | 'equipment' | 'training';
  image: string;
  alt: string;
  span?: 'wide' | 'tall' | 'normal';
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    branchId: 'valencia',
    category: 'interior',
    image: 'https://images.pexels.com/photos/6388373/pexels-photo-6388373.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'FlexFit Gym Valencia moody interior with pull-up bars and ropes',
    span: 'wide',
  },
  {
    id: 2,
    branchId: 'valencia',
    category: 'equipment',
    image: 'https://images.pexels.com/photos/4753885/pexels-photo-4753885.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Rack of dumbbells in dimly lit FlexFit Gym',
    span: 'tall',
  },
  {
    id: 3,
    branchId: 'lake-city',
    category: 'training',
    image: 'https://images.pexels.com/photos/19132573/pexels-photo-19132573.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Athlete preparing to lift a barbell in FlexFit Lake City',
    span: 'normal',
  },
  {
    id: 4,
    branchId: 'lake-city',
    category: 'equipment',
    image: 'https://images.pexels.com/photos/116077/pexels-photo-116077.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Heavy barbell squat in FlexFit Lake City',
    span: 'wide',
  },
  {
    id: 5,
    branchId: 'valencia',
    category: 'equipment',
    image: 'https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Lone barbell on gym floor with moody lighting at FlexFit',
    span: 'normal',
  },
  {
    id: 6,
    branchId: 'valencia',
    category: 'equipment',
    image: 'https://images.pexels.com/photos/19025674/pexels-photo-19025674.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Close-up of dumbbells in FlexFit Gym Valencia',
    span: 'normal',
  },
  {
    id: 7,
    branchId: 'lake-city',
    category: 'equipment',
    image: 'https://images.pexels.com/photos/6389886/pexels-photo-6389886.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Dumbbells arranged on a rack in FlexFit Lake City',
    span: 'tall',
  },
  {
    id: 8,
    branchId: 'valencia',
    category: 'interior',
    image: 'https://images.pexels.com/photos/9968139/pexels-photo-9968139.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Boxing ring in atmospheric FlexFit Gym with moody lighting',
    span: 'wide',
  },
  {
    id: 9,
    branchId: 'lake-city',
    category: 'training',
    image: 'https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Athlete preparing to lift heavy barbell at FlexFit Lake City',
    span: 'normal',
  },
  {
    id: 10,
    branchId: 'shared',
    category: 'interior',
    image: 'https://images.pexels.com/photos/15379769/pexels-photo-15379769.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Gym ceiling with geometric lighting at FlexFit',
    span: 'normal',
  },
  {
    id: 11,
    branchId: 'valencia',
    category: 'equipment',
    image: 'https://images.pexels.com/photos/3931367/pexels-photo-3931367.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Heavy dumbbells on a rack at FlexFit Valencia',
    span: 'normal',
  },
  {
    id: 12,
    branchId: 'lake-city',
    category: 'interior',
    image: 'https://images.pexels.com/photos/4761785/pexels-photo-4761785.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Moody silhouette in FlexFit Lake City gym',
    span: 'wide',
  },
];

export const galleryFilters = ['all', 'valencia', 'lake-city', 'equipment', 'interior'] as const;
export type GalleryFilter = (typeof galleryFilters)[number];
