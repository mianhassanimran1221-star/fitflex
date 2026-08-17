export interface Branch {
  id: string;
  number: string;
  name: string;
  city: string;
  area: string;
  address: string;
  addressLines: string[];
  phone: string;
  phoneRaw: string;
  rating: number;
  reviews: number;
  hours: string;
  plusCode: string;
  mapsQuery: string;
  heroImage: string;
  images: string[];
}

export const branches: Branch[] = [
  {
    id: 'valencia',
    number: '01',
    name: 'FlexFit Gym Valencia',
    city: 'Lahore',
    area: 'Valencia Town',
    address:
      '1st Floor, Valencia Town, D Block Market, Main Boulevard, D Block, Block D Market, Lahore, 54000, Pakistan',
    addressLines: [
      '1st Floor, Valencia Town',
      'D Block Market, Main Boulevard',
      'D Block, Block D Market',
      'Lahore, 54000, Pakistan',
    ],
    phone: '+92 336 4404573',
    phoneRaw: '+923364404573',
    rating: 4.5,
    reviews: 92,
    hours: 'Open daily — closes at 12 AM',
    plusCode: 'C756+Q6 Lahore, Pakistan',
    mapsQuery: 'FlexFit Gym Valencia Town Lahore C756+Q6',
    heroImage:
      'https://images.pexels.com/photos/6388373/pexels-photo-6388373.jpeg?auto=compress&cs=tinysrgb&w=1920',
    images: [
      'https://images.pexels.com/photos/6388373/pexels-photo-6388373.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/4753885/pexels-photo-4753885.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/19025674/pexels-photo-19025674.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/3931367/pexels-photo-3931367.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/9968139/pexels-photo-9968139.jpeg?auto=compress&cs=tinysrgb&w=1920',
    ],
  },
  {
    id: 'lake-city',
    number: '02',
    name: 'FlexFit Gym Lake City',
    city: 'Lahore',
    area: 'Lake City',
    address: '9732+4R7, Main Blvd, Block M 4 Lake City, Lahore, Pakistan',
    addressLines: [
      '9732+4R7, Main Blvd',
      'Block M 4 Lake City',
      'Lahore, Pakistan',
    ],
    phone: '+92 336 4404573',
    phoneRaw: '+923364404573',
    rating: 4.6,
    reviews: 105,
    hours: 'Open daily — closes at 12 AM',
    plusCode: '9732+4R7 Lahore, Pakistan',
    mapsQuery: 'FlexFit Gym Lake City Block M4 Lahore 9732+4R7',
    heroImage:
      'https://images.pexels.com/photos/19132573/pexels-photo-19132573.jpeg?auto=compress&cs=tinysrgb&w=1920',
    images: [
      'https://images.pexels.com/photos/19132573/pexels-photo-19132573.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/116077/pexels-photo-116077.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/6389886/pexels-photo-6389886.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/17201699/pexels-photo-17201699.jpeg?auto=compress&cs=tinysrgb&w=1920',
      'https://images.pexels.com/photos/4761785/pexels-photo-4761785.jpeg?auto=compress&cs=tinysrgb&w=1920',
    ],
  },
];

export function getBranch(id: string): Branch | undefined {
  return branches.find((b) => b.id === id);
}

export const totalReviews = branches.reduce((sum, b) => sum + b.reviews, 0);
