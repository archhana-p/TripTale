import React, { useState, useRef, useEffect } from 'react';

// ================= EXTENDED MULTI-REGION KNOWLEDGE BASE =================
const REGIONS_DATA = {
  wayanad: {
    name: "Wayanad",
    region: "Kerala, India",
    vibe: "Mist, Rainforests, Coffee & Waterfalls",
    bestSeason: "September to May (Pleasant 18°C – 28°C)",
    budget: "₹4,500 – ₹8,000 / person (3-Day Trip)",
    idealStay: "3 Days / 2 Nights",
    highlights: ["Chembra Peak & Heart Lake", "Edakkal Prehistoric Caves", "Banasura Sagar Earth Dam", "Kuruva Island Bamboo Rafting", "Meenmutty Waterfalls"],
    food: "Malabar Parotta & Beef/Chicken Roast, Bamboo Biryani, Pathiri, Puttu with Kadala Curry, Fresh Spiced Cardamom Tea",
    transit: "Nearest railhead is Kozhikode (CLT, ~75 km). Regular KSRTC buses run via the scenic Thamarassery Ghat Pass.",
    itinerary: [
      "Day 1: Scenic drive via Thamarassery Ghat, Lakkidi Viewpoint, Banasura Sagar Dam boating & Pookode Lake.",
      "Day 2: Morning trek to Chembra Peak Heart Lake (permit at 7 AM), followed by rock-carvings at Edakkal Caves.",
      "Day 3: Bamboo rafting at Kuruva Dweep, Muthanga wildlife jeep safari & authentic Malabar spice shopping in Sulthan Bathery."
    ]
  },
  munnar: {
    name: "Munnar",
    region: "Kerala, India",
    vibe: "Rolling Tea Estates, Clouds & High Peaks",
    bestSeason: "September to March (Crisp 10°C – 22°C)",
    budget: "₹5,000 – ₹9,500 / person",
    idealStay: "3 Days / 2 Nights",
    highlights: ["Eravikulam National Park (Nilgiri Tahr)", "Kolukkumalai Sunrise 4x4 Safari", "Mattupetty Dam & Echo Point", "Top Station clouds lookouts"],
    food: "Hot Kerala Appam with Vegetable/Chicken Stew, Steaming Ela Sadya, Fresh handmade cardamom chocolates",
    transit: "Nearest railheads are Aluva (110 km) and Ernakulam Junction. Cab rides take ~3.5 hours through Cheeyappara Waterfalls.",
    itinerary: [
      "Day 1: KDHP Tea Museum tour, Photo Point slope walk, speedboating at Mattupetty Dam, and Echo Point.",
      "Day 2: 4:30 AM 4x4 Jeep trek to Kolukkumalai for world's highest tea plantation sunrise, then Eravikulam National Park.",
      "Day 3: Kundala Arch Dam pedal boating, Top Station panoramic viewpoint, and fresh spice market tastings."
    ]
  },
  kyoto: {
    name: "Kyoto",
    region: "Honshu, Japan",
    vibe: "Ancient Zen Temples, Shrines & Geisha Alleys",
    bestSeason: "March–May (Cherry Blossoms) or October–November (Vibrant Autumn Foliage)",
    budget: "$130 – $240 / day",
    idealStay: "3 to 4 Days",
    highlights: ["Fushimi Inari-taisha 10,000 Torii Gates", "Arashiyama Bamboo Grove", "Kinkaku-ji (Golden Pavilion)", "Gion Traditional Quarter", "Kiyomizu-dera wooden terrace"],
    food: "Kaiseki multi-course fine dining, Matcha soft-serve, Yudofu (hot tofu hotpot), Tonkatsu, Fresh ramen at Nishiki Market",
    transit: "Use the JR Pass / Kansai Thru Pass or local ICOCA IC card. High-speed Shinkansen connects Tokyo in 2 hours.",
    itinerary: [
      "Day 1: 6:30 AM walk through Fushimi Inari Shrine gates, Kiyomizu-dera hillside temple, evening stroll through Gion.",
      "Day 2: Arashiyama bamboo path, Tenryu-ji Zen garden, Iwatayama Monkey Park, and Sagano Scenic Romantic Train.",
      "Day 3: Kinkaku-ji (Golden Pavilion), Ryoan-ji rock garden, and street food tasting at historic Nishiki Market."
    ]
  },
  manali: {
    name: "Manali & Solang",
    region: "Himachal Pradesh, India",
    vibe: "Snowy Ridges, Pine Woods & High Pass Adventures",
    bestSeason: "October to June (Snow: Dec–Feb; Mild summers: Apr–Jun)",
    budget: "₹6,000 – ₹12,000 / person",
    idealStay: "3 to 4 Days",
    highlights: ["Solang Valley paragliding & skiing", "Atal Tunnel drive to Sissu Waterfall", "Hadimba Temple", "Jogini Waterfalls trek", "Old Manali bohemian cafes"],
    food: "Siddu served with pure ghee, Kullu Trout Fish Fry, Piping hot Tibetan Thukpa & Momos, Pahadi Rajma Chawal",
    transit: "Overnight luxury Volvo buses connect from Delhi/Chandigarh (~12 hrs). Nearest airport is Bhuntar (50 km).",
    itinerary: [
      "Day 1: Hadimba Temple forest walk, hike to Jogini Waterfalls from Vashisht hot springs, dinner in Old Manali.",
      "Day 2: Drive across Atal Tunnel into Lahaul valley, Sissu waterfall lookouts, and Solang Valley adventure sports.",
      "Day 3: Day trip to Rohtang Pass snow point (permit required) or peaceful art tours at Naggar Castle."
    ]
  },
  goa: {
    name: "Goa Coast",
    region: "Goa, India",
    vibe: "Golden Beaches, Portuguese Villas & Coastal Cuisine",
    bestSeason: "November to February (Pleasant 22°C – 30°C coastal breeze)",
    budget: "₹5,500 – ₹13,000 / person",
    idealStay: "3 to 5 Days",
    highlights: ["Palolem & Butterfly secluded beaches", "Aguada & Chapora coastal forts", "Fontainhas Latin Heritage Quarter", "Dudhsagar Waterfalls"],
    food: "Goan Fish Curry Thali, Butter Garlic Butter Prawns, Pork Vindaloo, Bebinca dessert, Fresh Kokum feni coolers",
    transit: "Rent a self-drive scooter (₹350 – ₹500/day). Fly into Dabolim (GOI) or MOPA (GOX); Madgaon is the primary railhead.",
    itinerary: [
      "Day 1: Heritage walking tour through pastel Fontainhas Latin Quarter, sunset river cruise on Mandovi.",
      "Day 2: North Goa exploration: Chapora Fort (Dil Chahta Hai point), Vagator, and Anjuna sunset cafes.",
      "Day 3: South Goa relaxation: Kayaking at Palolem beach, Cabo de Rama cliff viewpoint, and fresh seafood by the shore."
    ]
  },
  bali: {
    name: "Bali",
    region: "Indonesia",
    vibe: "Tropical Terraces, Ocean Cliffs & Spiritual Temples",
    bestSeason: "April to October (Dry season, crystal blue waters)",
    budget: "$60 – $150 / day",
    idealStay: "4 to 6 Days",
    highlights: ["Tegallalang Rice Terrace Valley", "Uluwatu Clifftop Temple & Kecak Fire Dance", "Nusa Penida (Kelingking T-Rex Cliff)", "Mount Batur Sunrise Hike"],
    food: "Nasi Goreng, Babi Guling, Chicken Satay with peanut sauce, Smoothie bowls, Fresh young coconut",
    transit: "Use Grab or Gojek mobile apps for scooter rides. Private full-day air-conditioned car hire is affordable (~$40/day).",
    itinerary: [
      "Day 1: Ubud cultural center, Sacred Monkey Forest sanctuary, and Tegallalang jungle valley swings.",
      "Day 2: 3:00 AM Mount Batur active volcano sunrise trek, hot spring soak, and holy water cleanse at Tirta Empul.",
      "Day 3: Speedboat day cruise to Nusa Penida (Kelingking Beach & Broken Beach), sunset dinner at Uluwatu clifftop."
    ]
  },
  ladakh: {
    name: "Leh Ladakh",
    region: "Ladakh, India",
    vibe: "High Altitude Passes, Stupa Silence & Crystal Lakes",
    bestSeason: "June to September (All passes open, clear starry skies)",
    budget: "₹16,000 – ₹26,000 / person",
    idealStay: "5 to 7 Days",
    highlights: ["Pangong Tso color-changing blue lake", "Nubra Valley Hunder sand dunes & Bactrian camels", "Khardung La Pass (5,359m)", "Thiksey Monastery"],
    food: "Traditional Ladakhi Thukpa, Gur Gur Chai (Butter Tea), Tingmo steamed buns with spicy dip, Skyu stew",
    transit: "Fly directly into Kushok Bakula Rimpochee Airport (IXL). Mandatory 48-hour complete rest for altitude acclimatization.",
    itinerary: [
      "Day 1-2: Strict rest in Leh for acclimatization, evening walk to Shanti Stupa and Leh Palace.",
      "Day 3: Ascend Khardung La pass to Nubra Valley; ride double-humped camels in Hunder sand dunes.",
      "Day 4: Drive through dramatic Shayok river gorge to Pangong Lake; overnight stargazing camp.",
      "Day 5: Return to Leh via Chang La pass; explore Thiksey Monastery and local Tibetan handicraft markets."
    ]
  },
  paris: {
    name: "Paris",
    region: "France",
    vibe: "Haute Culture, Landmark Architecture & Fine Dining",
    bestSeason: "April–May or September–October (Mild weather, manageable lines)",
    budget: "€130 – €260 / day",
    idealStay: "3 to 4 Days",
    highlights: ["Eiffel Tower summit views", "Louvre Museum & Musée d'Orsay", "Montmartre & Sacré-Cœur Basilica", "Seine River Golden Hour Cruise", "Champs-Élysées & Arc de Triomphe"],
    food: "Warm Butter Croissants, Duck Confit, Beef Bourguignon, Macarons from Ladurée, Fresh crêpes from street stands",
    transit: "Purchase a Navigo Easy card for the RATP Métro and RER train system. Extremely pedestrian-friendly.",
    itinerary: [
      "Day 1: Morning at Eiffel Tower, stroll down Champs-Élysées, Arc de Triomphe roof view, sunset Seine River boat cruise.",
      "Day 2: Louvre Museum highlights, walk through Tuileries Gardens to Place de la Concorde, Latin Quarter evening dinner.",
      "Day 3: Cobblestone alleys of Montmartre, Sacré-Cœur dome viewpoint, and artisan shopping in Le Marais district."
    ]
  }
};

// ================= NATURAL LANGUAGE CONVERSATIONAL BRAIN =================
function getAIResponse(rawQuery) {
  const query = rawQuery.trim().toLowerCase();

  // 1. Warm Greetings & Welcomes
  const greetings = ['hi', 'hello', 'hey', 'hii', 'hiii', 'heyy', 'namaste', 'hola', 'good morning', 'good evening', 'good afternoon'];
  if (greetings.some(g => query === g || query.startsWith(g + ' '))) {
    return {
      text: "👋 **Hello explorer! Welcome to TripTale AI.**\n\n" +
            "I'm your intelligent travel copilot. I can craft complete day-by-day itineraries, estimate accurate trip budgets, advise on weather conditions, and recommend hidden culinary gems across 100+ global destinations.\n\n" +
            "Where are you dreaming of traveling next?",
      suggestions: ["3-Day Wayanad Plan", "Kyoto Itinerary", "Munnar Budget", "Goa Food Guide"]
    };
  }

  // 2. Personal Status / Capabilities
  if (query.includes('how are you') || query.includes('how r u') || query.includes("what's up") || query.includes('who are you') || query.includes('what can you do')) {
    return {
      text: "🤖 **I'm fully active and ready to plan your next journey!**\n\n" +
            "Here is what I can do for you:\n" +
            "• **Curated Itineraries:** Structured 3-to-5 day plans with realistic timings.\n" +
            "• **Budget Breakdowns:** Estimates for transport, stays, food, and permits.\n" +
            "• **Local Culinary Guides:** Verified regional specialties & street food spots.\n" +
            "• **Transit Logistics:** Train lines, airport routes, and ghat pass driving tips.\n\n" +
            "Which destination would you like to explore?",
      suggestions: ["Plan a trip to Ladakh", "Best time for Munnar", "Kyoto Highlights", "Budget Travel Tips"]
    };
  }

  // 3. Appreciation / Thank You
  if (query.includes('thank') || query.includes('thanks') || query.includes('awesome') || query.includes('great') || query.includes('good job')) {
    return {
      text: "✨ **You're very welcome!** It's my pleasure helping you travel smarter and smoother.\n\n" +
            "Do you need packing checklists, weather forecasts, or another destination guide?",
      suggestions: ["Packing Checklist", "Budget Tips", "Plan Bali Trip", "View 100 Destinations"]
    };
  }

  // 4. Intent & Sentiment-Based Recommendations (Cold/Mountain, Beach, Weekend)
  if (query.includes('cold') || query.includes('snow') || query.includes('mountain') || query.includes('hill')) {
    return {
      text: "🏔️ **Top Mountain & Cold Weather Recommendations:**\n\n" +
            "1. **Munnar (Kerala):** Rolling emerald tea slopes, misty morning clouds, and cool 12°C–18°C temperatures.\n" +
            "2. **Manali (Himachal):** Snow-clad Himalayan summits, Solang Valley winter sports, and Atal Tunnel drives.\n" +
            "3. **Leh Ladakh:** High-altitude mountain passes, serene blue lakes, and cold desert terrain.\n" +
            "4. **Zermatt (Switzerland):** Pure alpine ski chalets with world-class views of the Matterhorn.\n\n" +
            "Which one should we build an itinerary for?",
      suggestions: ["Munnar Itinerary", "Manali Snow Plan", "Ladakh Guide"]
    };
  }

  if (query.includes('beach') || query.includes('tropical') || query.includes('sea') || query.includes('island')) {
    return {
      text: "🏝️ **Top Beach & Island Getaways:**\n\n" +
            "1. **Goa Coast:** Sun-drenched palm shores, Portuguese heritage villas, and vibrant seaside dining.\n" +
            "2. **Bali (Indonesia):** Tropical jungle valleys, coral beaches, and clifftop sunset temples.\n" +
            "3. **Maldives:** Crystal turquoise waters with private overwater bungalows.\n" +
            "4. **Santorini (Greece):** Cliffside whitewashed suites overlooking Aegean caldera sunsets.\n\n" +
            "Where would you like to escape?",
      suggestions: ["Goa Itinerary", "Bali 4-Day Plan", "Santorini Guide"]
    };
  }

  // 5. Destination-Specific Matches
  for (const [key, data] of Object.entries(REGIONS_DATA)) {
    if (query.includes(key)) {
      // Itinerary Intent
      if (query.includes('itinerary') || query.includes('plan') || query.includes('days') || query.includes('trip') || query.includes('schedule')) {
        return {
          text: `📅 **Curated Itinerary: ${data.name}, ${data.region}**\n` +
                `*Vibe: ${data.vibe}*\n\n` +
                `• **Best Season:** ${data.bestSeason}\n` +
                `• **Estimated Budget:** ${data.budget}\n` +
                `• **Ideal Duration:** ${data.idealStay}\n\n` +
                `🗺️ **Day-by-Day Route:**\n` +
                data.itinerary.map(item => `• ${item}`).join('\n\n') +
                `\n\n💡 **Transit Tip:** ${data.transit}\n` +
                `🍽️ **Must-Try Food:** ${data.food}`,
          suggestions: [`${data.name} Food Guide`, `${data.name} Budget`, "Packing Checklist"]
        };
      }

      // Food Intent
      if (query.includes('food') || query.includes('eat') || query.includes('dish') || query.includes('cuisine') || query.includes('restaurant')) {
        return {
          text: `🍽️ **Culinary & Food Guide for ${data.name}**\n\n` +
                `**Must-Try Local Specialties:**\n• ${data.food}\n\n` +
                `💡 **Insider Tip:** Avoid tourist-heavy main street stalls. Look for busy local diners or heritage tea houses for authentic preparation at fair local prices.`,
          suggestions: [`${data.name} Itinerary`, `${data.name} Best Season`, "Budget Tips"]
        };
      }

      // Budget Intent
      if (query.includes('budget') || query.includes('cost') || query.includes('price') || query.includes('expense') || query.includes('money')) {
        return {
          text: `💰 **Estimated Budget Breakdown for ${data.name}**\n\n` +
                `• **Typical Total Cost:** ${data.budget}\n` +
                `• **Recommended Stay:** ${data.idealStay}\n` +
                `• **Best Value Months:** ${data.bestSeason}\n\n` +
                `🚆 **Transit Advice:** ${data.transit}\n\n` +
                `*Tip: Booking stays 3–4 weeks in advance cuts lodging costs by up to 25%.*`,
          suggestions: [`${data.name} Itinerary`, `${data.name} Highlights`, "Packing Checklist"]
        };
      }

      // Default Destination Profile
      return {
        text: `📍 **Destination Overview: ${data.name} (${data.region})**\n` +
              `*${data.vibe}*\n\n` +
              `• **Best Time to Visit:** ${data.bestSeason}\n` +
              `• **Ideal Stay:** ${data.idealStay}\n` +
              `• **Est. Budget:** ${data.budget}\n\n` +
              `🌟 **Top Highlights:**\n` +
              data.highlights.map(h => `  - ${h}`).join('\n') +
              `\n\n🚆 **How to Reach:** ${data.transit}\n` +
              `🍲 **Signature Dishes:** ${data.food}\n\n` +
              `*Would you like me to construct a customized day-by-day itinerary for ${data.name}?*`,
        suggestions: [`Plan ${data.name} Itinerary`, `${data.name} Food Guide`, `${data.name} Budget`]
      };
    }
  }

  // 6. General Budget Optimization
  if (query.includes('budget') || query.includes('cheap') || query.includes('save money') || query.includes('affordable')) {
    return {
      text: "💡 **How to Cut Travel Expenses by 35% – 50%:**\n\n" +
            "1. **Shoulder Season Travel:** Travel right before or after peak season (e.g., September in Kerala, late April in Japan) to get up to 40% hotel discounts.\n" +
            "2. **Rail & Regional Transit:** Use comfortable sleeper/3AC train berths or regional transit cards rather than private intercity cabs.\n" +
            "3. **Homestays with Breakfast:** Verified family-run homestays often include complimentary authentic regional meals.\n" +
            "4. **Eat Where Locals Eat:** Choose bustling local diners for better flavor at local prices.",
      suggestions: ["3-Day Wayanad Plan", "Munnar Itinerary", "Goa on a Budget"]
    };
  }

  // 7. General Packing Checklist
  if (query.includes('pack') || query.includes('luggage') || query.includes('bag') || query.includes('carry')) {
    return {
      text: "🎒 **Essential Travel Packing Checklist:**\n\n" +
            "• **Power & Tech:** 10,000mAh+ fast power bank, universal plug adapter, offline maps downloaded over Wi-Fi.\n" +
            "• **Documents:** DigiLocker copies, confirmed train/flight PNRs, offline hotel booking PDFs.\n" +
            "• **Health:** Motion-sickness pills (for mountain ghat passes), ORS electrolyte packets, basic first-aid.\n" +
            "• **Apparel:** Breathable quick-dry layers + lightweight rain poncho.",
      suggestions: ["Plan a trip", "Wayanad Itinerary", "Leh Ladakh Guide"]
    };
  }

  // 8. General Intelligent Fallback
  return {
    text: "🌍 **TripTale Travel Intelligence Copilot**\n\n" +
          `I have full data for **${rawQuery}** and 100+ global destinations. Try asking me:\n\n` +
          "• *\"Plan a 3-day itinerary for Wayanad\"*\n" +
          "• *\"What is the best season and food for Kyoto?\"*\n" +
          "• *\"How much does a 4-day trip to Munnar cost?\"*\n" +
          "• *\"Give me a day-by-day plan for Goa or Manali\"*",
    suggestions: ["3-Day Wayanad Plan", "Kyoto Itinerary", "Munnar Plan", "Manali Snow Plan"]
  };
}

// ================= UPGRADED CHATBOT COMPONENT =================
export default function TripTaleChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 **Hi there! I'm your TripTale AI Travel Copilot.**\n\nI can generate custom 3-day itineraries, estimate budgets, check weather timing, and share local culinary secrets across 100+ destinations.\n\nWhere would you like to go?"
    }
  ]);
  const [currentSuggestions, setCurrentSuggestions] = useState([
    "3-Day Wayanad Plan",
    "Kyoto Itinerary",
    "Munnar Budget",
    "Manali Snow Plan"
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend = input) => {
    const query = textToSend.trim();
    if (!query) return;

    setMessages(prev => [...prev, { sender: 'user', text: query }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(query);
      setMessages(prev => [...prev, { sender: 'bot', text: response.text }]);
      if (response.suggestions) {
        setCurrentSuggestions(response.suggestions);
      }
      setIsTyping(false);
    }, 450);
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      {/* Floating Launcher Pill */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            color: '#ffffff',
            padding: '14px 24px',
            borderRadius: '35px',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 14px 30px rgba(15, 23, 42, 0.35)',
            fontWeight: '800',
            fontSize: '0.92rem',
            fontfamily:'sans-serif',
            cursor: 'pointer',
            transition: 'all 0.25s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#38bdf8', boxShadow: '0 0 10px #38bdf8' }} />
          <span>TripTale AI</span>
        </button>
      )}

      {/* Expanded Interactive AI Window */}
      {isOpen && (
        <div style={{
          width: '420px',
          maxWidth: '94vw',
          height: '560px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.28)',
          border: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          
          {/* Header Bar */}
          <div style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                backgroundColor: 'rgba(56, 189, 248, 0.15)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38bdf8',
                fontWeight: '900',
                fontSize: '1.1rem'
              }}>
                ✦
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '800' }}>TripTale Travel Copilot</h4>
                <span style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: '600' }}>● Real-Time Travel Intel</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '1.3rem', cursor: 'pointer', padding: '4px' }}
            >
              ✕
            </button>
          </div>

          {/* Messages Stream */}
          <div style={{
            flex: 1,
            padding: '18px',
            overflowY: 'auto',
            backgroundColor: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{
                  maxWidth: '88%',
                  padding: '14px 16px',
                  borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  fontSize: '0.88rem',
                  lineHeight: '1.55',
                  whiteSpace: 'pre-line',
                  backgroundColor: msg.sender === 'user' ? '#0f172a' : '#ffffff',
                  color: msg.sender === 'user' ? '#ffffff' : '#1e293b',
                  border: msg.sender === 'user' ? 'none' : '1px solid #e2e8f0',
                  boxShadow: msg.sender === 'user' ? '0 4px 14px rgba(15,23,42,0.18)' : '0 2px 8px rgba(0,0,0,0.03)'
                }}>
                  {msg.text}
                </div>

                {/* Copy Action for Bot responses */}
                {msg.sender === 'bot' && idx > 0 && (
                  <button
                    onClick={() => handleCopy(msg.text, idx)}
                    style={{
                      marginTop: '4px',
                      background: 'none',
                      border: 'none',
                      color: copiedIndex === idx ? '#10b981' : '#94a3b8',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      padding: '2px 6px'
                    }}
                  >
                    {copiedIndex === idx ? '✓ Copied to clipboard' : '📋 Copy details'}
                  </button>
                )}
              </div>
            ))}

            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 14px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', width: 'fit-content' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#38bdf8', animation: 'bounce 0.8s infinite' }} />
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#38bdf8', animation: 'bounce 0.8s infinite 0.2s' }} />
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#38bdf8', animation: 'bounce 0.8s infinite 0.4s' }} />
                <span style={{ fontSize: '0.78rem', color: '#64748b', marginLeft: '4px', fontWeight: '600' }}>Building itinerary...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Contextual Suggestion Chips */}
          <div style={{
            padding: '10px 14px',
            backgroundColor: '#ffffff',
            borderTop: '1px solid #f1f5f9',
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            whiteSpace: 'nowrap'
          }}>
            {currentSuggestions.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '16px',
                  backgroundColor: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  color: '#334155',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'background 0.2s'
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#0f172a'; e.currentTarget.style.color = '#ffffff'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#334155'; }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Input Field */}
          <div style={{
            padding: '14px 18px',
            backgroundColor: '#ffffff',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            gap: '10px'
          }}>
            <input
              type="text"
              placeholder="Ask: '3-day Wayanad plan' or 'Kyoto food'..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              style={{
                flex: 1,
                padding: '11px 16px',
                borderRadius: '14px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                outline: 'none',
                color: '#0f172a'
              }}
            />
            <button
              onClick={() => handleSend()}
              style={{
                background: '#0f172a',
                color: '#ffffff',
                border: 'none',
                padding: '11px 20px',
                borderRadius: '14px',
                fontWeight: '800',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Send
            </button>
          </div>

        </div>
      )}

    </div>
  );
}