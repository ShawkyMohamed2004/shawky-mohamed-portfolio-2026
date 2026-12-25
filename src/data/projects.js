import auraguardImg from '../assets/images/projects/auraguard.webp';
import movixImg from '../assets/images/projects/movix.webp';
import cloudinkImg from '../assets/images/projects/cloudink.webp';
import bookandgoImg from '../assets/images/projects/bookandgo.webp';

export const PROJECTS = [
  {
    id: 'auraguard',
    title: 'AuraGuard',
    cardTitle: 'AuraGuard - Silent Safety Partner',
    category: 'flutter',
    categoryLabel: 'Flutter',
    featured: true,
    tagline: 'Smart Safety App for Women - Graduation Project',
    cardDesc:
      'Specialized personal safety ecosystem designed to protect victims in high-risk scenarios with stealth activation...',
    overview:
      'A comprehensive safety application designed to protect women in emergency situations. Features real-time location sharing, emergency contacts, and instant alert system.',
    problem:
      'Women often face safety concerns, especially when traveling alone. Traditional SOS methods are slow and unreliable.',
    solution:
      'AuraGuard provides instant emergency alerts, real-time location tracking, and seamless communication with trusted contacts.',
    role:
      'Flutter Developer - Designed UI/UX and implemented Flutter frontend with clean architecture.',
    cardTags: ['Flutter', 'SignalR', 'Azure'],
    extraTagsCount: 3,
    techStack: ['Flutter', 'Dart', 'SignalR', 'Azure', 'SQLite', 'Clean Architecture'],
    tools: ['VS Code', 'Android Studio', 'Azure DevOps', 'Figma'],
    results: [
      'Successfully completed as graduation project',
      'Real-time location sharing with SignalR',
      'Seamless emergency contact notification system',
      'Clean architecture for maintainability',
    ],
    github: null,
    live: null,
    image: auraguardImg,
    imageAlt: 'AuraGuard safety mobile application preview',
  },
  {
    id: 'movix',
    title: 'MoviX',
    cardTitle: 'MoviX - Cinema Neon Experience',
    category: 'flutter',
    categoryLabel: 'Flutter',
    featured: false,
    tagline: 'Movie Discovery App powered by TMDB API',
    cardDesc:
      'Feature-rich movie discovery app with neon theme. Browse trending movies, view actor profiles using TMDB API...',
    overview:
      'A beautiful movie browsing application that allows users to discover, search, and save their favorite movies.',
    problem:
      'Movie enthusiasts need a quick and beautiful way to browse movies, check ratings, and save watchlists.',
    solution:
      'MoviX provides an intuitive interface with real-time movie data from TMDB, including ratings, trailers, and detailed information.',
    role: 'Flutter Developer - Built complete app using Flutter and GetX state management.',
    cardTags: ['Flutter', 'GetX', 'TMDB API'],
    extraTagsCount: 4,
    techStack: ['Flutter', 'Dart', 'GetX', 'TMDB API', 'REST API'],
    tools: ['VS Code', 'Postman', 'Git'],
    results: [
      'Smooth infinite scrolling with pagination',
      'Fast search with debounce optimization',
      'Local favorites storage',
      'Clean and responsive UI',
    ],
    github: 'https://github.com/ShawkyMohamed2004/movie_app',
    live: null,
    image: movixImg,
    imageAlt: 'MoviX cinema discovery mobile app preview',
  },
  {
    id: 'cloudink',
    title: 'CloudInk',
    cardTitle: 'CloudInk - Smart Notes App',
    category: 'flutter',
    categoryLabel: 'Flutter',
    featured: false,
    tagline: 'Cloud-based Notes App with Firebase',
    cardDesc:
      'Beautiful note-taking app with cloud sync. Features light/dark themes, folder organization, and Firebase sync...',
    overview:
      'A modern note-taking application with cloud synchronization, allowing users to access their notes from any device.',
    problem: 'Users need a reliable way to store and sync notes across multiple devices securely.',
    solution:
      'CloudInk uses Firebase for real-time sync and authentication, ensuring notes are always accessible and secure.',
    role: 'Flutter Developer - Implemented Firebase integration and Provider state management.',
    cardTags: ['Flutter', 'Firebase', 'Provider'],
    extraTagsCount: 2,
    techStack: ['Flutter', 'Dart', 'Firebase', 'Provider', 'Cloud Firestore'],
    tools: ['VS Code', 'Firebase Console', 'Git'],
    results: [
      'Real-time synchronization across devices',
      'Secure authentication with Firebase Auth',
      'Rich text formatting support',
      'Offline-first architecture',
    ],
    github: 'https://github.com/ShawkyMohamed2004/Cloudink',
    live: null,
    image: cloudinkImg,
    imageAlt: 'CloudInk cloud-synced notes mobile app preview',
  },
  {
    id: 'bookandgo',
    title: 'Book&Go',
    cardTitle: 'Book&Go - Hotel Booking Platform',
    category: 'web',
    categoryLabel: 'Web Development',
    featured: false,
    tagline: 'Hotel Booking Platform - Web Project',
    cardDesc:
      'Luxury hotel booking platform connecting travelers with high-end hotels. Features exclusive deals and responsive design...',
    overview:
      'A responsive hotel booking website with modern UI, featuring search functionality and booking system.',
    problem:
      'Hotels need an attractive and user-friendly platform to showcase their properties and accept bookings.',
    solution:
      'Book&Go provides a clean interface for browsing hotels, checking availability, and making reservations.',
    role: 'Frontend Developer - Built responsive layout with HTML, CSS, Bootstrap and JavaScript.',
    cardTags: ['HTML5', 'CSS3', 'Bootstrap'],
    extraTagsCount: 2,
    techStack: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    tools: ['VS Code', 'Git', 'Chrome DevTools'],
    results: [
      'Fully responsive design for all devices',
      'Interactive room gallery and filters',
      'Form validation for booking',
      'Smooth animations and transitions',
    ],
    github: 'https://github.com/ShawkyMohamed2004/Book-and-Go',
    live: 'https://shawkymohamed2004.github.io/Book-and-Go/',
    image: bookandgoImg,
    imageAlt: 'Book&Go luxury hotel booking website preview',
  },
];

export const PROJECTS_BY_ID = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

