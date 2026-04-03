let currentGrade = '';
let currentSubject = '';
let currentQuizIndex = 0;
let score = 0;
let quizHistory = JSON.parse(localStorage.getItem('quizHistory')) || [];
let questionCount = 10;
let questionType = 'all';
let difficulty = 'mixed';
let timerEnabled = false;
let timerMinutes = 30;
let timerInterval = null;
let timeRemaining = 0;

// CBC Learning Areas by Level
const learningAreas = {
    prePrimary: ['language', 'mathematics', 'environmental', 'play', 'psychomotor'],
    lowerPrimary: ['literacy', 'mathematics', 'environmental', 'hygiene', 'religious', 'creative'],
    upperPrimary: ['english', 'kiswahili', 'mathematics', 'science', 'health', 'pretech', 'social', 'religious', 'creative'],
    juniorSecondary: ['english', 'kiswahili', 'mathematics', 'science', 'health', 'pretech', 'social', 'religious', 'creative', 'business', 'agriculture', 'lifeskills'],
    seniorSecondary: ['english', 'kiswahili', 'mathematics', 'biology', 'chemistry', 'physics', 'geography', 'history', 'business', 'computer']
};

const lessons = {
    pp1: {
        language: {
            title: 'Language Activities - Letters & Sounds',
            content: 'Let\'s learn letters and sounds! We start with the alphabet.',
            activities: [
                { type: 'text', content: '🅰️ Learn letter A' },
                { type: 'text', content: '🅱️ Learn letter B' },
                { type: 'text', content: '📖 Say the sounds' }
            ]
        },
        mathematics: {
            title: 'Mathematical Activities - Counting 1-10',
            content: 'Let\'s count! Numbers are fun!',
            activities: [
                { type: 'text', content: '1️⃣ Count to 5' },
                { type: 'text', content: '2️⃣ Count to 10' },
                { type: 'text', content: '🎈 Count objects' }
            ]
        },
        environmental: {
            title: 'Environmental Activities - Animals',
            content: 'Let\'s learn about animals around us!',
            activities: [
                { type: 'text', content: '🐕 Dog says woof' },
                { type: 'text', content: '🐱 Cat says meow' },
                { type: 'text', content: '🐄 Cow says moo' }
            ]
        },
        play: {
            title: 'Play Activities - Fun Games',
            content: 'Let\'s play and learn together!',
            activities: [
                { type: 'text', content: '⚽ Play with balls' },
                { type: 'text', content: '🎨 Draw and color' },
                { type: 'text', content: '🎵 Sing songs' }
            ]
        },
        psychomotor: {
            title: 'Psychomotor Activities - Movement',
            content: 'Let\'s move our bodies!',
            activities: [
                { type: 'text', content: '🏃 Run and jump' },
                { type: 'text', content: '✋ Clap hands' },
                { type: 'text', content: '💃 Dance' }
            ]
        }
    },
    pp2: {
        language: {
            title: 'Language Activities - Simple Words',
            content: 'Let\'s read simple words!',
            activities: [
                { type: 'text', content: '📖 Read: cat, dog, sun' },
                { type: 'text', content: '✍️ Write simple words' },
                { type: 'text', content: '🗣️ Say the words' }
            ]
        },
        mathematics: {
            title: 'Mathematical Activities - Addition',
            content: 'Let\'s add numbers!',
            activities: [
                { type: 'text', content: '➕ 1 + 1 = 2' },
                { type: 'text', content: '➕ 2 + 2 = 4' },
                { type: 'text', content: '🎯 Practice adding' }
            ]
        },
        environmental: {
            title: 'Environmental Activities - Plants',
            content: 'Let\'s learn about plants!',
            activities: [
                { type: 'text', content: '🌱 Plants grow' },
                { type: 'text', content: '🌻 Flowers are beautiful' },
                { type: 'text', content: '🌳 Trees are big' }
            ]
        },
        play: {
            title: 'Play Activities - Creative Play',
            content: 'Let\'s be creative!',
            activities: [
                { type: 'text', content: '🎨 Paint pictures' },
                { type: 'text', content: '🧩 Solve puzzles' },
                { type: 'text', content: '🎭 Act stories' }
            ]
        },
        psychomotor: {
            title: 'Psychomotor Activities - Coordination',
            content: 'Let\'s improve our coordination!',
            activities: [
                { type: 'text', content: '⚽ Kick a ball' },
                { type: 'text', content: '✂️ Cut with scissors' },
                { type: 'text', content: '✏️ Draw lines' }
            ]
        }
    },
    grade1: {
        literacy: {
            title: 'Literacy Activities - Letter Sounds',
            content: 'Let\'s learn letter sounds and simple words! We use letters to read and write.',
            activities: [
                { type: 'text', content: '🅰️ A says "ah" - Apple, Ant' },
                { type: 'text', content: '🅱️ B says "buh" - Ball, Bat' },
                { type: 'text', content: '📖 Practice reading simple words: cat, mat, bat' }
            ]
        },
        mathematics: {
            title: 'Mathematical Activities - Numbers 1-20',
            content: 'Let\'s learn to count and recognize numbers! Numbers help us count things around us.',
            activities: [
                { type: 'text', content: '🎈 Count objects: 1, 2, 3, 4, 5!' },
                { type: 'text', content: '🍎 Simple addition: 3 + 2 = 5' },
                { type: 'text', content: '✏️ Write numbers 1 to 10' }
            ]
        },
        environmental: {
            title: 'Environmental Activities - Living Things',
            content: 'Let\'s explore our environment! We learn about plants, animals, and nature.',
            activities: [
                { type: 'text', content: '🌱 Plants need water and sunlight' },
                { type: 'text', content: '🐕 Animals need food and shelter' },
                { type: 'text', content: '🌍 We must take care of our environment' }
            ]
        },
        hygiene: {
            title: 'Hygiene and Nutrition - Staying Healthy',
            content: 'Let\'s learn how to stay clean and healthy!',
            activities: [
                { type: 'text', content: '🧼 Wash hands before eating' },
                { type: 'text', content: '🦷 Brush teeth twice a day' },
                { type: 'text', content: '🥗 Eat healthy foods like fruits and vegetables' }
            ]
        },
        religious: {
            title: 'Religious Education - Values',
            content: 'Let\'s learn about good values and being kind to others.',
            activities: [
                { type: 'text', content: '❤️ Be kind and respectful' },
                { type: 'text', content: '🤝 Help others in need' },
                { type: 'text', content: '🙏 Be thankful for what you have' }
            ]
        },
        creative: {
            title: 'Creative Activities - Art and Music',
            content: 'Let\'s be creative! Draw, sing, and move!',
            activities: [
                { type: 'text', content: '🎨 Draw and color pictures' },
                { type: 'text', content: '🎵 Sing songs and rhymes' },
                { type: 'text', content: '💃 Dance and move to music' }
            ]
        }
    },
    grade2: {
        literacy: {
            title: 'Literacy Activities - Building Words',
            content: 'Let\'s learn to build and read more words!',
            activities: [
                { type: 'text', content: '📝 Blend sounds: c-a-t = cat, d-o-g = dog' },
                { type: 'text', content: '📖 Read simple sentences: The cat is big.' },
                { type: 'text', content: '✍️ Write your own simple sentences' }
            ]
        },
        mathematics: {
            title: 'Mathematical Activities - Addition & Subtraction',
            content: 'Let\'s learn to add and subtract numbers up to 50!',
            activities: [
                { type: 'text', content: '➕ Addition: 15 + 10 = 25' },
                { type: 'text', content: '➖ Subtraction: 20 - 5 = 15' },
                { type: 'text', content: '🎯 Word problems: I have 12 sweets, I eat 3. How many left?' }
            ]
        },
        environmental: {
            title: 'Environmental Activities - Animals',
            content: 'Let\'s learn about different animals and their homes!',
            activities: [
                { type: 'text', content: '🐕 Domestic animals: dogs, cats, cows' },
                { type: 'text', content: '🦁 Wild animals: lions, elephants, zebras' },
                { type: 'text', content: '🏠 Animals live in different homes: nest, den, stable' }
            ]
        },
        hygiene: {
            title: 'Hygiene and Nutrition - Clean Environment',
            content: 'Let\'s keep our environment clean!',
            activities: [
                { type: 'text', content: '🗑️ Put rubbish in the bin' },
                { type: 'text', content: '🧹 Keep your classroom clean' },
                { type: 'text', content: '💧 Drink clean water' }
            ]
        },
        religious: {
            title: 'Religious Education - Caring for Others',
            content: 'Let\'s learn about helping and caring for others.',
            activities: [
                { type: 'text', content: '🤝 Share with your friends' },
                { type: 'text', content: '💝 Help those in need' },
                { type: 'text', content: '😊 Be friendly to everyone' }
            ]
        },
        creative: {
            title: 'Creative Activities - Making Things',
            content: 'Let\'s create and make beautiful things!',
            activities: [
                { type: 'text', content: '✂️ Cut and paste pictures' },
                { type: 'text', content: '🎭 Act out simple stories' },
                { type: 'text', content: '🎶 Learn new songs' }
            ]
        }
    },
    grade3: {
        literacy: {
            title: 'Literacy Activities - Reading Comprehension',
            content: 'Let\'s improve our reading and understanding of stories!',
            activities: [
                { type: 'text', content: '📚 Read short stories and poems' },
                { type: 'text', content: '❓ Answer questions: Who? What? Where? When?' },
                { type: 'text', content: '✍️ Write paragraphs with 3-4 sentences' }
            ]
        },
        mathematics: {
            title: 'Mathematical Activities - Multiplication',
            content: 'Multiplication is repeated addition. Let\'s learn our times tables!',
            activities: [
                { type: 'text', content: '2 × 3 = 6 (2 + 2 + 2 = 6)' },
                { type: 'text', content: '5 × 4 = 20 (5 + 5 + 5 + 5 = 20)' },
                { type: 'text', content: '🎯 Learn tables 2, 3, 4, 5, and 10' }
            ]
        },
        environmental: {
            title: 'Environmental Activities - Weather & Seasons',
            content: 'Let\'s learn about weather patterns and seasons!',
            activities: [
                { type: 'text', content: '☀️ Dry season: hot and sunny' },
                { type: 'text', content: '🌧️ Rainy season: wet and cool' },
                { type: 'text', content: '🌡️ We can measure temperature with a thermometer' }
            ]
        },
        hygiene: {
            title: 'Hygiene and Nutrition - Balanced Diet',
            content: 'Let\'s learn about eating healthy foods!',
            activities: [
                { type: 'text', content: '🍞 Energy foods: ugali, rice, bread' },
                { type: 'text', content: '🥩 Body-building foods: meat, beans, eggs' },
                { type: 'text', content: '🥕 Protective foods: fruits and vegetables' }
            ]
        },
        religious: {
            title: 'Religious Education - Honesty',
            content: 'Let\'s learn about being truthful and honest.',
            activities: [
                { type: 'text', content: '✅ Always tell the truth' },
                { type: 'text', content: '🚫 Don\'t take what isn\'t yours' },
                { type: 'text', content: '💬 Admit when you make mistakes' }
            ]
        },
        creative: {
            title: 'Creative Activities - Music & Drama',
            content: 'Let\'s express ourselves through music and drama!',
            activities: [
                { type: 'text', content: '🎵 Sing Kenyan folk songs' },
                { type: 'text', content: '🎭 Perform short plays' },
                { type: 'text', content: '🥁 Learn about musical instruments' }
            ]
        }
    },
    grade4: {
        english: {
            title: 'English - Reading and Writing',
            content: 'Let\'s improve our English reading and writing skills!',
            activities: [
                { type: 'text', content: '📖 Read longer stories and identify main ideas' },
                { type: 'text', content: '✍️ Write compositions with introduction, body, conclusion' },
                { type: 'text', content: '📝 Learn punctuation: full stops, commas, question marks' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Kusoma na Kuandika',
            content: 'Tujifunze kusoma na kuandika Kiswahili vizuri!',
            activities: [
                { type: 'text', content: '📚 Soma hadithi fupi' },
                { type: 'text', content: '✏️ Andika insha fupi' },
                { type: 'text', content: '🗣️ Tumia maneno mapya katika sentensi' }
            ]
        },
        mathematics: {
            title: 'Mathematics - Division & Fractions',
            content: 'Let\'s learn division and introduction to fractions!',
            activities: [
                { type: 'text', content: '➗ Division: 20 ÷ 4 = 5' },
                { type: 'text', content: '🍕 Fractions: ½, ¼, ¾' },
                { type: 'text', content: '📊 Solve word problems using division' }
            ]
        },
        science: {
            title: 'Integrated Science - Plants',
            content: 'Let\'s learn about plants and how they grow!',
            activities: [
                { type: 'text', content: '🌱 Parts of a plant: roots, stem, leaves, flowers' },
                { type: 'text', content: '🌻 Plants make their own food (photosynthesis)' },
                { type: 'text', content: '🌾 Different types: herbs, shrubs, trees' }
            ]
        },
        health: {
            title: 'Health Education - Disease Prevention',
            content: 'Let\'s learn how to prevent common diseases!',
            activities: [
                { type: 'text', content: '🦟 Malaria: use mosquito nets' },
                { type: 'text', content: '🤧 Flu: cover mouth when coughing' },
                { type: 'text', content: '💉 Get vaccinated to prevent diseases' }
            ]
        },
        pretech: {
            title: 'Pre-Technical Studies - Tools',
            content: 'Let\'s learn about basic tools and their uses!',
            activities: [
                { type: 'text', content: '🔨 Hammer: for hitting nails' },
                { type: 'text', content: '🪛 Screwdriver: for turning screws' },
                { type: 'text', content: '📏 Ruler: for measuring and drawing straight lines' }
            ]
        },
        social: {
            title: 'Social Studies - Our Community',
            content: 'Let\'s learn about our community and the people in it!',
            activities: [
                { type: 'text', content: '👨‍⚕️ Community helpers: doctors, teachers, police' },
                { type: 'text', content: '🏛️ Important places: hospital, school, market' },
                { type: 'text', content: '🤝 We all have roles in our community' }
            ]
        },
        religious: {
            title: 'Religious Education - Respect',
            content: 'Let\'s learn about respecting others and ourselves.',
            activities: [
                { type: 'text', content: '🙏 Respect elders and parents' },
                { type: 'text', content: '👥 Treat everyone equally' },
                { type: 'text', content: '💭 Respect different beliefs and cultures' }
            ]
        },
        creative: {
            title: 'Creative Arts - Drawing & Painting',
            content: 'Let\'s explore art through drawing and painting!',
            activities: [
                { type: 'text', content: '🎨 Learn about primary colors: red, blue, yellow' },
                { type: 'text', content: '🖌️ Mix colors to make new ones' },
                { type: 'text', content: '✏️ Draw landscapes and portraits' }
            ]
        }
    },
    grade5: {
        english: {
            title: 'English - Composition Writing',
            content: 'Let\'s learn to write good compositions with proper structure!',
            activities: [
                { type: 'text', content: '📝 Introduction: Start with an interesting opening' },
                { type: 'text', content: '📖 Body: Develop your ideas in paragraphs' },
                { type: 'text', content: '✅ Conclusion: End with a strong closing' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Sarufi (Grammar)',
            content: 'Tujifunze sarufi ya Kiswahili! (Let\'s learn Kiswahili grammar!)',
            activities: [
                { type: 'text', content: '📚 Nomino (Nouns): mtu, mahali, kitu' },
                { type: 'text', content: '🏃 Vitenzi (Verbs): kukimbia, kusoma, kucheza' },
                { type: 'text', content: '✏️ Vivumishi (Adjectives): -zuri, -kubwa, -dogo' }
            ]
        },
        mathematics: {
            title: 'Mathematics - Fractions & Decimals',
            content: 'Fractions and decimals represent parts of a whole. Let\'s master them!',
            activities: [
                { type: 'text', content: '½ = 0.5, ¼ = 0.25' },
                { type: 'text', content: '¼ + ¼ = ½ or 0.25 + 0.25 = 0.5' },
                { type: 'text', content: '🍕 Convert between fractions and decimals' }
            ]
        },
        science: {
            title: 'Integrated Science - States of Matter',
            content: 'Matter exists in three main states: solid, liquid, and gas!',
            activities: [
                { type: 'text', content: '🧊 Solids have fixed shape (ice, rock)' },
                { type: 'text', content: '💧 Liquids take shape of container (water, juice)' },
                { type: 'text', content: '💨 Gases spread out to fill space (air, steam)' }
            ]
        },
        social: {
            title: 'Social Studies - Kenya\'s Geography',
            content: 'Kenya has diverse physical features and regions!',
            activities: [
                { type: 'text', content: '🏔️ Mt. Kenya - Second highest in Africa (5,199m)' },
                { type: 'text', content: '🏖️ Indian Ocean coastline - 536 km long' },
                { type: 'text', content: '🦁 Great Rift Valley with lakes and wildlife' }
            ]
        },
        health: {
            title: 'Health Education - Personal Hygiene',
            content: 'Good hygiene prevents diseases and keeps us healthy!',
            activities: [
                { type: 'text', content: '🧼 Wash hands with soap regularly' },
                { type: 'text', content: '🚿 Bathe daily and wear clean clothes' },
                { type: 'text', content: '🦷 Brush teeth twice daily' }
            ]
        },
        pretech: {
            title: 'Pre-Technical Studies - Simple Machines',
            content: 'Simple machines make work easier!',
            activities: [
                { type: 'text', content: '⚙️ Lever: helps lift heavy objects' },
                { type: 'text', content: '🔧 Wheel and axle: helps move things' },
                { type: 'text', content: '📐 Inclined plane: ramp makes lifting easier' }
            ]
        },
        religious: {
            title: 'Religious Education - Peace & Unity',
            content: 'Let\'s learn about living peacefully with others.',
            activities: [
                { type: 'text', content: '☮️ Resolve conflicts peacefully' },
                { type: 'text', content: '🤝 Work together despite differences' },
                { type: 'text', content: '💚 Promote harmony in school and community' }
            ]
        },
        creative: {
            title: 'Creative Arts - Traditional Dances',
            content: 'Let\'s learn about Kenyan traditional dances!',
            activities: [
                { type: 'text', content: '💃 Different communities have unique dances' },
                { type: 'text', content: '🥁 Dances tell stories and celebrate events' },
                { type: 'text', content: '🎭 Learn basic traditional dance movements' }
            ]
        }
    },
    grade6: {
        english: {
            title: 'English - Advanced Writing',
            content: 'Let\'s master advanced writing techniques!',
            activities: [
                { type: 'text', content: '📝 Write different types: narrative, descriptive, letters' },
                { type: 'text', content: '📖 Use figurative language: similes, metaphors' },
                { type: 'text', content: '✍️ Edit and improve your writing' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Uandishi wa Insha',
            content: 'Tujifunze kuandika insha nzuri!',
            activities: [
                { type: 'text', content: '📝 Aina za insha: simulizi, maelezo, barua' },
                { type: 'text', content: '✏️ Tumia lugha ya kisanaa' },
                { type: 'text', content: '📖 Sahihisha makosa katika insha yako' }
            ]
        },
        mathematics: {
            title: 'Mathematics - Percentages & Ratios',
            content: 'Let\'s learn about percentages, ratios, and proportions!',
            activities: [
                { type: 'text', content: '📊 Percentage: 50% = 50/100 = ½' },
                { type: 'text', content: '⚖️ Ratio: 2:3 means 2 parts to 3 parts' },
                { type: 'text', content: '🎯 Solve real-life problems using percentages' }
            ]
        },
        science: {
            title: 'Integrated Science - Energy',
            content: 'Let\'s learn about different forms of energy!',
            activities: [
                { type: 'text', content: '⚡ Forms: light, heat, sound, electrical, mechanical' },
                { type: 'text', content: '🔄 Energy can change from one form to another' },
                { type: 'text', content: '💡 Sources: sun, wind, water, fossil fuels' }
            ]
        },
        social: {
            title: 'Social Studies - Kenya\'s History',
            content: 'Let\'s learn about Kenya\'s journey to independence!',
            activities: [
                { type: 'text', content: '🇰🇪 Kenya gained independence on 12th December 1963' },
                { type: 'text', content: '👨 Jomo Kenyatta - First President' },
                { type: 'text', content: '🦁 Freedom fighters fought for independence' }
            ]
        },
        health: {
            title: 'Health Education - Drug Abuse Prevention',
            content: 'Let\'s learn about the dangers of drug abuse!',
            activities: [
                { type: 'text', content: '🚫 Say NO to drugs and alcohol' },
                { type: 'text', content: '⚠️ Drugs harm your body and mind' },
                { type: 'text', content: '🤝 Seek help if you or someone needs it' }
            ]
        },
        pretech: {
            title: 'Pre-Technical Studies - Electricity',
            content: 'Let\'s learn about basic electricity and circuits!',
            activities: [
                { type: 'text', content: '💡 Simple circuit: battery, wires, bulb' },
                { type: 'text', content: '🔌 Conductors allow electricity to flow' },
                { type: 'text', content: '⚡ Safety: never touch exposed wires' }
            ]
        },
        religious: {
            title: 'Religious Education - Leadership',
            content: 'Let\'s learn about good leadership qualities.',
            activities: [
                { type: 'text', content: '👑 Good leaders are honest and fair' },
                { type: 'text', content: '🎯 Leaders serve others, not themselves' },
                { type: 'text', content: '💪 Develop leadership skills in school' }
            ]
        },
        creative: {
            title: 'Creative Arts - Crafts & Design',
            content: 'Let\'s create useful items using local materials!',
            activities: [
                { type: 'text', content: '🎨 Make items from clay, beads, paper' },
                { type: 'text', content: '♻️ Recycle materials to create art' },
                { type: 'text', content: '🖼️ Design patterns and decorations' }
            ]
        }
    },
    grade7: {
        english: {
            title: 'English - Literature & Composition',
            content: 'Let\'s explore literature and advanced writing!',
            activities: [
                { type: 'text', content: '📚 Read novels and plays' },
                { type: 'text', content: '✍️ Write essays and reports' },
                { type: 'text', content: '🎭 Analyze literary devices' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Fasihi na Lugha',
            content: 'Tujifunze fasihi na lugha ya Kiswahili!',
            activities: [
                { type: 'text', content: '📖 Soma riwaya na tamthilia' },
                { type: 'text', content: '✏️ Andika insha ndefu' },
                { type: 'text', content: '🗣️ Tumia sarufi sahihi' }
            ]
        },
        mathematics: {
            title: 'Mathematics - Algebra & Geometry',
            content: 'Let\'s master algebra and geometry!',
            activities: [
                { type: 'text', content: '📐 Solve algebraic equations' },
                { type: 'text', content: '📊 Work with graphs' },
                { type: 'text', content: '🔺 Study geometric shapes' }
            ]
        },
        science: {
            title: 'Integrated Science - Chemistry & Physics',
            content: 'Let\'s explore the world of science!',
            activities: [
                { type: 'text', content: '⚗️ Chemical reactions' },
                { type: 'text', content: '⚡ Forces and motion' },
                { type: 'text', content: '🔬 Scientific method' }
            ]
        },
        business: {
            title: 'Business Studies - Introduction',
            content: 'Let\'s learn about business!',
            activities: [
                { type: 'text', content: '💼 Types of businesses' },
                { type: 'text', content: '💰 Basic accounting' },
                { type: 'text', content: '📈 Supply and demand' }
            ]
        },
        agriculture: {
            title: 'Agriculture - Crop Production',
            content: 'Let\'s learn about farming!',
            activities: [
                { type: 'text', content: '🌾 Types of crops' },
                { type: 'text', content: '🚜 Farm tools' },
                { type: 'text', content: '💧 Irrigation methods' }
            ]
        },
        health: {
            title: 'Health Education - Adolescent Health',
            content: 'Let\'s learn about staying healthy as teenagers!',
            activities: [
                { type: 'text', content: '💪 Physical fitness and exercise' },
                { type: 'text', content: '🥗 Nutrition and balanced diet' },
                { type: 'text', content: '🧠 Mental health awareness' }
            ]
        },
        pretech: {
            title: 'Pre-Technical Studies - Technology Basics',
            content: 'Let\'s explore technology and innovation!',
            activities: [
                { type: 'text', content: '🔧 Basic tools and their uses' },
                { type: 'text', content: '⚙️ Simple machines' },
                { type: 'text', content: '💡 Innovation and problem solving' }
            ]
        },
        social: {
            title: 'Social Studies - Kenya and East Africa',
            content: 'Let\'s study our region and history!',
            activities: [
                { type: 'text', content: '🗺️ Geography of East Africa' },
                { type: 'text', content: '📜 History of Kenya' },
                { type: 'text', content: '🏛️ Government and citizenship' }
            ]
        },
        religious: {
            title: 'Religious Education - Ethics and Values',
            content: 'Let\'s explore moral values and ethics!',
            activities: [
                { type: 'text', content: '⚖️ Justice and fairness' },
                { type: 'text', content: '🤝 Respect and tolerance' },
                { type: 'text', content: '💚 Environmental stewardship' }
            ]
        },
        creative: {
            title: 'Creative Arts & Sports - Expression',
            content: 'Let\'s express ourselves through arts and sports!',
            activities: [
                { type: 'text', content: '🎨 Visual arts and design' },
                { type: 'text', content: '🎭 Drama and performance' },
                { type: 'text', content: '⚽ Sports and physical education' }
            ]
        },
        lifeskills: {
            title: 'Life Skills - Personal Development',
            content: 'Let\'s develop important life skills!',
            activities: [
                { type: 'text', content: '🎯 Goal setting and planning' },
                { type: 'text', content: '💬 Communication skills' },
                { type: 'text', content: '🤔 Critical thinking' }
            ]
        }
    },
    grade8: {
        english: {
            title: 'English - Advanced Grammar',
            content: 'Let\'s perfect our English grammar!',
            activities: [
                { type: 'text', content: '📝 Complex sentences' },
                { type: 'text', content: '🔤 Advanced vocabulary' },
                { type: 'text', content: '📖 Critical reading' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Uandishi na Ushairi',
            content: 'Tujifunze kuandika na kusoma mashairi!',
            activities: [
                { type: 'text', content: '📝 Aina za insha' },
                { type: 'text', content: '📖 Kusoma mashairi' },
                { type: 'text', content: '✍️ Kuandika mashairi' }
            ]
        },
        mathematics: {
            title: 'Mathematics - Advanced Algebra',
            content: 'Let\'s solve complex problems!',
            activities: [
                { type: 'text', content: '🔢 Quadratic equations' },
                { type: 'text', content: '📊 Statistics' },
                { type: 'text', content: '📐 Trigonometry basics' }
            ]
        },
        science: {
            title: 'Integrated Science - Biology',
            content: 'Let\'s study living organisms!',
            activities: [
                { type: 'text', content: '🧬 Cell structure' },
                { type: 'text', content: '🌱 Photosynthesis' },
                { type: 'text', content: '🫀 Human body systems' }
            ]
        },
        health: {
            title: 'Health Education - Reproductive Health',
            content: 'Let\'s learn about reproductive health!',
            activities: [
                { type: 'text', content: '🧬 Understanding puberty' },
                { type: 'text', content: '💊 Health and hygiene' },
                { type: 'text', content: '🛡️ Making safe choices' }
            ]
        },
        pretech: {
            title: 'Pre-Technical Studies - Design & Technology',
            content: 'Let\'s design and create!',
            activities: [
                { type: 'text', content: '📐 Technical drawing' },
                { type: 'text', content: '🔨 Workshop practice' },
                { type: 'text', content: '💡 Design process' }
            ]
        },
        social: {
            title: 'Social Studies - Africa and the World',
            content: 'Let\'s explore Africa and global connections!',
            activities: [
                { type: 'text', content: '🌍 African geography' },
                { type: 'text', content: '📜 Pan-Africanism' },
                { type: 'text', content: '🌐 Global interdependence' }
            ]
        },
        religious: {
            title: 'Religious Education - World Religions',
            content: 'Let\'s learn about different faiths!',
            activities: [
                { type: 'text', content: '🕌 Major world religions' },
                { type: 'text', content: '🤝 Religious tolerance' },
                { type: 'text', content: '☮️ Peace and harmony' }
            ]
        },
        creative: {
            title: 'Creative Arts - Advanced Techniques',
            content: 'Let\'s master creative skills!',
            activities: [
                { type: 'text', content: '🎨 Advanced art techniques' },
                { type: 'text', content: '🎵 Music composition' },
                { type: 'text', content: '🏃 Sports excellence' }
            ]
        },
        business: {
            title: 'Business Studies - Entrepreneurship',
            content: 'Let\'s learn to start a business!',
            activities: [
                { type: 'text', content: '💡 Business ideas' },
                { type: 'text', content: '📊 Business planning' },
                { type: 'text', content: '💰 Financial management' }
            ]
        },
        agriculture: {
            title: 'Agriculture - Animal Husbandry',
            content: 'Let\'s learn about raising animals!',
            activities: [
                { type: 'text', content: '🐄 Livestock management' },
                { type: 'text', content: '🐔 Poultry farming' },
                { type: 'text', content: '🐟 Fish farming' }
            ]
        },
        lifeskills: {
            title: 'Life Skills - Decision Making',
            content: 'Let\'s learn to make good decisions!',
            activities: [
                { type: 'text', content: '🤔 Problem solving' },
                { type: 'text', content: '⚖️ Weighing options' },
                { type: 'text', content: '🎯 Taking responsibility' }
            ]
        }
    },
    grade9: {
        english: {
            title: 'English - Exam Preparation',
            content: 'Let\'s prepare for exams!',
            activities: [
                { type: 'text', content: '📝 Essay writing techniques' },
                { type: 'text', content: '📖 Comprehension strategies' },
                { type: 'text', content: '🎯 Exam tips' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Maandalizi ya Mtihani',
            content: 'Tujitayarishe kwa mitihani!',
            activities: [
                { type: 'text', content: '📝 Mbinu za kuandika insha' },
                { type: 'text', content: '📖 Uelewa wa lugha' },
                { type: 'text', content: '🎯 Vidokezo vya mtihani' }
            ]
        },
        mathematics: {
            title: 'Mathematics - KCSE Preparation',
            content: 'Let\'s master all topics!',
            activities: [
                { type: 'text', content: '📊 All algebra topics' },
                { type: 'text', content: '📐 All geometry topics' },
                { type: 'text', content: '🎯 Practice exams' }
            ]
        },
        science: {
            title: 'Integrated Science - Comprehensive',
            content: 'Let\'s review all science topics!',
            activities: [
                { type: 'text', content: '⚗️ Chemistry review' },
                { type: 'text', content: '⚡ Physics review' },
                { type: 'text', content: '🧬 Biology review' }
            ]
        },
        health: {
            title: 'Health Education - Wellness',
            content: 'Let\'s focus on overall wellness!',
            activities: [
                { type: 'text', content: '💪 Physical fitness' },
                { type: 'text', content: '🧠 Mental health' },
                { type: 'text', content: '🥗 Nutrition' }
            ]
        },
        pretech: {
            title: 'Pre-Technical Studies - Project Work',
            content: 'Let\'s complete technical projects!',
            activities: [
                { type: 'text', content: '🔨 Practical projects' },
                { type: 'text', content: '📐 Design and planning' },
                { type: 'text', content: '🎯 Problem solving' }
            ]
        },
        social: {
            title: 'Social Studies - Contemporary Issues',
            content: 'Let\'s understand current affairs!',
            activities: [
                { type: 'text', content: '🌍 Global issues' },
                { type: 'text', content: '🏛️ Governance' },
                { type: 'text', content: '🌱 Sustainable development' }
            ]
        },
        religious: {
            title: 'Religious Education - Applied Ethics',
            content: 'Let\'s apply ethical principles!',
            activities: [
                { type: 'text', content: '⚖️ Ethical dilemmas' },
                { type: 'text', content: '🤝 Social responsibility' },
                { type: 'text', content: '💚 Community service' }
            ]
        },
        creative: {
            title: 'Creative Arts - Portfolio Development',
            content: 'Let\'s build your creative portfolio!',
            activities: [
                { type: 'text', content: '🎨 Art projects' },
                { type: 'text', content: '🎭 Performance pieces' },
                { type: 'text', content: '📸 Documentation' }
            ]
        },
        business: {
            title: 'Business Studies - Business Management',
            content: 'Let\'s learn to manage businesses!',
            activities: [
                { type: 'text', content: '📊 Business operations' },
                { type: 'text', content: '💼 Management principles' },
                { type: 'text', content: '📈 Marketing strategies' }
            ]
        },
        agriculture: {
            title: 'Agriculture - Agribusiness',
            content: 'Let\'s turn farming into business!',
            activities: [
                { type: 'text', content: '💰 Farm economics' },
                { type: 'text', content: '📊 Market analysis' },
                { type: 'text', content: '🌾 Value addition' }
            ]
        },
        lifeskills: {
            title: 'Life Skills - Career Planning',
            content: 'Let\'s plan for your future!',
            activities: [
                { type: 'text', content: '🎯 Career exploration' },
                { type: 'text', content: '📚 Further education options' },
                { type: 'text', content: '💼 Job readiness' }
            ]
        }
    },
    grade10: {
        english: {
            title: 'English - Literature Analysis',
            content: 'Let\'s analyze complex literature!',
            activities: [
                { type: 'text', content: '📚 Shakespearean plays' },
                { type: 'text', content: '📖 African literature' },
                { type: 'text', content: '✍️ Critical essays' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Fasihi Simulizi na Andishi',
            content: 'Tujifunze fasihi ya Kiswahili!',
            activities: [
                { type: 'text', content: '📖 Fasihi simulizi' },
                { type: 'text', content: '✍️ Fasihi andishi' },
                { type: 'text', content: '🎭 Uchambuzi wa kazi' }
            ]
        },
        mathematics: {
            title: 'Mathematics - Calculus Introduction',
            content: 'Let\'s begin calculus!',
            activities: [
                { type: 'text', content: '📈 Limits and derivatives' },
                { type: 'text', content: '∫ Integration basics' },
                { type: 'text', content: '📊 Applications' }
            ]
        },
        biology: {
            title: 'Biology - Advanced Topics',
            content: 'Let\'s study advanced biology!',
            activities: [
                { type: 'text', content: '🧬 Genetics and DNA' },
                { type: 'text', content: '🔬 Microbiology' },
                { type: 'text', content: '🌿 Ecology' }
            ]
        },
        chemistry: {
            title: 'Chemistry - Organic Chemistry',
            content: 'Let\'s study carbon compounds!',
            activities: [
                { type: 'text', content: '⚗️ Hydrocarbons' },
                { type: 'text', content: '🧪 Functional groups' },
                { type: 'text', content: '🔬 Reactions' }
            ]
        },
        physics: {
            title: 'Physics - Mechanics',
            content: 'Let\'s study motion and forces!',
            activities: [
                { type: 'text', content: '⚡ Newton\'s laws' },
                { type: 'text', content: '🎯 Projectile motion' },
                { type: 'text', content: '⚙️ Energy and work' }
            ]
        },
        geography: {
            title: 'Geography - Physical Geography',
            content: 'Let\'s study Earth\'s features!',
            activities: [
                { type: 'text', content: '🗺️ Landforms and processes' },
                { type: 'text', content: '🌊 Weather and climate' },
                { type: 'text', content: '🌍 Map reading' }
            ]
        },
        history: {
            title: 'History - World History',
            content: 'Let\'s explore world history!',
            activities: [
                { type: 'text', content: '📜 Ancient civilizations' },
                { type: 'text', content: '🏛️ Colonial period' },
                { type: 'text', content: '🌍 Modern history' }
            ]
        },
        business: {
            title: 'Business Studies - Commerce',
            content: 'Let\'s study business and trade!',
            activities: [
                { type: 'text', content: '💼 Business organization' },
                { type: 'text', content: '📊 Marketing' },
                { type: 'text', content: '💰 Finance' }
            ]
        },
        computer: {
            title: 'Computer Studies - Programming Basics',
            content: 'Let\'s learn to code!',
            activities: [
                { type: 'text', content: '💻 Introduction to programming' },
                { type: 'text', content: '🖥️ Computer systems' },
                { type: 'text', content: '🌐 Internet and networks' }
            ]
        }
    },
    grade11: {
        english: {
            title: 'English - Advanced Literature',
            content: 'Let\'s master literary analysis!',
            activities: [
                { type: 'text', content: '📚 Literary criticism' },
                { type: 'text', content: '✍️ Research papers' },
                { type: 'text', content: '🎭 Drama analysis' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Uchambuzi wa Fasihi',
            content: 'Tujifunze kuchambua fasihi!',
            activities: [
                { type: 'text', content: '📖 Uchambuzi wa riwaya' },
                { type: 'text', content: '🎭 Uchambuzi wa tamthilia' },
                { type: 'text', content: '✍️ Uandishi wa tasnifu' }
            ]
        },
        mathematics: {
            title: 'Mathematics - Advanced Calculus',
            content: 'Let\'s master calculus!',
            activities: [
                { type: 'text', content: '📈 Advanced derivatives' },
                { type: 'text', content: '∫ Complex integration' },
                { type: 'text', content: '📊 Differential equations' }
            ]
        },
        biology: {
            title: 'Biology - Human Physiology',
            content: 'Let\'s study the human body!',
            activities: [
                { type: 'text', content: '🫀 Circulatory system' },
                { type: 'text', content: '🫁 Respiratory system' },
                { type: 'text', content: '🧠 Nervous system' }
            ]
        },
        chemistry: {
            title: 'Chemistry - Physical Chemistry',
            content: 'Let\'s study chemical principles!',
            activities: [
                { type: 'text', content: '⚗️ Thermodynamics' },
                { type: 'text', content: '⚡ Electrochemistry' },
                { type: 'text', content: '🔬 Chemical kinetics' }
            ]
        },
        physics: {
            title: 'Physics - Electricity & Magnetism',
            content: 'Let\'s study electromagnetic phenomena!',
            activities: [
                { type: 'text', content: '⚡ Electric circuits' },
                { type: 'text', content: '🧲 Magnetic fields' },
                { type: 'text', content: '📡 Electromagnetic waves' }
            ]
        },
        geography: {
            title: 'Geography - Human Geography',
            content: 'Let\'s study human-environment interaction!',
            activities: [
                { type: 'text', content: '🏙️ Urbanization' },
                { type: 'text', content: '🌾 Agriculture' },
                { type: 'text', content: '🏭 Industrialization' }
            ]
        },
        history: {
            title: 'History - African History',
            content: 'Let\'s explore African history!',
            activities: [
                { type: 'text', content: '👑 Pre-colonial Africa' },
                { type: 'text', content: '⛓️ Colonialism' },
                { type: 'text', content: '🆓 Independence movements' }
            ]
        },
        business: {
            title: 'Business Studies - Advanced Topics',
            content: 'Let\'s master business concepts!',
            activities: [
                { type: 'text', content: '📊 Financial accounting' },
                { type: 'text', content: '💼 Business management' },
                { type: 'text', content: '📈 Economics' }
            ]
        },
        computer: {
            title: 'Computer Studies - Advanced Programming',
            content: 'Let\'s code complex programs!',
            activities: [
                { type: 'text', content: '💻 Object-oriented programming' },
                { type: 'text', content: '🗄️ Databases' },
                { type: 'text', content: '🌐 Web development' }
            ]
        }
    },
    grade12: {
        english: {
            title: 'English - KCSE Preparation',
            content: 'Let\'s ace the English exam!',
            activities: [
                { type: 'text', content: '📝 All topics review' },
                { type: 'text', content: '📖 Set books analysis' },
                { type: 'text', content: '🎯 Exam strategies' }
            ]
        },
        kiswahili: {
            title: 'Kiswahili - Maandalizi ya KCSE',
            content: 'Tujitayarishe vizuri kwa mtihani!',
            activities: [
                { type: 'text', content: '📝 Mapitio ya mada zote' },
                { type: 'text', content: '📖 Vitabu vilivyochaguliwa' },
                { type: 'text', content: '🎯 Mbinu za mtihani' }
            ]
        },
        mathematics: {
            title: 'Mathematics - KCSE Preparation',
            content: 'Let\'s prepare for final exams!',
            activities: [
                { type: 'text', content: '📝 All topics review' },
                { type: 'text', content: '🎯 Past papers' },
                { type: 'text', content: '⏱️ Time management' }
            ]
        },
        biology: {
            title: 'Biology - KCSE Preparation',
            content: 'Let\'s review all biology!',
            activities: [
                { type: 'text', content: '🧬 Genetics review' },
                { type: 'text', content: '🌿 Ecology review' },
                { type: 'text', content: '🔬 Practical skills' }
            ]
        },
        chemistry: {
            title: 'Chemistry - KCSE Preparation',
            content: 'Let\'s master chemistry!',
            activities: [
                { type: 'text', content: '⚗️ All topics review' },
                { type: 'text', content: '🧪 Practical chemistry' },
                { type: 'text', content: '📝 Exam techniques' }
            ]
        },
        physics: {
            title: 'Physics - KCSE Preparation',
            content: 'Let\'s complete physics!',
            activities: [
                { type: 'text', content: '⚡ All topics review' },
                { type: 'text', content: '🔬 Practical physics' },
                { type: 'text', content: '📊 Problem solving' }
            ]
        },
        geography: {
            title: 'Geography - KCSE Preparation',
            content: 'Let\'s master geography!',
            activities: [
                { type: 'text', content: '🗺️ All topics review' },
                { type: 'text', content: '📊 Map work' },
                { type: 'text', content: '🎯 Field work reports' }
            ]
        },
        history: {
            title: 'History - KCSE Preparation',
            content: 'Let\'s review all history!',
            activities: [
                { type: 'text', content: '📜 All topics review' },
                { type: 'text', content: '📝 Essay writing' },
                { type: 'text', content: '🎯 Exam techniques' }
            ]
        },
        business: {
            title: 'Business Studies - KCSE Preparation',
            content: 'Let\'s prepare for business exam!',
            activities: [
                { type: 'text', content: '💼 All topics review' },
                { type: 'text', content: '📊 Case studies' },
                { type: 'text', content: '🎯 Exam strategies' }
            ]
        },
        computer: {
            title: 'Computer Studies - KCSE Preparation',
            content: 'Let\'s master computer studies!',
            activities: [
                { type: 'text', content: '💻 Theory review' },
                { type: 'text', content: '🖥️ Practical skills' },
                { type: 'text', content: '🎯 Project work' }
            ]
        }
    }
};

const quizzes = {
    pp1: {
        language: [
            { question: 'Which letter is A?', options: ['A', 'B', 'C', 'D'], correct: 0 },
            { question: 'Which letter is B?', options: ['A', 'B', 'C', 'D'], correct: 1 },
            { question: 'Which letter is C?', options: ['A', 'B', 'C', 'D'], correct: 2 }
        ],
        mathematics: [
            { question: 'How many? 🎈', options: ['0', '1', '2', '3'], correct: 1 },
            { question: 'How many? 🎈🎈', options: ['1', '2', '3', '4'], correct: 1 },
            { question: 'How many? 🎈🎈🎈', options: ['2', '3', '4', '5'], correct: 1 }
        ],
        environmental: [
            { question: 'Which animal says "woof"?', options: ['Cat', 'Dog', 'Cow', 'Bird'], correct: 1 },
            { question: 'Which animal says "meow"?', options: ['Cat', 'Dog', 'Cow', 'Bird'], correct: 0 },
            { question: 'Which animal says "moo"?', options: ['Cat', 'Dog', 'Cow', 'Bird'], correct: 2 }
        ]
    },
    pp2: {
        language: [
            { question: 'Which word is "cat"?', options: ['cat', 'dog', 'sun', 'moon'], correct: 0 },
            { question: 'Which word is "dog"?', options: ['cat', 'dog', 'sun', 'moon'], correct: 1 },
            { question: 'Which word is "sun"?', options: ['cat', 'dog', 'sun', 'moon'], correct: 2 }
        ],
        mathematics: [
            { question: 'What is 1 + 1?', options: ['1', '2', '3', '4'], correct: 1 },
            { question: 'What is 2 + 1?', options: ['2', '3', '4', '5'], correct: 1 },
            { question: 'What is 2 + 2?', options: ['3', '4', '5', '6'], correct: 1 }
        ],
        environmental: [
            { question: 'Do plants grow?', options: ['Yes', 'No', 'Maybe', 'Never'], correct: 0 },
            { question: 'Do plants need water?', options: ['Yes', 'No', 'Maybe', 'Never'], correct: 0 },
            { question: 'Are flowers beautiful?', options: ['Yes', 'No', 'Maybe', 'Never'], correct: 0 }
        ]
    },
    grade1: {
        literacy: [
            { question: 'Which letter comes after A?', options: ['C', 'B', 'D', 'E'], correct: 1 },
            { question: 'What is the first letter of "Ball"?', options: ['A', 'B', 'C', 'D'], correct: 1 }
        ],
        mathematics: [
            { question: 'What comes after 5?', options: ['4', '6', '7', '8'], correct: 1 },
            { question: 'How many fingers do you have on both hands?', options: ['5', '8', '10', '12'], correct: 2 }
        ],
        environmental: [
            { question: 'What do plants need to grow?', options: ['Only water', 'Water and sunlight', 'Only sunlight', 'Nothing'], correct: 1 },
            { question: 'Which is a living thing?', options: ['Rock', 'Water', 'Tree', 'Chair'], correct: 2 }
        ],
        hygiene: [
            { question: 'When should you wash your hands?', options: ['Never', 'Before eating', 'Only at night', 'Once a week'], correct: 1 },
            { question: 'How many times should you brush your teeth daily?', options: ['Once', 'Twice', 'Three times', 'Never'], correct: 1 }
        ]
    },
    grade2: {
        literacy: [
            { question: 'What word is made from c-a-t?', options: ['Dog', 'Cat', 'Bat', 'Mat'], correct: 1 },
            { question: 'Which is a complete sentence?', options: ['The cat', 'Is big', 'The cat is big.', 'Cat big'], correct: 2 },
            { question: 'What is the first letter of "Dog"?', options: ['C', 'D', 'B', 'A'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is 15 + 10?', options: ['20', '25', '30', '35'], correct: 1 },
            { question: 'What is 20 - 5?', options: ['10', '15', '20', '25'], correct: 1 },
            { question: 'What is 12 + 8?', options: ['18', '20', '22', '24'], correct: 1 }
        ],
        environmental: [
            { question: 'Which is a domestic animal?', options: ['Lion', 'Elephant', 'Dog', 'Zebra'], correct: 2 },
            { question: 'Where does a bird live?', options: ['Den', 'Nest', 'Stable', 'Pond'], correct: 1 },
            { question: 'Which is a wild animal?', options: ['Dog', 'Cat', 'Lion', 'Cow'], correct: 2 }
        ],
        hygiene: [
            { question: 'Where should you put rubbish?', options: ['On the floor', 'In the bin', 'On the desk', 'Outside'], correct: 1 },
            { question: 'What should you drink?', options: ['Dirty water', 'Clean water', 'Soda only', 'Nothing'], correct: 1 },
            { question: 'How often should you clean your classroom?', options: ['Never', 'Every day', 'Once a year', 'Sometimes'], correct: 1 }
        ],
        religious: [
            { question: 'What should you do with your toys?', options: ['Keep all', 'Share with friends', 'Hide them', 'Break them'], correct: 1 },
            { question: 'When someone needs help, you should:', options: ['Ignore them', 'Help them', 'Laugh at them', 'Run away'], correct: 1 },
            { question: 'How should you treat others?', options: ['Rudely', 'Kindly', 'Badly', 'Angrily'], correct: 1 }
        ],
        creative: [
            { question: 'What do you use to cut paper?', options: ['Scissors', 'Pen', 'Book', 'Ruler'], correct: 0 },
            { question: 'What can you do in a play?', options: ['Sleep', 'Act', 'Eat', 'Run'], correct: 1 },
            { question: 'What do you use to make music?', options: ['Book', 'Pencil', 'Drum', 'Chair'], correct: 2 }
        ]
    },
    grade3: {
        literacy: [
            { question: 'What is a sentence?', options: ['A single word', 'A group of words that makes sense', 'A letter', 'A sound'], correct: 1 },
            { question: 'Which word is a noun?', options: ['Run', 'Happy', 'School', 'Quickly'], correct: 2 },
            { question: 'Which word is a verb?', options: ['Book', 'Run', 'Big', 'Red'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is 7 × 8?', options: ['54', '56', '64', '72'], correct: 1 },
            { question: 'What is 4 × 5?', options: ['15', '20', '25', '30'], correct: 1 },
            { question: 'What is 6 × 6?', options: ['30', '32', '36', '40'], correct: 2 }
        ],
        environmental: [
            { question: 'Which season is hot and sunny in Kenya?', options: ['Rainy season', 'Dry season', 'Winter', 'Spring'], correct: 1 },
            { question: 'What measures temperature?', options: ['Ruler', 'Thermometer', 'Clock', 'Scale'], correct: 1 },
            { question: 'What happens in the rainy season?', options: ['It is hot', 'It rains', 'It snows', 'Nothing'], correct: 1 }
        ],
        hygiene: [
            { question: 'Which food gives us energy?', options: ['Ugali', 'Meat', 'Vegetables', 'Water'], correct: 0 },
            { question: 'Which food builds our body?', options: ['Rice', 'Beans', 'Bread', 'Fruits'], correct: 1 },
            { question: 'Which food protects our body?', options: ['Ugali', 'Rice', 'Vegetables', 'Bread'], correct: 2 }
        ],
        religious: [
            { question: 'What should you always tell?', options: ['Lies', 'Truth', 'Stories', 'Jokes'], correct: 1 },
            { question: 'If you make a mistake, you should:', options: ['Hide it', 'Blame others', 'Admit it', 'Run away'], correct: 2 },
            { question: 'Taking things that are not yours is:', options: ['Good', 'Right', 'Wrong', 'Fun'], correct: 2 }
        ],
        creative: [
            { question: 'What type of songs do we sing in Kenya?', options: ['Only English', 'Folk songs', 'No songs', 'Sad songs'], correct: 1 },
            { question: 'What do you do in a play?', options: ['Sleep', 'Perform', 'Eat', 'Study'], correct: 1 },
            { question: 'What makes music?', options: ['Books', 'Instruments', 'Chairs', 'Tables'], correct: 1 }
        ]
    },
    grade4: {
        english: [
            { question: 'What are the three parts of a composition?', options: ['Start, Middle, End', 'Introduction, Body, Conclusion', 'First, Second, Third', 'Beginning, Story, Finish'], correct: 1 },
            { question: 'Which punctuation mark ends a question?', options: ['Full stop', 'Comma', 'Question mark', 'Exclamation'], correct: 2 },
            { question: 'What is the main idea of a story?', options: ['The title', 'What the story is about', 'The author', 'The pictures'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Neno "mtu" ni aina gani?', options: ['Kitenzi', 'Nomino', 'Kivumishi', 'Kielezi'], correct: 1 },
            { question: 'Andika sentensi sahihi:', options: ['mimi kusoma', 'Mimi ninasoma', 'ninasoma mimi', 'kusoma mimi'], correct: 1 },
            { question: 'Kitenzi ni nini?', options: ['Noun', 'Verb', 'Adjective', 'Adverb'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is 20 ÷ 4?', options: ['4', '5', '6', '7'], correct: 1 },
            { question: 'What is ½ as a decimal?', options: ['0.25', '0.5', '0.75', '1.0'], correct: 1 },
            { question: 'What is ¼ of 20?', options: ['4', '5', '10', '15'], correct: 1 }
        ],
        science: [
            { question: 'Which part of the plant absorbs water?', options: ['Leaves', 'Stem', 'Roots', 'Flowers'], correct: 2 },
            { question: 'What process do plants use to make food?', options: ['Respiration', 'Photosynthesis', 'Digestion', 'Circulation'], correct: 1 },
            { question: 'What are the three types of plants?', options: ['Big, small, medium', 'Herbs, shrubs, trees', 'Green, red, yellow', 'Tall, short, wide'], correct: 1 }
        ],
        health: [
            { question: 'How can you prevent malaria?', options: ['Drink dirty water', 'Use mosquito nets', 'Stay in the sun', 'Eat sweets'], correct: 1 },
            { question: 'What should you do when you cough?', options: ['Cough openly', 'Cover your mouth', 'Cough on others', 'Nothing'], correct: 1 },
            { question: 'Why should you get vaccinated?', options: ['To get sick', 'To prevent diseases', 'To miss school', 'No reason'], correct: 1 }
        ],
        pretech: [
            { question: 'What tool is used to hit nails?', options: ['Screwdriver', 'Hammer', 'Saw', 'Pliers'], correct: 1 },
            { question: 'What tool is used to turn screws?', options: ['Hammer', 'Screwdriver', 'Saw', 'Ruler'], correct: 1 },
            { question: 'What tool is used to measure?', options: ['Hammer', 'Screwdriver', 'Ruler', 'Saw'], correct: 2 }
        ],
        social: [
            { question: 'Who helps sick people in the community?', options: ['Teacher', 'Doctor', 'Police', 'Farmer'], correct: 1 },
            { question: 'Where do people buy and sell goods?', options: ['Hospital', 'School', 'Market', 'Church'], correct: 2 },
            { question: 'Who teaches children?', options: ['Doctor', 'Teacher', 'Police', 'Farmer'], correct: 1 }
        ],
        religious: [
            { question: 'How should you treat elders?', options: ['Rudely', 'With respect', 'Badly', 'Ignore them'], correct: 1 },
            { question: 'Should you treat everyone equally?', options: ['Yes', 'No', 'Sometimes', 'Never'], correct: 0 },
            { question: 'What should you respect?', options: ['Only your beliefs', 'All beliefs', 'No beliefs', 'Some beliefs'], correct: 1 }
        ],
        creative: [
            { question: 'What are the primary colors?', options: ['Red, green, blue', 'Red, blue, yellow', 'Black, white, gray', 'Orange, purple, green'], correct: 1 },
            { question: 'What happens when you mix red and blue?', options: ['Green', 'Purple', 'Orange', 'Brown'], correct: 1 },
            { question: 'What do you use to paint?', options: ['Pencil', 'Brush', 'Eraser', 'Ruler'], correct: 1 }
        ]
    },
    grade5: {
        english: [
            { question: 'What is a compound sentence?', options: ['One simple sentence', 'Two sentences joined together', 'A question', 'A short sentence'], correct: 1 },
            { question: 'Which is a simile?', options: ['The sun is bright', 'She runs fast', 'He is as brave as a lion', 'The dog barked'], correct: 2 },
            { question: 'What is a metaphor?', options: ['A comparison using like', 'A direct comparison', 'A question', 'A statement'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Kitenzi cha "kukimbia" maana yake ni?', options: ['To walk', 'To run', 'To jump', 'To sit'], correct: 1 },
            { question: 'Vivumishi ni nini?', options: ['Verbs', 'Nouns', 'Adjectives', 'Adverbs'], correct: 2 },
            { question: 'Nomino ni nini?', options: ['Verb', 'Noun', 'Adjective', 'Adverb'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is ½ + ¼?', options: ['¾', '⅔', '⅝', '⅚'], correct: 0 },
            { question: 'What is 0.5 + 0.25?', options: ['0.50', '0.75', '1.00', '0.25'], correct: 1 },
            { question: 'What is ¾ as a decimal?', options: ['0.25', '0.5', '0.75', '1.0'], correct: 2 }
        ],
        science: [
            { question: 'Which state of matter has a fixed shape?', options: ['Gas', 'Liquid', 'Solid', 'Plasma'], correct: 2 },
            { question: 'What happens when water boils?', options: ['Becomes ice', 'Becomes steam', 'Stays same', 'Disappears'], correct: 1 },
            { question: 'What happens when water freezes?', options: ['Becomes ice', 'Becomes steam', 'Stays same', 'Disappears'], correct: 0 }
        ],
        health: [
            { question: 'How often should you wash your hands?', options: ['Once a day', 'Regularly', 'Never', 'Once a week'], correct: 1 },
            { question: 'How often should you bathe?', options: ['Once a week', 'Daily', 'Once a month', 'Never'], correct: 1 },
            { question: 'How often should you brush teeth?', options: ['Once a day', 'Twice daily', 'Never', 'Once a week'], correct: 1 }
        ],
        pretech: [
            { question: 'What is a lever used for?', options: ['To cut', 'To lift heavy objects', 'To measure', 'To write'], correct: 1 },
            { question: 'What is a wheel and axle used for?', options: ['To cut', 'To lift', 'To move things', 'To write'], correct: 2 },
            { question: 'What is an inclined plane?', options: ['A flat surface', 'A ramp', 'A wheel', 'A lever'], correct: 1 }
        ],
        social: [
            { question: 'What is the highest mountain in Kenya?', options: ['Mt. Kilimanjaro', 'Mt. Kenya', 'Mt. Elgon', 'Mt. Longonot'], correct: 1 },
            { question: 'How many counties does Kenya have?', options: ['45', '46', '47', '48'], correct: 2 },
            { question: 'Which ocean borders Kenya?', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'], correct: 1 }
        ],
        religious: [
            { question: 'How should you resolve conflicts?', options: ['Fighting', 'Peacefully', 'Ignoring', 'Shouting'], correct: 1 },
            { question: 'Should you work with people who are different?', options: ['Yes', 'No', 'Sometimes', 'Never'], correct: 0 },
            { question: 'What promotes harmony?', options: ['Fighting', 'Peace', 'Anger', 'Hatred'], correct: 1 }
        ],
        creative: [
            { question: 'What are traditional dances used for?', options: ['Nothing', 'Tell stories', 'Sleep', 'Eat'], correct: 1 },
            { question: 'Do different communities have different dances?', options: ['Yes', 'No', 'Maybe', 'Never'], correct: 0 },
            { question: 'What do dances celebrate?', options: ['Nothing', 'Events', 'Sadness', 'Anger'], correct: 1 }
        ]
    },
    grade6: {
        english: [
            { question: 'What is a metaphor?', options: ['A comparison using like/as', 'A direct comparison', 'A question', 'A statement'], correct: 1 },
            { question: 'Which is a narrative composition?', options: ['A story', 'A description', 'A letter', 'An argument'], correct: 0 },
            { question: 'What is figurative language?', options: ['Literal words', 'Creative expressions', 'Simple words', 'Numbers'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Insha ya simulizi ni nini?', options: ['Barua', 'Hadithi', 'Maelezo', 'Hoja'], correct: 1 },
            { question: 'Sahihisha: "Mimi nilienda sokoni"', options: ['Correct', 'Mimi nilikwenda sokoni', 'Nilikwenda sokoni', 'Ninaenda sokoni'], correct: 0 },
            { question: 'Aina za insha ni ngapi?', options: ['Mbili', 'Tatu', 'Nne', 'Tano'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is 50% as a fraction?', options: ['¼', '½', '¾', '⅓'], correct: 1 },
            { question: 'What is the ratio 4:8 in simplest form?', options: ['2:4', '1:2', '4:8', '8:16'], correct: 1 },
            { question: 'What is 25% of 100?', options: ['20', '25', '30', '50'], correct: 1 }
        ],
        science: [
            { question: 'Which is a renewable energy source?', options: ['Coal', 'Oil', 'Solar', 'Gas'], correct: 2 },
            { question: 'What type of energy does a battery provide?', options: ['Light', 'Heat', 'Electrical', 'Sound'], correct: 2 },
            { question: 'Can energy change from one form to another?', options: ['Yes', 'No', 'Sometimes', 'Never'], correct: 0 }
        ],
        health: [
            { question: 'What should you say to drugs?', options: ['Yes', 'No', 'Maybe', 'Sometimes'], correct: 1 },
            { question: 'Do drugs harm your body?', options: ['Yes', 'No', 'Maybe', 'Never'], correct: 0 },
            { question: 'If someone offers you drugs, you should:', options: ['Accept', 'Refuse', 'Think about it', 'Try once'], correct: 1 }
        ],
        pretech: [
            { question: 'What makes a simple circuit?', options: ['Battery only', 'Battery, wires, bulb', 'Wires only', 'Bulb only'], correct: 1 },
            { question: 'What allows electricity to flow?', options: ['Insulators', 'Conductors', 'Wood', 'Plastic'], correct: 1 },
            { question: 'Should you touch exposed wires?', options: ['Yes', 'No', 'Sometimes', 'Always'], correct: 1 }
        ],
        social: [
            { question: 'When did Kenya gain independence?', options: ['1960', '1961', '1963', '1964'], correct: 2 },
            { question: 'Who was Kenya\'s first president?', options: ['Daniel Moi', 'Jomo Kenyatta', 'Mwai Kibaki', 'Uhuru Kenyatta'], correct: 1 },
            { question: 'What date is Kenya\'s independence day?', options: ['12th October', '12th December', '1st June', '20th October'], correct: 1 }
        ],
        religious: [
            { question: 'What makes a good leader?', options: ['Dishonesty', 'Honesty', 'Selfishness', 'Greed'], correct: 1 },
            { question: 'Should leaders serve others?', options: ['Yes', 'No', 'Sometimes', 'Never'], correct: 0 },
            { question: 'Can you be a leader in school?', options: ['Yes', 'No', 'Maybe', 'Never'], correct: 0 }
        ],
        creative: [
            { question: 'What can you make from clay?', options: ['Nothing', 'Pots and items', 'Food', 'Water'], correct: 1 },
            { question: 'Should you recycle materials?', options: ['Yes', 'No', 'Sometimes', 'Never'], correct: 0 },
            { question: 'What can you create with local materials?', options: ['Nothing', 'Art and crafts', 'Problems', 'Waste'], correct: 1 }
        ]
    },
    grade7: {
        english: [
            { question: 'What is a novel?', options: ['A short story', 'A long fictional narrative', 'A poem', 'A play'], correct: 1 },
            { question: 'What is a metaphor?', options: ['A comparison using like', 'A direct comparison', 'A question', 'A statement'], correct: 1 },
            { question: 'What is alliteration?', options: ['Rhyming words', 'Repetition of consonant sounds', 'A type of poem', 'A story'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is -5 + 3?', options: ['-8', '-2', '2', '8'], correct: 1 },
            { question: 'What is 2x + 3x?', options: ['5x', '6x', '5x²', '6'], correct: 0 },
            { question: 'What is the area of a rectangle 5cm × 3cm?', options: ['8cm²', '15cm²', '16cm²', '20cm²'], correct: 1 }
        ],
        science: [
            { question: 'What is the symbol for Oxygen?', options: ['O', 'O2', 'Ox', 'OX'], correct: 0 },
            { question: 'What is the formula for water?', options: ['H2O', 'HO2', 'H2O2', 'HO'], correct: 0 },
            { question: 'What is photosynthesis?', options: ['Plant respiration', 'Plant food production', 'Plant growth', 'Plant reproduction'], correct: 1 }
        ],
        business: [
            { question: 'What is a sole proprietorship?', options: ['A partnership', 'A business owned by one person', 'A company', 'A cooperative'], correct: 1 },
            { question: 'What is demand?', options: ['Supply of goods', 'Desire to buy', 'Price of goods', 'Cost of production'], correct: 1 },
            { question: 'What is profit?', options: ['Total sales', 'Revenue minus costs', 'Total costs', 'Revenue plus costs'], correct: 1 }
        ],
        agriculture: [
            { question: 'What is a cash crop?', options: ['Food crop', 'Crop grown for sale', 'Animal feed', 'Wild plant'], correct: 1 },
            { question: 'What is irrigation?', options: ['Planting', 'Watering crops', 'Harvesting', 'Weeding'], correct: 1 },
            { question: 'What is a hoe used for?', options: ['Cutting', 'Digging', 'Watering', 'Harvesting'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Neno "riwaya" ni nini?', options: ['Shairi', 'Hadithi ndefu', 'Tamthilia', 'Methali'], correct: 1 },
            { question: 'Kitenzi ni nini?', options: ['Jina', 'Kitendo', 'Sifa', 'Kielezi'], correct: 1 },
            { question: 'Nomino ni nini?', options: ['Kitendo', 'Jina', 'Sifa', 'Kielezi'], correct: 1 }
        ],
        health: [
            { question: 'What is physical fitness?', options: ['Being sick', 'Being healthy and strong', 'Being tired', 'Being weak'], correct: 1 },
            { question: 'Why is exercise important?', options: ['Makes you tired', 'Keeps you healthy', 'Wastes time', 'Makes you sick'], correct: 1 },
            { question: 'What is a balanced diet?', options: ['Only meat', 'All food groups', 'Only vegetables', 'Only carbs'], correct: 1 }
        ],
        pretech: [
            { question: 'What is a simple machine?', options: ['Computer', 'Lever', 'Car', 'Phone'], correct: 1 },
            { question: 'What does a lever do?', options: ['Cuts things', 'Lifts heavy objects', 'Measures', 'Writes'], correct: 1 },
            { question: 'What is innovation?', options: ['Copying', 'Creating new solutions', 'Breaking things', 'Sleeping'], correct: 1 }
        ],
        social: [
            { question: 'What is the capital of Kenya?', options: ['Mombasa', 'Nairobi', 'Kisumu', 'Nakuru'], correct: 1 },
            { question: 'Which ocean borders Kenya?', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'], correct: 1 },
            { question: 'What is citizenship?', options: ['Being a tourist', 'Being a member of a country', 'Being a visitor', 'Being a student'], correct: 1 }
        ],
        religious: [
            { question: 'What is justice?', options: ['Unfairness', 'Fairness and equality', 'Punishment', 'Reward'], correct: 1 },
            { question: 'What is tolerance?', options: ['Hatred', 'Accepting differences', 'Fighting', 'Ignoring'], correct: 1 },
            { question: 'What is stewardship?', options: ['Destroying', 'Taking care of resources', 'Wasting', 'Ignoring'], correct: 1 }
        ],
        creative: [
            { question: 'What is visual art?', options: ['Music', 'Art you can see', 'Dance', 'Sports'], correct: 1 },
            { question: 'What is drama?', options: ['Painting', 'Acting and performance', 'Singing', 'Running'], correct: 1 },
            { question: 'Why is physical education important?', options: ['It\'s not', 'Keeps body healthy', 'Wastes time', 'Makes you tired'], correct: 1 }
        ],
        lifeskills: [
            { question: 'What is goal setting?', options: ['Giving up', 'Planning what you want to achieve', 'Sleeping', 'Eating'], correct: 1 },
            { question: 'What is communication?', options: ['Silence', 'Sharing information', 'Sleeping', 'Eating'], correct: 1 },
            { question: 'What is critical thinking?', options: ['Not thinking', 'Analyzing and evaluating', 'Guessing', 'Sleeping'], correct: 1 }
        ]
    },
    grade8: {
        english: [
            { question: 'What is a complex sentence?', options: ['One clause', 'Two independent clauses', 'Independent and dependent clause', 'Three clauses'], correct: 2 },
            { question: 'What is personification?', options: ['Comparing things', 'Giving human qualities to non-human things', 'Exaggeration', 'Repetition'], correct: 1 },
            { question: 'What is a thesis statement?', options: ['A question', 'Main argument', 'A conclusion', 'An introduction'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Aina za insha ni ngapi?', options: ['Mbili', 'Tatu', 'Nne', 'Tano'], correct: 1 },
            { question: 'Shairi ni nini?', options: ['Riwaya', 'Ushairi', 'Tamthilia', 'Hadithi'], correct: 1 },
            { question: 'Methali ni nini?', options: ['Shairi', 'Semi yenye mafunzo', 'Hadithi', 'Wimbo'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is x² - 4 factored?', options: ['(x-2)(x-2)', '(x+2)(x+2)', '(x-2)(x+2)', '(x-4)(x+1)'], correct: 2 },
            { question: 'What is the mean of 2, 4, 6, 8?', options: ['4', '5', '6', '20'], correct: 1 },
            { question: 'What is sin(30°)?', options: ['0', '0.5', '0.707', '1'], correct: 1 }
        ],
        science: [
            { question: 'What is mitosis?', options: ['Cell death', 'Cell division', 'Cell growth', 'Cell respiration'], correct: 1 },
            { question: 'What is an enzyme?', options: ['A protein', 'A biological catalyst', 'A hormone', 'A vitamin'], correct: 1 },
            { question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'], correct: 1 }
        ],
        health: [
            { question: 'What is puberty?', options: ['Childhood', 'Transition to adulthood', 'Old age', 'Infancy'], correct: 1 },
            { question: 'Why is hygiene important?', options: ['It\'s not', 'Prevents diseases', 'Wastes time', 'Costs money'], correct: 1 },
            { question: 'What are safe choices?', options: ['Risky decisions', 'Decisions that protect you', 'Random choices', 'Bad decisions'], correct: 1 }
        ],
        pretech: [
            { question: 'What is technical drawing?', options: ['Art', 'Precise drawings with measurements', 'Painting', 'Sketching'], correct: 1 },
            { question: 'What is a workshop?', options: ['Classroom', 'Place for practical work', 'Library', 'Office'], correct: 1 },
            { question: 'What is the design process?', options: ['Random creation', 'Systematic problem solving', 'Guessing', 'Copying'], correct: 1 }
        ],
        social: [
            { question: 'What is Pan-Africanism?', options: ['European unity', 'African unity movement', 'Asian unity', 'American unity'], correct: 1 },
            { question: 'What is interdependence?', options: ['Independence', 'Mutual reliance', 'Isolation', 'Separation'], correct: 1 },
            { question: 'What is geography?', options: ['Study of history', 'Study of Earth', 'Study of space', 'Study of animals'], correct: 1 }
        ],
        religious: [
            { question: 'What is religious tolerance?', options: ['Hatred', 'Respecting all faiths', 'Fighting', 'Ignoring'], correct: 1 },
            { question: 'What promotes peace?', options: ['War', 'Understanding', 'Fighting', 'Hatred'], correct: 1 },
            { question: 'What is harmony?', options: ['Conflict', 'Living peacefully together', 'Fighting', 'Arguing'], correct: 1 }
        ],
        creative: [
            { question: 'What are advanced art techniques?', options: ['Basic drawing', 'Complex artistic methods', 'Simple coloring', 'Stick figures'], correct: 1 },
            { question: 'What is music composition?', options: ['Listening', 'Creating music', 'Dancing', 'Sleeping'], correct: 1 },
            { question: 'What is sports excellence?', options: ['Not trying', 'High performance', 'Giving up', 'Watching'], correct: 1 }
        ],
        business: [
            { question: 'What is entrepreneurship?', options: ['Being employed', 'Starting your own business', 'Being unemployed', 'Studying'], correct: 1 },
            { question: 'What is a business plan?', options: ['A story', 'Strategy for business', 'A game', 'A test'], correct: 1 },
            { question: 'What is financial management?', options: ['Wasting money', 'Managing money wisely', 'Spending all', 'Borrowing'], correct: 1 }
        ],
        agriculture: [
            { question: 'What is livestock?', options: ['Plants', 'Farm animals', 'Tools', 'Buildings'], correct: 1 },
            { question: 'What is poultry?', options: ['Cattle', 'Birds like chickens', 'Fish', 'Goats'], correct: 1 },
            { question: 'What is aquaculture?', options: ['Crop farming', 'Fish farming', 'Cattle rearing', 'Poultry'], correct: 1 }
        ],
        lifeskills: [
            { question: 'What is problem solving?', options: ['Creating problems', 'Finding solutions', 'Ignoring issues', 'Complaining'], correct: 1 },
            { question: 'What is decision making?', options: ['Avoiding choices', 'Choosing between options', 'Guessing', 'Sleeping'], correct: 1 },
            { question: 'What is responsibility?', options: ['Blaming others', 'Being accountable', 'Avoiding duty', 'Running away'], correct: 1 }
        ]
    },
    grade9: {
        english: [
            { question: 'What is a rhetorical question?', options: ['A question needing answer', 'A question for effect', 'A difficult question', 'A simple question'], correct: 1 },
            { question: 'What is irony?', options: ['Saying what you mean', 'Opposite of what you mean', 'Exaggeration', 'Comparison'], correct: 1 },
            { question: 'What is a bibliography?', options: ['A story', 'List of sources', 'A summary', 'An introduction'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Mbinu za kuandika insha ni zipi?', options: ['Hakuna', 'Utangulizi, kiini, hitimisho', 'Moja tu', 'Mbili tu'], correct: 1 },
            { question: 'Uelewa wa lugha ni nini?', options: ['Kutoelewa', 'Kuelewa maana', 'Kusoma tu', 'Kuandika tu'], correct: 1 },
            { question: 'Vidokezo vya mtihani ni nini?', options: ['Kuchezesha', 'Ushauri wa mtihani', 'Kucheza', 'Kulala'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is the quadratic formula used for?', options: ['Adding', 'Solving quadratic equations', 'Graphing', 'Factoring'], correct: 1 },
            { question: 'What is Pythagoras theorem?', options: ['a+b=c', 'a²+b²=c²', 'a×b=c', 'a/b=c'], correct: 1 },
            { question: 'What is the gradient of y=2x+3?', options: ['2', '3', '5', '2x'], correct: 0 }
        ],
        science: [
            { question: 'What is Newton\'s first law?', options: ['F=ma', 'Object at rest stays at rest', 'Action-reaction', 'Gravity'], correct: 1 },
            { question: 'What is an acid?', options: ['pH > 7', 'pH < 7', 'pH = 7', 'pH = 0'], correct: 1 },
            { question: 'What is DNA?', options: ['A protein', 'Genetic material', 'An enzyme', 'A cell'], correct: 1 }
        ],
        health: [
            { question: 'What is wellness?', options: ['Being sick', 'Overall health', 'Being tired', 'Being weak'], correct: 1 },
            { question: 'What is mental health?', options: ['Physical health', 'Emotional wellbeing', 'Being sick', 'Being tired'], correct: 1 },
            { question: 'Why is nutrition important?', options: ['It\'s not', 'Provides energy and health', 'Wastes money', 'Makes you sick'], correct: 1 }
        ],
        pretech: [
            { question: 'What is a project?', options: ['A test', 'Planned work to achieve goal', 'A game', 'A story'], correct: 1 },
            { question: 'What is design planning?', options: ['Random work', 'Systematic planning', 'Guessing', 'Sleeping'], correct: 1 },
            { question: 'What is problem solving?', options: ['Creating problems', 'Finding solutions', 'Ignoring', 'Complaining'], correct: 1 }
        ],
        social: [
            { question: 'What are global issues?', options: ['Local problems', 'Worldwide concerns', 'Personal issues', 'School issues'], correct: 1 },
            { question: 'What is governance?', options: ['Chaos', 'System of ruling', 'Anarchy', 'Confusion'], correct: 1 },
            { question: 'What is sustainable development?', options: ['Destruction', 'Development that lasts', 'Temporary growth', 'Pollution'], correct: 1 }
        ],
        religious: [
            { question: 'What is an ethical dilemma?', options: ['Easy choice', 'Difficult moral choice', 'Simple decision', 'No choice'], correct: 1 },
            { question: 'What is social responsibility?', options: ['Ignoring society', 'Caring for community', 'Being selfish', 'Isolation'], correct: 1 },
            { question: 'What is community service?', options: ['Being served', 'Helping community', 'Taking from community', 'Ignoring community'], correct: 1 }
        ],
        creative: [
            { question: 'What is a portfolio?', options: ['A bag', 'Collection of work', 'A book', 'A test'], correct: 1 },
            { question: 'What is documentation?', options: ['Ignoring', 'Recording work', 'Destroying', 'Hiding'], correct: 1 },
            { question: 'What is a performance piece?', options: ['Written work', 'Live presentation', 'Drawing', 'Sleeping'], correct: 1 }
        ],
        business: [
            { question: 'What is business management?', options: ['Chaos', 'Organizing business', 'Destroying business', 'Ignoring business'], correct: 1 },
            { question: 'What is marketing?', options: ['Hiding products', 'Promoting products', 'Destroying products', 'Ignoring products'], correct: 1 },
            { question: 'What are business operations?', options: ['Closing business', 'Daily activities', 'Destroying business', 'Ignoring business'], correct: 1 }
        ],
        agriculture: [
            { question: 'What is agribusiness?', options: ['Farming only', 'Farming as business', 'Not farming', 'Destroying farms'], correct: 1 },
            { question: 'What is market analysis?', options: ['Ignoring market', 'Studying market', 'Destroying market', 'Avoiding market'], correct: 1 },
            { question: 'What is value addition?', options: ['Reducing value', 'Increasing product value', 'Destroying products', 'Ignoring products'], correct: 1 }
        ],
        lifeskills: [
            { question: 'What is career planning?', options: ['No planning', 'Planning your future', 'Avoiding work', 'Sleeping'], correct: 1 },
            { question: 'What is job readiness?', options: ['Not ready', 'Prepared for work', 'Avoiding work', 'Sleeping'], correct: 1 },
            { question: 'What is further education?', options: ['Stopping school', 'Continuing learning', 'Avoiding school', 'Sleeping'], correct: 1 }
        ]
    },
    grade10: {
        english: [
            { question: 'Who wrote Romeo and Juliet?', options: ['Dickens', 'Shakespeare', 'Austen', 'Orwell'], correct: 1 },
            { question: 'What is a tragedy?', options: ['Happy story', 'Sad story with downfall', 'Comedy', 'Adventure'], correct: 1 },
            { question: 'What is literary criticism?', options: ['Praising books', 'Analyzing literature', 'Writing books', 'Reading books'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Fasihi simulizi ni nini?', options: ['Fasihi ya kuandika', 'Fasihi ya mdomo', 'Fasihi ya kisasa', 'Fasihi ya kigeni'], correct: 1 },
            { question: 'Riwaya ni nini?', options: ['Shairi', 'Hadithi ndefu', 'Tamthilia', 'Methali'], correct: 1 },
            { question: 'Uchambuzi wa kazi ni nini?', options: ['Kusoma tu', 'Kuchambua kina', 'Kuandika', 'Kucheza'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is a derivative?', options: ['Rate of change', 'Area under curve', 'A function', 'A constant'], correct: 0 },
            { question: 'What is ∫x dx?', options: ['x', 'x²', 'x²/2', '2x'], correct: 2 },
            { question: 'What is lim(x→0) sin(x)/x?', options: ['0', '1', '∞', 'undefined'], correct: 1 }
        ],
        biology: [
            { question: 'What is DNA replication?', options: ['Cell division', 'Copying DNA', 'Protein synthesis', 'Cell death'], correct: 1 },
            { question: 'What is natural selection?', options: ['Random change', 'Survival of fittest', 'Mutation', 'Adaptation'], correct: 1 },
            { question: 'What is an ecosystem?', options: ['A habitat', 'Community and environment', 'A population', 'A species'], correct: 1 }
        ],
        chemistry: [
            { question: 'What is an alkane?', options: ['Saturated hydrocarbon', 'Unsaturated hydrocarbon', 'An alcohol', 'An acid'], correct: 0 },
            { question: 'What is oxidation?', options: ['Gain of electrons', 'Loss of electrons', 'Gain of protons', 'Loss of protons'], correct: 1 },
            { question: 'What is a mole?', options: ['6.02×10²³ particles', 'A mass', 'A volume', 'A temperature'], correct: 0 }
        ],
        physics: [
            { question: 'What is kinetic energy?', options: ['Stored energy', 'Energy of motion', 'Heat energy', 'Light energy'], correct: 1 },
            { question: 'What is F=ma?', options: ['Energy equation', 'Newton\'s second law', 'Power equation', 'Work equation'], correct: 1 },
            { question: 'What is momentum?', options: ['Force', 'Mass × velocity', 'Energy', 'Acceleration'], correct: 1 }
        ],
        geography: [
            { question: 'What is a landform?', options: ['Water body', 'Natural land feature', 'Building', 'Road'], correct: 1 },
            { question: 'What is climate?', options: ['Daily weather', 'Long-term weather pattern', 'Temperature', 'Rain'], correct: 1 },
            { question: 'What is a map?', options: ['Picture', 'Representation of area', 'Drawing', 'Painting'], correct: 1 }
        ],
        history: [
            { question: 'What is a civilization?', options: ['Chaos', 'Advanced society', 'War', 'Poverty'], correct: 1 },
            { question: 'What is colonialism?', options: ['Independence', 'Foreign control', 'Freedom', 'Democracy'], correct: 1 },
            { question: 'What is modern history?', options: ['Ancient times', 'Recent past', 'Future', 'Prehistoric'], correct: 1 }
        ],
        business: [
            { question: 'What is commerce?', options: ['Farming', 'Trade and business', 'Teaching', 'Medicine'], correct: 1 },
            { question: 'What is marketing?', options: ['Hiding products', 'Promoting products', 'Destroying products', 'Ignoring products'], correct: 1 },
            { question: 'What is finance?', options: ['Spending only', 'Managing money', 'Wasting money', 'Borrowing only'], correct: 1 }
        ],
        computer: [
            { question: 'What is programming?', options: ['Using computer', 'Writing code', 'Playing games', 'Browsing'], correct: 1 },
            { question: 'What is a computer system?', options: ['Monitor only', 'Hardware and software', 'Keyboard only', 'Mouse only'], correct: 1 },
            { question: 'What is the internet?', options: ['A computer', 'Global network', 'A program', 'A game'], correct: 1 }
        ]
    },
    grade11: {
        english: [
            { question: 'What is literary criticism?', options: ['Praising books', 'Analyzing literature', 'Writing books', 'Reading books'], correct: 1 },
            { question: 'What is a research paper?', options: ['Story', 'Academic investigation', 'Poem', 'Play'], correct: 1 },
            { question: 'What is drama analysis?', options: ['Watching plays', 'Studying play elements', 'Acting', 'Writing plays'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Uchambuzi wa riwaya ni nini?', options: ['Kusoma tu', 'Kuchambua kina', 'Kuandika', 'Kucheza'], correct: 1 },
            { question: 'Tamthilia ni nini?', options: ['Riwaya', 'Mchezo wa kuigiza', 'Shairi', 'Hadithi'], correct: 1 },
            { question: 'Tasnifu ni nini?', options: ['Shairi', 'Utafiti wa kina', 'Hadithi', 'Wimbo'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is d/dx(sin x)?', options: ['cos x', '-cos x', 'sin x', '-sin x'], correct: 0 },
            { question: 'What is ∫cos x dx?', options: ['sin x', '-sin x', 'cos x', '-cos x'], correct: 0 },
            { question: 'What is a differential equation?', options: ['An equation', 'Equation with derivatives', 'An integral', 'A function'], correct: 1 }
        ],
        biology: [
            { question: 'What is homeostasis?', options: ['Cell division', 'Maintaining internal balance', 'Growth', 'Reproduction'], correct: 1 },
            { question: 'What is the function of the heart?', options: ['Digest food', 'Pump blood', 'Filter waste', 'Produce hormones'], correct: 1 },
            { question: 'What are neurons?', options: ['Blood cells', 'Nerve cells', 'Muscle cells', 'Bone cells'], correct: 1 }
        ],
        chemistry: [
            { question: 'What is enthalpy?', options: ['Heat content', 'Temperature', 'Pressure', 'Volume'], correct: 0 },
            { question: 'What is electrochemistry?', options: ['Study of acids', 'Study of electricity and chemistry', 'Study of metals', 'Study of gases'], correct: 1 },
            { question: 'What is a catalyst?', options: ['Speeds up reaction', 'Slows reaction', 'Stops reaction', 'No effect'], correct: 0 }
        ],
        physics: [
            { question: 'What is Ohm\'s law?', options: ['V=IR', 'F=ma', 'E=mc²', 'P=IV'], correct: 0 },
            { question: 'What is a magnetic field?', options: ['Electric field', 'Region of magnetic force', 'Gravitational field', 'Heat field'], correct: 1 },
            { question: 'What is electromagnetic induction?', options: ['Creating electricity from magnetism', 'Creating magnetism from electricity', 'Both', 'Neither'], correct: 0 }
        ],
        geography: [
            { question: 'What is urbanization?', options: ['Rural development', 'City growth', 'Farming', 'Mining'], correct: 1 },
            { question: 'What is agriculture?', options: ['Mining', 'Farming', 'Industry', 'Trade'], correct: 1 },
            { question: 'What is industrialization?', options: ['Farming', 'Factory development', 'Trading', 'Mining'], correct: 1 }
        ],
        history: [
            { question: 'What is pre-colonial Africa?', options: ['After colonialism', 'Before colonialism', 'During colonialism', 'Modern Africa'], correct: 1 },
            { question: 'What is colonialism?', options: ['Independence', 'Foreign rule', 'Freedom', 'Democracy'], correct: 1 },
            { question: 'What is independence?', options: ['Foreign rule', 'Self-governance', 'Colonialism', 'Slavery'], correct: 1 }
        ],
        business: [
            { question: 'What is financial accounting?', options: ['Guessing', 'Recording finances', 'Wasting money', 'Borrowing'], correct: 1 },
            { question: 'What is business management?', options: ['Chaos', 'Organizing business', 'Destroying', 'Ignoring'], correct: 1 },
            { question: 'What is economics?', options: ['Wasting', 'Study of resources', 'Destroying', 'Ignoring'], correct: 1 }
        ],
        computer: [
            { question: 'What is OOP?', options: ['Old programming', 'Object-oriented programming', 'Only one program', 'Open programming'], correct: 1 },
            { question: 'What is a database?', options: ['A file', 'Organized data collection', 'A program', 'A game'], correct: 1 },
            { question: 'What is web development?', options: ['Using internet', 'Creating websites', 'Browsing', 'Gaming'], correct: 1 }
        ]
    },
    grade12: {
        english: [
            { question: 'What is exam strategy?', options: ['No plan', 'Planned approach', 'Guessing', 'Sleeping'], correct: 1 },
            { question: 'What are set books?', options: ['Any books', 'Required reading', 'Optional books', 'No books'], correct: 1 },
            { question: 'What is literary analysis?', options: ['Reading only', 'Deep examination', 'Skimming', 'Ignoring'], correct: 1 }
        ],
        kiswahili: [
            { question: 'Maandalizi ya KCSE ni nini?', options: ['Kutojitayarisha', 'Kujitayarisha vizuri', 'Kulala', 'Kucheza'], correct: 1 },
            { question: 'Vitabu vilivyochaguliwa ni nini?', options: ['Vitabu vyovyote', 'Vitabu vya lazima', 'Hakuna vitabu', 'Vitabu vya hiari'], correct: 1 },
            { question: 'Mbinu za mtihani ni nini?', options: ['Kukisia', 'Mikakati ya mtihani', 'Kulala', 'Kucheza'], correct: 1 }
        ],
        mathematics: [
            { question: 'What is integration by parts?', options: ['∫u dv = uv - ∫v du', '∫u dv = uv + ∫v du', '∫u dv = u + v', '∫u dv = uv'], correct: 0 },
            { question: 'What is a Taylor series?', options: ['A sequence', 'Power series expansion', 'A function', 'A derivative'], correct: 1 },
            { question: 'What is a limit?', options: ['Maximum value', 'Value function approaches', 'Minimum value', 'Average value'], correct: 1 }
        ],
        biology: [
            { question: 'What is genetic engineering?', options: ['Natural selection', 'Modifying genes', 'Evolution', 'Mutation'], correct: 1 },
            { question: 'What is biotechnology?', options: ['Study of life', 'Using organisms for technology', 'Study of cells', 'Study of genes'], correct: 1 },
            { question: 'What is biodiversity?', options: ['One species', 'Variety of life', 'Extinction', 'Evolution'], correct: 1 }
        ],
        chemistry: [
            { question: 'What is organic chemistry?', options: ['Study of metals', 'Study of carbon compounds', 'Study of gases', 'Study of acids'], correct: 1 },
            { question: 'What is a polymer?', options: ['Small molecule', 'Large molecule of repeating units', 'An atom', 'An ion'], correct: 1 },
            { question: 'What is equilibrium?', options: ['Forward reaction only', 'Backward reaction only', 'Forward = backward rate', 'No reaction'], correct: 2 }
        ],
        physics: [
            { question: 'What is quantum mechanics?', options: ['Classical physics', 'Physics of very small particles', 'Physics of large objects', 'Relativity'], correct: 1 },
            { question: 'What is nuclear fission?', options: ['Joining nuclei', 'Splitting nuclei', 'Electron movement', 'Proton movement'], correct: 1 },
            { question: 'What is E=mc²?', options: ['Energy-mass equivalence', 'Force equation', 'Power equation', 'Work equation'], correct: 0 }
        ],
        geography: [
            { question: 'What is map work?', options: ['Drawing pictures', 'Reading and interpreting maps', 'Coloring', 'Writing'], correct: 1 },
            { question: 'What is field work?', options: ['Classroom work', 'Practical outdoor study', 'Homework', 'Exams'], correct: 1 },
            { question: 'What is physical geography?', options: ['Human activities', 'Natural features', 'Cities', 'Politics'], correct: 1 }
        ],
        history: [
            { question: 'What is historical analysis?', options: ['Memorizing dates', 'Examining past events', 'Guessing', 'Ignoring'], correct: 1 },
            { question: 'What is essay writing in history?', options: ['Story telling', 'Analytical writing', 'Poetry', 'Fiction'], correct: 1 },
            { question: 'What are exam techniques?', options: ['No plan', 'Strategic approach', 'Guessing', 'Sleeping'], correct: 1 }
        ],
        business: [
            { question: 'What is a case study?', options: ['A story', 'Real business analysis', 'A game', 'A test'], correct: 1 },
            { question: 'What is business strategy?', options: ['No plan', 'Business planning', 'Guessing', 'Chaos'], correct: 1 },
            { question: 'What is KCSE business exam?', options: ['Easy test', 'National exam', 'Class test', 'No exam'], correct: 1 }
        ],
        computer: [
            { question: 'What is theory in computer studies?', options: ['Practical only', 'Concepts and principles', 'Games', 'Browsing'], correct: 1 },
            { question: 'What are practical skills?', options: ['Theory only', 'Hands-on computing', 'Reading only', 'Sleeping'], correct: 1 },
            { question: 'What is project work?', options: ['No work', 'Practical application', 'Theory only', 'Games'], correct: 1 }
        ]
    }
};

function selectGrade(grade) {
    currentGrade = grade;
    document.getElementById('grade-selection').classList.add('hidden');
    loadSubjects();
    document.getElementById('subject-selection').classList.remove('hidden');
}

function loadSubjects() {
    const subjectsContainer = document.getElementById('subjects-container');
    let subjects = [];
    
    // Pre-Primary (PP1 & PP2)
    if (currentGrade === 'pp1' || currentGrade === 'pp2') {
        subjects = [
            { id: 'language', name: 'Language Activities', icon: '📖' },
            { id: 'mathematics', name: 'Mathematical Activities', icon: '🔢' },
            { id: 'environmental', name: 'Environmental Activities', icon: '🌍' },
            { id: 'play', name: 'Play Activities', icon: '🎮' },
            { id: 'psychomotor', name: 'Psychomotor Activities', icon: '🏃' }
        ];
    }
    // Lower Primary (Grade 1-3)
    else if (currentGrade === 'grade1' || currentGrade === 'grade2' || currentGrade === 'grade3') {
        subjects = [
            { id: 'literacy', name: 'Literacy Activities', icon: '📖' },
            { id: 'mathematics', name: 'Mathematical Activities', icon: '🔢' },
            { id: 'environmental', name: 'Environmental Activities', icon: '🌍' },
            { id: 'hygiene', name: 'Hygiene & Nutrition', icon: '🧼' },
            { id: 'religious', name: 'Religious Education', icon: '📿' },
            { id: 'creative', name: 'Creative Activities', icon: '🎨' }
        ];
    }
    // Upper Primary (Grade 4-6)
    else if (currentGrade === 'grade4' || currentGrade === 'grade5' || currentGrade === 'grade6') {
        subjects = [
            { id: 'english', name: 'English', icon: '📚' },
            { id: 'kiswahili', name: 'Kiswahili', icon: '🇰🇪' },
            { id: 'mathematics', name: 'Mathematics', icon: '🔢' },
            { id: 'science', name: 'Integrated Science', icon: '🔬' },
            { id: 'health', name: 'Health Education', icon: '💪' },
            { id: 'pretech', name: 'Pre-Technical Studies', icon: '🔧' },
            { id: 'social', name: 'Social Studies', icon: '🌍' },
            { id: 'religious', name: 'Religious Education', icon: '📿' },
            { id: 'creative', name: 'Creative Arts & Sports', icon: '🎨' }
        ];
    }
    // Junior Secondary (Grade 7-9)
    else if (currentGrade === 'grade7' || currentGrade === 'grade8' || currentGrade === 'grade9') {
        subjects = [
            { id: 'english', name: 'English', icon: '📚' },
            { id: 'kiswahili', name: 'Kiswahili', icon: '🇰🇪' },
            { id: 'mathematics', name: 'Mathematics', icon: '🔢' },
            { id: 'science', name: 'Integrated Science', icon: '🔬' },
            { id: 'health', name: 'Health Education', icon: '💪' },
            { id: 'pretech', name: 'Pre-Technical Studies', icon: '🔧' },
            { id: 'social', name: 'Social Studies', icon: '🌍' },
            { id: 'religious', name: 'Religious Education', icon: '📿' },
            { id: 'creative', name: 'Creative Arts & Sports', icon: '🎨' },
            { id: 'business', name: 'Business Studies', icon: '💼' },
            { id: 'agriculture', name: 'Agriculture', icon: '🌾' },
            { id: 'lifeskills', name: 'Life Skills', icon: '🎯' }
        ];
    }
    // Senior Secondary (Grade 10-12)
    else if (currentGrade === 'grade10' || currentGrade === 'grade11' || currentGrade === 'grade12') {
        subjects = [
            { id: 'english', name: 'English', icon: '📚' },
            { id: 'kiswahili', name: 'Kiswahili', icon: '🇰🇪' },
            { id: 'mathematics', name: 'Mathematics', icon: '🔢' },
            { id: 'biology', name: 'Biology', icon: '🧬' },
            { id: 'chemistry', name: 'Chemistry', icon: '⚗️' },
            { id: 'physics', name: 'Physics', icon: '⚡' },
            { id: 'geography', name: 'Geography', icon: '🗺️' },
            { id: 'history', name: 'History', icon: '📜' },
            { id: 'business', name: 'Business Studies', icon: '💼' },
            { id: 'computer', name: 'Computer Studies', icon: '💻' }
        ];
    }
    // 8-4-4 System (Form 3 & 4)
    else if (currentGrade === 'form3' || currentGrade === 'form4') {
        subjects = [
            { id: 'english', name: 'English', icon: '📚' },
            { id: 'kiswahili', name: 'Kiswahili', icon: '🇰🇪' },
            { id: 'mathematics', name: 'Mathematics', icon: '🔢' },
            { id: 'biology', name: 'Biology', icon: '🧬' },
            { id: 'chemistry', name: 'Chemistry', icon: '⚗️' },
            { id: 'physics', name: 'Physics', icon: '⚡' },
            { id: 'computer', name: 'Computer Studies', icon: '💻' },
            { id: 'geography', name: 'Geography', icon: '🗺️' },
            { id: 'history', name: 'History & Government', icon: '📜' },
            { id: 'cre', name: 'CRE', icon: '✝️' },
            { id: 'ire', name: 'IRE', icon: '☪️' },
            { id: 'business', name: 'Business Studies', icon: '💼' },
            { id: 'agriculture', name: 'Agriculture', icon: '🌾' },
            { id: 'homescience', name: 'Home Science', icon: '🏠' }
        ];
    }
    
    subjectsContainer.innerHTML = subjects.map(subject => `
        <div class="subject-card" onclick="selectSubject('${subject.id}')">
            <span class="icon">${subject.icon}</span>
            <h3>${subject.name}</h3>
        </div>
    `).join('');
}

function goBack() {
    document.getElementById('subject-selection').classList.add('hidden');
    document.getElementById('grade-selection').classList.remove('hidden');
    currentGrade = '';
}

function selectSubject(subject) {
    currentSubject = subject;
    document.getElementById('subject-selection').classList.add('hidden');
    showLesson();
}

function goToSubjects() {
    document.getElementById('lesson-area').classList.add('hidden');
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('subject-selection').classList.remove('hidden');
}

function showLesson() {
    const lessonArea = document.getElementById('lesson-area');
    const lessonContent = document.getElementById('lesson-content');
    
    const lesson = lessons[currentGrade]?.[currentSubject];
    
    // For Form 3 and Form 4, show a simple intro and go straight to quiz
    if ((currentGrade === 'form3' || currentGrade === 'form4') && !lesson) {
        lessonContent.innerHTML = `
            <div class="lesson-card">
                <h3>${currentSubject.charAt(0).toUpperCase() + currentSubject.slice(1)} - ${currentGrade.toUpperCase()}</h3>
                <p>Welcome to ${currentSubject.charAt(0).toUpperCase() + currentSubject.slice(1)}! This section contains practice questions to help you prepare for your KCSE exams.</p>
                <p>Click "Take Quiz" below to start practicing.</p>
                <button class="btn-primary" onclick="showQuizSettings()">Take Quiz 🎯</button>
            </div>
        `;
    } else if (!lesson) {
        // If no lesson exists, show a generic intro with Take Quiz button
        lessonContent.innerHTML = `
            <div class="lesson-card">
                <h3>${currentSubject.charAt(0).toUpperCase() + currentSubject.slice(1)} - ${currentGrade.toUpperCase()}</h3>
                <p>Ready to test your knowledge? Click below to start your quiz!</p>
                <button class="btn-primary" onclick="showQuizSettings()">Take Quiz 🎯</button>
            </div>
        `;
    } else {
        let html = `
            <div class="lesson-card">
                <h3>${lesson.title}</h3>
                <p>${lesson.content}</p>
                ${lesson.activities.map(activity => `<p>${activity.content}</p>`).join('')}
                <button class="btn-primary" onclick="showQuizSettings()">Take Quiz 🎯</button>
            </div>
        `;
        lessonContent.innerHTML = html;
    }
    
    lessonArea.classList.remove('hidden');
}

// Global variable to store current quiz questions
let currentQuizQuestions = [];

// Helper: Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Helper: recursively extract objects with type === 'diagram' from an object/branch
function extractDiagramQuestionsFrom(obj) {
    const results = [];
    function recurse(node) {
        if (!node) return;
        if (Array.isArray(node)) {
            node.forEach(item => {
                if (item && item.type === 'diagram') results.push(item);
                else recurse(item);
            });
        } else if (typeof node === 'object') {
            Object.values(node).forEach(v => recurse(v));
        }
    }
    recurse(obj);
    return results;
}

// Collect diagram questions for the current grade/subject from known globals
// Modified to ONLY collect SVG visual diagram questions
function collectDiagramPool() {
    const pool = [];
    
    // ONLY use visualDiagramQuestions source for SVG-rendered diagrams
    const visualSource = window.visualDiagramQuestions;
    
    if (visualSource && visualSource[currentGrade]) {
        // Get questions for current grade and subject
        if (visualSource[currentGrade][currentSubject]) {
            const questions = visualSource[currentGrade][currentSubject];
            if (Array.isArray(questions)) {
                // Only add questions that have diagramData (SVG questions)
                pool.push(...questions.filter(q => q.diagramData));
            }
        }
    }

    // Filter duplicates (by question text) and return
    const unique = [];
    const seen = new Set();
    pool.forEach(q => {
        const key = q.question + '|' + (q.diagramData ? JSON.stringify(q.diagramData) : '');
        if (!seen.has(key)) {
            seen.add(key);
            unique.push(q);
        }
    });
    return unique;
}

function startQuiz() {
    currentQuizIndex = 0;
    score = 0;
    
    let allQuestions = [];

    // If user specifically requested diagram-based questions, collect them from diagram sources
    if (questionType === 'diagram') {
        allQuestions = collectDiagramPool();
    }
    
    // Try advanced questions first for complex types
    if (questionType !== 'multiple-choice' && typeof getAdvancedQuestions !== 'undefined') {
        const advanced = getAdvancedQuestions(currentGrade, currentSubject, questionType, difficulty);
        if (advanced && advanced.length > 0) {
            allQuestions = advanced;
        }
    }
    
    // Fallback to regular questions - try multiple sources
    if (allQuestions.length === 0) {
        // Special handling for English - check dedicated English question banks first
        if (currentSubject === 'english' || currentSubject === 'English') {
            // Try Form 3-4 English questions
            if ((currentGrade === 'form3' || currentGrade === 'form4') && typeof englishQuestionsForm !== 'undefined' && englishQuestionsForm[currentGrade]) {
                allQuestions = englishQuestionsForm[currentGrade];
            }
        
                // Special handling for Mathematics
                if (allQuestions.length === 0 && (currentSubject === 'mathematics' || currentSubject === 'Mathematics' || currentSubject === 'math' || currentSubject === 'Math')) {
                    if ((currentGrade === 'form3' || currentGrade === 'form4') && typeof mathQuestionsSenior !== 'undefined' && mathQuestionsSenior[currentGrade]) {
                        allQuestions = mathQuestionsSenior[currentGrade];
                    }
                    else if ((currentGrade === 'grade10' || currentGrade === 'grade11' || currentGrade === 'grade12') && typeof mathQuestionsSenior !== 'undefined' && mathQuestionsSenior[currentGrade]) {
                        allQuestions = mathQuestionsSenior[currentGrade];
                    }
                    else if ((currentGrade === 'grade7' || currentGrade === 'grade8' || currentGrade === 'grade9') && typeof mathQuestionsJunior !== 'undefined' && mathQuestionsJunior[currentGrade]) {
                        allQuestions = mathQuestionsJunior[currentGrade];
                    }
                    else if ((currentGrade === 'pp1' || currentGrade === 'pp2' || currentGrade === 'grade1' || currentGrade === 'grade2' || currentGrade === 'grade3' || currentGrade === 'grade4' || currentGrade === 'grade5' || currentGrade === 'grade6') && typeof mathQuestionsPrimary !== 'undefined' && mathQuestionsPrimary[currentGrade]) {
                        allQuestions = mathQuestionsPrimary[currentGrade];
                    }
                }
        
                // Special handling for Science
                if (allQuestions.length === 0 && (currentSubject === 'science' || currentSubject === 'Science')) {
                    if ((currentGrade === 'grade7' || currentGrade === 'grade8' || currentGrade === 'grade9') && typeof scienceQuestionsJunior !== 'undefined' && scienceQuestionsJunior[currentGrade]) {
                        allQuestions = scienceQuestionsJunior[currentGrade];
                    }
                    else if ((currentGrade === 'pp1' || currentGrade === 'pp2' || currentGrade === 'grade1' || currentGrade === 'grade2' || currentGrade === 'grade3' || currentGrade === 'grade4' || currentGrade === 'grade5' || currentGrade === 'grade6') && typeof scienceQuestionsPrimary !== 'undefined' && scienceQuestionsPrimary[currentGrade]) {
                        allQuestions = scienceQuestionsPrimary[currentGrade];
                    }
                }
        
                // Special handling for Kiswahili
                if (allQuestions.length === 0 && (currentSubject === 'kiswahili' || currentSubject === 'Kiswahili')) {
                    if ((currentGrade === 'pp1' || currentGrade === 'pp2' || currentGrade === 'grade1' || currentGrade === 'grade2' || currentGrade === 'grade3' || currentGrade === 'grade4' || currentGrade === 'grade5' || currentGrade === 'grade6') && typeof kiswahiliQuestionsPrimary !== 'undefined' && kiswahiliQuestionsPrimary[currentGrade]) {
                        allQuestions = kiswahiliQuestionsPrimary[currentGrade];
                    }
                }
        
                // Special handling for Social Studies
                if (allQuestions.length === 0 && (currentSubject === 'social studies' || currentSubject === 'Social Studies' || currentSubject === 'socialstudies' || currentSubject === 'SocialStudies')) {
                    if ((currentGrade === 'pp1' || currentGrade === 'pp2' || currentGrade === 'grade1' || currentGrade === 'grade2' || currentGrade === 'grade3' || currentGrade === 'grade4' || currentGrade === 'grade5' || currentGrade === 'grade6') && typeof socialStudiesQuestionsPrimary !== 'undefined' && socialStudiesQuestionsPrimary[currentGrade]) {
                        allQuestions = socialStudiesQuestionsPrimary[currentGrade];
                    }
                }
            // Try Senior Secondary English (Grade 10-12)
            else if ((currentGrade === 'grade10' || currentGrade === 'grade11' || currentGrade === 'grade12') && typeof englishQuestionsSenior !== 'undefined' && englishQuestionsSenior[currentGrade]) {
                allQuestions = englishQuestionsSenior[currentGrade];
            }
            // Try Junior Secondary English (Grade 7-9)
            else if ((currentGrade === 'grade7' || currentGrade === 'grade8' || currentGrade === 'grade9') && typeof englishQuestionsJunior !== 'undefined' && englishQuestionsJunior[currentGrade]) {
                allQuestions = englishQuestionsJunior[currentGrade];
            }
            // Try Primary English (Grade 1-6)
            else if ((currentGrade === 'grade1' || currentGrade === 'grade2' || currentGrade === 'grade3' || currentGrade === 'grade4' || currentGrade === 'grade5' || currentGrade === 'grade6') && typeof englishQuestionsPrimary !== 'undefined' && englishQuestionsPrimary[currentGrade]) {
                allQuestions = englishQuestionsPrimary[currentGrade];
            }
            // Try Pre-Primary English (PP1-PP2)
            else if ((currentGrade === 'pp1' || currentGrade === 'pp2') && typeof englishQuestionsPP !== 'undefined' && englishQuestionsPP[currentGrade]) {
                allQuestions = englishQuestionsPP[currentGrade];
            }
        }
        
        // If no questions found yet, try KCSE questions first for Form 3 & 4
        if (allQuestions.length === 0 && typeof kcseQuestions !== 'undefined' && kcseQuestions[currentGrade]?.[currentSubject]) {
            allQuestions = kcseQuestions[currentGrade][currentSubject];
        }
        // Try 8-4-4 Form 3 & 4 questions
        else if (allQuestions.length === 0 && typeof form344Questions !== 'undefined' && form344Questions[currentGrade]?.[currentSubject]) {
            allQuestions = form344Questions[currentGrade][currentSubject];
        }
        // Try primary questions (PP1-Grade 6)
        else if (allQuestions.length === 0 && typeof primaryQuestions !== 'undefined' && primaryQuestions[currentGrade]?.[currentSubject]) {
            allQuestions = primaryQuestions[currentGrade][currentSubject];
        }
        // Try comprehensive questions (Grade 7-9)
        else if (allQuestions.length === 0 && typeof comprehensiveQuestions !== 'undefined' && comprehensiveQuestions[currentGrade]?.[currentSubject]) {
            allQuestions = comprehensiveQuestions[currentGrade][currentSubject];
        }
        // Try senior questions (Grade 10-12)
        else if (allQuestions.length === 0 && typeof seniorQuestions !== 'undefined' && seniorQuestions[currentGrade]?.[currentSubject]) {
            allQuestions = seniorQuestions[currentGrade][currentSubject];
        }
        // Try programmatically generated questions
        else if (allQuestions.length === 0 && typeof allGradesQuestions !== 'undefined' && allGradesQuestions[currentGrade]?.[currentSubject]) {
            allQuestions = allGradesQuestions[currentGrade][currentSubject];
        }
        // Final fallback to basic quizzes
        else if (allQuestions.length === 0 && quizzes[currentGrade]?.[currentSubject]) {
            allQuestions = quizzes[currentGrade][currentSubject];
        }
    }
    
    if (!allQuestions || allQuestions.length === 0) {
        alert('No questions available for this selection. Please try a different question type or subject.');
        return;
    }
    
    // Filter by question type BEFORE selecting random questions
    let typeFilteredQuestions = allQuestions;
    if (questionType && questionType !== 'all') {
        typeFilteredQuestions = allQuestions.filter(q => {
            const qType = q.type || 'multiple-choice';
            return qType === questionType;
        });
        
        // If no questions of requested type, warn user
        if (typeFilteredQuestions.length === 0) {
            console.warn(`No ${questionType} questions found. Showing all available questions.`);
            typeFilteredQuestions = allQuestions;
        }
    }
    
    // Select questions based on user preference (uses questionCount variable)
    currentQuizQuestions = getRandomQuestions(typeFilteredQuestions, questionCount);
    
    // Shuffle answers for each question
    currentQuizQuestions = currentQuizQuestions.map(q => shuffleAnswers(q));
    
    document.getElementById('lesson-area').classList.add('hidden');
    document.getElementById('quiz-area').classList.remove('hidden');
    showQuestion();
}

// Function to get random questions from a pool
function getRandomQuestions(questionPool, count) {
    // Filter by question type if not 'all'
    let filtered = questionPool;
    if (questionType && questionType !== 'all') {
        filtered = questionPool.filter(q => {
            // Default questions without type are 'multiple-choice'
            const qType = q.type || 'multiple-choice';
            return qType === questionType;
        });
    }
    
    // If filtered list is empty (no questions of that type), use all
    if (filtered.length === 0) {
        filtered = questionPool;
    }
    
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

function showQuestion() {
    const quizContent = document.getElementById('quiz-content');
    
    if (currentQuizIndex >= currentQuizQuestions.length) {
        showResults();
        return;
    }
    
    const question = currentQuizQuestions[currentQuizIndex];
    
    // Check if question has diagram data and render it
    let diagramHTML = '';
    if (question.diagramData && typeof DiagramRenderer !== 'undefined') {
        const diagramElement = DiagramRenderer.render(question.diagramData.type, question.diagramData);
        diagramHTML = diagramElement.outerHTML;
    }
    
    // If it's a diagram question WITH options, treat it as multiple choice with diagram
    if (question.type === 'diagram' && question.options && Array.isArray(question.options) && question.options.length > 0) {
        let html = `
            <div class="quiz-question">
                <h3>Question ${currentQuizIndex + 1} of ${currentQuizQuestions.length}</h3>
                ${diagramHTML}
                <p style="font-size: 1.3em; margin: 20px 0;">${question.question}</p>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" onclick="checkAnswer(${index})">${option}</button>
                    `).join('')}
                </div>
            </div>
        `;
        quizContent.innerHTML = html;
        return;
    }
    
    // Check if it's a special question type (calculation, essay, diagram without options)
    const specialRender = renderQuestion(question);
    if (specialRender) {
        quizContent.innerHTML = specialRender;
        return;
    }
    
    // Default multiple choice rendering
    let html = `
        <div class="quiz-question">
            <h3>Question ${currentQuizIndex + 1} of ${currentQuizQuestions.length}</h3>
            ${diagramHTML}
            <p style="font-size: 1.3em; margin: 20px 0;">${question.question}</p>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <button class="quiz-option" onclick="checkAnswer(${index})">${option}</button>
                `).join('')}
            </div>
        </div>
    `;
    
    quizContent.innerHTML = html;
}

function checkAnswer(selectedIndex) {
    const question = currentQuizQuestions[currentQuizIndex];
    const options = document.querySelectorAll('.quiz-option');
    
    // Store user's answer for review later
    question.userAnswer = selectedIndex;
    question.userCorrect = (selectedIndex === question.correct);
    
    // Disable all options
    options.forEach((option, index) => {
        option.style.pointerEvents = 'none';
        if (index === question.correct) {
            option.classList.add('correct');
        } else if (index === selectedIndex) {
            option.classList.add('incorrect');
        }
    });
    
    // Update score if correct
    if (selectedIndex === question.correct) {
        score++;
    }
    
    // Move to next question or show results
    setTimeout(() => {
        currentQuizIndex++;
        
        // Check if this was the last question
        if (currentQuizIndex >= currentQuizQuestions.length) {
            showResults();
        } else {
            showQuestion();
        }
    }, 1000);
}

// Old showExplanation function removed - now using reviewAnswers() at the end

function showResults() {
    // Stop timer if running
    stopTimer();
    document.getElementById('timer-display').style.display = 'none';
    
    const quizContent = document.getElementById('quiz-content');
    const percentage = Math.round((score / currentQuizQuestions.length) * 100);
    
    let message = '';
    let emoji = '';
    
    if (percentage >= 80) {
        message = 'Excellent work!';
        emoji = '🌟';
    } else if (percentage >= 60) {
        message = 'Good job!';
        emoji = '👍';
    } else {
        message = 'Keep practicing!';
        emoji = '💪';
    }
    
    // Save to history
    saveQuizToHistory(score, currentQuizQuestions.length, percentage);
    
    // Track progress and get XP/achievements
    let xpGained = 0;
    let newAchievements = [];
    if (typeof progressTracker !== 'undefined') {
        const quizData = {
            grade: currentGrade,
            subject: currentSubject,
            questionType: document.getElementById('question-type')?.value || 'all',
            difficulty: document.getElementById('difficulty')?.value || 'mixed',
            score: score,
            totalQuestions: currentQuizQuestions.length,
            timeSpent: timerSeconds || 0,
            questions: currentQuizQuestions
        };
        const record = progressTracker.recordQuiz(quizData);
        xpGained = Math.floor((score / currentQuizQuestions.length) * 100); // Approximate XP
        
        // Check for new achievements
        const stats = progressTracker.getOverallStats();
        const recentBadges = progressTracker.getBadges().slice(-3);
        newAchievements = recentBadges;
    }
    
    // Build achievements display
    let achievementsHTML = '';
    if (newAchievements.length > 0) {
        achievementsHTML = '<div style="margin: 20px 0; padding: 15px; background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%); border-radius: 10px;">';
        achievementsHTML += '<h4>🏆 New Achievements!</h4>';
        newAchievements.forEach(badge => {
            achievementsHTML += `<div style="margin: 5px 0;">✨ <strong>${badge.title}</strong>: ${badge.description}</div>`;
        });
        achievementsHTML += '</div>';
    }
    
    quizContent.innerHTML = `
        <div class="score-display">
            <h3>${emoji} ${message} ${emoji}</h3>
            <p style="font-size: 2em; margin: 20px 0;">${score} / ${currentQuizQuestions.length}</p>
            <p style="font-size: 1.5em;">${percentage}%</p>
            ${xpGained > 0 ? `<p style="color: #667eea; font-weight: bold;">+${xpGained} XP Earned! 🎯</p>` : ''}
            ${achievementsHTML}
            <div style="margin-top: 30px; padding: 20px; background: #f0f7ff; border-radius: 10px; border-left: 4px solid #667eea;">
                <p style="font-size: 1.1em; margin-bottom: 10px;">📚 <strong>Reviewing your answers in 3 seconds...</strong></p>
                <p style="color: #666; font-size: 0.9em;">Learn from your mistakes and reinforce correct answers!</p>
            </div>
        </div>
    `;
    
    // Automatically show review after 3 seconds
    setTimeout(() => {
        reviewAnswers();
    }, 3000);
}

// Review all answers with explanations
function reviewAnswers() {
    const quizContent = document.getElementById('quiz-content');
    
    let reviewHTML = `
        <div class="review-container">
            <h2>📝 Answer Review</h2>
            <p style="margin-bottom: 20px;">Review your answers and learn from explanations</p>
    `;
    
    currentQuizQuestions.forEach((question, index) => {
        const userAnswer = question.userAnswer;
        const isCorrect = userAnswer === question.correct;
        const userAnswerText = question.options[userAnswer];
        const correctAnswerText = question.options[question.correct];
        
        // Generate explanation
        let explanation = '';
        if (question.explanation) {
            explanation = question.explanation;
        } else {
            explanation = `The correct answer is "${correctAnswerText}".`;
        }
        
        // Add hint if available
        if (question.hint) {
            explanation += `<br><br>💡 <strong>Hint:</strong> ${question.hint}`;
        }
        
        // Add working steps if available
        if (question.workingSteps && question.workingSteps.length > 0) {
            explanation += `<br><br>📝 <strong>Working:</strong><br>`;
            question.workingSteps.forEach(step => {
                explanation += `${step}<br>`;
            });
        }
        
        reviewHTML += `
            <div class="review-question" style="
                margin-bottom: 30px;
                padding: 20px;
                background: white;
                border-radius: 10px;
                border: 2px solid ${isCorrect ? '#28a745' : '#dc3545'};
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            ">
                <h3 style="color: #333;">Question ${index + 1}</h3>
                <p style="font-size: 1.2em; margin: 15px 0; color: #333;">${question.question}</p>
                
                <div style="margin: 15px 0;">
                    <p style="margin: 5px 0;">
                        <strong>Your Answer:</strong> 
                        <span style="color: ${isCorrect ? '#28a745' : '#dc3545'}; font-weight: bold;">
                            ${userAnswerText} ${isCorrect ? '✅' : '❌'}
                        </span>
                    </p>
                    ${!isCorrect ? `
                        <p style="margin: 5px 0;">
                            <strong>Correct Answer:</strong> 
                            <span style="color: #28a745; font-weight: bold;">
                                ${correctAnswerText} ✅
                            </span>
                        </p>
                    ` : ''}
                </div>
                
                <div style="
                    margin-top: 15px;
                    padding: 15px;
                    background: ${isCorrect ? '#d4edda' : '#fff3cd'};
                    border-radius: 5px;
                    color: #333;
                ">
                    <strong>📚 Explanation:</strong><br>
                    ${explanation}
                </div>
            </div>
        `;
    });
    
    reviewHTML += `
            <div style="text-align: center; margin-top: 40px; padding: 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 15px;">
                <h3 style="color: white; margin-bottom: 20px;">What would you like to do next?</h3>
                <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    <button class="btn-primary" style="background: white; color: #667eea; font-size: 1.1em; padding: 15px 30px;" onclick="retakeQuiz()">
                        🔄 Retake Quiz
                    </button>
                    <button class="btn-primary" style="background: #38ef7d; color: white; font-size: 1.1em; padding: 15px 30px;" onclick="goToSubjects()">
                        📚 Choose Another Subject
                    </button>
                    <button class="btn-primary" style="background: #f093fb; color: white; font-size: 1.1em; padding: 15px 30px;" onclick="window.location.href='dashboard.html'">
                        📊 View Progress
                    </button>
                </div>
            </div>
        </div>
    `;
    
    quizContent.innerHTML = reviewHTML;
    
    // Scroll to top to see the review
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Retake quiz with same settings
function retakeQuiz() {
    // Reset quiz state
    currentQuizIndex = 0;
    score = 0;
    
    // Shuffle questions for variety
    currentQuizQuestions = shuffleArray([...currentQuizQuestions]);
    
    // Reset user answers
    currentQuizQuestions.forEach(q => {
        delete q.userAnswer;
        delete q.userCorrect;
    });
    
    // Start the quiz again
    startQuiz();
}

// Show quiz settings
function showQuizSettings() {
    // Subjects that support diagrams (geometry, graphs, charts, etc.)
    const diagramSubjects = ['mathematics', 'science', 'chemistry', 'physics', 'biology'];
    
    // Subjects that support calculations
    const calculationSubjects = ['mathematics', 'chemistry', 'physics'];
    
    // Get the question type dropdown
    const questionTypeSelect = document.getElementById('question-type');
    
    // Reset to default options
    questionTypeSelect.innerHTML = `
        <option value="all">All Types</option>
        <option value="multiple-choice">Multiple Choice</option>
    `;
    
    // Add calculation option if subject supports it
    if (calculationSubjects.includes(currentSubject)) {
        questionTypeSelect.innerHTML += '<option value="calculation">Calculations</option>';
    }
    
    // Add diagram option if subject supports it
    if (diagramSubjects.includes(currentSubject)) {
        questionTypeSelect.innerHTML += '<option value="diagram">Diagram-based</option>';
    }
    
    // Add essay option (all subjects can have essays)
    questionTypeSelect.innerHTML += '<option value="essay">Essay Questions</option>';
    
    document.getElementById('lesson-area').classList.add('hidden');
    document.getElementById('quiz-settings').classList.remove('hidden');
}

// Back to lesson
function backToLesson() {
    document.getElementById('quiz-settings').classList.add('hidden');
    document.getElementById('lesson-area').classList.remove('hidden');
}

// Start quiz with custom settings
function startQuizWithSettings() {
    questionCount = parseInt(document.getElementById('question-count').value) || 10;
    questionType = document.getElementById('question-type').value;
    difficulty = document.getElementById('difficulty').value;
    timerEnabled = document.getElementById('timer-enabled').checked;
    timerMinutes = parseInt(document.getElementById('timer-minutes').value) || 30;
    
    document.getElementById('quiz-settings').classList.add('hidden');
    startQuiz();
    
    // Start timer if enabled
    if (timerEnabled) {
        document.getElementById('timer-display').style.display = 'block';
        startTimer(timerMinutes);
    } else {
        document.getElementById('timer-display').style.display = 'none';
    }
}

// Shuffle answers for a question while tracking the correct answer
function shuffleAnswers(question) {
    if (!question.options || !Array.isArray(question.options)) {
        return question;
    }
    
    // Create array of indices
    const indices = question.options.map((_, i) => i);
    
    // Shuffle indices
    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    
    // Create new shuffled options and find new correct index
    const shuffledOptions = indices.map(i => question.options[i]);
    const newCorrectIndex = indices.indexOf(question.correct);
    
    return {
        ...question,
        options: shuffledOptions,
        correct: newCorrectIndex
    };
}

// Save quiz to history
function saveQuizToHistory(score, total, percentage) {
    const historyItem = {
        date: new Date().toLocaleString(),
        grade: currentGrade,
        subject: currentSubject,
        score: score,
        total: total,
        percentage: percentage,
        questionCount: questionCount,
        questionType: questionType,
        difficulty: difficulty
    };
    
    quizHistory.unshift(historyItem);
    
    // Keep only last 50 quizzes
    if (quizHistory.length > 50) {
        quizHistory = quizHistory.slice(0, 50);
    }
    
    localStorage.setItem('quizHistory', JSON.stringify(quizHistory));
}

// Show quiz history
function showHistory() {
    document.getElementById('grade-selection').classList.add('hidden');
    document.getElementById('subject-selection').classList.add('hidden');
    document.getElementById('lesson-area').classList.add('hidden');
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('quiz-settings').classList.add('hidden');
    
    const historySection = document.getElementById('quiz-history');
    const historyContent = document.getElementById('history-content');
    
    if (quizHistory.length === 0) {
        historyContent.innerHTML = '<p style="text-align: center; font-size: 1.2em; color: #666;">No quiz history yet. Take a quiz to see your progress!</p>';
    } else {
        const historyHTML = quizHistory.map((item, index) => `
            <div class="history-item">
                <button class="delete-item-btn" onclick="deleteHistoryItem(${index})" title="Delete this quiz">✕</button>
                <h3>${item.grade.toUpperCase()} - ${item.subject.charAt(0).toUpperCase() + item.subject.slice(1)}</h3>
                <p><strong>Date:</strong> ${item.date}</p>
                <p><strong>Questions:</strong> ${item.questionCount} (${item.questionType}, ${item.difficulty})</p>
                <p class="history-score">Score: ${item.score}/${item.total} (${item.percentage}%)</p>
            </div>
        `).join('');
        
        // Calculate statistics
        const totalQuizzes = quizHistory.length;
        const averageScore = Math.round(quizHistory.reduce((sum, item) => sum + item.percentage, 0) / totalQuizzes);
        const highestScore = Math.max(...quizHistory.map(item => item.percentage));
        const lowestScore = Math.min(...quizHistory.map(item => item.percentage));
        
        historyContent.innerHTML = `
            <div class="history-header">
                <h3 style="color: #667eea; margin-bottom: 15px;">📊 Your Statistics</h3>
                <div class="stats-grid">
                    <div class="stat-card">
                        <p class="stat-label">Total Quizzes</p>
                        <p class="stat-value">${totalQuizzes}</p>
                    </div>
                    <div class="stat-card">
                        <p class="stat-label">Average Score</p>
                        <p class="stat-value">${averageScore}%</p>
                    </div>
                    <div class="stat-card">
                        <p class="stat-label">Highest Score</p>
                        <p class="stat-value">${highestScore}%</p>
                    </div>
                    <div class="stat-card">
                        <p class="stat-label">Lowest Score</p>
                        <p class="stat-value">${lowestScore}%</p>
                    </div>
                </div>
                <button class="btn-danger" onclick="clearHistory()">🗑️ Clear All History</button>
            </div>
            ${historyHTML}
        `;
    }
    
    historySection.classList.remove('hidden');
}

// Close history
function closeHistory() {
    document.getElementById('quiz-history').classList.add('hidden');
    document.getElementById('grade-selection').classList.remove('hidden');
}

// Clear history
function clearHistory() {
    if (confirm('Are you sure you want to clear all quiz history? This action cannot be undone.')) {
        quizHistory = [];
        localStorage.removeItem('quizHistory');
        showHistory(); // Refresh the display
        alert('✅ Quiz history cleared successfully!');
    }
}

// Delete individual history item
function deleteHistoryItem(index) {
    if (confirm('Delete this quiz from history?')) {
        quizHistory.splice(index, 1);
        localStorage.setItem('quizHistory', JSON.stringify(quizHistory));
        showHistory(); // Refresh the display
    }
}

// Render different question types
function renderQuestion(question) {
    if (question.type === 'calculation') {
        return `
            <div class="calculation-question">
                <h3>Question ${currentQuizIndex + 1} of ${currentQuizQuestions.length}</h3>
                <p style="font-size: 1.3em; margin: 20px 0;">${question.question}</p>
                <input type="text" class="calculation-input" id="answer-input" placeholder="Enter your answer">
                ${question.unit ? `<p style="margin-top: 10px; color: #666;">Unit: ${question.unit}</p>` : ''}
                <button class="btn-primary" style="margin-top: 20px;" onclick="checkCalculation('${question.answer}', '${question.unit || ''}')">Submit Answer</button>
            </div>
        `;
    } else if (question.type === 'essay') {
        return `
            <div class="essay-question">
                <h3>Question ${currentQuizIndex + 1} of ${currentQuizQuestions.length}</h3>
                <p style="font-size: 1.3em; margin: 20px 0;">${question.question}</p>
                <p style="color: #666;"><strong>Minimum words:</strong> ${question.minWords || 50}</p>
                ${question.maxWords ? `<p style="color: #666;"><strong>Maximum words:</strong> ${question.maxWords}</p>` : ''}
                <textarea class="essay-answer" id="essay-answer" placeholder="Write your answer here..." rows="10"></textarea>
                <p style="margin-top: 10px; color: #666;">Word count: <span id="word-count">0</span></p>
                <button class="btn-primary" style="margin-top: 20px;" onclick="submitEssay(${question.minWords || 50})">Submit Essay</button>
            </div>
        `;
    } else if (question.type === 'diagram' && (!question.options || question.options.length === 0)) {
        // Only for diagram questions WITHOUT options (labeling exercises)
        return `
            <div class="diagram-container">
                <h3>Question ${currentQuizIndex + 1} of ${currentQuizQuestions.length}</h3>
                <p style="font-size: 1.3em; margin: 20px 0;">${question.question}</p>
                <div class="diagram-image">${question.diagramDescription || ''}</div>
                <p style="margin-top: 20px; font-style: italic; color: #666;">This is a labeling exercise. Review the diagram and click Next to continue.</p>
                <button class="btn-primary" style="margin-top: 20px;" onclick="nextQuestion()">Next Question →</button>
            </div>
        `;
    }
    
    // Default: return null to use standard multiple choice rendering
    return null;
}

// Check calculation answer
function checkCalculation(correctAnswer, unit) {
    const userAnswer = document.getElementById('answer-input').value.trim();
    const isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
    
    // Store answer for review
    const question = currentQuizQuestions[currentQuizIndex];
    question.userAnswer = userAnswer;
    question.userCorrect = isCorrect;
    
    if (isCorrect) {
        score++;
        alert('✅ Correct! ' + (unit ? `Answer: ${correctAnswer} ${unit}` : `Answer: ${correctAnswer}`));
    } else {
        alert('❌ Incorrect. The correct answer is: ' + correctAnswer + (unit ? ` ${unit}` : ''));
    }
    
    currentQuizIndex++;
    
    // Check if this was the last question
    if (currentQuizIndex >= currentQuizQuestions.length) {
        showResults();
    } else {
        showQuestion();
    }
}

// Submit essay
function submitEssay(minWords) {
    const essay = document.getElementById('essay-answer').value.trim();
    const wordCount = essay.split(/\s+/).filter(word => word.length > 0).length;
    
    if (wordCount < minWords) {
        alert(`Please write at least ${minWords} words. Current count: ${wordCount}`);
        return;
    }
    
    // Store answer for review
    const question = currentQuizQuestions[currentQuizIndex];
    question.userAnswer = essay;
    question.userCorrect = true; // Give credit for completing
    
    // For now, give credit for completing the essay
    score++;
    alert('✅ Essay submitted! In a full version, this would be graded by a teacher.');
    
    currentQuizIndex++;
    
    // Check if this was the last question
    if (currentQuizIndex >= currentQuizQuestions.length) {
        showResults();
    } else {
        showQuestion();
    }
}

// Update word count for essays
document.addEventListener('input', function(e) {
    if (e.target.id === 'essay-answer') {
        const text = e.target.value.trim();
        const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
        const counter = document.getElementById('word-count');
        if (counter) {
            counter.textContent = wordCount;
        }
    }
});

// Next question (for diagram questions)
function nextQuestion() {
    currentQuizIndex++;
    
    // Check if this was the last question
    if (currentQuizIndex >= currentQuizQuestions.length) {
        showResults();
    } else {
        showQuestion();
    }
}
