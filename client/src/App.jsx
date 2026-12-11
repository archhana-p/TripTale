import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TripTaleLogo from './components/TripTaleLogo';
import TripTaleChatbot from './components/TripTaleChatbot';
import InstaSidePanel from './components/InstaSidePanel';
import AuthModal from './components/AuthModal';

// ================= 1. 3-SECOND SPLASH SCREEN =================
function LogoSplashPage({ onEnterWebsite }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onEnterWebsite();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onEnterWebsite]);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#0f172a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 9999,
      overflow: 'hidden'
    }}>
      <style>{`
        @keyframes logoScalePulse {
          0% { opacity: 0; transform: scale(0.85); }
          30% { opacity: 1; transform: scale(1); }
          85% { opacity: 1; transform: scale(1.03); }
          100% { opacity: 0; transform: scale(1.1); }
        }

        @keyframes textFadeIn {
          0% { opacity: 0; transform: translateY(8px); }
          40% { opacity: 1; transform: translateY(0); }
          85% { opacity: 1; }
          100% { opacity: 0; }
        }

        @keyframes progressLine {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        .anim-container {
          animation: logoScalePulse 3s ease-in-out forwards;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.2rem;
        }

        .anim-text {
          animation: textFadeIn 3s ease-in-out forwards;
        }
      `}</style>

      <div className="anim-container">
        <div style={{
          width: '86px',
          height: '86px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          color: '#0f172a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '900',
          fontSize: '2.1rem',
          letterSpacing: '1px',
          boxShadow: '0 0 35px rgba(255, 255, 255, 0.2)'
        }}>
          TT
        </div>

        <div className="anim-text" style={{ textAlign: 'center' }}>
          <h1 style={{
            fontSize: '3.2rem',
            fontWeight: '800',
            color: '#ffffff',
            letterSpacing: '-1.5px',
            margin: 0,
            lineHeight: '1'
          }}>
            TripTale
          </h1>
          <p style={{
            color: '#94a3b8',
            fontSize: '0.82rem',
            fontWeight: '700',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginTop: '10px'
          }}>
            Explore & Share
          </p>
        </div>

        <div style={{
          width: '130px',
          height: '2px',
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          borderRadius: '2px',
          overflow: 'hidden',
          marginTop: '1.2rem'
        }}>
          <div style={{
            height: '100%',
            backgroundColor: '#ffffff',
            animation: 'progressLine 3s linear forwards'
          }} />
        </div>
      </div>
    </div>
  );
}

export const TOP_100_DESTINATIONS = [
  // ================= SOUTH INDIA (1 - 25) =================
  {
    id: 1,
    name: "Wayanad",
    location: "Kerala, India",
    region: "South",
    bestTime: "Oct - May",
    wiki: "Wayanad_district",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
    desc: "Misty evergreen rainforests, Chembra Peak heart lake, Edakkal caves, and spice trails."
  },
  {
    id: 3,
    name: "Kochi",
    location: "Kerala, India",
    region: "South",
    bestTime: "Oct - Mar",
    wiki: "Kochi",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    desc: "Historic port city famed for Chinese fishing nets, Fort Kochi colonial quarters, and spice marts."
  },
  {
    id: 4,
    name: "Alleppey",
    location: "Kerala, India",
    region: "South",
    bestTime: "Nov - Feb",
    wiki: "Alappuzha",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
    desc: "Venice of the East known for its tranquil palm-fringed backwaters and luxury houseboats."
  },
  {
    id: 5,
    name: "Ooty",
    location: "Tamil Nadu, India",
    region: "South",
    bestTime: "Mar - Jun",
    wiki: "Ooty",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80",
    desc: "Queen of Hill Stations featuring Nilgiri mountain railway, botanical gardens, and pine lakes."
  },
  {
    id: 6,
    name: "Kodaikanal",
    location: "Tamil Nadu, India",
    region: "South",
    bestTime: "Oct - Mar",
    wiki: "Kodaikanal",
    image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
    desc: "Princess of Hill Stations with star-shaped lakes, Coaker's Walk, and Pillar Rocks."
  },
  {
    id: 7,
    name: "Coorg",
    location: "Karnataka, India",
    region: "South",
    bestTime: "Oct - Mar",
    wiki: "Kodagu_district",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    desc: "Coffee plantation capital with Abbey Falls, Iruppu Falls, and misty Brahmagiri ridges."
  },
  {
    id: 10,
    name: "Mysore",
    location: "Karnataka, India",
    region: "South",
    bestTime: "Oct - Mar",
    wiki: "Mysore_Palace",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80",
    desc: "Grand Indo-Saracenic royal palace with intricate heritage halls and evening illumination."
  },
  {
    id: 11,
    name: "Gokarna",
    location: "Karnataka, India",
    region: "South",
    bestTime: "Oct - Mar",
    wiki: "Gokarna,_India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    desc: "Rustic temple town with secluded Om Beach and rocky Arabian Sea cliff treks."
  },
  {
    id: 12,
    name: "Varkala",
    location: "Kerala, India",
    region: "South",
    bestTime: "Nov - Mar",
    wiki: "Varkala",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    desc: "Dramatic red laterite sea cliffs overlooking sandy shores and natural mineral springs."
  },
  {
    id: 13,
    name: "Chikmagalur",
    location: "Karnataka, India",
    region: "South",
    bestTime: "Sep - Mar",
    wiki: "Chikkamagaluru",
    image: "https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&w=800&q=80",
    desc: "Birthplace of Indian coffee, featuring Mullayanagiri Peak and serene estate trails."
  },
  {
    id: 15,
    name: "Rameswaram",
    location: "Tamil Nadu, India",
    region: "South",
    bestTime: "Oct - Apr",
    wiki: "Rameswaram",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    desc: "Sacred island temple town connected by the iconic Pamban railway sea bridge."
  },
  {
    id: 18,
    name: "Athirappilly",
    location: "Kerala, India",
    region: "South",
    bestTime: "Jun - Jan",
    wiki: "Athirappilly_Falls",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
    desc: "Spectacular 80-foot waterfall cascading through dense rainforest canopy."
  },
  {
    id: 20,
    name: "Tirupati",
    location: "Andhra Pradesh, India",
    region: "South",
    bestTime: "Sep - Mar",
    wiki: "Tirupati",
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=800&q=80",
    desc: "Spiritual pilgrimage center set in the sacred hills of Sri Venkateswara."
  },
  {
    id: 21,
    name: "Bekal",
    location: "Kerala, India",
    region: "South",
    bestTime: "Oct - Mar",
    wiki: "Bekal_Fort",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
    desc: "Historic 300-year-old keyhole-shaped coastal fort overlooking Arabian Sea breakers."
  },
  {
    id: 22,
    name: "Yercaud",
    location: "Tamil Nadu, India",
    region: "South",
    bestTime: "Oct - Jun",
    wiki: "Yercaud",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
    desc: "Shevaroy Hills lake retreat known for orange orchards and coffee estates."
  },
  {
    id: 23,
    name: "Dandeli",
    location: "Karnataka, India",
    region: "South",
    bestTime: "Oct - May",
    wiki: "Dandeli",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    desc: "Adventure haven with white-water river rafting on the Kali River and dense teak forests."
  },

  // ================= NORTH INDIA (26 - 50) =================
  {
    id: 26,
    name: "Manali",
    location: "Himachal Pradesh, India",
    region: "North",
    bestTime: "Oct - Jun",
    wiki: "Manali,_Himachal_Pradesh",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    desc: "Snowy Himalayan peaks, cedar valleys, and gateway to Rohtang and Atal Tunnel."
  },
  {
    id: 27,
    name: "Shimla",
    location: "Himachal Pradesh, India",
    region: "North",
    bestTime: "Mar - Jun",
    wiki: "Shimla",
    image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&q=80",
    desc: "Colonial summer capital with the historic Ridge, Mall Road, and mountain railway."
  },
  {
    id: 28,
    name: "Leh Ladakh",
    location: "Ladakh, India",
    region: "North",
    bestTime: "May - Sep",
    wiki: "Pangong_Tso",
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    desc: "High-altitude desert wonderland featuring azure Pangong Lake and monasteries."
  },

  {
    id: 30,
    name: "Agra",
    location: "Uttar Pradesh, India",
    region: "North",
    bestTime: "Oct - Mar",
    wiki: "Taj_Mahal",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    desc: "Home to the ivory-white marble Taj Mahal and historic red sandstone Agra Fort."
  },
  {
    id: 31,
    name: "Jaipur",
    location: "Rajasthan, India",
    region: "North",
    bestTime: "Nov - Feb",
    wiki: "Hawa_Mahal",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    desc: "The Pink City featuring Hawa Mahal, Amer Fort, and royal heritage courtyards."
  },
  {
    id: 32,
    name: "Udaipur",
    location: "Rajasthan, India",
    region: "North",
    bestTime: "Oct - Mar",
    wiki: "City_Palace,_Udaipur",
    image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=80",
    desc: "City of Lakes famed for Lake Pichola and floating marble palaces."
  },
  {
    id: 33,
    name: "Jodhpur",
    location: "Rajasthan, India",
    region: "North",
    bestTime: "Oct - Mar",
    wiki: "Mehrangarh",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
    desc: "The Blue City watched over by the towering battlements of Mehrangarh Fort."
  },

  {
    id: 35,
    name: "Rishikesh",
    location: "Uttarakhand, India",
    region: "North",
    bestTime: "Sep - Apr",
    wiki: "Rishikesh",
    image: "https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=800&q=80",
    desc: "Yoga Capital along the Ganges with suspension bridges and white-water rapids."
  },

  {
    id: 37,
    name: "Mussoorie",
    location: "Uttarakhand, India",
    region: "North",
    bestTime: "Apr - Jun",
    wiki: "Mussoorie",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
    desc: "Queen of the Hills with Kempty Falls and panoramic views of Doon Valley."
  },
  
  {
    id: 39,
    name: "Spiti Valley",
    location: "Himachal Pradesh, India",
    region: "North",
    bestTime: "Jun - Sep",
    wiki: "Spiti_Valley",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
    desc: "Cold desert mountain valley with ancient Key Monastery and high moonscapes."
  },
  {
    id: 40,
    name: "Kasol",
    location: "Himachal Pradesh, India",
    region: "North",
    bestTime: "Apr - Jun",
    wiki: "Kasol",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    desc: "Parvati Valley retreat with pine woods, roaring rapids, and Kheerganga treks."
  },
  {
    id: 41,
    name: "Amritsar",
    location: "Punjab, India",
    region: "North",
    bestTime: "Oct - Mar",
    wiki: "Golden_Temple",
    image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=80",
    desc: "Spiritual sanctuary featuring the illuminated Golden Temple and community langar."
  },
  
  {
    id: 43,
    name: "Pahalgam",
    location: "Jammu & Kashmir, India",
    region: "North",
    bestTime: "Apr - Oct",
    wiki: "Pahalgam",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
    desc: "Valley of Shepherds surrounded by Lidder River pines and Betaab Valley."
  },
  
  {
    id: 45,
    name: "Auli",
    location: "Uttarakhand, India",
    region: "North",
    bestTime: "Dec - Mar",
    wiki: "Auli",
    image: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80",
    desc: "Snow-covered skiing resort with direct views of Nanda Devi peak."
  },
  {
    id: 46,
    name: "Haridwar",
    location: "Uttarakhand, India",
    region: "North",
    bestTime: "Oct - Apr",
    wiki: "Haridwar",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    desc: "Ancient pilgrimage point where the Ganges emerges onto the northern plains."
  },
  {
    id: 47,
    name: "Dalhousie",
    location: "Himachal Pradesh, India",
    region: "North",
    bestTime: "Mar - Jun",
    wiki: "Khajjiar",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
    desc: "Colonial town built across hills, home to mini-Switzerland Khajjiar."
  },
  {
    id: 48,
    name: "Ranikhet",
    location: "Uttarakhand, India",
    region: "North",
    bestTime: "Apr - Jun",
    wiki: "Ranikhet",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    desc: "Cantonment hill station offering views of Western Himalayan peaks."
  },
  {
    id: 49,
    name: "Kullu",
    location: "Himachal Pradesh, India",
    region: "North",
    bestTime: "Oct - Jun",
    wiki: "Kullu",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
    desc: "Valley of the Gods with Beas River waters, apple orchards, and handloom crafts."
  },
  {
    id: 50,
    name: "Pushkar",
    location: "Rajasthan, India",
    region: "North",
    bestTime: "Oct - Mar",
    wiki: "Pushkar",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    desc: "Holy lake town famed for the Brahma Temple and annual desert camel fair."
  },

  // ================= WEST & EAST INDIA (51 - 75) =================
  {
    id: 51,
    name: "Goa",
    location: "Goa, India",
    region: "West",
    bestTime: "Nov - Feb",
    wiki: "Goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    desc: "Golden beaches, Portuguese heritage architecture, and coastal seafood shacks."
  },
  {
    id: 52,
    name: "Lonavala",
    location: "Maharashtra, India",
    region: "West",
    bestTime: "Jul - Oct",
    wiki: "Lonavala",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80",
    desc: "Sahyadri mountain monsoon getaway with waterfalls and Tiger's Leap lookout."
  },
  {
    id: 53,
    name: "Mahabaleshwar",
    location: "Maharashtra, India",
    region: "West",
    bestTime: "Oct - Jun",
    wiki: "Mahabaleshwar",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
    desc: "Western Ghats plateau known for strawberry farms, Venna Lake, and viewpoints."
  },
  
  
  {
    id: 59,
    name: "Darjeeling",
    location: "West Bengal, India",
    region: "East",
    bestTime: "Apr - Jun",
    wiki: "Darjeeling_Himalayan_Railway",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    desc: "Himalayan tea capital with views of Mount Kanchenjunga and Toy Train."
  },
  {
    id: 64,
    name: "Puri",
    location: "Odisha, India",
    region: "East",
    bestTime: "Oct - Feb",
    wiki: "Jagannath_Temple,_Puri",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    desc: "Sacred coastal city of Jagannath Temple and Golden Beach surf waves."
  },
  
  {
    id: 67,
    name: "Tawang",
    location: "Arunachal Pradesh, India",
    region: "East",
    bestTime: "Mar - Oct",
    wiki: "Tawang_Monastery",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
    desc: "High Himalayan plateau housing India's largest Buddhist monastery."
  },
  {
    id: 68,
    name: "Majuli",
    location: "Assam, India",
    region: "East",
    bestTime: "Oct - Mar",
    wiki: "Majuli",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
    desc: "Largest river island in the Brahmaputra, center of Neo-Vaishnavite culture."
  },
  {
    id: 69,
    name: "Pelling",
    location: "Sikkim, India",
    region: "East",
    bestTime: "Sep - May",
    wiki: "Pelling",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    desc: "Hill station offering close panoramic views of Mount Kanchenjunga."
  },
  {
    id: 70,
    name: "Ziro Valley",
    location: "Arunachal Pradesh, India",
    region: "East",
    bestTime: "Mar - Oct",
    wiki: "Ziro",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    desc: "Pine valley home to the Apatani tribe and annual outdoor music festival."
  },
  
  {
    id: 72,
    name: "Digha",
    location: "West Bengal, India",
    region: "East",
    bestTime: "Oct - Feb",
    wiki: "Digha",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    desc: "Flat, hard-sand coastal resort along the Bay of Bengal with casuarina trees."
  },
  {
    id: 73,
    name: "Havelock Island",
    location: "Andaman & Nicobar, India",
    region: "East",
    bestTime: "Nov - Apr",
    wiki: "Havelock_Island",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    desc: "Radhanagar white sand beach and coral reef scuba diving waters."
  },
  

  // ================= INTERNATIONAL (76 - 100) =================
  {
    id: 76,
    name: "Bali",
    location: "Indonesia",
    region: "International",
    bestTime: "Apr - Oct",
    wiki: "Bali",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    desc: "Tropical island with terraced rice paddies, cliff temples, and surf spots."
  },
  {
    id: 77,
    name: "Maldives",
    location: "Maldives",
    region: "International",
    bestTime: "Nov - Apr",
    wiki: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    desc: "Private coral atolls with overwater bungalows over turquoise lagoons."
  },
  {
    id: 78,
    name: "Kyoto",
    location: "Japan",
    region: "International",
    bestTime: "Mar - May",
    wiki: "Kinkaku-ji",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    desc: "Ancient cultural capital famed for Golden Pavilions and bamboo groves."
  },
  {
    id: 79,
    name: "Paris",
    location: "France",
    region: "International",
    bestTime: "Jun - Aug",
    wiki: "Eiffel_Tower",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    desc: "The City of Light known for the Eiffel Tower, the Louvre, and Seine cafes."
  },
  {
    id: 80,
    name: "Zermatt",
    location: "Switzerland",
    region: "International",
    bestTime: "Dec - Apr",
    wiki: "Matterhorn",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
    desc: "Swiss alpine village resting beneath the pyramid peak of the Matterhorn."
  },
  {
    id: 81,
    name: "Santorini",
    location: "Greece",
    region: "International",
    bestTime: "May - Oct",
    wiki: "Oia,_Greece",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    desc: "Whitewashed cliffside villas and blue-domed churches over the Aegean Sea."
  },
  {
    id: 82,
    name: "Machu Picchu",
    location: "Peru",
    region: "International",
    bestTime: "May - Sep",
    wiki: "Machu_Picchu",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
    desc: "15th-century Inca citadel perched on a high ridge above the Sacred Valley."
  },
  {
    id: 83,
    name: "Banff",
    location: "Canada",
    region: "International",
    bestTime: "Jun - Aug",
    wiki: "Moraine_Lake",
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=800&q=80",
    desc: "Glacial turquoise Moraine Lake framed by peaks of the Canadian Rockies."
  },
  {
    id: 84,
    name: "Sydney",
    location: "Australia",
    region: "International",
    bestTime: "Sep - Nov",
    wiki: "Sydney_Opera_House",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
    desc: "Harbour city famous for the sail-shaped Opera House and Bondi Beach."
  },
  {
    id: 85,
    name: "Dubai",
    location: "United Arab Emirates",
    region: "International",
    bestTime: "Nov - Mar",
    wiki: "Burj_Khalifa",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    desc: "Futuristic metropolis with Burj Khalifa, palm islands, and desert dunes."
  },
  {
    id: 86,
    name: "Rome",
    location: "Italy",
    region: "International",
    bestTime: "Apr - Jun",
    wiki: "Colosseum",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    desc: "Eternal City featuring the ancient Colosseum, Roman Forum, and Vatican."
  },
  {
    id: 87,
    name: "Cairo",
    location: "Egypt",
    region: "International",
    bestTime: "Oct - Apr",
    wiki: "Giza_pyramid_complex",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80",
    desc: "Ancient Great Pyramids of Giza, the Great Sphinx, and Nile River."
  },
  {
    id: 88,
    name: "Tokyo",
    location: "Japan",
    region: "International",
    bestTime: "Mar - May",
    wiki: "Tokyo",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    desc: "Ultra-modern capital blending neon skyscrapers with historic Shinto shrines."
  },
  
  {
    id: 90,
    name: "Barcelona",
    location: "Spain",
    region: "International",
    bestTime: "May - Jun",
    wiki: "Sagrada_Fam%C3%ADlia",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80",
    desc: "Catalan capital famed for Antoni Gaudí's Sagrada Família cathedral."
  },
  {
    id: 91,
    name: "Amsterdam",
    location: "Netherlands",
    region: "International",
    bestTime: "Apr - Sep",
    wiki: "Canals_of_Amsterdam",
    image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80",
    desc: "Historic canal ring, gabled townhouses, and bicycle culture."
  },
  {
    id: 92,
    name: "London",
    location: "United Kingdom",
    region: "International",
    bestTime: "May - Sep",
    wiki: "Tower_Bridge",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    desc: "Global cultural center featuring Big Ben, Tower Bridge, and the Thames."
  },
  {
    id: 93,
    name: "New York City",
    location: "United States",
    region: "International",
    bestTime: "Sep - Nov",
    wiki: "Times_Square",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
    desc: "Manhattan skyline, Times Square, Central Park, and the Statue of Liberty."
  },
  {
    id: 94,
    name: "Rio de Janeiro",
    location: "Brazil",
    region: "International",
    bestTime: "Dec - Mar",
    wiki: "Christ_the_Redeemer_(statue)",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80",
    desc: "Christ the Redeemer atop Corcovado and world-famous Copacabana Beach."
  },
  {
    id: 95,
    name: "Reykjavik",
    location: "Iceland",
    region: "International",
    bestTime: "Jun - Aug",
    wiki: "Hallgr%C3%ADmskirkja",
    image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80",
    desc: "Gateway to the Northern Lights, volcanic geysers, and geothermal lagoons."
  },
  {
    id: 96,
    name: "Singapore",
    location: "Singapore",
    region: "International",
    bestTime: "Nov - Jan",
    wiki: "Marina_Bay_Sands",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    desc: "Garden city with futuristic Supertree Grove and Marina Bay Sands."
  },
  {
    id: 97,
    name: "Prague",
    location: "Czech Republic",
    region: "International",
    bestTime: "May - Sep",
    wiki: "Charles_Bridge",
    image: "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=800&q=80",
    desc: "City of a Hundred Spires with historic Charles Bridge and Gothic squares."
  },
  {
    id: 98,
    name: "Venice",
    location: "Italy",
    region: "International",
    bestTime: "Apr - Jun",
    wiki: "Grand_Canal_(Venice)",
    image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=800&q=80",
    desc: "Floating city of gondola canals, St. Mark's Square, and Doge's Palace."
  },
  {
    id: 99,
    name: "Bangkok",
    location: "Thailand",
    region: "International",
    bestTime: "Nov - Feb",
    wiki: "Wat_Arun",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80",
    desc: "Ornate Grand Palace and riverside Wat Arun temple on the Chao Phraya."
  },
  {
    id: 100,
    name: "Queenstown",
    location: "New Zealand",
    region: "International",
    bestTime: "Dec - Feb",
    wiki: "Queenstown,_New_Zealand",
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80",
    desc: "Adventure capital set on Lake Wakatipu beneath the Southern Alps."
  }
];
const FALLBACK_IMG = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80";

// ================= 3. MAIN COMPONENT =================
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSocialHubOpen, setIsSocialHubOpen] = useState(false);

  // Side Drawer
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('account');

  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');
  const [activeMapId, setActiveMapId] = useState(null);
  const [weatherMap, setWeatherMap] = useState({});

  const [posts, setPosts] = useState([
    { _id: '1', author: 'Rahul', location: 'Wayanad', photoUrl: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&auto=format&fit=crop&q=80', experience: 'Misty bamboo forests and pristine sunrise views. The Chembra Peak trail is breathtaking.', rating: 5 },
    { _id: '2', author: 'Ananya', location: 'Manali', photoUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop&q=80', experience: 'Snowy peaks, fresh mountain air, and scenic drives through the Atal Tunnel.', rating: 5 }
  ]);
  const [newPost, setNewPost] = useState({ author: '', location: '', photoUrl: '', experience: '', rating: 5 });

  useEffect(() => {
    const map = {};
    TOP_100_DESTINATIONS.forEach(d => {
      const temp = d.region === 'North' ? Math.floor(Math.random() * 6) + 14 : Math.floor(Math.random() * 5) + 26;
      map[d.id] = `${temp}°C • ${d.region === 'North' ? 'Cool' : 'Clear'}`;
    });
    setWeatherMap(map);

    axios.get('http://localhost:5000/api/posts')
      .then(res => { if (res.data && res.data.length > 0) setPosts(res.data); })
      .catch(() => {});
  }, []);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    const createdPost = { ...newPost, _id: Date.now().toString() };
    setPosts([createdPost, ...posts]);
    axios.post('http://localhost:5000/api/posts', newPost).catch(() => {});
    setNewPost({ author: '', location: '', photoUrl: '', experience: '', rating: 5 });
  };

  const handleDeleteCommunityPost = (postId) => {
    setPosts(posts.filter(p => p._id !== postId));
    axios.delete(`http://localhost:5000/api/posts/${postId}`).catch(() => {});
  };

  const filteredPlaces = TOP_100_DESTINATIONS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.location.toLowerCase().includes(search.toLowerCase());
    const matchesRegion = region === 'All' || item.region === region;
    return matchesSearch && matchesRegion;
  });

  if (showSplash) {
    return <LogoSplashPage onEnterWebsite={() => setShowSplash(false)} />;
  }

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundColor: '#ffffff', minHeight: '100vh', color: '#0f172a', width: '100%', overflowX: 'hidden' }}>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { width: 100%; height: 100%; margin: 0; padding: 0; overflow-x: hidden; scroll-behavior: smooth; }

        .hero-title { font-family: 'Space Grotesk', sans-serif; font-weight: 700; letter-spacing: -1.5px; line-height: 1.1; }
        
        .hero-btn { 
          font-family: 'Plus Jakarta Sans', sans-serif; 
          font-weight: 700; 
          transition: all 0.3s ease; 
        }

        .hero-btn:hover { 
          transform: translateY(-2px); 
          background: #ffffff !important; 
          color: #0f172a !important; 
          box-shadow: 0 12px 25px rgba(255, 255, 255, 0.3) !important; 
        }

        .socialhub-nav-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          background: #0f172a;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .socialhub-nav-btn:hover {
          transform: translateY(-2px);
          background: #1e293b;
        }

        .wiki-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #0f172a;
          background-color: #f1f5f9;
          border: 1px solid #cbd5e1;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .wiki-link-btn:hover {
          background-color: #0f172a;
          color: #ffffff;
          border-color: #0f172a;
        }

        .drawer-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.9rem;
          font-weight: 600;
          color: #334155;
          border: none;
          background: transparent;
          width: 100%;
          text-align: left;
        }

        .drawer-item:hover, .drawer-item.active {
          background-color: #f1f5f9;
          color: #0f172a;
        }

        .drawer-item.active {
          background-color: #0f172a;
          color: #ffffff;
        }
      `}</style>

      {/* Navigation Header */}
      <header style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        padding: '1rem 3rem', backgroundColor: 'rgba(255, 255, 255, 0.98)', 
        backdropFilter: 'blur(12px)', borderBottom: '1px solid #e2e8f0', 
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 
      }}>
        <div onClick={() => setShowSplash(true)} style={{ cursor: 'pointer' }}>
          <TripTaleLogo />
        </div>

        <div style={{ display: 'flex', gap: '1.4rem', alignItems: 'center' }}>
          <a href="#explore" style={{ textDecoration: 'none', color: '#0f172a', fontWeight: '700', fontSize: '0.92rem' }}>
            Destinations
          </a>
          <a href="#feed" style={{ textDecoration: 'none', color: '#0f172a', fontWeight: '700', fontSize: '0.92rem' }}>
            Community Reviews
          </a>
          
          {/* SocialHub Trigger */}
          <button 
            onClick={() => setIsSocialHubOpen(true)} 
            className="socialhub-nav-btn"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>Social Hub</span>
          </button>

          {/* User Sign In / Profile */}
          {user ? (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', color: '#0f172a', background: '#f1f5f9', padding: '6px 16px', borderRadius: '20px', fontSize: '0.9rem' }}>
                {user}
              </span>
              <button 
                onClick={() => setUser(null)}
                style={{ background: 'none', border: '1px solid #0f172a', color: '#0f172a', padding: '6px 14px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700', fontSize: '0.85rem' }}
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setIsAuthModalOpen(true)} 
              style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '9px 22px', borderRadius: '25px', cursor: 'pointer', fontWeight: '700', fontSize: '0.9rem' }}
            >
              Sign In
            </button>
          )}

          {/* Preferences Button */}
          <button 
            onClick={() => setIsDrawerOpen(true)}
            style={{ 
              background: '#f8fafc', border: '1px solid #cbd5e1', 
              borderRadius: '50%', width: '40px', height: '40px', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              cursor: 'pointer', color: '#0f172a'
            }}
            title="Open Control Hub"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ 
        position: 'relative', 
        width: '100vw', 
        height: '100vh', 
        overflow: 'hidden', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        color: '#fff', 
        margin: 0, 
        padding: 0 
      }}>
        <div 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            backgroundImage: 'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=95")',
            backgroundSize: 'cover', 
            backgroundPosition: 'center 40%', 
            zIndex: 1 
          }} 
        />
        
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.5) 0%, rgba(15, 23, 42, 0.85) 100%)', 
          zIndex: 2 
        }} />

        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', padding: '0 1.5rem', maxWidth: '880px' }}>
          <div style={{ 
            display: 'inline-block', 
            padding: '7px 20px', 
            background: 'rgba(255, 255, 255, 0.12)', 
            backdropFilter: 'blur(10px)', 
            border: '1px solid rgba(255, 255, 255, 0.25)', 
            borderRadius: '30px', 
            fontSize: '0.85rem', 
            fontWeight: '700', 
            letterSpacing: '1.2px', 
            textTransform: 'uppercase', 
            marginBottom: '1.5rem' 
          }}>
            Verified Atmospheric Intel & Global Routes
          </div>

          <h1 className="hero-title" style={{ fontSize: '3.6rem', marginBottom: '1.2rem', color: '#ffffff' }}>
            Unfold Extraordinary Expeditions
          </h1>

          <p style={{ fontSize: '1.15rem', color: '#f8fafc', marginBottom: '2.2rem', lineHeight: '1.6', maxWidth: '700px', margin: '0 auto 2.2rem auto', opacity: 0.95 }}>
            Hand-picked worldwide locations complete with live atmospheric metrics, seasonal travel windows, and verified external encyclopedic archives.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            <a 
              href="#explore" 
              className="hero-btn"
              style={{ 
                display: 'inline-block', 
                background: '#0f172a', 
                color: '#ffffff', 
                border: '1px solid #ffffff', 
                padding: '15px 36px', 
                borderRadius: '30px', 
                textDecoration: 'none', 
                fontSize: '1rem', 
                fontWeight: '700', 
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.4)'
              }}
            >
              Explore Destinations
            </a>
          </div>
        </div>
      </section>

      {/* ================= 1. DESTINATIONS DIRECTORY ================= */}
      <main id="explore" style={{ maxWidth: '1240px', margin: '0 auto', padding: '5rem 1.5rem 4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2.2rem', color: '#0f172a', fontWeight: '800', margin: 0 }}>
            Global Destinations Directory
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem', marginTop: '6px' }}>
            Verified Geographic Data, Regional Weather Intel & Historic Overviews
          </p>
        </div>

        {/* Search & Region Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <input 
            placeholder="Search verified locations" 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            style={{ flex: '1 1 320px', padding: '12px 18px', borderRadius: '25px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.92rem', color: '#0f172a' }}
          />

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['All', 'South', 'North', 'West', 'East', 'International'].map(r => (
              <button key={r} onClick={() => setRegion(r)} style={{ background: region === r ? '#0f172a' : '#ffffff', color: region === r ? '#ffffff' : '#0f172a', border: '1px solid #cbd5e1', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700', fontSize: '0.88rem' }}>
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Places Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {filteredPlaces.map(place => (
            <div key={place.id} style={{ background: '#ffffff', borderRadius: '18px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column' }}>
              
              {/* Photo Box with Direct CDN and Anti-Hotlink Policy */}
              <div style={{ height: '210px', width: '100%', position: 'relative', backgroundColor: '#0f172a', overflow: 'hidden' }}>
                <img 
                  src={place.image} 
                  alt={place.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMG;
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                />
                
                <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(4px)', color: '#ffffff', padding: '5px 12px', borderRadius: '14px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  {weatherMap[place.id] || '27°C • Clear'}
                </span>
                
                <span style={{ position: 'absolute', bottom: '12px', left: '12px', background: 'rgba(255, 255, 255, 0.95)', color: '#0f172a', padding: '3px 10px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '700' }}>
                  Peak Season: {place.bestTime}
                </span>
              </div>

              <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.25rem', fontWeight: '800' }}>{place.name}</h3>
                  <a 
                    href={`https://en.wikipedia.org/wiki/${place.wiki}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="wiki-link-btn"
                  >
                    <span>Wikipedia</span>
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>

                <div style={{ fontSize: '0.85rem', color: '#475569', fontWeight: '700' }}> {place.location}</div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155', lineHeight: '1.5' }}>{place.desc}</p>

                <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                  <button 
                    onClick={() => setActiveMapId(activeMapId === place.id ? null : place.id)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '10px',
                      border: '1px solid #0f172a',
                      background: activeMapId === place.id ? '#334155' : '#0f172a',
                      color: '#ffffff',
                      fontWeight: '700',
                      fontSize: '0.85rem',
                      cursor: 'pointer'
                    }}
                  >
                    {activeMapId === place.id ? 'Hide Google Map' : 'Open Google Map'}
                  </button>

                  {activeMapId === place.id && (
                    <div style={{ marginTop: '10px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
                      <iframe
                        title={`Map-${place.name}`}
                        width="100%"
                        height="180"
                        style={{ border: 0 }}
                        loading="lazy"
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(place.name + ' ' + place.location)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                      />
                    </div>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </main>

      {/* ================= 2. COMMUNITY REVIEWS ================= */}
      <section id="feed" style={{ maxWidth: '1240px', margin: '4rem auto 6rem auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#f1f5f9', borderRadius: '30px', color: '#0f172a', fontSize: '0.8rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1rem' }}>
            <span>⭐</span> Unfiltered Regional Feedback
          </div>
          <h2 style={{ fontSize: '2.4rem', color: '#0f172a', fontWeight: '800', margin: 0 }}>
            Explorer Dispatch & Field Reviews
          </h2>
          <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '8px', maxWidth: '640px', margin: '8px auto 0 auto' }}>
            Authentic traveler journals featuring rating metrics, transit realities, terrain advisories, and direct photographic logs.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '3rem', alignItems: 'start' }}>
          
          {/* Submit Review Card */}
          <div style={{ 
            background: '#ffffff', 
            borderRadius: '20px', 
            border: '1px solid #e2e8f0', 
            padding: '2rem', 
            boxShadow: '0 8px 24px rgba(0,0,0,0.03)',
            position: 'sticky',
            top: '100px'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>
              Publish Field Review
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.5rem' }}>
              Submit verified route observations, timings, and photography to SocialHub.
            </p>

            <form onSubmit={handlePostSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>Explorer Name / Call-Sign</label>
                <input 
                  placeholder="e.g. Archana P." 
                  value={newPost.author} 
                  onChange={e => setNewPost({...newPost, author: e.target.value})} 
                  required 
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', color: '#0f172a' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>Destination Landmark</label>
                <input 
                  placeholder="e.g. Wayanad, Kerala or Kyoto, Japan" 
                  value={newPost.location} 
                  onChange={e => setNewPost({...newPost, location: e.target.value})} 
                  required 
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', color: '#0f172a' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>Experience Rating</label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewPost({...newPost, rating: star})}
                      style={{
                        background: (newPost.rating || 5) >= star ? '#0f172a' : '#f1f5f9',
                        border: '1px solid #cbd5e1',
                        color: (newPost.rating || 5) >= star ? '#ffffff' : '#94a3b8',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '700',
                        fontSize: '0.9rem'
                      }}
                    >
                      ★ {star}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>Photo URL</label>
                <input 
                  placeholder="https://images.unsplash.com/..." 
                  value={newPost.photoUrl} 
                  onChange={e => setNewPost({...newPost, photoUrl: e.target.value})} 
                  required 
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', color: '#0f172a' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>Field Observations & Advisories</label>
                <textarea 
                  placeholder="Detail trail conditions, food stalls, timing advisories, or permits..." 
                  value={newPost.experience} 
                  onChange={e => setNewPost({...newPost, experience: e.target.value})} 
                  required 
                  rows={4}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', color: '#0f172a', resize: 'vertical' }} 
                />
              </div>

              <button 
                type="submit" 
                style={{ 
                  background: '#0f172a', 
                  color: '#fff', 
                  border: 'none', 
                  padding: '13px', 
                  borderRadius: '10px', 
                  fontWeight: '800', 
                  cursor: 'pointer', 
                  fontSize: '0.95rem' 
                }}
              >
                Submit Travel Review
              </button>
            </form>
          </div>

          {/* Reviews Stream */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                Live Stream Dispatches ({posts.length})
              </h3>
              <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>Chronological Feed</span>
            </div>

            {posts.map(post => (
              <div 
                key={post._id} 
                style={{ 
                  background: '#ffffff', 
                  borderRadius: '18px', 
                  border: '1px solid #e2e8f0', 
                  overflow: 'hidden', 
                  boxShadow: '0 4px 16px rgba(0,0,0,0.02)'
                }}
              >
                <div style={{ padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1rem' }}>
                      {post.author ? post.author.charAt(0).toUpperCase() : 'T'}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: '#0f172a', fontSize: '0.95rem', fontWeight: '800' }}>
                        @{post.author}
                      </h4>
                      <div style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                        <span> {post.location}</span>
                        <span>•</span>
                        <span style={{ color: '#0f172a', fontWeight: '700' }}>Verified</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ background: '#0f172a', padding: '4px 10px', borderRadius: '20px', color: '#ffffff', fontSize: '0.8rem', fontWeight: '800' }}>
                      ★ {post.rating || 5}.0
                    </div>

                    {user && (
                      <button 
                        onClick={() => handleDeleteCommunityPost(post._id)} 
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontWeight: '700', fontSize: '0.8rem' }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <div style={{ width: '100%', height: '280px', backgroundColor: '#0f172a', overflow: 'hidden' }}>
                  <img 
                    src={post.photoUrl} 
                    alt={post.location} 
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMG; }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                <div style={{ padding: '1.2rem' }}>
                  <p style={{ color: '#334155', margin: 0, lineHeight: '1.6', fontSize: '0.92rem' }}>
                    {post.experience}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.2rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                    <button 
                      onClick={(e) => {
                        e.currentTarget.style.color = '#0f172a';
                        e.currentTarget.innerHTML = 'Helpful (12)';
                      }}
                      style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '6px 12px', fontSize: '0.8rem', fontWeight: '700', color: '#475569', cursor: 'pointer' }}
                    >
                      Helpful (11)
                    </button>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>Verified Dispatch</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. SYSTEM PREFERENCES DRAWER ================= */}
      {isDrawerOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', justifyContent: 'flex-end' }}>
          <div onClick={() => setIsDrawerOpen(false)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(4px)' }} />
          
          <div style={{ 
            position: 'relative', width: '100%', maxWidth: '380px', 
            backgroundColor: '#ffffff', height: '100%', 
            boxShadow: '-10px 0 30px rgba(0,0,0,0.15)', 
            display: 'flex', flexDirection: 'column', zIndex: 10,
            padding: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#0f172a' }} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a', margin: 0 }}>System Preferences</h3>
              </div>
              <button onClick={() => setIsDrawerOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#64748b' }}>
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '20px 0' }}>
              <button onClick={() => setDrawerTab('account')} className={`drawer-item ${drawerTab === 'account' ? 'active' : ''}`}>
                <span>Traveler Profile</span>
              </button>
              <button onClick={() => setDrawerTab('settings')} className={`drawer-item ${drawerTab === 'settings' ? 'active' : ''}`}>
                <span>Telemetry Units</span>
              </button>
              <button onClick={() => setDrawerTab('privacy')} className={`drawer-item ${drawerTab === 'privacy' ? 'active' : ''}`}>
                <span>Help & Support</span>
              </button>
              <button onClick={() => setDrawerTab('help')} className={`drawer-item ${drawerTab === 'help' ? 'active' : ''}`}>
                <span>Documentation</span>
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0', fontSize: '0.88rem' }}>
              {drawerTab === 'account' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'center' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#ffffff', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', fontWeight: 'bold' }}>
                    {user ? user.charAt(0).toUpperCase() : 'A'}
                  </div>
                  <h4 style={{ margin: 0, color: '#0f172a', fontWeight: '700' }}>{user || 'Guest Explorer'}</h4>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.8rem' }}>TripTale Travel Member</p>
                  <button onClick={() => { setIsAuthModalOpen(true); setIsDrawerOpen(false); }} style={{ marginTop: '10px', padding: '10px', borderRadius: '8px', border: '1px solid #0f172a', background: '#0f172a', color: '#ffffff', fontWeight: 'bold', cursor: 'pointer' }}>
                    {user ? 'Switch Active Profile' : 'Sign In to Explorer Account'}
                  </button>
                </div>
              )}

              {drawerTab === 'settings' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <h4 style={{ margin: 0, color: '#0f172a', fontWeight: '700' }}>Environmental Units</h4>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', marginBottom: '4px' }}>Atmospheric Metric</label>
                    <select style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                      <option>Celsius (°C) [Metric]</option>
                      <option>Fahrenheit (°F) [Imperial]</option>
                    </select>
                  </div>
                </div>
              )}

              {drawerTab === 'privacy' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <h4 style={{ margin: 0, color: '#0f172a', fontWeight: '700' }}>Security Parameters</h4>
                  <p style={{ margin: 0, color: '#475569', lineHeight: '1.4' }}>All published dispatches and reviews are verified and distributed across the global traveler index.</p>
                </div>
              )}

              {drawerTab === 'help' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <h4 style={{ margin: 0, color: '#0f172a', fontWeight: '700' }}>Support & Documentation</h4>
                  <p style={{ margin: 0, color: '#475569', lineHeight: '1.4' }}>Need route optimization, API token assistance, or moderation help? Launch our Travel AI Copilot.</p>
                </div>
              )}
            </div>

            <div style={{ paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
              <button onClick={() => setIsDrawerOpen(false)} style={{ width: '100%', padding: '11px', borderRadius: '10px', background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#0f172a', fontWeight: '700', cursor: 'pointer' }}>
                Close Hub
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals & Floating Hubs */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onLoginSuccess={(username) => setUser(username)} />
      
      <InstaSidePanel 
        isOpen={isSocialHubOpen} 
        onClose={() => setIsSocialHubOpen(false)} 
        isLoggedIn={!!user} 
        user={user} 
      />
      
      <TripTaleChatbot />
    </div>
  );
}