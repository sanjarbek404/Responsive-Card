import React from 'react';

interface CardData {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

const cards: CardData[] = [
  {
    id: 1,
    title: "Mountain Retreat",
    description: "Escape to the serene mountains and enjoy the breathtaking views and crisp air.",
    imageUrl: "https://picsum.photos/seed/mountain/400/300"
  },
  {
    id: 2,
    title: "Ocean Breeze",
    description: "Relax by the ocean, feel the sand between your toes, and listen to the waves.",
    imageUrl: "https://picsum.photos/seed/ocean/400/300"
  },
  {
    id: 3,
    title: "Forest Explorer",
    description: "Discover hidden trails and ancient trees in the heart of the dense forest.",
    imageUrl: "https://picsum.photos/seed/forest/400/300"
  },
  {
    id: 4,
    title: "City Lights",
    description: "Experience the vibrant nightlife and bustling streets of the modern metropolis.",
    imageUrl: "https://picsum.photos/seed/city/400/300"
  },
  {
    id: 5,
    title: "Desert Oasis",
    description: "Find peace in the vast desert landscapes and stunning sunset colors.",
    imageUrl: "https://picsum.photos/seed/desert/400/300"
  },
  {
    id: 6,
    title: "Winter Wonderland",
    description: "Embrace the chill with snow-capped peaks and cozy cabin evenings.",
    imageUrl: "https://picsum.photos/seed/winter/400/300"
  },
  {
    id: 7,
    title: "Tropical Paradise",
    description: "Unwind under palm trees with crystal clear waters and endless sunshine.",
    imageUrl: "https://picsum.photos/seed/tropical/400/300"
  },
  {
    id: 8,
    title: "Historic Journey",
    description: "Step back in time and explore ancient ruins and historical monuments.",
    imageUrl: "https://picsum.photos/seed/history/400/300"
  },
  {
    id: 9,
    title: "Countryside Charm",
    description: "Enjoy the simple life with rolling hills, farms, and fresh local produce.",
    imageUrl: "https://picsum.photos/seed/country/400/300"
  },
  {
    id: 10,
    title: "Jungle Safari",
    description: "Embark on an adventure to spot exotic wildlife in their natural habitat.",
    imageUrl: "https://picsum.photos/seed/jungle/400/300"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Discover Destinations
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Explore our curated list of beautiful places around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {cards.map((card) => (
            <div 
              key={card.id} 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={card.imageUrl} 
                  alt={card.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600 text-base flex-1">{card.description}</p>
                <button className="mt-6 w-full py-2.5 px-4 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
