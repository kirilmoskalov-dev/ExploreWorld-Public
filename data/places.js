const places = [
    {
        id: "eiffel-tower",
        name: "Eiffel Tower",
        city: "Paris",
        country: "France",
        image: "../images/eiffel-tower1.jpg",
        intro: "Discover one of the world's most iconic landmarks.",
        history: "The Eiffel Tower was built for the 1889 World's Fair in Paris.",
        facts: [
            { label: "Opened", value: "1889" },
            { label: "Height", value: "330 metres" },
            { label: "Location", value: "Paris, France" }
        ],
        address: "Champ de Mars, Paris, France",
        openingHours: "Check the official website before visiting.",
        travelTip: "Book tickets in advance during busy seasons."
    },

    {
        id: "louvre-museum",
        name: "Louvre Museum",
        city: "Paris",
        country: "France",
        image: "../images/louvre1.jpg",
        intro: "Explore one of the world's most famous art museums, home to the Mona Lisa.",
        history: "The Louvre began as a fortress in the late 12th century and later became a royal palace before opening as a museum in 1793.",
        facts: [
            { label: "Opened as a museum", value: "1793" },
            { label: "Famous artwork", value: "Mona Lisa" },
            { label: "Location", value: "Paris, France" }
        ],
        address: "Rue de Rivoli, Paris, France",
        openingHours: "Check the official website before visiting.",
        travelTip: "Book tickets in advance and allow several hours to explore the museum."
    },

    {
        id: "notre-dame",
        name: "Notre-Dame",
        city: "Paris",
        country: "France",
        image: "../images/notre-dame1.jpg",
        intro: "Discover the magnificent Notre-Dame Cathedral, one of the most famous Gothic landmarks in Paris.",
        history: "Construction of Notre-Dame began in 1163. The cathedral is famous for its Gothic architecture and long history.",
        facts: [
            { label: "Construction began", value: "1163" },
            { label: "Architecture", value: "French Gothic" },
            { label: "Location", value: "Île de la Cité, Paris" }
        ],
        address: "6 Parvis Notre-Dame, Place Jean-Paul II, Paris, France",
        openingHours: "Check the official website before visiting.",
        travelTip: "Visit early in the day and check visitor information before your trip."
    },

    {
        id: "montmartre",
        name: "Montmartre",
        city: "Paris",
        country: "France",
        image: "../images/montmartre1.jpg",
        intro: "Explore Montmartre, a charming Parisian neighbourhood known for its artistic history, narrow streets, and beautiful views.",
        history: "Montmartre became famous as a home for artists, writers, and painters, including many who worked there in the late 19th and early 20th centuries.",
        facts: [
            { label: "Famous landmark", value: "Sacré-Cœur Basilica" },
            { label: "Known for", value: "Art and historic streets" },
            { label: "Location", value: "18th arrondissement, Paris" }
        ],
        address: "Montmartre, 75018 Paris, France",
        openingHours: "The neighbourhood is accessible at all times; individual attractions have their own opening hours.",
        travelTip: "Explore the small streets around Place du Tertre and visit Sacré-Cœur for panoramic views."
    },

    {
        id: "arc-de-triomphe",
        name: "Arc de Triomphe",
        city: "Paris",
        country: "France",
        image: "../images/arc-de-triomphe-inside1.jpg",
        intro: "Discover one of France's most iconic monuments and enjoy panoramic views of Paris.",
        history: "Commissioned by Napoleon in 1806, the Arc de Triomphe was inaugurated in 1836 to honour the French armies.",
        facts: [
            { label: "Inaugurated", value: "1836" },
            { label: "Height", value: "About 50 metres" },
            { label: "Location", value: "Place Charles de Gaulle, Paris" }
        ],
        address: "Place Charles de Gaulle, 75008 Paris, France",
        openingHours: "Check the official website before visiting.",
        travelTip: "Use the underground pedestrian passage to reach the monument safely."
    },
    {
        id: "jardin-du-luxembourg",
        name: "Jardin du Luxembourg",
        city: "Paris",
        country: "France",
        image: "../images/jardin-du-luxembourg-inside1.jpg",
        intro: "Relax in one of Paris's most loved gardens, filled with fountains, statues, and tree-lined paths.",
        history: "The garden was created in 1612 for Marie de' Medici around the Luxembourg Palace.",
        facts: [
            { label: "Created", value: "1612" },
            { label: "Area", value: "About 25 hectares" },
            { label: "Location", value: "6th arrondissement, Paris" }
        ],
        address: "Jardin du Luxembourg, Paris, France",
        openingHours: "Opening hours change with the seasons; check the official website.",
        travelTip: "Visit the Medici Fountain and take time to enjoy the gardens."
    },
    {
        id: "palace-of-versailles",
        name: "Palace of Versailles",
        city: "Paris",
        country: "France",
        image: "../images/palace-of-versailles-inside1.jpg",
        intro: "Step into the world of French royalty at the magnificent Palace of Versailles.",
        history: "Versailles developed from a royal hunting lodge into a grand palace under Louis XIV.",
        facts: [
            { label: "Royal residence", value: "From 1682" },
            { label: "Famous room", value: "Hall of Mirrors" },
            { label: "Location", value: "Versailles, near Paris" }
        ],
        address: "Place d'Armes, 78000 Versailles, France",
        openingHours: "The palace is generally closed on Mondays; check the official website before visiting.",
        travelTip: "Reserve a time slot in advance and allow plenty of time for the palace and gardens."
    },

    {
        id: "pont-alexandre-iii",
        name: "Pont Alexandre III",
        city: "Paris",
        country: "France",
        image: "../images/pont-alexandre-iii1.jpg",

        intro: "Pont Alexandre III is one of the most beautiful bridges in Paris. It crosses the Seine River and is famous for its golden statues, elegant lamps, and magnificent architecture.",

        history: "The bridge was built in the late 19th century and opened in 1900 for the Paris World's Fair. It symbolized the friendship between France and Russia and was named after Russian Emperor Alexander III.",

        facts: [
            { label: "Opened", value: "1900" },
            { label: "Length", value: "152 meters" },
            { label: "River", value: "Seine" }
        ],

        address: "Pont Alexandre III, Paris, France",
        openingHours: "Open 24 hours",
        travelTip: "Visit around sunset when the warm light highlights the golden decorations. Take photos of the Seine and the surrounding architecture.",
    },
    {

        id: "tokyo-tower",
        name: "Tokyo Tower",
        city: "Tokyo",
        country: "Japan",
        image: "../images/tokyo-tower-cover1.jpg",

        intro: "Tokyo Tower is one of Japan's most recognizable landmarks. Inspired by the Eiffel Tower, this red and white tower offers spectacular panoramic views of Tokyo and its impressive skyline.",

        history: "Tokyo Tower was completed in 1958 as a broadcasting and observation tower. Standing 333 meters tall, it became a symbol of Japan's post-war recovery and technological progress.",

        facts: [
            { label: "Height", value: "333 meters" },
            { label: "Completed", value: "1958" },
            { label: "Main attraction", value: "Observation decks" }
        ],

        address: "4 Chome-2-8 Shibakoen, Minato City, Tokyo, Japan",
        openingHours: "Usually 9:00 AM – 11:00 PM; check official hours",
        travelTip: "Visit around sunset to enjoy daytime and nighttime views of Tokyo. On clear days, you may even see Mount Fuji."
    },

    {
        id: "senso-ji",
        name: "Senso-ji Temple",
        city: "Tokyo",
        country: "Japan",
        image: "../images/senso-ji-cover1.jpg",

        intro: "Senso-ji is Tokyo's oldest Buddhist temple and one of its most popular cultural attractions. Located in Asakusa, it is famous for its giant red lantern, traditional architecture, and lively shopping street.",

        history: "According to tradition, Senso-ji was founded in 628 after two fishermen discovered a statue of Kannon in the Sumida River. Over the centuries, the temple became an important religious and cultural landmark. Its main buildings were reconstructed after World War II.",

        facts: [
            { label: "Founded", value: "628 (tradition)" },
            { label: "Religion", value: "Buddhism" },
            { label: "Famous landmark", value: "Kaminarimon Gate" }
        ],

        address: "2 Chome-3-1 Asakusa, Taito City, Tokyo, Japan",
        openingHours: "Temple grounds open 24 hours; main hall usually 6:00 AM – 5:00 PM (6:30 AM opening in winter)",
        travelTip: "Visit early in the morning to avoid large crowds and enjoy the peaceful atmosphere. Explore Nakamise Street for traditional Japanese snacks."
    },

    {
        id: "shibuya-crossing",
        name: "Shibuya Crossing",
        city: "Tokyo",
        country: "Japan",
        image: "../images/shibuya-crossing-cover1.jpg",

        intro: "Shibuya Crossing is one of Tokyo's most famous and energetic locations. Thousands of pedestrians cross the intersection during busy periods, surrounded by giant digital screens, colorful advertisements, and modern shopping centers.",

        history: "Shibuya developed into a major commercial and entertainment district during the 20th century. As the area around Shibuya Station became increasingly busy, the crossing grew into an internationally recognized symbol of modern Tokyo.",

        facts: [
            { label: "Location", value: "Shibuya District" },
            { label: "Type", value: "Scramble crossing" },
            { label: "Nearby landmark", value: "Hachiko Statue" }
        ],

        address: "Shibuya Station Hachiko Exit, Shibuya City, Tokyo, Japan",
        openingHours: "Open 24 hours",
        travelTip: "Visit after sunset to see the neon lights and giant screens. For an elevated view, explore nearby observation spots or cafés."
    },

    {
        id: "tokyo-skytree",
        name: "Tokyo Skytree",
        city: "Tokyo",
        country: "Japan",
        image: "../images/tokyo-skytree-cover1.jpg",

        intro: "Tokyo Skytree is the tallest structure in Japan and one of Tokyo's most impressive modern landmarks. Its observation decks offer breathtaking views of the city skyline and Mount Fuji on clear days.",

        history: "Tokyo Skytree opened in 2012 as a television broadcasting and observation tower. Built to improve broadcasting coverage in the growing city, it quickly became a major tourist attraction and a symbol of modern Japanese engineering.",

        facts: [
            { label: "Height", value: "634 meters" },
            { label: "Opened", value: "2012" },
            { label: "Observation decks", value: "350 m and 450 m" }
        ],

        address: "1 Chome-1-2 Oshiage, Sumida City, Tokyo, Japan",
        openingHours: "Hours vary by date; check official website",
        travelTip: "Visit on a clear day for the best panoramic views. Arriving before sunset lets you experience Tokyo in daylight and after dark."
    },

    {
        id: "big-ben",
        name: "Big Ben",
        city: "London",
        country: "United Kingdom",
        image: "../images/big-ben1.jpg",

        intro: "Big Ben is one of London's most famous landmarks and an iconic symbol of the United Kingdom. Located beside the River Thames, the magnificent clock tower is admired for its Gothic Revival architecture, impressive clock faces, and historic bells.",

        history: "The Elizabeth Tower was completed in 1859 as part of the rebuilt Palace of Westminster. Although Big Ben technically refers to the Great Bell inside the tower, the name is commonly used for the entire structure. The tower was renamed Elizabeth Tower in 2012 to honor Queen Elizabeth II's Diamond Jubilee.",

        facts: [
            { label: "Completed", value: "1859" },
            { label: "Height", value: "96 meters" },
            { label: "Official tower name", value: "Elizabeth Tower" }
        ],

        address: "Elizabeth Tower, Palace of Westminster, London SW1A 0AA, United Kingdom",
        openingHours: "Exterior visible at all times; guided tours require advance booking",
        travelTip: "Visit Westminster Bridge for a beautiful view of the clock tower and the Houses of Parliament. Early morning is ideal for taking photographs with fewer crowds."
    },

    {
        id: "tower-bridge",
        name: "Tower Bridge",
        city: "London",
        country: "United Kingdom",
        image: "../images/tower-bridge-cover1.jpg",

        intro: "Tower Bridge is one of London's most recognizable landmarks. Spanning the River Thames, this magnificent Victorian bridge features two impressive towers, elevated walkways, and a unique mechanism that allows the roadway to open for passing ships.",

        history: "Tower Bridge was officially opened in 1894 after eight years of construction. Designed to improve transportation across the Thames while allowing large ships to reach London's busy docks, it became a remarkable example of Victorian engineering. Today, the bridge is both an important crossing and a popular tourist attraction.",

        facts: [
            { label: "Opened", value: "1894" },
            { label: "Length", value: "244 meters" },
            { label: "Main attraction", value: "Glass-floor walkways" }
        ],

        address: "Tower Bridge Road, London SE1 2UP, United Kingdom",
        openingHours: "Bridge crossing open 24 hours; Tower Bridge Exhibition usually 9:30 AM – 6:00 PM",
        travelTip: "Walk across the bridge to admire the Thames, then visit the upper walkways for panoramic views. Check the official bridge lift schedule to watch the roadway open for a passing vessel."
    },

    {
        id: "buckingham-palace",
        name: "Buckingham Palace",
        city: "London",
        country: "United Kingdom",
        image: "../images/buckingham-palace-cover1.jpg",

        intro: "Buckingham Palace is one of the most famous royal residences in the world. Located in the heart of London, it serves as the official London residence of the British monarch and is known for its magnificent architecture, royal ceremonies, and beautiful surroundings.",

        history: "Originally built as Buckingham House in 1703, the building was acquired by King George III in 1761. It became the official London residence of the British monarch in 1837, during the reign of Queen Victoria. Over the centuries, the palace has hosted important royal events, state visits, and national celebrations.",

        facts: [
            { label: "Originally built", value: "1703" },
            { label: "Royal residence since", value: "1837" },
            { label: "Number of rooms", value: "775" }
        ],

        address: "Buckingham Palace, London SW1A 1AA, United Kingdom",
        openingHours: "State Rooms open on selected dates; check the official visitor schedule",
        travelTip: "Visit the palace gates and the Victoria Memorial for memorable photographs. Check the Changing of the Guard schedule in advance, as ceremonies do not take place every day."
    },

    {
        id: "tower-of-london",
        name: "Tower of London",
        city: "London",
        country: "United Kingdom",
        image: "../images/tower-of-london-cover1.jpg",

        intro: "The Tower of London is a historic fortress located beside the River Thames. Famous for its medieval architecture, fascinating royal history, and the Crown Jewels, it is one of the most important historic attractions in the United Kingdom.",

        history: "Construction of the White Tower began in the 1070s under William the Conqueror. Over the centuries, the Tower of London served as a royal residence, fortress, prison, and treasury. Many significant events in British history took place within its walls. Today, it is a UNESCO World Heritage Site and a popular museum.",

        facts: [
            { label: "Construction began", value: "1070s" },
            { label: "UNESCO status", value: "World Heritage Site" },
            { label: "Famous treasure", value: "Crown Jewels" }
        ],

        address: "Tower of London, London EC3N 4AB, United Kingdom",
        openingHours: "Opening times vary by season and day; check the official website",
        travelTip: "Arrive early to explore the Crown Jewels before the busiest crowds. Join a Yeoman Warder tour to discover fascinating stories about the fortress and its royal history."
    },

    {
        id: "statue-of-liberty",
        name: "Statue of Liberty",
        city: "New York City",
        country: "United States",
        image: "../images/statue-of-liberty-cover1.jpg",

        intro: "The Statue of Liberty is one of the most famous monuments in the world and a powerful symbol of freedom and hope. Standing on Liberty Island in New York Harbor, the statue welcomes visitors with its impressive design and fascinating history.",

        history: "The Statue of Liberty was a gift from France to the United States and was officially dedicated in 1886. Designed by French sculptor Frédéric Auguste Bartholdi, the monument celebrates liberty and the friendship between the two nations. Over time, it became an important symbol of immigration and opportunity in America.",

        facts: [
            { label: "Dedicated", value: "1886" },
            { label: "Height with pedestal", value: "93 meters" },
            { label: "Gift from", value: "France" }
        ],

        address: "Liberty Island, New York, NY 10004, United States",
        openingHours: "Island access follows ferry schedules; check official visiting hours",
        travelTip: "Book ferry tickets in advance, especially during busy seasons. Visit early in the morning for smaller crowds and beautiful views of the Manhattan skyline."
    },

    {
        id: "times-square",
        name: "Times Square",
        city: "New York City",
        country: "United States",
        image: "../images/times-square-cover1.jpg",

        intro: "Times Square is one of the most exciting and recognizable places in New York City. Famous for its enormous digital billboards, bright lights, Broadway theaters, and energetic crowds, it captures the unforgettable atmosphere of Manhattan.",

        history: "The area was renamed Times Square in 1904 after The New York Times moved its headquarters to the neighborhood. During the 20th century, it became a major center for entertainment, theaters, and advertising. Today, Times Square is internationally famous for its New Year's Eve celebrations.",

        facts: [
            { label: "Renamed", value: "1904" },
            { label: "Location", value: "Midtown Manhattan" },
            { label: "Famous event", value: "New Year's Eve Ball Drop" }
        ],

        address: "Times Square, Manhattan, New York, NY 10036, United States",
        openingHours: "Public square accessible 24 hours",
        travelTip: "Visit after sunset to experience the incredible neon lights and giant screens. Explore nearby Broadway theaters for a memorable evening in New York."
    },

    {
        id: "central-park",
        name: "Central Park",
        city: "New York City",
        country: "United States",
        image: "../images/central-park-cover1.jpg",

        intro: "Central Park is a beautiful green oasis in the heart of Manhattan. Surrounded by towering skyscrapers, the park offers peaceful lakes, scenic walking paths, gardens, bridges, and open spaces where visitors can relax and enjoy nature.",

        history: "Central Park was established in 1857 and designed primarily by Frederick Law Olmsted and Calvert Vaux. Created to provide New Yorkers with a large public green space, it gradually became one of the most famous urban parks in the world. Today, it is an essential part of the city's cultural and recreational life.",

        facts: [
            { label: "Established", value: "1857" },
            { label: "Area", value: "843 acres" },
            { label: "Location", value: "Manhattan" }
        ],

        address: "Central Park, New York, NY, United States",
        openingHours: "Daily, 6:00 AM – 1:00 AM",
        travelTip: "Explore Bethesda Terrace, Bow Bridge, and the Great Lawn. Spring and autumn are especially beautiful seasons for photography and relaxing walks."
    },

    {
        id: "empire-state-building",
        name: "Empire State Building",
        city: "New York City",
        country: "United States",
        image: "../images/empire-state-building-cover1.jpg",

        intro: "The Empire State Building is one of the most iconic skyscrapers in the world. Rising above Midtown Manhattan, this magnificent Art Deco landmark offers spectacular observation decks with breathtaking panoramic views of New York City.",

        history: "The Empire State Building was completed in 1931 during the Great Depression. Constructed in just over a year, it became the tallest building in the world at the time and remained an important symbol of American ambition and architectural achievement. Today, it is one of New York's most beloved landmarks.",

        facts: [
            { label: "Completed", value: "1931" },
            { label: "Architectural height", value: "381 meters" },
            { label: "Main observation deck", value: "86th floor" }
        ],

        address: "20 W 34th Street, New York, NY 10001, United States",
        openingHours: "Observation deck hours vary by date; check official website",
        travelTip: "Visit shortly before sunset to enjoy the city skyline during daylight, golden hour, and nighttime. Book tickets in advance to secure your preferred time."
    },

    {
        id: "brooklyn-bridge",
        name: "Brooklyn Bridge",
        city: "New York City",
        country: "United States",
        image: "../images/brooklyn-bridge-cover1.jpg",

        intro: "Brooklyn Bridge is one of New York City's most famous architectural landmarks. Connecting Manhattan and Brooklyn across the East River, the bridge is admired for its magnificent stone towers, suspension cables, and spectacular skyline views.",

        history: "Brooklyn Bridge officially opened in 1883 after approximately 14 years of construction. Designed by John A. Roebling and completed under the leadership of his son Washington Roebling, it was a groundbreaking engineering achievement. The bridge became an enduring symbol of New York's growth and innovation.",

        facts: [
            { label: "Opened", value: "1883" },
            { label: "Total length", value: "1,834 meters" },
            { label: "Connects", value: "Manhattan and Brooklyn" }
        ],

        address: "Brooklyn Bridge, New York, NY, United States",
        openingHours: "Pedestrian walkway accessible 24 hours",
        travelTip: "Walk across the bridge early in the morning or around sunset for unforgettable views. Visit Brooklyn Bridge Park afterward to photograph the Manhattan skyline."
    },

    {
        id: "one-world-trade-center",
        name: "One World Trade Center",
        city: "New York City",
        country: "United States",
        image: "../images/one-world-trade-center-cover1.jpg",

        intro: "One World Trade Center is the tallest building in the United States and a remarkable symbol of resilience and renewal. Located in Lower Manhattan, the skyscraper features modern architecture and the One World Observatory, offering extraordinary views of New York City.",

        history: "One World Trade Center was constructed as part of the redevelopment of the World Trade Center site following the September 11, 2001 attacks. The building officially opened in 2014. Its symbolic height of 1,776 feet represents the year of American independence and reflects the city's determination to rebuild.",

        facts: [
            { label: "Opened", value: "2014" },
            { label: "Height", value: "541 meters" },
            { label: "Observation floors", value: "100–102" }
        ],

        address: "285 Fulton Street, New York, NY 10007, United States",
        openingHours: "One World Observatory hours vary by date; check official website",
        travelTip: "Visit One World Observatory on a clear day for panoramic views of Manhattan and New York Harbor. Allow extra time to explore the nearby 9/11 Memorial."
    },

    {
        id: "colosseum",
        name: "Colosseum",
        city: "Rome",
        country: "Italy",
        image: "../images/colosseum-cover1.jpg",

        intro: "The Colosseum is one of the most famous ancient monuments in the world and a remarkable symbol of Rome. This enormous amphitheater attracts millions of visitors who come to admire its impressive architecture and discover the fascinating history of the Roman Empire.",

        history: "Construction of the Colosseum began around AD 72 under Emperor Vespasian, and it was inaugurated in AD 80 under Emperor Titus. The amphitheater hosted gladiatorial contests, public spectacles, and other events. Despite centuries of earthquakes and damage, it remains one of the greatest achievements of ancient Roman engineering.",

        facts: [
            { label: "Opened", value: "AD 80" },
            { label: "Original capacity", value: "Around 50,000 spectators" },
            { label: "Original name", value: "Flavian Amphitheatre" }
        ],

        address: "Piazza del Colosseo, 1, 00184 Rome, Italy",
        openingHours: "Opening hours vary by season; check the official website",
        travelTip: "Book tickets in advance and visit early in the morning to avoid large crowds. Combine your visit with the nearby Roman Forum and Palatine Hill."
    },

    {
        id: "trevi-fountain",
        name: "Trevi Fountain",
        city: "Rome",
        country: "Italy",
        image: "../images/trevi-fountain-cover1.jpg",

        intro: "The Trevi Fountain is one of the most beautiful and famous fountains in the world. Located in the historic center of Rome, this magnificent Baroque masterpiece features dramatic sculptures, flowing water, and an unforgettable atmosphere.",

        history: "The Trevi Fountain was designed by architect Nicola Salvi in the 18th century and completed in 1762 by Giuseppe Pannini. Built at the end of the ancient Aqua Virgo aqueduct, the fountain became a celebrated example of Baroque art. According to popular tradition, tossing a coin into the fountain promises a future return to Rome.",

        facts: [
            { label: "Completed", value: "1762" },
            { label: "Architectural style", value: "Baroque" },
            { label: "Famous tradition", value: "Coin tossing" }
        ],

        address: "Piazza di Trevi, 00187 Rome, Italy",
        openingHours: "The fountain is visible throughout the day; close-access rules may vary",
        travelTip: "Visit early in the morning for photographs with fewer people. Check current visitor access rules before your trip, and never enter the fountain."
    },

    {
        id: "pantheon-rome",
        name: "Pantheon",
        city: "Rome",
        country: "Italy",
        image: "../images/pantheon-rome-cover1.jpg",

        intro: "The Pantheon is one of the best-preserved buildings from ancient Rome. Famous for its magnificent columns, enormous concrete dome, and circular opening known as the oculus, this architectural masterpiece continues to amaze visitors nearly two thousand years after its construction.",

        history: "The original Pantheon was built during the reign of Augustus, but the present structure was largely reconstructed under Emperor Hadrian around AD 118–125. Originally associated with Roman religious traditions, it was converted into a Christian church in the early 7th century. Its remarkable preservation makes it one of Rome's greatest historical treasures.",

        facts: [
            { label: "Current building", value: "Around AD 118–125" },
            { label: "Dome diameter", value: "About 43 meters" },
            { label: "Famous feature", value: "Central oculus" }
        ],

        address: "Piazza della Rotonda, 00186 Rome, Italy",
        openingHours: "Usually 9:00 AM – 7:00 PM; check official hours and religious services",
        travelTip: "Look up at the extraordinary dome and its central oculus. Visit Piazza della Rotonda afterward to enjoy the historic atmosphere and nearby cafés."
    },

    {
        id: "roman-forum",
        name: "Roman Forum",
        city: "Rome",
        country: "Italy",
        image: "../images/roman-forum-cover1.jpg",

        intro: "The Roman Forum is one of the most important archaeological sites in Italy. Located in the heart of ancient Rome, this fascinating area contains the ruins of temples, government buildings, monuments, and public spaces that once formed the center of Roman political and social life.",

        history: "The Roman Forum developed over many centuries and became the political, religious, and commercial heart of the Roman Republic and Empire. Important ceremonies, public speeches, elections, and celebrations took place here. After the decline of the Roman Empire, many structures fell into ruin, but archaeological excavations have revealed much of the site's extraordinary history.",

        facts: [
            { label: "Historical role", value: "Political and civic center" },
            { label: "Civilization", value: "Ancient Rome" },
            { label: "Nearby landmark", value: "Palatine Hill" }
        ],

        address: "Via della Salara Vecchia, 5/6, 00186 Rome, Italy",
        openingHours: "Opening hours vary by season; check the official archaeological park website",
        travelTip: "Wear comfortable shoes and bring drinking water, especially in summer. Combine your visit with the Colosseum and Palatine Hill to explore ancient Rome."
    },

    {
        id: "spanish-steps",
        name: "Spanish Steps",
        city: "Rome",
        country: "Italy",
        image: "../images/spanish-steps-cover1.jpg",

        intro: "The Spanish Steps are one of Rome's most elegant and recognizable landmarks. This beautiful monumental staircase connects Piazza di Spagna with the Trinità dei Monti church, creating a popular destination surrounded by historic buildings, fashionable streets, and charming Roman architecture.",

        history: "The Spanish Steps were constructed between 1723 and 1725, designed by architect Francesco de Sanctis. The staircase was built to connect the square below with the church above. Over the centuries, it became a famous gathering place for artists, travelers, and visitors from around the world.",

        facts: [
            { label: "Completed", value: "1725" },
            { label: "Number of steps", value: "135" },
            { label: "Connects", value: "Piazza di Spagna and Trinità dei Monti" }
        ],

        address: "Piazza di Spagna, 00187 Rome, Italy",
        openingHours: "Public staircase generally accessible 24 hours; restrictions may apply",
        travelTip: "Visit in the morning for beautiful photographs and fewer crowds. Remember that sitting on the historic steps is prohibited."
    },

    {
        id: "castel-sant-angelo",
        name: "Castel Sant'Angelo",
        city: "Rome",
        country: "Italy",
        image: "../images/castel-sant-angelo-cover1.jpg",

        intro: "Castel Sant'Angelo is a magnificent historic fortress overlooking the Tiber River in Rome. Originally built as an imperial mausoleum, the castle later served as a fortress, papal residence, and prison. Today, it is a fascinating museum offering panoramic views of the city.",

        history: "Construction began around AD 123 under Emperor Hadrian, who intended the building to serve as a mausoleum for himself and his family. Over the centuries, the structure was transformed into a military fortress and later connected to the Vatican through a fortified passageway. Its long and varied history makes it one of Rome's most remarkable landmarks.",

        facts: [
            { label: "Construction began", value: "Around AD 123" },
            { label: "Original purpose", value: "Imperial mausoleum" },
            { label: "Famous connection", value: "Passetto di Borgo" }
        ],

        address: "Lungotevere Castello, 50, 00193 Rome, Italy",
        openingHours: "Museum hours vary; check the official website before visiting",
        travelTip: "Walk across Ponte Sant'Angelo to admire the castle and its beautiful surroundings. Visit the upper terrace for impressive views of Rome and St. Peter's Basilica."
    },

    {
        id: "sagrada-familia",
        name: "Sagrada Família",
        city: "Barcelona",
        country: "Spain",
        image: "../images/sagrada-familia-cover1.jpg",

        intro: "The Sagrada Família is one of the most extraordinary architectural landmarks in the world. Designed by Antoni Gaudí, this magnificent basilica is famous for its towering spires, intricate facades, colorful stained-glass windows, and unique combination of Gothic and Art Nouveau influences.",

        history: "Construction of the Sagrada Família began in 1882, and Antoni Gaudí took over the project in 1883. He dedicated much of his later life to the basilica, creating an innovative design inspired by nature and religious symbolism. Construction continued long after his death in 1926, making the building an enduring symbol of Barcelona.",

        facts: [
            { label: "Construction began", value: "1882" },
            { label: "Famous architect", value: "Antoni Gaudí" },
            { label: "Architectural style", value: "Catalan Modernisme" }
        ],

        address: "Carrer de Mallorca, 401, 08013 Barcelona, Spain",
        openingHours: "Opening hours vary by season; check the official website",
        travelTip: "Book tickets in advance and visit during daylight to admire the colorful stained-glass windows. Take time to explore both the Nativity and Passion facades."
    },

    {
        id: "park-guell",
        name: "Park Güell",
        city: "Barcelona",
        country: "Spain",
        image: "../images/park-guell-cover1.jpg",

        intro: "Park Güell is one of Barcelona's most colorful and imaginative attractions. Designed by Antoni Gaudí, the park features beautiful mosaics, unusual architectural structures, winding pathways, and spectacular panoramic views of the city.",

        history: "Park Güell was originally planned as a residential development commissioned by Eusebi Güell in the early 20th century. Antoni Gaudí designed the site between 1900 and 1914, combining architecture with natural landscapes. The project was later transformed into a public park, which officially opened in 1926.",

        facts: [
            { label: "Construction period", value: "1900–1914" },
            { label: "Opened as public park", value: "1926" },
            { label: "Famous architect", value: "Antoni Gaudí" }
        ],

        address: "Carrer d'Olot, 08024 Barcelona, Spain",
        openingHours: "Visitor access hours vary by season; check the official website",
        travelTip: "Reserve tickets for the monumental area in advance. Visit in the morning for comfortable temperatures and beautiful views over Barcelona."
    },

    {
        id: "casa-batllo",
        name: "Casa Batlló",
        city: "Barcelona",
        country: "Spain",
        image: "../images/casa-batllo-cover1.jpg",

        intro: "Casa Batlló is one of the most remarkable examples of Antoni Gaudí's creativity. Located on Passeig de Gràcia, this extraordinary building is famous for its colorful facade, flowing organic shapes, imaginative interiors, and dragon-inspired rooftop.",

        history: "The original building was constructed in 1877, but Antoni Gaudí completely redesigned it between 1904 and 1906 for the Batlló family. Inspired by nature and Catalan legends, he transformed the building into a masterpiece of Modernisme. Today, Casa Batlló is part of a UNESCO World Heritage Site.",

        facts: [
            { label: "Redesigned", value: "1904–1906" },
            { label: "Architect", value: "Antoni Gaudí" },
            { label: "Famous feature", value: "Dragon-inspired roof" }
        ],

        address: "Passeig de Gràcia, 43, 08007 Barcelona, Spain",
        openingHours: "Usually open daily; check the official website for current visiting hours",
        travelTip: "Book tickets online and explore the immersive interior experience. Visit in the evening to admire the illuminated facade from Passeig de Gràcia."
    },

    {
        id: "la-rambla",
        name: "La Rambla",
        city: "Barcelona",
        country: "Spain",
        image: "../images/la-rambla-cover1.jpg",

        intro: "La Rambla is one of Barcelona's most famous and lively streets. This beautiful pedestrian boulevard stretches through the heart of the city, offering historic architecture, shops, cafés, street activity, and access to popular attractions such as La Boqueria Market.",

        history: "La Rambla developed along the route of a former stream that once marked the edge of medieval Barcelona. Over the centuries, it became an important public promenade and a center of social and cultural life. Today, the boulevard is one of the city's most visited destinations.",

        facts: [
            { label: "Length", value: "About 1.2 kilometers" },
            { label: "Location", value: "Central Barcelona" },
            { label: "Nearby attraction", value: "La Boqueria Market" }
        ],

        address: "La Rambla, 08002 Barcelona, Spain",
        openingHours: "Public boulevard accessible 24 hours",
        travelTip: "Explore the boulevard during the day and visit La Boqueria Market for local food. Keep your belongings secure, especially in crowded areas."
    },

    {
        id: "gothic-quarter",
        name: "Gothic Quarter",
        city: "Barcelona",
        country: "Spain",
        image: "../images/gothic-quarter-cover1.jpg",

        intro: "The Gothic Quarter is one of Barcelona's most atmospheric historic neighborhoods. Its narrow streets, hidden squares, medieval buildings, and impressive Gothic architecture create a fascinating journey through the city's rich past.",

        history: "The Gothic Quarter stands on the site of the ancient Roman settlement of Barcino. During the Middle Ages, the area became an important center of religious and civic life. Although many buildings have medieval origins, parts of the neighborhood's present Gothic appearance were restored or redesigned during the 19th and 20th centuries.",

        facts: [
            { label: "Ancient origin", value: "Roman Barcino" },
            { label: "Famous landmark", value: "Barcelona Cathedral" },
            { label: "Historic district", value: "Ciutat Vella" }
        ],

        address: "Barri Gòtic, Ciutat Vella, 08002 Barcelona, Spain",
        openingHours: "Public streets accessible 24 hours; attraction hours vary",
        travelTip: "Explore the narrow streets on foot and discover hidden squares, historic cafés, and Barcelona Cathedral. Early morning is perfect for peaceful photographs."
    },

    {
        id: "montjuic-castle",
        name: "Montjuïc Castle",
        city: "Barcelona",
        country: "Spain",
        image: "../images/montjuic-castle-cover1.jpg",

        intro: "Montjuïc Castle is a historic fortress overlooking Barcelona and the Mediterranean Sea. Located on Montjuïc Hill, the castle offers fascinating military history, impressive stone walls, and spectacular panoramic views of the city and harbor.",

        history: "The first military fortification on Montjuïc Hill was built in 1640 during the Catalan Revolt. The fortress was later expanded and rebuilt, taking much of its present form in the 18th century. Over the years, it served military and political purposes before becoming a cultural and historical attraction.",

        facts: [
            { label: "First fortification", value: "1640" },
            { label: "Location", value: "Montjuïc Hill" },
            { label: "Main attraction", value: "Panoramic city views" }
        ],

        address: "Carretera de Montjuïc, 66, 08038 Barcelona, Spain",
        openingHours: "Opening hours vary by season; check the official website",
        travelTip: "Visit on a clear day to enjoy views of Barcelona and the Mediterranean Sea. Combine your visit with a walk around Montjuïc Hill and its beautiful gardens."
    },

    {
        id: "erasmus-bridge",
        name: "Erasmus Bridge",
        city: "Rotterdam",
        country: "Netherlands",
        image: "../images/erasmus-bridge-cover1.jpg",

        intro: "The Erasmus Bridge is one of Rotterdam's most recognizable landmarks. This elegant white cable-stayed bridge crosses the Nieuwe Maas River and connects the city center with the modern Kop van Zuid district. Its distinctive design and impressive skyline views make it a favorite destination for visitors and photographers.",

        history: "The Erasmus Bridge officially opened in 1996 and was designed by Dutch architect Ben van Berkel. The bridge became an important symbol of Rotterdam's modern transformation and urban development. Its graceful asymmetrical pylon earned it the nickname 'The Swan' because of its resemblance to a swan's neck.",

        facts: [
            { label: "Opened", value: "1996" },
            { label: "Length", value: "802 meters" },
            { label: "Nickname", value: "The Swan" }
        ],

        address: "Erasmusbrug, 3011 Rotterdam, Netherlands",
        openingHours: "Public bridge accessible 24 hours",
        travelTip: "Visit around sunset for beautiful photographs of the bridge and Rotterdam's skyline. Walk across to Kop van Zuid to explore the modern waterfront."
    },

    {
        id: "cube-houses",
        name: "Cube Houses",
        city: "Rotterdam",
        country: "Netherlands",
        image: "../images/cube-houses-cover1.jpg",

        intro: "The Cube Houses are among Rotterdam's most unusual architectural attractions. These bright yellow houses are tilted at dramatic angles and supported by hexagonal columns. Their creative design makes them one of the city's most photographed landmarks.",

        history: "The Cube Houses were designed by Dutch architect Piet Blom and completed in the 1980s. Blom imagined the houses as an urban forest, with each cube representing a tree. The project became a famous example of experimental architecture and Rotterdam's innovative approach to city design.",

        facts: [
            { label: "Architect", value: "Piet Blom" },
            { label: "Completed", value: "1984" },
            { label: "Dutch name", value: "Kubuswoningen" }
        ],

        address: "Overblaak 70, 3011 MH Rotterdam, Netherlands",
        openingHours: "Exterior accessible daily; Show Cube House visiting hours vary",
        travelTip: "Explore the houses from the outside and visit the Show Cube House to discover what living inside one of these unusual buildings looks like."
    },

    {
        id: "markthal",
        name: "Markthal",
        city: "Rotterdam",
        country: "Netherlands",
        image: "../images/markthal-cover1.jpg",

        intro: "Markthal is one of Rotterdam's most impressive modern buildings and a paradise for food lovers. Its enormous horseshoe-shaped structure contains a lively indoor market filled with international food stalls, restaurants, and specialty shops. The colorful artwork covering the interior ceiling makes the building especially memorable.",

        history: "Markthal opened in 2014 and was designed by the Dutch architectural firm MVRDV. The building combines a public food market with apartments and other facilities. Its enormous ceiling artwork, called 'Horn of Plenty', was created by artists Arno Coenen and Iris Roskam.",

        facts: [
            { label: "Opened", value: "2014" },
            { label: "Architectural firm", value: "MVRDV" },
            { label: "Ceiling artwork", value: "Horn of Plenty" }
        ],

        address: "Dominee Jan Scharpstraat 298, 3011 GZ Rotterdam, Netherlands",
        openingHours: "Market opening hours vary by day; check the official website",
        travelTip: "Visit during lunchtime to try different foods and admire the enormous colorful ceiling. The nearby Cube Houses are only a short walk away."
    },

    {
        id: "euromast",
        name: "Euromast",
        city: "Rotterdam",
        country: "Netherlands",
        image: "../images/euromast-cover1.jpg",

        intro: "Euromast is one of Rotterdam's most famous observation towers. Rising high above the city, it offers spectacular panoramic views of Rotterdam's skyline, waterways, port, and surrounding landscape. It is an unforgettable destination for anyone who enjoys seeing a city from above.",

        history: "Euromast was built for the Floriade international horticultural exhibition in 1960. Designed by architect Hugh Maaskant, the original tower was approximately 101 meters tall. In 1970, the Space Tower extension increased its total height to approximately 185 meters.",

        facts: [
            { label: "Opened", value: "1960" },
            { label: "Height", value: "185 meters" },
            { label: "Architect", value: "Hugh Maaskant" }
        ],

        address: "Parkhaven 20, 3016 GM Rotterdam, Netherlands",
        openingHours: "Visitor access and opening hours may change; check the official website",
        travelTip: "Choose a clear day for the best panoramic views. Check the official website before visiting, as observation facilities may be temporarily unavailable."
    },

    {
        id: "rotterdam-centraal",
        name: "Rotterdam Centraal Station",
        city: "Rotterdam",
        country: "Netherlands",
        image: "../images/rotterdam-centraal-cover1.jpg",

        intro: "Rotterdam Centraal Station is one of the Netherlands' most impressive modern railway stations. Its dramatic angular roof, spacious entrance hall, and contemporary architecture make it an important landmark as well as a busy transportation hub connecting Rotterdam with other Dutch and European cities.",

        history: "The present Rotterdam Centraal Station officially opened in 2014, replacing the older railway station that had served the city for decades. The new building was designed by Team CS, a collaboration involving Benthem Crouwel Architects, MVSA Architects, and West 8. Its striking design reflects Rotterdam's modern architectural identity.",

        facts: [
            { label: "New station opened", value: "2014" },
            { label: "Architectural team", value: "Team CS" },
            { label: "Main function", value: "Railway transport hub" }
        ],

        address: "Stationsplein 2, 3013 AJ Rotterdam, Netherlands",
        openingHours: "Station access and facilities follow transport operating schedules",
        travelTip: "Admire the station's dramatic exterior from Stationsplein before exploring the city center. It is a convenient starting point for a walking tour of Rotterdam."
    },

    {
        id: "depot-boijmans",
        name: "Depot Boijmans Van Beuningen",
        city: "Rotterdam",
        country: "Netherlands",
        image: "../images/depot-boijmans-cover1.jpg",

        intro: "Depot Boijmans Van Beuningen is one of Rotterdam's most futuristic architectural landmarks. Its enormous bowl-shaped building is covered with mirrors that reflect the surrounding city. Unlike traditional museums, the depot gives visitors a fascinating look at how art collections are stored, preserved, and managed.",

        history: "Depot Boijmans Van Beuningen opened to the public in 2021 and was designed by the architectural firm MVRDV. It was created to provide modern storage facilities for the Museum Boijmans Van Beuningen collection while allowing visitors to explore areas that are normally hidden from the public.",

        facts: [
            { label: "Opened", value: "2021" },
            { label: "Architectural firm", value: "MVRDV" },
            { label: "Exterior", value: "Mirrored facade" }
        ],

        address: "Museumpark 24, 3015 CX Rotterdam, Netherlands",
        openingHours: "Visitor hours vary; check the official website",
        travelTip: "Explore the visible art storage areas and visit the rooftop for impressive views. Reserve tickets in advance, especially during busy periods."
    },

    {
        id: "rijksmuseum",
        name: "Rijksmuseum",
        city: "Amsterdam",
        country: "Netherlands",
        image: "../images/rijksmuseum-cover1.jpg",

        intro: "The Rijksmuseum is one of the most famous museums in the Netherlands. Located in the heart of Amsterdam, it houses an extraordinary collection of Dutch art and history, including masterpieces by Rembrandt and Johannes Vermeer.",

        history: "The Rijksmuseum was founded in 1798 and first opened in 1800. Its current building, designed by Pierre Cuypers, opened in 1885. Today, the museum attracts visitors from around the world who want to discover centuries of Dutch art and culture.",

        facts: [
            { label: "Founded", value: "1798" },
            { label: "Current building opened", value: "1885" },
            { label: "Famous artwork", value: "The Night Watch." }
        ],

        address: "Museumstraat 1, 1071 XX Amsterdam, Netherlands.",
        openingHours: "Usually open daily from 9:00 AM to 5:00 PM; check the official website.",
        travelTip: "Book your ticket in advance and don't miss Rembrandt's famous painting The Night Watch."
    },

    {
        id: "anne-frank-house",
        name: "Anne Frank House",
        city: "Amsterdam",
        country: "Netherlands",
        image: "../images/anne-frank-house-cover1.jpg",

        intro: "The Anne Frank House is an important historical museum in Amsterdam. It preserves the secret annex where Anne Frank and seven other people hid from Nazi persecution during World War II.",

        history: "Anne Frank and the others lived in hiding from 1942 until their arrest in August 1944. During this time, Anne wrote her famous diary. The building was preserved after the war and opened as a museum in 1960.",

        facts: [
            { label: "Years in hiding", value: "1942–1944" },
            { label: "Museum opened", value: "1960" },
            { label: "Famous work", value: "The Diary of Anne Frank" }
        ],

        address: "Prinsengracht 263–267, 1016 GV Amsterdam, Netherlands.",
        openingHours: "Visiting hours vary; check the official website.",
        travelTip: "Reserve your ticket through the official museum website well in advance, as tickets often sell out."
    },

    {
        id: "van-gogh-museum",
        name: "Van Gogh Museum",
        city: "Amsterdam",
        country: "Netherlands",
        image: "../images/van-gogh-museum-cover1.jpg",

        intro: "The Van Gogh Museum is a world-famous art museum dedicated to Vincent van Gogh. It contains the world's largest collection of his paintings and drawings, allowing visitors to explore his artistic development and personal story.",

        history: "The museum opened in 1973 in a building designed by Gerrit Rietveld. Its collection was built around artworks preserved by the Van Gogh family. Today, it is one of Amsterdam's most popular cultural attractions.",

        facts: [
            { label: "Opened", value: "1973" },
            { label: "Famous artist", value: "Vincent van Gogh" },
            { label: "Famous painting", value: "Sunflowers" }
        ],

        address: "Museumplein 6, 1071 DJ Amsterdam, Netherlands",
        openingHours: "Open daily; hours vary by season",
        travelTip: "Book a timed entry ticket online and explore the paintings in chronological order to understand Van Gogh's artistic journey."
    },

    {
        id: "dam-square",
        name: "Dam Square",
        city: "Amsterdam",
        country: "Netherlands",
        image: "../images/dam-square-cover1.jpg",

        intro: "Dam Square is the historic center of Amsterdam and one of its busiest public spaces. Surrounded by beautiful architecture, shops, and famous landmarks, it is a popular meeting place for residents and visitors.",

        history: "Dam Square developed around a dam built across the Amstel River during the 13th century. Over time, the area became an important center for trade, government, and public events.",

        facts: [
            { label: "Origins", value: "13th century" },
            { label: "Famous landmark", value: "Royal Palace" },
            { label: "Location", value: "Central Amsterdam" }
        ],

        address: "Dam, 1012 JS Amsterdam, Netherlands",
        openingHours: "Accessible 24 hours",
        travelTip: "Visit the Royal Palace when it is open and explore the nearby historic streets and shops."
    },

    {
        id: "amsterdam-canal-ring",
        name: "Amsterdam Canal Ring",
        city: "Amsterdam",
        country: "Netherlands",
        image: "../images/amsterdam-canal-ring.jpg",

        intro: "The Amsterdam Canal Ring is one of the city's most beautiful attractions. Its historic canals, elegant bridges, and traditional Dutch houses create the picturesque atmosphere for which Amsterdam is famous.",

        history: "The canal ring was developed mainly during the 17th century, when Amsterdam became a major international trading center. The canals helped organize the growing city and support transportation. In 2010, the historic canal ring was added to the UNESCO World Heritage List.",

        facts: [
            { label: "Main development", value: "17th century" },
            { label: "UNESCO designation", value: "2010" },
            { label: "Famous canals", value: "Herengracht, Keizersgracht, and Prinsengracht" }
        ],

        address: "Grachtengordel, Amsterdam, Netherlands",
        openingHours: "Public streets and canals accessible 24 hours",
        travelTip: "Take a canal cruise or explore the area on foot during sunset for beautiful photographs."
    },

    {
        id: "bloemenmarkt",
        name: "Bloemenmarkt",
        city: "Amsterdam",
        country: "Netherlands",
        image: "../images/bloemenmarkt-cover1.jpg",

        intro: "Bloemenmarkt is Amsterdam's famous floating flower market, located along the Singel canal. Visitors can discover colorful flowers, tulip bulbs, plants, and traditional Dutch souvenirs.",

        history: "The flower market moved to its present location on the Singel canal in 1862. Its stalls stand on floating platforms, reflecting Amsterdam's long history of transporting goods by water.",

        facts: [
            { label: "Established at Singel", value: "1862" },
            { label: "Location", value: "Singel canal" },
            { label: "Famous products", value: "Tulips and flower bulbs" }
        ],

        address: "Singel, 1012 DH Amsterdam, Netherlands",
        openingHours: "Market stalls usually operate during the day; hours vary",
        travelTip: "Visit during the daytime and check import regulations before buying flower bulbs to take home."
    },


    {
        id: "liberty-state-park",
        name: "Liberty State Park",
        city: "Jersey City",
        country: "United States",
        image: "../images/liberty-state-park-cover1.jpg",

        intro: "Liberty State Park is a beautiful waterfront park in Jersey City, offering breathtaking views of the Manhattan skyline, the Statue of Liberty, and Ellis Island. Its open green spaces, walking paths, and peaceful atmosphere make it one of New Jersey's most popular destinations.",

        history: "The park opened in 1976 as part of the United States Bicentennial celebrations. Much of the land was previously occupied by railroad facilities and industrial infrastructure. Today, the park preserves important local history while providing public access to the Hudson River waterfront.",

        facts: [
            { label: "Opened", value: "1976" },
            { label: "Location", value: "Jersey City, New Jersey" },
            { label: "Famous views", value: "Manhattan, Statue of Liberty, and Ellis Island" }
        ],

        address: "1 Audrey Zapp Drive, Jersey City, NJ 07305, United States",
        openingHours: "Generally open daily from 6:00 AM to 10:00 PM; check official park information",
        travelTip: "Visit near sunset for beautiful photographs of the Manhattan skyline."
    },

    {
        id: "empty-sky-memorial",
        name: "Empty Sky Memorial",
        city: "Jersey City",
        country: "United States",
        image: "../images/empty-sky-memorial-cover1.jpg",

        intro: "Empty Sky Memorial is a powerful and peaceful monument located in Liberty State Park. It honors the people from New Jersey who lost their lives during the September 11, 2001 terrorist attacks.",

        history: "The memorial was dedicated in 2011, on the tenth anniversary of the September 11 attacks. Designed by Frederic Schwartz and Jessica Jamroz, it features two parallel steel walls that frame the location where the World Trade Center towers once stood.",

        facts: [
            { label: "Dedicated", value: "2011" },
            { label: "Honors", value: "New Jersey victims of September 11" },
            { label: "Location", value: "Liberty State Park" }
        ],

        address: "Liberty State Park, Jersey City, NJ 07305, United States",
        openingHours: "Accessible during Liberty State Park opening hours",
        travelTip: "Take time to walk between the memorial walls and appreciate the meaningful view toward Lower Manhattan."
    },

    {
        id: "colgate-clock",
        name: "Colgate Clock",
        city: "Jersey City",
        country: "United States",
        image: "../images/colgate-clock-cover1.jpg",

        intro: "The Colgate Clock is one of Jersey City's most recognizable landmarks. Standing along the Hudson River waterfront, this enormous historic clock offers a memorable sight against the skyline of Lower Manhattan.",

        history: "The current Colgate Clock was installed in 1924 near the former Colgate-Palmolive factory. After the factory was demolished, the clock was preserved as a reminder of Jersey City's industrial heritage and later moved to its present waterfront location.",

        facts: [
            { label: "Installed", value: "1924" },
            { label: "Diameter", value: "Approximately 50 feet (15 meters)" },
            { label: "Historic company", value: "Colgate" }
        ],

        address: "Hudson Street, Jersey City, NJ 07302, United States",
        openingHours: "Visible from public waterfront areas at any time",
        travelTip: "Photograph the clock with the Manhattan skyline in the background, especially around sunset."
    },

    {
        id: "liberty-science-center",
        name: "Liberty Science Center",
        city: "Jersey City",
        country: "United States",
        image: "../images/liberty-science-center-cover1.jpg",

        intro: "Liberty Science Center is an exciting interactive science museum located near Liberty State Park. Visitors can explore hands-on exhibitions about technology, nature, engineering, and space while discovering how science shapes the world.",

        history: "Liberty Science Center opened in 1993 and has become an important educational attraction in New Jersey. Over the years, it has expanded its exhibitions and facilities, including the Jennifer Chalsty Planetarium, one of the largest planetariums in the Western Hemisphere.",

        facts: [
            { label: "Opened", value: "1993" },
            { label: "Famous attraction", value: "Jennifer Chalsty Planetarium" },
            { label: "Main focus", value: "Science and technology" }
        ],

        address: "222 Jersey City Boulevard, Jersey City, NJ 07305, United States",
        openingHours: "Opening days and hours vary; check the official website",
        travelTip: "Check the planetarium schedule before visiting and allow several hours to explore the interactive exhibitions."
    },

    {
        id: "exchange-place",
        name: "Exchange Place Waterfront",
        city: "Jersey City",
        country: "United States",
        image: "../images/exchange-place-cover1.jpg",

        intro: "Exchange Place Waterfront is one of the best locations in Jersey City to admire the spectacular skyline of Lower Manhattan. The area features scenic walking paths, waterfront plazas, restaurants, and excellent views across the Hudson River.",

        history: "Exchange Place developed as an important transportation and commercial center during the 19th century. Railroad terminals and ferry services once connected Jersey City with New York. Today, the district is a modern business center with public waterfront spaces.",

        facts: [
            { label: "Location", value: "Hudson River waterfront" },
            { label: "Famous view", value: "Lower Manhattan skyline" },
            { label: "Nearby transport", value: "Exchange Place PATH station" }
        ],

        address: "Exchange Place, Jersey City, NJ 07302, United States",
        openingHours: "Public waterfront areas generally accessible 24 hours",
        travelTip: "Visit after sunset to see the illuminated Manhattan skyscrapers reflected in the Hudson River."
    },

    {
        id: "crrn-j-terminal",
        name: "Central Railroad of New Jersey Terminal",
        city: "Jersey City",
        country: "United States",
        image: "../images/crrn-j-terminal-cover1.jpg",

        intro: "The Central Railroad of New Jersey Terminal is a historic transportation landmark in Liberty State Park. Its impressive architecture and waterfront location offer visitors a glimpse into the history of rail travel and immigration in the United States.",

        history: "The terminal opened in 1889 and served millions of passengers during its years of operation. Many immigrants who arrived through Ellis Island continued their journeys across America using railroad connections from this terminal. Passenger service ended in 1967, and the building later became part of Liberty State Park.",

        facts: [
            { label: "Opened", value: "1889" },
            { label: "Passenger service ended", value: "1967" },
            { label: "Historic role", value: "Rail transportation and immigration" }
        ],

        address: "1 Audrey Zapp Drive, Jersey City, NJ 07305, United States",
        openingHours: "Interior access and visiting hours vary; check official park information",
        travelTip: "Explore the historic exterior and combine your visit with a walk through Liberty State Park."
    },

    {
        id: "millennium-park",
        name: "Millennium Park",
        city: "Chicago",
        country: "United States",
        image: "../images/millennium-park-cover1.jpg",

        intro: "Millennium Park is one of Chicago's most famous public spaces. Located in the heart of downtown, the park attracts visitors with its beautiful gardens, impressive architecture, and iconic Cloud Gate sculpture, commonly known as The Bean.",

        history: "Millennium Park officially opened in 2004 after transforming a former railway and parking area into a modern cultural destination. The park became an important symbol of Chicago's creativity and urban development, featuring public art, performance spaces, and beautiful landscapes.",

        facts: [
            { label: "Opened", value: "2004" },
            { label: "Famous sculpture", value: "Cloud Gate (The Bean)" },
            { label: "Location", value: "Downtown Chicago" }
        ],

        address: "201 E Randolph Street, Chicago, IL 60602, United States",
        openingHours: "Generally open daily from 6:00 AM to 11:00 PM; check official information",
        travelTip: "Visit Cloud Gate early in the morning to take photographs with fewer crowds."
    },

    {
        id: "willis-tower",
        name: "Willis Tower Skydeck",
        city: "Chicago",
        country: "United States",
        image: "../images/willis-tower-cover1.jpg",

        intro: "Willis Tower Skydeck is one of Chicago's most exciting observation attractions. Located on the 103rd floor of Willis Tower, it offers breathtaking panoramic views of the city and surrounding landscape. Visitors can also experience The Ledge, a series of glass balconies extending outside the building.",

        history: "Willis Tower was completed in 1973 and was originally known as Sears Tower. For many years, it held the title of the world's tallest building. The tower became one of Chicago's most recognizable landmarks and continues to attract visitors from around the world.",

        facts: [
            { label: "Completed", value: "1973" },
            { label: "Observation floor", value: "103rd floor" },
            { label: "Original name", value: "Sears Tower" }
        ],

        address: "233 S Wacker Drive, Chicago, IL 60606, United States",
        openingHours: "Opening hours vary by season; check the official Skydeck website",
        travelTip: "Visit shortly before sunset to enjoy both daytime views and Chicago's illuminated skyline."
    },

    {
        id: "navy-pier",
        name: "Navy Pier",
        city: "Chicago",
        country: "United States",
        image: "../images/navy-pier-cover1.jpg",

        intro: "Navy Pier is a popular entertainment destination located along the shores of Lake Michigan. It features restaurants, shops, attractions, and the famous Centennial Wheel, offering beautiful views of Chicago's skyline and waterfront.",

        history: "Navy Pier opened in 1916 as Municipal Pier. During its history, it served commercial, military, and educational purposes. After major renovations, the pier developed into one of Chicago's most visited attractions and a lively gathering place for residents and tourists.",

        facts: [
            { label: "Opened", value: "1916" },
            { label: "Original name", value: "Municipal Pier" },
            { label: "Famous attraction", value: "Centennial Wheel" }
        ],

        address: "600 E Grand Avenue, Chicago, IL 60611, United States",
        openingHours: "Opening hours vary by day and season; check the official website",
        travelTip: "Ride the Centennial Wheel for spectacular views of Lake Michigan and downtown Chicago."
    },

    {
        id: "chicago-riverwalk",
        name: "Chicago Riverwalk",
        city: "Chicago",
        country: "United States",
        image: "../images/chicago-riverwalk-cover1.jpg",

        intro: "The Chicago Riverwalk is a scenic pedestrian promenade running along the Chicago River in the heart of downtown. Surrounded by impressive skyscrapers, historic bridges, and lively restaurants, it is one of the best places to experience Chicago's famous architecture.",

        history: "The Chicago River has played an important role in the city's transportation and commercial development. The modern Riverwalk was expanded in several stages, with major improvements completed in 2016, transforming the waterfront into a popular public space.",

        facts: [
            { label: "Major expansion completed", value: "2016" },
            { label: "Location", value: "Chicago River" },
            { label: "Famous for", value: "Architecture and waterfront views" }
        ],

        address: "Chicago Riverwalk, Chicago, IL 60601, United States",
        openingHours: "Public access hours may vary by section and season",
        travelTip: "Take an architecture boat tour to discover the stories behind Chicago's famous skyscrapers."
    },

    {
        id: "art-institute-chicago",
        name: "Art Institute of Chicago",
        city: "Chicago",
        country: "United States",
        image: "../images/art-institute-chicago-cover1.jpg",

        intro: "The Art Institute of Chicago is one of the most respected art museums in the United States. Its remarkable collection includes famous paintings, sculptures, photographs, and historical objects from different cultures and periods.",

        history: "The Art Institute of Chicago was founded in 1879. Its famous building on Michigan Avenue opened in 1893 and became known for the bronze lion sculptures guarding its entrance. Over time, the museum developed an internationally recognized collection of artworks.",

        facts: [
            { label: "Founded", value: "1879" },
            { label: "Main building opened", value: "1893" },
            { label: "Famous artwork", value: "A Sunday on La Grande Jatte" }
        ],

        address: "111 S Michigan Avenue, Chicago, IL 60603, United States",
        openingHours: "Museum hours vary by day; check the official website",
        travelTip: "Allow at least two or three hours to explore the galleries and see the museum's most famous paintings."
    },

    {
        id: "360-chicago",
        name: "360 CHICAGO Observation Deck",
        city: "Chicago",
        country: "United States",
        image: "../images/360-chicago-cover1.jpg",

        intro: "360 CHICAGO is a spectacular observation deck located on the 94th floor of the former John Hancock Center. Visitors can enjoy breathtaking views of Chicago, Lake Michigan, and the surrounding skyline from high above Michigan Avenue.",

        history: "The skyscraper, now known by its address 875 North Michigan Avenue, was completed in 1969. It became famous for its distinctive X-shaped exterior supports and impressive height. Its observation deck remains a popular destination for visitors exploring Chicago.",

        facts: [
            { label: "Building completed", value: "1969" },
            { label: "Observation floor", value: "94th floor" },
            { label: "Former building name", value: "John Hancock Center" }
        ],

        address: "875 N Michigan Avenue, Chicago, IL 60611, United States",
        openingHours: "Opening hours vary; check the official 360 CHICAGO website",
        travelTip: "Visit on a clear day for spectacular views across Lake Michigan, or try the TILT attraction for an unforgettable experience."
    },


    {
        id: "bayfront-park",
        name: "Bayfront Park",
        city: "Miami",
        country: "United States",
        image: "../images/bayfront-park-cover1.jpg",

        intro: "Bayfront Park is a beautiful public park located in the heart of Downtown Miami. Overlooking Biscayne Bay, it offers palm-lined walking paths, open green spaces, fountains, and wonderful views of the waterfront and nearby skyscrapers.",

        history: "Bayfront Park was developed during the early 20th century as part of Miami's growing waterfront. It officially opened in 1925 and later underwent major renovations, including a redesign by landscape architect Isamu Noguchi in the 1980s. Today, the park hosts public celebrations, concerts, and cultural events.",

        facts: [
            { label: "Opened", value: "1925" },
            { label: "Location", value: "Downtown Miami" },
            { label: "Waterfront", value: "Biscayne Bay" }
        ],

        address: "301 Biscayne Boulevard, Miami, FL 33132, United States",
        openingHours: "Public access hours may vary during events; check official park information",
        travelTip: "Visit around sunset to enjoy the waterfront scenery and beautiful views of Downtown Miami."
    },

    {
        id: "wynwood-walls",
        name: "Wynwood Walls",
        city: "Miami",
        country: "United States",
        image: "../images/wynwood-walls-cover1.jpg",

        intro: "Wynwood Walls is one of Miami's most famous artistic attractions. This outdoor art museum features colorful murals and impressive works created by talented street artists from around the world.",

        history: "Wynwood Walls was established in 2009 by developer Tony Goldman, who wanted to transform the neighborhood's warehouse walls into a destination for contemporary street art. The project helped Wynwood become an internationally recognized center for creativity and urban culture.",

        facts: [
            { label: "Established", value: "2009" },
            { label: "Founder", value: "Tony Goldman" },
            { label: "Famous for", value: "Street art and murals" }
        ],

        address: "2516 NW 2nd Avenue, Miami, FL 33127, United States",
        openingHours: "Opening hours vary; check the official website",
        travelTip: "Explore the surrounding Wynwood neighborhood to discover additional murals, galleries, and creative spaces."
    },

    {
        id: "vizcaya-museum",
        name: "Vizcaya Museum and Gardens",
        city: "Miami",
        country: "United States",
        image: "../images/vizcaya-museum-cover1.jpg",

        intro: "Vizcaya Museum and Gardens is a magnificent historic estate overlooking Biscayne Bay. Famous for its European-inspired architecture, elegant interiors, and beautifully landscaped gardens, it offers visitors a peaceful escape from Miami's busy streets.",

        history: "Vizcaya was built in the early 20th century as the winter residence of industrialist James Deering. The main house was completed in 1916, and the estate later became a public museum. Today, it preserves an important example of Miami's architectural and cultural heritage.",

        facts: [
            { label: "Main house completed", value: "1916" },
            { label: "Original owner", value: "James Deering" },
            { label: "Architectural style", value: "European-inspired" }
        ],

        address: "3251 S Miami Avenue, Miami, FL 33129, United States",
        openingHours: "Opening days and hours vary; check the official museum website",
        travelTip: "Allow enough time to explore both the historic mansion and its beautiful gardens overlooking Biscayne Bay."
    },

    {
        id: "bayside-marketplace",
        name: "Bayside Marketplace",
        city: "Miami",
        country: "United States",
        image: "../images/bayside-marketplace-cover1.jpg",

        intro: "Bayside Marketplace is a lively shopping and entertainment destination located along the waterfront in Downtown Miami. Visitors can enjoy restaurants, shops, live music, boat tours, and beautiful views of Biscayne Bay.",

        history: "Bayside Marketplace opened in 1987 as part of efforts to revitalize Downtown Miami's waterfront. Its colorful architecture and location near the marina helped make it a popular destination for tourists and residents.",

        facts: [
            { label: "Opened", value: "1987" },
            { label: "Location", value: "Downtown Miami" },
            { label: "Famous for", value: "Shopping, dining, and boat tours" }
        ],

        address: "401 Biscayne Boulevard, Miami, FL 33132, United States",
        openingHours: "Store and restaurant hours vary; check the official website",
        travelTip: "Take a sightseeing boat tour from the nearby marina to enjoy Miami's skyline and waterfront scenery."
    },

    {
        id: "little-havana",
        name: "Little Havana",
        city: "Miami",
        country: "United States",
        image: "../images/little-havana-cover1.jpg",

        intro: "Little Havana is one of Miami's most colorful and culturally rich neighborhoods. Known for its Cuban heritage, traditional restaurants, Latin music, and lively streets, it offers visitors an unforgettable experience of Miami's diverse culture.",

        history: "Little Havana became an important center of Cuban-American life during the 1960s, following large waves of Cuban immigration. Over time, the neighborhood developed into a symbol of Miami's multicultural identity, with Calle Ocho becoming its most famous street.",

        facts: [
            { label: "Cultural heritage", value: "Cuban-American" },
            { label: "Famous street", value: "Calle Ocho" },
            { label: "Famous park", value: "Domino Park" }
        ],

        address: "SW 8th Street, Miami, FL 33135, United States",
        openingHours: "Public streets accessible 24 hours; business hours vary",
        travelTip: "Walk along Calle Ocho, visit Domino Park, and try traditional Cuban food at a local restaurant."
    },

    {
        id: "perez-art-museum",
        name: "Pérez Art Museum Miami",
        city: "Miami",
        country: "United States",
        image: "../images/perez-art-museum-cover1.jpg",

        intro: "Pérez Art Museum Miami, also known as PAMM, is a contemporary art museum located on the waterfront of Biscayne Bay. Its modern architecture, beautiful outdoor spaces, and diverse exhibitions make it an important cultural destination in Miami.",

        history: "The museum traces its origins to the Center for the Fine Arts, established in 1984. Its current waterfront building, designed by Herzog & de Meuron, opened in 2013. The museum focuses on international modern and contemporary art, particularly works connected to the Americas.",

        facts: [
            { label: "Current building opened", value: "2013" },
            { label: "Architects", value: "Herzog & de Meuron" },
            { label: "Art focus", value: "Modern and contemporary art" }
        ],

        address: "1103 Biscayne Boulevard, Miami, FL 33132, United States",
        openingHours: "Opening days and hours vary; check the official museum website",
        travelTip: "Explore the museum's waterfront terraces and hanging gardens for beautiful views of Biscayne Bay."
    },

    {
        id: "marina-bay-sands",
        name: "Marina Bay Sands",
        city: "Singapore",
        country: "Singapore",
        image: "../images/marina-bay-sands-cover1.jpg",

        intro: "Marina Bay Sands is one of Singapore's most recognizable landmarks. This spectacular luxury resort features three impressive towers connected by a rooftop SkyPark, offering breathtaking views of the city skyline and Marina Bay.",

        history: "Marina Bay Sands officially opened in 2010 and was designed by architect Moshe Safdie. The resort became a symbol of Singapore's modern development and quickly gained international recognition for its distinctive architecture and luxurious facilities.",

        facts: [
            { label: "Opened", value: "2010" },
            { label: "Architect", value: "Moshe Safdie" },
            { label: "Famous feature", value: "Sands SkyPark" }
        ],

        address: "10 Bayfront Avenue, Singapore 018956",
        openingHours: "SkyPark Observation Deck hours vary; check the official website",
        travelTip: "Visit the SkyPark Observation Deck around sunset to enjoy spectacular views of Singapore's illuminated skyline."
    },

    {
        id: "gardens-by-the-bay",
        name: "Gardens by the Bay",
        city: "Singapore",
        country: "Singapore",
        image: "../images/gardens-by-the-bay-cover1.jpg",

        intro: "Gardens by the Bay is a spectacular nature park located near Marina Bay. Famous for its futuristic Supertree structures, beautiful gardens, and enormous glass conservatories, it combines modern technology with the beauty of nature.",

        history: "Gardens by the Bay officially opened in 2012 as part of Singapore's vision to become a City in a Garden. The park was developed on reclaimed land and features innovative environmental technologies, including climate-controlled conservatories.",

        facts: [
            { label: "Opened", value: "2012" },
            { label: "Famous attraction", value: "Supertree Grove" },
            { label: "Major conservatories", value: "Flower Dome and Cloud Forest" }
        ],

        address: "18 Marina Gardens Drive, Singapore 018953",
        openingHours: "Outdoor gardens and conservatories have different opening hours; check the official website",
        travelTip: "Visit in the evening to experience the colorful Garden Rhapsody light show at Supertree Grove."
    },

    {
        id: "merlion-park",
        name: "Merlion Park",
        city: "Singapore",
        country: "Singapore",
        image: "../images/merlion-park-cover1.jpg",

        intro: "Merlion Park is one of Singapore's most famous waterfront attractions. It is home to the iconic Merlion statue, a mythical creature with the head of a lion and the body of a fish, symbolizing Singapore's history and identity.",

        history: "The original Merlion statue was unveiled in 1972 near the mouth of the Singapore River. In 2002, it was relocated to its present position at Merlion Park, where visitors can enjoy beautiful views of Marina Bay and the surrounding skyline.",

        facts: [
            { label: "Original statue unveiled", value: "1972" },
            { label: "Relocated", value: "2002" },
            { label: "Symbol", value: "Lion head and fish body" }
        ],

        address: "1 Fullerton Road, Singapore 049213",
        openingHours: "Public waterfront area generally accessible 24 hours",
        travelTip: "Visit early in the morning or after sunset for beautiful photographs of the Merlion and Marina Bay Sands."
    },

    {
        id: "singapore-flyer",
        name: "Singapore Flyer",
        city: "Singapore",
        country: "Singapore",
        image: "../images/singapore-flyer-cover1.jpg",

        intro: "The Singapore Flyer is a giant observation wheel offering spectacular panoramic views of Singapore. From its spacious observation capsules, visitors can admire Marina Bay, the city's skyscrapers, and the surrounding waterfront.",

        history: "The Singapore Flyer opened to the public in 2008. Standing approximately 165 meters tall, it became one of Singapore's most famous attractions and an important feature of the Marina Bay skyline.",

        facts: [
            { label: "Opened", value: "2008" },
            { label: "Height", value: "165 meters" },
            { label: "Famous for", value: "Panoramic city views" }
        ],

        address: "30 Raffles Avenue, Singapore 039803",
        openingHours: "Operating hours vary; check the official website",
        travelTip: "Choose an evening ride to see Singapore's skyline glowing with thousands of lights."
    },

    {
        id: "jewel-changi",
        name: "Jewel Changi Airport",
        city: "Singapore",
        country: "Singapore",
        image: "../images/jewel-changi-cover1.jpg",

        intro: "Jewel Changi Airport is a spectacular shopping and entertainment complex connected to Singapore's Changi Airport. Its most famous attraction is the Rain Vortex, an enormous indoor waterfall surrounded by lush tropical gardens.",

        history: "Jewel Changi Airport officially opened in 2019. Designed by architect Moshe Safdie, the complex combines shopping, entertainment, nature, and modern architecture. Its Rain Vortex became one of Singapore's most photographed attractions.",

        facts: [
            { label: "Opened", value: "2019" },
            { label: "Architect", value: "Moshe Safdie" },
            { label: "Rain Vortex height", value: "40 meters" }
        ],

        address: "78 Airport Boulevard, Singapore 819666",
        openingHours: "The complex is generally open 24 hours; individual attractions and shops have different hours",
        travelTip: "Visit the Rain Vortex during the evening light show and explore the surrounding Shiseido Forest Valley."
    },

    {
        id: "sentosa-island",
        name: "Sentosa Island",
        city: "Singapore",
        country: "Singapore",
        image: "../images/sentosa-island-cover1.jpg",

        intro: "Sentosa Island is a popular tropical resort destination located just south of Singapore's main island. Famous for its sandy beaches, luxury resorts, exciting attractions, and beautiful coastal scenery, it offers visitors a relaxing escape from the busy city.",

        history: "Sentosa was previously known as Pulau Blakang Mati and was used for military purposes during different periods of its history. In the 1970s, the island began its transformation into a major recreational destination. Today, it attracts visitors with beaches, entertainment, and cultural attractions.",

        facts: [
            { label: "Former name", value: "Pulau Blakang Mati" },
            { label: "Tourism development", value: "1970s" },
            { label: "Famous beaches", value: "Siloso, Palawan, and Tanjong" }
        ],

        address: "Sentosa Island, Singapore",
        openingHours: "Island access and attraction hours vary; check official information",
        travelTip: "Spend a full day exploring the beaches and attractions, and consider taking the cable car for beautiful views."
    },

    {
        id: "hagia-sophia",
        name: "Hagia Sophia",
        city: "Istanbul",
        country: "Türkiye",
        image: "../images/hagia-sophia-cover1.jpg",

        intro: "Hagia Sophia is one of Istanbul's most magnificent historic landmarks. Famous for its enormous dome, impressive architecture, and extraordinary cultural heritage, it has served as a church, mosque, and museum throughout its long history.",

        history: "The current Hagia Sophia was completed in 537 during the reign of Byzantine Emperor Justinian I. After the Ottoman conquest of Constantinople in 1453, it was converted into a mosque. It became a museum in 1935 and returned to use as a mosque in 2020.",

        facts: [
            { label: "Completed", value: "537 AD" },
            { label: "Commissioned by", value: "Emperor Justinian I" },
            { label: "Current function", value: "Mosque" }
        ],

        address: "Sultan Ahmet, Ayasofya Meydanı No:1, Fatih, Istanbul, Türkiye",
        openingHours: "Visitor access and sightseeing hours vary around prayer times; check official information",
        travelTip: "Dress respectfully, check the visitor entrance rules, and allow extra time for security checks."
    },

    {
        id: "blue-mosque",
        name: "Blue Mosque",
        city: "Istanbul",
        country: "Türkiye",
        image: "../images/blue-mosque-cover1.jpg",

        intro: "The Blue Mosque, officially known as the Sultan Ahmed Mosque, is one of Istanbul's most beautiful religious landmarks. It is famous for its elegant domes, six minarets, and magnificent interior decorated with blue Iznik tiles.",

        history: "The mosque was built between 1609 and 1616 during the reign of Sultan Ahmed I. Designed by architect Sedefkar Mehmed Agha, it became one of the finest examples of classical Ottoman architecture and remains an active place of worship.",

        facts: [
            { label: "Completed", value: "1616" },
            { label: "Commissioned by", value: "Sultan Ahmed I" },
            { label: "Number of minarets", value: "6" }
        ],

        address: "Sultan Ahmet, Atmeydanı Cd. No:7, Fatih, Istanbul, Türkiye",
        openingHours: "Open to visitors outside prayer times; access may vary",
        travelTip: "Visit between prayer times, wear appropriate clothing, and remember to remove your shoes before entering."
    },

    {
        id: "galata-tower",
        name: "Galata Tower",
        city: "Istanbul",
        country: "Türkiye",
        image: "../images/galata-tower-cover1.jpg",

        intro: "Galata Tower is one of Istanbul's most recognizable landmarks. Rising above the historic Galata neighborhood, this impressive stone tower offers spectacular panoramic views of the Golden Horn, the Bosphorus, and the city's beautiful skyline.",

        history: "The present Galata Tower was constructed by the Genoese in 1348 as part of their defensive fortifications. Over the centuries, it served different purposes, including use as a watchtower. Today, it is a popular historical attraction and observation point.",

        facts: [
            { label: "Built", value: "1348" },
            { label: "Original builders", value: "Genoese" },
            { label: "Height", value: "Approximately 67 meters" }
        ],

        address: "Bereketzade, Galata Kulesi, Beyoğlu, Istanbul, Türkiye",
        openingHours: "Visiting hours may vary; check official information",
        travelTip: "Visit around sunset for unforgettable views of Istanbul's historic skyline and the Bosphorus."
    },

    {
        id: "topkapi-palace",
        name: "Topkapi Palace",
        city: "Istanbul",
        country: "Türkiye",
        image: "../images/topkapi-palace-cover1.jpg",

        intro: "Topkapi Palace is a magnificent historic palace overlooking the Bosphorus and the Golden Horn. Once the residence of Ottoman sultans, it features beautiful courtyards, impressive chambers, valuable collections, and remarkable examples of Ottoman architecture.",

        history: "Construction of Topkapi Palace began in the 1460s under Sultan Mehmed II, following the Ottoman conquest of Constantinople. The palace served as the main residence and administrative center of the Ottoman rulers for centuries. It opened as a museum in 1924.",

        facts: [
            { label: "Construction began", value: "1460s" },
            { label: "Commissioned by", value: "Sultan Mehmed II" },
            { label: "Museum opened", value: "1924" }
        ],

        address: "Cankurtaran, 34122 Fatih, Istanbul, Türkiye",
        openingHours: "Museum opening days and hours vary; check the official website",
        travelTip: "Allow several hours to explore the palace, and consider visiting the Harem section for a deeper look at Ottoman royal life."
    },

    {
        id: "grand-bazaar",
        name: "Grand Bazaar",
        city: "Istanbul",
        country: "Türkiye",
        image: "../images/grand-bazaar-cover1.jpg",

        intro: "The Grand Bazaar is one of the world's oldest and most famous covered markets. Located in Istanbul's historic center, it is filled with colorful shops selling jewelry, carpets, ceramics, traditional crafts, and souvenirs.",

        history: "The Grand Bazaar developed during the 15th century, shortly after the Ottoman conquest of Constantinople. Over time, the market expanded into an enormous commercial complex with covered streets, courtyards, and thousands of shops.",

        facts: [
            { label: "Origins", value: "15th century" },
            { label: "Turkish name", value: "Kapalıçarşı" },
            { label: "Famous for", value: "Traditional shopping and crafts" }
        ],

        address: "Beyazıt, Kalpakçılar Cd. No:22, Fatih, Istanbul, Türkiye",
        openingHours: "Generally open Monday to Saturday; hours and holiday closures may vary",
        travelTip: "Explore the smaller side streets, compare prices before purchasing, and enjoy the lively atmosphere of this historic market."
    },

    {
        id: "bosphorus-strait",
        name: "Bosphorus Strait",
        city: "Istanbul",
        country: "Türkiye",
        image: "../images/bosphorus-strait-cover1.jpg",

        intro: "The Bosphorus Strait is one of Istanbul's most beautiful natural landmarks. This famous waterway separates Europe and Asia, connecting the Black Sea with the Sea of Marmara. Its shores are lined with historic palaces, mosques, colorful neighborhoods, and impressive bridges.",

        history: "For thousands of years, the Bosphorus has played an important role in trade, transportation, and military strategy. It helped shape the development of ancient Byzantium, Constantinople, and modern Istanbul, connecting cultures and civilizations across two continents.",

        facts: [
            { label: "Connects", value: "Black Sea and Sea of Marmara" },
            { label: "Separates", value: "Europe and Asia" },
            { label: "Length", value: "Approximately 30 kilometers" }
        ],

        address: "Bosphorus Strait, Istanbul, Türkiye",
        openingHours: "The waterway can be viewed at any time; ferry and cruise schedules vary",
        travelTip: "Take a public ferry or sightseeing cruise to enjoy spectacular views of Istanbul from the water."
    },

    {
        id: "sydney-opera-house",
        name: "Sydney Opera House",
        city: "Sydney",
        country: "Australia",
        image: "../images/sydney-opera-house-cover1.jpg",

        intro: "The Sydney Opera House is one of the most famous architectural landmarks in the world. Located on Sydney Harbour, it is known for its distinctive sail-shaped roofs, spectacular waterfront setting, and outstanding cultural performances.",

        history: "Construction of the Sydney Opera House began in 1959 following a design competition won by Danish architect Jørn Utzon. The building officially opened in 1973 and became a UNESCO World Heritage Site in 2007. Today, it is one of Australia's most recognizable cultural symbols.",

        facts: [
            { label: "Opened", value: "1973" },
            { label: "Architect", value: "Jørn Utzon" },
            { label: "UNESCO designation", value: "2007" }
        ],

        address: "Bennelong Point, Sydney NSW 2000, Australia",
        openingHours: "Public areas and guided tour hours vary; check the official website",
        travelTip: "Take a guided tour to discover the building's architecture, or visit at sunset for beautiful photographs of Sydney Harbour."
    },

    {
        id: "sydney-harbour-bridge",
        name: "Sydney Harbour Bridge",
        city: "Sydney",
        country: "Australia",
        image: "../images/sydney-harbour-bridge-cover1.jpg",

        intro: "The Sydney Harbour Bridge is one of Australia's most iconic landmarks. This enormous steel arch bridge connects central Sydney with the northern suburbs and offers breathtaking views of the harbor, the Opera House, and the city skyline.",

        history: "Construction of the Sydney Harbour Bridge began in 1923, and the bridge officially opened in 1932. Designed under the direction of engineer John Bradfield, it became an important transportation connection and a symbol of Sydney's development.",

        facts: [
            { label: "Opened", value: "1932" },
            { label: "Bridge type", value: "Steel arch bridge" },
            { label: "Total length", value: "Approximately 1,149 meters" }
        ],

        address: "Sydney Harbour Bridge, Sydney NSW 2000, Australia",
        openingHours: "Pedestrian access is generally available daily; guided climb schedules vary",
        travelTip: "Walk across the bridge for excellent views, or book a guided BridgeClimb experience for a memorable adventure."
    },

    {
        id: "bondi-beach",
        name: "Bondi Beach",
        city: "Sydney",
        country: "Australia",
        image: "../images/bondi-beach-cover1.jpg",

        intro: "Bondi Beach is one of Australia's most famous coastal destinations. Known for its golden sand, beautiful ocean waves, and relaxed beach atmosphere, it attracts surfers, swimmers, and visitors from around the world.",

        history: "Bondi Beach became a popular recreational destination during the late 19th and early 20th centuries. Its surf lifesaving traditions helped shape Australian beach culture, and the area remains an important symbol of Sydney's coastal lifestyle.",

        facts: [
            { label: "Location", value: "Eastern suburbs of Sydney" },
            { label: "Famous for", value: "Surfing and beach culture" },
            { label: "Popular activity", value: "Bondi to Coogee coastal walk" }
        ],

        address: "Bondi Beach, Bondi NSW 2026, Australia",
        openingHours: "Beach access is generally available 24 hours; lifeguard patrol times vary",
        travelTip: "Swim between the red and yellow flags, follow lifeguard advice, and enjoy the scenic coastal walk toward Coogee."
    },

    {
        id: "royal-botanic-garden-sydney",
        name: "Royal Botanic Garden Sydney",
        city: "Sydney",
        country: "Australia",
        image: "../images/royal-botanic-garden-sydney-cover1.jpg",

        intro: "The Royal Botanic Garden Sydney is a beautiful green oasis located beside Sydney Harbour. It features impressive plant collections, peaceful walking paths, and spectacular views of the Sydney Opera House and Harbour Bridge.",

        history: "The Royal Botanic Garden Sydney was established in 1816, making it one of Australia's oldest scientific institutions. Over the centuries, it has played an important role in botanical research, conservation, and public education.",

        facts: [
            { label: "Established", value: "1816" },
            { label: "Location", value: "Sydney Harbour" },
            { label: "Famous viewpoint", value: "Mrs Macquarie's Chair" }
        ],

        address: "Mrs Macquaries Road, Sydney NSW 2000, Australia",
        openingHours: "Opening hours vary by season; check the official website",
        travelTip: "Visit Mrs Macquarie's Chair for one of the most famous photographic views of the Opera House and Harbour Bridge."
    },

    {
        id: "taronga-zoo",
        name: "Taronga Zoo",
        city: "Sydney",
        country: "Australia",
        image: "../images/taronga-zoo-cover1.jpg",

        intro: "Taronga Zoo is one of Australia's most famous wildlife attractions. Located on the northern shore of Sydney Harbour, it is home to a wide variety of animals, including native Australian wildlife and fascinating species from around the world.",

        history: "Taronga Zoo officially opened in 1916 after animals were transferred from the former Moore Park Zoo. Over time, it developed into an important center for wildlife conservation, research, and education.",

        facts: [
            { label: "Opened", value: "1916" },
            { label: "Location", value: "Mosman, Sydney" },
            { label: "Main focus", value: "Wildlife conservation and education" }
        ],

        address: "Bradleys Head Road, Mosman NSW 2088, Australia",
        openingHours: "Opening hours vary by season; check the official website",
        travelTip: "Take the ferry from Circular Quay to enjoy beautiful harbor views on your way to the zoo."
    },

    {
        id: "darling-harbour",
        name: "Darling Harbour",
        city: "Sydney",
        country: "Australia",
        image: "../images/darling-harbour-cover1.jpg",

        intro: "Darling Harbour is a lively waterfront district in the heart of Sydney. Known for its restaurants, museums, entertainment venues, and modern skyline, it is a popular destination for both tourists and local residents.",

        history: "Darling Harbour was historically an important industrial and shipping area. During the 1980s, major redevelopment transformed the waterfront into a modern entertainment and cultural district, which officially opened in its new form in 1988.",

        facts: [
            { label: "Major redevelopment", value: "1980s" },
            { label: "Reopened", value: "1988" },
            { label: "Famous for", value: "Waterfront entertainment" }
        ],

        address: "Darling Harbour, Sydney NSW 2000, Australia",
        openingHours: "Public waterfront areas are generally accessible 24 hours; attraction hours vary",
        travelTip: "Visit in the evening to enjoy the illuminated waterfront, restaurants, and beautiful city views."
    },

    {
        id: "saint-sophia-cathedral",
        name: "Saint Sophia Cathedral",
        city: "Kyiv",
        country: "Ukraine",
        image: "../images/saint-sophia-cathedral-cover1.jpg",

        intro: "Saint Sophia Cathedral is one of Kyiv's most important historical and architectural landmarks. Famous for its magnificent domes, ancient mosaics, and beautiful frescoes, the cathedral represents the rich cultural heritage of medieval Kyivan Rus.",

        history: "Saint Sophia Cathedral was built during the 11th century, traditionally associated with the reign of Yaroslav the Wise. It became an important religious and cultural center of Kyivan Rus. The cathedral survived centuries of historical changes and was included on the UNESCO World Heritage List in 1990.",

        facts: [
            { label: "Built", value: "11th century" },
            { label: "UNESCO designation", value: "1990" },
            { label: "Famous for", value: "Ancient mosaics and frescoes" }
        ],

        address: "24 Volodymyrska Street, Kyiv, Ukraine",
        openingHours: "Museum access and opening hours may change; check official information",
        travelTip: "Explore the cathedral's remarkable Byzantine mosaics and frescoes. Check current safety guidance and visitor access restrictions before planning a visit."
    },

    {
        id: "kyiv-pechersk-lavra",
        name: "Kyiv Pechersk Lavra",
        city: "Kyiv",
        country: "Ukraine",
        image: "../images/kyiv-pechersk-lavra-cover1.jpg",

        intro: "Kyiv Pechersk Lavra is one of Ukraine's most famous historic monastery complexes. Located on the hills overlooking the Dnipro River, it is known for its beautiful churches, golden domes, underground caves, and extraordinary religious heritage.",

        history: "Kyiv Pechersk Lavra was founded in 1051 and became one of the most important religious centers of Kyivan Rus. Over the centuries, the monastery expanded into a large architectural complex featuring churches, bell towers, and underground passages. It was recognized as part of a UNESCO World Heritage Site in 1990.",

        facts: [
            { label: "Founded", value: "1051" },
            { label: "UNESCO designation", value: "1990" },
            { label: "Famous feature", value: "Historic monastery caves" }
        ],

        address: "9 Lavrska Street, Kyiv, Ukraine",
        openingHours: "Access to individual buildings and caves may vary; check official information",
        travelTip: "Allow time to explore the historic architecture and museum collections. Confirm which areas are accessible before visiting."
    },

    {
        id: "independence-square-kyiv",
        name: "Independence Square",
        city: "Kyiv",
        country: "Ukraine",
        image: "../images/independence-square-kyiv-cover1.jpg",

        intro: "Independence Square, known in Ukrainian as Maidan Nezalezhnosti, is the central public square of Kyiv. Surrounded by historic buildings and important monuments, it is one of the most recognizable places in Ukraine and a powerful symbol of the country's modern history.",

        history: "The square developed into an important urban center during the 19th and 20th centuries. It received its current name following Ukraine's independence in 1991. Independence Square became internationally known for major civic demonstrations, including the Orange Revolution in 2004 and the Euromaidan protests of 2013–2014.",

        facts: [
            { label: "Ukrainian name", value: "Maidan Nezalezhnosti" },
            { label: "Current name adopted", value: "1991" },
            { label: "Famous monument", value: "Independence Monument" }
        ],

        address: "Maidan Nezalezhnosti, Kyiv, Ukraine",
        openingHours: "Public square; access may be affected by security restrictions",
        travelTip: "Learn about the square's historical significance and its role in Ukraine's independence and civic movements. Follow local safety instructions."
    },

    {
        id: "saint-andrews-church-kyiv",
        name: "Saint Andrew's Church",
        city: "Kyiv",
        country: "Ukraine",
        image: "../images/saint-andrews-church-kyiv-cover1.jpg",

        intro: "Saint Andrew's Church is one of Kyiv's most beautiful architectural landmarks. Standing on a hill above the historic Podil neighborhood, the church is famous for its elegant Baroque design, green domes, golden decorations, and spectacular views of the city.",

        history: "Saint Andrew's Church was constructed between 1747 and 1754 based on a design by architect Bartolomeo Rastrelli. Built in the Baroque style, it became one of Kyiv's most recognizable historic buildings and remains an important monument of Ukrainian architectural heritage.",

        facts: [
            { label: "Construction", value: "1747–1754" },
            { label: "Architect", value: "Bartolomeo Rastrelli" },
            { label: "Architectural style", value: "Baroque" }
        ],

        address: "23 Andriyivskyy Descent, Kyiv, Ukraine",
        openingHours: "Visitor access and museum hours may vary; check official information",
        travelTip: "Admire the church's architecture and views over Podil. Check whether the interior and viewing areas are open before visiting."
    },

    {
        id: "golden-gate-kyiv",
        name: "Golden Gate of Kyiv",
        city: "Kyiv",
        country: "Ukraine",
        image: "../images/golden-gate-kyiv-cover1.jpg",

        intro: "The Golden Gate of Kyiv is a famous historical monument that recalls the city's medieval past. Originally part of Kyiv's defensive fortifications, the gateway served as an important ceremonial entrance to the capital of Kyivan Rus.",

        history: "The original Golden Gate was built during the 11th century under the rule of Yaroslav the Wise. It formed part of the defensive walls protecting medieval Kyiv. A major reconstruction was completed in 1982, creating the impressive structure that visitors can see today.",

        facts: [
            { label: "Original construction", value: "11th century" },
            { label: "Associated ruler", value: "Yaroslav the Wise" },
            { label: "Major reconstruction", value: "1982" }
        ],

        address: "40A Volodymyrska Street, Kyiv, Ukraine",
        openingHours: "Museum hours and access may vary; check official information",
        travelTip: "Explore the surrounding historic neighborhood and learn about the defensive walls that once protected medieval Kyiv."
    },

    {
        id: "andriyivskyy-descent",
        name: "Andriyivskyy Descent",
        city: "Kyiv",
        country: "Ukraine",
        image: "../images/andriyivskyy-descent-cover1.jpg",

        intro: "Andriyivskyy Descent is one of Kyiv's most charming historic streets. Connecting the Upper Town with the Podil district, it is famous for its colorful buildings, art galleries, traditional architecture, and cultural atmosphere.",

        history: "Andriyivskyy Descent has connected different parts of Kyiv for centuries. During the 18th and 19th centuries, the street developed into an important residential and commercial area. Today, it is closely associated with Ukrainian art, history, and cultural traditions.",

        facts: [
            { label: "Ukrainian name", value: "Андріївський узвіз" },
            { label: "Connects", value: "Upper Town and Podil" },
            { label: "Famous for", value: "Art and historic architecture" }
        ],

        address: "Andriyivskyy Descent, Kyiv, Ukraine",
        openingHours: "Public street; access may be affected by local restrictions",
        travelTip: "Explore the historic architecture and local art galleries when conditions permit. Wear comfortable shoes because the street is steep and paved with cobblestones."
    },

    {
        id: "freedom-square-kharkiv",
        name: "Freedom Square",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/freedom-square-kharkiv-cover1.jpg",

        intro: "Freedom Square is one of Kharkiv's most famous public spaces and one of the largest city squares in Europe. Surrounded by remarkable architecture, it has long been a center of public life, celebrations, and important historical events.",

        history: "Freedom Square was developed during the 1920s when Kharkiv was the capital of Soviet Ukraine. Its architectural ensemble includes the famous Derzhprom building. The square has witnessed major changes throughout the city's history, including damage to surrounding buildings during Russia's full-scale invasion of Ukraine.",

        facts: [
            { label: "Developed", value: "1920s" },
            { label: "Ukrainian name", value: "Maidan Svobody" },
            { label: "Famous landmark", value: "Derzhprom" }
        ],

        address: "Freedom Square, Kharkiv, Ukraine",
        openingHours: "Public access may be restricted due to security conditions",
        travelTip: "Explore the square's architectural history through photographs and historical archives. Check official safety guidance before considering a visit."
    },

    {
        id: "derzhprom",
        name: "Derzhprom",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/derzhprom-cover1.jpg",

        intro: "Derzhprom, also known as the State Industry Building, is one of Kharkiv's most iconic architectural landmarks. Its monumental geometric design makes it an outstanding example of early Soviet constructivist architecture.",

        history: "Derzhprom was constructed between 1925 and 1928 as a major administrative complex. It became a symbol of Kharkiv's architectural innovation. The building suffered significant damage from Russian strikes in 2024, highlighting the importance of preserving the city's cultural heritage.",

        facts: [
            { label: "Completed", value: "1928" },
            { label: "Architectural style", value: "Constructivism" },
            { label: "Location", value: "Freedom Square" }
        ],

        address: "5 Freedom Square, Kharkiv, Ukraine",
        openingHours: "Not presented as an open tourist attraction; access restrictions may apply",
        travelTip: "Study the building's unique geometric architecture and its historical significance. Use archival photographs to appreciate its original appearance."
    },

    {
        id: "mirror-stream",
        name: "Mirror Stream",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/mirror-stream-cover1.jpg",

        intro: "Mirror Stream is one of Kharkiv's most recognizable and beloved landmarks. This elegant white pavilion and fountain, surrounded by a peaceful public garden, has long been a popular place for photographs and gatherings.",

        history: "The Mirror Stream fountain and pavilion were created in 1947. Over the decades, the landmark became one of the most familiar symbols of Kharkiv, appearing on postcards, photographs, and souvenirs celebrating the city.",

        facts: [
            { label: "Built", value: "1947" },
            { label: "Ukrainian name", value: "Dzerkalnyi Strumin" },
            { label: "Famous for", value: "Fountain and white pavilion" }
        ],

        address: "Sumska Street, Kharkiv, Ukraine",
        openingHours: "Public access and fountain operation depend on local conditions",
        travelTip: "Look for historic photographs of the illuminated fountain and its beautiful white arches."
    },

    {
        id: "central-park-kharkiv",
        name: "Central Park",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/central-park-kharkiv-cover1.jpg",

        intro: "Central Park is one of Kharkiv's most popular green spaces. Known for its tree-lined avenues, recreational areas, and family attractions, the park has been an important part of the city's social and cultural life for generations.",

        history: "The park's history dates back to the late 19th century. It was later named after writer Maxim Gorky and became widely known as Gorky Park. In recent years, it has been known as Central Park. Its landscapes and attractions have made it a memorable place for many Kharkiv residents.",

        facts: [
            { label: "Origins", value: "Late 19th century" },
            { label: "Former name", value: "Gorky Park" },
            { label: "Famous for", value: "Green spaces and recreation" }
        ],

        address: "Sumska Street, Kharkiv, Ukraine",
        openingHours: "Park and attraction access may vary due to security conditions",
        travelTip: "Explore photographs of the park's gardens, walking paths, and attractions to discover its place in Kharkiv's everyday life."
    },

    {
        id: "annunciation-cathedral-kharkiv",
        name: "Annunciation Cathedral",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/annunciation-cathedral-kharkiv-cover1.jpg",

        intro: "Annunciation Cathedral is one of Kharkiv's most impressive religious landmarks. Famous for its distinctive red-and-white striped brickwork, monumental bell tower, and beautiful domes, the cathedral is an important part of the city's architectural heritage.",

        history: "The present cathedral was constructed between 1888 and 1901. Designed by architect Mikhail Lovtsov, it combines Byzantine-inspired elements with distinctive decorative brickwork and has become one of Kharkiv's most recognizable historic buildings.",

        facts: [
            { label: "Completed", value: "1901" },
            { label: "Architect", value: "Mikhail Lovtsov" },
            { label: "Architectural influence", value: "Neo-Byzantine" }
        ],

        address: "1 Blahovishchenska Square, Kharkiv, Ukraine",
        openingHours: "Religious services and visitor access may vary",
        travelTip: "Admire the cathedral's distinctive striped exterior and impressive bell tower through historical photographs and architectural records."
    },

    {
        id: "kharkiv-historical-museum",
        name: "Kharkiv Historical Museum",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/kharkiv-historical-museum-cover1.jpg",

        intro: "The Kharkiv Historical Museum is an important cultural institution dedicated to preserving the history of Kharkiv and the surrounding region. Its collections tell stories of local communities, traditions, historical events, and cultural development.",

        history: "The museum was founded in 1920 and developed into an important center for historical research and public education. Its exhibitions have covered archaeology, regional history, and the experiences of people who shaped Kharkiv over the centuries.",

        facts: [
            { label: "Founded", value: "1920" },
            { label: "Location", value: "Constitution Square" },
            { label: "Focus", value: "Regional history and culture" }
        ],

        address: "5 Universytetska Street, Kharkiv, Ukraine",
        openingHours: "Exhibition access may change; check official museum information",
        travelTip: "Explore the museum's historical collections and learn how Kharkiv developed into an important educational and cultural center."
    },

    {
        id: "constitution-square-kharkiv",
        name: "Constitution Square",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/constitution-square-kharkiv-cover1.jpg",

        intro: "Constitution Square is one of the oldest and most historically significant public spaces in Kharkiv. Located in the city center, it is surrounded by remarkable architecture and has played an important role in the city's development for centuries.",

        history: "The square's history dates back to the early development of Kharkiv. Over the centuries, it served as an important commercial, administrative, and cultural center. Known by several names throughout its history, it received the name Constitution Square in 1996.",

        facts: [
            { label: "Ukrainian name", value: "Maidan Konstytutsii" },
            { label: "Current name adopted", value: "1996" },
            { label: "Location", value: "Historic city center" }
        ],

        address: "Constitution Square, Kharkiv, Ukraine",
        openingHours: "Public access may be restricted due to security conditions",
        travelTip: "Explore historical photographs of the square and its surrounding architecture to discover how Kharkiv's city center changed over time."
    },

    {
        id: "shevchenko-garden-kharkiv",
        name: "Shevchenko Garden",
        city: "Kharkiv",
        country: "Ukraine",
        image: "../images/shevchenko-garden-kharkiv-cover1.jpg",

        intro: "Shevchenko Garden is one of Kharkiv's most beloved historic green spaces. Located near the city center, it is known for its beautiful walking paths, mature trees, and impressive monument dedicated to Ukrainian poet and artist Taras Shevchenko.",

        history: "The garden was established in 1804 during the early development of Kharkiv University. Over time, it became an important recreational and cultural destination. The famous monument to Taras Shevchenko was unveiled in 1935 and remains one of the city's recognizable landmarks.",

        facts: [
            { label: "Established", value: "1804" },
            { label: "Shevchenko monument", value: "1935" },
            { label: "Famous for", value: "Historic gardens and monuments" }
        ],

        address: "Sumska Street, Kharkiv, Ukraine",
        openingHours: "Public access may vary due to security conditions",
        travelTip: "Discover the history of the Taras Shevchenko monument and explore photographs of the garden's beautiful tree-lined pathways."
    },

    {
        id: "mariupol-drama-theatre",
        name: "Mariupol Drama Theatre",
        city: "Mariupol",
        country: "Ukraine",
        image: "../images/mariupol-drama-theatre-cover1.jpg",

        intro: "The Mariupol Drama Theatre was one of the city's most important cultural landmarks. For generations, it welcomed audiences to theatrical performances and community events. Its grand architecture and central location made it a familiar symbol of Mariupol's cultural life.",

        history: "The theatre building opened in 1960 and became an important center of performing arts in Mariupol. During the Russian siege of the city, hundreds of civilians sought shelter inside. On March 16, 2022, the building was destroyed in an airstrike, killing civilians. The attack became one of the most widely recognized tragedies of the siege.",

        facts: [
            { label: "Building opened", value: "1960" },
            { label: "Destroyed", value: "March 16, 2022" },
            { label: "Historical role", value: "Theatre and civilian shelter" }
        ],

        address: "Teatralna Square, Mariupol, Ukraine",
        openingHours: "Historic memorial location; not presented as an operating tourist attraction",
        travelTip: "Explore historical photographs and documented accounts of the theatre. Remember its importance to the cultural life of Mariupol and the civilians who sought refuge there."
    },

    {
        id: "freedom-square-mariupol",
        name: "Freedom Square",
        city: "Mariupol",
        country: "Ukraine",
        image: "../images/freedom-square-mariupol-cover1.jpg",

        intro: "Freedom Square was one of Mariupol's most recognizable modern public spaces. Known for its fountains, landscaped areas, and evening illumination, it was a popular gathering place where residents spent time with family and friends.",

        history: "Freedom Square underwent a major redevelopment before 2022, transforming it into a modern recreational space with fountains, lighting, and pedestrian areas. It became a symbol of the city's efforts to improve public spaces and create welcoming places for its residents.",

        facts: [
            { label: "Ukrainian name", value: "Ploshcha Svobody" },
            { label: "Famous feature", value: "Illuminated fountains" },
            { label: "Historical role", value: "Public gathering place" }
        ],

        address: "Freedom Square, Mariupol, Ukraine",
        openingHours: "Current public access and conditions cannot be confirmed",
        travelTip: "Look for photographs and videos of the square before 2022 to discover how it became a favorite meeting place for local residents."
    },

    {
        id: "mariupol-city-garden",
        name: "Mariupol City Garden",
        city: "Mariupol",
        country: "Ukraine",
        image: "../images/mariupol-city-garden-cover1.jpg",

        intro: "Mariupol City Garden was a beloved historic green space where generations of residents enjoyed peaceful walks, outdoor recreation, and time with family. Its trees, pathways, and public areas formed an important part of everyday life in the city.",

        history: "The City Garden traces its origins to the 19th century and became one of Mariupol's traditional recreational spaces. Over time, it developed into a familiar destination for local residents and visitors, reflecting the city's changing urban life.",

        facts: [
            { label: "Origins", value: "19th century" },
            { label: "Type", value: "Historic public garden" },
            { label: "Remembered for", value: "Walks and family recreation" }
        ],

        address: "Mariupol City Garden, Mariupol, Ukraine",
        openingHours: "Current access and park conditions cannot be confirmed",
        travelTip: "Explore archival images and personal stories that preserve memories of the garden and its role in everyday life."
    },

    {
        id: "mariupol-mosque",
        name: "Mariupol Mosque",
        city: "Mariupol",
        country: "Ukraine",
        image: "../images/mariupol-mosque-cover1.jpg",

        intro: "The Mariupol Mosque, also known as the Sultan Suleiman Mosque, is a distinctive religious and architectural landmark. Its elegant design reflects the city's cultural diversity and the traditions of its Muslim community.",

        history: "The Sultan Suleiman Mosque was opened in 2007 and became an important religious and community center in Mariupol. Its architecture was inspired by Ottoman traditions, adding a distinctive landmark to the city's cultural landscape.",

        facts: [
            { label: "Opened", value: "2007" },
            { label: "Also known as", value: "Sultan Suleiman Mosque" },
            { label: "Architectural influence", value: "Ottoman" }
        ],

        address: "Mariupol, Ukraine",
        openingHours: "Current religious services and visitor access cannot be confirmed",
        travelTip: "Discover the mosque's architecture through historical photographs and learn about the diverse communities that contributed to Mariupol's identity."
    },

    {
        id: "mariupol-seaside",
        name: "Mariupol Seaside",
        city: "Mariupol",
        country: "Ukraine",
        image: "../images/mariupol-seaside-cover1.jpg",

        intro: "The Mariupol seaside was an important part of the city's identity. Located on the coast of the Sea of Azov, its beaches and waterfront areas were places where families gathered, children played, and residents enjoyed summer evenings.",

        history: "Mariupol developed as an important port city on the Sea of Azov. Its coastal location influenced local trade, industry, and everyday life for generations. Before the devastation of 2022, the city's beaches and seaside neighborhoods were familiar recreational destinations.",

        facts: [
            { label: "Sea", value: "Sea of Azov" },
            { label: "City identity", value: "Historic port city" },
            { label: "Remembered for", value: "Beaches and seaside life" }
        ],

        address: "Sea of Azov coastline, Mariupol, Ukraine",
        openingHours: "Not presented as a safe or accessible recreational destination",
        travelTip: "Explore historical photographs of the waterfront and remember the seaside traditions that were part of life in Mariupol."
    },

    {
        id: "kuindzhi-art-museum",
        name: "Kuindzhi Art Museum",
        city: "Mariupol",
        country: "Ukraine",
        image: "../images/kuindzhi-art-museum-cover1.jpg",

        intro: "The Kuindzhi Art Museum was an important cultural institution dedicated to the artistic heritage of Mariupol and the surrounding region. Named after the celebrated landscape painter Arkhip Kuindzhi, who was born in Mariupol, it preserved and exhibited works of art for local residents and visitors.",

        history: "The museum opened in 2010 in a historic building and was named in honor of Arkhip Kuindzhi. During the siege of Mariupol in 2022, the museum building was severely damaged. Its destruction became another example of the devastating impact of war on the city's cultural heritage.",

        facts: [
            { label: "Opened", value: "2010" },
            { label: "Named after", value: "Arkhip Kuindzhi" },
            { label: "Building damaged", value: "2022" }
        ],

        address: "Mariupol, Ukraine",
        openingHours: "Historic museum site; not presented as an operating attraction",
        travelTip: "Learn about Arkhip Kuindzhi's paintings and the museum's collections through historical archives and available digital resources."
    },

    {
        id: "table-mountain",
        name: "Table Mountain",
        city: "Cape Town",
        country: "South Africa",
        image: "../images/table-mountain-cover1.jpg",

        intro: "Table Mountain is Cape Town's most iconic natural landmark, famous for its extraordinary flat summit and spectacular views over the city, Atlantic Ocean, and surrounding mountains. Visitors can explore its walking trails or reach the summit by cable car.",

        history: "Table Mountain has been an important landmark for thousands of years, long before the establishment of modern Cape Town. It holds cultural significance for the Indigenous peoples of the region, including the Khoekhoe and San. The Table Mountain Aerial Cableway opened in 1929, making the summit more accessible to visitors.",

        facts: [
            { label: "Elevation", value: "Approximately 1,086 meters" },
            { label: "Cableway opened", value: "1929" },
            { label: "Famous for", value: "Flat summit and panoramic views" }
        ],

        address: "Table Mountain National Park, Cape Town, South Africa",
        openingHours: "Cableway operating hours depend on season and weather",
        travelTip: "Choose a clear day for the best views. Strong winds can close the cableway, so check conditions before visiting."
    },

    {
        id: "bo-kaap",
        name: "Bo-Kaap",
        city: "Cape Town",
        country: "South Africa",
        image: "../images/bo-kaap-cover1.jpg",

        intro: "Bo-Kaap is one of Cape Town's most distinctive historic neighborhoods, known for its brightly colored houses, cobblestone streets, and rich cultural traditions. Located on the slopes of Signal Hill, the area offers a fascinating glimpse into the city's diverse heritage.",

        history: "Bo-Kaap developed during the 18th century and became closely associated with Cape Town's Muslim community, including descendants of enslaved people and others brought to the Cape from different parts of Africa and Asia. Its architecture, food, and traditions reflect centuries of cultural history.",

        facts: [
            { label: "Origins", value: "18th century" },
            { label: "Famous for", value: "Colorful historic houses" },
            { label: "Cultural heritage", value: "Cape Muslim traditions" }
        ],

        address: "Bo-Kaap, Cape Town, South Africa",
        openingHours: "Residential neighborhood; individual attractions have their own hours",
        travelTip: "Respect residents' privacy when taking photographs. Consider a local guided walking tour to learn about the neighborhood's history."
    },

    {
        id: "robben-island",
        name: "Robben Island",
        city: "Cape Town",
        country: "South Africa",
        image: "../images/robben-island-cover1.jpg",

        intro: "Robben Island is one of South Africa's most important historical landmarks. Located in Table Bay near Cape Town, the island is internationally known for its former prison, where Nelson Mandela and many other political prisoners were held during apartheid.",

        history: "Robben Island served several purposes over the centuries, including as a place of imprisonment and isolation. During apartheid, it became a maximum-security prison for political prisoners. Nelson Mandela spent approximately 18 of his 27 years of imprisonment there. The island became a UNESCO World Heritage Site in 1999.",

        facts: [
            { label: "UNESCO designation", value: "1999" },
            { label: "Famous prisoner", value: "Nelson Mandela" },
            { label: "Location", value: "Table Bay" }
        ],

        address: "Robben Island, Table Bay, Cape Town, South Africa",
        openingHours: "Tours operate on scheduled departures and depend on weather",
        travelTip: "Book an official tour in advance. Ferries generally depart from the V&A Waterfront, and rough seas can affect departures."
    },

    {
        id: "boulders-beach",
        name: "Boulders Beach",
        city: "Cape Town",
        country: "South Africa",
        image: "../images/boulders-beach-cover1.jpg",

        intro: "Boulders Beach is a beautiful coastal destination near Simon's Town, famous for its colony of endangered African penguins. Surrounded by large granite boulders and sheltered bays, it offers visitors a rare opportunity to observe these remarkable seabirds in their natural habitat.",

        history: "African penguins began establishing a breeding colony at Boulders Beach in 1982. The area later became an important protected habitat within Table Mountain National Park. Conservation efforts help protect the penguins while allowing visitors to observe them from designated boardwalks.",

        facts: [
            { label: "Penguin colony established", value: "1982" },
            { label: "Species", value: "African penguin" },
            { label: "Location", value: "Simon's Town" }
        ],

        address: "Kleintuin Road, Simon's Town, Cape Town, South Africa",
        openingHours: "Daytime access; seasonal opening hours apply",
        travelTip: "Use the designated boardwalks and keep a safe distance from the penguins. Never feed or touch the animals."
    },

    {
        id: "va-waterfront",
        name: "V&A Waterfront",
        city: "Cape Town",
        country: "South Africa",
        image: "../images/va-waterfront-cover1.jpg",

        intro: "The V&A Waterfront is one of Cape Town's most popular destinations, combining a working harbor with restaurants, shops, museums, entertainment, and spectacular views of Table Mountain. It is a lively meeting place for both residents and visitors.",

        history: "The waterfront developed around Cape Town's historic harbor, with major construction beginning in the 19th century. Its name refers to Queen Victoria and her son Prince Alfred, who laid the foundation stone for the first basin in 1860. The area was later redeveloped into a vibrant mixed-use waterfront district.",

        facts: [
            { label: "Historic harbor development", value: "19th century" },
            { label: "Named after", value: "Victoria and Alfred" },
            { label: "Famous for", value: "Harbor, dining, and entertainment" }
        ],

        address: "V&A Waterfront, Cape Town, South Africa",
        openingHours: "Open public areas; individual businesses have different hours",
        travelTip: "Visit around sunset for beautiful harbor views. The waterfront is also a common departure point for Robben Island tours."
    },

    {
        id: "kirstenbosch-botanical-garden",
        name: "Kirstenbosch Botanical Garden",
        city: "Cape Town",
        country: "South Africa",
        image: "../images/kirstenbosch-botanical-garden-cover1.jpg",

        intro: "Kirstenbosch National Botanical Garden is one of the world's most celebrated botanical gardens. Located on the eastern slopes of Table Mountain, it showcases South Africa's extraordinary plant diversity in a spectacular natural setting.",

        history: "Kirstenbosch was established in 1913 to conserve and display South Africa's indigenous plants. The garden became internationally recognized for its contribution to botanical conservation and education. Its famous elevated canopy walkway, nicknamed the Boomslang, opened in 2014.",

        facts: [
            { label: "Established", value: "1913" },
            { label: "Famous walkway", value: "Boomslang" },
            { label: "Known for", value: "Indigenous South African plants" }
        ],

        address: "Rhodes Drive, Newlands, Cape Town, South Africa",
        openingHours: "Daily daytime access; seasonal hours apply",
        travelTip: "Walk along the Boomslang canopy walkway for beautiful views of the gardens and mountains. Comfortable walking shoes are recommended."
    },

    {
        id: "gyeongbokgung-palace",
        name: "Gyeongbokgung Palace",
        city: "Seoul",
        country: "South Korea",
        image: "../images/gyeongbokgung-palace-cover1.jpg",

        intro: "Gyeongbokgung Palace is one of Seoul's most famous historical landmarks and the largest of the Five Grand Palaces built during the Joseon Dynasty. Known for its magnificent traditional architecture, impressive gates, and beautiful mountain backdrop, it offers visitors a fascinating journey into Korea's royal history.",

        history: "Gyeongbokgung Palace was originally constructed in 1395, shortly after the founding of the Joseon Dynasty. It served as the main royal palace for generations. The palace was damaged and destroyed during several historical conflicts, including the Japanese invasions of the late 16th century. Extensive restoration projects have helped preserve and reconstruct its historic buildings.",

        facts: [
            { label: "Originally built", value: "1395" },
            { label: "Dynasty", value: "Joseon" },
            { label: "Famous for", value: "Royal architecture and ceremonies" }
        ],

        address: "161 Sajik-ro, Jongno-gu, Seoul, South Korea",
        openingHours: "Seasonal hours; generally closed on Tuesdays",
        travelTip: "Visit during the changing of the royal guard ceremony. Traditional hanbok clothing is popular among visitors, and eligible hanbok wearers may receive free admission."
    },

    {
        id: "n-seoul-tower",
        name: "N Seoul Tower",
        city: "Seoul",
        country: "South Korea",
        image: "../images/n-seoul-tower-cover1.jpg",

        intro: "N Seoul Tower is one of the most recognizable landmarks in South Korea's capital. Located on Namsan Mountain, the tower offers spectacular panoramic views of Seoul's skyline, surrounding hills, and the Han River.",

        history: "The tower was completed in 1971 as a broadcasting and communications facility. It opened to the public in 1980 and gradually became one of Seoul's most popular attractions. Today, it is especially famous for its observation decks, nighttime illumination, and romantic love-lock displays.",

        facts: [
            { label: "Completed", value: "1971" },
            { label: "Opened to public", value: "1980" },
            { label: "Tower height", value: "Approximately 236 meters" }
        ],

        address: "105 Namsangongwon-gil, Yongsan-gu, Seoul, South Korea",
        openingHours: "Observation deck hours may vary by day and season",
        travelTip: "Visit shortly before sunset to enjoy daytime, sunset, and nighttime views. The Namsan cable car is a popular way to reach the area."
    },

    {
        id: "bukchon-hanok-village",
        name: "Bukchon Hanok Village",
        city: "Seoul",
        country: "South Korea",
        image: "../images/bukchon-hanok-village-cover1.jpg",

        intro: "Bukchon Hanok Village is a beautiful historic neighborhood in central Seoul, famous for its traditional Korean houses known as hanok. Its narrow streets and tiled rooftops provide a striking contrast to the modern city surrounding it.",

        history: "Bukchon developed as a residential area during the Joseon Dynasty, located between Gyeongbokgung and Changdeokgung palaces. The neighborhood preserves traditional Korean architectural styles and remains a living residential community rather than an open-air museum.",

        facts: [
            { label: "Historic period", value: "Joseon Dynasty" },
            { label: "Traditional houses", value: "Hanok" },
            { label: "Location", value: "Jongno-gu, Seoul" }
        ],

        address: "Bukchon-ro, Jongno-gu, Seoul, South Korea",
        openingHours: "Visitor access restrictions apply in designated residential areas",
        travelTip: "Respect residents' privacy and observe posted visitor hours. Avoid loud conversations, blocking doorways, or photographing private interiors."
    },

    {
        id: "myeongdong",
        name: "Myeongdong",
        city: "Seoul",
        country: "South Korea",
        image: "../images/myeongdong.jpg",

        intro: "Myeongdong is one of Seoul's most energetic shopping and entertainment districts. Famous for its Korean beauty stores, fashion boutiques, street food, and bright signs, the neighborhood attracts visitors from around the world.",

        history: "Myeongdong developed into an important commercial district during the 20th century. Over time, it became a major center for shopping, fashion, and popular culture. Today, it reflects Seoul's dynamic modern lifestyle and international influence.",

        facts: [
            { label: "Famous for", value: "Shopping and street food" },
            { label: "Popular products", value: "Korean cosmetics and fashion" },
            { label: "Location", value: "Jung-gu, Seoul" }
        ],

        address: "Myeongdong-gil, Jung-gu, Seoul, South Korea",
        openingHours: "Public streets are accessible; shop and market hours vary",
        travelTip: "Visit in the evening when street food stalls and illuminated storefronts create a lively atmosphere. Try traditional Korean snacks."
    },

    {
        id: "changdeokgung-palace",
        name: "Changdeokgung Palace",
        city: "Seoul",
        country: "South Korea",
        image: "../images/changdeokgung-palace-cover1.jpg",

        intro: "Changdeokgung Palace is one of Seoul's most beautiful royal palaces and a UNESCO World Heritage Site. Known for its elegant traditional buildings and harmonious relationship with the surrounding landscape, it offers a peaceful look into Korea's royal past.",

        history: "Changdeokgung Palace was built in 1405 during the Joseon Dynasty. It became an important royal residence and was especially valued for its natural setting. The palace's famous Huwon, or Secret Garden, was used by members of the royal family for relaxation and reflection. UNESCO designated the palace complex a World Heritage Site in 1997.",

        facts: [
            { label: "Built", value: "1405" },
            { label: "UNESCO designation", value: "1997" },
            { label: "Famous garden", value: "Huwon Secret Garden" }
        ],

        address: "99 Yulgok-ro, Jongno-gu, Seoul, South Korea",
        openingHours: "Seasonal hours; generally closed on Mondays",
        travelTip: "Reserve a Secret Garden visit in advance when required. Autumn is especially beautiful when the surrounding trees change color."
    },

    {
        id: "dongdaemun-design-plaza",
        name: "Dongdaemun Design Plaza",
        city: "Seoul",
        country: "South Korea",
        image: "../images/dongdaemun-design-plaza.jpg",

        intro: "Dongdaemun Design Plaza, commonly known as DDP, is one of Seoul's most futuristic architectural landmarks. Its flowing metallic surfaces and curved design make it a striking symbol of contemporary Korean creativity, design, and innovation.",

        history: "Dongdaemun Design Plaza was designed by internationally renowned architect Zaha Hadid in collaboration with Samoo Architects & Engineers. Opened in 2014, the complex was developed as a major center for design exhibitions, fashion events, conferences, and cultural activities.",

        facts: [
            { label: "Opened", value: "2014" },
            { label: "Architect", value: "Zaha Hadid" },
            { label: "Famous for", value: "Futuristic architecture and design" }
        ],

        address: "281 Eulji-ro, Jung-gu, Seoul, South Korea",
        openingHours: "Public areas and exhibition spaces have different operating hours",
        travelTip: "Visit after sunset to photograph the illuminated architecture. Check the exhibition calendar for design events and special installations."
    },

    {
        id: "stanley-park",
        name: "Stanley Park",
        city: "Vancouver",
        country: "Canada",
        image: "../images/stanley-park-cover1.jpg",

        intro: "Stanley Park is one of Vancouver's most famous natural landmarks, offering beautiful forests, beaches, walking trails, and spectacular views of the Pacific Ocean. Located next to downtown Vancouver, the park is a peaceful escape from the busy city and a favorite destination for residents and visitors.",

        history: "Stanley Park officially opened in 1888 and was named after Lord Stanley, the Governor General of Canada at the time. However, the land has been home to Indigenous peoples for thousands of years, including communities connected to the Musqueam, Squamish, and Tsleil-Waututh Nations. Today, the park is celebrated for its natural beauty, cultural heritage, and famous seawall.",

        facts: [
            { label: "Opened", value: "1888" },
            { label: "Area", value: "Approximately 405 hectares" },
            { label: "Famous for", value: "Seawall, forests, and ocean views" }
        ],

        address: "Stanley Park, Vancouver, British Columbia, Canada",
        openingHours: "Park access varies by area; individual attractions have separate hours",
        travelTip: "Rent a bicycle to explore the famous Stanley Park Seawall. Visit Brockton Point to see the historic lighthouse and nearby First Nations totem poles."
    },

    {
        id: "capilano-suspension-bridge",
        name: "Capilano Suspension Bridge",
        city: "Vancouver",
        country: "Canada",
        image: "../images/capilano-suspension-bridge-cover1.jpg",

        intro: "Capilano Suspension Bridge is one of the most exciting attractions near Vancouver. Stretching high above the Capilano River, this impressive bridge offers breathtaking views of the surrounding rainforest and a memorable adventure among towering evergreen trees.",

        history: "The original Capilano Suspension Bridge was constructed in 1889 by George Grant Mackay using hemp ropes and cedar planks. Over the years, the bridge was rebuilt and improved to accommodate visitors. Today, the attraction also features treetop walkways and a dramatic cliffside experience, making it a popular destination for nature lovers.",

        facts: [
            { label: "Originally built", value: "1889" },
            { label: "Bridge length", value: "Approximately 137 meters" },
            { label: "Height above river", value: "Approximately 70 meters" }
        ],

        address: "3735 Capilano Road, North Vancouver, British Columbia, Canada",
        openingHours: "Daily opening hours vary by season and special events",
        travelTip: "Arrive early to avoid large crowds. Wear comfortable shoes and allow enough time to explore the Treetops Adventure and Cliffwalk attractions."
    },

    {
        id: "granville-island",
        name: "Granville Island",
        city: "Vancouver",
        country: "Canada",
        image: "../images/granville-island-cover1.jpg",

        intro: "Granville Island is one of Vancouver's most vibrant cultural destinations, famous for its colorful public market, artisan shops, galleries, theaters, and waterfront restaurants. Located beneath the Granville Street Bridge, it combines creative energy with beautiful views of False Creek.",

        history: "Granville Island was developed as an industrial area in the early 20th century. After industrial activity declined, the district was transformed into a cultural and commercial destination during the 1970s. The Granville Island Public Market opened in 1979 and became one of the city's most beloved attractions.",

        facts: [
            { label: "Industrial development", value: "Early 20th century" },
            { label: "Public Market opened", value: "1979" },
            { label: "Famous for", value: "Food market, art, and waterfront" }
        ],

        address: "1661 Duranleau Street, Vancouver, British Columbia, Canada",
        openingHours: "Public areas are accessible daily; market and business hours vary",
        travelTip: "Explore the Public Market and try locally prepared food. Consider arriving by False Creek Ferry for beautiful waterfront views."
    },

    {
        id: "gastown-steam-clock",
        name: "Gastown Steam Clock",
        city: "Vancouver",
        country: "Canada",
        image: "../images/gastown-steam-clock-cover1.jpg",

        intro: "The Gastown Steam Clock is one of Vancouver's most recognizable landmarks. Located in the historic Gastown district, the clock attracts visitors with its distinctive antique-inspired design and musical steam whistles.",

        history: "The Gastown Steam Clock was installed in 1977 as part of efforts to revitalize Vancouver's historic Gastown neighborhood. Designed by clockmaker Raymond Saunders, it uses steam in its whistle system, while its timekeeping mechanism is electrically powered. The clock has become a popular symbol of the district's character and heritage.",

        facts: [
            { label: "Installed", value: "1977" },
            { label: "Clockmaker", value: "Raymond Saunders" },
            { label: "Famous for", value: "Steam whistles and historic design" }
        ],

        address: "305 Water Street, Vancouver, British Columbia, Canada",
        openingHours: "Outdoor landmark accessible throughout the day",
        travelTip: "Visit near a quarter-hour mark to hear the clock's whistles. Take time to explore Gastown's historic brick buildings and cobblestone streets."
    },

    {
        id: "vancouver-lookout",
        name: "Vancouver Lookout",
        city: "Vancouver",
        country: "Canada",
        image: "../images/vancouver-lookout-cover1.jpg",

        intro: "Vancouver Lookout is a panoramic observation deck located high above downtown Vancouver in the Harbour Centre building. Visitors can enjoy spectacular views of the city's skyline, busy harbor, surrounding mountains, and nearby neighborhoods.",

        history: "Harbour Centre was completed in 1977 and became one of Vancouver's best-known downtown landmarks. Its observation deck has welcomed visitors for decades, offering a unique perspective on the city's development and geography. A glass elevator carries guests toward the viewing level.",

        facts: [
            { label: "Opened", value: "1977" },
            { label: "Observation height", value: "Approximately 168 meters" },
            { label: "Famous for", value: "360-degree panoramic views" }
        ],

        address: "555 West Hastings Street, Vancouver, British Columbia, Canada",
        openingHours: "Observation deck hours vary; check the official schedule",
        travelTip: "Visit on a clear day to see the North Shore Mountains and surrounding waterways. Late afternoon offers beautiful lighting for photographs."
    },

    {
        id: "queen-elizabeth-park",
        name: "Queen Elizabeth Park",
        city: "Vancouver",
        country: "Canada",
        image: "../images/queen-elizabeth-park-cover1.jpg",

        intro: "Queen Elizabeth Park is a beautiful public park located on one of Vancouver's highest points. Famous for its colorful gardens, peaceful walking paths, and panoramic views of the city and North Shore Mountains, it is a wonderful destination for nature lovers and photographers.",

        history: "The site was once used as a basalt quarry before being transformed into a public park. The park was named in honor of Queen Elizabeth, the Queen Mother, following the royal visit to Canada in 1939. Over the following decades, its gardens and landscaped areas developed into one of Vancouver's most attractive green spaces.",

        facts: [
            { label: "Elevation", value: "Approximately 125 meters above sea level" },
            { label: "Famous attraction", value: "Bloedel Conservatory" },
            { label: "Known for", value: "Gardens and skyline views" }
        ],

        address: "4600 Cambie Street, Vancouver, British Columbia, Canada",
        openingHours: "Park access is generally available daily; conservatory hours vary",
        travelTip: "Visit during spring or summer to enjoy the colorful gardens. Walk to the highest viewpoints for beautiful photographs of Vancouver and the mountains."
    },

    {
        id: "christ-the-redeemer",
        name: "Christ the Redeemer",
        city: "Rio de Janeiro",
        country: "Brazil",
        image: "../images/christ-the-redeemer-cover1.jpg",

        intro: "Christ the Redeemer is one of the most recognizable landmarks in the world. Standing on top of Corcovado Mountain, the enormous Art Deco statue overlooks Rio de Janeiro and offers breathtaking panoramic views of the city, mountains, and Atlantic Ocean.",

        history: "The idea of constructing a monumental statue on Corcovado Mountain developed in the early 20th century. Construction began in 1922, and the monument was officially inaugurated in 1931. The statue was designed by Brazilian engineer Heitor da Silva Costa, with contributions from French sculptor Paul Landowski and other artists and engineers. Today, it is one of Brazil's most famous cultural and religious symbols.",

        facts: [
            { label: "Inaugurated", value: "1931" },
            { label: "Statue height", value: "Approximately 30 meters, excluding pedestal" },
            { label: "Location", value: "Corcovado Mountain" }
        ],

        address: "Parque Nacional da Tijuca, Alto da Boa Vista, Rio de Janeiro, Brazil",
        openingHours: "Visitor access depends on transport schedules and weather conditions",
        travelTip: "Visit early in the morning for smaller crowds and clearer views. The Corcovado train is a popular way to reach the monument."
    },

    {
        id: "sugarloaf-mountain",
        name: "Sugarloaf Mountain",
        city: "Rio de Janeiro",
        country: "Brazil",
        image: "../images/sugarloaf-mountain-cover1.jpg",

        intro: "Sugarloaf Mountain is one of Rio de Janeiro's most spectacular natural landmarks. Rising above Guanabara Bay, this distinctive granite peak offers unforgettable views of the city's coastline, surrounding mountains, and famous beaches.",

        history: "Sugarloaf Mountain has been a recognizable landmark for centuries and played an important role in the maritime history of Guanabara Bay. In 1912, the first cable car system connecting the area opened, making the mountain accessible to visitors. The cable car experience has since become one of Rio's most popular attractions.",

        facts: [
            { label: "Elevation", value: "Approximately 396 meters" },
            { label: "Cable car opened", value: "1912" },
            { label: "Famous for", value: "Panoramic views and cable cars" }
        ],

        address: "Avenida Pasteur, 520, Urca, Rio de Janeiro, Brazil",
        openingHours: "Cable car operating hours vary by season and special events",
        travelTip: "Visit in the late afternoon to enjoy spectacular sunset views. Allow enough time to explore both cable car stations."
    },

    {
        id: "copacabana-beach",
        name: "Copacabana Beach",
        city: "Rio de Janeiro",
        country: "Brazil",
        image: "../images/copacabana-beach-cover1.jpg",

        intro: "Copacabana Beach is one of the most famous urban beaches in the world. Stretching along Rio de Janeiro's Atlantic coastline, it is known for its golden sand, lively beach culture, beautiful ocean views, and distinctive black-and-white wave-patterned promenade.",

        history: "Copacabana developed rapidly during the late 19th and early 20th centuries as Rio de Janeiro expanded toward the coast. The neighborhood became internationally famous for its hotels, entertainment, and beach lifestyle. The iconic promenade was redesigned in the 1970s by Brazilian landscape architect Roberto Burle Marx.",

        facts: [
            { label: "Beach length", value: "Approximately 4 kilometers" },
            { label: "Famous promenade", value: "Black-and-white wave mosaic" },
            { label: "Known for", value: "Beach culture and celebrations" }
        ],

        address: "Avenida Atlântica, Copacabana, Rio de Janeiro, Brazil",
        openingHours: "Public beach accessible daily; services and facilities have varying hours",
        travelTip: "Visit during daylight hours to enjoy the beach atmosphere. Keep personal belongings secure and pay attention to local swimming safety warnings."
    },

    {
        id: "selaron-steps",
        name: "Selarón Steps",
        city: "Rio de Janeiro",
        country: "Brazil",
        image: "../images/selaron-steps.jpg",

        intro: "The Selarón Steps, also known as Escadaria Selarón, are one of Rio de Janeiro's most colorful artistic landmarks. Covered with thousands of vibrant ceramic tiles, the staircase connects the neighborhoods of Lapa and Santa Teresa and has become a popular destination for art lovers and photographers.",

        history: "Chilean-born artist Jorge Selarón began decorating the staircase in 1990 as a personal artistic project. Over the years, he added colorful tiles from Brazil and countries around the world. The staircase gradually became an internationally recognized work of public art and a symbol of Rio's creative spirit.",

        facts: [
            { label: "Project began", value: "1990" },
            { label: "Artist", value: "Jorge Selarón" },
            { label: "Number of steps", value: "Approximately 215" }
        ],

        address: "Rua Manuel Carneiro, Santa Teresa, Rio de Janeiro, Brazil",
        openingHours: "Outdoor public staircase; access may vary",
        travelTip: "Visit in the morning for better photography conditions and fewer crowds. Respect nearby residents and keep your belongings secure."
    },

    {
        id: "maracana-stadium",
        name: "Maracanã Stadium",
        city: "Rio de Janeiro",
        country: "Brazil",
        image: "../images/maracana-stadium-cover1.jpg",

        intro: "Maracanã Stadium is one of the most legendary football stadiums in the world. Famous for its passionate atmosphere and historic sporting events, it has hosted unforgettable matches involving Brazil's national team and some of the greatest football players in history.",

        history: "Maracanã Stadium opened in 1950 for the FIFA World Cup hosted by Brazil. It became internationally famous after hosting the dramatic 1950 World Cup deciding match between Brazil and Uruguay. The stadium was extensively renovated before the 2014 FIFA World Cup, when it hosted the final between Germany and Argentina. It also served as the venue for the opening and closing ceremonies of the 2016 Summer Olympics.",

        facts: [
            { label: "Opened", value: "1950" },
            { label: "Famous events", value: "1950 and 2014 FIFA World Cups" },
            { label: "Seating capacity", value: "Approximately 78,000 spectators" }
        ],

        address: "Avenida Presidente Castelo Branco, Portão 3, Maracanã, Rio de Janeiro, Brazil",
        openingHours: "Stadium tours depend on match schedules and special events",
        travelTip: "Check the official schedule before visiting. If possible, experience a live football match to enjoy the stadium's incredible atmosphere."
    },

    {
        id: "tijuca-national-park",
        name: "Tijuca National Park",
        city: "Rio de Janeiro",
        country: "Brazil",
        image: "../images/tijuca-national-park.jpg",

        intro: "Tijuca National Park is a spectacular protected area of tropical Atlantic rainforest within Rio de Janeiro. The park features lush vegetation, waterfalls, hiking trails, mountain viewpoints, and diverse wildlife, offering a remarkable natural escape from the surrounding city.",

        history: "Much of the Tijuca Forest was cleared for agriculture during the 18th and 19th centuries, particularly for coffee plantations. In 1861, Emperor Pedro II ordered reforestation efforts to help protect the region's water supply. Over time, the forest recovered, and Tijuca National Park was officially established in 1961. Today, it is an important example of urban forest conservation.",

        facts: [
            { label: "National park established", value: "1961" },
            { label: "Historic reforestation", value: "Began in 1861" },
            { label: "Ecosystem", value: "Atlantic rainforest" }
        ],

        address: "Parque Nacional da Tijuca, Rio de Janeiro, Brazil",
        openingHours: "Access hours vary by park sector, trail, and weather conditions",
        travelTip: "Wear comfortable hiking shoes, carry drinking water, and check trail conditions before visiting. Guided hikes are a good option for exploring unfamiliar routes."
    },

    {
        id: "pyramids-of-giza",
        name: "Pyramids of Giza",
        city: "Cairo",
        country: "Egypt",
        image: "../images/pyramids-of-giza.jpg",

        intro: "The Pyramids of Giza are among the most extraordinary monuments of the ancient world. Located on the Giza Plateau near Cairo, these enormous stone structures were built as royal tombs for Egyptian pharaohs and remain powerful symbols of ancient Egyptian civilization.",

        history: "The three main pyramids were constructed during Egypt's Fourth Dynasty, approximately 4,500 years ago. They were built for the pharaohs Khufu, Khafre, and Menkaure. The Great Pyramid of Khufu is the oldest and only surviving monument of the original Seven Wonders of the Ancient World. The Giza pyramid complex became part of a UNESCO World Heritage Site in 1979.",

        facts: [
            { label: "Built", value: "Approximately 2600–2500 BCE" },
            { label: "Great Pyramid original height", value: "Approximately 146.6 meters" },
            { label: "UNESCO designation", value: "1979" }
        ],

        address: "Al Haram, Giza Governorate, Egypt",
        openingHours: "Daily daytime access; hours and interior entry schedules may vary",
        travelTip: "Visit early in the morning to avoid intense heat and large crowds. Bring drinking water, sun protection, and comfortable walking shoes."
    },

    {
        id: "great-sphinx-of-giza",
        name: "Great Sphinx of Giza",
        city: "Cairo",
        country: "Egypt",
        image: "../images/great-sphinx-of-giza-cover1.jpg",

        intro: "The Great Sphinx of Giza is one of the world's most mysterious ancient monuments. Carved from natural limestone, this enormous statue combines the body of a lion with a human head and stands near the famous pyramids on the Giza Plateau.",

        history: "Most Egyptologists believe the Great Sphinx was constructed during the reign of Pharaoh Khafre in the Fourth Dynasty, around 2500 BCE, although some aspects of its origin remain debated. Over thousands of years, the monument was partially buried by desert sand and later uncovered and restored through numerous archaeological efforts.",

        facts: [
            { label: "Estimated age", value: "Approximately 4,500 years" },
            { label: "Length", value: "Approximately 73 meters" },
            { label: "Height", value: "Approximately 20 meters" }
        ],

        address: "Giza Plateau, Al Haram, Giza Governorate, Egypt",
        openingHours: "Generally follows Giza archaeological site visiting hours",
        travelTip: "Combine your visit with the nearby pyramids. Early morning light is excellent for photographs, and guided tours can help explain the monument's history."
    },

    {
        id: "grand-egyptian-museum",
        name: "Grand Egyptian Museum",
        city: "Cairo",
        country: "Egypt",
        image: "../images/grand-egyptian-museum-cover1.jpg",

        intro: "The Grand Egyptian Museum is a major archaeological museum located near the Pyramids of Giza. Designed to showcase the extraordinary history of ancient Egypt, it features monumental statues, archaeological discoveries, and collections that reveal thousands of years of Egyptian civilization.",

        history: "The Grand Egyptian Museum was developed as a major cultural project to preserve and display Egypt's archaeological heritage in a modern setting near the Giza Plateau. Its design was selected through an international architectural competition in 2003. Following a phased opening, the museum celebrated its official inauguration in November 2025, becoming a major destination for visitors interested in ancient Egyptian history.",

        facts: [
            { label: "Official inauguration", value: "2025" },
            { label: "Location", value: "Near the Giza Pyramids" },
            { label: "Famous collection", value: "Treasures of Tutankhamun" }
        ],

        address: "Cairo-Alexandria Desert Road, Giza, Egypt",
        openingHours: "Museum opening hours and gallery access may vary; check the official website",
        travelTip: "Allow several hours to explore the collections. Book tickets through official channels and consider combining your visit with the Pyramids of Giza."
    },

    {
        id: "khan-el-khalili",
        name: "Khan el-Khalili",
        city: "Cairo",
        country: "Egypt",
        image: "../images/khan-el-khalili-cover1.jpg",

        intro: "Khan el-Khalili is one of Cairo's most famous historic markets. Located in the heart of Islamic Cairo, its narrow streets are filled with traditional shops, colorful lanterns, jewelry, spices, handicrafts, and lively cafés.",

        history: "Khan el-Khalili was established in the late 14th century during the Mamluk period, traditionally associated with the emir Jaharkas al-Khalili. Over the centuries, it developed into an important center of trade and craftsmanship. Today, the market preserves much of the atmosphere and architectural character of historic Cairo.",

        facts: [
            { label: "Established", value: "Late 14th century" },
            { label: "Historic period", value: "Mamluk era" },
            { label: "Famous for", value: "Traditional markets and handicrafts" }
        ],

        address: "El-Gamaleya, Cairo Governorate, Egypt",
        openingHours: "Market streets are publicly accessible; individual shops have varying hours",
        travelTip: "Explore the market in the late afternoon or evening. Bargaining is common in many souvenir shops, and nearby traditional cafés offer a place to relax."
    },

    {
        id: "cairo-citadel",
        name: "Cairo Citadel",
        city: "Cairo",
        country: "Egypt",
        image: "../images/cairo-citadel-cover1.jpg",

        intro: "The Cairo Citadel, also known as the Citadel of Saladin, is a magnificent medieval fortress overlooking Egypt's capital. Famous for its historic defensive walls, impressive mosques, and panoramic city views, it is one of Cairo's most important architectural landmarks.",

        history: "Construction of the Cairo Citadel began under Salah ad-Din, commonly known as Saladin, in the late 12th century. The fortress served as a center of political and military power for centuries. One of its most recognizable buildings is the Mosque of Muhammad Ali, constructed during the 19th century and famous for its grand Ottoman-inspired architecture.",

        facts: [
            { label: "Construction began", value: "1176" },
            { label: "Founder", value: "Saladin" },
            { label: "Famous landmark", value: "Mosque of Muhammad Ali" }
        ],

        address: "Salah Salem Street, Al Khalifa, Cairo Governorate, Egypt",
        openingHours: "Daily visiting hours; schedules may change during holidays",
        travelTip: "Visit on a clear day to enjoy spectacular views over Cairo. Wear comfortable shoes and dress respectfully when entering religious buildings."
    },

    {
        id: "cairo-tower",
        name: "Cairo Tower",
        city: "Cairo",
        country: "Egypt",
        image: "../images/cairo-tower-cover1.jpg",

        intro: "Cairo Tower is one of the most recognizable modern landmarks in Egypt's capital. Located on Gezira Island in the Nile River, the tower offers breathtaking panoramic views of Cairo's skyline, historic districts, and surrounding landscape.",

        history: "Cairo Tower was constructed between 1956 and 1961 during the presidency of Gamal Abdel Nasser. Designed by Egyptian architect Naoum Shebib, its distinctive lattice structure was inspired by the lotus flower, an important symbol in ancient Egyptian culture. The tower became a celebrated symbol of modern Egyptian architecture.",

        facts: [
            { label: "Completed", value: "1961" },
            { label: "Height", value: "Approximately 187 meters" },
            { label: "Architect", value: "Naoum Shebib" }
        ],

        address: "Gezira Island, Zamalek, Cairo Governorate, Egypt",
        openingHours: "Observation deck hours may vary by season and special events",
        travelTip: "Visit shortly before sunset to enjoy daytime and nighttime views of Cairo. Clear weather offers the best visibility across the Nile and surrounding city."
    },

    {
        id: "warsaw-old-town",
        name: "Warsaw Old Town",
        city: "Warsaw",
        country: "Poland",
        image: "../images/warsaw-old-town.jpg",

        intro: "Warsaw Old Town is the historic heart of Poland's capital, famous for its colorful buildings, cobblestone streets, charming squares, and remarkable reconstruction after World War II. Today, it is one of Warsaw's most beautiful and meaningful destinations.",

        history: "Warsaw's Old Town developed during the medieval period and became an important center of city life. During World War II, especially following the Warsaw Uprising of 1944, much of the historic district was deliberately destroyed by German forces. After the war, Polish architects, historians, and residents worked to reconstruct the area using historical paintings, photographs, and architectural records. The Historic Centre of Warsaw was added to the UNESCO World Heritage List in 1980.",

        facts: [
            { label: "Origins", value: "Medieval period" },
            { label: "UNESCO designation", value: "1980" },
            { label: "Famous for", value: "Postwar historical reconstruction" }
        ],

        address: "Rynek Starego Miasta, Warsaw, Poland",
        openingHours: "Public streets and squares are generally accessible daily",
        travelTip: "Explore the Old Town on foot and visit the Market Square. Early morning is ideal for photographs, while evening offers a beautiful atmosphere."
    },

    {
        id: "royal-castle-warsaw",
        name: "Royal Castle",
        city: "Warsaw",
        country: "Poland",
        image: "../images/royal-castle-warsaw-cover1.jpg",

        intro: "The Royal Castle in Warsaw is one of Poland's most important historic buildings. Located on Castle Square, this magnificent former royal residence is famous for its elegant interiors, impressive art collections, and central role in Polish political history.",

        history: "The Royal Castle developed from a medieval residence into a major royal and parliamentary center. It served as the residence of Polish monarchs and witnessed important historical events, including the adoption of the Constitution of 3 May 1791. During World War II, the castle was severely damaged and later destroyed by German forces. Reconstruction began in the 1970s, and the restored castle reopened to visitors in 1984.",

        facts: [
            { label: "Historic role", value: "Royal residence and parliamentary center" },
            { label: "Important event", value: "Constitution of 3 May 1791" },
            { label: "Reopened", value: "1984" }
        ],

        address: "Plac Zamkowy 4, Warsaw, Poland",
        openingHours: "Museum visiting hours vary by day and season",
        travelTip: "Explore the Royal Apartments and historic chambers. Combine your visit with Castle Square and the nearby Old Town."
    },

    {
        id: "lazienki-park",
        name: "Łazienki Park",
        city: "Warsaw",
        country: "Poland",
        image: "../images/lazienki-park-cover1.jpg",

        intro: "Łazienki Park, also known as Royal Łazienki, is one of Warsaw's most beautiful green spaces. Famous for its elegant gardens, peaceful lakes, historic monuments, and the Palace on the Isle, it offers a relaxing escape from the busy city.",

        history: "The park developed into a royal summer residence during the 18th century under King Stanisław August Poniatowski. The monarch transformed the area into an elegant landscape of gardens, pavilions, and classical architecture. Today, Royal Łazienki is an important cultural destination, also known for its Chopin Monument and seasonal outdoor piano concerts.",

        facts: [
            { label: "Royal development", value: "18th century" },
            { label: "Famous palace", value: "Palace on the Isle" },
            { label: "Cultural landmark", value: "Chopin Monument" }
        ],

        address: "Agrykola 1, Warsaw, Poland",
        openingHours: "Park grounds are generally accessible daily; museum buildings have separate hours",
        travelTip: "Visit during spring or summer to enjoy the gardens. If available, attend one of the outdoor Chopin piano concerts near the monument."
    },

    {
        id: "palace-of-culture-and-science",
        name: "Palace of Culture and Science",
        city: "Warsaw",
        country: "Poland",
        image: "../images/palace-of-culture-and-science.jpg",

        intro: "The Palace of Culture and Science is one of Warsaw's most recognizable architectural landmarks. Rising above the city center, this monumental building contains cultural institutions, theaters, exhibition spaces, and a panoramic observation terrace.",

        history: "The Palace of Culture and Science was constructed between 1952 and 1955 as a gift from the Soviet Union to Poland during the communist period. Designed by Soviet architect Lev Rudnev, it reflects socialist realist architecture and remains a complex symbol of Warsaw's 20th-century history. Today, the building serves numerous cultural, educational, and public functions.",

        facts: [
            { label: "Completed", value: "1955" },
            { label: "Architect", value: "Lev Rudnev" },
            { label: "Height", value: "Approximately 237 meters" }
        ],

        address: "Plac Defilad 1, Warsaw, Poland",
        openingHours: "Observation terrace and individual venues have varying hours",
        travelTip: "Visit the observation terrace on the 30th floor for panoramic views of Warsaw. Sunset is a particularly beautiful time for photography."
    },

    {
        id: "warsaw-uprising-museum",
        name: "Warsaw Uprising Museum",
        city: "Warsaw",
        country: "Poland",
        image: "../images/warsaw-uprising-museum.jpg",

        intro: "The Warsaw Uprising Museum is one of Poland's most important historical museums. Dedicated to the Warsaw Uprising of 1944, it preserves personal stories, photographs, documents, and artifacts that help visitors understand the courage and suffering of the city's residents during World War II.",

        history: "The Warsaw Uprising began on August 1, 1944, when the Polish underground Home Army launched an armed struggle against German occupation. The uprising lasted 63 days and ended in defeat, followed by devastating destruction of the city. The museum opened on July 31, 2004, ahead of the uprising's 60th anniversary, to preserve the memory of those who participated and the civilians affected.",

        facts: [
            { label: "Uprising began", value: "August 1, 1944" },
            { label: "Duration", value: "63 days" },
            { label: "Museum opened", value: "2004" }
        ],

        address: "Grzybowska 79, Warsaw, Poland",
        openingHours: "Museum hours vary by day; check the official schedule",
        travelTip: "Allow at least two hours for the exhibitions. Some displays contain emotionally difficult historical material, so take your time."
    },

    {
        id: "wilanow-palace",
        name: "Wilanów Palace",
        city: "Warsaw",
        country: "Poland",
        image: "../images/wilanow-palace-cover1.jpg",

        intro: "Wilanów Palace is one of Warsaw's most elegant royal landmarks. Surrounded by beautiful gardens, this magnificent Baroque residence is famous for its decorative architecture, historic interiors, and connection to Polish royal history.",

        history: "Wilanów Palace was built beginning in 1677 for King John III Sobieski and his wife, Queen Marie Casimire. Over the centuries, the residence was expanded and decorated by successive owners. Unlike many historic buildings in Warsaw, the palace survived World War II without being completely destroyed. Today, it houses a museum and remains an important example of Polish Baroque architecture.",

        facts: [
            { label: "Construction began", value: "1677" },
            { label: "Original royal owner", value: "King John III Sobieski" },
            { label: "Architectural style", value: "Baroque" }
        ],

        address: "Stanisława Kostki Potockiego 10/16, Warsaw, Poland",
        openingHours: "Palace and garden hours vary by season and exhibition schedule",
        travelTip: "Explore both the palace interiors and surrounding gardens. Check for seasonal exhibitions and evening garden illuminations."
    },

    {
        id: "space-needle",
        name: "Space Needle",
        city: "Seattle",
        country: "USA",
        image: "../images/space-needle-cover1.jpg",

        intro: "The Space Needle is Seattle's most iconic landmark and one of the most recognizable observation towers in the United States. Standing above the Seattle Center, it offers spectacular panoramic views of the city, Puget Sound, the Olympic Mountains, and Mount Rainier on clear days.",

        history: "The Space Needle was built for the 1962 Century 21 Exposition, also known as the Seattle World's Fair. Designed to represent the futuristic spirit of the Space Age, the tower quickly became a symbol of Seattle. Major renovations completed in 2018 introduced large glass viewing areas and a rotating glass floor, enhancing the visitor experience.",

        facts: [
            { label: "Opened", value: "1962" },
            { label: "Height", value: "Approximately 184 meters" },
            { label: "Famous for", value: "Panoramic observation deck" }
        ],

        address: "400 Broad Street, Seattle, WA 98109, USA",
        openingHours: "Daily; visiting hours vary by date and season",
        travelTip: "Visit shortly before sunset to enjoy both daytime and nighttime views. Book tickets in advance, especially during weekends and holidays."
    },

    {
        id: "pike-place-market",
        name: "Pike Place Market",
        city: "Seattle",
        country: "USA",
        image: "../images/pike-place-market-cover1.jpg",

        intro: "Pike Place Market is one of Seattle's most beloved attractions. Overlooking Elliott Bay, this historic public market is filled with fresh seafood, colorful flowers, local produce, handmade crafts, restaurants, and independent shops.",

        history: "Pike Place Market opened on August 17, 1907, as a public market where farmers could sell directly to customers. Over the decades, it became an important part of Seattle's cultural and commercial life. A successful preservation campaign in 1971 helped protect the market from redevelopment. Today, it remains one of the oldest continuously operating public markets in the United States.",

        facts: [
            { label: "Opened", value: "1907" },
            { label: "Location", value: "Downtown Seattle" },
            { label: "Famous for", value: "Fresh seafood and local vendors" }
        ],

        address: "85 Pike Street, Seattle, WA 98101, USA",
        openingHours: "Market generally operates daily; individual vendors have varying hours",
        travelTip: "Visit in the morning to experience the lively atmosphere and explore the food stalls. Don't miss the famous fish market and beautiful flower stands."
    },

    {
        id: "chihuly-garden-and-glass",
        name: "Chihuly Garden and Glass",
        city: "Seattle",
        country: "USA",
        image: "../images/chihuly-garden-and-glass.jpg",

        intro: "Chihuly Garden and Glass is a spectacular art exhibition dedicated to the colorful glass creations of American artist Dale Chihuly. Located near the Space Needle, the attraction combines dramatic indoor galleries, an impressive glasshouse, and beautiful outdoor gardens.",

        history: "Chihuly Garden and Glass opened in 2012 at Seattle Center. The exhibition celebrates the artistic career of Dale Chihuly, who was born in Tacoma, Washington, and became internationally known for his innovative glass sculptures. Its centerpiece is the Glasshouse, featuring a large suspended installation of colorful glass forms.",

        facts: [
            { label: "Opened", value: "2012" },
            { label: "Featured artist", value: "Dale Chihuly" },
            { label: "Famous feature", value: "Glasshouse installation" }
        ],

        address: "305 Harrison Street, Seattle, WA 98109, USA",
        openingHours: "Daily; hours may change for private events and seasonal schedules",
        travelTip: "Combine your visit with the nearby Space Needle. Explore both the indoor galleries and outdoor garden to experience the artwork in different lighting."
    },

    {
        id: "museum-of-pop-culture",
        name: "Museum of Pop Culture",
        city: "Seattle",
        country: "USA",
        image: "../images/museum-of-pop-culture-cover1.jpg",

        intro: "The Museum of Pop Culture, commonly known as MoPOP, is a creative museum celebrating music, film, science fiction, fantasy, video games, and contemporary popular culture. Its unusual curved architecture makes it one of Seattle's most distinctive buildings.",

        history: "The museum opened in 2000 as the Experience Music Project, founded by Microsoft co-founder Paul Allen. Designed by architect Frank Gehry, the building reflects a bold and experimental architectural style. Over time, the museum expanded its focus beyond music to include many forms of popular culture and adopted the name Museum of Pop Culture in 2016.",

        facts: [
            { label: "Opened", value: "2000" },
            { label: "Architect", value: "Frank Gehry" },
            { label: "Founder", value: "Paul Allen" }
        ],

        address: "325 5th Avenue N, Seattle, WA 98109, USA",
        openingHours: "Museum hours vary by day and season",
        travelTip: "Allow at least two hours to explore the exhibitions. Check the museum's current program for special displays about music, movies, and gaming."
    },

    {
        id: "seattle-great-wheel",
        name: "Seattle Great Wheel",
        city: "Seattle",
        country: "USA",
        image: "../images/seattle-great-wheel-cover1.jpg",

        intro: "The Seattle Great Wheel is a giant Ferris wheel located on Pier 57 along Seattle's beautiful waterfront. Its enclosed gondolas offer scenic views of Elliott Bay, the downtown skyline, and the surrounding mountains.",

        history: "The Seattle Great Wheel opened in June 2012 as a major waterfront attraction. Built at the end of Pier 57, it quickly became a recognizable feature of Seattle's skyline. The wheel features enclosed passenger gondolas and colorful LED lighting that illuminates the waterfront during evenings and special occasions.",

        facts: [
            { label: "Opened", value: "2012" },
            { label: "Height", value: "Approximately 53 meters" },
            { label: "Location", value: "Pier 57, Elliott Bay" }
        ],

        address: "1301 Alaskan Way, Seattle, WA 98101, USA",
        openingHours: "Daily operations are typical; hours depend on weather and season",
        travelTip: "Ride near sunset for beautiful views of Elliott Bay. Afterward, explore the waterfront restaurants and nearby attractions."
    },

    {
        id: "kerry-park",
        name: "Kerry Park",
        city: "Seattle",
        country: "USA",
        image: "../images/kerry-park.jpg",

        intro: "Kerry Park is a small scenic park on Seattle's Queen Anne Hill, famous for one of the city's most breathtaking skyline views. From its viewpoint, visitors can admire the Space Needle, downtown skyscrapers, Elliott Bay, and Mount Rainier on clear days.",

        history: "Kerry Park was donated to the City of Seattle in 1927 by Albert Sperry Kerry and his wife, Katharine. Their intention was to preserve the spectacular view for the public. Over the years, the park became one of Seattle's most photographed locations and a popular destination for visitors and residents.",

        facts: [
            { label: "Established", value: "1927" },
            { label: "Neighborhood", value: "Queen Anne" },
            { label: "Famous for", value: "Seattle skyline panorama" }
        ],

        address: "211 W Highland Drive, Seattle, WA 98119, USA",
        openingHours: "Public park; access subject to local park regulations",
        travelTip: "Visit at sunset or during the evening to photograph the illuminated skyline. On clear days, Mount Rainier creates a spectacular background."
    },

    {
        id: "brandenburg-gate",
        name: "Brandenburg Gate",
        city: "Berlin",
        country: "Germany",
        image: "../images/brandenburg-gate-cover1.jpg",

        intro: "The Brandenburg Gate is Berlin's most famous landmark and one of Germany's most important historical monuments. With its impressive neoclassical columns and magnificent Quadriga sculpture, the gate has become an international symbol of peace, freedom, and German reunification.",

        history: "The Brandenburg Gate was constructed between 1788 and 1791 under the direction of architect Carl Gotthard Langhans. During the Cold War, the monument stood beside the Berlin Wall in a restricted border area, making it a powerful symbol of Germany's division. Following the fall of the Berlin Wall in 1989, the gate became a celebrated symbol of reunification.",

        facts: [
            { label: "Completed", value: "1791" },
            { label: "Architect", value: "Carl Gotthard Langhans" },
            { label: "Architectural style", value: "Neoclassical" }
        ],

        address: "Pariser Platz, 10117 Berlin, Germany",
        openingHours: "Outdoor monument; accessible to the public at all hours",
        travelTip: "Visit early in the morning for photographs with fewer crowds or in the evening to see the monument beautifully illuminated."
    },

    {
        id: "reichstag-building",
        name: "Reichstag Building",
        city: "Berlin",
        country: "Germany",
        image: "../images/reichstag-building-cover1.jpg",

        intro: "The Reichstag Building is one of Berlin's most significant political and architectural landmarks. Home to the German Bundestag, the building combines historic architecture with a modern glass dome that offers impressive views of the capital.",

        history: "The Reichstag Building was completed in 1894 and originally served as the meeting place of the German Empire's parliament. It was severely damaged by a fire in 1933 and during World War II. Following German reunification, architect Norman Foster redesigned the building, adding its famous glass dome. The Bundestag began meeting in the restored building in 1999.",

        facts: [
            { label: "Completed", value: "1894" },
            { label: "Original architect", value: "Paul Wallot" },
            { label: "Modern renovation", value: "Norman Foster" }
        ],

        address: "Platz der Republik 1, 11011 Berlin, Germany",
        openingHours: "Dome visits require advance registration; access depends on parliamentary schedules",
        travelTip: "Register for a free dome visit in advance through the official Bundestag website. Bring valid identification and allow time for security checks."
    },

    {
        id: "berlin-wall-memorial",
        name: "Berlin Wall Memorial",
        city: "Berlin",
        country: "Germany",
        image: "../images/berlin-wall-memorial.jpg",

        intro: "The Berlin Wall Memorial is an important historical site dedicated to the division of Berlin during the Cold War. Located along Bernauer Straße, it preserves sections of the former border installations and tells the stories of people whose lives were affected by the wall.",

        history: "The Berlin Wall was constructed in 1961 by East German authorities to prevent people from leaving East Berlin and East Germany for the West. The wall divided families, neighborhoods, and communities for nearly three decades. After the border opened on November 9, 1989, the wall gradually disappeared from much of the city. The memorial was established in 1998 to preserve the history of the division and commemorate its victims.",

        facts: [
            { label: "Berlin Wall built", value: "1961" },
            { label: "Border opened", value: "November 9, 1989" },
            { label: "Memorial established", value: "1998" }
        ],

        address: "Bernauer Straße 111, 13355 Berlin, Germany",
        openingHours: "Outdoor memorial grounds are generally accessible daily; visitor center hours vary",
        travelTip: "Take time to explore the outdoor exhibition and preserved border area. The visitor center provides additional historical context."
    },

    {
        id: "museum-island",
        name: "Museum Island",
        city: "Berlin",
        country: "Germany",
        image: "../images/museum-island-cover1.jpg",

        intro: "Museum Island is one of Berlin's most extraordinary cultural destinations. Located on an island in the Spree River, this UNESCO World Heritage Site is home to a remarkable collection of museums showcasing art, archaeology, and human history.",

        history: "Museum Island developed during the 19th and early 20th centuries as a major center of art and culture. Its first museum, the Altes Museum, opened in 1830. Other institutions followed, including the Neues Museum, Alte Nationalgalerie, Bode Museum, and Pergamon Museum. Museum Island was designated a UNESCO World Heritage Site in 1999. Its museums have undergone extensive restoration and modernization over the years.",

        facts: [
            { label: "First museum opened", value: "1830" },
            { label: "UNESCO designation", value: "1999" },
            { label: "Museum complex", value: "Five major museums" }
        ],

        address: "Museum Island, 10178 Berlin, Germany",
        openingHours: "Museum schedules vary; some buildings may be closed for renovation",
        travelTip: "Check which museums are open before visiting. The Pergamon Museum is undergoing a long-term renovation, so plan your itinerary around available exhibitions."
    },

    {
        id: "berlin-tv-tower",
        name: "Berlin TV Tower",
        city: "Berlin",
        country: "Germany",
        image: "../images/berlin-tv-tower-cover1.jpg",

        intro: "The Berlin TV Tower, also known as the Fernsehturm, is the tallest structure in Germany and one of the most recognizable features of Berlin's skyline. Located near Alexanderplatz, its observation deck offers spectacular panoramic views of the city.",

        history: "The Berlin TV Tower was constructed between 1965 and 1969 by East German authorities. Originally designed as a broadcasting tower and a symbol of technological progress, it became a defining landmark of East Berlin. Following German reunification, the tower remained an important symbol of the city and developed into one of its most popular tourist attractions.",

        facts: [
            { label: "Completed", value: "1969" },
            { label: "Height", value: "Approximately 368 meters" },
            { label: "Location", value: "Alexanderplatz area" }
        ],

        address: "Panoramastraße 1A, 10178 Berlin, Germany",
        openingHours: "Generally open daily; observation deck hours vary",
        travelTip: "Book tickets in advance to reduce waiting time. Visit near sunset for spectacular views as Berlin's lights begin to appear."
    },

    {
        id: "charlottenburg-palace",
        name: "Charlottenburg Palace",
        city: "Berlin",
        country: "Germany",
        image: "../images/charlottenburg-palace-cover1.jpg",

        intro: "Charlottenburg Palace is Berlin's largest surviving royal palace and one of its most elegant architectural landmarks. Famous for its magnificent Baroque interiors, decorative halls, and beautiful gardens, it offers a fascinating look into the history of the Prussian monarchy.",

        history: "Charlottenburg Palace was originally built at the end of the 17th century as a summer residence for Sophie Charlotte, the wife of Frederick I of Prussia. The palace was expanded during the 18th century, gaining elaborate rooms and impressive architectural features. It suffered extensive damage during World War II but was carefully restored in the following decades.",

        facts: [
            { label: "Original construction", value: "1695–1699" },
            { label: "Original resident", value: "Sophie Charlotte" },
            { label: "Architectural styles", value: "Baroque and Rococo" }
        ],

        address: "Spandauer Damm 10–22, 14059 Berlin, Germany",
        openingHours: "Palace museum hours vary by season; gardens have separate access hours",
        travelTip: "Explore the palace interiors and surrounding gardens. Spring and summer are especially beautiful times to visit."
    },

    {
        id: "walt-disney-world-resort",
        name: "Walt Disney World Resort",
        city: "Orlando",
        country: "USA",
        image: "../images/walt-disney-world-resort-cover1.jpg",

        intro: "Walt Disney World Resort is one of the most famous vacation destinations in the world. Located near Orlando, Florida, this enormous entertainment complex features magical theme parks, themed hotels, exciting attractions, and unforgettable experiences for visitors of all ages.",

        history: "Walt Disney World Resort officially opened on October 1, 1971, with Magic Kingdom as its first theme park. The project was developed following Walt Disney's vision of creating a large entertainment destination in Central Florida. Over the following decades, the resort expanded with EPCOT in 1982, Disney's Hollywood Studios in 1989, and Disney's Animal Kingdom in 1998. Today, it is one of the world's most recognizable tourism destinations.",

        facts: [
            { label: "Opened", value: "October 1, 1971" },
            { label: "Theme parks", value: "Four major theme parks" },
            { label: "First park", value: "Magic Kingdom" }
        ],

        address: "Walt Disney World Resort, Lake Buena Vista, FL, USA",
        openingHours: "Park hours vary by date, season, and special events",
        travelTip: "Book tickets in advance and check the official park calendar. Arrive early, wear comfortable shoes, and plan which attractions you want to experience."
    },

    {
        id: "universal-orlando-resort",
        name: "Universal Orlando Resort",
        city: "Orlando",
        country: "USA",
        image: "../images/universal-orlando-resort-cover1.jpg",

        intro: "Universal Orlando Resort is one of Florida's most exciting entertainment destinations. Famous for thrilling roller coasters, immersive themed environments, spectacular shows, and attractions inspired by popular movies, it offers unforgettable experiences for families and adventure lovers.",

        history: "Universal Studios Florida opened in 1990, establishing Universal's major theme park presence in Orlando. The resort expanded with Islands of Adventure in 1999 and later introduced Universal's Volcano Bay water theme park in 2017. In 2025, Universal Epic Universe opened, adding a new major theme park to the destination. The resort continues to develop new attractions and experiences.",

        facts: [
            { label: "First park opened", value: "1990" },
            { label: "Epic Universe opened", value: "2025" },
            { label: "Famous for", value: "Movie-inspired attractions" }
        ],

        address: "6000 Universal Boulevard, Orlando, FL 32819, USA",
        openingHours: "Operating hours vary by park, date, and season",
        travelTip: "Check which park your ticket includes before visiting. Arrive early and consider spending multiple days if you want to explore the resort's different parks."
    },

    {
        id: "lake-eola-park",
        name: "Lake Eola Park",
        city: "Orlando",
        country: "USA",
        image: "../images/lake-eola-park-cover1.jpg",

        intro: "Lake Eola Park is a beautiful public park in the heart of downtown Orlando. Known for its scenic lake, iconic fountain, graceful swans, and peaceful walking paths, it offers a relaxing escape surrounded by the city's modern skyline.",

        history: "Lake Eola has been an important part of Orlando's downtown landscape since the city's early development. The surrounding park became a popular public gathering space, hosting community celebrations, outdoor performances, and recreational activities. Its famous Linton E. Allen Memorial Fountain, installed in 1957, became one of Orlando's most recognizable symbols.",

        facts: [
            { label: "Famous fountain installed", value: "1957" },
            { label: "Location", value: "Downtown Orlando" },
            { label: "Popular activity", value: "Swan boat rides" }
        ],

        address: "512 E Washington Street, Orlando, FL 32801, USA",
        openingHours: "Park generally open daily; swan boat rental hours vary",
        travelTip: "Visit in the late afternoon for a relaxing walk around the lake. Enjoy the skyline views and look for the park's famous swans."
    },

    {
        id: "icon-park-orlando",
        name: "ICON Park",
        city: "Orlando",
        country: "USA",
        image: "../images/icon-park-orlando-cover1.jpg",

        intro: "ICON Park is a lively entertainment destination on Orlando's famous International Drive. The complex features restaurants, shops, family attractions, and the impressive Orlando Eye observation wheel, offering panoramic views of Central Florida.",

        history: "The entertainment complex developed around the Orlando Eye, a large observation wheel that opened in 2015. Over time, the destination expanded its attractions and dining experiences and became known as ICON Park. Today, it is a popular gathering place for visitors exploring Orlando's International Drive entertainment district.",

        facts: [
            { label: "Observation wheel opened", value: "2015" },
            { label: "Wheel height", value: "Approximately 122 meters" },
            { label: "Location", value: "International Drive" }
        ],

        address: "8375 International Drive, Orlando, FL 32819, USA",
        openingHours: "Complex and individual attraction hours vary",
        travelTip: "Visit in the evening to enjoy the illuminated observation wheel and surrounding entertainment district. Check attraction tickets separately."
    },

    {
        id: "harry-p-leu-gardens",
        name: "Harry P. Leu Gardens",
        city: "Orlando",
        country: "USA",
        image: "../images/harry-p-leu-gardens.jpg",

        intro: "Harry P. Leu Gardens is a beautiful botanical garden near downtown Orlando. With tropical plants, colorful flowers, shaded pathways, and peaceful landscapes, it offers visitors a relaxing opportunity to explore Florida's natural beauty.",

        history: "The gardens were developed on land owned by Harry P. Leu and his wife, Mary Jane. The couple traveled extensively and collected plants from different parts of the world. In 1961, they donated their estate to the City of Orlando, allowing the gardens to become a public botanical attraction. Today, the property is known for its extensive plant collections and historic Leu House Museum.",

        facts: [
            { label: "Donated to Orlando", value: "1961" },
            { label: "Garden area", value: "Approximately 50 acres" },
            { label: "Famous for", value: "Tropical and botanical collections" }
        ],

        address: "1920 N Forest Avenue, Orlando, FL 32803, USA",
        openingHours: "Daily garden visiting hours; closures may occur for special events",
        travelTip: "Visit in the morning when temperatures are cooler. Bring water and comfortable walking shoes, and explore the different themed gardens."
    },

    {
        id: "kennedy-space-center",
        name: "Kennedy Space Center Visitor Complex",
        city: "Orlando",
        country: "USA",
        image: "../images/kennedy-space-center-cover1.jpg",

        intro: "Kennedy Space Center Visitor Complex is one of Florida's most fascinating attractions for space exploration enthusiasts. Located on Merritt Island along Florida's Space Coast, it features real spacecraft, astronaut exhibits, historic rockets, and interactive experiences celebrating NASA's achievements.",

        history: "NASA's Kennedy Space Center was established in 1962 and became the primary launch site for many major American space missions. The nearby visitor complex developed as a public destination where guests could learn about space exploration. Its exhibits highlight the Apollo Moon missions, the Space Shuttle program, and modern spaceflight, including the famous Space Shuttle Atlantis display.",

        facts: [
            { label: "NASA center established", value: "1962" },
            { label: "Location", value: "Merritt Island, Florida" },
            { label: "Famous exhibit", value: "Space Shuttle Atlantis" }
        ],

        address: "Space Commerce Way, Merritt Island, FL 32953, USA",
        openingHours: "Daily visiting hours vary by season and special events",
        travelTip: "Plan a full day for your visit. Kennedy Space Center is outside Orlando, so arrange transportation in advance and check whether any rocket launches are scheduled."
    },

    {
        id: "golden-gate-bridge",
        name: "Golden Gate Bridge",
        city: "San Francisco",
        country: "USA",
        image: "../images/golden-gate-bridge-cover1.jpg",

        intro: "The Golden Gate Bridge is one of the most recognizable landmarks in the world. Stretching across the Golden Gate Strait, this magnificent suspension bridge connects San Francisco with Marin County. Its famous International Orange color, impressive towers, and breathtaking views make it an unforgettable destination.",

        history: "Construction of the Golden Gate Bridge began in 1933 during the Great Depression. Designed under the leadership of chief engineer Joseph Strauss, the bridge opened to pedestrians on May 27, 1937, and to vehicles the following day. At the time, it featured the world's longest main suspension span. Today, it remains an extraordinary achievement of engineering and a symbol of San Francisco.",

        facts: [
            { label: "Opened", value: "May 27, 1937" },
            { label: "Total length", value: "Approximately 2.7 kilometers" },
            { label: "Famous color", value: "International Orange" }
        ],

        address: "Golden Gate Bridge, San Francisco, CA, USA",
        openingHours: "Vehicle access operates continuously; pedestrian and bicycle access hours vary",
        travelTip: "Visit the Golden Gate Bridge Welcome Center for excellent views. Bring a jacket because the area can be windy and foggy, even during summer."
    },

    {
        id: "alcatraz-island",
        name: "Alcatraz Island",
        city: "San Francisco",
        country: "USA",
        image: "../images/alcatraz-island-cover1.jpg",

        intro: "Alcatraz Island is a fascinating historical destination located in San Francisco Bay. Best known for its former federal prison, the island offers visitors a unique opportunity to explore prison cells, historic buildings, and remarkable views of the surrounding city and bay.",

        history: "Alcatraz Island served as a military fortification and military prison before becoming a federal penitentiary in 1934. During its years as a federal prison, it held notorious inmates including Al Capone and George 'Machine Gun' Kelly. The prison closed in 1963. From 1969 to 1971, Native American activists occupied the island to raise awareness of Indigenous rights. Today, Alcatraz is part of the Golden Gate National Recreation Area.",

        facts: [
            { label: "Federal prison opened", value: "1934" },
            { label: "Federal prison closed", value: "1963" },
            { label: "Famous inmate", value: "Al Capone" }
        ],

        address: "Alcatraz Island, San Francisco Bay, CA, USA",
        openingHours: "Access is available through scheduled ferry tours; hours vary",
        travelTip: "Reserve your ferry tickets well in advance, especially during summer. The prison audio tour provides fascinating stories about life on the island."
    },

    {
        id: "fishermans-wharf",
        name: "Fisherman's Wharf",
        city: "San Francisco",
        country: "USA",
        image: "../images/fishermans-wharf-cover1.jpg",

        intro: "Fisherman's Wharf is one of San Francisco's most popular waterfront neighborhoods. Famous for its seafood restaurants, historic piers, street performers, and lively atmosphere, it is an exciting place to experience the city's maritime culture.",

        history: "Fisherman's Wharf developed during the 19th century as a center for San Francisco's fishing industry. Italian immigrant fishermen played an important role in shaping the neighborhood's traditions and culture. Over time, the waterfront evolved into a major tourist destination while preserving elements of its fishing heritage. Nearby Pier 39 became especially famous for its shops, attractions, and resident sea lions.",

        facts: [
            { label: "Historic industry", value: "Commercial fishing" },
            { label: "Famous attraction", value: "Pier 39" },
            { label: "Popular food", value: "Clam chowder" }
        ],

        address: "Fisherman's Wharf, San Francisco, CA 94133, USA",
        openingHours: "Public waterfront accessible daily; business hours vary",
        travelTip: "Try clam chowder served in a sourdough bread bowl. Walk toward Pier 39 to see the famous sea lions and enjoy views of Alcatraz Island."
    },

    {
        id: "lombard-street",
        name: "Lombard Street",
        city: "San Francisco",
        country: "USA",
        image: "../images/lombard-street-cover1.jpg",

        intro: "Lombard Street is one of San Francisco's most photographed attractions. Its famous winding section features eight sharp turns surrounded by colorful flower gardens and beautiful houses, creating a remarkable sight on one of the city's steep hills.",

        history: "The famous crooked section of Lombard Street was redesigned in 1922 to make the steep hillside easier for vehicles to navigate. The winding road gradually became a popular attraction because of its unusual design, attractive landscaping, and picturesque surroundings. Today, visitors from around the world come to photograph and explore this distinctive San Francisco landmark.",

        facts: [
            { label: "Redesigned", value: "1922" },
            { label: "Famous turns", value: "Eight hairpin turns" },
            { label: "Neighborhood", value: "Russian Hill" }
        ],

        address: "Lombard Street between Hyde Street and Leavenworth Street, San Francisco, CA, USA",
        openingHours: "Public street; vehicle restrictions may apply",
        travelTip: "Walk to the bottom of the winding section for a classic photograph. Be respectful of residents because Lombard Street is part of a residential neighborhood."
    },

    {
        id: "palace-of-fine-arts",
        name: "Palace of Fine Arts",
        city: "San Francisco",
        country: "USA",
        image: "../images/palace-of-fine-arts-cover1.jpg",

        intro: "The Palace of Fine Arts is one of San Francisco's most beautiful architectural landmarks. Featuring an impressive classical rotunda, elegant columns, and a peaceful lagoon, it offers visitors a wonderful setting for photography, walking, and relaxation.",

        history: "The Palace of Fine Arts was originally constructed for the 1915 Panama-Pacific International Exposition, which celebrated the completion of the Panama Canal and San Francisco's recovery from the 1906 earthquake. Designed by architect Bernard Maybeck, the structure was intended to be temporary. Its popularity led to preservation efforts, and the deteriorating original was largely reconstructed using permanent materials during the 1960s.",

        facts: [
            { label: "Originally built", value: "1915" },
            { label: "Architect", value: "Bernard Maybeck" },
            { label: "Architectural inspiration", value: "Classical Roman and Greek styles" }
        ],

        address: "3601 Lyon Street, San Francisco, CA 94123, USA",
        openingHours: "Outdoor grounds generally accessible daily; event venue hours vary",
        travelTip: "Visit in the morning or near sunset to enjoy beautiful reflections of the rotunda in the lagoon. The surrounding area is excellent for peaceful walks."
    },

    {
        id: "golden-gate-park",
        name: "Golden Gate Park",
        city: "San Francisco",
        country: "USA",
        image: "../images/golden-gate-park-cover1.jpg",

        intro: "Golden Gate Park is a magnificent urban green space stretching across western San Francisco. With its beautiful gardens, peaceful lakes, museums, walking trails, and cultural attractions, the park offers countless opportunities to explore nature and enjoy the outdoors.",

        history: "Golden Gate Park was developed during the 1870s on land that was originally covered largely by sand dunes. Landscape designers William Hammond Hall and John McLaren played important roles in transforming the area into a thriving public park. Over time, the park became home to major cultural attractions, including the de Young Museum, the California Academy of Sciences, and the Japanese Tea Garden.",

        facts: [
            { label: "Development began", value: "1870s" },
            { label: "Area", value: "Approximately 1,017 acres" },
            { label: "Famous attractions", value: "Japanese Tea Garden and de Young Museum" }
        ],

        address: "Golden Gate Park, San Francisco, CA 94122, USA",
        openingHours: "Park generally accessible daily; individual attractions have separate hours",
        travelTip: "Rent a bicycle or plan a walking route because the park is enormous. Visit the Japanese Tea Garden and check museum opening hours before arriving."
    },

    {
        id: "microsoft-visitor-center",
        name: "Microsoft Visitor Center",
        city: "Redmond",
        country: "USA",
        image: "../images/microsoft-visitor-center-cover1.jpg",

        intro: "The Microsoft Visitor Center is associated with the company's headquarters campus in Redmond, Washington. Microsoft is one of the world's most influential technology companies, known for Windows, Microsoft 365, Xbox, Azure, and its work in artificial intelligence. The Redmond campus is an important center of software development and technological innovation.",

        history: "Microsoft was founded in 1975 by Bill Gates and Paul Allen. The company moved its headquarters to the Seattle area in 1979 and established its main campus in Redmond in 1986. Over the following decades, the campus expanded as Microsoft became a global technology leader. The company has continued modernizing its Redmond headquarters to support collaboration, research, and software development.",

        facts: [
            { label: "Microsoft founded", value: "1975" },
            { label: "Redmond campus opened", value: "1986" },
            { label: "Founders", value: "Bill Gates and Paul Allen" }
        ],

        address: "Microsoft Headquarters, One Microsoft Way, Redmond, WA 98052, USA",
        openingHours: "Public visitor access is subject to current Microsoft policies; verify availability before traveling",
        travelTip: "Check Microsoft's official visitor information before planning a trip. The headquarters is an active workplace, and most campus buildings are not open for general public tours."
    },

    {
        id: "marymoor-park",
        name: "Marymoor Park",
        city: "Redmond",
        country: "USA",
        image: "../images/marymoor-park-cover1.jpg",

        intro: "Marymoor Park is one of the largest and most popular recreational areas near Redmond. With its expansive green fields, walking trails, sports facilities, and beautiful natural surroundings, the park offers visitors an excellent opportunity to enjoy the outdoors in Washington State.",

        history: "The land surrounding Marymoor Park has a long history connected to Indigenous communities and later agricultural development. During the 20th century, the area became an important public recreation destination. Today, Marymoor Park is managed by King County and is known for its outdoor concerts, sports facilities, cycling opportunities, and natural habitats.",

        facts: [
            { label: "Park area", value: "Approximately 640 acres" },
            { label: "Managed by", value: "King County Parks" },
            { label: "Popular activities", value: "Walking, cycling, and outdoor events" }
        ],

        address: "6046 W Lake Sammamish Parkway NE, Redmond, WA 98052, USA",
        openingHours: "Generally open daily from morning until dusk; facilities and event hours vary",
        travelTip: "Bring comfortable shoes and explore the park's trails. Check the event calendar because concerts and other activities may affect parking and access."
    },

    {
        id: "redmond-downtown-park",
        name: "Downtown Park",
        city: "Redmond",
        country: "USA",
        image: "../images/redmond-downtown-park-cover1.jpg",

        intro: "Downtown Park is a modern public gathering space in the heart of Redmond. Featuring open lawns, beautiful landscaping, artistic design, and welcoming pedestrian areas, it is a popular place for relaxation, community celebrations, and outdoor activities.",

        history: "Downtown Park officially opened in 2018 as part of Redmond's efforts to create a vibrant and walkable city center. The park was designed to provide residents and visitors with an attractive public space surrounded by shops, restaurants, and local businesses. It has become an important destination for community gatherings and cultural events.",

        facts: [
            { label: "Opened", value: "2018" },
            { label: "Location", value: "Downtown Redmond" },
            { label: "Famous for", value: "Community events and public spaces" }
        ],

        address: "16101 NE Redmond Road, Redmond, WA 98052, USA",
        openingHours: "Public park generally accessible daily; event schedules vary",
        travelTip: "Visit during the afternoon to explore the surrounding downtown area. Check for community events and seasonal activities."
    },

    {
        id: "sammamish-river-trail",
        name: "Sammamish River Trail",
        city: "Redmond",
        country: "USA",
        image: "../images/sammamish-river-trail.jpg",

        intro: "The Sammamish River Trail is a scenic recreational pathway following the beautiful Sammamish River through the eastern Seattle metropolitan area. Popular among cyclists, runners, and walkers, it offers peaceful river views and opportunities to experience the natural landscapes of Washington State.",

        history: "The Sammamish River corridor has long been an important part of the region's natural environment and transportation history. As communities expanded, the riverfront became a valuable location for public recreation. The modern trail connects Redmond with neighboring communities, including Woodinville and Bothell, and forms part of a larger regional network of walking and cycling routes.",

        facts: [
            { label: "Trail length", value: "Approximately 10.9 miles" },
            { label: "Main activities", value: "Cycling, running, and walking" },
            { label: "Connects", value: "Redmond and Bothell" }
        ],

        address: "Sammamish River Trail, Redmond, WA, USA",
        openingHours: "Public trail generally accessible daily; local regulations may apply",
        travelTip: "Rent a bicycle to explore a longer section of the trail. Watch for other cyclists and pedestrians, especially on busy weekends."
    },

    {
        id: "redmond-historical-society",
        name: "Redmond Historical Society",
        city: "Redmond",
        country: "USA",
        image: "../images/redmond-historical-society-cover1.jpg",

        intro: "The Redmond Historical Society is a local organization dedicated to preserving and sharing the history of Redmond, Washington. Through historical photographs, archives, educational programs, and community activities, it helps visitors understand how Redmond developed from a small settlement into an internationally recognized technology center.",

        history: "Redmond's history reaches back to Indigenous communities who lived in the Sammamish River valley long before European American settlement. During the late 19th century, logging and agriculture helped shape the growing town. Redmond was incorporated in 1912 and later experienced major development as technology companies expanded in the region. The Redmond Historical Society works to preserve records and stories from these different periods.",

        facts: [
            { label: "Redmond incorporated", value: "1912" },
            { label: "Historical focus", value: "Redmond and the Sammamish Valley" },
            { label: "Activities", value: "Archives and educational programs" }
        ],

        address: "Redmond, Washington, USA",
        openingHours: "Programs and archive access are scheduled; check the society's official information",
        travelTip: "Check the organization's current location and event schedule before visiting. It is a historical society rather than a conventional walk-in museum."
    },

    {
        id: "farrel-mcwhirter-park",
        name: "Farrel-McWhirter Park",
        city: "Redmond",
        country: "USA",
        image: "../images/farrel-mcwhirter-park.jpg",

        intro: "Farrel-McWhirter Park is a peaceful natural destination in Redmond, offering forest trails, open spaces, and opportunities to learn about nature and farm animals. Its welcoming environment makes it especially popular with families and visitors seeking a relaxing outdoor experience.",

        history: "Farrel-McWhirter Park was established on land associated with the Farrel and McWhirter families. The property became a public park with a focus on preserving natural landscapes and providing educational opportunities. Over time, it developed into a valued community destination known for its wooded trails, nature programs, and farm-themed activities.",

        facts: [
            { label: "Park area", value: "Approximately 68 acres" },
            { label: "Famous for", value: "Nature trails and farm programs" },
            { label: "Location", value: "Redmond, Washington" }
        ],

        address: "19545 NE Redmond Road, Redmond, WA 98053, USA",
        openingHours: "Park hours and educational program schedules vary; check city information",
        travelTip: "Explore the forest trails and look for scheduled nature programs. Some farm-related activities may require advance registration."
    },

    {
        id: "nieuwe-kerk-delft",
        name: "Nieuwe Kerk",
        city: "Delft",
        country: "Netherlands",
        image: "../images/nieuwe-kerk-delft.jpg",

        intro: "Nieuwe Kerk, or the New Church, is one of Delft's most famous historical landmarks. Standing proudly on the city's central Markt square, this magnificent Gothic church is known for its impressive tower, beautiful architecture, and important connection to the Dutch royal family.",

        history: "Construction of the Nieuwe Kerk began in 1396 and continued for more than a century. The church became especially important after William of Orange was buried there in 1584. Since then, it has served as the traditional burial place of members of the Dutch royal House of Orange-Nassau. Its impressive tower remains one of the most recognizable features of Delft's skyline.",

        facts: [
            { label: "Construction began", value: "1396" },
            { label: "Tower height", value: "Approximately 109 meters" },
            { label: "Famous for", value: "Dutch royal burial vault" }
        ],

        address: "Markt 80, 2611 GW Delft, Netherlands",
        openingHours: "Visitor hours vary by season and religious services; tower access may have separate restrictions",
        travelTip: "Climb the church tower if it is open and you are comfortable with steep stairs. The views over Delft's canals and historic rooftops are spectacular."
    },

    {
        id: "oude-kerk-delft",
        name: "Oude Kerk",
        city: "Delft",
        country: "Netherlands",
        image: "../images/oude-kerk-delft.jpg",

        intro: "Oude Kerk, or the Old Church, is one of Delft's oldest and most atmospheric landmarks. Famous for its noticeably leaning tower, medieval architecture, and beautiful interior, the church offers visitors a fascinating journey through the city's history.",

        history: "The origins of the Oude Kerk date back to the 13th century, with major construction and expansion taking place during the following centuries. Its distinctive leaning tower was completed in the 14th century. The church is also famous as the burial place of Johannes Vermeer, the celebrated Dutch painter who lived and worked in Delft during the 17th century.",

        facts: [
            { label: "Origins", value: "13th century" },
            { label: "Tower completed", value: "14th century" },
            { label: "Famous burial", value: "Johannes Vermeer" }
        ],

        address: "Heilige Geestkerkhof 25, 2611 HP Delft, Netherlands",
        openingHours: "Visitor hours vary; access may be limited during services and events",
        travelTip: "Walk around the church to appreciate its leaning tower. Inside, look for the memorial associated with Johannes Vermeer."
    },

    {
        id: "delft-city-hall",
        name: "Delft City Hall",
        city: "Delft",
        country: "Netherlands",
        image: "../images/delft-city-hall.jpg",

        intro: "Delft City Hall is an elegant Renaissance-style landmark located on the beautiful Markt square. With its richly decorated facade, historic tower, and central location, it is one of the city's most recognizable architectural treasures.",

        history: "The present Delft City Hall was largely constructed between 1618 and 1620 after a fire destroyed much of the earlier building. Architect Hendrick de Keyser designed its impressive Renaissance facade. The structure incorporates an older medieval tower known as Het Steen, which once served as a prison. Today, the building remains an important part of Delft's civic and cultural heritage.",

        facts: [
            { label: "Rebuilt", value: "1618–1620" },
            { label: "Architect", value: "Hendrick de Keyser" },
            { label: "Architectural style", value: "Dutch Renaissance" }
        ],

        address: "Markt 87, 2611 GS Delft, Netherlands",
        openingHours: "Exterior visible at all times; interior access is limited and depends on events",
        travelTip: "Visit the Markt square in the morning for beautiful photographs. The city hall looks especially impressive when viewed from the Nieuwe Kerk."
    },

    {
        id: "royal-delft-museum",
        name: "Royal Delft Museum",
        city: "Delft",
        country: "Netherlands",
        image: "../images/royal-delft-museum.jpg",

        intro: "Royal Delft Museum is a fascinating destination dedicated to the world-famous Delft Blue pottery tradition. Visitors can discover beautiful hand-painted ceramics, learn about traditional craftsmanship, and explore the history of one of the Netherlands' most recognizable artistic products.",

        history: "Royal Delft was founded in 1653 and is the last remaining factory from Delft's historic 17th-century pottery industry that continues producing traditional Delft Blue ceramics. The company became famous for its distinctive blue-and-white designs, inspired in part by Chinese porcelain. Today, the museum and factory preserve centuries-old techniques while introducing visitors to modern ceramic artistry.",

        facts: [
            { label: "Founded", value: "1653" },
            { label: "Famous product", value: "Delft Blue pottery" },
            { label: "Traditional technique", value: "Hand-painted ceramics" }
        ],

        address: "Rotterdamseweg 196, 2628 AR Delft, Netherlands",
        openingHours: "Museum opening hours vary by date and season; check the official website",
        travelTip: "Take time to watch the pottery painting demonstrations when available. The museum shop offers traditional Delft Blue souvenirs."
    },

    {
        id: "museum-prinsenhof-delft",
        name: "Museum Prinsenhof Delft",
        city: "Delft",
        country: "Netherlands",
        image: "../images/museum-prinsenhof-delft.jpg",

        intro: "Museum Prinsenhof Delft is a historic landmark closely connected to the origins of the Dutch Republic. Housed in a former monastery that became the residence of William of Orange, the building preserves an important chapter of Dutch history.",

        history: "The building originally served as a medieval monastery before becoming the residence of William of Orange during the Dutch Revolt. On July 10, 1584, William was assassinated inside the Prinsenhof by Balthasar Gérard. The historic building later became a museum dedicated to Delft's history, art, and the struggle for Dutch independence. It has undergone major renovation work to preserve the complex for future generations.",

        facts: [
            { label: "Historic event", value: "Assassination of William of Orange" },
            { label: "Event date", value: "July 10, 1584" },
            { label: "Original function", value: "Medieval monastery" }
        ],

        address: "Sint Agathaplein 1, 2611 HR Delft, Netherlands",
        openingHours: "Museum closed for major renovation; check official information for reopening updates",
        travelTip: "Although the museum is closed for renovation, you can still explore the surrounding historic streets and enjoy the atmosphere of old Delft."
    },

    {
        id: "tu-delft-campus",
        name: "TU Delft Campus",
        city: "Delft",
        country: "Netherlands",
        image: "../images/tu-delft-campus-cover1.jpg",

        intro: "TU Delft Campus is the home of Delft University of Technology, one of Europe's leading technical universities. Known for engineering, computer science, architecture, and innovative research, the campus brings together students and researchers from around the world.",

        history: "Delft University of Technology traces its origins to the Royal Academy established in 1842 to educate engineers and civil servants. Over time, the institution expanded into a major technical university, contributing to advances in engineering, science, and technology. Today, TU Delft is internationally recognized for its research, modern facilities, and contributions to technological innovation.",

        facts: [
            { label: "Founded", value: "1842" },
            { label: "University type", value: "Public technical university" },
            { label: "Major fields", value: "Engineering, technology, and computer science" }
        ],

        address: "Mekelweg 5, 2628 CD Delft, Netherlands",
        openingHours: "Outdoor campus areas are generally accessible; university buildings have individual access rules",
        travelTip: "Explore the campus and admire the modern architecture, including the distinctive TU Delft Library. Respect study areas and any building access restrictions."
    },

    {
        id: "windmill-simonia",
        name: "Windmill Simonia",
        city: "Piershil",
        country: "Netherlands",
        image: "../images/windmill-simonia.jpg",

        intro: "Windmill Simonia is a traditional Dutch windmill in the village of Piershil, South Holland. Surrounded by the peaceful landscapes of the Hoeksche Waard, the mill is a reminder of the region's agricultural heritage and the important role windmills once played in everyday Dutch life.",

        history: "For centuries, windmills were essential to communities throughout the Netherlands. They were used for grinding grain, managing water, and supporting local industries. Simonia belongs to this long tradition and remains a recognizable historic landmark in Piershil. Its preservation helps keep the village's rural history visible for future generations.",

        facts: [
            { label: "Type", value: "Traditional Dutch windmill" },
            { label: "Location", value: "Piershil, South Holland" },
            { label: "Heritage", value: "Historic milling tradition" }
        ],

        address: "Molen Simonia, Piershil, South Holland, Netherlands",
        openingHours: "Exterior can be viewed from public areas; interior visits depend on current access arrangements",
        travelTip: "Visit during daylight for photographs of the windmill and surrounding landscape. Check local information before planning an interior visit."
    },

    {
        id: "piershil-village-church",
        name: "Piershil Village Church",
        city: "Piershil",
        country: "Netherlands",
        image: "../images/piershil-village-church.jpg",

        intro: "Piershil Village Church is a historic religious landmark in the heart of the village. Its traditional architecture and peaceful surroundings reflect the long history of local community life in the Hoeksche Waard region.",

        history: "Churches have played an important role in Dutch villages for centuries, serving as places of worship, gathering, and community identity. The church in Piershil reflects the village's historical development and the religious traditions of South Holland. Its presence contributes to the distinctive character of the historic village center.",

        facts: [
            { label: "Location", value: "Central Piershil" },
            { label: "Function", value: "Religious and community landmark" },
            { label: "Region", value: "Hoeksche Waard" }
        ],

        address: "Historic village center, Piershil, Netherlands",
        openingHours: "Interior access depends on religious services, events, and local arrangements",
        travelTip: "Explore the streets surrounding the church to experience the peaceful atmosphere of a traditional Dutch village. Respect private property and any ongoing services."
    },

    {
        id: "piershil-village-center",
        name: "Piershil Village Center",
        city: "Piershil",
        country: "Netherlands",
        image: "../images/piershil-village-center.jpg",

        intro: "The center of Piershil offers a quiet and authentic Dutch village experience. Traditional houses, narrow streets, historic buildings, and a relaxed atmosphere make it an enjoyable destination for visitors interested in rural life in the Netherlands.",

        history: "Piershil developed as a settlement in the reclaimed landscapes of the Hoeksche Waard. Like many villages in South Holland, its history is closely connected to agriculture, waterways, and the construction of dikes and polders. Over the centuries, the community retained its rural character while becoming part of the modern municipality of Hoeksche Waard.",

        facts: [
            { label: "Village", value: "Piershil" },
            { label: "Province", value: "South Holland" },
            { label: "Municipality", value: "Hoeksche Waard" }
        ],

        address: "Village center, Piershil, Netherlands",
        openingHours: "Public streets accessible daily",
        travelTip: "Explore the village on foot and take time to appreciate the traditional architecture. A relaxed walk is the best way to experience its atmosphere."
    },

    {
        id: "piershil-countryside",
        name: "Piershil Countryside",
        city: "Piershil",
        country: "Netherlands",
        image: "../images/piershil-countryside.jpg",

        intro: "The countryside surrounding Piershil features wide agricultural fields, peaceful roads, green landscapes, and expansive Dutch skies. It is an ideal setting for walking, cycling, and experiencing the natural beauty of the Hoeksche Waard region.",

        history: "Much of the landscape around Piershil was shaped by centuries of land reclamation and water management. Dikes, drainage systems, and polders made agricultural settlement possible in areas that were historically influenced by rivers and tidal waters. These carefully managed landscapes remain an important part of the region's identity.",

        facts: [
            { label: "Landscape", value: "Polders and agricultural fields" },
            { label: "Popular activities", value: "Cycling and walking" },
            { label: "Region", value: "Hoeksche Waard" }
        ],

        address: "Rural areas surrounding Piershil, South Holland, Netherlands",
        openingHours: "Public roads and designated paths accessible according to local regulations",
        travelTip: "Explore the countryside by bicycle, especially on a clear day. Stay on public routes and remember that agricultural fields are often private property."
    },

    {
        id: "spui-river-piershil",
        name: "Spui River",
        city: "Piershil",
        country: "Netherlands",
        image: "../images/spui-river-piershil.jpg",

        intro: "The Spui is a scenic river in South Holland that flows between the islands of Hoeksche Waard and Voorne-Putten. Located near Piershil, it offers peaceful waterside landscapes and beautiful views of the Dutch river environment.",

        history: "The Spui is part of the extensive river system of the Rhine-Meuse delta. Over many centuries, waterways like the Spui influenced trade, transportation, settlement, and flood protection in South Holland. The surrounding landscape reflects the Netherlands' long relationship with rivers and water management.",

        facts: [
            { label: "Waterway", value: "Spui River" },
            { label: "Region", value: "Rhine-Meuse delta" },
            { label: "Separates", value: "Hoeksche Waard and Voorne-Putten" }
        ],

        address: "Spui River, near Piershil, South Holland, Netherlands",
        openingHours: "Public waterside access varies by location; follow local signs",
        travelTip: "Choose a designated public riverside path or viewpoint for photographs. Be careful near the water, especially in windy weather."
    },

    {
        id: "nieuw-beijerland",
        name: "Nieuw-Beijerland",
        city: "Piershil",
        country: "Netherlands",
        image: "../images/nieuw-beijerland.jpg",

        intro: "Nieuw-Beijerland is a charming village near Piershil in the Hoeksche Waard region. Known for its traditional Dutch streets, rural surroundings, and proximity to the Spui River, it offers visitors another opportunity to discover the peaceful atmosphere of South Holland.",

        history: "Nieuw-Beijerland developed within the historic reclaimed landscapes of the Hoeksche Waard. The village's growth was closely connected to agriculture, dikes, and nearby waterways. Today, it forms part of the municipality of Hoeksche Waard and preserves the character of a traditional Dutch rural settlement.",

        facts: [
            { label: "Location", value: "Near Piershil" },
            { label: "Province", value: "South Holland" },
            { label: "Municipality", value: "Hoeksche Waard" }
        ],

        address: "Nieuw-Beijerland, South Holland, Netherlands",
        openingHours: "Public village streets accessible daily",
        travelTip: "Combine a visit to Nieuw-Beijerland with a cycling trip through the surrounding countryside. The village is a separate destination near Piershil, rather than a landmark within Piershil itself."
    },

    {
        id: "kyoto-fushimi-inari",
        name: "Fushimi Inari Shrine",
        city: "Kyoto",
        country: "Japan",
        image: "images/kyoto-fushimi-inari-cover1.jpg",
        intro: "Walk beneath thousands of bright red torii gates winding through the forested slopes of Mount Inari. Each gate marks another step into one of Kyoto's most unforgettable landscapes.",
        history: "Fushimi Inari Taisha has been an important Shinto shrine for more than a thousand years. Dedicated to Inari, a deity associated with rice and prosperity, the shrine became famous for its pathways lined with donated torii gates.",
        facts: [
            { label: "Founded", value: "711 AD" },
            { label: "Known For", value: "Thousands of torii gates" },
            { label: "Religion", value: "Shinto" }
        ],
        address: "68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto, Japan",
        openingHours: "Shrine grounds generally accessible 24 hours",
        travelTip: "Visit early in the morning to enjoy the quieter pathways and beautiful forest atmosphere."
    },

    {
        id: "kyoto-kinkakuji",
        name: "Kinkaku-ji Temple",
        city: "Kyoto",
        country: "Japan",
        image: "images/kyoto-kinkakuji-cover1.jpg",
        intro: "Discover Kyoto's Golden Pavilion, shimmering above a peaceful pond. Its golden reflection creates a scene that feels almost too beautiful to be real.",
        history: "Originally built as a retirement villa for shogun Ashikaga Yoshimitsu in the late 14th century, Kinkaku-ji later became a Zen Buddhist temple. The present pavilion was reconstructed in 1955 after a fire destroyed the earlier building.",
        facts: [
            { label: "Original Villa", value: "Late 14th century" },
            { label: "Rebuilt", value: "1955" },
            { label: "UNESCO", value: "World Heritage Site" }
        ],
        address: "1 Kinkakujicho, Kita Ward, Kyoto, Japan",
        openingHours: "Usually 9:00 AM – 5:00 PM",
        travelTip: "Take time to admire the pavilion from across the pond, where its reflection is especially beautiful."
    },

    {
        id: "kyoto-arashiyama",
        name: "Arashiyama Bamboo Grove",
        city: "Kyoto",
        country: "Japan",
        image: "images/kyoto-arashiyama-cover1.jpg",
        intro: "Enter a world of towering green bamboo, where sunlight filters through the leaves and the gentle movement of the trees creates a peaceful natural soundtrack.",
        history: "The Arashiyama area has attracted visitors for centuries and was especially admired by Japanese aristocrats during the Heian period. Today, its famous bamboo pathways are among Kyoto's most photographed natural attractions.",
        facts: [
            { label: "Location", value: "Arashiyama" },
            { label: "Famous For", value: "Bamboo forest paths" },
            { label: "Access", value: "Public walking paths" }
        ],
        address: "Sagaogurayama Tabuchiyamacho, Ukyo Ward, Kyoto, Japan",
        openingHours: "Public bamboo paths generally accessible 24 hours",
        travelTip: "Arrive around sunrise for a quieter walk and softer light between the bamboo stalks."
    },

    {
        id: "kyoto-kiyomizudera",
        name: "Kiyomizu-dera Temple",
        city: "Kyoto",
        country: "Japan",
        image: "images/kyoto-kiyomizudera-cover1.jpg",
        intro: "Stand on a magnificent wooden terrace overlooking Kyoto and the surrounding hills. At Kiyomizu-dera, centuries of history meet breathtaking views.",
        history: "Founded in 778, Kiyomizu-dera is one of Kyoto's most celebrated Buddhist temples. Its famous main hall, rebuilt in 1633, stands on a wooden platform supported by tall pillars.",
        facts: [
            { label: "Founded", value: "778 AD" },
            { label: "Main Hall", value: "Rebuilt in 1633" },
            { label: "UNESCO", value: "World Heritage Site" }
        ],
        address: "1-294 Kiyomizu, Higashiyama Ward, Kyoto, Japan",
        openingHours: "Usually opens at 6:00 AM; closing time varies by season",
        travelTip: "Explore the nearby historic streets of Sannenzaka and Ninenzaka after visiting the temple."
    },


    {
        id: "kyoto-nijo-castle",
        name: "Nijo Castle",
        city: "Kyoto",
        country: "Japan",
        image: "images/kyoto-nijo-castle-cover1.jpg",
        intro: "Explore the elegant palace rooms, impressive gates, and landscaped gardens of Nijo Castle, once a powerful symbol of Japan's Tokugawa shogunate.",
        history: "Completed in 1603 under Tokugawa Ieyasu, Nijo Castle served as a Kyoto residence for the shoguns. Its Ninomaru Palace is famous for decorated interiors and floors that make birdlike sounds when walked upon.",
        facts: [
            { label: "Completed", value: "1603" },
            { label: "Built For", value: "Tokugawa shogunate" },
            { label: "UNESCO", value: "World Heritage Site" }
        ],
        address: "541 Nijojocho, Nakagyo Ward, Kyoto, Japan",
        openingHours: "Usually 8:45 AM – 5:00 PM; last admission earlier",
        travelTip: "Listen for the famous nightingale floors inside Ninomaru Palace and leave time to explore the gardens."
    },

    {
        id: "kyoto-gion",
        name: "Gion District",
        city: "Kyoto",
        country: "Japan",
        image: "images/kyoto.jpg",
        intro: "Wander through Kyoto's historic Gion district, where wooden townhouses, lantern-lit streets, and traditional teahouses preserve a remarkable part of Japanese culture.",
        history: "Gion developed around Yasaka Shrine and became one of Kyoto's best-known entertainment districts. It remains associated with traditional performing arts and the culture of geiko and maiko.",
        facts: [
            { label: "District", value: "Higashiyama" },
            { label: "Known For", value: "Traditional streets and teahouses" },
            { label: "Culture", value: "Geiko and maiko" }
        ],
        address: "Gion, Higashiyama Ward, Kyoto, Japan",
        openingHours: "Public streets vary; some private lanes restrict access",
        travelTip: "Explore the public streets respectfully, avoid photographing geiko or maiko without permission, and follow local signs."
    },

    {
        id: "lucerne-chapel-bridge",
        name: "Chapel Bridge",
        city: "Lucerne",
        country: "Switzerland",
        image: "images/lucerne-chapel-bridge.jpg",

        intro: "Walk across one of Switzerland's most iconic wooden bridges, where centuries of history meet the peaceful waters of the Reuss River. With its charming architecture and beautiful mountain backdrop, Chapel Bridge is the heart of Lucerne.",

        history: "Chapel Bridge, also known as Kapellbrücke, was originally constructed in the 14th century as part of Lucerne's medieval fortifications. The covered wooden bridge became famous for its historic triangular paintings depicting important events from Swiss history. A devastating fire in 1993 destroyed much of the bridge, but it was carefully restored and reopened in 1994.",

        facts: [
            { label: "Built", value: "14th century" },
            { label: "River", value: "Reuss River" },
            { label: "Restored", value: "1994" }
        ],

        address: "Kapellbrücke, 6002 Lucerne, Switzerland",
        openingHours: "Open 24 hours",
        travelTip: "Visit during sunset to capture the bridge, Water Tower, and surrounding mountains in beautiful golden light."
    },

    {
        id: "lucerne-lion-monument",
        name: "Lion Monument",
        city: "Lucerne",
        country: "Switzerland",
        image: "images/lucerne-lion-monument.jpg",

        intro: "Hidden in a peaceful garden, a wounded lion rests inside a rock wall. Its expression tells a story of courage, sacrifice, and remembrance, making the Lion Monument one of Switzerland's most emotional historic landmarks.",

        history: "The Lion Monument was created between 1820 and 1821 to commemorate Swiss Guards who died defending King Louis XVI during the French Revolution in 1792. Designed by Danish sculptor Bertel Thorvaldsen and carved by Lukas Ahorn, the monument became an internationally recognized symbol of loyalty and sacrifice.",

        facts: [
            { label: "Completed", value: "1821" },
            { label: "Commemorates", value: "Swiss Guards" },
            { label: "Sculptor", value: "Lukas Ahorn" }
        ],

        address: "Denkmalstrasse 4, 6006 Lucerne, Switzerland",
        openingHours: "Generally accessible 24 hours",
        travelTip: "Visit early in the morning when the surrounding garden is quiet, allowing you to appreciate the monument's powerful atmosphere."
    },

    {
        id: "lucerne-lake",
        name: "Lake Lucerne",
        city: "Lucerne",
        country: "Switzerland",
        image: "images/lucerne-lake.jpg",

        intro: "Imagine standing beside crystal-clear water while the Swiss Alps rise in the distance. Lake Lucerne offers a breathtaking landscape where peaceful nature, mountain villages, and historic traditions come together.",

        history: "Lake Lucerne, known in German as Vierwaldstättersee, has played an important role in Swiss history for centuries. Its shores are closely connected with the origins of the Swiss Confederation, while historic boats and mountain routes helped connect communities throughout the region.",

        facts: [
            { label: "German Name", value: "Vierwaldstättersee" },
            { label: "Surface Area", value: "About 114 km²" },
            { label: "Maximum Depth", value: "214 meters" }
        ],

        address: "Lake Lucerne, Lucerne, Switzerland",
        openingHours: "Lake viewpoints accessible year-round; cruise schedules vary",
        travelTip: "Take a scenic boat cruise to enjoy spectacular views of the mountains, charming villages, and beautiful lakeside landscapes."
    },

    {
        id: "lucerne-mount-pilatus",
        name: "Mount Pilatus",
        city: "Lucerne",
        country: "Switzerland",
        image: "images/lucerne-mount-pilatus-cover1.jpg",

        intro: "Rise above the clouds and discover one of Switzerland's most spectacular mountain destinations. From the summit of Mount Pilatus, breathtaking Alpine peaks and the blue waters of Lake Lucerne stretch toward the horizon.",

        history: "Mount Pilatus has been surrounded by legends for centuries, including stories about dragons and mysterious mountain spirits. In 1889, the Pilatus Railway opened, becoming famous as the world's steepest cogwheel railway. Today, the mountain attracts visitors from around the world with its dramatic scenery and unforgettable panoramic views.",

        facts: [
            { label: "Elevation", value: "2,128 meters" },
            { label: "Railway Opened", value: "1889" },
            { label: "Known For", value: "Steepest cogwheel railway" }
        ],

        address: "Pilatus Kulm, 6010 Alpnach, Switzerland",
        openingHours: "Mountain transport schedules vary by season and weather",
        travelTip: "Choose a clear day for the best mountain views, and check the operating schedule of the railway and cable cars before traveling."
    },

    {
        id: "lucerne-old-town",
        name: "Lucerne Old Town",
        city: "Lucerne",
        country: "Switzerland",
        image: "images/lucerne-old-town.jpg",

        intro: "Discover a charming world of colorful medieval buildings, beautiful fountains, and narrow cobblestone streets. Lucerne's Old Town invites visitors to experience the timeless beauty of traditional Switzerland.",

        history: "Lucerne's Old Town developed during the Middle Ages as the city became an important trading center near Lake Lucerne. Many historic buildings feature painted facades, while squares such as Weinmarkt preserve the atmosphere of the city's rich commercial and cultural past.",

        facts: [
            { label: "Historic Period", value: "Middle Ages" },
            { label: "Famous Square", value: "Weinmarkt" },
            { label: "Known For", value: "Painted historic facades" }
        ],

        address: "Altstadt, 6004 Lucerne, Switzerland",
        openingHours: "Public streets accessible 24 hours; shops have individual hours",
        travelTip: "Explore the narrow streets on foot and look for the beautifully painted buildings around Weinmarkt and Hirschenplatz."
    },

    {
        id: "lucerne-transport-museum",
        name: "Swiss Museum of Transport",
        city: "Lucerne",
        country: "Switzerland",
        image: "images/lucerne-transport-museum.jpg",

        intro: "Explore the fascinating world of transportation, technology, and discovery at Switzerland's most famous transport museum. From historic locomotives to aircraft and space exploration, every exhibition tells a story of human innovation.",

        history: "The Swiss Museum of Transport, known as Verkehrshaus der Schweiz, opened in Lucerne in 1959. Over the decades, it has grown into one of Switzerland's most popular museums, showcasing the development of railways, road transport, aviation, navigation, and communication technology.",

        facts: [
            { label: "Opened", value: "1959" },
            { label: "German Name", value: "Verkehrshaus" },
            { label: "Main Theme", value: "Transport and technology" }
        ],

        address: "Lidostrasse 5, 6006 Lucerne, Switzerland",
        openingHours: "Usually 10:00 AM – 5:00 PM; seasonal variations possible",
        travelTip: "Allow several hours to explore the interactive exhibitions, and check which additional attractions require separate tickets."
    },


    {
        id: "lisbon-belem-tower",
        name: "Belém Tower",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-belem-tower.jpg",

        intro: "Standing proudly beside the Tagus River, Belém Tower is one of Lisbon's most recognizable landmarks. Its elegant stone architecture recalls the era when Portuguese explorers sailed across the oceans in search of new routes and distant lands.",

        history: "Belém Tower was constructed between 1514 and 1519 during the reign of King Manuel I. Designed as part of Lisbon's defensive system, it later became a powerful symbol of Portugal's maritime history. Its remarkable Manueline architecture helped earn it UNESCO World Heritage status in 1983, together with the nearby Jerónimos Monastery.",

        facts: [
            { label: "Completed", value: "1519" },
            { label: "Architectural Style", value: "Manueline" },
            { label: "UNESCO Status", value: "World Heritage Site" }
        ],

        address: "Av. Brasília, 1400-038 Lisboa, Portugal",
        openingHours: "Access and opening hours may change due to restoration work; check official visitor information",
        travelTip: "Visit the waterfront around sunset for beautiful views of the tower and the Tagus River. Check whether the interior is open before planning your visit."
    },

    {
        id: "lisbon-jeronimos",
        name: "Jerónimos Monastery",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-jeronimos.jpg",

        intro: "Discover one of Portugal's greatest architectural treasures. With its magnificent stone carvings, peaceful cloisters, and extraordinary historical atmosphere, Jerónimos Monastery offers a journey into the country's remarkable maritime past.",

        history: "Construction of Jerónimos Monastery began in 1501 under King Manuel I, during Portugal's Age of Discoveries. The monastery was closely associated with Portuguese maritime expeditions and became the final resting place of the explorer Vasco da Gama. Its impressive Manueline architecture reflects the wealth and artistic achievements of the period.",

        facts: [
            { label: "Construction Began", value: "1501" },
            { label: "Architectural Style", value: "Manueline" },
            { label: "UNESCO Status", value: "World Heritage Site" }
        ],

        address: "Praça do Império, 1400-206 Lisboa, Portugal",
        openingHours: "Visitor hours vary by season and access area; check the official schedule",
        travelTip: "Arrive early to avoid the busiest periods and take time to admire the detailed stonework of the cloisters."
    },

    {
        id: "lisbon-sao-jorge",
        name: "São Jorge Castle",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-sao-jorge.jpg",

        intro: "High above Lisbon's colorful rooftops stands São Jorge Castle, a historic fortress with magnificent stone walls and breathtaking views. Walking through its grounds feels like traveling back through centuries of Portuguese history.",

        history: "The hill occupied by São Jorge Castle has been used for defensive purposes since ancient times. The fortress became especially important during the medieval period and was captured by Christian forces in 1147 during the conquest of Lisbon. Over the centuries, it served as a royal residence, military stronghold, and symbol of the city's history.",

        facts: [
            { label: "Major Historical Event", value: "Conquest of Lisbon, 1147" },
            { label: "Location", value: "Lisbon's historic hilltop" },
            { label: "Known For", value: "Medieval walls and city views" }
        ],

        address: "Rua de Santa Cruz do Castelo, 1100-129 Lisboa, Portugal",
        openingHours: "Usually 9:00 AM – 6:00 PM in winter and until 9:00 PM in summer",
        travelTip: "Visit in the late afternoon for spectacular views across Lisbon, and wear comfortable shoes for the castle's uneven stone pathways."
    },

    {
        id: "lisbon-praca-comercio",
        name: "Praça do Comércio",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-praca-comercio.jpg",

        intro: "Step into one of Lisbon's grandest public spaces, where elegant yellow buildings frame a magnificent square overlooking the Tagus River. Praça do Comércio captures the beauty, history, and welcoming atmosphere of Portugal's capital.",

        history: "Praça do Comércio was developed following the devastating Lisbon earthquake of 1755. The square replaced the former royal palace complex and became an important symbol of the city's reconstruction. Its elegant architecture and impressive triumphal arch reflect Lisbon's transformation during the 18th century.",

        facts: [
            { label: "Rebuilt After", value: "1755 earthquake" },
            { label: "Historic Name", value: "Terreiro do Paço" },
            { label: "Famous Landmark", value: "Rua Augusta Arch" }
        ],

        address: "Praça do Comércio, 1100-148 Lisboa, Portugal",
        openingHours: "Public square accessible 24 hours",
        travelTip: "Walk through the Rua Augusta Arch toward the waterfront and enjoy the beautiful open views of the Tagus River."
    },

    {
        id: "lisbon-santa-justa",
        name: "Santa Justa Lift",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-santa-justa.jpg",

        intro: "Rising above the historic streets of central Lisbon, the Santa Justa Lift is an extraordinary iron structure combining beautiful architecture with an unforgettable view of the city.",

        history: "The Santa Justa Lift opened in 1902 and was designed by engineer Raoul Mesnier du Ponsard. Built to connect the lower streets of Baixa with the higher Carmo area, the elevator became one of Lisbon's most distinctive examples of industrial architecture and an iconic attraction.",

        facts: [
            { label: "Opened", value: "1902" },
            { label: "Designer", value: "Raoul Mesnier du Ponsard" },
            { label: "Architectural Feature", value: "Neo-Gothic iron structure" }
        ],

        address: "Rua do Ouro, 1150-060 Lisboa, Portugal",
        openingHours: "Operating hours and access may vary; check current service status",
        travelTip: "Explore the nearby Carmo area and check whether the elevator and observation platform are operating before joining a queue."
    },

    {
        id: "lisbon-oceanarium",
        name: "Lisbon Oceanarium",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-oceanarium.jpg",

        intro: "Dive into an extraordinary underwater world at the Lisbon Oceanarium, where colorful marine creatures, fascinating ecosystems, and enormous ocean habitats reveal the incredible beauty of life beneath the waves.",

        history: "The Lisbon Oceanarium opened in 1998 as part of Expo '98, an international exhibition focused on the world's oceans. Designed by architect Peter Chermayeff, the aquarium became one of Lisbon's most popular attractions and an important center for marine education and conservation awareness.",

        facts: [
            { label: "Opened", value: "1998" },
            { label: "Architect", value: "Peter Chermayeff" },
            { label: "Main Theme", value: "Marine ecosystems" }
        ],

        address: "Esplanada Dom Carlos I, 1990-005 Lisboa, Portugal",
        openingHours: "Usually 10:00 AM – 8:00 PM; last entry earlier",
        travelTip: "Allow at least two hours to explore the exhibits and enjoy the impressive central aquarium. Check the official website for current tickets and hours."
    },

    {
        id: "lisbon-25-april-bridge",
        name: "25 de Abril Bridge",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-25-april-bridge.jpg",

        intro: "Stretching across the Tagus River, the magnificent 25 de Abril Bridge is one of Lisbon's most recognizable landmarks. Its striking red towers and sweeping suspension cables create an unforgettable skyline, especially when illuminated by the warm colors of sunset.",

        history: "The bridge opened in 1966 under the name Salazar Bridge. Following Portugal's Carnation Revolution on April 25, 1974, it was renamed the 25 de Abril Bridge to honor the historic event that brought an end to the country's authoritarian dictatorship. Today, it remains an important transport connection between Lisbon and Almada.",

        facts: [
            { label: "Opened", value: "1966" },
            { label: "Renamed", value: "1974" },
            { label: "Total Length", value: "About 2.3 km" }
        ],

        address: "Ponte 25 de Abril, Lisbon–Almada, Portugal",
        openingHours: "Bridge operates continuously; sightseeing access is restricted",
        travelTip: "For beautiful photographs, visit the riverfront near Belém or the Almada waterfront at sunset. The bridge is not open for ordinary pedestrian crossings."
    },

    {
        id: "lisbon-cristo-rei",
        name: "Cristo Rei",
        city: "Lisbon",
        country: "Portugal",
        image: "images/lisbon-cristo-rei-cover1.jpg",

        intro: "Standing high above the Tagus River in Almada, the magnificent Cristo Rei monument welcomes visitors with its impressive statue of Christ overlooking Lisbon. Surrounded by breathtaking scenery, this peaceful landmark offers spectacular views of the 25 de Abril Bridge, the river, and Portugal's beautiful capital.",

        history: "The Sanctuary of Cristo Rei was inaugurated on May 17, 1959. Inspired by the famous Christ the Redeemer statue in Rio de Janeiro, the monument was built as an expression of gratitude for Portugal having been spared direct involvement in World War II. Over the decades, it has become one of the most recognizable landmarks in the Lisbon metropolitan area.",

        facts: [
            { label: "Inaugurated", value: "1959" },
            { label: "Statue Height", value: "28 meters" },
            { label: "Total Monument Height", value: "About 110 meters" }
        ],

        address: "Alto do Pragal, 2800-058 Almada, Portugal",
        openingHours: "Opening hours vary by season; check the official sanctuary schedule",
        travelTip: "Visit the observation area for incredible views of Lisbon and the 25 de Abril Bridge. Sunset is especially beautiful, and the monument is a wonderful place for photography."
    },

    {
        id: "bergen-bryggen",
        name: "Bryggen Wharf",
        city: "Bergen",
        country: "Norway",
        image: "images/bergen-bryggen-cover1.jpg",

        intro: "Discover the colorful wooden buildings of Bryggen, Bergen's most iconic historic waterfront. With its narrow alleyways, traditional architecture, and beautiful harbor views, this extraordinary district offers a journey into Norway's rich maritime past.",

        history: "Bryggen became an important center of trade during the Middle Ages and was closely associated with the Hanseatic League, a powerful network of European merchants. Although fires destroyed many original buildings over the centuries, the waterfront was repeatedly rebuilt using traditional methods. In 1979, Bryggen was recognized as a UNESCO World Heritage Site.",

        facts: [
            { label: "UNESCO Recognition", value: "1979" },
            { label: "Historical Association", value: "Hanseatic League" },
            { label: "Famous For", value: "Colorful wooden merchant houses" }
        ],

        address: "Bryggen, 5003 Bergen, Norway",
        openingHours: "Historic waterfront accessible 24 hours; shops and museums have separate hours",
        travelTip: "Explore the narrow wooden passageways behind the colorful facades to discover small shops, galleries, and hidden corners of historic Bergen."
    },

    {
        id: "bergen-floyen",
        name: "Mount Fløyen",
        city: "Bergen",
        country: "Norway",
        image: "images/bergen-floyen.jpg",

        intro: "Rise above Bergen's colorful rooftops and discover the breathtaking scenery of Mount Fløyen. From its famous panoramic viewpoint, visitors can admire the harbor, surrounding mountains, islands, and beautiful Norwegian landscapes.",

        history: "Mount Fløyen has long been a popular destination for residents and travelers seeking nature close to Bergen. The Fløibanen funicular opened in 1918, making the mountain's viewpoints more accessible. Today, the mountain is a beloved recreational area with scenic hiking paths, forest trails, and spectacular city views.",

        facts: [
            { label: "Mountain Height", value: "About 400 meters" },
            { label: "Funicular Opened", value: "1918" },
            { label: "Known For", value: "Panoramic views and hiking" }
        ],

        address: "Fløyen, Bergen, Norway",
        openingHours: "Outdoor trails generally accessible year-round; funicular hours vary",
        travelTip: "Take the Fløibanen funicular from central Bergen, enjoy the panoramic viewpoint, and explore the nearby forest trails if the weather is clear."
    },

    {
        id: "bergen-ulriken",
        name: "Mount Ulriken",
        city: "Bergen",
        country: "Norway",
        image: "images/bergen-ulriken.jpg",

        intro: "Experience the wild beauty of Norway from the summit of Mount Ulriken, the highest of Bergen's famous seven mountains. Dramatic rocky landscapes and breathtaking views create an unforgettable Alpine-style adventure above the city.",

        history: "Mount Ulriken has been an important landmark for Bergen throughout its history. As mountain tourism developed, it became a popular destination for hikers and nature lovers. The Ulriken cable car opened in 1961, providing easier access to the summit and helping establish the mountain as one of Bergen's major attractions.",

        facts: [
            { label: "Elevation", value: "643 meters" },
            { label: "Cable Car Opened", value: "1961" },
            { label: "Famous For", value: "Bergen's highest mountain" }
        ],

        address: "Ulriken, 5097 Bergen, Norway",
        openingHours: "Mountain access depends on weather; cable car operates on a variable schedule",
        travelTip: "Choose a clear day for the best views, bring warm clothing even in summer, and check cable car operations before traveling."
    },

    {
        id: "bergen-bergenhus",
        name: "Bergenhus Fortress",
        city: "Bergen",
        country: "Norway",
        image: "images/bergen-bergenhus.jpg",

        intro: "Step into Norway's medieval past at Bergenhus Fortress, an impressive historic complex overlooking Bergen's harbor. Ancient stone buildings, royal history, and peaceful grounds make this one of the city's most fascinating cultural landmarks.",

        history: "Bergenhus Fortress developed during the medieval period when Bergen was an important political and commercial center of Norway. Its most famous structures include Håkon's Hall, built in the 13th century, and Rosenkrantz Tower, which incorporates elements from different historical periods. The fortress has served royal, military, and administrative purposes for centuries.",

        facts: [
            { label: "Origins", value: "Medieval period" },
            { label: "Famous Building", value: "Håkon's Hall" },
            { label: "Historic Feature", value: "Rosenkrantz Tower" }
        ],

        address: "Bergenhus, 5003 Bergen, Norway",
        openingHours: "Outdoor grounds generally accessible daily; historic buildings have separate visitor hours",
        travelTip: "Combine your visit with a walk around Bryggen and Bergen's harbor, as the fortress is located nearby."
    },

    {
        id: "bergen-fantoft",
        name: "Fantoft Stave Church",
        city: "Bergen",
        country: "Norway",
        image: "images/bergen-fantoft.jpg",

        intro: "Hidden among peaceful trees, Fantoft Stave Church is a beautiful example of Norway's traditional wooden church architecture. Its dramatic dark timber, steep roofs, and intricate details create an atmosphere that feels almost like a medieval fairy tale.",

        history: "The original stave church was built around 1150 in Fortun, western Norway, and relocated to Fantoft near Bergen in 1883. In 1992, the historic building was destroyed by fire. A careful reconstruction was completed in 1997, preserving the church's traditional appearance and its importance as a symbol of Norwegian architectural heritage.",

        facts: [
            { label: "Original Construction", value: "Around 1150" },
            { label: "Relocated", value: "1883" },
            { label: "Reconstructed", value: "1997" }
        ],

        address: "Fantoftvegen 38, 5072 Bergen, Norway",
        openingHours: "Interior visits are seasonal; check current opening dates and times",
        travelTip: "Enjoy a quiet walk through the surrounding forest and admire the church's detailed wooden architecture from different angles."
    },

    {
        id: "bergen-fish-market",
        name: "Bergen Fish Market",
        city: "Bergen",
        country: "Norway",
        image: "images/bergen-fish-market.jpg",

        intro: "Discover the flavors of Norway at Bergen's famous Fish Market, a lively waterfront destination filled with seafood, local specialties, and the atmosphere of a traditional coastal trading city.",

        history: "Bergen has been an important center for fishing and maritime trade for centuries. Its Fish Market developed as a place where fishermen and merchants sold seafood and other goods to the city's residents. Today, the market continues this tradition while welcoming visitors who want to experience Norwegian cuisine and Bergen's historic harbor culture.",

        facts: [
            { label: "Local Name", value: "Fisketorget" },
            { label: "Location", value: "Bergen harbor" },
            { label: "Known For", value: "Seafood and Norwegian cuisine" }
        ],

        address: "Torget, 5014 Bergen, Norway",
        openingHours: "Market and restaurant hours vary by season and vendor",
        travelTip: "Visit during the daytime to explore the seafood stalls, and compare menus and prices before ordering a meal."
    },

    {
        id: "toronto-cn-tower",
        name: "CN Tower",
        city: "Toronto",
        country: "Canada",
        image: "images/toronto-cn-tower.jpg",

        intro: "Rising high above Toronto's spectacular skyline, the CN Tower is one of Canada's most recognizable landmarks. Visitors can experience breathtaking panoramic views of the city and Lake Ontario from its observation levels, making it an unforgettable destination for anyone exploring Toronto.",

        history: "The CN Tower was completed in 1976 as a telecommunications and observation tower. Standing 553.3 meters tall, it held the title of the world's tallest free-standing structure for more than three decades. Today, it remains an important symbol of Toronto and one of the city's most popular tourist attractions.",

        facts: [
            { label: "Completed", value: "1976" },
            { label: "Height", value: "553.3 meters" },
            { label: "Famous For", value: "Panoramic observation decks" }
        ],

        address: "290 Bremner Boulevard, Toronto, ON, Canada",
        openingHours: "Daily operating hours vary by season and special events; check the official schedule",
        travelTip: "Visit shortly before sunset to enjoy daytime views and watch Toronto's skyline light up after dark. Book tickets ahead during busy periods."
    },

    {
        id: "toronto-rom",
        name: "Royal Ontario Museum",
        city: "Toronto",
        country: "Canada",
        image: "images/toronto-rom.jpg",

        intro: "Explore the wonders of history, science, and world cultures at the Royal Ontario Museum. From ancient artifacts and dinosaur skeletons to extraordinary art collections, this fascinating museum offers discoveries for visitors of all ages.",

        history: "The Royal Ontario Museum opened in 1914 and gradually became one of Canada's leading cultural institutions. Its collections cover natural history, archaeology, and civilizations from around the world. In 2007, the museum unveiled the striking Michael Lee-Chin Crystal expansion, designed by architect Daniel Libeskind.",

        facts: [
            { label: "Opened", value: "1914" },
            { label: "Famous Expansion", value: "Michael Lee-Chin Crystal" },
            { label: "Main Collections", value: "Art, culture, and natural history" }
        ],

        address: "100 Queens Park, Toronto, ON, Canada",
        openingHours: "Generally open daily, with hours varying by day and exhibition",
        travelTip: "Allow several hours to explore the galleries, and check for temporary exhibitions before your visit."
    },

    {
        id: "toronto-casa-loma",
        name: "Casa Loma",
        city: "Toronto",
        country: "Canada",
        image: "images/toronto-casa-loma.jpg",

        intro: "Step into a world of elegance and history at Casa Loma, Toronto's magnificent castle. With its grand halls, impressive towers, secret passages, and beautiful gardens, this remarkable landmark feels like a European palace in the heart of Canada.",

        history: "Casa Loma was constructed between 1911 and 1914 for Canadian financier Sir Henry Pellatt. Designed by architect E. J. Lennox, the mansion was inspired by European castles and became one of Toronto's most unusual architectural landmarks. Today, it operates as a historic house museum and popular visitor attraction.",

        facts: [
            { label: "Completed", value: "1914" },
            { label: "Original Owner", value: "Sir Henry Pellatt" },
            { label: "Architectural Style", value: "Gothic Revival" }
        ],

        address: "1 Austin Terrace, Toronto, ON, Canada",
        openingHours: "Usually 9:30 AM – 5:00 PM; event schedules may affect access",
        travelTip: "Explore the underground tunnel, historic rooms, and towers. Visit the gardens during warmer months for beautiful photographs."
    },

    {
        id: "toronto-islands",
        name: "Toronto Islands",
        city: "Toronto",
        country: "Canada",
        image: "images/toronto-islands.jpg",

        intro: "Escape the busy streets of downtown Toronto and discover the peaceful beauty of the Toronto Islands. Surrounded by Lake Ontario, these green islands offer scenic beaches, quiet walking paths, relaxing parks, and some of the city's best skyline views.",

        history: "The Toronto Islands were originally part of a sandy peninsula along Lake Ontario. A major storm in 1858 helped separate the land from the mainland, forming the island landscape known today. Over time, the islands became an important recreational destination, offering public parks, beaches, and waterfront attractions.",

        facts: [
            { label: "Located In", value: "Lake Ontario" },
            { label: "Major Geographic Change", value: "1858" },
            { label: "Known For", value: "Parks, beaches, and skyline views" }
        ],

        address: "Toronto Islands, Toronto, ON, Canada",
        openingHours: "Public island areas generally accessible year-round; ferry services and attractions have seasonal schedules",
        travelTip: "Take a ferry from the Jack Layton Ferry Terminal and bring a camera for spectacular views of downtown Toronto across the water."
    },

    {
        id: "toronto-distillery",
        name: "Distillery Historic District",
        city: "Toronto",
        country: "Canada",
        image: "images/toronto-distillery.jpg",

        intro: "Walk through the charming cobblestone streets of Toronto's Distillery Historic District, where beautifully preserved Victorian industrial buildings have been transformed into art galleries, restaurants, boutiques, and creative spaces.",

        history: "The district developed around the Gooderham and Worts Distillery, established in 1832. During the 19th century, the distillery became one of the world's largest producers of spirits. After industrial operations ended, the historic buildings were preserved and the area reopened in 2003 as a pedestrian-friendly cultural and entertainment district.",

        facts: [
            { label: "Distillery Established", value: "1832" },
            { label: "Cultural District Opened", value: "2003" },
            { label: "Architectural Heritage", value: "Victorian industrial buildings" }
        ],

        address: "55 Mill Street, Toronto, ON, Canada",
        openingHours: "Pedestrian district accessible daily; individual businesses have their own hours",
        travelTip: "Visit in the afternoon to explore the galleries and historic streets, or in the evening to enjoy the district's atmospheric lighting."
    },

    {
        id: "toronto-aquarium",
        name: "Ripley's Aquarium of Canada",
        city: "Toronto",
        country: "Canada",
        image: "images/toronto-aquarium.jpg",

        intro: "Discover an incredible underwater world at Ripley's Aquarium of Canada. Located beside the famous CN Tower, this spectacular attraction features colorful fish, graceful rays, fascinating sharks, and immersive marine exhibits.",

        history: "Ripley's Aquarium of Canada opened in 2013 in downtown Toronto. Designed to introduce visitors to marine environments from Canada and around the world, the aquarium features large aquatic habitats and educational exhibits. Its underwater viewing tunnel has become one of its most popular attractions.",

        facts: [
            { label: "Opened", value: "2013" },
            { label: "Famous Exhibit", value: "Dangerous Lagoon" },
            { label: "Location", value: "Near the CN Tower" }
        ],

        address: "288 Bremner Boulevard, Toronto, ON, Canada",
        openingHours: "Usually open daily; hours may change for events and holidays",
        travelTip: "Walk through the moving underwater tunnel to watch sharks and rays swimming overhead. Booking tickets online can help reduce waiting time."
    },

    {
        id: "vienna-schonbrunn",
        name: "Schönbrunn Palace",
        city: "Vienna",
        country: "Austria",
        image: "images/vienna-schonbrunn.jpg",

        intro: "Step into the magnificent world of Austria's imperial past at Schönbrunn Palace. Surrounded by elegant gardens, beautiful fountains, and impressive architecture, this extraordinary palace offers visitors a fascinating glimpse into the luxurious lifestyle of the Habsburg rulers.",

        history: "Schönbrunn Palace became one of the most important residences of the Habsburg dynasty. Much of its present Baroque appearance developed during the 18th century, particularly under Empress Maria Theresa. The palace served as a summer residence for generations of Austrian rulers and became a UNESCO World Heritage Site in 1996.",

        facts: [
            { label: "UNESCO Recognition", value: "1996" },
            { label: "Architectural Style", value: "Baroque" },
            { label: "Historical Residents", value: "Habsburg dynasty" }
        ],

        address: "Schönbrunner Schloßstraße, 1130 Vienna, Austria",
        openingHours: "Palace generally open daily; visiting hours vary by season",
        travelTip: "Arrive early to explore the palace and its beautiful gardens. Walk up toward the Gloriette for spectacular views over the palace grounds."
    },

    {
        id: "vienna-stephansdom",
        name: "St. Stephen's Cathedral",
        city: "Vienna",
        country: "Austria",
        image: "images/vienna-stephansdom.jpg",

        intro: "Standing proudly in the heart of Vienna, St. Stephen's Cathedral is one of Austria's most recognizable landmarks. Its impressive Gothic towers, colorful tiled roof, and magnificent interior reflect centuries of religious, cultural, and architectural history.",

        history: "The origins of St. Stephen's Cathedral date back to the 12th century, when an earlier Romanesque church was established on the site. The building was gradually expanded into a magnificent Gothic cathedral during the Middle Ages. After suffering serious damage during World War II, it was carefully restored and reopened in 1952.",

        facts: [
            { label: "Origins", value: "12th century" },
            { label: "South Tower Height", value: "About 136 meters" },
            { label: "Architectural Style", value: "Gothic" }
        ],

        address: "Stephansplatz 3, 1010 Vienna, Austria",
        openingHours: "Cathedral access and guided tours follow separate schedules; check current visiting hours",
        travelTip: "Climb one of the cathedral towers or visit an observation area for beautiful views of Vienna's historic center."
    },

    {
        id: "vienna-belvedere",
        name: "Belvedere Palace",
        city: "Vienna",
        country: "Austria",
        image: "images/vienna-belvedere.jpg",

        intro: "Discover the elegance of Vienna at Belvedere Palace, a magnificent Baroque complex surrounded by beautifully landscaped gardens. Inside, visitors can admire remarkable artworks, including masterpieces by some of Austria's most celebrated artists.",

        history: "Belvedere Palace was built in the early 18th century as a summer residence for Prince Eugene of Savoy. The complex consists of Upper and Lower Belvedere, connected by formal Baroque gardens. Today, the Upper Belvedere houses an important art collection, including Gustav Klimt's famous painting The Kiss.",

        facts: [
            { label: "Construction Period", value: "Early 18th century" },
            { label: "Original Owner", value: "Prince Eugene of Savoy" },
            { label: "Famous Artwork", value: "The Kiss by Gustav Klimt" }
        ],

        address: "Prinz Eugen-Straße 27, 1030 Vienna, Austria",
        openingHours: "Museum opening hours vary by building and exhibition",
        travelTip: "Book a timed ticket for Upper Belvedere and explore the gardens for beautiful photographs of the palace."
    },

    {
        id: "vienna-hofburg",
        name: "Hofburg Palace",
        city: "Vienna",
        country: "Austria",
        image: "images/vienna-hofburg.jpg",

        intro: "Explore the grand halls and fascinating history of Hofburg Palace, the former imperial residence of Austria's powerful Habsburg rulers. Located in the heart of Vienna, this enormous palace complex reflects centuries of European politics, royal traditions, and magnificent architecture.",

        history: "Hofburg Palace developed from a medieval fortress established in the 13th century. Over the following centuries, the Habsburg rulers expanded the complex with impressive courtyards, ceremonial rooms, and residential wings. Today, the palace houses several museums, cultural institutions, and the official workplace of Austria's federal president.",

        facts: [
            { label: "Origins", value: "13th century" },
            { label: "Former Residents", value: "Habsburg rulers" },
            { label: "Current Role", value: "Museums and presidential offices" }
        ],

        address: "Michaelerplatz, 1010 Vienna, Austria",
        openingHours: "Palace attractions and museums have individual opening hours",
        travelTip: "Explore the historic courtyards and consider visiting the Imperial Apartments and Sisi Museum to learn more about Austrian royal life."
    },

    {
        id: "vienna-opera",
        name: "Vienna State Opera",
        city: "Vienna",
        country: "Austria",
        image: "images/vienna-opera.jpg",

        intro: "Experience the magic of classical music at the Vienna State Opera, one of the world's most prestigious opera houses. Its elegant architecture, magnificent auditorium, and extraordinary performances make it a cultural treasure in the heart of Austria's capital.",

        history: "The Vienna State Opera opened in 1869 with a performance of Mozart's Don Giovanni. Designed by architects August Sicard von Sicardsburg and Eduard van der Nüll, the building became an important center of Vienna's musical life. After suffering extensive damage during World War II, the opera house was restored and reopened in 1955.",

        facts: [
            { label: "Opened", value: "1869" },
            { label: "Reopened After WWII", value: "1955" },
            { label: "Famous For", value: "Opera and ballet performances" }
        ],

        address: "Opernring 2, 1010 Vienna, Austria",
        openingHours: "Performance and guided-tour schedules vary",
        travelTip: "Check the performance calendar in advance, or take a guided tour to discover the magnificent interior and history of the opera house."
    },

    {
        id: "vienna-prater",
        name: "Prater Giant Ferris Wheel",
        city: "Vienna",
        country: "Austria",
        image: "images/vienna-prater.jpg",

        intro: "Enjoy a nostalgic journey above Vienna on the famous Prater Giant Ferris Wheel. With its distinctive red passenger cabins and beautiful panoramic views, this historic attraction has become one of the city's most beloved landmarks.",

        history: "The Wiener Riesenrad was constructed in 1897 to celebrate the 50th anniversary of Emperor Franz Joseph I's reign. Located in Vienna's Prater amusement park, the Ferris wheel survived decades of historical change and was rebuilt after suffering damage during World War II. Today, it remains an iconic symbol of Vienna.",

        facts: [
            { label: "Opened", value: "1897" },
            { label: "Height", value: "About 65 meters" },
            { label: "Location", value: "Prater amusement park" }
        ],

        address: "Riesenradplatz 1, 1020 Vienna, Austria",
        openingHours: "Operating hours vary by season and weather conditions",
        travelTip: "Ride the Ferris wheel near sunset to enjoy beautiful views of Vienna and watch the city lights appear as evening approaches."
    },

    {
        id: "buenos-aires-obelisco",
        name: "Obelisco de Buenos Aires",
        city: "Buenos Aires",
        country: "Argentina",
        image: "images/buenos-aires-obelisco.jpg",

        intro: "Standing proudly in the heart of Argentina's capital, the Obelisco de Buenos Aires is one of the city's most recognizable landmarks. Surrounded by the busy Avenida 9 de Julio, this impressive white monument has become a symbol of Buenos Aires and a popular gathering place for celebrations and important events.",

        history: "The Obelisco was constructed in 1936 to commemorate the 400th anniversary of the first founding of Buenos Aires. Designed by architect Alberto Prebisch, the monument was built in Plaza de la República, where the Argentine national flag was first raised in the city in 1812. Over time, it became an important symbol of Argentine identity and urban life.",

        facts: [
            { label: "Completed", value: "1936" },
            { label: "Height", value: "67.5 meters" },
            { label: "Architect", value: "Alberto Prebisch" }
        ],

        address: "Plaza de la República, Buenos Aires, Argentina",
        openingHours: "Monument exterior visible 24 hours; interior access is restricted",
        travelTip: "Visit during the evening to see the monument illuminated and experience the lively atmosphere of Avenida 9 de Julio."
    },

    {
        id: "buenos-aires-caminito",
        name: "Caminito (La Boca)",
        city: "Buenos Aires",
        country: "Argentina",
        image: "images/buenos-aires-caminito.jpg",

        intro: "Step into the colorful world of Caminito, one of Buenos Aires' most charming and photographed streets. Brightly painted houses, lively tango performances, street artists, and traditional Argentine culture create an unforgettable atmosphere in the historic La Boca neighborhood.",

        history: "The La Boca neighborhood developed around the city's old port and became home to many European immigrants, especially Italians, during the 19th century. Caminito was transformed into an open-air street museum in 1959 through the efforts of artist Benito Quinquela Martín. Its colorful buildings and artistic traditions now represent an important part of Buenos Aires' cultural identity.",

        facts: [
            { label: "Open-Air Museum Created", value: "1959" },
            { label: "Neighborhood", value: "La Boca" },
            { label: "Famous For", value: "Colorful houses and tango" }
        ],

        address: "Caminito, La Boca, Buenos Aires, Argentina",
        openingHours: "Public street accessible daily; shops and performances operate mainly during daytime",
        travelTip: "Visit during daylight hours to enjoy the colorful architecture, local artwork, and traditional tango performances."
    },

    {
        id: "buenos-aires-casa-rosada",
        name: "Casa Rosada",
        city: "Buenos Aires",
        country: "Argentina",
        image: "images/buenos-aires-casa-rosada.jpg",

        intro: "Overlooking the historic Plaza de Mayo, Casa Rosada is one of Argentina's most important political landmarks. Its distinctive pink facade, elegant architecture, and fascinating history make it a must-see destination in the heart of Buenos Aires.",

        history: "Casa Rosada developed during the 19th century from earlier government and postal buildings. The complex was gradually expanded and unified into the presidential palace known today. Throughout Argentine history, its famous balconies have been associated with major political speeches and public gatherings, including appearances by Juan and Eva Perón.",

        facts: [
            { label: "Main Construction Period", value: "19th century" },
            { label: "Building Color", value: "Pink" },
            { label: "Function", value: "Presidential executive offices" }
        ],

        address: "Balcarce 50, Buenos Aires, Argentina",
        openingHours: "Exterior visible daily; interior tours depend on official availability",
        travelTip: "Explore Plaza de Mayo for beautiful views of Casa Rosada and nearby historic buildings. Check official information before planning an interior visit."
    },


    {
        id: "buenos-aires-teatro-colon",
        name: "Teatro Colón",
        city: "Buenos Aires",
        country: "Argentina",
        image: "images/buenos-aires-teatro-colon.jpg",

        intro: "Discover the elegance of Teatro Colón, one of the world's most prestigious opera houses. Its magnificent auditorium, extraordinary acoustics, and beautiful architectural details make it a cultural treasure in the heart of Buenos Aires.",

        history: "The current Teatro Colón opened in 1908 with a performance of Giuseppe Verdi's Aida. Designed through the contributions of several architects, the theater became internationally recognized for its outstanding acoustics and artistic performances. Over the decades, it has welcomed many of the world's greatest opera singers, musicians, and ballet dancers.",

        facts: [
            { label: "Opened", value: "1908" },
            { label: "Opening Performance", value: "Aida by Giuseppe Verdi" },
            { label: "Famous For", value: "World-class acoustics" }
        ],

        address: "Cerrito 628, Buenos Aires, Argentina",
        openingHours: "Guided tours and performance schedules vary; check official visitor information",
        travelTip: "Take a guided tour to admire the spectacular interior, or book a performance to experience the theater's famous acoustics."
    },

    {
        id: "buenos-aires-recoleta",
        name: "Recoleta Cemetery",
        city: "Buenos Aires",
        country: "Argentina",
        image: "images/buenos-aires-recoleta.jpg",

        intro: "Explore one of the world's most remarkable historic cemeteries, where elaborate mausoleums, beautiful sculptures, and narrow stone pathways create an extraordinary open-air architectural museum. Recoleta Cemetery offers a fascinating journey through Argentina's history.",

        history: "Recoleta Cemetery was established in 1822 and became the final resting place of many prominent Argentine political leaders, artists, and influential families. Its elaborate mausoleums reflect a wide range of architectural styles, including Neoclassical, Gothic Revival, and Art Deco. One of its most famous graves belongs to Eva Perón.",

        facts: [
            { label: "Established", value: "1822" },
            { label: "Famous Burial", value: "Eva Perón" },
            { label: "Known For", value: "Historic mausoleums and sculptures" }
        ],

        address: "Junín 1760, Recoleta, Buenos Aires, Argentina",
        openingHours: "Generally open daily during daytime; check current visiting hours",
        travelTip: "Explore respectfully and allow time to admire the detailed architecture. A guided tour can help explain the stories behind the historic tombs."
    },

    {
        id: "buenos-aires-puerto-madero",
        name: "Puerto Madero",
        city: "Buenos Aires",
        country: "Argentina",
        image: "images/buenos-aires-puerto-madero.jpg",

        intro: "Experience the modern side of Buenos Aires at Puerto Madero, a beautiful waterfront district where restored historic warehouses stand beside contemporary skyscrapers, stylish restaurants, and peaceful riverside promenades.",

        history: "Puerto Madero was developed as a major port district during the late 19th century. As larger ships made its original facilities less practical, the area gradually lost its commercial importance. Beginning in the late 20th century, an ambitious urban renewal project transformed the former docks into one of Buenos Aires' most modern and attractive neighborhoods.",

        facts: [
            { label: "Original Development", value: "Late 19th century" },
            { label: "Famous Landmark", value: "Puente de la Mujer" },
            { label: "Known For", value: "Modern waterfront architecture" }
        ],

        address: "Puerto Madero, Buenos Aires, Argentina",
        openingHours: "Public waterfront promenades accessible 24 hours; businesses have separate hours",
        travelTip: "Walk along the waterfront near Puente de la Mujer at sunset to enjoy beautiful reflections, modern architecture, and the evening atmosphere."
    },

    {
        id: "queenstown-skyline",
        name: "Skyline Queenstown",
        city: "Queenstown",
        country: "New Zealand",
        image: "images/queenstown-skyline.jpg",

        intro: "Discover breathtaking views of Queenstown from Skyline Queenstown, one of the town's most popular attractions. A scenic gondola journey takes visitors high above Lake Wakatipu, revealing spectacular mountain scenery and unforgettable panoramic views.",

        history: "Skyline Queenstown developed as a major tourism attraction on Bob's Peak, offering visitors an accessible way to enjoy the mountains above the town. The gondola attraction began operating in 1967 and has expanded over the decades to include restaurants, viewing platforms, and exciting outdoor activities.",

        facts: [
            { label: "Original Gondola Opened", value: "1967" },
            { label: "Location", value: "Bob's Peak" },
            { label: "Famous For", value: "Gondola rides and panoramic views" }
        ],

        address: "53 Brecon Street, Queenstown 9300, New Zealand",
        openingHours: "Operating hours vary by season and attraction; check the official schedule",
        travelTip: "Visit near sunset for spectacular views over Lake Wakatipu and the surrounding mountains. Book activities ahead during busy periods."
    },

    {
        id: "queenstown-lake-wakatipu",
        name: "Lake Wakatipu",
        city: "Queenstown",
        country: "New Zealand",
        image: "images/queenstown-lake-wakatipu.jpg",

        intro: "Experience the breathtaking beauty of Lake Wakatipu, a magnificent Alpine lake surrounded by dramatic mountains and peaceful natural scenery. Its crystal-clear waters and beautiful shoreline make it one of Queenstown's most unforgettable destinations.",

        history: "Lake Wakatipu was formed by glacial activity thousands of years ago. The lake has long held cultural importance for Māori communities and later became a central feature of Queenstown's development during the 19th-century gold rush. Today, it is famous for scenic cruises, waterfront walks, and spectacular mountain landscapes.",

        facts: [
            { label: "Length", value: "About 80 kilometers" },
            { label: "Maximum Depth", value: "About 380 meters" },
            { label: "Origin", value: "Glacial lake" }
        ],

        address: "Lake Wakatipu, Queenstown, New Zealand",
        openingHours: "Public waterfront areas generally accessible 24 hours; boat tours have separate schedules",
        travelTip: "Walk along Queenstown's waterfront in the early morning or at sunset to enjoy beautiful reflections of the surrounding mountains."
    },

    {
        id: "queenstown-gardens",
        name: "Queenstown Gardens",
        city: "Queenstown",
        country: "New Zealand",
        image: "images/queenstown-gardens.jpg",

        intro: "Escape into the peaceful beauty of Queenstown Gardens, a charming green peninsula extending into Lake Wakatipu. With beautiful trees, colorful flowers, relaxing pathways, and magnificent mountain views, the gardens offer a perfect place to unwind.",

        history: "Queenstown Gardens were established during the 19th century as the town developed following the Otago gold rush. The gardens became an important public recreational space and gradually expanded with walking paths, planted trees, and landscaped areas. Today, they remain one of Queenstown's most beloved places for relaxation and outdoor activities.",

        facts: [
            { label: "Established", value: "19th century" },
            { label: "Location", value: "Lake Wakatipu peninsula" },
            { label: "Known For", value: "Gardens and scenic walking paths" }
        ],

        address: "Park Street, Queenstown 9300, New Zealand",
        openingHours: "Public gardens generally accessible daily",
        travelTip: "Enjoy a relaxing walk around the peninsula and bring a camera for beautiful views across Lake Wakatipu."
    },

    {
        id: "queenstown-shotover-jet",
        name: "Shotover Jet",
        city: "Queenstown",
        country: "New Zealand",
        image: "images/queenstown-shotover-jet.jpg",

        intro: "Experience an unforgettable adventure on the Shotover River with Shotover Jet, one of Queenstown's most exciting attractions. Powerful jet boats race through narrow rocky canyons, performing thrilling turns while surrounded by spectacular natural scenery.",

        history: "Shotover Jet began operating in 1965 and became one of Queenstown's best-known adventure tourism experiences. Using jet boat technology developed in New Zealand, the attraction allows visitors to travel through shallow river sections and dramatic canyons that traditional boats cannot easily navigate.",

        facts: [
            { label: "Established", value: "1965" },
            { label: "River", value: "Shotover River" },
            { label: "Famous For", value: "High-speed jet boat rides" }
        ],

        address: "3 Arthurs Point Road, Arthurs Point, Queenstown, New Zealand",
        openingHours: "Tours operate on scheduled departures, subject to weather and river conditions",
        travelTip: "Book your ride in advance, wear suitable clothing, and follow all safety instructions provided by the boat crew."
    },

    {
        id: "queenstown-remarkables",
        name: "The Remarkables",
        city: "Queenstown",
        country: "New Zealand",
        image: "images/queenstown-remarkables.jpg",

        intro: "Discover the dramatic beauty of The Remarkables, a spectacular mountain range rising above Queenstown. Its rugged peaks, breathtaking Alpine landscapes, and incredible viewpoints make it one of New Zealand's most recognizable natural landmarks.",

        history: "The Remarkables mountain range was shaped by geological forces and glacial activity over millions of years. The mountains have long been part of the natural and cultural landscape of the Queenstown region. During the 20th century, the area became increasingly popular for outdoor recreation, including hiking and winter sports.",

        facts: [
            { label: "Highest Peak", value: "Double Cone" },
            { label: "Peak Elevation", value: "About 2,319 meters" },
            { label: "Famous For", value: "Mountain scenery and skiing" }
        ],

        address: "The Remarkables, Queenstown-Lakes District, New Zealand",
        openingHours: "Natural mountain area; ski facilities and road access operate seasonally",
        travelTip: "Check mountain weather and road conditions before visiting. In winter, prepare for snow and changing Alpine conditions."
    },

    {
        id: "queenstown-arrowtown",
        name: "Arrowtown",
        city: "Queenstown",
        country: "New Zealand",
        image: "images/queenstown-arrowtown.jpg",

        intro: "Step back into New Zealand's gold-mining history in Arrowtown, a charming historic settlement surrounded by beautiful hills and peaceful countryside. Its preserved buildings, picturesque streets, and colorful autumn trees create a truly unforgettable atmosphere.",

        history: "Arrowtown developed during the Otago gold rush of the 1860s after gold was discovered in the Arrow River. The settlement quickly attracted miners and merchants from different parts of the world. Many historic buildings have been preserved, allowing visitors to explore the town's fascinating gold-rush heritage.",

        facts: [
            { label: "Founded", value: "1860s" },
            { label: "Historical Industry", value: "Gold mining" },
            { label: "Distance From Queenstown", value: "About 20 kilometers" }
        ],

        address: "Arrowtown, Otago 9302, New Zealand",
        openingHours: "Historic town streets accessible daily; shops and museums have separate hours",
        travelTip: "Visit during autumn to see the spectacular golden foliage, and explore the historic Chinese settlement to learn more about the region's gold-mining history."
    },

    {
        id: "boston-freedom-trail",
        name: "Freedom Trail",
        city: "Boston",
        country: "USA",
        image: "images/boston-freedom-trail.jpg",

        intro: "Step into American history along Boston's famous Freedom Trail, a fascinating walking route connecting some of the city's most important historic landmarks. Follow the distinctive red-brick path through charming streets, historic churches, burial grounds, and sites connected to the American Revolution.",

        history: "The Freedom Trail was established in 1951 to help visitors explore Boston's important historical sites. The route connects 16 landmarks associated with the city's colonial past and the struggle for American independence. Many of these locations played significant roles in the events leading to the American Revolution.",

        facts: [
            { label: "Established", value: "1951" },
            { label: "Length", value: "About 4 kilometers" },
            { label: "Historic Sites", value: "16 landmarks" }
        ],

        address: "Starts at Boston Common, Boston, Massachusetts, USA",
        openingHours: "Walking route accessible daily; individual historic sites have separate hours",
        travelTip: "Wear comfortable shoes and allow several hours to explore the historic landmarks. Guided walking tours can provide additional stories about Boston's revolutionary past."
    },

    {
        id: "boston-common",
        name: "Boston Common",
        city: "Boston",
        country: "USA",
        image: "images/boston-common.jpg",

        intro: "Escape the busy streets of Boston in the beautiful Boston Common, a historic public park filled with peaceful walking paths, green lawns, mature trees, and charming seasonal scenery. Located in the heart of the city, the park offers a wonderful place to relax and experience Boston's atmosphere.",

        history: "Boston Common was established in 1634 and is widely recognized as the oldest public park in the United States. Throughout its history, the land has served many purposes, including public gatherings, military encampments, and community celebrations. Today, it remains one of Boston's most beloved historic green spaces.",

        facts: [
            { label: "Established", value: "1634" },
            { label: "Area", value: "About 50 acres" },
            { label: "Famous For", value: "America's oldest public park" }
        ],

        address: "139 Tremont Street, Boston, Massachusetts, USA",
        openingHours: "Public park generally open daily; posted park rules and hours apply",
        travelTip: "Visit during autumn to enjoy colorful foliage, or take a relaxing walk through the park before beginning the Freedom Trail."
    },

    {
        id: "boston-faneuil-hall",
        name: "Faneuil Hall Marketplace",
        city: "Boston",
        country: "USA",
        image: "images/boston-faneuil-hall.jpg",

        intro: "Discover the lively atmosphere of Faneuil Hall Marketplace, one of Boston's most famous historic destinations. Beautiful old buildings, bustling shopping areas, restaurants, and street performances create a memorable experience in the heart of the city.",

        history: "Faneuil Hall was originally built in 1742 as a marketplace and public meeting hall. During the years leading to the American Revolution, it became an important location for political speeches and discussions about colonial rights. The surrounding marketplace was later revitalized, helping transform the area into a popular shopping and cultural destination.",

        facts: [
            { label: "Original Hall Opened", value: "1742" },
            { label: "Historic Nickname", value: "Cradle of Liberty" },
            { label: "Famous For", value: "History, shopping and dining" }
        ],

        address: "4 South Market Street, Boston, Massachusetts, USA",
        openingHours: "Marketplace hours vary by day, shop, and restaurant",
        travelTip: "Explore the historic hall and nearby Quincy Market, where you can try local food and enjoy the lively atmosphere."
    },

    {
        id: "boston-public-library",
        name: "Boston Public Library",
        city: "Boston",
        country: "USA",
        image: "images/boston-public-library.jpg",

        intro: "Discover one of Boston's most beautiful cultural landmarks at the Boston Public Library. Famous for its magnificent architecture, elegant reading rooms, historic murals, and peaceful courtyard, the library is a wonderful destination for lovers of books, history, and art.",

        history: "Boston Public Library was founded in 1848 and became one of the earliest major free municipal libraries in the United States. Its famous McKim Building opened in 1895 and was designed by architect Charles Follen McKim. Over the years, the library has grown into an important educational and cultural institution serving Boston and visitors from around the world.",

        facts: [
            { label: "Founded", value: "1848" },
            { label: "McKim Building Opened", value: "1895" },
            { label: "Architect", value: "Charles Follen McKim" }
        ],

        address: "700 Boylston Street, Boston, Massachusetts, USA",
        openingHours: "Library hours vary by day; check the official schedule",
        travelTip: "Visit Bates Hall and the beautiful interior courtyard. Remember to respect visitors who are reading or studying."
    },

    {
        id: "boston-mfa",
        name: "Museum of Fine Arts",
        city: "Boston",
        country: "USA",
        image: "images/boston-mfa-cover1.jpg",

        intro: "Explore thousands of years of artistic creativity at Boston's Museum of Fine Arts, one of the most impressive art museums in the United States. Its extraordinary collections include ancient Egyptian artifacts, European masterpieces, Asian art, American paintings, and contemporary works.",

        history: "The Museum of Fine Arts was founded in 1870 and opened to the public in 1876. As its collections expanded, the museum moved to its current Huntington Avenue location in 1909. Over the decades, it has become an internationally respected cultural institution, preserving and displaying important works of art from civilizations around the world.",

        facts: [
            { label: "Founded", value: "1870" },
            { label: "Current Building Opened", value: "1909" },
            { label: "Known For", value: "World-class art collections" }
        ],

        address: "465 Huntington Avenue, Boston, Massachusetts, USA",
        openingHours: "Museum opening hours vary by day; check the official schedule",
        travelTip: "Plan several hours for your visit and explore the collections that interest you most. Check current exhibitions before arriving."
    },

    {
        id: "boston-aquarium",
        name: "New England Aquarium",
        city: "Boston",
        country: "USA",
        image: "images/boston-aquarium.jpg",

        intro: "Dive into the fascinating underwater world at the New England Aquarium, one of Boston's most popular family attractions. Discover colorful marine animals, impressive aquatic habitats, and educational exhibits dedicated to the beauty and protection of the world's oceans.",

        history: "The New England Aquarium opened in 1969 on Boston's waterfront. It became known for its innovative aquarium design and its large central Giant Ocean Tank. Over the years, the institution has expanded its educational programs, marine research, and conservation efforts, helping visitors better understand ocean ecosystems.",

        facts: [
            { label: "Opened", value: "1969" },
            { label: "Famous Exhibit", value: "Giant Ocean Tank" },
            { label: "Main Focus", value: "Marine life and conservation" }
        ],

        address: "1 Central Wharf, Boston, Massachusetts, USA",
        openingHours: "Opening hours vary seasonally; check the official visitor schedule",
        travelTip: "Reserve tickets in advance during busy periods and spend time exploring the Giant Ocean Tank and marine conservation exhibits."
    },

    {
        id: "washington-capitol",
        name: "United States Capitol",
        city: "Washington, D.C.",
        country: "United States",
        image: "images/washington-capitol.jpg",

        intro: "Standing proudly on Capitol Hill, the United States Capitol is one of America's most important and recognizable landmarks. Its magnificent dome, elegant architecture, and historic chambers make it a powerful symbol of the country's democratic institutions. Visitors can explore parts of this remarkable building and discover the history of the United States Congress.",

        history: "Construction of the United States Capitol began in 1793, and Congress first met in the building in 1800. Over the following decades, the Capitol was expanded to accommodate the growing nation. Its famous cast-iron dome was completed during the 1860s, becoming one of the most recognizable architectural features in Washington, D.C.",

        facts: [
            { label: "Construction Began", value: "1793" },
            { label: "Congress First Met Here", value: "1800" },
            { label: "Function", value: "Home of the U.S. Congress" }
        ],

        address: "First Street SE, Washington, D.C., USA",
        openingHours: "Visitor Center hours and guided tour availability vary; check official information",
        travelTip: "Reserve a guided tour in advance to explore the historic interiors and learn more about the American legislative process."
    },

    {
        id: "washington-white-house",
        name: "The White House",
        city: "Washington, D.C.",
        country: "United States",
        image: "images/washington-white-house.jpg",

        intro: "Discover one of the world's most famous government buildings, the White House. Located in the heart of Washington, D.C., this elegant historic residence has served as the home and workplace of American presidents for more than two centuries. Its distinctive white exterior and beautiful grounds make it an essential landmark of the nation's capital.",

        history: "Construction of the White House began in 1792, following a design by Irish-born architect James Hoban. President John Adams became its first resident in 1800. The building was damaged by fire during the War of 1812 and later restored. Throughout its history, the White House has witnessed countless important moments in American political life.",

        facts: [
            { label: "Construction Began", value: "1792" },
            { label: "First Presidential Resident", value: "John Adams" },
            { label: "Architect", value: "James Hoban" }
        ],

        address: "1600 Pennsylvania Avenue NW, Washington, D.C., USA",
        openingHours: "Exterior viewpoints accessible subject to security restrictions; interior tours require advance arrangements",
        travelTip: "Enjoy views of the White House from designated public areas. Check current security restrictions and official tour procedures before visiting."
    },

    {
        id: "washington-lincoln-memorial",
        name: "Lincoln Memorial",
        city: "Washington, D.C.",
        country: "United States",
        image: "images/washington-lincoln-memorial.jpg",

        intro: "Experience the powerful atmosphere of the Lincoln Memorial, a magnificent monument dedicated to Abraham Lincoln, the 16th President of the United States. Its grand marble columns, enormous seated statue, and breathtaking views across the Reflecting Pool make it one of Washington's most unforgettable landmarks.",

        history: "The Lincoln Memorial was dedicated in 1922 to honor President Abraham Lincoln and his leadership during the American Civil War. Designed by architect Henry Bacon, the memorial became an important setting for major events in American history. In 1963, Martin Luther King Jr. delivered his famous 'I Have a Dream' speech on its steps during the March on Washington.",

        facts: [
            { label: "Dedicated", value: "1922" },
            { label: "Architect", value: "Henry Bacon" },
            { label: "Honors", value: "Abraham Lincoln" }
        ],

        address: "2 Lincoln Memorial Circle NW, Washington, D.C., USA",
        openingHours: "Memorial generally accessible 24 hours; visitor services have separate schedules",
        travelTip: "Visit around sunrise or after sunset for beautiful views of the Reflecting Pool and Washington Monument."
    },

    {
        id: "washington-monument",
        name: "Washington Monument",
        city: "Washington, D.C.",
        country: "United States",
        image: "images/washington-monument.jpg",

        intro: "Rising high above the National Mall, the Washington Monument is one of the most recognizable symbols of the American capital. This magnificent stone obelisk honors George Washington, the first President of the United States, and offers spectacular views of the surrounding city from its observation level.",

        history: "Construction of the Washington Monument began in 1848 to honor George Washington. Financial difficulties and the American Civil War interrupted the project for many years. Construction eventually resumed, and the monument was completed in 1884. Its distinctive two-tone stone appearance reflects the long period during which it was built.",

        facts: [
            { label: "Construction Began", value: "1848" },
            { label: "Completed", value: "1884" },
            { label: "Height", value: "About 169 meters" }
        ],

        address: "2 15th Street NW, Washington, D.C., USA",
        openingHours: "Grounds generally accessible daily; observation deck access depends on tickets and operating conditions",
        travelTip: "Reserve observation deck tickets in advance when available, and enjoy the monument's reflection in the nearby Reflecting Pool."
    },

    {
        id: "washington-air-space-museum",
        name: "National Air and Space Museum",
        city: "Washington, D.C.",
        country: "United States",
        image: "images/washington-air-space-museum.jpg",

        intro: "Explore the extraordinary history of flight and space exploration at the Smithsonian National Air and Space Museum. From the earliest aircraft to spacecraft that traveled beyond Earth, the museum celebrates humanity's curiosity, scientific achievements, and determination to explore the unknown.",

        history: "The museum traces its origins to the National Air Museum, established in 1946. Its famous building on the National Mall opened in 1976 and became one of Washington's most popular cultural attractions. The museum preserves important aviation and space artifacts, including the Wright brothers' 1903 Flyer and the Apollo 11 command module Columbia.",

        facts: [
            { label: "Original Museum Established", value: "1946" },
            { label: "National Mall Building Opened", value: "1976" },
            { label: "Famous Artifact", value: "Apollo 11 Columbia" }
        ],

        address: "600 Independence Avenue SW, Washington, D.C., USA",
        openingHours: "Museum hours and timed-entry requirements may change; check official information",
        travelTip: "Check which galleries are open before your visit, as renovation work may affect access. Reserve timed-entry passes when required."
    },

    {
        id: "washington-jefferson-memorial",
        name: "Jefferson Memorial",
        city: "Washington, D.C.",
        country: "United States",
        image: "images/washington-jefferson-memorial.jpg",

        intro: "Overlooking the peaceful waters of the Tidal Basin, the Jefferson Memorial is one of Washington's most beautiful historic landmarks. Its elegant classical columns, magnificent dome, and picturesque setting create a memorable atmosphere, especially during the famous spring cherry blossom season.",

        history: "The Jefferson Memorial was dedicated in 1943 to honor Thomas Jefferson, the third President of the United States and principal author of the Declaration of Independence. Designed by architect John Russell Pope, the memorial was inspired by classical architecture and reflects Jefferson's admiration for ancient Roman design.",

        facts: [
            { label: "Dedicated", value: "1943" },
            { label: "Architect", value: "John Russell Pope" },
            { label: "Honors", value: "Thomas Jefferson" }
        ],

        address: "16 East Basin Drive SW, Washington, D.C., USA",
        openingHours: "Memorial generally accessible 24 hours; visitor services have separate schedules",
        travelTip: "Visit during the spring cherry blossom season for spectacular views of the memorial surrounded by flowering trees."
    },

    {
        id: "hallstatt-market-square",
        name: "Hallstatt Market Square",
        city: "Hallstatt",
        country: "Austria",
        image: "images/hallstatt-market-square.jpg",
        intro: "Hallstatt Market Square is the charming heart of the village, surrounded by colorful traditional houses, cozy cafés, and spectacular Alpine scenery.",
        history: "The square has been an important gathering place for Hallstatt residents for centuries. Its historic buildings reflect the village's long connection to salt mining and Alpine trade.",
        facts: [
            { label: "Location", value: "Hallstatt Village Center" },
            { label: "Type", value: "Historic Square" },
            { label: "Atmosphere", value: "Traditional Alpine Village" }
        ],
        address: "Marktplatz, 4830 Hallstatt, Austria",
        openingHours: "Open 24 hours",
        travelTip: "Visit early in the morning to enjoy the colorful buildings and peaceful atmosphere before the busiest tourist hours."
    },
    {
        id: "hallstatt-skywalk",
        name: "Hallstatt Skywalk",
        city: "Hallstatt",
        country: "Austria",
        image: "images/hallstatt-skywalk.jpg",
        intro: "Hallstatt Skywalk is a spectacular observation platform high above the village, offering breathtaking views of Lake Hallstatt and the surrounding Austrian Alps.",
        history: "The viewing platform was developed to give visitors a dramatic perspective of Hallstatt's historic landscape and its extraordinary natural surroundings.",
        facts: [
            { label: "Type", value: "Observation Platform" },
            { label: "Height Above Village", value: "Approximately 350 meters" },
            { label: "Main Attraction", value: "Panoramic Alpine Views" }
        ],
        address: "Salzbergstraße, 4830 Hallstatt, Austria",
        openingHours: "Access depends on seasonal operations and mountain transport",
        travelTip: "Check current access conditions before visiting and choose a clear day for the best mountain and lake views."
    },
    {
        id: "salzwelten-hallstatt",
        name: "Salzwelten Hallstatt",
        city: "Hallstatt",
        country: "Austria",
        image: "images/salzwelten-hallstatt.jpg",
        intro: "Salzwelten Hallstatt introduces visitors to the extraordinary history of salt mining in the region through underground passages, historical exhibitions, and fascinating discoveries.",
        history: "Salt extraction around Hallstatt dates back thousands of years and played a major role in the region's development. Archaeological discoveries from the area even helped give the Hallstatt culture its name.",
        facts: [
            { label: "Type", value: "Historic Salt Mine" },
            { label: "History", value: "Thousands of Years" },
            { label: "Experience", value: "Guided Underground Tours" }
        ],
        address: "Salzbergstraße 21, 4830 Hallstatt, Austria",
        openingHours: "Tours and access depend on current operating schedules",
        travelTip: "Check the official visitor information before planning your trip, as mine tours and access can be affected by major renovation work."
    },
    {
        id: "lake-hallstatt",
        name: "Lake Hallstatt",
        city: "Hallstatt",
        country: "Austria",
        image: "images/lake-hallstatt.jpg",
        intro: "Lake Hallstatt is a magnificent Alpine lake known for its clear waters, dramatic mountain reflections, and picturesque villages along its shores.",
        history: "The lake has been closely connected to the surrounding communities for centuries, supporting transport, fishing, and trade in the historic Salzkammergut region.",
        facts: [
            { label: "German Name", value: "Hallstätter See" },
            { label: "Type", value: "Alpine Lake" },
            { label: "Region", value: "Salzkammergut" }
        ],
        address: "Hallstätter See, Upper Austria, Austria",
        openingHours: "Lake views are accessible year-round; activities vary seasonally",
        travelTip: "Take a peaceful walk along the lakeshore and photograph the reflections of the mountains on a calm morning."
    },
    {
        id: "hallstatt-bone-house",
        name: "Hallstatt Bone House",
        city: "Hallstatt",
        country: "Austria",
        image: "images/hallstatt-bone-house.jpg",
        intro: "Hallstatt Bone House is a remarkable historic ossuary containing decorated human skulls, offering visitors a unique insight into the village's burial traditions.",
        history: "Because burial space was limited in Hallstatt, older remains were historically transferred to an ossuary. Many skulls were painted with names, flowers, and symbolic decorations as a way of remembering the deceased.",
        facts: [
            { label: "Type", value: "Historic Ossuary" },
            { label: "Location", value: "St. Michael's Chapel" },
            { label: "Known For", value: "Decorated Skulls" }
        ],
        address: "Katholische Kirche, 4830 Hallstatt, Austria",
        openingHours: "Seasonal visiting hours; check locally",
        travelTip: "Visit respectfully and take time to understand the local history and traditions behind the collection."
    },
    {
        id: "hallstatt-evangelical-church",
        name: "Evangelical Church of Hallstatt",
        city: "Hallstatt",
        country: "Austria",
        image: "images/hallstatt-evangelical-church.jpg",
        intro: "The Evangelical Church of Hallstatt is one of the village's most recognizable landmarks, standing beside the lake with a graceful tower framed by Alpine mountains.",
        history: "The present church was built in the nineteenth century and reflects the history of the Protestant community in Hallstatt. Its lakeside location makes it an important part of the village's famous panorama.",
        facts: [
            { label: "Type", value: "Protestant Church" },
            { label: "Built", value: "19th Century" },
            { label: "Style", value: "Neo-Gothic" }
        ],
        address: "Landungsplatz, 4830 Hallstatt, Austria",
        openingHours: "Visitor access varies; services and events may affect entry",
        travelTip: "Photograph the church from across the waterfront for one of Hallstatt's most iconic views."
    },

    {
        id: "bellevue-downtown-park",
        name: "Bellevue Downtown Park",
        city: "Bellevue",
        country: "USA",
        image: "images/bellevue-downtown-park.jpg",
        intro: "Bellevue Downtown Park is a peaceful green oasis in the heart of the city, featuring beautiful lawns, a circular promenade, and a reflecting pond with a waterfall.",
        history: "The park was developed as an important public green space in downtown Bellevue. Over the years, it has become a favorite gathering place for residents and visitors seeking relaxation near the city's modern skyline.",
        facts: [
            { label: "Type", value: "Urban Park" },
            { label: "Location", value: "Downtown Bellevue" },
            { label: "Known For", value: "Circular Promenade and Reflecting Pond" }
        ],
        address: "10201 NE 4th St, Bellevue, WA 98004, USA",
        openingHours: "Generally open daily; check current park hours",
        travelTip: "Visit during sunset to enjoy the peaceful pond, beautiful skyline, and warm evening light."
    },
    {
        id: "bellevue-botanical-garden",
        name: "Bellevue Botanical Garden",
        city: "Bellevue",
        country: "USA",
        image: "images/bellevue-botanical-garden.jpg",
        intro: "Bellevue Botanical Garden is a beautiful natural destination featuring landscaped gardens, forest trails, seasonal flowers, and peaceful walking paths.",
        history: "The garden opened in 1992 and has grown into an important center for horticulture, environmental education, and the appreciation of plants native and adapted to the Pacific Northwest.",
        facts: [
            { label: "Opened", value: "1992" },
            { label: "Type", value: "Botanical Garden" },
            { label: "Known For", value: "Gardens and Woodland Trails" }
        ],
        address: "12001 Main St, Bellevue, WA 98005, USA",
        openingHours: "Generally open daily; hours may vary",
        travelTip: "Explore the garden in spring for colorful flowers or autumn for beautiful seasonal foliage."
    },
    {
        id: "meydenbauer-bay-park",
        name: "Meydenbauer Bay Park",
        city: "Bellevue",
        country: "USA",
        image: "images/meydenbauer-bay-park.jpg",
        intro: "Meydenbauer Bay Park is a scenic waterfront destination along Lake Washington, offering beautiful lake views, landscaped walking paths, and a relaxing beach atmosphere.",
        history: "Meydenbauer Bay played an important role in Bellevue's early waterfront history. The modern park was expanded and transformed to provide better public access to the lake and create a welcoming recreational space.",
        facts: [
            { label: "Type", value: "Waterfront Park" },
            { label: "Lake", value: "Lake Washington" },
            { label: "Known For", value: "Beach and Waterfront Views" }
        ],
        address: "419 98th Ave NE, Bellevue, WA 98004, USA",
        openingHours: "Park access is generally available daily; seasonal facilities vary",
        travelTip: "Walk along the waterfront in the evening and enjoy the reflections of the sunset over Lake Washington."
    },
    {
        id: "bellevue-arts-museum",
        name: "Bellevue Arts Museum",
        city: "Bellevue",
        country: "USA",
        image: "images/bellevue-arts-museum.jpg",
        intro: "Bellevue Arts Museum is a notable cultural landmark in downtown Bellevue, recognized for its distinctive architecture and its history of exhibitions focused on art, craft, and design.",
        history: "The museum developed from Bellevue's local arts community and moved into its purpose-built downtown building in 2001. It became known for showcasing contemporary art, craft, and design. The institution has also experienced financial and operational challenges.",
        facts: [
            { label: "Type", value: "Cultural Landmark" },
            { label: "Current Building", value: "Opened in 2001" },
            { label: "Known For", value: "Art, Craft, and Design" }
        ],
        address: "510 Bellevue Way NE, Bellevue, WA 98004, USA",
        openingHours: "Museum visitor access is not confirmed; check current status before visiting",
        travelTip: "Admire the distinctive architecture from outside and verify whether exhibitions or public access are currently available."
    },
    {
        id: "mercer-slough-nature-park",
        name: "Mercer Slough Nature Park",
        city: "Bellevue",
        country: "USA",
        image: "images/mercer-slough-nature-park.jpg",
        intro: "Mercer Slough Nature Park is a beautiful wetland preserve featuring peaceful trails, forests, waterways, and opportunities to observe local wildlife.",
        history: "The Mercer Slough area has long been an important natural wetland ecosystem. Its preservation as a public nature park helps protect wildlife habitats while providing visitors with opportunities for outdoor recreation and environmental education.",
        facts: [
            { label: "Type", value: "Wetland Nature Park" },
            { label: "Location", value: "South Bellevue" },
            { label: "Known For", value: "Wetlands and Wildlife" }
        ],
        address: "1625 118th Ave SE, Bellevue, WA 98005, USA",
        openingHours: "Trails generally open daily; check posted access hours",
        travelTip: "Bring comfortable walking shoes and keep an eye out for birds and other wildlife along the wetland trails."
    },
    {
        id: "newcastle-beach-park",
        name: "Newcastle Beach Park",
        city: "Bellevue",
        country: "USA",
        image: "images/newcastle-beach-park.jpg",
        intro: "Newcastle Beach Park is a relaxing lakeside destination featuring a sandy swimming beach, grassy picnic areas, and beautiful views of Lake Washington.",
        history: "The park has served as a popular recreational destination for the Bellevue community, providing public access to Lake Washington and space for swimming, picnics, and outdoor activities.",
        facts: [
            { label: "Type", value: "Lakeside Park" },
            { label: "Lake", value: "Lake Washington" },
            { label: "Known For", value: "Swimming Beach and Picnic Areas" }
        ],
        address: "4400 Lake Washington Blvd SE, Bellevue, WA 98006, USA",
        openingHours: "Generally open daily; swimming facilities are seasonal",
        travelTip: "Visit on a warm summer day for a picnic by the lake and enjoy the peaceful waterfront scenery."
    },

    {
        id: "bruges-markt-square",
        name: "Markt Square",
        city: "Bruges",
        country: "Belgium",
        image: "images/bruges-markt-square.jpg",
        intro: "Markt Square is the lively historic heart of Bruges, surrounded by colorful medieval buildings, charming cafés, and some of the city's most famous architectural landmarks.",
        history: "For centuries, Markt Square has been an important center of trade and public life in Bruges. During the Middle Ages, merchants gathered here as the city developed into one of Europe's major commercial centers.",
        facts: [
            { label: "Type", value: "Historic Market Square" },
            { label: "Location", value: "Bruges City Center" },
            { label: "Known For", value: "Medieval Architecture and Guild Houses" }
        ],
        address: "Markt, 8000 Brugge, Belgium",
        openingHours: "Open 24 hours; individual businesses have their own hours",
        travelTip: "Visit early in the morning to enjoy the colorful historic buildings before the square becomes crowded."
    },
    {
        id: "bruges-belfry",
        name: "Belfry of Bruges",
        city: "Bruges",
        country: "Belgium",
        image: "images/bruges-belfry.jpg",
        intro: "The Belfry of Bruges is one of the city's most recognizable landmarks, rising above Markt Square and offering spectacular views of the medieval city.",
        history: "Construction of the medieval belfry began in the 13th century. The tower served as a symbol of civic independence and was used to safeguard important documents and watch over the city.",
        facts: [
            { label: "Height", value: "Approximately 83 meters" },
            { label: "Steps", value: "366" },
            { label: "Origin", value: "13th Century" }
        ],
        address: "Markt 7, 8000 Brugge, Belgium",
        openingHours: "Ticketed visits; opening hours may vary",
        travelTip: "Climb the 366 steps for panoramic views over Bruges and book tickets ahead when possible."
    },
    {
        id: "bruges-rozenhoedkaai",
        name: "Rozenhoedkaai",
        city: "Bruges",
        country: "Belgium",
        image: "images/bruges-rozenhoedkaai.jpg",
        intro: "Rozenhoedkaai is one of the most photographed locations in Bruges, where historic buildings, peaceful canals, and charming bridges create an unforgettable medieval atmosphere.",
        history: "The canals of Bruges were essential to the city's commercial success during the Middle Ages. Today, Rozenhoedkaai preserves the beautiful waterfront scenery that reflects the city's rich trading heritage.",
        facts: [
            { label: "Type", value: "Historic Waterfront" },
            { label: "Known For", value: "Canal Views and Photography" },
            { label: "Location", value: "Historic Center of Bruges" }
        ],
        address: "Rozenhoedkaai, 8000 Brugge, Belgium",
        openingHours: "Public waterfront accessible 24 hours",
        travelTip: "Visit around sunset or after dark when the illuminated buildings reflect beautifully in the canal."
    },
    {
        id: "bruges-holy-blood-basilica",
        name: "Basilica of the Holy Blood",
        city: "Bruges",
        country: "Belgium",
        image: "images/bruges-holy-blood-basilica.jpg",
        intro: "The Basilica of the Holy Blood is a historic religious landmark in Bruges, admired for its richly decorated interior and a relic traditionally associated with the blood of Jesus Christ.",
        history: "The basilica's origins date to the 12th century. Its lower chapel preserves Romanesque architecture, while the upper chapel reflects later Gothic and Neo-Gothic influences. The church has long been an important pilgrimage destination.",
        facts: [
            { label: "Origin", value: "12th Century" },
            { label: "Type", value: "Historic Basilica" },
            { label: "Location", value: "Burg Square" }
        ],
        address: "Burg 13, 8000 Brugge, Belgium",
        openingHours: "Visiting hours vary; religious services may affect access",
        travelTip: "Take time to admire both chapels and respect the peaceful atmosphere of this historic religious site."
    },
    {
        id: "bruges-minnewater-lake",
        name: "Minnewater Lake",
        city: "Bruges",
        country: "Belgium",
        image: "images/bruges-minnewater-lake.jpg",
        intro: "Minnewater Lake is a romantic and peaceful destination in Bruges, surrounded by trees, historic buildings, scenic bridges, and beautiful reflections on the water.",
        history: "The Minnewater area was historically connected to Bruges' waterways and commercial transport. Over time, it became one of the city's most beloved scenic locations, often associated with romantic local legends.",
        facts: [
            { label: "Type", value: "Historic Lake and Park Area" },
            { label: "Nickname", value: "Lake of Love" },
            { label: "Known For", value: "Romantic Scenery and Walking Paths" }
        ],
        address: "Minnewater, 8000 Brugge, Belgium",
        openingHours: "Public outdoor areas generally accessible year-round",
        travelTip: "Enjoy a relaxing walk around the lake in the morning or evening, when the surroundings are especially peaceful."
    },
    {
        id: "bruges-beguinage",
        name: "Beguinage of Bruges",
        city: "Bruges",
        country: "Belgium",
        image: "images/bruges-beguinage.jpg",
        intro: "The Beguinage of Bruges is a peaceful historic complex featuring whitewashed houses, quiet gardens, and beautiful traditional architecture.",
        history: "Founded in the 13th century, the Beguinage was originally home to beguines, religious women who lived in a community without taking permanent monastic vows. Today, it remains an important cultural and spiritual landmark and forms part of the UNESCO-listed Flemish Beguinages.",
        facts: [
            { label: "Founded", value: "1245" },
            { label: "Type", value: "Historic Beguinage" },
            { label: "UNESCO", value: "Part of the Flemish Beguinages" }
        ],
        address: "Begijnhof 30, 8000 Brugge, Belgium",
        openingHours: "Courtyard visiting hours vary; check current access information",
        travelTip: "Walk quietly through the courtyard and respect the peaceful atmosphere of this historic residential and religious site."
    },

    {
        id: "petra-treasury",
        name: "The Treasury (Al-Khazneh)",
        city: "Petra",
        country: "Jordan",
        image: "images/petra-treasury.jpg",
        intro: "The Treasury, also known as Al-Khazneh, is Petra's most famous monument. Its spectacular facade, carved directly into rose-colored sandstone, welcomes visitors emerging from the narrow Siq canyon.",
        history: "The Treasury was carved by the Nabataeans around the first century AD. Despite its name, it was probably associated with funerary or ceremonial purposes rather than storing treasure. Its detailed architecture demonstrates the remarkable craftsmanship of the ancient Nabataean civilization.",
        facts: [
            { label: "Arabic Name", value: "Al-Khazneh" },
            { label: "Origin", value: "Around the 1st Century AD" },
            { label: "Type", value: "Rock-Cut Monument" }
        ],
        address: "Petra Archaeological Park, Wadi Musa, Jordan",
        openingHours: "Access follows Petra Archaeological Park visiting hours",
        travelTip: "Arrive early in the morning to enjoy the Treasury before the busiest visiting hours and admire the changing colors of the sandstone."
    },
    {
        id: "petra-siq",
        name: "The Siq",
        city: "Petra",
        country: "Jordan",
        image: "images/petra-siq.jpg",
        intro: "The Siq is a spectacular narrow gorge that serves as the main entrance to Petra. Towering sandstone cliffs create a dramatic pathway leading toward the famous Treasury.",
        history: "The Siq is a natural geological formation shaped by tectonic forces and erosion. The Nabataeans developed sophisticated water channels along its walls and used the passage as an important ceremonial and practical entrance to their city.",
        facts: [
            { label: "Length", value: "Approximately 1.2 Kilometers" },
            { label: "Type", value: "Natural Gorge" },
            { label: "Known For", value: "Entrance to the Treasury" }
        ],
        address: "The Siq, Petra Archaeological Park, Wadi Musa, Jordan",
        openingHours: "Access follows Petra Archaeological Park visiting hours",
        travelTip: "Walk slowly through the gorge and look for ancient water channels, carved details, and beautiful patterns in the sandstone walls."
    },
    {
        id: "petra-monastery",
        name: "The Monastery (Ad-Deir)",
        city: "Petra",
        country: "Jordan",
        image: "images/petra-monastery.jpg",
        intro: "The Monastery, known as Ad-Deir, is one of Petra's largest and most impressive rock-carved monuments. It stands high in the mountains and rewards visitors with magnificent desert scenery.",
        history: "The Monastery was constructed by the Nabataeans around the first century AD. Its original purpose was probably religious or ceremonial. The name 'Monastery' comes from later Christian associations with the site.",
        facts: [
            { label: "Arabic Name", value: "Ad-Deir" },
            { label: "Facade Height", value: "Approximately 45 Meters" },
            { label: "Access", value: "Mountain Hiking Trail" }
        ],
        address: "Ad-Deir, Petra Archaeological Park, Wadi Musa, Jordan",
        openingHours: "Access follows park hours; allow time for the return hike",
        travelTip: "Wear comfortable hiking shoes, carry drinking water, and allow plenty of time for the steep climb to the monument."
    },
    {
        id: "petra-royal-tombs",
        name: "Royal Tombs",
        city: "Petra",
        country: "Jordan",
        image: "images/petra-royal-tombs.jpg",
        intro: "The Royal Tombs are a spectacular group of monumental rock-cut structures overlooking Petra's ancient city center. Their enormous facades display the architectural skill of the Nabataeans.",
        history: "The tombs were carved into Petra's sandstone cliffs during the Nabataean period. Their grand appearance suggests connections with wealthy or important members of society, although the identities of those buried there are not always known.",
        facts: [
            { label: "Type", value: "Rock-Cut Tombs" },
            { label: "Famous Examples", value: "Urn, Silk, Corinthian and Palace Tombs" },
            { label: "Civilization", value: "Nabataean" }
        ],
        address: "Royal Tombs, Petra Archaeological Park, Wadi Musa, Jordan",
        openingHours: "Access follows Petra Archaeological Park visiting hours",
        travelTip: "Explore the tombs in the afternoon when the sunlight highlights the colorful sandstone and architectural details."
    },
    {
        id: "petra-great-temple",
        name: "Great Temple of Petra",
        city: "Petra",
        country: "Jordan",
        image: "images/petra-great-temple.jpg",
        intro: "The Great Temple of Petra is a remarkable archaeological complex featuring monumental staircases, columns, courtyards, and the remains of an impressive ancient structure.",
        history: "The complex was developed during the Nabataean period, beginning around the first century BC. Archaeological excavations have revealed a large and sophisticated building whose exact function remains debated, with religious and civic interpretations proposed.",
        facts: [
            { label: "Origin", value: "Nabataean Period" },
            { label: "Type", value: "Archaeological Complex" },
            { label: "Known For", value: "Columns and Monumental Architecture" }
        ],
        address: "Great Temple, Petra Archaeological Park, Wadi Musa, Jordan",
        openingHours: "Access follows Petra Archaeological Park visiting hours",
        travelTip: "Take time to explore the surviving columns and terraces while imagining how impressive the complex looked in ancient times."
    },
    {
        id: "petra-roman-theater",
        name: "Petra Roman Theater",
        city: "Petra",
        country: "Jordan",
        image: "images/petra-roman-theater.jpg",
        intro: "Petra Roman Theater is an extraordinary ancient amphitheater carved into sandstone rock. Its rows of seating reveal the city's importance as a major center of public life.",
        history: "The theater was originally carved during the Nabataean period, probably in the first century AD, and was later modified during Roman rule. Its design reflects classical architectural influences adapted to Petra's rocky landscape.",
        facts: [
            { label: "Type", value: "Rock-Cut Theater" },
            { label: "Origin", value: "Nabataean Period" },
            { label: "Capacity", value: "Approximately 4,000 Spectators" }
        ],
        address: "Petra Theater, Petra Archaeological Park, Wadi Musa, Jordan",
        openingHours: "Access follows Petra Archaeological Park visiting hours",
        travelTip: "Observe the theater from the main archaeological trail to appreciate how its seating was carved directly into the surrounding rock."
    },

    {
        id: "prague-charles-bridge",
        name: "Charles Bridge",
        city: "Prague",
        country: "Czech Republic",
        image: "images/prague-charles-bridge.jpg",
        intro: "Charles Bridge is one of Prague's most famous landmarks, connecting the historic Old Town with the Lesser Town across the Vltava River. Its beautiful stone arches and historic statues create an unforgettable medieval atmosphere.",
        history: "Construction of Charles Bridge began in 1357 under King Charles IV. The bridge replaced an earlier structure damaged by flooding and became an important connection between Prague's historic districts. Many of its famous statues were added during the Baroque period.",
        facts: [
            { label: "Construction Began", value: "1357" },
            { label: "Length", value: "Approximately 516 Meters" },
            { label: "River", value: "Vltava" }
        ],
        address: "Karlův most, 110 00 Praha 1, Czech Republic",
        openingHours: "Pedestrian access available 24 hours",
        travelTip: "Visit early in the morning to enjoy the bridge with fewer crowds and beautiful views of Prague Castle."
    },
    {
        id: "prague-castle",
        name: "Prague Castle",
        city: "Prague",
        country: "Czech Republic",
        image: "images/prague-castle.jpg",
        intro: "Prague Castle is a magnificent historic complex overlooking the city, featuring royal palaces, churches, courtyards, gardens, and spectacular views of Prague's skyline.",
        history: "Founded in the late ninth century, Prague Castle served as the residence of Bohemian rulers and later Czech presidents. Over the centuries, the complex expanded and developed architectural elements from several historical periods.",
        facts: [
            { label: "Founded", value: "9th Century" },
            { label: "Type", value: "Historic Castle Complex" },
            { label: "Known For", value: "Royal History and Architecture" }
        ],
        address: "Hradčany, 119 08 Praha 1, Czech Republic",
        openingHours: "Castle grounds and historic buildings have different visiting hours",
        travelTip: "Arrive early and allow several hours to explore the castle complex, including its courtyards and historic buildings."
    },
    {
        id: "prague-old-town-square",
        name: "Old Town Square",
        city: "Prague",
        country: "Czech Republic",
        image: "images/prague-old-town-square.jpg",
        intro: "Old Town Square is the vibrant historic heart of Prague, surrounded by colorful medieval buildings, beautiful churches, and some of the city's most famous architectural landmarks.",
        history: "The square developed as an important marketplace during the Middle Ages and became a center of commercial, political, and cultural life. It witnessed major events in Czech history and remains one of Prague's most visited public spaces.",
        facts: [
            { label: "Type", value: "Historic Public Square" },
            { label: "Location", value: "Prague Old Town" },
            { label: "Known For", value: "Medieval Architecture and Historic Landmarks" }
        ],
        address: "Staroměstské náměstí, 110 00 Praha 1, Czech Republic",
        openingHours: "Open 24 hours",
        travelTip: "Explore the square in the evening when the historic buildings are illuminated and the atmosphere becomes especially beautiful."
    },
    {
        id: "prague-astronomical-clock",
        name: "Prague Astronomical Clock",
        city: "Prague",
        country: "Czech Republic",
        image: "images/prague-astronomical-clock.jpg",
        intro: "The Prague Astronomical Clock, also known as the Orloj, is a remarkable medieval clock mounted on the Old Town Hall. It displays astronomical information and attracts visitors with its famous moving figures.",
        history: "The oldest parts of the clock date to 1410, making it one of the world's oldest functioning astronomical clocks. Over the centuries, additional mechanisms, decorations, and figures were added.",
        facts: [
            { label: "Installed", value: "1410" },
            { label: "Local Name", value: "Orloj" },
            { label: "Type", value: "Medieval Astronomical Clock" }
        ],
        address: "Staroměstské náměstí 1, 110 00 Praha 1, Czech Republic",
        openingHours: "Exterior visible from the square; tower visiting hours vary",
        travelTip: "Watch the clock's hourly display and take time to admire the intricate astronomical dial."
    },
    {
        id: "prague-st-vitus-cathedral",
        name: "St. Vitus Cathedral",
        city: "Prague",
        country: "Czech Republic",
        image: "images/prague-st-vitus-cathedral.jpg",
        intro: "St. Vitus Cathedral is a breathtaking Gothic cathedral located within Prague Castle. Its soaring towers, elaborate stone carvings, and magnificent stained-glass windows make it one of the city's most impressive landmarks.",
        history: "Construction of the present Gothic cathedral began in 1344 and continued across several centuries before its completion in 1929. The cathedral has played an important role in Czech royal and religious history.",
        facts: [
            { label: "Construction Began", value: "1344" },
            { label: "Completed", value: "1929" },
            { label: "Architectural Style", value: "Gothic" }
        ],
        address: "III. nádvoří 48/2, 119 01 Praha 1, Czech Republic",
        openingHours: "Visiting hours vary; religious services may affect access",
        travelTip: "Look closely at the stained-glass windows and detailed Gothic architecture inside the cathedral."
    },
    {
        id: "prague-dancing-house",
        name: "Dancing House",
        city: "Prague",
        country: "Czech Republic",
        image: "images/prague-dancing-house.jpg",
        intro: "The Dancing House is one of Prague's most unusual modern landmarks, featuring curved glass and concrete structures that resemble two dancers moving together.",
        history: "Designed by architects Vlado Milunić and Frank Gehry, the Dancing House was completed in 1996. Its unconventional design created a striking contrast with Prague's traditional architecture and became a symbol of the city's modern creative spirit.",
        facts: [
            { label: "Completed", value: "1996" },
            { label: "Architects", value: "Vlado Milunić and Frank Gehry" },
            { label: "Style", value: "Deconstructivist Architecture" }
        ],
        address: "Jiráskovo náměstí 1981/6, 120 00 Praha 2, Czech Republic",
        openingHours: "Exterior visible anytime; interior venues have separate hours",
        travelTip: "Photograph the building from across the street to capture its unusual curved design."
    },

    {
        id: "edinburgh-castle",
        name: "Edinburgh Castle",
        city: "Edinburgh",
        country: "United Kingdom",
        image: "images/edinburgh-castle.jpg",
        intro: "Edinburgh Castle is one of Scotland's most iconic landmarks, standing proudly on Castle Rock above the historic city. Its impressive walls, royal buildings, and spectacular views make it a must-visit destination.",
        history: "Castle Rock has been occupied for many centuries, and Edinburgh Castle developed into one of Scotland's most important royal fortresses. It served as a royal residence, military stronghold, and center of Scottish history. Today, the castle houses the Honours of Scotland and other important historic treasures.",
        facts: [
            { label: "Location", value: "Castle Rock" },
            { label: "Type", value: "Historic Fortress" },
            { label: "Known For", value: "Scottish Crown Jewels and Royal History" }
        ],
        address: "Castlehill, Edinburgh EH1 2NG, United Kingdom",
        openingHours: "Opening hours vary by season; check the official castle website",
        travelTip: "Book tickets in advance and arrive early to explore the historic buildings and enjoy panoramic views over Edinburgh."
    },
    {
        id: "edinburgh-royal-mile",
        name: "Royal Mile",
        city: "Edinburgh",
        country: "United Kingdom",
        image: "images/edinburgh-royal-mile.jpg",
        intro: "The Royal Mile is the historic heart of Edinburgh's Old Town, stretching between Edinburgh Castle and the Palace of Holyroodhouse. Its cobbled streets, narrow closes, and ancient buildings create a remarkable medieval atmosphere.",
        history: "The Royal Mile developed as an important route through Edinburgh's medieval Old Town. Over the centuries, it became a center of trade, government, and daily life. Today, it remains one of the city's most famous historic streets.",
        facts: [
            { label: "Length", value: "Approximately One Scots Mile" },
            { label: "District", value: "Old Town" },
            { label: "Connects", value: "Edinburgh Castle and Holyroodhouse" }
        ],
        address: "Royal Mile, Edinburgh EH1, United Kingdom",
        openingHours: "Public street accessible 24 hours",
        travelTip: "Explore the narrow historic closes branching off the main street to discover quieter corners of Edinburgh's Old Town."
    },
    {
        id: "edinburgh-arthurs-seat",
        name: "Arthur's Seat",
        city: "Edinburgh",
        country: "United Kingdom",
        image: "images/edinburgh-arthurs-seat.jpg",
        intro: "Arthur's Seat is a spectacular ancient volcanic hill rising above Edinburgh within Holyrood Park. Its rugged landscape and sweeping views make it one of the city's most memorable natural attractions.",
        history: "Arthur's Seat forms part of the remains of an ancient volcanic system shaped by geological activity and erosion over millions of years. The surrounding landscape also contains evidence of prehistoric human activity and has long been associated with local legends.",
        facts: [
            { label: "Height", value: "Approximately 251 Meters" },
            { label: "Origin", value: "Ancient Volcanic System" },
            { label: "Location", value: "Holyrood Park" }
        ],
        address: "Holyrood Park, Edinburgh EH8 8AZ, United Kingdom",
        openingHours: "Access may be affected by park closures, weather, or safety restrictions",
        travelTip: "Wear sturdy shoes, bring water, and choose a clear day for the best panoramic views. Avoid exposed routes during strong winds."
    },
    {
        id: "edinburgh-holyrood-palace",
        name: "Palace of Holyroodhouse",
        city: "Edinburgh",
        country: "United Kingdom",
        image: "images/edinburgh-holyrood-palace.jpg",
        intro: "The Palace of Holyroodhouse is the monarch's official residence in Scotland, located at the end of Edinburgh's Royal Mile. Its elegant royal apartments, beautiful architecture, and historic rooms reveal centuries of Scottish royal life.",
        history: "The palace developed beside Holyrood Abbey, which was founded in the twelfth century. It became an important royal residence and is particularly associated with Mary, Queen of Scots, who lived there during the sixteenth century. The palace continues to be used for official royal occasions.",
        facts: [
            { label: "Type", value: "Royal Palace" },
            { label: "Location", value: "End of the Royal Mile" },
            { label: "Historic Figure", value: "Mary, Queen of Scots" }
        ],
        address: "Canongate, Edinburgh EH8 8DX, United Kingdom",
        openingHours: "Visiting days and hours vary; royal events may affect access",
        travelTip: "Check availability before visiting, as the palace sometimes closes to the public during official royal engagements."
    },
    {
        id: "edinburgh-calton-hill",
        name: "Calton Hill",
        city: "Edinburgh",
        country: "United Kingdom",
        image: "images/edinburgh-calton-hill.jpg",
        intro: "Calton Hill is one of Edinburgh's most famous viewpoints, offering spectacular views of the city, Arthur's Seat, and the surrounding landscape. Its historic monuments create a distinctive skyline.",
        history: "Calton Hill became an important location for public monuments during the eighteenth and nineteenth centuries. Its landmarks include the National Monument of Scotland, the Nelson Monument, and the City Observatory, reflecting Edinburgh's cultural and scientific history.",
        facts: [
            { label: "Type", value: "Historic Hill and Viewpoint" },
            { label: "Famous Landmark", value: "National Monument of Scotland" },
            { label: "Known For", value: "Panoramic City Views" }
        ],
        address: "Calton Hill, Edinburgh EH7 5AA, United Kingdom",
        openingHours: "Public hill generally accessible at all hours; individual monuments have separate hours",
        travelTip: "Visit around sunset for beautiful views of Edinburgh Castle, the Old Town, and the city's historic skyline."
    },
    {
        id: "edinburgh-victoria-street",
        name: "Victoria Street",
        city: "Edinburgh",
        country: "United Kingdom",
        image: "images/edinburgh-victoria-street.jpg",
        intro: "Victoria Street is one of Edinburgh's most picturesque streets, famous for its colorful shopfronts, elegant curved layout, and charming historic architecture in the heart of the Old Town.",
        history: "Victoria Street was built during the nineteenth century as part of improvements to Edinburgh's Old Town. Designed by architect Thomas Hamilton, it created a new connection between George IV Bridge and the Grassmarket. Today, its distinctive appearance makes it a favorite destination for visitors and photographers.",
        facts: [
            { label: "Built", value: "19th Century" },
            { label: "Architect", value: "Thomas Hamilton" },
            { label: "Known For", value: "Colorful Shopfronts and Curved Street" }
        ],
        address: "Victoria Street, Edinburgh EH1, United Kingdom",
        openingHours: "Public street accessible 24 hours; shop hours vary",
        travelTip: "Walk down toward the Grassmarket and photograph the colorful buildings from different angles to capture the street's famous curve."
    },

    {
        id: "hong-kong-victoria-peak",
        name: "Victoria Peak",
        city: "Hong Kong",
        country: "China",
        image: "images/hong-kong-victoria-peak.jpg",
        intro: "Victoria Peak is one of Hong Kong's most famous attractions, offering breathtaking views of the city's extraordinary skyline, Victoria Harbour, and surrounding green mountains. It is especially spectacular when the skyscrapers begin to glow after sunset.",
        history: "Victoria Peak became a prestigious residential area during the nineteenth century, when its cooler climate attracted wealthy residents. The Peak Tram began operating in 1888, making the hillside more accessible. Today, the Peak is one of Hong Kong's most popular sightseeing destinations.",
        facts: [
            { label: "Also Known As", value: "The Peak" },
            { label: "Highest Point", value: "Approximately 552 Meters" },
            { label: "Famous Transport", value: "Peak Tram" }
        ],
        address: "Victoria Peak, Hong Kong Island, Hong Kong",
        openingHours: "Outdoor viewpoints and paid observation facilities have different access hours",
        travelTip: "Visit shortly before sunset to experience the skyline in daylight and then watch the skyscrapers illuminate the harbour at night."
    },
    {
        id: "hong-kong-victoria-harbour",
        name: "Victoria Harbour",
        city: "Hong Kong",
        country: "China",
        image: "images/hong-kong-victoria-harbour.jpg",
        intro: "Victoria Harbour is the spectacular natural harbour separating Hong Kong Island from Kowloon. Surrounded by towering skyscrapers and illuminated waterfronts, it creates one of the world's most recognizable urban landscapes.",
        history: "Victoria Harbour played a central role in Hong Kong's development as an international trading port. Its deep waters and strategic location supported maritime commerce and helped transform Hong Kong into a major global financial and transportation center.",
        facts: [
            { label: "Type", value: "Natural Harbour" },
            { label: "Location", value: "Between Hong Kong Island and Kowloon" },
            { label: "Known For", value: "Skyline and Maritime History" }
        ],
        address: "Victoria Harbour, Hong Kong",
        openingHours: "Harbour views available at all hours from public waterfront areas",
        travelTip: "Explore the Tsim Sha Tsui waterfront in the evening for stunning photographs of Hong Kong Island's illuminated skyline."
    },
    {
        id: "hong-kong-tian-tan-buddha",
        name: "Tian Tan Buddha",
        city: "Hong Kong",
        country: "China",
        image: "images/hong-kong-tian-tan-buddha.jpg",
        intro: "Tian Tan Buddha, commonly known as the Big Buddha, is a magnificent bronze statue standing high above the mountains of Lantau Island. It is one of Hong Kong's most important cultural and spiritual landmarks.",
        history: "Construction of the Tian Tan Buddha began in the late twentieth century, and the statue was officially inaugurated in 1993. Located near Po Lin Monastery, it symbolizes the relationship between humanity, nature, and Buddhist spiritual teachings.",
        facts: [
            { label: "Completed", value: "1993" },
            { label: "Height", value: "Approximately 34 Meters" },
            { label: "Location", value: "Lantau Island" }
        ],
        address: "Ngong Ping, Lantau Island, Hong Kong",
        openingHours: "Visiting hours vary; check official information before travelling",
        travelTip: "Take the Ngong Ping cable car for spectacular mountain views, and prepare for the staircase leading to the statue."
    },
    {
        id: "hong-kong-star-ferry",
        name: "Star Ferry",
        city: "Hong Kong",
        country: "China",
        image: "images/hong-kong-star-ferry.jpg",
        intro: "The Star Ferry is one of Hong Kong's most beloved historic experiences. Its green-and-white ferries cross Victoria Harbour, giving passengers magnificent views of skyscrapers, waterfront landmarks, and busy maritime traffic.",
        history: "Passenger ferry services across Victoria Harbour date back to the nineteenth century. The Star Ferry company adopted its famous name in 1898 and became an important part of Hong Kong's transportation history. Despite modern tunnels and rail connections, the ferries remain a popular way to experience the harbour.",
        facts: [
            { label: "Company Name Adopted", value: "1898" },
            { label: "Type", value: "Passenger Ferry Service" },
            { label: "Famous Route", value: "Tsim Sha Tsui to Central" }
        ],
        address: "Star Ferry Pier, Tsim Sha Tsui, Kowloon, Hong Kong",
        openingHours: "Ferry services operate on scheduled routes; timetables vary",
        travelTip: "Take a ferry near sunset to enjoy both the beautiful harbour scenery and the illuminated city skyline."
    },
    {
        id: "hong-kong-temple-street",
        name: "Temple Street Night Market",
        city: "Hong Kong",
        country: "China",
        image: "images/hong-kong-temple-street.jpg",
        intro: "Temple Street Night Market is a lively destination in Kowloon, famous for its colorful market stalls, street food, glowing signs, and energetic atmosphere. It offers visitors a memorable glimpse into Hong Kong's street culture.",
        history: "Temple Street developed into a popular street market during the twentieth century. Named after the nearby Tin Hau Temple, the area became known for evening shopping, food stalls, and traditional street entertainment.",
        facts: [
            { label: "Location", value: "Jordan and Yau Ma Tei, Kowloon" },
            { label: "Type", value: "Street Market" },
            { label: "Known For", value: "Nightlife, Shopping and Street Food" }
        ],
        address: "Temple Street, Jordan, Kowloon, Hong Kong",
        openingHours: "Market activity is mainly in the evening; individual stall hours vary",
        travelTip: "Visit after sunset to experience the lively atmosphere, try local street food, and explore the surrounding streets."
    },
    {
        id: "hong-kong-avenue-of-stars",
        name: "Avenue of Stars",
        city: "Hong Kong",
        country: "China",
        image: "images/hong-kong-avenue-of-stars.jpg",
        intro: "The Avenue of Stars is a beautiful waterfront promenade in Tsim Sha Tsui celebrating the achievements of Hong Kong's film industry. Visitors can enjoy movie-themed displays alongside spectacular views of Victoria Harbour.",
        history: "The Avenue of Stars opened in 2004 to recognize important figures in Hong Kong cinema. Inspired by Hollywood's Walk of Fame, it features tributes to actors, directors, and filmmakers. The promenade reopened in 2019 following a major renovation.",
        facts: [
            { label: "Opened", value: "2004" },
            { label: "Renovated Promenade Reopened", value: "2019" },
            { label: "Location", value: "Tsim Sha Tsui Waterfront" }
        ],
        address: "Avenue of Stars, Tsim Sha Tsui, Kowloon, Hong Kong",
        openingHours: "Public promenade generally accessible 24 hours",
        travelTip: "Walk along the promenade in the evening to admire the harbour skyline and discover tributes to famous Hong Kong film stars."
    },

    {
        id: "mexico-city-bellas-artes",
        name: "Palacio de Bellas Artes",
        city: "Mexico City",
        country: "Mexico",
        image: "images/mexico-city-bellas-artes.jpg",
        intro: "Palacio de Bellas Artes is one of Mexico City's most magnificent cultural landmarks. Its elegant marble exterior, colorful domed roof, and beautiful interior make it an extraordinary destination for visitors interested in art, architecture, and Mexican culture.",
        history: "Construction of Palacio de Bellas Artes began in 1904 during the presidency of Porfirio Díaz. The project experienced delays caused by political changes, engineering difficulties, and the Mexican Revolution. The building was finally inaugurated in 1934 and became an important center for music, theater, dance, and visual arts.",
        facts: [
            { label: "Opened", value: "1934" },
            { label: "Type", value: "Cultural Palace" },
            { label: "Known For", value: "Architecture, Murals and Performances" }
        ],
        address: "Av. Juárez S/N, Centro Histórico, Cuauhtémoc, Mexico City, Mexico",
        openingHours: "Museum and performance schedules vary; check official information",
        travelTip: "Admire the palace from the nearby Alameda Central park and explore its famous murals if the museum is open."
    },
    {
        id: "mexico-city-zocalo",
        name: "Zócalo",
        city: "Mexico City",
        country: "Mexico",
        image: "images/mexico-city-zocalo.jpg",
        intro: "Zócalo, officially known as Plaza de la Constitución, is the historic central square of Mexico City. Surrounded by monumental architecture, it is one of the country's most important public spaces.",
        history: "The square occupies an area that formed part of the ceremonial and political center of the Aztec capital, Tenochtitlan. After the Spanish conquest in the sixteenth century, it became the main square of colonial Mexico City. Today, it remains a major gathering place for cultural celebrations, public ceremonies, and national events.",
        facts: [
            { label: "Official Name", value: "Plaza de la Constitución" },
            { label: "Type", value: "Historic Public Square" },
            { label: "Known For", value: "National Celebrations and Historic Architecture" }
        ],
        address: "Plaza de la Constitución, Centro Histórico, Mexico City, Mexico",
        openingHours: "Public square generally accessible at all hours; events may restrict access",
        travelTip: "Visit the square in the morning and explore the surrounding historic streets, including the impressive Metropolitan Cathedral."
    },
    {
        id: "mexico-city-chapultepec-castle",
        name: "Chapultepec Castle",
        city: "Mexico City",
        country: "Mexico",
        image: "images/mexico-city-chapultepec-castle.jpg",
        intro: "Chapultepec Castle is a magnificent historic landmark standing on a hill above Chapultepec Park. Its elegant interiors, beautiful terraces, and spectacular views reveal an important chapter of Mexico's history.",
        history: "Construction of the castle began in the late eighteenth century. During the nineteenth century, it served several purposes, including as a military academy and an imperial residence for Emperor Maximilian I and Empress Carlota. It later became a presidential residence and now houses the National Museum of History.",
        facts: [
            { label: "Construction Began", value: "1785" },
            { label: "Location", value: "Chapultepec Hill" },
            { label: "Current Use", value: "National Museum of History" }
        ],
        address: "Bosque de Chapultepec I Sección, Miguel Hidalgo, Mexico City, Mexico",
        openingHours: "Museum opening hours and closing days vary; check official information",
        travelTip: "Wear comfortable shoes for the uphill walk and allow time to enjoy the castle's terraces, historic rooms, and gardens."
    },
    {
        id: "mexico-city-templo-mayor",
        name: "Templo Mayor",
        city: "Mexico City",
        country: "Mexico",
        image: "images/mexico-city-templo-mayor.jpg",
        intro: "Templo Mayor is one of Mexico City's most extraordinary archaeological sites. Located in the historic center, it preserves the remains of the principal temple of Tenochtitlan, the former capital of the Aztec Empire.",
        history: "Templo Mayor was the central religious structure of Tenochtitlan and was dedicated primarily to the deities Huitzilopochtli and Tlaloc. The temple was expanded several times before the Spanish conquest in 1521. Major archaeological excavations began in the late 1970s after the discovery of an important carved stone monument.",
        facts: [
            { label: "Civilization", value: "Aztec (Mexica)" },
            { label: "Ancient City", value: "Tenochtitlan" },
            { label: "Type", value: "Archaeological Site and Museum" }
        ],
        address: "Seminario 8, Centro Histórico, Cuauhtémoc, Mexico City, Mexico",
        openingHours: "Museum and archaeological site visiting hours vary",
        travelTip: "Visit the archaeological site and its museum together to understand how the ancient Aztec capital existed beneath modern Mexico City."
    },
    {
        id: "mexico-city-angel-independence",
        name: "Angel of Independence",
        city: "Mexico City",
        country: "Mexico",
        image: "images/mexico-city-angel-independence.jpg",
        intro: "The Angel of Independence is one of Mexico City's most recognizable monuments. Its golden winged figure rises above a tall column on Paseo de la Reforma, symbolizing victory and the country's independence.",
        history: "The monument was inaugurated in 1910 during celebrations marking the centenary of the beginning of Mexico's War of Independence. Designed by architect Antonio Rivas Mercado, it honors important figures of the independence movement and has become a national symbol.",
        facts: [
            { label: "Inaugurated", value: "1910" },
            { label: "Architect", value: "Antonio Rivas Mercado" },
            { label: "Symbol", value: "Mexican Independence" }
        ],
        address: "Paseo de la Reforma, Colonia Juárez, Cuauhtémoc, Mexico City, Mexico",
        openingHours: "Exterior visible from public areas; monument access may be restricted",
        travelTip: "Photograph the monument from a safe pedestrian area along Paseo de la Reforma, especially when the golden statue catches the sunlight."
    },
    {
        id: "mexico-city-frida-kahlo-museum",
        name: "Frida Kahlo Museum",
        city: "Mexico City",
        country: "Mexico",
        image: "images/mexico-city-frida-kahlo-museum.jpg",
        intro: "The Frida Kahlo Museum, also known as Casa Azul or the Blue House, is one of Mexico City's most beloved cultural destinations. Its vivid blue walls, beautiful courtyard, and personal collections offer a fascinating glimpse into the life of the celebrated Mexican artist.",
        history: "Frida Kahlo was born in this house in 1907 and spent significant parts of her life there with artist Diego Rivera. After her death in 1954, the property was preserved as a museum and opened to the public in 1958. Today, visitors can explore rooms containing personal belongings, artworks, photographs, and objects connected to her life.",
        facts: [
            { label: "Opened as Museum", value: "1958" },
            { label: "Also Known As", value: "Casa Azul" },
            { label: "Location", value: "Coyoacán" }
        ],
        address: "Londres 247, Del Carmen, Coyoacán, Mexico City, Mexico",
        openingHours: "Timed admission and visiting hours vary; advance booking is recommended",
        travelTip: "Reserve your ticket in advance and spend time exploring the colorful streets and cafés of the surrounding Coyoacán neighborhood."
    },

    {
        id: "marrakech-jemaa-el-fnaa",
        name: "Jemaa el-Fnaa",
        city: "Marrakech",
        country: "Morocco",
        image: "images/marrakech-jemaa-el-fnaa.jpg",
        intro: "Jemaa el-Fnaa is the lively cultural heart of Marrakech, where traditional performers, food stalls, market traders, and visitors gather in one of Morocco's most famous public squares. Its atmosphere changes throughout the day and becomes especially energetic after sunset.",
        history: "Jemaa el-Fnaa has been an important gathering place for centuries, developing alongside Marrakech's historic Medina. The square is celebrated for its living traditions of storytelling, music, performance, and popular culture. Its cultural space was recognized by UNESCO as part of humanity's intangible cultural heritage.",
        facts: [
            { label: "Type", value: "Historic Public Square" },
            { label: "Location", value: "Marrakech Medina" },
            { label: "Known For", value: "Street Performers and Traditional Markets" }
        ],
        address: "Jemaa el-Fnaa, Medina, Marrakech, Morocco",
        openingHours: "Public square generally accessible at all hours; market activity varies",
        travelTip: "Visit in the late afternoon and stay until evening to experience the square's changing atmosphere. Ask permission before photographing performers."
    },
    {
        id: "marrakech-bahia-palace",
        name: "Bahia Palace",
        city: "Marrakech",
        country: "Morocco",
        image: "images/marrakech-bahia-palace.jpg",
        intro: "Bahia Palace is one of Marrakech's most beautiful historic landmarks, featuring elegant courtyards, richly decorated rooms, peaceful gardens, and outstanding examples of traditional Moroccan craftsmanship.",
        history: "Bahia Palace was developed during the nineteenth century, beginning under Si Moussa and later expanded by his son Ba Ahmed, an influential grand vizier. Its architecture reflects the wealth and artistic traditions of Morocco during that period.",
        facts: [
            { label: "Built", value: "19th Century" },
            { label: "Type", value: "Historic Palace" },
            { label: "Known For", value: "Courtyards, Tilework and Gardens" }
        ],
        address: "Rue Riad Zitoun el Jdid, Marrakech, Morocco",
        openingHours: "Visiting hours may vary; check current official information",
        travelTip: "Explore the palace's decorated ceilings and mosaic courtyards, and visit earlier in the day to avoid the busiest periods."
    },
    {
        id: "marrakech-majorelle-garden",
        name: "Majorelle Garden",
        city: "Marrakech",
        country: "Morocco",
        image: "images/marrakech-majorelle-garden.jpg",
        intro: "Majorelle Garden is a stunning botanical garden in Marrakech, famous for its vibrant cobalt-blue buildings, exotic plants, shaded pathways, and peaceful atmosphere. It is one of the city's most recognizable artistic landmarks.",
        history: "French painter Jacques Majorelle began developing the garden in the 1920s. Its distinctive blue architecture and botanical collections became internationally famous. In 1980, fashion designer Yves Saint Laurent and Pierre Bergé purchased the property and helped preserve the garden.",
        facts: [
            { label: "Founder", value: "Jacques Majorelle" },
            { label: "Development Began", value: "1920s" },
            { label: "Famous Color", value: "Majorelle Blue" }
        ],
        address: "Rue Yves Saint Laurent, Marrakech, Morocco",
        openingHours: "Timed entry and opening hours vary; advance booking is recommended",
        travelTip: "Book your ticket in advance and take time to admire the striking contrast between the blue buildings and green tropical plants."
    },
    {
        id: "marrakech-koutoubia-mosque",
        name: "Koutoubia Mosque",
        city: "Marrakech",
        country: "Morocco",
        image: "images/marrakech-koutoubia-mosque.jpg",
        intro: "Koutoubia Mosque is one of Marrakech's most recognizable landmarks. Its magnificent minaret rises above the city and represents a remarkable example of historic Almohad architecture.",
        history: "The present Koutoubia Mosque was constructed during the twelfth century under the Almohad dynasty. Its impressive minaret influenced the design of other famous towers, including the Giralda in Seville and the Hassan Tower in Rabat.",
        facts: [
            { label: "Built", value: "12th Century" },
            { label: "Architectural Style", value: "Almohad" },
            { label: "Minaret Height", value: "Approximately 77 Meters" }
        ],
        address: "Avenue Mohammed V, Marrakech, Morocco",
        openingHours: "Exterior visible from public areas; mosque interior is not generally open to non-Muslim visitors",
        travelTip: "Admire the minaret from the surrounding gardens, especially near sunset when the warm light highlights its historic stonework."
    },
    {
        id: "marrakech-saadian-tombs",
        name: "Saadian Tombs",
        city: "Marrakech",
        country: "Morocco",
        image: "images/marrakech-saadian-tombs.jpg",
        intro: "The Saadian Tombs are a remarkable historic burial complex in Marrakech, celebrated for their richly decorated chambers, beautiful marble columns, and extraordinary Moroccan craftsmanship.",
        history: "The tombs are associated with the Saadian dynasty, particularly the sixteenth-century reign of Sultan Ahmad al-Mansur. The burial complex was later enclosed and became less accessible, before attracting renewed attention in the early twentieth century.",
        facts: [
            { label: "Dynasty", value: "Saadian" },
            { label: "Main Period", value: "16th Century" },
            { label: "Known For", value: "Royal Tombs and Ornate Decoration" }
        ],
        address: "Rue de la Kasbah, Marrakech, Morocco",
        openingHours: "Visitor opening hours vary; check current information",
        travelTip: "Look closely at the detailed ceilings, carved plasterwork, and marble columns in the historic burial chambers."
    },
    {
        id: "marrakech-ben-youssef-madrasa",
        name: "Ben Youssef Madrasa",
        city: "Marrakech",
        country: "Morocco",
        image: "images/marrakech-ben-youssef-madrasa.jpg",
        intro: "Ben Youssef Madrasa is one of Marrakech's most impressive historic buildings, featuring a spectacular central courtyard decorated with intricate mosaics, carved cedarwood, and traditional Islamic geometric patterns.",
        history: "The madrasa became an important center of Islamic education in Marrakech. Its celebrated surviving building dates mainly to the sixteenth century, when it was rebuilt under the Saadian dynasty. For generations, students studied religious and other subjects within its walls.",
        facts: [
            { label: "Main Building", value: "16th Century" },
            { label: "Type", value: "Historic Islamic School" },
            { label: "Known For", value: "Zellige Tiles and Carved Cedarwood" }
        ],
        address: "Rue Assouel, Medina, Marrakech, Morocco",
        openingHours: "Visiting hours vary; check current official information",
        travelTip: "Spend time in the central courtyard and admire the geometric patterns, carved details, and beautiful symmetry of the architecture."
    },

    {
        id: "los-angeles-griffith-observatory",
        name: "Griffith Observatory",
        city: "Los Angeles",
        country: "USA",
        image: "images/los-angeles-griffith-observatory.jpg",
        intro: "Griffith Observatory is one of Los Angeles' most beloved landmarks, standing high above the city in Griffith Park. Visitors come to explore astronomy, admire the famous Hollywood Sign, and enjoy breathtaking views of the Los Angeles skyline.",
        history: "Griffith Observatory opened in 1935 following a donation from Griffith J. Griffith, who wanted astronomy to be accessible to the public. Over the decades, it became an important center for science education and one of the city's most recognizable cultural landmarks.",
        facts: [
            { label: "Opened", value: "1935" },
            { label: "Location", value: "Griffith Park" },
            { label: "Known For", value: "Astronomy and City Views" }
        ],
        address: "2800 E Observatory Rd, Los Angeles, CA 90027, USA",
        openingHours: "Opening hours vary; check the official observatory website",
        travelTip: "Visit in the late afternoon to explore the exhibits and enjoy spectacular views of Los Angeles as the city lights begin to appear."
    },
    {
        id: "los-angeles-hollywood-sign",
        name: "Hollywood Sign",
        city: "Los Angeles",
        country: "USA",
        image: "images/los-angeles-hollywood-sign.jpg",
        intro: "The Hollywood Sign is one of the most recognizable landmarks in the world. Its enormous white letters stand above Los Angeles in the Hollywood Hills, representing the history, creativity, and global influence of the entertainment industry.",
        history: "The sign was originally erected in 1923 as an advertisement for a real estate development called Hollywoodland. Over time, it became a symbol of Hollywood and the American film industry. The original structure was replaced with a more durable version in 1978.",
        facts: [
            { label: "First Installed", value: "1923" },
            { label: "Original Name", value: "Hollywoodland" },
            { label: "Current Sign Installed", value: "1978" }
        ],
        address: "Mount Lee, Hollywood Hills, Los Angeles, CA, USA",
        openingHours: "Visible from public viewpoints; access to the sign itself is restricted",
        travelTip: "Enjoy views of the sign from Griffith Observatory or designated hiking trails. Stay on official paths and respect restricted areas."
    },
    {
        id: "los-angeles-santa-monica-pier",
        name: "Santa Monica Pier",
        city: "Los Angeles",
        country: "USA",
        image: "images/los-angeles-santa-monica-pier.jpg",
        intro: "Santa Monica Pier is a famous Southern California destination overlooking the Pacific Ocean. Located in the neighboring city of Santa Monica, it features a colorful amusement park, oceanfront attractions, and unforgettable coastal sunsets.",
        history: "Santa Monica Municipal Pier opened in 1909, originally serving public infrastructure needs. A second pier was added in 1916 for entertainment, helping establish the area as a popular seaside destination. Today, the pier remains an iconic landmark of the greater Los Angeles region.",
        facts: [
            { label: "Opened", value: "1909" },
            { label: "Location", value: "Santa Monica, California" },
            { label: "Known For", value: "Pacific Park and Ocean Views" }
        ],
        address: "200 Santa Monica Pier, Santa Monica, CA 90401, USA",
        openingHours: "Pier access and amusement park operating hours vary",
        travelTip: "Visit around sunset to photograph the famous Ferris wheel against the Pacific Ocean and enjoy the lively beachfront atmosphere."
    },
    {
        id: "los-angeles-getty-center",
        name: "Getty Center",
        city: "Los Angeles",
        country: "USA",
        image: "images/los-angeles-getty-center.jpg",
        intro: "The Getty Center is one of Los Angeles' most impressive cultural destinations, combining outstanding art collections, elegant modern architecture, landscaped gardens, and spectacular views of the surrounding city.",
        history: "The Getty Center opened in 1997 and was designed by architect Richard Meier. Developed as part of the J. Paul Getty Trust, the complex houses major art collections and supports research, conservation, and educational programs.",
        facts: [
            { label: "Opened", value: "1997" },
            { label: "Architect", value: "Richard Meier" },
            { label: "Type", value: "Art Museum and Cultural Complex" }
        ],
        address: "1200 Getty Center Dr, Los Angeles, CA 90049, USA",
        openingHours: "Museum hours vary; check official visiting information",
        travelTip: "Allow time to explore the Central Garden, enjoy the architecture, and admire the panoramic views from the museum terraces."
    },
    {
        id: "los-angeles-walk-of-fame",
        name: "Hollywood Walk of Fame",
        city: "Los Angeles",
        country: "USA",
        image: "images/los-angeles-walk-of-fame.jpg",
        intro: "The Hollywood Walk of Fame is one of Los Angeles' most famous attractions. Its sidewalks feature thousands of terrazzo-and-brass stars celebrating notable achievements in film, television, music, radio, and live performance.",
        history: "The Hollywood Walk of Fame was developed during the 1950s to honor influential members of the entertainment industry. The first permanent stars were installed in 1960, and the attraction has continued to grow as new honorees are recognized.",
        facts: [
            { label: "First Permanent Stars", value: "1960" },
            { label: "Location", value: "Hollywood Boulevard and Vine Street" },
            { label: "Type", value: "Entertainment Landmark" }
        ],
        address: "Hollywood Blvd and Vine St, Los Angeles, CA 90028, USA",
        openingHours: "Public sidewalks generally accessible 24 hours",
        travelTip: "Look up the location of your favorite entertainer's star before visiting, as the Walk of Fame extends across several city blocks."
    },
    {
        id: "los-angeles-disney-concert-hall",
        name: "Walt Disney Concert Hall",
        city: "Los Angeles",
        country: "USA",
        image: "images/los-angeles-disney-concert-hall.jpg",
        intro: "Walt Disney Concert Hall is one of Los Angeles' most extraordinary architectural landmarks. Its flowing stainless-steel exterior and exceptional performance spaces make it a symbol of the city's creative spirit.",
        history: "Designed by architect Frank Gehry, Walt Disney Concert Hall opened in 2003. The project was made possible through significant support from the Disney family and became the home of the Los Angeles Philharmonic. Its innovative design is celebrated around the world.",
        facts: [
            { label: "Opened", value: "2003" },
            { label: "Architect", value: "Frank Gehry" },
            { label: "Home Orchestra", value: "Los Angeles Philharmonic" }
        ],
        address: "111 S Grand Ave, Los Angeles, CA 90012, USA",
        openingHours: "Concert, tour, and public access schedules vary",
        travelTip: "Admire the building's sculptural exterior from different angles and check the performance calendar if you want to experience its famous acoustics."
    },

    {
        id: "odesa-opera-theatre",
        name: "Odesa National Academic Opera and Ballet Theatre",
        city: "Odesa",
        country: "Ukraine",
        image: "images/odesa-national-academic-opera-and-ballet-theatre.jpg",
        intro: "The Odesa Opera and Ballet Theatre is one of Ukraine's most beautiful cultural landmarks. Famous for its magnificent architecture, richly decorated interiors, and artistic traditions, the theatre stands as a symbol of Odesa's cultural heritage.",
        history: "The present theatre building opened in 1887 after an earlier theatre was destroyed by fire. Designed by Viennese architects Ferdinand Fellner and Hermann Helmer, it became an important center for opera, ballet, and musical performances in the Black Sea region.",
        facts: [
            { label: "Opened", value: "1887" },
            { label: "Architects", value: "Fellner and Helmer" },
            { label: "Known For", value: "Opera, Ballet and Architecture" }
        ],
        address: "Chaikovskoho Lane 1, Odesa, Ukraine",
        openingHours: "Performance and visiting schedules vary; check official announcements and current safety restrictions",
        travelTip: "Admire the theatre's magnificent exterior and architectural details. Check current safety guidance before planning any visit."
    },
    {
        id: "odesa-potemkin-stairs",
        name: "Potemkin Stairs",
        city: "Odesa",
        country: "Ukraine",
        image: "images/potemkin-stairs.jpg",
        intro: "The Potemkin Stairs are among Odesa's most recognizable landmarks. This monumental staircase connects the historic city center with the port area and offers impressive views toward the Black Sea.",
        history: "Constructed between 1837 and 1841, the staircase was designed to create a grand entrance to Odesa from the harbor. It became internationally famous after appearing in Sergei Eisenstein's 1925 film Battleship Potemkin.",
        facts: [
            { label: "Completed", value: "1841" },
            { label: "Steps", value: "192" },
            { label: "Famous Film", value: "Battleship Potemkin (1925)" }
        ],
        address: "Primorsky Boulevard, Odesa, Ukraine",
        openingHours: "Outdoor landmark; access may be restricted due to wartime safety measures",
        travelTip: "The upper part of the staircase offers a memorable view toward the harbor. Follow local safety instructions and access restrictions."
    },
    {
        id: "derbasivska-street",
        name: "Deribasivska Street",
        city: "Odesa",
        country: "Ukraine",
        image: "images/derbasivska-street.jpg",
        intro: "Deribasivska Street is one of Odesa's most famous historic streets. Known for its beautiful architecture, cafés, restaurants, and lively atmosphere, it has long been a favorite gathering place in the heart of the city.",
        history: "The street was named after José de Ribas, one of the figures associated with the early development of modern Odesa. Over the nineteenth and twentieth centuries, Deribasivska became an important commercial and social center.",
        facts: [
            { label: "Named After", value: "José de Ribas" },
            { label: "Location", value: "Central Odesa" },
            { label: "Known For", value: "Historic Architecture and City Life" }
        ],
        address: "Deribasivska Street, Odesa, Ukraine",
        openingHours: "Public street; access and nearby business hours may vary",
        travelTip: "Explore the historic buildings and nearby City Garden when conditions permit. Respect local safety guidance and restrictions."
    },
    {
        id: "odesa-primorsky-boulevard",
        name: "Primorsky Boulevard",
        city: "Odesa",
        country: "Ukraine",
        image: "images/primorsky-boulevard.jpg",
        intro: "Primorsky Boulevard is an elegant historic promenade overlooking Odesa's harbor. Its beautiful buildings, tree-lined paths, and maritime views make it one of the city's most distinctive public spaces.",
        history: "The boulevard developed during the nineteenth century as Odesa grew into an important Black Sea port. Its classical architecture and prominent location helped establish it as a prestigious part of the city.",
        facts: [
            { label: "Development", value: "19th Century" },
            { label: "Location", value: "Historic City Center" },
            { label: "Known For", value: "Architecture and Harbor Views" }
        ],
        address: "Primorsky Boulevard, Odesa, Ukraine",
        openingHours: "Outdoor public area; access may be affected by security restrictions",
        travelTip: "The boulevard is known for its architecture and views toward the port. Check local conditions before visiting."
    },
    {
        id: "odesa-vorontsov-palace",
        name: "Vorontsov Palace",
        city: "Odesa",
        country: "Ukraine",
        image: "images/vorontsov-palace.jpg",
        intro: "Vorontsov Palace is an elegant historic landmark overlooking Odesa's harbor. Its classical architecture, impressive columns, and picturesque surroundings reflect the city's nineteenth-century heritage.",
        history: "The palace was built between 1827 and 1830 for Prince Mikhail Vorontsov, a prominent figure in the history of Odesa. Designed by architect Francesco Boffo, the complex became known for its refined architecture and distinctive colonnade.",
        facts: [
            { label: "Completed", value: "1830" },
            { label: "Architect", value: "Francesco Boffo" },
            { label: "Architectural Style", value: "Classical" }
        ],
        address: "Vorontsov Lane, Odesa, Ukraine",
        openingHours: "Interior access and surrounding area restrictions vary",
        travelTip: "Admire the palace's historic architecture and famous colonnade from permitted public areas. Check current access restrictions."
    },
    {
        id: "odesa-archaeological-museum",
        name: "Odesa Archaeological Museum",
        city: "Odesa",
        country: "Ukraine",
        image: "images/odesa-archaeological-museum.jpg",
        intro: "The Odesa Archaeological Museum is one of Ukraine's oldest museums. Its collections explore ancient civilizations, archaeological discoveries, and the fascinating history of the northern Black Sea region.",
        history: "Founded in 1825, the museum developed into an important institution for archaeological research and the preservation of historical artifacts. Its collections include objects associated with ancient Greek settlements, Egypt, and other civilizations.",
        facts: [
            { label: "Founded", value: "1825" },
            { label: "Type", value: "Archaeological Museum" },
            { label: "Known For", value: "Ancient Artifacts and Black Sea History" }
        ],
        address: "Lanzheronivska Street 4, Odesa, Ukraine",
        openingHours: "Museum access and opening hours may change; check current official information",
        travelTip: "Explore the museum's archaeological collections when public access is available. Confirm opening arrangements and safety conditions in advance."
    },

    {
        id: "handelskade",
        name: "Handelskade",
        city: "Willemstad",
        country: "Curaçao",
        image: "images/handelskade.jpg",
        intro: "Handelskade is Willemstad's famous waterfront, known for its colorful Dutch Caribbean buildings overlooking St. Anna Bay. Its pastel-colored facades, historic architecture, and lively harbor atmosphere make it one of the most recognizable landmarks in Curaçao.",
        history: "Handelskade developed alongside Willemstad's growth as an important Caribbean trading port during the Dutch colonial period. Its waterfront buildings reflect centuries of maritime commerce and architectural influences. Today, the area forms part of Willemstad's UNESCO-listed historic center.",
        facts: [
            { label: "Location", value: "Punda District" },
            { label: "UNESCO Heritage", value: "Since 1997" },
            { label: "Known For", value: "Colorful Waterfront Architecture" }
        ],
        address: "Handelskade, Punda, Willemstad, Curaçao",
        openingHours: "Outdoor waterfront; generally accessible throughout the day",
        travelTip: "Visit the waterfront in the morning or around sunset to admire the colorful buildings. The nearby Queen Emma Bridge offers an excellent view of Handelskade."
    },
    {
        id: "queen-emma-bridge",
        name: "Queen Emma Bridge",
        city: "Willemstad",
        country: "Curaçao",
        image: "images/queen-emma-bridge.jpg",
        intro: "Queen Emma Bridge is one of Willemstad's most distinctive landmarks. This floating pedestrian bridge connects the historic districts of Punda and Otrobanda across St. Anna Bay and offers beautiful views of the colorful waterfront.",
        history: "Originally opened in 1888, Queen Emma Bridge was named after Queen Emma of the Netherlands. The bridge is supported by floating pontoons and swings open to allow ships to enter and leave the harbor. Its unusual design earned it the affectionate nickname 'Swinging Old Lady'.",
        facts: [
            { label: "Originally Opened", value: "1888" },
            { label: "Bridge Type", value: "Floating Pontoon Bridge" },
            { label: "Nickname", value: "Swinging Old Lady" }
        ],
        address: "Queen Emma Bridge, St. Anna Bay, Willemstad, Curaçao",
        openingHours: "Pedestrian access is generally available, but the bridge temporarily opens for passing ships",
        travelTip: "Walk across the bridge to enjoy views of Punda and Otrobanda. If the bridge opens for a ship, wait for pedestrian access to resume or check available ferry services."
    },
    {
        id: "queen-juliana-bridge",
        name: "Queen Juliana Bridge",
        city: "Willemstad",
        country: "Curaçao",
        image: "images/queen-juliana-bridge.jpg",
        intro: "Queen Juliana Bridge is an impressive high-level bridge spanning St. Anna Bay in Willemstad. Rising above the harbor, it provides a vital road connection between the city's districts and creates one of Curaçao's most recognizable skyline features.",
        history: "The present Queen Juliana Bridge opened in 1974 and was named after Queen Juliana of the Netherlands. Its elevated structure allows large ships to pass underneath while road traffic crosses above the harbor. It has become an important part of Willemstad's transportation network.",
        facts: [
            { label: "Opened", value: "1974" },
            { label: "Height", value: "Approximately 56 Meters" },
            { label: "Bridge Type", value: "High-Level Road Bridge" }
        ],
        address: "Queen Juliana Bridge, Willemstad, Curaçao",
        openingHours: "Public road bridge; access depends on traffic and temporary road restrictions",
        travelTip: "Enjoy views of the bridge from safe public waterfront areas. The bridge is intended for vehicle traffic, so do not attempt to cross it on foot."
    },
    {
        id: "fort-amsterdam-curacao",
        name: "Fort Amsterdam",
        city: "Willemstad",
        country: "Curaçao",
        image: "images/fort-amsterdam-curacao.jpg",
        intro: "Fort Amsterdam is a historic fortress in the heart of Willemstad's Punda district. Its yellow colonial buildings, fortified walls, and harbor location reflect Curaçao's long maritime history and Dutch colonial heritage.",
        history: "Construction of Fort Amsterdam began in 1635, shortly after the Dutch West India Company established control over Curaçao. The fortress served as a defensive stronghold and administrative center. Over the centuries, it remained an important government location and today houses official institutions.",
        facts: [
            { label: "Construction Began", value: "1635" },
            { label: "Historic Role", value: "Fortress and Administrative Center" },
            { label: "Location", value: "Punda District" }
        ],
        address: "Fort Amsterdam, Punda, Willemstad, Curaçao",
        openingHours: "Government complex; public access and visiting arrangements may be restricted",
        travelTip: "Admire the fortress's historic exterior and colonial architecture from permitted public areas. Check access arrangements before planning an interior visit."
    },
    {
        id: "mikve-israel-emanuel-synagogue",
        name: "Mikvé Israel-Emanuel Synagogue",
        city: "Willemstad",
        country: "Curaçao",
        image: "images/mikve-israel-emanuel-synagogue.jpg",
        intro: "Mikvé Israel-Emanuel Synagogue is one of Curaçao's most significant cultural and religious landmarks. Famous for its sand-covered floor, elegant interior, and centuries-old traditions, it reflects the enduring heritage of Willemstad's Jewish community.",
        history: "Curaçao's Jewish congregation was established in the seventeenth century, and the present synagogue building was completed in 1732. It is widely recognized as the oldest synagogue building in continuous use in the Americas. Its history reflects the important role of the Jewish community in Curaçao's cultural and commercial development.",
        facts: [
            { label: "Current Building", value: "1732" },
            { label: "Distinctive Feature", value: "Sand-Covered Floor" },
            { label: "Known For", value: "Historic Jewish Heritage" }
        ],
        address: "Hanchi Snoa 29, Punda, Willemstad, Curaçao",
        openingHours: "Visitor and museum hours vary; religious services and holidays may affect access",
        travelTip: "Visit respectfully and take time to learn about the synagogue's history and its unique sand-covered floor. Confirm visitor hours and photography rules before entering."
    },
    {
        id: "kura-hulanda-museum",
        name: "Kura Hulanda Museum",
        city: "Willemstad",
        country: "Curaçao",
        image: "images/kura-hulanda-museum.jpg",
        intro: "Kura Hulanda Museum is an important cultural museum in Willemstad's historic Otrobanda district. Its exhibitions explore African heritage, the transatlantic slave trade, and the complex history that shaped Curaçao and the wider Caribbean.",
        history: "Established in 1999, Kura Hulanda Museum occupies restored historic buildings in Otrobanda. Its collections examine the forced displacement and enslavement of Africans, the transatlantic slave trade, and the lasting influence of African cultures throughout the Caribbean. The museum encourages visitors to understand and reflect on this difficult history.",
        facts: [
            { label: "Established", value: "1999" },
            { label: "Location", value: "Otrobanda District" },
            { label: "Main Focus", value: "African Heritage and Slavery History" }
        ],
        address: "Klipstraat 9, Otrobanda, Willemstad, Curaçao",
        openingHours: "Museum opening days and hours may change; confirm current visitor information",
        travelTip: "Allow enough time to explore the historical exhibitions thoughtfully. Some displays address difficult subjects, so approach the museum with respect and attention."
    },
    {
        id: "rif-fort-curacao",
        name: "Rif Fort",
        city: "Willemstad",
        country: "Curaçao",
        image: "images/rif-fort-curacao.jpg",
        intro: "Rif Fort is a historic coastal fortress overlooking the entrance to Willemstad's harbor. Its impressive stone walls and waterfront setting combine the island's defensive history with a lively modern destination for visitors.",
        history: "Rif Fort was constructed in 1828 to strengthen the defenses of Willemstad's harbor. Positioned on the Otrobanda side of St. Anna Bay, it helped protect the port from potential maritime attacks. The restored fortress later became part of a waterfront shopping and entertainment area while preserving its historic architecture.",
        facts: [
            { label: "Built", value: "1828" },
            { label: "Original Purpose", value: "Harbor Defense" },
            { label: "Location", value: "Otrobanda Waterfront" }
        ],
        address: "Rif Fort, Gouverneur van Slobbeweg, Otrobanda, Willemstad, Curaçao",
        openingHours: "Public-area access and individual business hours vary",
        travelTip: "Explore the historic stone walls and enjoy views toward the harbor and Queen Emma Bridge. Visit in the evening to experience the atmosphere of the illuminated waterfront."
    },


    {
        id: "independence-hall",
        name: "Independence Hall",
        city: "Philadelphia",
        country: "United States",
        image: "../images/independence-hall.png",

        intro: "Discover Independence Hall, one of the most important historic landmarks in the United States. Located in the heart of Philadelphia, this remarkable building played a central role in the founding of the nation.",

        history: "Independence Hall was completed in 1753 as the Pennsylvania State House. In 1776, delegates of the Second Continental Congress adopted the Declaration of Independence here. Later, in 1787, the Constitutional Convention met in the building and drafted the United States Constitution. Today, Independence Hall is a UNESCO World Heritage Site and a powerful symbol of American democracy.",

        facts: [
            { label: "Completed", value: "1753" },
            { label: "Declaration of Independence", value: "1776" },
            { label: "Constitutional Convention", value: "1787" }
        ],

        address: "520 Chestnut Street, Philadelphia, PA 19106, United States",
        openingHours: "Tour schedules and ticket requirements vary; check the National Park Service website.",
        travelTip: "Reserve a tour when required and arrive early for security screening. Explore nearby Independence Square and the Liberty Bell Center."
    },

    {
        id: "liberty-bell",
        name: "Liberty Bell",
        city: "Philadelphia",
        country: "United States",
        image: "../images/liberty-bell.png",

        intro: "Explore the Liberty Bell, one of the most recognizable symbols of freedom in American history. Its famous crack and historic inscription have made it an enduring landmark in Philadelphia.",

        history: "The Liberty Bell was cast in 1752 for the Pennsylvania State House, now known as Independence Hall. After the original bell cracked, it was recast in Philadelphia in 1753. Over time, the bell became associated with American independence and was later adopted as a symbol by abolitionists and civil rights advocates. Today, it is preserved at the Liberty Bell Center.",

        facts: [
            { label: "Originally cast", value: "1752" },
            { label: "Recast", value: "1753" },
            { label: "Known for", value: "Symbol of liberty" }
        ],

        address: "526 Market Street, Philadelphia, PA 19106, United States",
        openingHours: "Visitor hours vary by season; check the National Park Service website.",
        travelTip: "Visit the Liberty Bell Center early in the day. Combine your visit with Independence Hall and the surrounding historic district."
    },

    {
        id: "philadelphia-museum-of-art",
        name: "Philadelphia Museum of Art",
        city: "Philadelphia",
        country: "United States",
        image: "../images/philadelphia-museum-of-art.png",

        intro: "Visit one of the largest and most celebrated art museums in the United States. The Philadelphia Museum of Art is famous for its extraordinary collections, grand architecture, and the iconic steps featured in the Rocky films.",

        history: "The Philadelphia Museum of Art was founded in 1876, during the Centennial Exhibition celebrating the hundredth anniversary of American independence. Its present main building opened in 1928. Over the decades, the museum developed an extensive collection of European, American, and Asian art, becoming one of Philadelphia's most important cultural institutions.",

        facts: [
            { label: "Founded", value: "1876" },
            { label: "Main building opened", value: "1928" },
            { label: "Famous feature", value: "Rocky Steps" }
        ],

        address: "2600 Benjamin Franklin Parkway, Philadelphia, PA 19130, United States",
        openingHours: "Museum hours vary by day; check the official museum website.",
        travelTip: "Explore the museum's art collections, then enjoy the view of Philadelphia's skyline from the famous front steps."
    },

    {
        id: "philadelphia-city-hall",
        name: "Philadelphia City Hall",
        city: "Philadelphia",
        country: "United States",
        image: "../images/philadelphia-city-hall.png",

        intro: "Discover Philadelphia City Hall, one of the city's most impressive architectural landmarks. Its enormous stone structure, elaborate sculptures, and towering statue of William Penn make it a remarkable sight in Center City.",

        history: "Construction of Philadelphia City Hall began in 1871 and was completed in 1901. Designed primarily by architect John McArthur Jr., the building became the seat of Philadelphia's municipal government. Its distinctive tower is crowned by a monumental statue of William Penn, the founder of Pennsylvania. The building remains an important symbol of the city's history and civic identity.",

        facts: [
            { label: "Construction began", value: "1871" },
            { label: "Completed", value: "1901" },
            { label: "Tower statue", value: "William Penn" }
        ],

        address: "1400 John F Kennedy Boulevard, Philadelphia, PA 19107, United States",
        openingHours: "Exterior accessible from surrounding public areas; guided tour availability varies.",
        travelTip: "Explore the surrounding Dilworth Park and admire the building from Broad Street for impressive architectural photographs."
    },

    {
        id: "reading-terminal-market",
        name: "Reading Terminal Market",
        city: "Philadelphia",
        country: "United States",
        image: "../images/reading-terminal-market.png",

        intro: "Experience Reading Terminal Market, one of Philadelphia's most beloved food destinations. This lively indoor market brings together traditional local specialties, international dishes, fresh produce, and generations of culinary history.",

        history: "Reading Terminal Market opened in 1893 beneath the train shed of the Reading Railroad's terminal. The market brought together merchants selling fresh foods and other goods in the growing city. Over the following century, it became an important gathering place and an enduring part of Philadelphia's food culture. Today, it remains a popular destination for residents and visitors.",

        facts: [
            { label: "Opened", value: "1893" },
            { label: "Type", value: "Historic indoor market" },
            { label: "Known for", value: "Local and international food" }
        ],

        address: "1136 Arch Street, Philadelphia, PA 19107, United States",
        openingHours: "Generally open daily; individual merchant hours vary. Check the official website.",
        travelTip: "Arrive hungry and explore the different food stalls. Try a local Philadelphia specialty and visit earlier in the day to avoid the busiest periods."
    },

    {
        id: "elfreths-alley",
        name: "Elfreth's Alley",
        city: "Philadelphia",
        country: "United States",
        image: "../images/elfreths-alley.png",

        intro: "Step back in time on Elfreth's Alley, one of America's most famous historic residential streets. Its narrow cobblestone roadway and beautifully preserved houses offer a glimpse into Philadelphia's colonial past.",

        history: "Elfreth's Alley dates back to 1703, when the street developed as part of Philadelphia's growing colonial community. Over the centuries, artisans, merchants, and working families lived in its small brick and wooden houses. Many historic buildings have survived, making the alley an important example of early American urban life. Today, the street remains residential while also welcoming visitors interested in its history.",

        facts: [
            { label: "Established", value: "1703" },
            { label: "Known for", value: "Historic residential houses" },
            { label: "Location", value: "Old City Philadelphia" }
        ],

        address: "124–126 Elfreth's Alley, Philadelphia, PA 19106, United States",
        openingHours: "The public street is generally accessible; museum visiting hours vary.",
        travelTip: "Walk quietly through the historic street and respect the privacy of residents. Visit the Elfreth's Alley Museum to learn more about its history."
    },


    {
        id: "osaka-castle",
        name: "Osaka Castle",
        city: "Osaka",
        country: "Japan",
        image: "../images/osaka-castle.jpg",

        intro: "Discover Osaka Castle, one of Japan's most famous historic landmarks. Surrounded by beautiful parkland, the castle offers fascinating exhibitions, impressive architecture, and panoramic views of the city.",

        history: "Osaka Castle was originally constructed in 1583 under Toyotomi Hideyoshi, one of the most influential figures in Japanese history. The castle played an important role in the struggles for control of Japan during the early seventeenth century. After several periods of destruction and reconstruction, the present main tower was rebuilt in 1931 and now houses a history museum.",

        facts: [
            { label: "Originally built", value: "1583" },
            { label: "Historic figure", value: "Toyotomi Hideyoshi" },
            { label: "Current main tower", value: "1931" }
        ],

        address: "1-1 Osakajo, Chuo Ward, Osaka, Japan",
        openingHours: "Museum hours and admission schedules may change; check the official website.",
        travelTip: "Explore Osaka Castle Park during cherry blossom season and visit the main tower for exhibitions about the castle's fascinating history."
    },

    {
        id: "dotonbori",
        name: "Dotonbori",
        city: "Osaka",
        country: "Japan",
        image: "../images/dotonbori.jpg",

        intro: "Experience Dotonbori, Osaka's famous entertainment district filled with glowing neon advertisements, lively restaurants, shopping streets, and unforgettable views along the canal.",

        history: "Dotonbori developed around a canal completed in the early seventeenth century. During the Edo period, the surrounding area became a major center for theaters and entertainment. Over time, restaurants, shops, and illuminated signs transformed the district into one of Osaka's most recognizable destinations.",

        facts: [
            { label: "Canal completed", value: "1615" },
            { label: "Famous landmark", value: "Glico Running Man sign" },
            { label: "Known for", value: "Food and entertainment" }
        ],

        address: "Dotonbori, Chuo Ward, Osaka, Japan",
        openingHours: "Public streets are generally accessible at all times; individual businesses set their own hours.",
        travelTip: "Visit after sunset to experience the colorful neon lights. Explore the canal walkway and try local specialties such as takoyaki and okonomiyaki."
    },

    {
        id: "umeda-sky-building",
        name: "Umeda Sky Building",
        city: "Osaka",
        country: "Japan",
        image: "../images/umeda-sky-building.jpg",

        intro: "Discover Umeda Sky Building, an extraordinary modern landmark featuring two connected towers and the spectacular Floating Garden Observatory high above Osaka.",

        history: "Umeda Sky Building was completed in 1993 and designed by architect Hiroshi Hara. Its distinctive twin-tower structure and elevated observation deck made it one of Osaka's most recognizable examples of modern architecture. The building has become a popular destination for visitors seeking panoramic city views.",

        facts: [
            { label: "Completed", value: "1993" },
            { label: "Height", value: "About 173 meters" },
            { label: "Main attraction", value: "Floating Garden Observatory" }
        ],

        address: "1-1-88 Oyodonaka, Kita Ward, Osaka, Japan",
        openingHours: "Observation deck hours may change; check the official website.",
        travelTip: "Visit around sunset to enjoy Osaka's skyline in daylight and after dark. Check the weather before purchasing observation deck tickets."
    },

    {
        id: "shitennoji-temple",
        name: "Shitennoji Temple",
        city: "Osaka",
        country: "Japan",
        image: "../images/shitennoji-temple.jpg",

        intro: "Explore Shitennoji, one of Japan's oldest Buddhist temples. Its traditional buildings, beautiful pagoda, and peaceful grounds provide a fascinating contrast to Osaka's modern city streets.",

        history: "According to tradition, Shitennoji was founded in 593 by Prince Shotoku, an important figure in the early development of Buddhism in Japan. Although many temple buildings have been rebuilt following fires and other damage, the complex continues to preserve its historic religious and cultural significance.",

        facts: [
            { label: "Traditional founding", value: "593" },
            { label: "Associated with", value: "Prince Shotoku" },
            { label: "Religion", value: "Buddhism" }
        ],

        address: "1-11-18 Shitennoji, Tennoji Ward, Osaka, Japan",
        openingHours: "Temple grounds and paid areas have different visiting hours; check official information.",
        travelTip: "Visit during the morning for a quieter atmosphere. Take time to explore the pagoda, temple grounds, and surrounding historic neighborhood."
    },

    {
        id: "kuromon-market",
        name: "Kuromon Ichiba Market",
        city: "Osaka",
        country: "Japan",
        image: "../images/kuromon-market.jpg",

        intro: "Discover Kuromon Ichiba Market, one of Osaka's most popular culinary destinations. The market is famous for its fresh seafood, traditional Japanese ingredients, colorful stalls, and delicious local specialties.",

        history: "Kuromon Market developed as a food-shopping area during the nineteenth century. Its name is associated with a black gate that once stood near the market. Over time, it became an important destination for local cooks, restaurant owners, and residents. Today, visitors can experience Osaka's celebrated food culture while exploring its busy shopping arcade.",

        facts: [
            { label: "History", value: "Nineteenth century" },
            { label: "Known for", value: "Fresh food and seafood" },
            { label: "Location", value: "Nipponbashi, Osaka" }
        ],

        address: "2 Chome Nipponbashi, Chuo Ward, Osaka, Japan",
        openingHours: "Opening hours vary by individual shop; many operate during daytime.",
        travelTip: "Visit before the afternoon to find more stalls open. Explore the market respectfully and follow each vendor's rules about eating and photography."
    },

    {
        id: "sumiyoshi-taisha",
        name: "Sumiyoshi Taisha",
        city: "Osaka",
        country: "Japan",
        image: "../images/sumiyoshi-taisha.jpg",

        intro: "Visit Sumiyoshi Taisha, one of Japan's most important historic Shinto shrines. Famous for its distinctive architectural style and beautiful arched bridge, the shrine offers a peaceful cultural experience in Osaka.",

        history: "According to shrine tradition, Sumiyoshi Taisha was founded in the third century. The shrine is dedicated to deities associated with protection, including safe sea travel. Its main sanctuary buildings are celebrated for their ancient Sumiyoshi-zukuri architectural style, which developed independently of later Buddhist architectural influences.",

        facts: [
            { label: "Traditional founding", value: "Third century" },
            { label: "Religion", value: "Shinto" },
            { label: "Famous feature", value: "Sorihashi Bridge" }
        ],

        address: "2-9-89 Sumiyoshi, Sumiyoshi Ward, Osaka, Japan",
        openingHours: "Shrine grounds have seasonal opening hours; check official visitor information.",
        travelTip: "Walk across the distinctive Sorihashi Bridge and explore the shrine's peaceful grounds. Remember to respect worshippers and local customs."
    },

    {
    id: "cerro-san-cristobal",
    name: "Cerro San Cristóbal",
    city: "Santiago",
    country: "Chile",
    image: "../images/cerro-san-cristobal.jpg",

    intro: "Discover Cerro San Cristóbal, one of Santiago's most famous natural landmarks. Rising above the city within Metropolitan Park, this beautiful hill offers breathtaking views of Santiago and the magnificent Andes Mountains.",

    history: "Cerro San Cristóbal has long been an important landmark in Santiago. In the early twentieth century, the hill became a major recreational and religious destination. The statue of the Virgin Mary was inaugurated at its summit in 1908, while the historic funicular began operating in 1925. Today, the hill forms part of Metropolitan Park, one of the largest urban parks in Latin America.",

    facts: [
        { label: "Elevation", value: "About 880 meters above sea level" },
        { label: "Funicular opened", value: "1925" },
        { label: "Location", value: "Metropolitan Park" }
    ],

    address: "Pío Nono 450, Recoleta, Santiago, Chile",
    openingHours: "Park and transport operating hours vary; check official visitor information.",
    travelTip: "Take the historic funicular or cable car for beautiful views. Visit on a clear day to admire Santiago and the Andes Mountains."
},

{
    id: "plaza-de-armas-santiago",
    name: "Plaza de Armas",
    city: "Santiago",
    country: "Chile",
    image: "../images/plaza-de-armas-santiago.jpg",

    intro: "Explore Plaza de Armas, the historic heart of Santiago. This lively central square is surrounded by beautiful architecture, important cultural landmarks, and streets filled with local history.",

    history: "Plaza de Armas dates back to the founding of Santiago by Pedro de Valdivia in 1541. Designed as the center of the colonial settlement, the square became an important location for civic, religious, and commercial activities. Over the centuries, it has remained a central gathering place for residents and visitors.",

    facts: [
        { label: "City founded", value: "1541" },
        { label: "Famous landmark", value: "Metropolitan Cathedral" },
        { label: "Location", value: "Historic center of Santiago" }
    ],

    address: "Plaza de Armas, Santiago, Chile",
    openingHours: "Public square generally accessible at all times; surrounding attractions have separate hours.",
    travelTip: "Explore the Metropolitan Cathedral and nearby historic buildings. Visit during daylight to enjoy the square and surrounding pedestrian streets."
},

{
    id: "sky-costanera",
    name: "Sky Costanera",
    city: "Santiago",
    country: "Chile",
    image: "../images/sky-costanera.jpg",

    intro: "Experience Santiago from above at Sky Costanera, a spectacular observation deck offering panoramic views of the Chilean capital, its modern skyline, and the majestic Andes Mountains.",

    history: "Sky Costanera opened to visitors in 2015 inside the Gran Torre Costanera skyscraper. The tower forms part of the Costanera Center complex and became one of the most recognizable landmarks in Santiago. Its observation decks offer visitors an extraordinary perspective on the city's geography and modern development.",

    facts: [
        { label: "Opened", value: "2015" },
        { label: "Observation floors", value: "61 and 62" },
        { label: "Main attraction", value: "Panoramic city views" }
    ],

    address: "Avenida Andrés Bello 2425, Providencia, Santiago, Chile",
    openingHours: "Observation deck hours and ticket availability may change; check the official website.",
    travelTip: "Visit shortly before sunset to enjoy Santiago in daylight and after dark. Clear weather offers the best views of the Andes."
},

{
    id: "cerro-santa-lucia",
    name: "Cerro Santa Lucía",
    city: "Santiago",
    country: "Chile",
    image: "../images/cerro-santa-lucia.jpg",

    intro: "Discover Cerro Santa Lucía, a beautiful historic hill in central Santiago. Its landscaped gardens, elegant staircases, fountains, and scenic viewpoints make it one of the city's most charming destinations.",

    history: "Cerro Santa Lucía is closely connected to the founding of Santiago in 1541. During the nineteenth century, the hill was transformed into an elaborate public park under the leadership of Benjamín Vicuña Mackenna. The improvements included gardens, pathways, terraces, and decorative structures that remain important features of the site today.",

    facts: [
        { label: "Historic significance", value: "Founding of Santiago" },
        { label: "Major transformation", value: "1870s" },
        { label: "Known for", value: "Gardens and viewpoints" }
    ],

    address: "Cerro Santa Lucía, Santiago, Chile",
    openingHours: "Park opening hours may vary by season; check local visitor information.",
    travelTip: "Wear comfortable shoes for the staircases and explore the different terraces. Visit during daylight for beautiful views of central Santiago."
},

{
    id: "la-moneda-palace",
    name: "La Moneda Palace",
    city: "Santiago",
    country: "Chile",
    image: "../images/la-moneda-palace.jpg",

    intro: "Visit La Moneda Palace, one of Chile's most important historic and political landmarks. Located in central Santiago, the magnificent neoclassical building serves as the seat of the Chilean presidency.",

    history: "La Moneda Palace was originally constructed to house the Royal Mint and was completed in 1805. Designed by architect Joaquín Toesca, it later became the seat of Chile's government. The building played a central role in the events of the military coup on September 11, 1973, when it was severely damaged. Following restoration, it continues to serve as an important symbol of Chilean political history.",

    facts: [
        { label: "Completed", value: "1805" },
        { label: "Architect", value: "Joaquín Toesca" },
        { label: "Current role", value: "Seat of the presidency" }
    ],

    address: "Moneda S/N, Santiago, Chile",
    openingHours: "Exterior views are available from surrounding public areas; interior access requires checking official visitor arrangements.",
    travelTip: "Explore Plaza de la Constitución and Plaza de la Ciudadanía to admire the palace's architecture. Check official information for guided visits."
},

{
    id: "central-market-santiago",
    name: "Central Market of Santiago",
    city: "Santiago",
    country: "Chile",
    image: "../images/central-market-santiago.jpg",

    intro: "Experience the Central Market of Santiago, a historic covered market famous for its distinctive architecture, fresh seafood, traditional Chilean dishes, and lively local atmosphere.",

    history: "The Central Market of Santiago opened in 1872. Its distinctive iron structure reflects nineteenth-century architectural and engineering developments. Over the decades, the market became an important center for food commerce, particularly seafood, and remains a well-known destination for visitors interested in Chilean culinary traditions.",

    facts: [
        { label: "Opened", value: "1872" },
        { label: "Architecture", value: "Historic iron structure" },
        { label: "Known for", value: "Seafood and Chilean cuisine" }
    ],

    address: "San Pablo 967, Santiago, Chile",
    openingHours: "Market and restaurant hours vary; check current local information before visiting.",
    travelTip: "Explore the market during the daytime and try traditional Chilean seafood dishes. Check menu prices before ordering at restaurants."
},

{
    id: "forsyth-park",
    name: "Forsyth Park",
    city: "Savannah",
    country: "United States",
    image: "../images/forsyth-park.jpg",

    intro: "Discover Forsyth Park, one of Savannah's most beloved landmarks. With its famous fountain, beautiful walking paths, and magnificent oak trees, the park offers a peaceful escape in the heart of the historic city.",

    history: "Forsyth Park was established in the nineteenth century and named after John Forsyth, a former governor of Georgia. The park was expanded during the 1850s, and its iconic fountain was installed in 1858. Over generations, Forsyth Park has become an important gathering place for Savannah residents and visitors.",

    facts: [
        { label: "Established", value: "1840s" },
        { label: "Fountain installed", value: "1858" },
        { label: "Area", value: "About 30 acres" }
    ],

    address: "2 W Gaston Street, Savannah, Georgia, USA",
    openingHours: "Public park generally accessible daily; facilities and events may have separate hours.",
    travelTip: "Visit early in the morning to enjoy the peaceful walking paths and photograph the famous fountain beneath the surrounding trees."
},

{
    id: "river-street-savannah",
    name: "River Street",
    city: "Savannah",
    country: "United States",
    image: "../images/river-street-savannah.jpg",

    intro: "Explore River Street, Savannah's lively historic waterfront. Walk along the cobblestone streets, admire the Savannah River, and discover restaurants, shops, and beautifully preserved commercial buildings.",

    history: "River Street developed alongside Savannah's growth as a major port city. During the eighteenth and nineteenth centuries, the waterfront became an important center for shipping and trade. Historic warehouses that once supported port activities have since been transformed into shops, restaurants, and visitor attractions.",

    facts: [
        { label: "Location", value: "Savannah River waterfront" },
        { label: "Historic role", value: "Shipping and commerce" },
        { label: "Known for", value: "Historic warehouses and river views" }
    ],

    address: "River Street, Savannah, Georgia, USA",
    openingHours: "Public street accessible daily; individual businesses have their own operating hours.",
    travelTip: "Explore the waterfront in the late afternoon and watch ships traveling along the Savannah River. Wear comfortable shoes because some streets have uneven historic paving."
},

{
    id: "bonaventure-cemetery",
    name: "Bonaventure Cemetery",
    city: "Savannah",
    country: "United States",
    image: "../images/bonaventure-cemetery.jpg",

    intro: "Visit Bonaventure Cemetery, a historic and peaceful landmark known for its beautiful oak trees, remarkable memorial sculptures, and cultural significance in Savannah's history.",

    history: "The property was originally part of a plantation established during the eighteenth century. It became a private cemetery in 1846 and was later acquired by the City of Savannah in 1907. Today, Bonaventure Cemetery is recognized for its historic monuments, landscape, and connections to generations of Savannah residents.",

    facts: [
        { label: "Cemetery established", value: "1846" },
        { label: "City ownership", value: "Since 1907" },
        { label: "Known for", value: "Historic memorials and oak trees" }
    ],

    address: "330 Bonaventure Road, Savannah, Georgia, USA",
    openingHours: "Visiting hours may change; check the City of Savannah's official information.",
    travelTip: "Explore respectfully during visiting hours, remain on designated pathways, and remember that Bonaventure is an active cemetery and place of remembrance."
},

{
    id: "cathedral-st-john-baptist-savannah",
    name: "Cathedral Basilica of St. John the Baptist",
    city: "Savannah",
    country: "United States",
    image: "../images/cathedral-st-john-baptist-savannah.jpg",

    intro: "Discover the Cathedral Basilica of St. John the Baptist, one of Savannah's most impressive architectural landmarks. Its magnificent Gothic Revival design, stained-glass windows, and beautiful interior attract visitors from around the world.",

    history: "Savannah's Catholic community established earlier churches before the construction of the present cathedral, which was dedicated in 1876. A devastating fire damaged the building in 1898, leading to extensive restoration. The cathedral was designated a minor basilica in 2020 and remains an active place of worship.",

    facts: [
        { label: "Dedicated", value: "1876" },
        { label: "Architectural style", value: "Gothic Revival" },
        { label: "Basilica designation", value: "2020" }
    ],

    address: "222 E Harris Street, Savannah, Georgia, USA",
    openingHours: "Visitor access varies around religious services and special events; check the official website.",
    travelTip: "Admire the beautiful stained-glass windows and interior architecture. Respect worshippers and check visiting arrangements before entering."
},

{
    id: "wormsloe-historic-site",
    name: "Wormsloe State Historic Site",
    city: "Savannah",
    country: "United States",
    image: "../images/wormsloe-historic-site.jpg",

    intro: "Explore Wormsloe State Historic Site, famous for its breathtaking avenue of live oak trees. Beyond the iconic entrance, visitors can discover historic ruins, nature trails, and exhibits about Georgia's colonial history.",

    history: "Wormsloe was established in the eighteenth century by Noble Jones, one of the original settlers of colonial Georgia. The surviving tabby ruins are among the oldest standing structures associated with the colony. Today, the historic site preserves elements of Georgia's colonial past and provides opportunities to learn about the people who lived and worked on the property, including enslaved people.",

    facts: [
        { label: "Established", value: "1730s" },
        { label: "Historic figure", value: "Noble Jones" },
        { label: "Famous feature", value: "Live oak avenue" }
    ],

    address: "7601 Skidaway Road, Savannah, Georgia, USA",
    openingHours: "Operating hours and admission fees may change; check Georgia State Parks' official website.",
    travelTip: "Photograph the beautiful oak-lined entrance and explore the historical exhibits. Allow time for the walking trails and interpretive displays."
},

{
    id: "savannah-historic-district",
    name: "Savannah Historic District",
    city: "Savannah",
    country: "United States",
    image: "../images/savannah-historic-district.jpg",

    intro: "Discover the Savannah Historic District, a remarkable collection of charming streets, beautiful public squares, historic houses, and important cultural landmarks. The district offers an unforgettable journey through the architectural heritage of the American South.",

    history: "Savannah was founded in 1733 by James Oglethorpe. The city's distinctive layout developed around a series of public squares and organized neighborhood blocks, following the Oglethorpe Plan. Over the centuries, Savannah preserved many of its historic streets and buildings. The Savannah Historic District was designated a National Historic Landmark District in 1966.",

    facts: [
        { label: "City founded", value: "1733" },
        { label: "Historic layout", value: "Oglethorpe Plan" },
        { label: "Landmark designation", value: "1966" }
    ],

    address: "Savannah Historic District, Savannah, Georgia, USA",
    openingHours: "Public streets and squares are generally accessible daily; individual attractions have separate hours.",
    travelTip: "Explore the historic district on foot to discover its beautiful squares, architecture, and shaded streets. Take your time and enjoy the atmosphere."
},

{
    id: "world-of-coca-cola",
    name: "World of Coca-Cola",
    city: "Atlanta",
    country: "United States",
    image: "../images/world-of-coca-cola.jpg",

    intro: "Discover the World of Coca-Cola, an interactive museum in the heart of Atlanta dedicated to one of the world's most recognizable beverage brands. Explore fascinating exhibits, historic advertisements, and the story of how Coca-Cola began in this very city.",

    history: "Coca-Cola was created in Atlanta in 1886 by pharmacist John Stith Pemberton. The drink was first served at Jacobs' Pharmacy, where it quickly began attracting attention. The World of Coca-Cola museum originally opened in 1990 near Underground Atlanta before moving to its current location at Pemberton Place in 2007. Today, the museum celebrates the brand's history, advertising, and global influence.",

    facts: [
        { label: "Coca-Cola invented", value: "1886" },
        { label: "Inventor", value: "John Stith Pemberton" },
        { label: "Current museum opened", value: "2007" }
    ],

    address: "121 Baker Street NW, Atlanta, Georgia, USA",
    openingHours: "Museum hours vary by date and season; check the official website before visiting.",
    travelTip: "Explore the exhibits about Coca-Cola's history and visit the tasting area to discover different beverages from around the world. Allow enough time to enjoy the interactive experiences."
},

{
    id: "georgia-aquarium",
    name: "Georgia Aquarium",
    city: "Atlanta",
    country: "United States",
    image: "../images/georgia-aquarium.jpg",

    intro: "Explore Georgia Aquarium, one of Atlanta's most popular attractions. Discover extraordinary marine animals, fascinating underwater habitats, and immersive exhibits designed to inspire curiosity about the world's oceans.",

    history: "Georgia Aquarium opened in 2005 and quickly became one of the world's largest aquariums. Developed with major support from businessman Bernie Marcus, the facility was designed to promote marine education, conservation, and research. Over the years, the aquarium has expanded its exhibits and educational programs.",

    facts: [
        { label: "Opened", value: "2005" },
        { label: "Known for", value: "Large marine exhibits" },
        { label: "Focus", value: "Education and conservation" }
    ],

    address: "225 Baker Street NW, Atlanta, Georgia, USA",
    openingHours: "Opening hours and ticket availability vary; check the official website.",
    travelTip: "Reserve tickets in advance during busy periods. Explore the major exhibits and allow several hours to experience the aquarium."
},

{
    id: "centennial-olympic-park",
    name: "Centennial Olympic Park",
    city: "Atlanta",
    country: "United States",
    image: "../images/centennial-olympic-park.jpg",

    intro: "Visit Centennial Olympic Park, a beautiful public space in downtown Atlanta. Famous for its Fountain of Rings and connection to the 1996 Summer Olympics, the park offers green spaces, walking paths, and views of nearby attractions.",

    history: "Centennial Olympic Park was developed for the 1996 Summer Olympic Games hosted by Atlanta. During the Games, it served as a major gathering place for visitors and residents. The park was also the site of a deadly bombing on July 27, 1996, an event remembered as part of its history. Following the Olympics, the park was redesigned for long-term public use and remains an important downtown landmark.",

    facts: [
        { label: "Olympic Games", value: "1996" },
        { label: "Famous feature", value: "Fountain of Rings" },
        { label: "Location", value: "Downtown Atlanta" }
    ],

    address: "265 Park Avenue W NW, Atlanta, Georgia, USA",
    openingHours: "Park access and fountain operations may vary due to events or maintenance.",
    travelTip: "Explore the park while visiting nearby downtown attractions. Check the event calendar because special activities may affect access."
},

{
    id: "atlanta-botanical-garden",
    name: "Atlanta Botanical Garden",
    city: "Atlanta",
    country: "United States",
    image: "../images/atlanta-botanical-garden.jpg",

    intro: "Discover the Atlanta Botanical Garden, a beautiful destination filled with colorful flowers, fascinating plant collections, peaceful pathways, and imaginative seasonal exhibitions.",

    history: "The Atlanta Botanical Garden was established in 1976 and developed into one of the city's most important cultural and horticultural attractions. Located beside Piedmont Park, the garden expanded over time to include specialized plant collections, conservatories, and the popular Canopy Walk, which opened in 2010.",

    facts: [
        { label: "Established", value: "1976" },
        { label: "Canopy Walk opened", value: "2010" },
        { label: "Known for", value: "Gardens and plant collections" }
    ],

    address: "1345 Piedmont Avenue NE, Atlanta, Georgia, USA",
    openingHours: "Garden hours and special exhibition schedules vary; check official visitor information.",
    travelTip: "Visit during spring or summer for colorful plant displays. Explore the Canopy Walk and check for seasonal exhibitions before your visit."
},

{
    id: "martin-luther-king-historic-park",
    name: "Martin Luther King Jr. National Historical Park",
    city: "Atlanta",
    country: "United States",
    image: "../images/martin-luther-king-historic-park.jpg",

    intro: "Explore Martin Luther King Jr. National Historical Park, an important place dedicated to preserving the life and legacy of one of the most influential leaders of the American Civil Rights Movement.",

    history: "Dr. Martin Luther King Jr. was born in Atlanta in 1929 and became a leading advocate for civil rights and nonviolent social change. The historical park preserves significant locations connected to his life, including his childhood neighborhood and Ebenezer Baptist Church. Established as a national historic site in 1980 and redesignated a national historical park in 2018, it helps visitors understand the history of the Civil Rights Movement and its continuing significance.",

    facts: [
        { label: "Martin Luther King Jr. born", value: "1929" },
        { label: "Historic site established", value: "1980" },
        { label: "National historical park", value: "2018" }
    ],

    address: "450 Auburn Avenue NE, Atlanta, Georgia, USA",
    openingHours: "Visitor facilities and guided tour schedules vary; check the National Park Service website.",
    travelTip: "Take time to explore the historical exhibits and reflect on the significance of the Civil Rights Movement. Check availability for guided visits to historic buildings."
},

{
    id: "piedmont-park",
    name: "Piedmont Park",
    city: "Atlanta",
    country: "United States",
    image: "../images/piedmont-park.jpg",

    intro: "Discover Piedmont Park, one of Atlanta's most beloved green spaces. Featuring beautiful lawns, scenic walking paths, recreational facilities, and stunning skyline views, the park offers a peaceful escape from the busy city.",

    history: "Piedmont Park developed from land used for agricultural exhibitions during the nineteenth century. It hosted the Piedmont Exposition in 1887 and the Cotton States and International Exposition in 1895. In the early twentieth century, the Olmsted Brothers contributed to plans for the park's landscape. Today, Piedmont Park remains an important recreational and cultural destination for Atlanta residents.",

    facts: [
        { label: "Piedmont Exposition", value: "1887" },
        { label: "International Exposition", value: "1895" },
        { label: "Known for", value: "Green spaces and skyline views" }
    ],

    address: "1320 Monroe Drive NE, Atlanta, Georgia, USA",
    openingHours: "Park generally accessible daily; facilities and events may have separate schedules.",
    travelTip: "Walk around Lake Clara Meer and enjoy the beautiful skyline views. Visit during daylight for photography, relaxing walks, and outdoor activities."
},

{
    id: "chateau-frontenac",
    name: "Château Frontenac",
    city: "Québec City",
    country: "Canada",
    image: "../images/chateau-frontenac.jpg",

    intro: "Discover Château Frontenac, the magnificent historic hotel that dominates the skyline of Québec City. With its grand towers, elegant architecture, and spectacular location overlooking the St. Lawrence River, it is one of Canada's most recognizable landmarks.",

    history: "Château Frontenac opened in 1893 as part of the Canadian Pacific Railway's collection of luxury hotels. Designed by architect Bruce Price, the building was expanded several times during the twentieth century. During World War II, the hotel hosted important meetings associated with the Québec Conferences of 1943 and 1944. Today, it remains a celebrated hotel and symbol of the city.",

    facts: [
        { label: "Opened", value: "1893" },
        { label: "Original architect", value: "Bruce Price" },
        { label: "Current use", value: "Historic luxury hotel" }
    ],

    address: "1 Rue des Carrières, Québec City, Québec, Canada",
    openingHours: "The hotel operates year-round; guided tour schedules and public access vary.",
    travelTip: "Admire the hotel from Dufferin Terrace and explore the surrounding streets of Old Québec. Check official tour availability if you want to learn more about the building."
},

{
    id: "old-quebec",
    name: "Old Québec",
    city: "Québec City",
    country: "Canada",
    image: "../images/old-quebec.jpg",

    intro: "Explore Old Québec, the beautiful historic heart of Québec City. Discover narrow cobblestone streets, centuries-old buildings, charming cafés, and remarkable fortifications that preserve the city's French Canadian heritage.",

    history: "Québec City was founded in 1608 by Samuel de Champlain, although Indigenous peoples had lived in the region long before European settlement. The historic district developed as an important center of New France and later British North America. Its surviving fortifications and architectural heritage contributed to its designation as a UNESCO World Heritage Site in 1985.",

    facts: [
        { label: "City founded", value: "1608" },
        { label: "UNESCO designation", value: "1985" },
        { label: "Known for", value: "Historic fortifications" }
    ],

    address: "Historic District of Old Québec, Québec City, Québec, Canada",
    openingHours: "Public streets are generally accessible at all times; individual attractions have separate hours.",
    travelTip: "Explore Upper Town and Lower Town on foot. Wear comfortable shoes because some historic streets are steep and paved with cobblestones."
},

{
    id: "montmorency-falls",
    name: "Montmorency Falls",
    city: "Québec City",
    country: "Canada",
    image: "../images/montmorency-falls.jpg",

    intro: "Experience Montmorency Falls, a breathtaking natural landmark just outside central Québec City. The powerful waterfall plunges dramatically into the valley below, surrounded by beautiful landscapes and scenic viewpoints.",

    history: "Montmorency Falls has been an important natural landmark for centuries and lies within a region with a long Indigenous history. The falls became a popular destination for visitors during the nineteenth century. Today, Parc de la Chute-Montmorency provides viewing platforms, trails, and recreational attractions that allow visitors to appreciate the waterfall and its surroundings.",

    facts: [
        { label: "Height", value: "About 83 meters" },
        { label: "River", value: "Montmorency River" },
        { label: "Location", value: "Near Québec City" }
    ],

    address: "5300 Boulevard Sainte-Anne, Québec City, Québec, Canada",
    openingHours: "Park access, cable car operations, and activities vary by season; check official information.",
    travelTip: "Visit the viewpoints and suspension bridge for spectacular scenery. Check seasonal conditions and activity availability before traveling."
},

{
    id: "citadelle-de-quebec",
    name: "La Citadelle de Québec",
    city: "Québec City",
    country: "Canada",
    image: "../images/citadelle-de-quebec.jpg",

    intro: "Discover La Citadelle de Québec, an impressive historic fortress overlooking the St. Lawrence River. Its massive defensive walls, fascinating military history, and scenic location make it one of Québec City's most important landmarks.",

    history: "The present Citadelle was constructed primarily between 1820 and 1831 under British rule, incorporating earlier defensive works. Designed to strengthen the city's defenses, the fortress became an important part of Québec's military heritage. It remains an active military installation and is associated with the Royal 22e Régiment.",

    facts: [
        { label: "Main construction", value: "1820–1831" },
        { label: "Historic purpose", value: "Military defense" },
        { label: "Current status", value: "Active military installation" }
    ],

    address: "1 Côte de la Citadelle, Québec City, Québec, Canada",
    openingHours: "Museum and guided tour hours vary by season; check official visitor information.",
    travelTip: "Join an authorized guided tour to learn about the fortress. Follow visitor instructions because parts of the Citadelle remain in active military use."
},

{
    id: "place-royale-quebec",
    name: "Place Royale",
    city: "Québec City",
    country: "Canada",
    image: "../images/place-royale-quebec.jpg",

    intro: "Visit Place Royale, a charming historic square in Québec City's Lower Town. Surrounded by beautiful stone buildings, the square offers visitors a fascinating glimpse into the early history of New France.",

    history: "Place Royale occupies an area closely associated with Samuel de Champlain's establishment of a permanent French settlement in 1608. The square became an important center of trade and daily life during the colonial period. Its historic architecture and nearby Notre-Dame-des-Victoires Church reflect centuries of cultural and architectural development.",

    facts: [
        { label: "Historic settlement", value: "1608" },
        { label: "Neighborhood", value: "Lower Town" },
        { label: "Nearby landmark", value: "Notre-Dame-des-Victoires Church" }
    ],

    address: "Place Royale, Québec City, Québec, Canada",
    openingHours: "Public square generally accessible at all times; nearby attractions have separate hours.",
    travelTip: "Explore the surrounding streets and admire the historic buildings. Visit during the morning for a quieter atmosphere and beautiful photography opportunities."
},

{
    id: "dufferin-terrace",
    name: "Dufferin Terrace",
    city: "Québec City",
    country: "Canada",
    image: "../images/dufferin-terrace.jpg",

    intro: "Walk along Dufferin Terrace, a beautiful wooden boardwalk overlooking the St. Lawrence River. Located beside Château Frontenac, the terrace offers some of the most spectacular panoramic views in Québec City.",

    history: "The first section of the terrace opened in 1838 and was later expanded during the nineteenth century. The enlarged promenade was named in honor of Lord Dufferin, a former governor general of Canada who supported the preservation of Québec City's historic fortifications. Today, the terrace remains a popular public gathering place.",

    facts: [
        { label: "First section opened", value: "1838" },
        { label: "Named after", value: "Lord Dufferin" },
        { label: "Famous view", value: "St. Lawrence River" }
    ],

    address: "Rue des Carrières, Québec City, Québec, Canada",
    openingHours: "Public boardwalk generally accessible daily; temporary restrictions may apply.",
    travelTip: "Visit around sunset for beautiful river views and photographs of Château Frontenac. During winter, check conditions because the boardwalk can become slippery."
},

{
    id: "ljubljana-castle",
    name: "Ljubljana Castle",
    city: "Ljubljana",
    country: "Slovenia",
    image: "../images/ljubljana-castle.jpg",

    intro: "Discover Ljubljana Castle, a magnificent historic fortress rising above Slovenia's capital. With its beautiful courtyards, fascinating exhibitions, and spectacular viewpoints, the castle offers an unforgettable journey through the city's past.",

    history: "Ljubljana Castle has medieval origins, with a fortress documented on the hill during the Middle Ages. Much of the present castle complex developed during the fifteenth and sixteenth centuries under the Habsburgs. Over time, the building served various purposes, including military and prison functions. Today, it is one of Ljubljana's most important cultural landmarks.",

    facts: [
        { label: "Origins", value: "Medieval period" },
        { label: "Location", value: "Castle Hill" },
        { label: "Known for", value: "Historic exhibitions and city views" }
    ],

    address: "Grajska planota 1, Ljubljana, Slovenia",
    openingHours: "Castle, funicular, and exhibition hours vary by season; check the official website.",
    travelTip: "Take the funicular or walk up Castle Hill for beautiful views. Explore the castle grounds and visit the viewing tower if available."
},

{
    id: "dragon-bridge",
    name: "Dragon Bridge",
    city: "Ljubljana",
    country: "Slovenia",
    image: "../images/dragon-bridge.jpg",

    intro: "Visit Dragon Bridge, one of Ljubljana's most recognizable landmarks. Decorated with impressive dragon statues, the bridge has become an important symbol of the city and its legendary dragon.",

    history: "Dragon Bridge was completed in 1901 during the Austro-Hungarian period. Originally named the Jubilee Bridge of Emperor Franz Joseph I, it was an important early example of reinforced concrete bridge construction. Its decorative dragon statues helped establish the bridge as one of Ljubljana's most famous landmarks.",

    facts: [
        { label: "Completed", value: "1901" },
        { label: "Famous feature", value: "Dragon statues" },
        { label: "River", value: "Ljubljanica" }
    ],

    address: "Zmajski most, Ljubljana, Slovenia",
    openingHours: "Public bridge generally accessible at all times.",
    travelTip: "Photograph the famous dragon statues and explore the nearby Central Market. The bridge is especially beautiful in the early morning."
},

{
    id: "triple-bridge",
    name: "Triple Bridge",
    city: "Ljubljana",
    country: "Slovenia",
    image: "../images/triple-bridge.jpg",

    intro: "Explore Triple Bridge, an extraordinary architectural landmark connecting Ljubljana's historic center with Prešeren Square. Its three elegant bridges create one of the city's most recognizable urban spaces.",

    history: "The central stone bridge was completed in 1842. During the early 1930s, renowned Slovenian architect Jože Plečnik added two pedestrian bridges alongside the original structure, creating the distinctive Triple Bridge ensemble. The project became one of Plečnik's most celebrated contributions to Ljubljana's cityscape.",

    facts: [
        { label: "Central bridge completed", value: "1842" },
        { label: "Side bridges added", value: "1930s" },
        { label: "Architect", value: "Jože Plečnik" }
    ],

    address: "Tromostovje, Ljubljana, Slovenia",
    openingHours: "Public bridges generally accessible at all times.",
    travelTip: "Walk across all three bridges and explore the riverside cafés. Visit around sunset for beautiful views of the old town."
},

{
    id: "preseren-square",
    name: "Prešeren Square",
    city: "Ljubljana",
    country: "Slovenia",
    image: "../images/preseren-square.jpg",

    intro: "Discover Prešeren Square, the lively heart of Ljubljana. Surrounded by elegant architecture and historic landmarks, this beautiful public square is a popular meeting place for residents and visitors.",

    history: "Prešeren Square developed into an important urban space during the nineteenth century. It was named in honor of France Prešeren, Slovenia's celebrated national poet. His monument was unveiled in 1905. The square is also known for the Franciscan Church of the Annunciation and its connection to the Triple Bridge.",

    facts: [
        { label: "Named after", value: "France Prešeren" },
        { label: "Monument unveiled", value: "1905" },
        { label: "Nearby landmark", value: "Triple Bridge" }
    ],

    address: "Prešernov trg, Ljubljana, Slovenia",
    openingHours: "Public square generally accessible at all times.",
    travelTip: "Explore the square and admire the colorful Franciscan Church. It is a convenient starting point for walking through Ljubljana's historic center."
},

{
    id: "tivoli-park-ljubljana",
    name: "Tivoli Park",
    city: "Ljubljana",
    country: "Slovenia",
    image: "../images/tivoli-park-ljubljana.jpg",

    intro: "Escape into Tivoli Park, Ljubljana's largest and most beloved urban green space. With its tree-lined paths, landscaped gardens, and peaceful atmosphere, the park is a wonderful place to relax and explore nature.",

    history: "Tivoli Park was developed in the early nineteenth century, combining earlier landscaped grounds into a major public park. During the twentieth century, architect Jože Plečnik contributed to its design, including the famous Jakopič Promenade. Today, Tivoli Park remains an important recreational and cultural destination.",

    facts: [
        { label: "Developed", value: "Early nineteenth century" },
        { label: "Famous promenade", value: "Jakopič Promenade" },
        { label: "Known for", value: "Gardens and walking paths" }
    ],

    address: "Tivoli Park, Ljubljana, Slovenia",
    openingHours: "Public park generally accessible daily; individual facilities have separate hours.",
    travelTip: "Walk along the Jakopič Promenade and explore the park's gardens. Visit during daylight for a peaceful break from the city center."
},

{
    id: "ljubljana-central-market",
    name: "Ljubljana Central Market",
    city: "Ljubljana",
    country: "Slovenia",
    image: "../images/ljubljana-central-market.jpg",

    intro: "Experience Ljubljana Central Market, a lively destination filled with fresh produce, local specialties, and traditional Slovenian food. Located beside the Ljubljanica River, the market combines everyday local life with beautiful architecture.",

    history: "Ljubljana's Central Market developed as an important commercial gathering place near the city's historic center. Architect Jože Plečnik designed the distinctive riverside market buildings during the twentieth century, with construction taking place in the 1940s. Today, the market remains a popular destination for residents and travelers.",

    facts: [
        { label: "Architect", value: "Jože Plečnik" },
        { label: "Market buildings", value: "1940s" },
        { label: "Known for", value: "Local food and produce" }
    ],

    address: "Vodnikov trg, Ljubljana, Slovenia",
    openingHours: "Market hours vary by day, season, and individual vendor; check current local information.",
    travelTip: "Visit during the morning to experience the market at its liveliest. Explore the stalls and discover traditional Slovenian ingredients and local specialties."
},

{
    id: "fort-lauderdale-beach",
    name: "Fort Lauderdale Beach",
    city: "Fort Lauderdale",
    country: "United States",
    image: "../images/fort-lauderdale-beach.jpg",

    intro: "Discover Fort Lauderdale Beach, one of South Florida's most beautiful coastal destinations. With its golden sand, turquoise Atlantic waters, and palm-lined promenade, the beach offers visitors a relaxing escape filled with sunshine and ocean views.",

    history: "Fort Lauderdale's coastline developed into a popular tourism destination during the twentieth century. As the city expanded, its beaches became an important part of South Florida's vacation culture. Improvements to the beachfront promenade and surrounding public spaces helped transform the area into a welcoming destination for residents and travelers.",

    facts: [
        { label: "Location", value: "Atlantic Ocean coast" },
        { label: "Known for", value: "Beaches and oceanfront promenade" },
        { label: "State", value: "Florida" }
    ],

    address: "A1A / North Fort Lauderdale Beach Boulevard, Fort Lauderdale, Florida, USA",
    openingHours: "Public beach access is generally available daily; lifeguard and facility hours vary.",
    travelTip: "Visit in the morning for a peaceful walk along the oceanfront promenade. Follow beach safety flags and local swimming guidance."
},

{
    id: "las-olas-boulevard",
    name: "Las Olas Boulevard",
    city: "Fort Lauderdale",
    country: "United States",
    image: "../images/las-olas-boulevard.jpg",

    intro: "Explore Las Olas Boulevard, one of Fort Lauderdale's most famous streets. Filled with restaurants, boutiques, galleries, and beautiful tropical scenery, this lively boulevard offers a wonderful combination of shopping, culture, and entertainment.",

    history: "Las Olas Boulevard developed as Fort Lauderdale expanded during the twentieth century. The boulevard gradually became an important commercial and cultural destination, connecting downtown neighborhoods with the barrier island and beachfront area. Today, it remains one of the city's most recognizable gathering places.",

    facts: [
        { label: "Location", value: "Central Fort Lauderdale" },
        { label: "Known for", value: "Shopping and restaurants" },
        { label: "Connects", value: "Downtown and beach areas" }
    ],

    address: "Las Olas Boulevard, Fort Lauderdale, Florida, USA",
    openingHours: "Public street generally accessible at all times; individual businesses have separate hours.",
    travelTip: "Explore the boulevard on foot and discover its shops, galleries, and cafés. Visit in the evening to experience its lively atmosphere."
},

{
    id: "bonnet-house",
    name: "Bonnet House Museum & Gardens",
    city: "Fort Lauderdale",
    country: "United States",
    image: "../images/bonnet-house.jpg",

    intro: "Visit Bonnet House Museum & Gardens, a remarkable historic estate surrounded by beautiful tropical landscapes. The property combines distinctive architecture, artistic heritage, and natural beauty near Fort Lauderdale's coastline.",

    history: "Bonnet House was built in 1920 as the winter residence of artist Frederic Clay Bartlett and his family. The estate later became closely associated with Frederic and his wife Evelyn Bartlett, who helped preserve its artistic collections and distinctive character. Today, Bonnet House operates as a museum and historic landmark.",

    facts: [
        { label: "Built", value: "1920" },
        { label: "Historic owner", value: "Frederic Clay Bartlett" },
        { label: "Known for", value: "Art, architecture, and gardens" }
    ],

    address: "900 N Birch Road, Fort Lauderdale, Florida, USA",
    openingHours: "Museum tours and garden hours vary; check the official website.",
    travelTip: "Explore the historic house and surrounding gardens. Check tour availability before visiting and allow time to appreciate the estate's natural surroundings."
},

{
    id: "hugh-taylor-birch-state-park",
    name: "Hugh Taylor Birch State Park",
    city: "Fort Lauderdale",
    country: "United States",
    image: "../images/hugh-taylor-birch-state-park.jpg",

    intro: "Discover Hugh Taylor Birch State Park, a peaceful natural oasis between the Atlantic Ocean and the Intracoastal Waterway. The park offers scenic walking trails, beautiful tropical landscapes, and opportunities to explore South Florida's natural environment.",

    history: "The park is named after Hugh Taylor Birch, who acquired coastal land in the Fort Lauderdale area during the early twentieth century. He donated the property to the State of Florida, helping preserve an important natural landscape as the surrounding city developed. The park opened to the public in 1954.",

    facts: [
        { label: "Opened", value: "1954" },
        { label: "Named after", value: "Hugh Taylor Birch" },
        { label: "Known for", value: "Coastal nature and recreation" }
    ],

    address: "3109 E Sunrise Boulevard, Fort Lauderdale, Florida, USA",
    openingHours: "Park hours and entrance fees may change; check Florida State Parks information.",
    travelTip: "Explore the nature trails and enjoy the peaceful tropical scenery. Bring water and check weather conditions before outdoor activities."
},

{
    id: "museum-of-discovery-and-science",
    name: "Museum of Discovery and Science",
    city: "Fort Lauderdale",
    country: "United States",
    image: "../images/museum-of-discovery-and-science.jpg",

    intro: "Explore the Museum of Discovery and Science, an exciting educational attraction in downtown Fort Lauderdale. Featuring interactive exhibits, science demonstrations, and immersive experiences, the museum inspires curiosity about technology, nature, and the world around us.",

    history: "The institution began in 1977 as the Discovery Center. It expanded over time and opened its larger downtown facility in 1992 under the Museum of Discovery and Science name. Today, the museum continues to provide educational programs and interactive exhibits focused on science and technology.",

    facts: [
        { label: "Origins", value: "1977" },
        { label: "Current facility opened", value: "1992" },
        { label: "Focus", value: "Science and education" }
    ],

    address: "401 SW 2nd Street, Fort Lauderdale, Florida, USA",
    openingHours: "Museum and theater schedules vary; check the official website.",
    travelTip: "Explore the hands-on exhibits and check the schedule for science demonstrations or IMAX screenings before your visit."
},

{
    id: "riverwalk-fort-lauderdale",
    name: "Riverwalk Fort Lauderdale",
    city: "Fort Lauderdale",
    country: "United States",
    image: "../images/riverwalk-fort-lauderdale.jpg",

    intro: "Walk along Riverwalk Fort Lauderdale, a beautiful waterfront promenade beside the New River. Surrounded by parks, cultural attractions, and downtown architecture, Riverwalk offers scenic views and a relaxing way to explore the city.",

    history: "The New River played an important role in the early development of Fort Lauderdale. As the city expanded, its waterfront became a center for transportation, commerce, and community life. Riverwalk developed through downtown revitalization efforts during the late twentieth century, transforming sections of the riverfront into accessible public spaces.",

    facts: [
        { label: "River", value: "New River" },
        { label: "Location", value: "Downtown Fort Lauderdale" },
        { label: "Known for", value: "Waterfront promenade and parks" }
    ],

    address: "Riverwalk, Fort Lauderdale, Florida, USA",
    openingHours: "Public promenade generally accessible daily; individual attractions and facilities have separate hours.",
    travelTip: "Explore Riverwalk around sunset to enjoy beautiful reflections on the New River. Discover nearby parks and cultural landmarks along the waterfront."
},

{
    id: "rainbow-row",
    name: "Rainbow Row",
    city: "Charleston",
    country: "United States",
    image: "../images/rainbow-row.jpg",

    intro: "Discover Rainbow Row, one of Charleston's most recognizable architectural landmarks. Featuring thirteen colorful historic houses along East Bay Street, this charming destination offers a beautiful glimpse into the city's architectural heritage.",

    history: "The historic buildings of Rainbow Row date primarily to the eighteenth century, when the surrounding area was closely connected to Charleston's commercial waterfront. During the twentieth century, preservation efforts helped restore the buildings and introduced their distinctive pastel colors. Today, Rainbow Row remains an enduring symbol of Charleston's historic character.",

    facts: [
        { label: "Number of houses", value: "13" },
        { label: "Location", value: "East Bay Street" },
        { label: "Known for", value: "Pastel-colored historic houses" }
    ],

    address: "79–107 East Bay Street, Charleston, South Carolina, USA",
    openingHours: "Public street generally accessible at all times; houses are private residences.",
    travelTip: "Visit during the morning for beautiful natural light and quieter streets. Respect the privacy of residents while photographing the historic buildings."
},

{
    id: "charleston-waterfront-park",
    name: "Waterfront Park",
    city: "Charleston",
    country: "United States",
    image: "../images/charleston-waterfront-park.jpg",

    intro: "Explore Waterfront Park, a peaceful public space overlooking Charleston Harbor. With beautiful gardens, waterfront walking paths, shaded seating areas, and the famous Pineapple Fountain, the park is a wonderful destination for relaxation.",

    history: "Charleston's waterfront was historically an important center of maritime commerce. During the late twentieth century, redevelopment efforts transformed part of the former commercial waterfront into a welcoming public park. Waterfront Park opened in 1990 and has since become one of Charleston's most beloved public spaces.",

    facts: [
        { label: "Opened", value: "1990" },
        { label: "Famous landmark", value: "Pineapple Fountain" },
        { label: "Known for", value: "Gardens and harbor views" }
    ],

    address: "1 Vendue Range, Charleston, South Carolina, USA",
    openingHours: "Public park access is subject to local operating hours and regulations.",
    travelTip: "Enjoy a relaxing walk along the waterfront and photograph the Pineapple Fountain. Visit around sunset for beautiful colors over Charleston Harbor."
},

{
    id: "charleston-city-market",
    name: "Charleston City Market",
    city: "Charleston",
    country: "United States",
    image: "../images/charleston-city-market.jpg",

    intro: "Experience Charleston City Market, a lively historic destination in the heart of the city. Filled with local artisans, handmade crafts, traditional sweetgrass baskets, and regional products, the market celebrates Charleston's cultural heritage.",

    history: "Charleston City Market developed on land reserved for public market purposes in 1788. The market officially opened in 1807, and its historic market buildings developed throughout the nineteenth century. Today, it continues to support local artisans and preserve important regional traditions, including sweetgrass basket weaving associated with Gullah Geechee heritage.",

    facts: [
        { label: "Opened", value: "1807" },
        { label: "Historic location", value: "Market Street" },
        { label: "Known for", value: "Local crafts and sweetgrass baskets" }
    ],

    address: "188 Meeting Street, Charleston, South Carolina, USA",
    openingHours: "Market hours vary by day, season, and special events; check the official website.",
    travelTip: "Explore the market during the morning and take time to discover traditional handmade crafts. Speak with local artisans to learn more about Charleston's cultural heritage."
},

{
    id: "charleston-battery",
    name: "The Battery and White Point Garden",
    city: "Charleston",
    country: "United States",
    image: "../images/charleston-battery.jpg",

    intro: "Discover The Battery and White Point Garden, one of Charleston's most picturesque historic waterfront areas. Surrounded by elegant mansions, mature oak trees, and scenic harbor views, this destination combines natural beauty with architectural history.",

    history: "The southern tip of Charleston's historic peninsula has played an important role in the city's development for centuries. White Point Garden opened as a public garden in 1837, while the surrounding waterfront evolved throughout the nineteenth century. Today, the area is celebrated for its historic architecture, public green spaces, and beautiful coastal scenery.",

    facts: [
        { label: "Garden opened", value: "1837" },
        { label: "Location", value: "Southern Charleston peninsula" },
        { label: "Known for", value: "Historic mansions and waterfront views" }
    ],

    address: "2 Murray Boulevard, Charleston, South Carolina, USA",
    openingHours: "Public garden and waterfront access are subject to local regulations and temporary closures.",
    travelTip: "Walk along the waterfront promenade and explore the shaded paths of White Point Garden. Respect private residential properties while admiring the historic architecture."
},

{
    id: "fort-sumter",
    name: "Fort Sumter",
    city: "Charleston",
    country: "United States",
    image: "../images/fort-sumter.jpg",

    intro: "Discover Fort Sumter, an important American historical landmark located in Charleston Harbor. Preserved by the National Park Service, the site provides visitors with an opportunity to learn about a defining period in United States history.",

    history: "Fort Sumter was constructed during the nineteenth century and became internationally significant in April 1861, when the opening engagement of the American Civil War took place there. The conflict profoundly changed the United States and its relationship with slavery, freedom, and national unity. Today, Fort Sumter is preserved as an educational historical site where visitors can reflect on the consequences of the war.",

    facts: [
        { label: "Historical significance", value: "Beginning of the American Civil War" },
        { label: "Key historical year", value: "1861" },
        { label: "Managed by", value: "National Park Service" }
    ],

    address: "Fort Sumter Visitor Center, 340 Concord Street, Charleston, South Carolina, USA",
    openingHours: "Access to Fort Sumter depends on ferry schedules, weather conditions, and National Park Service operating hours.",
    travelTip: "Check ferry availability and official visitor information before your trip. Explore the educational exhibitions to better understand the site's historical significance."
},

{
    id: "south-carolina-aquarium",
    name: "South Carolina Aquarium",
    city: "Charleston",
    country: "United States",
    image: "../images/south-carolina-aquarium.jpg",

    intro: "Explore the South Carolina Aquarium, an inspiring educational attraction overlooking Charleston Harbor. Featuring fascinating marine animals, freshwater habitats, interactive exhibitions, and conservation programs, the aquarium offers an exciting journey into the natural world.",

    history: "The South Carolina Aquarium opened in May 2000, creating a major destination dedicated to wildlife education and environmental conservation. Over the years, the aquarium expanded its educational programs and developed important initiatives focused on protecting marine wildlife. Its sea turtle rehabilitation program has become a significant part of its conservation mission.",

    facts: [
        { label: "Opened", value: "2000" },
        { label: "Location", value: "Charleston Harbor" },
        { label: "Focus", value: "Marine education and wildlife conservation" }
    ],

    address: "100 Aquarium Wharf, Charleston, South Carolina, USA",
    openingHours: "Aquarium admission hours and special programs may vary; check the official website.",
    travelTip: "Explore the marine exhibitions and visit the Sea Turtle Care Center. Check ticket availability and educational program schedules before your visit."
},

{
    id: "falls-park-reedy",
    name: "Falls Park on the Reedy",
    city: "Greenville",
    country: "United States",
    image: "../images/falls-park-reedy.jpg",

    intro: "Discover Falls Park on the Reedy, a remarkable natural destination located in the heart of downtown Greenville. Featuring beautiful waterfalls, landscaped gardens, and the elegant Liberty Bridge, the park offers an unforgettable combination of urban life and natural scenery.",

    history: "The Reedy River played an important role in Greenville's industrial development. For decades, the waterfalls were largely hidden beneath the Camperdown Bridge. Community restoration efforts helped reclaim the river landscape, and the bridge was removed in 2002. The redevelopment transformed the area into one of Greenville's most celebrated public spaces.",

    facts: [
        { label: "River", value: "Reedy River" },
        { label: "Historic bridge removed", value: "2002" },
        { label: "Famous landmark", value: "Liberty Bridge" }
    ],

    address: "601 S Main Street, Greenville, South Carolina, USA",
    openingHours: "Park access is subject to local operating hours and regulations.",
    travelTip: "Walk across Liberty Bridge for beautiful views of the waterfalls. Explore the gardens and nearby downtown streets."
},

{
    id: "greenville-main-street",
    name: "Downtown Main Street",
    city: "Greenville",
    country: "United States",
    image: "../images/greenville-main-street.jpg",

    intro: "Explore Downtown Main Street, the lively heart of Greenville. With shaded sidewalks, attractive architecture, local boutiques, restaurants, and public art, this welcoming destination captures the city's modern character and Southern charm.",

    history: "Main Street developed as Greenville's commercial center during the nineteenth and twentieth centuries. During the 1970s, urban revitalization efforts led by local officials and landscape architect Lawrence Halprin introduced wider sidewalks, trees, and pedestrian-friendly public spaces. These improvements helped transform downtown Greenville into a vibrant cultural and commercial destination.",

    facts: [
        { label: "Location", value: "Downtown Greenville" },
        { label: "Major revitalization", value: "1970s" },
        { label: "Designer", value: "Lawrence Halprin" }
    ],

    address: "Main Street, Greenville, South Carolina, USA",
    openingHours: "Public street generally accessible at all times; individual businesses have separate hours.",
    travelTip: "Explore Main Street on foot and discover local shops, cafés, and public artwork. Continue toward Falls Park for beautiful riverside scenery."
},

{
    id: "swamp-rabbit-trail",
    name: "Swamp Rabbit Trail",
    city: "Greenville",
    country: "United States",
    image: "../images/swamp-rabbit-trail.jpg",

    intro: "Discover the Swamp Rabbit Trail, a scenic recreational network connecting Greenville with nearby communities. Following riverside landscapes and sections of a former railroad corridor, the trail offers wonderful opportunities for walking, cycling, and enjoying the outdoors.",

    history: "The trail takes its name from a historic railroad associated with Greenville County. After railway operations ended, local organizations and community partners worked to transform the former transportation corridor into a recreational greenway. The trail officially opened in 2009 and has expanded into an important regional connection.",

    facts: [
        { label: "Opened", value: "2009" },
        { label: "Origins", value: "Former railroad corridor" },
        { label: "Connects", value: "Greenville and Travelers Rest" }
    ],

    address: "Swamp Rabbit Trail, Greenville, South Carolina, USA",
    openingHours: "Trail access is subject to local regulations and temporary closures.",
    travelTip: "Explore a section of the trail near downtown Greenville. Follow posted signs, respect other trail users, and bring water for longer walks."
},

{
    id: "greenville-museum-art",
    name: "Greenville County Museum of Art",
    city: "Greenville",
    country: "United States",
    image: "../images/greenville-museum-art.jpg",

    intro: "Visit the Greenville County Museum of Art, an important cultural destination celebrating American artistic heritage. Located within Heritage Green, the museum features paintings, regional collections, and exhibitions exploring different periods of American art.",

    history: "The museum developed through local efforts to establish a permanent institution dedicated to visual arts. Its modern facility opened in March 1974, providing improved spaces for exhibitions and artwork preservation. Over time, the museum became particularly well known for its collection of works by American artist Andrew Wyeth.",

    facts: [
        { label: "Current facility opened", value: "1974" },
        { label: "Famous collection", value: "Andrew Wyeth" },
        { label: "Focus", value: "American art" }
    ],

    address: "420 College Street, Greenville, South Carolina, USA",
    openingHours: "Museum hours and exhibition schedules vary; check the official website.",
    travelTip: "Allow time to explore the American art collections and temporary exhibitions. Visit other nearby cultural attractions within Heritage Green."
},

{
    id: "greenville-zoo",
    name: "Greenville Zoo",
    city: "Greenville",
    country: "United States",
    image: "../images/greenville-zoo.jpg",

    intro: "Discover Greenville Zoo, an educational wildlife destination located within Cleveland Park. Surrounded by green spaces, the zoo offers opportunities to learn about fascinating animals, natural habitats, and the importance of wildlife conservation.",

    history: "Greenville Zoo opened in 1960 as a small zoological attraction featuring native animals. Over the following decades, the institution expanded its animal habitats and educational programs. Today, the zoo contributes to wildlife education and conservation while providing an engaging experience for residents and visitors.",

    facts: [
        { label: "Opened", value: "1960" },
        { label: "Location", value: "Cleveland Park" },
        { label: "Focus", value: "Wildlife education and conservation" }
    ],

    address: "150 Cleveland Park Drive, Greenville, South Carolina, USA",
    openingHours: "Zoo admission hours vary by season and special events; check the official website.",
    travelTip: "Visit during the morning and explore the educational exhibits. Combine your zoo visit with a peaceful walk through Cleveland Park."
},

{
    id: "paris-mountain-state-park",
    name: "Paris Mountain State Park",
    city: "Greenville",
    country: "United States",
    image: "../images/paris-mountain-state-park.jpg",

    intro: "Escape into Paris Mountain State Park, a beautiful natural retreat located near Greenville. Featuring forested hills, peaceful lakes, and scenic walking trails, the park offers visitors an opportunity to discover the natural beauty of South Carolina's Upstate region.",

    history: "Paris Mountain State Park was developed during the 1930s by the Civilian Conservation Corps, a program established during the Great Depression. Workers created recreational facilities and helped preserve the area's natural landscapes. Today, the park continues to protect local habitats while providing opportunities for outdoor education and recreation.",

    facts: [
        { label: "Developed", value: "1930s" },
        { label: "Historic organization", value: "Civilian Conservation Corps" },
        { label: "Known for", value: "Forests, lakes, and nature trails" }
    ],

    address: "2401 State Park Road, Greenville, South Carolina, USA",
    openingHours: "Park hours, admission fees, and facility availability may vary; check South Carolina State Parks information.",
    travelTip: "Explore the marked walking trails and enjoy the peaceful lakeside scenery. Bring drinking water and check weather conditions before visiting."
},

{
    id: "duluth-aerial-lift-bridge",
    name: "Aerial Lift Bridge",
    city: "Duluth",
    country: "United States",
    image: "../images/duluth-aerial-lift-bridge.jpg",

    intro: "Discover the Aerial Lift Bridge, Duluth's most recognizable architectural landmark. Spanning the Duluth Ship Canal, this remarkable bridge connects the city's waterfront with Minnesota Point while allowing large commercial vessels to enter and leave the harbor.",

    history: "The original bridge opened in 1905 as an aerial transporter bridge. As transportation demands increased, the structure was modified into a vertical lift bridge, operating in its new configuration from 1930. Today, it remains an important part of Duluth's transportation network and maritime identity.",

    facts: [
        { label: "Originally opened", value: "1905" },
        { label: "Lift configuration", value: "1930" },
        { label: "Crosses", value: "Duluth Ship Canal" }
    ],

    address: "South Lake Avenue, Duluth, Minnesota, USA",
    openingHours: "Public crossing access depends on bridge operations, maintenance, and local regulations.",
    travelTip: "Watch the bridge from designated waterfront viewing areas and enjoy the impressive sight of ships passing through the canal."
},

{
    id: "duluth-canal-park",
    name: "Canal Park",
    city: "Duluth",
    country: "United States",
    image: "../images/duluth-canal-park.jpg",

    intro: "Explore Canal Park, a vibrant waterfront neighborhood beside Lake Superior. With historic buildings, scenic walking paths, local shops, and beautiful harbor views, the district is one of Duluth's most popular gathering places.",

    history: "Canal Park developed as an industrial and commercial district closely connected to Duluth's shipping industry. During the late twentieth century, redevelopment projects transformed former warehouses and industrial spaces into visitor attractions, restaurants, and public recreational areas. The neighborhood now celebrates both its maritime heritage and natural surroundings.",

    facts: [
        { label: "Location", value: "Lake Superior waterfront" },
        { label: "Historic function", value: "Industrial and warehouse district" },
        { label: "Known for", value: "Lakewalk and harbor views" }
    ],

    address: "Canal Park Drive, Duluth, Minnesota, USA",
    openingHours: "Public neighborhood access is generally available at all times; individual businesses have separate hours.",
    travelTip: "Explore the waterfront on foot and discover the historic buildings. Stay on designated paths and follow local weather advisories near the lake."
},

{
    id: "glensheen-mansion",
    name: "Glensheen Mansion",
    city: "Duluth",
    country: "United States",
    image: "../images/glensheen-mansion.jpg",

    intro: "Visit Glensheen Mansion, a magnificent historic estate overlooking Lake Superior. Featuring beautifully preserved interiors, elegant architecture, and landscaped gardens, the mansion offers a fascinating glimpse into Duluth's early twentieth-century history.",

    history: "Glensheen was constructed between 1905 and 1908 for the Congdon family. Its elaborate design reflected the prosperity associated with Duluth's industrial development during the Gilded Age. The estate is now owned by the University of Minnesota Duluth and operates as a historic house museum.",

    facts: [
        { label: "Construction period", value: "1905–1908" },
        { label: "Number of rooms", value: "39" },
        { label: "Historic owners", value: "Congdon family" }
    ],

    address: "3300 London Road, Duluth, Minnesota, USA",
    openingHours: "Tour schedules and estate access vary by season; check the official website.",
    travelTip: "Explore the historic interiors and allow time to enjoy the surrounding gardens. Check tour availability before visiting."
},

{
    id: "great-lakes-aquarium",
    name: "Great Lakes Aquarium",
    city: "Duluth",
    country: "United States",
    image: "../images/great-lakes-aquarium.jpg",

    intro: "Discover the Great Lakes Aquarium, an educational waterfront attraction dedicated to aquatic environments. Through wildlife exhibits and interactive experiences, visitors can explore freshwater ecosystems and learn about the importance of protecting aquatic habitats.",

    history: "The Great Lakes Aquarium opened on Duluth's waterfront in 2000. It was established to provide educational experiences focused on aquatic ecosystems, particularly freshwater environments. Since opening, the institution has continued developing exhibitions and programs that encourage curiosity about the natural world.",

    facts: [
        { label: "Opened", value: "2000" },
        { label: "Location", value: "Duluth waterfront" },
        { label: "Focus", value: "Aquatic ecosystems and education" }
    ],

    address: "353 Harbor Drive, Duluth, Minnesota, USA",
    openingHours: "Aquarium admission hours and educational programs may vary; check the official website.",
    travelTip: "Allow time to explore the freshwater exhibits and interactive displays. The aquarium is also a wonderful indoor destination during colder weather."
},

{
    id: "enger-tower",
    name: "Enger Tower",
    city: "Duluth",
    country: "United States",
    image: "../images/enger-tower.jpg",

    intro: "Discover Enger Tower, a historic stone observation tower located within Enger Park. Surrounded by peaceful gardens and beautiful natural scenery, the tower offers impressive views of Duluth, its harbor, and Lake Superior.",

    history: "Enger Park was developed with financial contributions from businessman Burt Enger, who supported the creation of public recreational spaces in Duluth. Enger Tower was constructed in his honor and dedicated in 1939. Today, the park remains an important destination for recreation, cultural connections, and panoramic views.",

    facts: [
        { label: "Built", value: "1939" },
        { label: "Named after", value: "Burt Enger" },
        { label: "Known for", value: "Panoramic city and lake views" }
    ],

    address: "Enger Park, Duluth, Minnesota, USA",
    openingHours: "Tower and park facilities are subject to seasonal closures and weather conditions.",
    travelTip: "Visit during clear weather for beautiful views across the harbor. Explore the surrounding gardens and check seasonal access information."
},

{
    id: "lake-superior-maritime-center",
    name: "Lake Superior Maritime Visitor Center",
    city: "Duluth",
    country: "United States",
    image: "../images/lake-superior-maritime-center.jpg",

    intro: "Explore the Lake Superior Maritime Visitor Center, an educational attraction located beside the Duluth Ship Canal. Featuring historical exhibits, ship models, and information about Great Lakes navigation, the center reveals the fascinating world of maritime transportation.",

    history: "Duluth developed into an important shipping center through its connection to the Great Lakes transportation network. The visitor center preserves and interprets this maritime heritage, presenting the history of commercial shipping and harbor development. It is operated by the United States Army Corps of Engineers.",

    facts: [
        { label: "Location", value: "Duluth Ship Canal" },
        { label: "Operated by", value: "U.S. Army Corps of Engineers" },
        { label: "Focus", value: "Great Lakes maritime history" }
    ],

    address: "600 Canal Park Drive, Duluth, Minnesota, USA",
    openingHours: "Visitor center hours vary by season; check official operating information.",
    travelTip: "Explore the maritime exhibitions and combine your visit with a walk through Canal Park. Watch passing vessels from designated public viewing areas."
},

{
    id: "turku-castle",
    name: "Turku Castle",
    city: "Turku",
    country: "Finland",
    image: "../images/turku-castle.jpg",

    intro: "Discover Turku Castle, one of Finland's most impressive historical landmarks. Located near the mouth of the Aura River, this magnificent medieval fortress features historic halls, exhibitions, courtyards, and fascinating architectural details.",

    history: "Construction of Turku Castle began during the 1280s, when Finland formed part of the Kingdom of Sweden. Over the centuries, the fortress developed into an important administrative center and Renaissance residence. It also served several other functions, including that of a prison. Today, the castle preserves and presents centuries of regional history.",

    facts: [
        { label: "Construction began", value: "1280s" },
        { label: "Location", value: "Mouth of the Aura River" },
        { label: "Known for", value: "Medieval and Renaissance architecture" }
    ],

    address: "Linnankatu 80, Turku, Finland",
    openingHours: "Castle admission hours and exhibition schedules vary; check the official website.",
    travelTip: "Allow plenty of time to explore the historic rooms and exhibitions. Combine your visit with a walk along the Aura River."
},

{
    id: "turku-cathedral",
    name: "Turku Cathedral",
    city: "Turku",
    country: "Finland",
    image: "../images/turku-cathedral.jpg",

    intro: "Discover Turku Cathedral, an extraordinary medieval landmark standing near the Aura River. With its impressive brick architecture and prominent tower, the cathedral represents centuries of Finnish religious, cultural, and architectural history.",

    history: "Turku Cathedral was consecrated in 1300 and gradually expanded during the following centuries. The building experienced several fires and periods of reconstruction, including restoration following the Great Fire of Turku in 1827. Today, it remains an important national religious landmark and the principal church of Finland's Evangelical Lutheran Church.",

    facts: [
        { label: "Consecrated", value: "1300" },
        { label: "Architectural heritage", value: "Medieval architecture" },
        { label: "Significance", value: "Finland's national shrine" }
    ],

    address: "Tuomiokirkonkatu 1, Turku, Finland",
    openingHours: "Closed for renovation from February 9, 2026, with reopening scheduled for December 2, 2028. Check the official website for updates.",
    travelTip: "Explore the surrounding historic district and admire the cathedral from accessible public areas during renovation. Follow local access restrictions."
},

{
    id: "turku-market-hall",
    name: "Turku Market Hall",
    city: "Turku",
    country: "Finland",
    image: "../images/turku-market-hall.jpg",

    intro: "Experience Turku Market Hall, a welcoming historic destination filled with traditional Finnish food, fresh ingredients, local specialties, and charming cafés. Its distinctive architecture creates a wonderful atmosphere in the heart of the city.",

    history: "Turku Market Hall opened in 1896 and was designed by Finnish architect Gustaf Nyström. The building became an important commercial gathering place for residents and local merchants. As Finland's second-oldest market hall, it continues to preserve traditional market culture while welcoming modern businesses.",

    facts: [
        { label: "Opened", value: "1896" },
        { label: "Architect", value: "Gustaf Nyström" },
        { label: "Known for", value: "Finnish food and local products" }
    ],

    address: "Eerikinkatu 16, Turku, Finland",
    openingHours: "Market and individual vendor hours may vary; check the official website.",
    travelTip: "Visit during the morning to discover local specialties and traditional Finnish pastries. Take time to explore the beautiful historic interior."
},

{
    id: "aboa-vetus-ars-nova",
    name: "Aboa Vetus Ars Nova",
    city: "Turku",
    country: "Finland",
    image: "../images/aboa-vetus-ars-nova.jpg",

    intro: "Explore Aboa Vetus Ars Nova, a remarkable museum where medieval archaeology meets contemporary art. Visitors can discover excavated remains of old Turku and explore artistic exhibitions within the historic Rettig Palace.",

    history: "Archaeological excavations during the 1990s revealed remains of medieval buildings beneath the grounds of Rettig Palace. The museum opened in 1995, combining archaeological discoveries with contemporary art. Its collections and exhibitions provide a distinctive connection between Turku's historic development and modern creative expression.",

    facts: [
        { label: "Opened", value: "1995" },
        { label: "Location", value: "Rettig Palace" },
        { label: "Focus", value: "Archaeology and contemporary art" }
    ],

    address: "Itäinen Rantakatu 4–6, Turku, Finland",
    openingHours: "Museum admission hours and temporary exhibitions may vary; check the official website.",
    travelTip: "Explore both the archaeological remains and contemporary art exhibitions. Allow time to appreciate the contrast between medieval history and modern creativity."
},

{
    id: "forum-marinum",
    name: "Forum Marinum",
    city: "Turku",
    country: "Finland",
    image: "../images/forum-marinum.jpg",

    intro: "Discover Forum Marinum, a fascinating maritime museum located beside the Aura River. Featuring historic vessels, nautical collections, and educational exhibitions, the museum explores Finland's connection to the sea and its important maritime traditions.",

    history: "Forum Marinum began operating in 1999, bringing together maritime museum traditions and collections associated with Turku. The center was established to preserve Finland's maritime cultural heritage and present the history of seafaring. Its museum ships and exhibitions illustrate the importance of maritime transportation, engineering, and exploration.",

    facts: [
        { label: "Opened", value: "1999" },
        { label: "Famous museum ship", value: "Suomen Joutsen" },
        { label: "Focus", value: "Finnish maritime heritage" }
    ],

    address: "Linnankatu 72, Turku, Finland",
    openingHours: "Museum and museum ship schedules vary by season; check the official website.",
    travelTip: "Explore the maritime exhibitions and check which museum ships are open to visitors. Combine your visit with nearby Turku Castle."
},

{
    id: "luostarinmaki-museum",
    name: "Luostarinmäki Museum",
    city: "Turku",
    country: "Finland",
    image: "../images/luostarinmaki-museum.jpg",

    intro: "Step into the past at Luostarinmäki Museum, a remarkable open-air museum preserving historic wooden buildings and traditional workshops. Its peaceful lanes and authentic surroundings reveal how ordinary residents lived and worked in earlier centuries.",

    history: "The historic wooden neighborhood of Luostarinmäki survived the Great Fire of Turku in 1827. Its preserved buildings provide valuable insight into the city's residential architecture and everyday life before modern redevelopment. The area was later transformed into a museum dedicated to traditional crafts, local history, and cultural preservation.",

    facts: [
        { label: "Survived", value: "Great Fire of Turku, 1827" },
        { label: "Museum type", value: "Open-air cultural history museum" },
        { label: "Known for", value: "Historic wooden houses and traditional crafts" }
    ],

    address: "Vartiovuorenkatu 2, Turku, Finland",
    openingHours: "Museum opening hours and workshop demonstrations vary by season; check the official website.",
    travelTip: "Explore the historic lanes and traditional workshops at a relaxed pace. Check the museum's schedule for craft demonstrations and guided tours."
},

{
    id: "tacoma-museum-of-glass",
    name: "Museum of Glass",
    city: "Tacoma",
    country: "United States",
    image: "../images/tacoma-museum-of-glass.jpg",

    intro: "Discover the Museum of Glass, an extraordinary contemporary art museum located along Tacoma's waterfront. Featuring impressive glass sculptures, creative exhibitions, and live glassmaking demonstrations, the museum celebrates the imagination and craftsmanship behind this remarkable artistic medium.",

    history: "The Museum of Glass opened in July 2002 as part of Tacoma's cultural and waterfront redevelopment. The institution became an important destination for contemporary glass art, showcasing works by internationally recognized artists and emerging talents. Its distinctive architectural cone houses a working glassmaking studio.",

    facts: [
        { label: "Opened", value: "2002" },
        { label: "Location", value: "Tacoma waterfront" },
        { label: "Focus", value: "Contemporary glass art" }
    ],

    address: "1801 Dock Street, Tacoma, Washington, USA",
    openingHours: "Museum admission hours and glassmaking demonstrations vary; check the official website.",
    travelTip: "Explore the glass art exhibitions and watch demonstrations from designated visitor areas. Combine your visit with the nearby Chihuly Bridge of Glass."
},

{
    id: "point-defiance-park",
    name: "Point Defiance Park",
    city: "Tacoma",
    country: "United States",
    image: "../images/point-defiance-park.jpg",

    intro: "Escape into Point Defiance Park, one of Tacoma's most remarkable natural destinations. Featuring extensive forests, colorful gardens, peaceful walking trails, and beautiful coastal scenery, the park offers a wonderful opportunity to experience the natural environment of the Pacific Northwest.",

    history: "Point Defiance began developing as a public park in 1888, when Tacoma received permission to use federally owned land for recreational purposes. The property became city-owned in 1905. Over the following decades, gardens and recreational facilities were established while significant natural landscapes were preserved.",

    facts: [
        { label: "Established", value: "1888" },
        { label: "Area", value: "Approximately 760 acres" },
        { label: "Known for", value: "Forests, gardens, and coastal scenery" }
    ],

    address: "5400 N Pearl Street, Tacoma, Washington, USA",
    openingHours: "Park access and individual attraction hours vary; check Parks Tacoma information.",
    travelTip: "Explore the marked walking trails and landscaped gardens. Follow local signs and check weather conditions before visiting coastal areas."
},

{
    id: "washington-state-history-museum",
    name: "Washington State History Museum",
    city: "Tacoma",
    country: "United States",
    image: "../images/washington-state-history-museum.jpg",

    intro: "Discover the Washington State History Museum, an important educational destination in Tacoma's Museum District. Through historical artifacts, interactive exhibitions, and cultural stories, the museum explores the communities and events that shaped Washington State.",

    history: "The Washington State Historical Society developed museum collections to preserve and interpret the region's cultural heritage. Its current museum building opened in downtown Tacoma in August 1996. Today, the institution presents exhibitions exploring Indigenous histories, regional communities, transportation, and social change.",

    facts: [
        { label: "Current museum opened", value: "1996" },
        { label: "Location", value: "Tacoma Museum District" },
        { label: "Focus", value: "Washington State history" }
    ],

    address: "1911 Pacific Avenue, Tacoma, Washington, USA",
    openingHours: "Museum admission hours and exhibition schedules vary; check the official website.",
    travelTip: "Allow time to explore the historical collections and interactive exhibitions. Visit other nearby cultural landmarks along Pacific Avenue."
},

{
    id: "lemay-car-museum",
    name: "LeMay – America's Car Museum",
    city: "Tacoma",
    country: "United States",
    image: "../images/lemay-car-museum.jpg",

    intro: "Explore LeMay – America's Car Museum, an impressive destination celebrating the history of automobiles and transportation technology. Featuring classic vehicles, distinctive automotive designs, and educational exhibitions, the museum reveals how automobiles influenced American culture.",

    history: "The museum developed from efforts to preserve the automotive heritage associated with collector Harold LeMay. Its purpose-built Tacoma facility opened in June 2012. The institution presents historic vehicles and rotating exhibitions exploring automotive engineering, design, innovation, and transportation culture.",

    facts: [
        { label: "Opened", value: "2012" },
        { label: "Named after", value: "Harold LeMay" },
        { label: "Focus", value: "Automotive history and technology" }
    ],

    address: "2702 East D Street, Tacoma, Washington, USA",
    openingHours: "Museum admission hours and special exhibitions vary; check the official website.",
    travelTip: "Explore the different exhibition floors and discover how automotive design evolved over time. Check the schedule for temporary exhibitions before visiting."
},

{
    id: "tacoma-wright-park",
    name: "Wright Park",
    city: "Tacoma",
    country: "United States",
    image: "../images/tacoma-wright-park.jpg",

    intro: "Discover Wright Park, a peaceful historic green space in Tacoma. With mature trees, landscaped gardens, beautiful sculptures, and the elegant W.W. Seymour Botanical Conservatory, the park provides a relaxing retreat from the surrounding urban environment.",

    history: "Wright Park originated in 1886 when Charles Barstow Wright and the Tacoma Land Company donated land for a public park. Landscape development continued during the following years, creating an important urban collection of trees and ornamental plants. The Seymour Conservatory opened in 1908, adding a distinctive architectural and botanical landmark.",

    facts: [
        { label: "Established", value: "1886" },
        { label: "Conservatory opened", value: "1908" },
        { label: "Known for", value: "Historic trees and botanical collections" }
    ],

    address: "501 South I Street, Tacoma, Washington, USA",
    openingHours: "Park and conservatory operating hours may differ; check Parks Tacoma information.",
    travelTip: "Explore the peaceful walking paths and discover the park's historic trees. Check the conservatory's opening hours before visiting."
},

{
    id: "tacoma-union-station",
    name: "Tacoma Union Station",
    city: "Tacoma",
    country: "United States",
    image: "../images/tacoma-union-station.jpg",

    intro: "Discover Tacoma Union Station, a magnificent architectural landmark reflecting the city's historic connection to American rail transportation. Its distinctive dome, elegant brick exterior, and impressive architectural details make it one of downtown Tacoma's most recognizable buildings.",

    history: "Tacoma Union Station was constructed between 1909 and 1911 during an important period of railroad expansion. The building served railway passengers for decades before its original transportation function ended. It was subsequently restored and adapted for use as a federal courthouse, preserving an important example of Tacoma's architectural heritage.",

    facts: [
        { label: "Completed", value: "1911" },
        { label: "Original purpose", value: "Railway passenger station" },
        { label: "Current function", value: "Federal courthouse" }
    ],

    address: "1717 Pacific Avenue, Tacoma, Washington, USA",
    openingHours: "This is an active federal courthouse undergoing modernization. Public access may be restricted; check official GSA information.",
    travelTip: "Admire the historic architecture from public sidewalks and explore the surrounding Museum District. Check official visitor information before planning an interior visit."
},



];