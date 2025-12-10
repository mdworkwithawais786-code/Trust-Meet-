import { User, Notification } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Akira',
    age: 23,
    bio: 'Anime lover & UI Designer. Looking for my player 2. 🎮',
    avatar: 'https://picsum.photos/seed/akira/200/200',
    images: ['https://picsum.photos/seed/akira1/400/600', 'https://picsum.photos/seed/akira2/400/600'],
    distance: '2 km away',
    verified: true,
    interests: ['Gaming', 'Sushi', 'Art'],
  },
  {
    id: '2',
    name: 'Yuki',
    age: 21,
    bio: 'Just here for the vibes and good coffee. ☕️',
    avatar: 'https://picsum.photos/seed/yuki/200/200',
    images: ['https://picsum.photos/seed/yuki1/400/600', 'https://picsum.photos/seed/yuki2/400/600'],
    distance: '5 km away',
    verified: false,
    interests: ['Coffee', 'Music', 'Travel'],
  },
  {
    id: '3',
    name: 'Kenji',
    age: 25,
    bio: 'Fitness freak and weekend hiker. Lets go on an adventure! 🏔️',
    avatar: 'https://picsum.photos/seed/kenji/200/200',
    images: ['https://picsum.photos/seed/kenji1/400/600', 'https://picsum.photos/seed/kenji2/400/600'],
    distance: '10 km away',
    verified: true,
    interests: ['Hiking', 'Gym', 'Dogs'],
  },
   {
    id: '4',
    name: 'Hana',
    age: 22,
    bio: 'Digital nomad. Catch me if you can! ✈️',
    avatar: 'https://picsum.photos/seed/hana/200/200',
    images: ['https://picsum.photos/seed/hana1/400/600', 'https://picsum.photos/seed/hana2/400/600'],
    distance: '1 km away',
    verified: true,
    interests: ['Travel', 'Photography', 'Food'],
  }
];

export const SAFETY_TIPS = [
  "Meet in public places for the first few dates.",
  "Tell a friend where you are going and who you are meeting.",
  "Trust your instincts. If something feels off, leave.",
  "Keep your personal information private until you trust the person.",
  "Report any suspicious behavior immediately."
];

export const MOCK_NOTIFICATIONS: Notification[] = [
    { id: '1', type: 'SYSTEM', title: 'Welcome to Trust Meet!', message: 'Complete your profile to get verified.', timestamp: '2m ago', read: false },
    { id: '2', type: 'LIKE', title: 'New Like', message: 'Someone liked your profile!', timestamp: '1h ago', read: true },
    { id: '3', type: 'MATCH', title: 'It\'s a Match!', message: 'You and Akira liked each other.', timestamp: '2h ago', read: true },
];
