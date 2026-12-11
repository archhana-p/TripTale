import React, { useState, useEffect, useMemo } from 'react';

// ================= COMPREHENSIVE DESTINATION TAGGED MEDIA DATASET =================
const ALL_DESTINATIONS = [
  "Wayanad", "Munnar", "Kochi", "Alleppey", "Ooty", "Kodaikanal", "Coorg", "Hampi", "Thekkady", "Mysore",
  "Manali", "Shimla", "Leh Ladakh", "Varanasi", "Agra", "Jaipur", "Goa", "Lonavala", "Darjeeling", "Shillong",
  "Bali", "Maldives", "Kyoto", "Paris", "Zermatt", "Santorini", "Banff", "Sydney", "Dubai", "Machu Picchu"
];

const INITIAL_POSTS = [
  {
    id: 101,
    destination: "Wayanad",
    author: 'Rahul Verma',
    handle: '@rahul_wild',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    location: 'Wayanad, Kerala, India',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=1200&auto=format&fit=crop&q=80',
    caption: 'Misty ascent towards Chembra Peak. The heart-shaped lake appeared briefly as cloud cover parted.',
    likes: 342,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Ananya Roy', text: 'Did you secure the Forest Department permit?' }],
    time: '2 hours ago'
  },
  {
    id: 102,
    destination: "Kyoto",
    author: 'Maya Tanaka',
    handle: '@maya_voyages',
    location: 'Kyoto, Japan',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
    caption: 'Arashiyama bamboo path at 06:15 AM. Absolute morning stillness.',
    likes: 890,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Rahul Verma', text: 'Early arrival is essential.' }],
    time: '4 hours ago'
  },
  {
    id: 103,
    destination: "Zermatt",
    author: 'Elena Rostova',
    handle: '@elena_alpine',
    location: 'Zermatt, Switzerland',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1200&auto=format&fit=crop&q=80',
    caption: 'Matterhorn peak bathed in first alpine light. Recorded from the Gornergrat trail at -4°C.',
    likes: 1240,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Marcus Vance', text: 'Crisp atmospheric clarity.' }],
    time: '6 hours ago'
  },
  {
    id: 104,
    destination: "Munnar",
    author: 'Ananya Roy',
    handle: '@ananya_trails',
    location: 'Munnar, Kerala, India',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&auto=format&fit=crop&q=80',
    caption: 'Endless tea plantation ridges along the Kolukkumalai estate trail.',
    likes: 512,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Vikram Joshi', text: 'The four-wheel drive route was worth it.' }],
    time: '8 hours ago'
  },
  {
    id: 105,
    destination: "Leh Ladakh",
    author: 'Vikram Joshi',
    handle: '@vikram_expeditions',
    location: 'Leh Ladakh, India',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=1200&auto=format&fit=crop&q=80',
    caption: 'Crossing Chang La pass en route to Pangong Tso. Altitude 17,590 ft.',
    likes: 728,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Rahul Verma', text: 'Acclimatization is key here.' }],
    time: '11 hours ago'
  },
  {
    id: 106,
    destination: "Paris",
    author: 'Sophie Laurent',
    handle: '@sophie_parisienne',
    location: 'Paris, France',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&auto=format&fit=crop&q=80',
    caption: 'Seine river embankment during golden hour. Architectural silhouette of Pont Neuf.',
    likes: 1430,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Maya Tanaka', text: 'Classic lighting.' }],
    time: '14 hours ago'
  },
  {
    id: 107,
    destination: "Machu Picchu",
    author: 'Carlos Mendez',
    handle: '@carlos_andes',
    location: 'Machu Picchu, Peru',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1200&auto=format&fit=crop&q=80',
    caption: 'Inca citadel viewed from Huayna Picchu summit. Cloud canopy clearing over the valley.',
    likes: 1890,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Elena Rostova', text: 'Incredible ridge walk.' }],
    time: '16 hours ago'
  },
  {
    id: 108,
    destination: "Alleppey",
    author: 'Priya Nambiar',
    handle: '@priya_coastal',
    location: 'Alleppey, Kerala, India',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=1200&auto=format&fit=crop&q=80',
    caption: 'Vembanad Lake at dawn. Kettuvallam houseboats preparing for morning passage.',
    likes: 640,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Ananya Roy', text: 'Unmatched morning peace.' }],
    time: '18 hours ago'
  },
  {
    id: 109,
    destination: "Santorini",
    author: 'Dimitri Costa',
    handle: '@dimitri_aegean',
    location: 'Oia, Santorini, Greece',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&auto=format&fit=crop&q=80',
    caption: 'Whitewashed Cycladic architecture framed against the deep blue Aegean caldera basin.',
    likes: 2100,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Sophie Laurent', text: 'Classic Mediterranean tone.' }],
    time: '1 day ago'
  },
  {
    id: 110,
    destination: "Goa",
    author: 'Priya Nambiar',
    handle: '@priya_coastal',
    location: 'Goa Coast, India',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&auto=format&fit=crop&q=80',
    caption: 'Sunset walk along Cabo de Rama sea cliffs in South Goa.',
    likes: 1120,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Rahul Verma', text: 'Peaceful secluded shores.' }],
    time: '1 day ago'
  },
  {
    id: 111,
    destination: "Bali",
    author: 'Maya Tanaka',
    handle: '@maya_voyages',
    location: 'Ubud, Bali, Indonesia',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop&q=80',
    caption: 'Tegallalang emerald tiered rice terraces catching early light.',
    likes: 1450,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Carlos Mendez', text: 'Subak irrigation at its finest.' }],
    time: '2 days ago'
  },
  {
    id: 112,
    destination: "Hampi",
    author: 'Arjun Swaminathan',
    handle: '@arjun_heritage',
    location: 'Hampi, Karnataka, India',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e47d1740?w=1200&auto=format&fit=crop&q=80',
    caption: 'Vittala Temple stone chariot standing amidst 14th-century Vijayanagara ruins.',
    likes: 830,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Priya Nambiar', text: 'Remarkable stone craft.' }],
    time: '2 days ago'
  },
  {
    id: 113,
    destination: "Manali",
    author: 'Vikram Joshi',
    handle: '@vikram_expeditions',
    location: 'Manali, Himachal Pradesh, India',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&auto=format&fit=crop&q=80',
    caption: 'Snowcapped peaks near Solang Valley after an overnight mountain snowfall.',
    likes: 1670,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Elena Rostova', text: 'Crisp winter trails.' }],
    time: '2 days ago'
  },
  {
    id: 114,
    destination: "Banff",
    author: 'Marcus Vance',
    handle: '@marcus_rockies',
    location: 'Banff National Park, Canada',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200&auto=format&fit=crop&q=80',
    caption: 'Glacial turquoise waters of Lake Louise framed by Mount Victoria.',
    likes: 2450,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Elena Rostova', text: 'Classic Canadian alpine scene.' }],
    time: '3 days ago'
  },
  {
    id: 115,
    destination: "Maldives",
    author: 'Ananya Roy',
    handle: '@ananya_trails',
    location: 'Baa Atoll, Maldives',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&auto=format&fit=crop&q=80',
    caption: 'Overwater bungalows resting atop turquoise coral reefs in private atolls.',
    likes: 1980,
    isLiked: false,
    isSaved: false,
    comments: [{ user: 'Sophie Laurent', text: 'Pure marine crystal.' }],
    time: '3 days ago'
  }
];

const INITIAL_REELS = [
  { id: 1, destination: "Maldives", author: 'Ananya Roy', handle: '@ananya_trails', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150', videoUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1080', caption: 'Crystal turquoise ocean water clarity in Baa Atoll, Maldives.', audio: 'Ocean Ambient • Maldives Coast', likes: 14200, comments: 482, isLiked: false },
  { id: 2, destination: "Leh Ladakh", author: 'Rahul Verma', handle: '@rahul_wild', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', videoUrl: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=1080', caption: 'Motorcycle pass ascent across Khardung La, Ladakh.', audio: 'Engine Roar • Himalayan Route', likes: 29800, comments: 914, isLiked: false },
  { id: 3, destination: "Kyoto", author: 'Maya Tanaka', handle: '@maya_voyages', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', videoUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1080', caption: 'Morning breeze through Arashiyama bamboo forest in Kyoto.', audio: 'Nature Stillness • Kyoto Sanctuary', likes: 18400, comments: 390, isLiked: false },
  { id: 4, destination: "Zermatt", author: 'Elena Rostova', handle: '@elena_alpine', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', videoUrl: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1080', caption: 'Matterhorn summit reflection on Riffelsee alpine lake.', audio: 'Alpine Wind • Swiss Trail', likes: 22100, comments: 610, isLiked: false },
  { id: 5, destination: "Machu Picchu", author: 'Carlos Mendez', handle: '@carlos_andes', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', videoUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1080', caption: 'Inca Trail cloud inversion at sunrise.', audio: 'Andean Flute • Sacred Valley', likes: 31500, comments: 1120, isLiked: false },
  { id: 6, destination: "Alleppey", author: 'Priya Nambiar', handle: '@priya_coastal', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', videoUrl: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=1080', caption: 'Quiet houseboat cruise through Alleppey backwaters.', audio: 'Water Ripple • Kerala Backwaters', likes: 11900, comments: 275, isLiked: false },
  { id: 7, destination: "Santorini", author: 'Dimitri Costa', handle: '@dimitri_aegean', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', videoUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1080', caption: 'Oia cliffside sunset over the Aegean Caldera.', audio: 'Acoustic Sunset • Greek Coast', likes: 41200, comments: 1450, isLiked: false },
  { id: 8, destination: "Sydney", author: 'Liam Davies', handle: '@liam_outback', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150', videoUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1080', caption: 'Sailing past Sydney Opera House at twilight.', audio: 'Harbour Breeze • Sydney Sound', likes: 16700, comments: 340, isLiked: false },
  { id: 9, destination: "Paris", author: 'Sophie Laurent', handle: '@sophie_parisienne', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150', videoUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1080', caption: 'Eiffel Tower light illumination from Pont de Bir-Hakeim.', audio: 'Accordion Waltz • Paris Night', likes: 52000, comments: 1980, isLiked: false },
  { id: 10, destination: "Hampi", author: 'Arjun Swaminathan', handle: '@arjun_heritage', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', videoUrl: 'https://images.unsplash.com/photo-1600100397608-f010e47d1740?w=1080', caption: 'Monolithic stone architecture ruins in Hampi.', audio: 'Temple Bell • Heritage Echo', likes: 13800, comments: 310, isLiked: false },
  { id: 11, destination: "Banff", author: 'Marcus Vance', handle: '@marcus_rockies', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', videoUrl: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1080', caption: 'Canoeing across glacial blue Lake Louise, Banff.', audio: 'Paddle Rhythm • Canadian Pine', likes: 38900, comments: 1240, isLiked: false },
  { id: 12, destination: "Dubai", author: 'Fatima Al-Mansoor', handle: '@fatima_arabia', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150', videoUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1080', caption: 'Speedboat cruising past Burj Al Arab horizon.', audio: 'Marina Beat • Modern Gulf', likes: 21300, comments: 530, isLiked: false },
  { id: 13, destination: "Manali", author: 'Vikram Joshi', handle: '@vikram_expeditions', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150', videoUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1080', caption: 'Paragliding over Solang Valley snow peaks in Manali.', audio: 'Wind Stream • High Altitude', likes: 33400, comments: 940, isLiked: false },
  { id: 14, destination: "Goa", author: 'Priya Nambiar', handle: '@priya_coastal', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', videoUrl: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1080', caption: 'Sunset walk along Cabo de Rama sea cliffs in Goa.', audio: 'Coastal Waves • South Goa', likes: 15800, comments: 390, isLiked: false },
  { id: 15, destination: "Bali", author: 'Maya Tanaka', handle: '@maya_voyages', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', videoUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1080', caption: 'Tegallalang rice terrace morning light in Ubud, Bali.', audio: 'Gamelan Resonance • Bali Dawn', likes: 36500, comments: 1100, isLiked: false },
  { id: 16, destination: "Wayanad", author: 'Rahul Verma', handle: '@rahul_wild', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', videoUrl: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=1080', caption: 'Morning mist swirling through Wayanad rainforest canopy.', audio: 'Canopy Breeze • Wayanad Woods', likes: 21500, comments: 512, isLiked: false },
  { id: 17, destination: "Munnar", author: 'Ananya Roy', handle: '@ananya_trails', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150', videoUrl: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1080', caption: 'Emerald carpet slopes across Top Station Munnar.', audio: 'Tea Ridge • Munnar Hills', likes: 26800, comments: 670, isLiked: false },
  { id: 18, destination: "Ooty", author: 'Arjun Swaminathan', handle: '@arjun_heritage', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', videoUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1080', caption: 'Nilgiri mountain railway steam engine passing pine valleys.', audio: 'Steam Chime • Nilgiri Track', likes: 19400, comments: 430, isLiked: false },
  { id: 19, destination: "Kodaikanal", author: 'Priya Nambiar', handle: '@priya_coastal', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', videoUrl: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=1080', caption: 'Pillar Rocks outlook shrouded in afternoon fog.', audio: 'Mist Whispers • Kodaikanal Pine', likes: 17200, comments: 390, isLiked: false },
  { id: 20, destination: "Coorg", author: 'Rahul Verma', handle: '@rahul_wild', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', videoUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1080', caption: 'Abbey Falls roaring after monsoon rains in Coorg.', audio: 'Water Rush • Western Ghats', likes: 23100, comments: 580, isLiked: false }
];

const INITIAL_STORIES = [
  { id: 1, user: 'Rahul Verma', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', media: 'https://images.unsplash.com/photo-1511497584788-8767611136f6?w=1080', caption: 'Sunrise trek over Wayanad rainforest canopy.', time: '2h ago' },
  { id: 2, user: 'Ananya Roy', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150', media: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1080', caption: 'Munnar tea estate slopes in morning mist.', time: '4h ago' },
  { id: 3, user: 'Vikram Joshi', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150', media: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1080', caption: 'Clear sky above Solang Valley ridge.', time: '6h ago' },
  { id: 4, user: 'Maya Tanaka', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', media: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1080', caption: 'Kyoto bamboo grove morning walk.', time: '8h ago' }
];

export default function InstaSidePanel({ isOpen, onClose, isLoggedIn, user }) {
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' | 'reels' | 'create' | 'profile'
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [reels, setReels] = useState(INITIAL_REELS);
  const [stories, setStories] = useState(INITIAL_STORIES);

  const [activeStory, setActiveStory] = useState(null);
  const [storyProgress, setStoryProgress] = useState(0);

  const [currentUser, setCurrentUser] = useState({
    name: user || 'Archana P.',
    handle: `@${(user || 'archana').toLowerCase().replace(/\s+/g, '_')}_explores`,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    bio: 'Verified Field Explorer | Documenting high-altitude passes, coastal routes, and architectural archives.',
    followers: '2,480',
    following: '412'
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editProfileForm, setEditProfileForm] = useState({ ...currentUser });

  const [createType, setCreateType] = useState('post');
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newAudioName, setNewAudioName] = useState('');
  const [commentInputs, setCommentInputs] = useState({});

  const [settingsState, setSettingsState] = useState({
    privateAccount: false,
    saveToArchive: true,
    hdUploads: true,
    notifications: true
  });

  // Filtered Posts and Reels based on Live Search across Destinations
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const q = searchQuery.toLowerCase();
    return posts.filter(p => 
      (p.destination && p.destination.toLowerCase().includes(q)) ||
      p.location.toLowerCase().includes(q) ||
      p.caption.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q)
    );
  }, [posts, searchQuery]);

  const filteredReels = useMemo(() => {
    if (!searchQuery.trim()) return reels;
    const q = searchQuery.toLowerCase();
    return reels.filter(r => 
      (r.destination && r.destination.toLowerCase().includes(q)) ||
      r.caption.toLowerCase().includes(q) ||
      r.author.toLowerCase().includes(q)
    );
  }, [reels, searchQuery]);

  useEffect(() => {
    let interval = null;
    if (activeStory) {
      setStoryProgress(0);
      interval = setInterval(() => {
        setStoryProgress(prev => {
          if (prev >= 100) {
            setActiveStory(null);
            return 0;
          }
          return prev + 2;
        });
      }, 70);
    }
    return () => clearInterval(interval);
  }, [activeStory]);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewMediaUrl(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleToggleLike = (id) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: p.isLiked ? p.likes - 1 : p.likes + 1, isLiked: !p.isLiked } : p));
  };

  const handleToggleSave = (id) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, isSaved: !p.isSaved } : p));
  };

  const handleAddComment = (postId, e) => {
    e.preventDefault();
    const commentText = commentInputs[postId];
    if (!commentText || !commentText.trim()) return;

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, comments: [...p.comments, { user: currentUser.name, text: commentText.trim() }] };
      }
      return p;
    }));
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const handleReelLike = (id) => {
    setReels(prev => prev.map(r => r.id === id ? { ...r, likes: r.isLiked ? r.likes - 1 : r.likes + 1, isLiked: !r.isLiked } : r));
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!newMediaUrl) return;

    if (createType === 'post') {
      const createdPost = {
        id: Date.now(),
        destination: newLocation.trim() || 'Global Oasis',
        author: currentUser.name,
        handle: currentUser.handle,
        avatar: currentUser.avatar,
        location: newLocation.trim() || 'Global Landmark',
        image: newMediaUrl,
        caption: newCaption.trim(),
        likes: 0,
        isLiked: false,
        isSaved: false,
        comments: [],
        time: 'Just now'
      };
      setPosts([createdPost, ...posts]);
      setActiveTab('feed');
    } else if (createType === 'reel') {
      const createdReel = {
        id: Date.now(),
        destination: newLocation.trim() || 'Global Oasis',
        author: currentUser.name,
        handle: currentUser.handle,
        avatar: currentUser.avatar,
        videoUrl: newMediaUrl,
        caption: newCaption.trim(),
        audio: newAudioName.trim() || 'Original Audio • Field Recording',
        likes: 0,
        comments: 0,
        isLiked: false
      };
      setReels([createdReel, ...reels]);
      setActiveTab('reels');
    } else if (createType === 'story') {
      const createdStory = {
        id: Date.now(),
        user: currentUser.name,
        avatar: currentUser.avatar,
        media: newMediaUrl,
        caption: newCaption.trim() || 'Field Story',
        time: 'Just now'
      };
      setStories([createdStory, ...stories]);
      setActiveTab('feed');
    }

    setNewMediaUrl('');
    setNewLocation('');
    setNewCaption('');
    setNewAudioName('');
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: '#f8fafc',
      zIndex: 3500,
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
      color: '#0f172a'
    }}>

      {/* ================= 1. HEADER & SEARCH SUITE ================= */}
      <header style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '0.8rem 2rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 20
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '900',
            fontSize: '0.9rem',
            fontFamily: "'Montserrat', sans-serif"
          }}>
            TT
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
              SocialHub
            </h2>
            <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Verified Expedition Network
            </span>
          </div>
        </div>

        {/* Omnipresent 100-Destination Search Bar */}
        <div style={{ flex: '1 1 320px', maxWidth: '440px', position: 'relative' }}>
          <input
            type="text"
            placeholder="Search destinations"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 14px 9px 36px',
              borderRadius: '20px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f8fafc',
              fontSize: '0.85rem',
              outline: 'none',
              color: '#0f172a'
            }}
          />
          <svg
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
            width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontWeight: 'bold' }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Right Preferences & Exit */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => setIsSettingsOpen(true)}
            style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              padding: '7px 14px',
              fontWeight: '700',
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#0f172a'
            }}
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Preferences</span>
          </button>

          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              border: 'none',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              cursor: 'pointer',
              color: '#0f172a',
              fontSize: '1rem',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ✕
          </button>
        </div>
      </header>

      {/* ================= 2. DESTINATION FILTER CHIPS ================= */}
      <div style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #f1f5f9',
        padding: '6px 2rem',
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        whiteSpace: 'nowrap'
      }}>
        <button
          onClick={() => setSearchQuery('')}
          style={{
            padding: '4px 12px',
            borderRadius: '16px',
            border: '1px solid #cbd5e1',
            background: !searchQuery ? '#0f172a' : '#f8fafc',
            color: !searchQuery ? '#ffffff' : '#475569',
            fontSize: '0.75rem',
            fontWeight: '700',
            cursor: 'pointer'
          }}
        >
          Locations
        </button>
        {ALL_DESTINATIONS.map((dest, i) => (
          <button
            key={i}
            onClick={() => setSearchQuery(dest)}
            style={{
              padding: '4px 12px',
              borderRadius: '16px',
              border: '1px solid #cbd5e1',
              background: searchQuery.toLowerCase() === dest.toLowerCase() ? '#0f172a' : '#f8fafc',
              color: searchQuery.toLowerCase() === dest.toLowerCase() ? '#ffffff' : '#475569',
              fontSize: '0.75rem',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            {dest}
          </button>
        ))}
      </div>

      {/* ================= 3. TOP STORIES BAR ================= */}
      <div style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '0.75rem 2rem',
        display: 'flex',
        gap: '1.2rem',
        overflowX: 'auto',
        alignItems: 'center',
        flexShrink: 0
      }}>
        <div
          onClick={() => { setCreateType('story'); setActiveTab('create'); }}
          style={{ textAlign: 'center', flexShrink: 0, cursor: 'pointer' }}
        >
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '2px dashed #0f172a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 4px auto',
            background: '#f8fafc',
            color: '#0f172a',
            fontSize: '1.3rem',
            fontWeight: '800'
          }}>
            +
          </div>
          <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#475569' }}>Add Story</span>
        </div>

        {stories.map(s => (
          <div
            key={s.id}
            onClick={() => setActiveStory(s)}
            style={{ textAlign: 'center', flexShrink: 0, cursor: 'pointer' }}
          >
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              padding: '2.5px',
              background: 'linear-gradient(135deg, #0f172a 0%, #64748b 100%)',
              margin: '0 auto 4px auto'
            }}>
              <img
                src={s.avatar}
                alt={s.user}
                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ffffff' }}
              />
            </div>
            <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#0f172a', display: 'block', maxWidth: '65px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {s.user.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>

      {/* ================= 4. SCROLLABLE BODY ================= */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 1rem 7rem 1rem' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>

          {/* ---------------- FEED TAB ---------------- */}
          {activeTab === 'feed' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {searchQuery && (
                <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '700' }}>
                  Showing {filteredPosts.length} dispatches tagged with "{searchQuery}"
                </div>
              )}

              {filteredPosts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: 0, color: '#0f172a' }}>No dispatches found for "{searchQuery}"</h4>
                  <p style={{ margin: '6px 0 0 0', fontSize: '0.85rem', color: '#64748b' }}>Try searching another destination or publish the first post.</p>
                </div>
              ) : (
                filteredPosts.map(post => (
                  <article
                    key={post.id}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '16px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
                      overflow: 'hidden'
                    }}
                  >
                    <div style={{ padding: '0.9rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                          src={post.avatar}
                          alt={post.author}
                          style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div>
                          <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '800' }}>{post.author}</h4>
                          <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>📍 {post.location}</span>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>{post.time}</span>
                    </div>

                    <div style={{ width: '100%', maxHeight: '460px', backgroundColor: '#0f172a', overflow: 'hidden' }}>
                      <img
                        src={post.image}
                        alt="post"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>

                    <div style={{ padding: '1rem 1.2rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                          <button
                            onClick={() => handleToggleLike(post.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              fontWeight: '800',
                              fontSize: '0.88rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              color: post.isLiked ? '#0f172a' : '#64748b'
                            }}
                          >
                            <svg width="18" height="18" fill={post.isLiked ? "#0f172a" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <span>{post.likes}</span>
                          </button>

                          <div style={{ color: '#64748b', fontWeight: '700', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            <span>{post.comments.length}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleToggleSave(post.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: post.isSaved ? '#0f172a' : '#94a3b8'
                          }}
                        >
                          <svg width="18" height="18" fill={post.isSaved ? "#0f172a" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                        </button>
                      </div>

                      <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#334155', lineHeight: '1.5' }}>
                        <strong style={{ color: '#0f172a', marginRight: '6px' }}>{post.handle}</strong>
                        {post.caption}
                      </p>

                      {post.comments.length > 0 && (
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '5px',
                          marginBottom: '10px',
                          backgroundColor: '#f8fafc',
                          padding: '8px 12px',
                          borderRadius: '10px',
                          border: '1px solid #f1f5f9'
                        }}>
                          {post.comments.map((c, idx) => (
                            <div key={idx} style={{ fontSize: '0.82rem', color: '#475569' }}>
                              <strong style={{ color: '#0f172a', marginRight: '6px' }}>{c.user}:</strong>
                              <span>{c.text}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <form
                        onSubmit={(e) => handleAddComment(post.id, e)}
                        style={{ display: 'flex', gap: '8px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}
                      >
                        <input
                          placeholder="Add a field comment..."
                          value={commentInputs[post.id] || ''}
                          onChange={e => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                          style={{ flex: 1, border: 'none', outline: 'none', fontSize: '0.85rem', color: '#0f172a', background: 'transparent' }}
                        />
                        <button
                          type="submit"
                          style={{ background: 'none', border: 'none', color: '#0f172a', fontWeight: '800', cursor: 'pointer', fontSize: '0.82rem' }}
                        >
                          Publish
                        </button>
                      </form>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          {/* ---------------- REELS TAB ---------------- */}
          {activeTab === 'reels' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
              {searchQuery && (
                <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '700' }}>
                  Showing {filteredReels.length} vertical reels for "{searchQuery}"
                </div>
              )}

              {filteredReels.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: 0, color: '#0f172a' }}>No reels found for "{searchQuery}"</h4>
                </div>
              ) : (
                filteredReels.map(reel => (
                  <div
                    key={reel.id}
                    style={{
                      width: '100%',
                      maxWidth: '360px',
                      height: '580px',
                      backgroundColor: '#0f172a',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      position: 'relative',
                      boxShadow: '0 15px 35px rgba(0,0,0,0.25)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end'
                    }}
                  >
                    <img
                      src={reel.videoUrl}
                      alt="reel"
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.85) 100%)'
                    }} />

                    <div style={{
                      position: 'absolute',
                      right: '16px',
                      bottom: '80px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                      alignItems: 'center',
                      zIndex: 10,
                      color: '#ffffff'
                    }}>
                      <button
                        onClick={() => handleReelLike(reel.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ffffff', textAlign: 'center' }}
                      >
                        <svg width="24" height="24" fill={reel.isLiked ? "#ffffff" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span style={{ fontSize: '0.72rem', fontWeight: '800', display: 'block', marginTop: '4px' }}>{reel.likes.toLocaleString()}</span>
                      </button>

                      <div style={{ textAlign: 'center' }}>
                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span style={{ fontSize: '0.72rem', fontWeight: '800', display: 'block', marginTop: '4px' }}>{reel.comments}</span>
                      </div>
                    </div>

                    <div style={{ position: 'relative', zIndex: 10, padding: '16px', color: '#ffffff' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <img
                          src={reel.avatar}
                          alt={reel.author}
                          style={{ width: '30px', height: '30px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #ffffff' }}
                        />
                        <span style={{ fontWeight: '800', fontSize: '0.85rem' }}>{reel.author}</span>
                      </div>
                      <p style={{ margin: '0 0 8px 0', fontSize: '0.82rem', lineHeight: '1.35', opacity: 0.95 }}>
                        {reel.caption}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', opacity: 0.8 }}>
                        <span>Track:</span>
                        <span>{reel.audio}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ---------------- CREATION STUDIO ---------------- */}
          {activeTab === 'create' && (
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              padding: '2rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
            }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', fontWeight: '800' }}>
                Expedition Publisher
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Select publication format and attach verified telemetry or photography.
              </p>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '1.4rem' }}>
                {['post', 'reel', 'story'].map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCreateType(t)}
                    style={{
                      flex: 1,
                      padding: '9px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      background: createType === t ? '#0f172a' : '#f8fafc',
                      color: createType === t ? '#ffffff' : '#334155',
                      fontWeight: '800',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      cursor: 'pointer'
                    }}
                  >
                    {t === 'post' && 'Standard Post'}
                    {t === 'reel' && 'Vertical Reel'}
                    {t === 'story' && '24H Story'}
                  </button>
                ))}
              </div>

              <form onSubmit={handlePublish} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>File Attachment</label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.75rem', fontWeight: '700' }}>— OR ENTER URL —</div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>Media Web Link</label>
                  <input
                    placeholder="https://images.unsplash.com/..."
                    value={newMediaUrl}
                    onChange={e => setNewMediaUrl(e.target.value)}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.88rem' }}
                  />
                </div>

                {newMediaUrl && (
                  <div style={{ width: '100%', maxHeight: '200px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
                    <img src={newMediaUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}

                {createType !== 'story' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>Destination Landmark (100 Locations)</label>
                    <input
                      placeholder="e.g. Wayanad, Munnar, Kyoto, Paris"
                      value={newLocation}
                      onChange={e => setNewLocation(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.88rem' }}
                    />
                  </div>
                )}

                {createType === 'reel' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>Audio Attribution</label>
                    <input
                      placeholder="e.g. Western Ghats Ambient Sound"
                      value={newAudioName}
                      onChange={e => setNewAudioName(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.88rem' }}
                    />
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>Description & Field Observations</label>
                  <textarea
                    placeholder="Record notes on access permits, terrain condition, or timing..."
                    rows={3}
                    value={newCaption}
                    onChange={e => setNewCaption(e.target.value)}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', resize: 'none', fontSize: '0.88rem' }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    background: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '12px',
                    borderRadius: '8px',
                    fontWeight: '800',
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    marginTop: '6px'
                  }}
                >
                  Publish Dispatch
                </button>
              </form>
            </div>
          )}

          {/* ---------------- PROFILE TAB ---------------- */}
          {activeTab === 'profile' && (
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              padding: '2rem',
              textAlign: 'center',
              boxShadow: '0 4px 16px rgba(0,0,0,0.02)'
            }}>
              {!isEditingProfile ? (
                <>
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    style={{ width: '84px', height: '84px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #0f172a', marginBottom: '0.8rem' }}
                  />
                  <h2 style={{ margin: '0 0 2px 0', fontSize: '1.35rem', fontWeight: '800' }}>{currentUser.name}</h2>
                  <span style={{ color: '#64748b', fontWeight: '700', fontSize: '0.82rem', display: 'block', marginBottom: '0.8rem' }}>
                    {currentUser.handle}
                  </span>
                  <p style={{ color: '#334155', maxWidth: '460px', margin: '0 auto 1.2rem auto', lineHeight: '1.5', fontSize: '0.88rem' }}>
                    {currentUser.bio}
                  </p>

                  <button
                    onClick={() => { setEditProfileForm({ ...currentUser }); setIsEditingProfile(true); }}
                    style={{
                      background: '#f1f5f9',
                      border: '1px solid #cbd5e1',
                      color: '#0f172a',
                      padding: '8px 20px',
                      borderRadius: '8px',
                      fontWeight: '800',
                      cursor: 'pointer',
                      fontSize: '0.82rem',
                      marginBottom: '1.8rem'
                    }}
                  >
                    Edit Profile
                  </button>

                  <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.2rem' }}>
                    <div>
                      <strong style={{ fontSize: '1.15rem', color: '#0f172a' }}>{posts.length}</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Dispatches</span>
                    </div>
                    <div>
                      <strong style={{ fontSize: '1.15rem', color: '#0f172a' }}>{currentUser.followers}</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Followers</span>
                    </div>
                    <div>
                      <strong style={{ fontSize: '1.15rem', color: '#0f172a' }}>{currentUser.following}</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>Following</span>
                    </div>
                  </div>
                </>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCurrentUser({ ...editProfileForm });
                    setIsEditingProfile(false);
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', textAlign: 'left', maxWidth: '420px', margin: '0 auto' }}
                >
                  <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800' }}>Edit Identity</h3>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: '#64748b' }}>Full Name</label>
                    <input
                      value={editProfileForm.name}
                      onChange={e => setEditProfileForm({ ...editProfileForm, name: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: '#64748b' }}>Handle</label>
                    <input
                      value={editProfileForm.handle}
                      onChange={e => setEditProfileForm({ ...editProfileForm, handle: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: '#64748b' }}>Avatar URL</label>
                    <input
                      value={editProfileForm.avatar}
                      onChange={e => setEditProfileForm({ ...editProfileForm, avatar: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: '#64748b' }}>Bio</label>
                    <textarea
                      rows={3}
                      value={editProfileForm.bio}
                      onChange={e => setEditProfileForm({ ...editProfileForm, bio: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', resize: 'none' }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                    <button
                      type="submit"
                      style={{ flex: 1, background: '#0f172a', color: '#ffffff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: '800', cursor: 'pointer' }}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      style={{ flex: 1, background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '9px', borderRadius: '6px', fontWeight: '700', cursor: 'pointer' }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

        </div>
      </div>

      {/* ================= 5. CLEAN BOTTOM NAVIGATION DOCK ================= */}
      <footer style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e2e8f0',
        padding: '0.6rem 2rem',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        zIndex: 30
      }}>
        <button
          onClick={() => setActiveTab('feed')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2px',
            color: activeTab === 'feed' ? '#0f172a' : '#94a3b8'
          }}
        >
          <svg width="20" height="20" fill={activeTab === 'feed' ? '#0f172a' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span style={{ fontSize: '0.72rem', fontWeight: '800' }}>Feed</span>
        </button>

        <button
          onClick={() => setActiveTab('reels')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2px',
            color: activeTab === 'reels' ? '#0f172a' : '#94a3b8'
          }}
        >
          <svg width="20" height="20" fill={activeTab === 'reels' ? '#0f172a' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span style={{ fontSize: '0.72rem', fontWeight: '800' }}>Reels</span>
        </button>

        <button
          onClick={() => { setCreateType('post'); setActiveTab('create'); }}
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.4rem',
            fontWeight: '900',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.25)',
            transform: 'translateY(-4px)'
          }}
          title="Create Dispatch"
        >
          +
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2px',
            color: activeTab === 'profile' ? '#0f172a' : '#94a3b8'
          }}
        >
          <svg width="20" height="20" fill={activeTab === 'profile' ? '#0f172a' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span style={{ fontSize: '0.72rem', fontWeight: '800' }}>Profile</span>
        </button>

        <button
          onClick={() => setIsSettingsOpen(true)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2px',
            color: isSettingsOpen ? '#0f172a' : '#94a3b8'
          }}
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span style={{ fontSize: '0.72rem', fontWeight: '800' }}>Settings</span>
        </button>
      </footer>

      {/* ================= 6. SETTINGS DRAWER ================= */}
      {isSettingsOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 4000, display: 'flex', justifyContent: 'flex-end' }}>
          <div
            onClick={() => setIsSettingsOpen(false)}
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(3px)' }}
          />

          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '350px',
            backgroundColor: '#ffffff',
            height: '100%',
            boxShadow: '-10px 0 35px rgba(0,0,0,0.12)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 10,
            padding: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', margin: 0 }}>SocialHub Preferences</h3>
              <button
                onClick={() => setIsSettingsOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#64748b' }}
              >
                ✕
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <h4 style={{ margin: '0 0 12px 0', fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>Privacy & Security</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600', color: '#334155', cursor: 'pointer' }}>
                    <span>Private Profile</span>
                    <input
                      type="checkbox"
                      checked={settingsState.privateAccount}
                      onChange={e => setSettingsState({ ...settingsState, privateAccount: e.target.checked })}
                    />
                  </label>

                  <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600', color: '#334155', cursor: 'pointer' }}>
                    <span>Archive Stories After 24H</span>
                    <input
                      type="checkbox"
                      checked={settingsState.saveToArchive}
                      onChange={e => setSettingsState({ ...settingsState, saveToArchive: e.target.checked })}
                    />
                  </label>
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9' }} />

              <div>
                <h4 style={{ margin: '0 0 12px 0', fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>Telemetry & Uploads</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600', color: '#334155', cursor: 'pointer' }}>
                    <span>High-Definition Media Uploads</span>
                    <input
                      type="checkbox"
                      checked={settingsState.hdUploads}
                      onChange={e => setSettingsState({ ...settingsState, hdUploads: e.target.checked })}
                    />
                  </label>

                  <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600', color: '#334155', cursor: 'pointer' }}>
                    <span>Real-Time Notifications</span>
                    <input
                      type="checkbox"
                      checked={settingsState.notifications}
                      onChange={e => setSettingsState({ ...settingsState, notifications: e.target.checked })}
                    />
                  </label>
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9' }} />

              <div>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Account</h4>
                <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '0.82rem', color: '#475569', border: '1px solid #e2e8f0' }}>
                  <strong style={{ color: '#0f172a', display: 'block' }}>{currentUser.name}</strong>
                  <span>{currentUser.handle}</span>
                </div>
              </div>
            </div>

            <div style={{ paddingTop: '14px', borderTop: '1px solid #e2e8f0' }}>
              <button
                onClick={() => setIsSettingsOpen(false)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Apply Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 7. FULL-SCREEN 24H STORY VIEWER ================= */}
      {activeStory && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.94)',
          zIndex: 4500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(6px)'
        }}>
          <button
            onClick={() => setActiveStory(null)}
            style={{
              position: 'absolute',
              top: '24px',
              right: '28px',
              background: 'none',
              border: 'none',
              color: '#ffffff',
              fontSize: '1.8rem',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>

          <div style={{
            width: '100%',
            maxWidth: '380px',
            height: '80vh',
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#0f172a'
          }}>
            <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', height: '3px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '3px', zIndex: 20 }}>
              <div style={{ width: `${storyProgress}%`, height: '100%', backgroundColor: '#ffffff', borderRadius: '3px', transition: 'width 0.07s linear' }} />
            </div>

            <div style={{
              position: 'absolute',
              top: '24px',
              left: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              zIndex: 20,
              color: '#ffffff'
            }}>
              <img
                src={activeStory.avatar}
                alt={activeStory.user}
                style={{ width: '34px', height: '34px', borderRadius: '50%', border: '1.5px solid #ffffff' }}
              />
              <div>
                <span style={{ fontWeight: '800', fontSize: '0.88rem', display: 'block' }}>{activeStory.user}</span>
                <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>{activeStory.time}</span>
              </div>
            </div>

            <img
              src={activeStory.media}
              alt="Story"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {activeStory.caption && (
              <div style={{
                position: 'absolute',
                bottom: '24px',
                left: '16px',
                right: '16px',
                padding: '10px 14px',
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(4px)',
                borderRadius: '8px',
                color: '#ffffff',
                fontSize: '0.85rem',
                textAlign: 'center',
                zIndex: 20
              }}>
                {activeStory.caption}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}