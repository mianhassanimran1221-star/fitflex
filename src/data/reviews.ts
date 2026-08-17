export interface Review {
  id: number;
  branchId: string;
  reviewer: string;
  rating: number;
  date: string;
  text: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    branchId: 'lake-city',
    reviewer: 'Murtaza Mir',
    rating: 5,
    date: '2 months ago',
    text: 'Great gym with excellent equipment and a motivating atmosphere. The staff is friendly and the environment is always clean.',
  },
  {
    id: 2,
    branchId: 'lake-city',
    reviewer: 'Aleena Khwaja',
    rating: 5,
    date: '4 months ago',
    text: 'One of the best gyms in Lahore! The environment is very clean, positive, and comfortable.',
  },
  {
    id: 3,
    branchId: 'lake-city',
    reviewer: 'Notyourgirl',
    rating: 5,
    date: '1 month ago',
    text: 'Love training here. The machines are modern and the space feels premium. Highly recommend FlexFit Lake City.',
  },
  {
    id: 4,
    branchId: 'valencia',
    reviewer: 'Hamza Tariq',
    rating: 5,
    date: '3 months ago',
    text: 'Best gym in Valencia Town. The dark interior and lighting make every session feel intense and focused.',
  },
  {
    id: 5,
    branchId: 'valencia',
    reviewer: 'Laraeb',
    rating: 4,
    date: '5 months ago',
    text: 'Really good gym with quality equipment and a great vibe. The trainers are helpful and the space is well maintained.',
  },
  {
    id: 6,
    branchId: 'valencia',
    reviewer: 'VLogs پاکستان',
    rating: 5,
    date: '2 months ago',
    text: 'Excellent gym. Clean, modern, and the atmosphere is perfect for serious training. FlexFit Valencia is top tier.',
  },
];

export function getReviewsByBranch(branchId: string): Review[] {
  return reviews.filter((r) => r.branchId === branchId);
}
