const WORDS = [
  { pool: ["Pizza", "Burger", "Pasta", "Sandwich"] },
  { pool: ["Ice Cream", "Milkshake", "Cake", "Frozen Yogurt"] },
  { pool: ["Biryani", "Pulao", "Fried Rice", "Kebab"] },
  { pool: ["Coffee", "Tea", "Hot Chocolate", "Latte"] },
  { pool: ["Dosa", "Idli", "Vada", "Chapathi"] },

  { pool: ["Beach", "Island", "Resort", "Seashore"] },
  { pool: ["Airport", "Railway Station", "Bus Stand", "Terminal"] },
  { pool: ["School", "College", "University", "Classroom"] },
  { pool: ["Hospital", "Clinic", "Medical Center", "Emergency Room"] },
  { pool: ["Mall", "Market", "Shopping Center", "Plaza"] },

  { pool: ["Dog", "Wolf", "Fox", "Cat"] },
  { pool: ["Lion", "Tiger", "Leopard", "Cheetah"] },
  { pool: ["Elephant", "Rhino", "Hippo", "Buffalo"] },
  { pool: ["Eagle", "Falcon", "Hawk", "Vulture"] },
  { pool: ["Shark", "Dolphin", "Whale", "Seal"] },

  { pool: ["Doctor", "Nurse", "Surgeon", "Physician"] },
  { pool: ["Teacher", "Professor", "Tutor", "Lecturer"] },
  { pool: ["Engineer", "Developer", "Technician", "Architect"] },
  { pool: ["Chef", "Cook", "Baker", "Culinary Artist"] },
  { pool: ["Police Officer", "Detective", "Inspector", "Constable"] },

  { pool: ["Phone", "Tablet", "Laptop", "Smartwatch"] },
  { pool: ["Chair", "Sofa", "Stool", "Bench"] },
  { pool: ["Bottle", "Cup", "Mug", "Glass"] },
  { pool: ["Pen", "Pencil", "Marker", "Highlighter"] },
  { pool: ["Bag", "Backpack", "Suitcase", "Handbag"] },

  { pool: ["Avengers", "Justice League", "X-Men", "Superheroes"] },
  { pool: ["Harry Potter", "Percy Jackson", "Lord of the Rings", "Fantasy Saga"] },
  { pool: ["Titanic", "The Notebook", "Romantic Movie", "Love Story"] },
  { pool: ["Inception", "Interstellar", "Sci-Fi Movie", "Time Travel Film"] },
  { pool: ["Jurassic Park", "King Kong", "Monster Movie", "Creature Film"] },

  { pool: ["Football", "Cricket", "Basketball", "Hockey"] },
  { pool: ["Chess", "Checkers", "Board Game", "Strategy Game"] },
  { pool: ["Video Game", "Console Game", "PC Game", "Mobile Game"] },
  { pool: ["Hide and Seek", "Tag", "Outdoor Game", "Kids Game"] },
  { pool: ["Card Game", "Poker", "Uno", "Playing Cards"] },

  { pool: ["Google", "Search Engine", "Web Browser", "Internet Tool"] },
  { pool: ["Instagram", "Social Media", "Online Platform", "App"] },
  { pool: ["YouTube", "Video Platform", "Streaming Site", "Content App"] },
  { pool: ["Email", "Messaging App", "Chat Platform", "Communication Tool"] },
  { pool: ["WiFi", "Internet Connection", "Network", "Router"] },

  { pool: ["Moon", "Mars", "Planet", "Space Object"] },
  { pool: ["Sun", "Star", "Galaxy", "Universe"] },
  { pool: ["Gravity", "Force", "Physics Concept", "Science Law"] },
  { pool: ["Atom", "Molecule", "Chemical Element", "Particle"] },
  { pool: ["Robot", "AI", "Machine", "Automation"] },

  { pool: ["King", "Queen", "Royal Family", "Monarchy"] },
  { pool: ["War", "Battle", "Conflict", "Fight"] },
  { pool: ["Revolution", "Uprising", "Rebellion", "Movement"] },
  { pool: ["Ancient Civilization", "Empire", "Dynasty", "Kingdom"] },
  { pool: ["Freedom", "Independence", "Rights", "Liberty"] },

  { pool: ["Ghost", "Spirit", "Haunted", "Paranormal"] },
  { pool: ["Zombie", "Undead", "Apocalypse", "Horror Creature"] },
  { pool: ["Vampire", "Werewolf", "Mythical Creature", "Monster"] },
  { pool: ["Wizard", "Magician", "Sorcerer", "Spell Caster"] },
  { pool: ["Dragon", "Phoenix", "Mythical Beast", "Legendary Creature"] },

  { pool: ["Alarm Clock", "Timer", "Reminder", "Wake-up Tool"] },
  { pool: ["Mirror", "Reflection", "Glass Surface", "Looking Glass"] },
  { pool: ["Key", "Lock", "Security Tool", "Access Item"] },
  { pool: ["Map", "GPS", "Navigation Tool", "Directions"] },
  { pool: ["Camera", "Photograph", "Picture", "Lens"] },

  { pool: ["Rain", "Storm", "Thunder", "Lightning"] },
  { pool: ["Snow", "Ice", "Winter", "Cold Weather"] },
  { pool: ["Desert", "Sand", "Dry Land", "Arid Region"] },
  { pool: ["Forest", "Jungle", "Woods", "Rainforest"] },
  { pool: ["Mountain", "Hill", "Peak", "Highland"] },

  { pool: ["Party", "Celebration", "Event", "Festival"] },
  { pool: ["Birthday", "Anniversary", "Special Day", "Occasion"] },
  { pool: ["Wedding", "Marriage", "Ceremony", "Reception"] },
  { pool: ["Vacation", "Holiday", "Trip", "Travel"] },
  { pool: ["Sleepover", "Hangout", "Get-together", "Meetup"] }, // <-- Added comma here

  { pool: ["Netflix", "Prime Video", "Hotstar", "YouTube", "Streaming"] },
  { pool: ["Reality Show", "Game Show", "Talent Show", "Competition", "Elimination"] },
  { pool: ["Thriller", "Mystery", "Crime", "Emotional", "Psychological"] },
  { pool: ["Plot Twist", "Cliffhanger", "Reveal", "Finale", "Happy Ending"] },

  { pool: ["Hotel", "Hostel", "Resort", "Homestay", "Tent"] },
  { pool: ["Beach", "Mountains", "Forest", "Desert", "Hill Station"] },
  { pool: ["Adventure", "Trekking", "Hiking", "Camping", "Exploring"] },
  { pool: ["Tourist", "Local", "Guide", "Backpacker", "Nomad"] },
  { pool: ["Souvenir", "Shopping", "Street Market", "Local Food", "Memories"] },

  { pool: ["New York", "London", "Paris", "Tokyo", "Dubai"] },
  { pool: ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad"] },
  { pool: ["Kochi", "Trivandrum", "Kozhikode", "Thrissur", "Kollam"] },

  { pool: ["Drishyam", "Oppam", "Pulimurugan", "Hridhayam", "Dies Irae"] },
  { pool: ["Premam", "Bangalore Days", "Ustad Hotel", "Charlie", "Maheshinte Prathikaaram"] },
  { pool: ["Minnal Murali", "Sarvam Maya", "Romancham", "Android Kunjappan", "Manichithrathazhu"] },
  { pool: ["Nivin Pauly", "Fahadh Faasil", "Dulquer Salmaan", "Mohanlal", "Mammootty"] } // <-- Removed trailing comma for clean end
];