
        // Quiz questions database (100 questions)
        const questionDatabase = [
            {
                question: "What is the capital of France?",
                answers: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                answers: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest mammal in the world?",
                answers: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "What is the chemical symbol for gold?",
                answers: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "Which ocean is the largest?",
                answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
                correct: 3
            },
            {
                question: "What year did World War II end?",
                answers: ["1944", "1945", "1946", "1947"],
                correct: 1
            },
            {
                question: "What is the smallest country in the world?",
                answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                correct: 1
            },
            {
                question: "Which element has the atomic number 1?",
                answers: ["Helium", "Hydrogen", "Lithium", "Carbon"],
                correct: 1
            },
            {
                question: "What is the longest river in the world?",
                answers: ["Amazon", "Nile", "Mississippi", "Yangtze"],
                correct: 1
            },
            {
                question: "Who wrote 'Romeo and Juliet'?",
                answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                correct: 1
            },
            {
                question: "What is the hardest natural substance on Earth?",
                answers: ["Gold", "Iron", "Diamond", "Quartz"],
                correct: 2
            },
            {
                question: "Which country has the most time zones?",
                answers: ["Russia", "United States", "China", "Canada"],
                correct: 0
            },
            {
                question: "What is the speed of light?",
                answers: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
                correct: 0
            },
            {
                question: "Which is the tallest mountain in the world?",
                answers: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"],
                correct: 2
            },
            {
                question: "What is the currency of Japan?",
                answers: ["Yuan", "Won", "Yen", "Rupee"],
                correct: 2
            },
            {
                question: "Which gas makes up about 78% of Earth's atmosphere?",
                answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                correct: 2
            },
            {
                question: "Who invented the telephone?",
                answers: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Benjamin Franklin"],
                correct: 1
            },
            {
                question: "What is the largest desert in the world?",
                answers: ["Sahara", "Gobi", "Antarctica", "Arabian"],
                correct: 2
            },
            {
                question: "Which blood type is known as the universal donor?",
                answers: ["A+", "B+", "AB+", "O-"],
                correct: 3
            },
            {
                question: "What is the capital of Australia?",
                answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
                correct: 2
            },
            {
                question: "How many bones are in the adult human body?",
                answers: ["196", "206", "216", "226"],
                correct: 1
            },
            {
                question: "Which planet is closest to the Sun?",
                answers: ["Venus", "Mercury", "Earth", "Mars"],
                correct: 1
            },
            {
                question: "What is the most spoken language in the world?",
                answers: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
                correct: 2
            },
            {
                question: "Who developed the theory of evolution?",
                answers: ["Isaac Newton", "Albert Einstein", "Charles Darwin", "Galileo Galilei"],
                correct: 2
            },
            {
                question: "What is the largest organ in the human body?",
                answers: ["Brain", "Liver", "Lungs", "Skin"],
                correct: 3
            },
            {
                question: "Which country invented pizza?",
                answers: ["France", "Italy", "Greece", "Spain"],
                correct: 1
            },
            {
                question: "What is the freezing point of water in Celsius?",
                answers: ["-1°C", "0°C", "1°C", "32°C"],
                correct: 1
            },
            {
                question: "Which sport is known as 'the beautiful game'?",
                answers: ["Basketball", "Tennis", "Football/Soccer", "Baseball"],
                correct: 2
            },
            {
                question: "What is the smallest prime number?",
                answers: ["0", "1", "2", "3"],
                correct: 2
            },
            {
                question: "Which ancient wonder of the world still exists today?",
                answers: ["Hanging Gardens of Babylon", "Colossus of Rhodes", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
                correct: 2
            },
            {
                question: "What does 'www' stand for?",
                answers: ["World Wide Web", "World Wide Wait", "World Wide Wiki", "World Wide War"],
                correct: 0
            },
            {
                question: "Which vitamin is produced when skin is exposed to sunlight?",
                answers: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
                correct: 3
            },
            {
                question: "What is the most abundant element in the universe?",
                answers: ["Oxygen", "Carbon", "Hydrogen", "Helium"],
                correct: 2
            },
            {
                question: "Which country gifted the Statue of Liberty to the United States?",
                answers: ["United Kingdom", "France", "Spain", "Italy"],
                correct: 1
            },
            {
                question: "What is the study of earthquakes called?",
                answers: ["Geology", "Seismology", "Meteorology", "Astronomy"],
                correct: 1
            },
            {
                question: "Which is the longest bone in the human body?",
                answers: ["Tibia", "Fibula", "Femur", "Humerus"],
                correct: 2
            },
            {
                question: "What is the main ingredient in traditional Japanese miso soup?",
                answers: ["Rice", "Soybeans", "Seaweed", "Fish"],
                correct: 1
            },
            {
                question: "Which composer wrote 'The Four Seasons'?",
                answers: ["Mozart", "Beethoven", "Bach", "Vivaldi"],
                correct: 3
            },
            {
                question: "What is the powerhouse of the cell?",
                answers: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"],
                correct: 1
            },
            {
                question: "Which country has the most natural lakes?",
                answers: ["Russia", "United States", "Canada", "Finland"],
                correct: 2
            },
            {
                question: "What is the chemical formula for table salt?",
                answers: ["NaCl", "KCl", "CaCl2", "MgCl2"],
                correct: 0
            },
            {
                question: "Which art movement was Pablo Picasso associated with?",
                answers: ["Impressionism", "Surrealism", "Cubism", "Abstract Expressionism"],
                correct: 2
            },
            {
                question: "What is the largest city in the world by population?",
                answers: ["New York", "Tokyo", "Shanghai", "Delhi"],
                correct: 1
            },
            {
                question: "Which programming language was developed by James Gosling?",
                answers: ["Python", "Java", "C++", "JavaScript"],
                correct: 1
            },
            {
                question: "What is the most recycled material in the world?",
                answers: ["Plastic", "Paper", "Glass", "Steel"],
                correct: 3
            },
            {
                question: "Which hormone is known as the 'stress hormone'?",
                answers: ["Insulin", "Adrenaline", "Cortisol", "Testosterone"],
                correct: 2
            },
            {
                question: "What is the deepest point in Earth's oceans?",
                answers: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Peru-Chile Trench"],
                correct: 2
            },
            {
                question: "Which planet has the most moons?",
                answers: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correct: 1
            },
            {
                question: "What is the study of fungi called?",
                answers: ["Botany", "Zoology", "Mycology", "Microbiology"],
                correct: 2
            },
            {
                question: "Which country is known as the Land of the Rising Sun?",
                answers: ["China", "Thailand", "Japan", "South Korea"],
                correct: 2
            },
            {
                question: "What is the fastest land animal?",
                answers: ["Lion", "Cheetah", "Leopard", "Gazelle"],
                correct: 1
            },
            {
                question: "Which instrument measures atmospheric pressure?",
                answers: ["Thermometer", "Barometer", "Hygrometer", "Anemometer"],
                correct: 1
            },
            {
                question: "What is the most common type of star in the Milky Way?",
                answers: ["Blue Giant", "Red Giant", "White Dwarf", "Red Dwarf"],
                correct: 3
            },
            {
                question: "Which river flows through Egypt?",
                answers: ["Amazon", "Nile", "Congo", "Niger"],
                correct: 1
            },
            {
                question: "What is the hardest rock?",
                answers: ["Granite", "Marble", "Quartzite", "Diamond"],
                correct: 2
            },
            {
                question: "Which mathematical constant is approximately 3.14159?",
                answers: ["e", "π (Pi)", "φ (Phi)", "√2"],
                correct: 1
            },
            {
                question: "What is the largest bird of prey?",
                answers: ["Golden Eagle", "Bald Eagle", "Andean Condor", "Harpy Eagle"],
                correct: 2
            },
            {
                question: "Which scientist proposed the Big Bang theory?",
                answers: ["Stephen Hawking", "Albert Einstein", "Georges Lemaître", "Edwin Hubble"],
                correct: 2
            },
            {
                question: "What is the most electronegative element?",
                answers: ["Oxygen", "Nitrogen", "Fluorine", "Chlorine"],
                correct: 2
            },
            {
                question: "Which empire was ruled by Julius Caesar?",
                answers: ["Greek Empire", "Roman Empire", "Byzantine Empire", "Persian Empire"],
                correct: 1
            },
            {
                question: "What is the study of weather called?",
                answers: ["Climatology", "Meteorology", "Astronomy", "Geography"],
                correct: 1
            },
            {
                question: "Which is the smallest bone in the human body?",
                answers: ["Stapes", "Malleus", "Incus", "Hyoid"],
                correct: 0
            },
            {
                question: "What is the currency of the United Kingdom?",
                answers: ["Euro", "Dollar", "Pound Sterling", "Franc"],
                correct: 2
            },
            {
                question: "Which gas is most abundant in Earth's atmosphere?",
                answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                correct: 2
            },
            {
                question: "Who painted 'Starry Night'?",
                answers: ["Claude Monet", "Vincent van Gogh", "Paul Cézanne", "Edgar Degas"],
                correct: 1
            },
            {
                question: "What is the largest continent by area?",
                answers: ["Africa", "North America", "Asia", "Europe"],
                correct: 2
            },
            {
                question: "Which element is essential for the production of thyroid hormones?",
                answers: ["Iron", "Calcium", "Iodine", "Zinc"],
                correct: 2
            },
            {
                question: "What is the fastest marine animal?",
                answers: ["Dolphin", "Tuna", "Sailfish", "Shark"],
                correct: 2
            },
            {
                question: "Which country has won the most FIFA World Cups?",
                answers: ["Germany", "Argentina", "Italy", "Brazil"],
                correct: 3
            },
            {
                question: "What is the process by which plants make their own food?",
                answers: ["Respiration", "Photosynthesis", "Transpiration", "Germination"],
                correct: 1
            },
            {
                question: "Which is the longest river in Europe?",
                answers: ["Thames", "Rhine", "Danube", "Volga"],
                correct: 3
            },
            {
                question: "What is the most common blood type?",
                answers: ["A+", "B+", "AB+", "O+"],
                correct: 3
            },
            {
                question: "Which planet takes the longest to orbit the Sun?",
                answers: ["Uranus", "Neptune", "Pluto", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest internal organ in the human body?",
                answers: ["Brain", "Liver", "Heart", "Lungs"],
                correct: 1
            },
            {
                question: "Which ancient city was buried by volcanic ash from Mount Vesuvius?",
                answers: ["Athens", "Rome", "Pompeii", "Troy"],
                correct: 2
            },
            {
                question: "What is the study of heredity called?",
                answers: ["Genetics", "Biology", "Anatomy", "Physiology"],
                correct: 0
            },
            {
                question: "Which metal is liquid at room temperature?",
                answers: ["Lead", "Mercury", "Tin", "Zinc"],
                correct: 1
            },
            {
                question: "What is the largest freshwater lake by surface area?",
                answers: ["Lake Baikal", "Lake Superior", "Lake Victoria", "Caspian Sea"],
                correct: 1
            },
            {
                question: "Which scientist developed the periodic table?",
                answers: ["Marie Curie", "Dmitri Mendeleev", "Antoine Lavoisier", "John Dalton"],
                correct: 1
            },
            {
                question: "What is the smallest unit of matter?",
                answers: ["Molecule", "Atom", "Electron", "Proton"],
                correct: 1
            },
            {
                question: "Which country is both in Europe and Asia?",
                answers: ["Russia", "Turkey", "Georgia", "Kazakhstan"],
                correct: 0
            },
            {
                question: "What is the most abundant protein in the human body?",
                answers: ["Keratin", "Collagen", "Hemoglobin", "Insulin"],
                correct: 1
            },
            {
                question: "Which revolution began in 1789?",
                answers: ["American Revolution", "Industrial Revolution", "French Revolution", "Russian Revolution"],
                correct: 2
            },
            {
                question: "What is the SI unit of electric current?",
                answers: ["Volt", "Watt", "Ampere", "Ohm"],
                correct: 2
            },
            {
                question: "Which is the driest continent?",
                answers: ["Africa", "Australia", "Antarctica", "Asia"],
                correct: 2
            },
            {
                question: "What is the most widely used search engine?",
                answers: ["Bing", "Yahoo", "Google", "DuckDuckGo"],
                correct: 2
            },
            {
                question: "Which vitamin deficiency causes scurvy?",
                answers: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
                correct: 2
            },
            {
                question: "What is the capital of Canada?",
                answers: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
                correct: 3
            },
            {
                question: "Which force keeps planets in orbit around the Sun?",
                answers: ["Electromagnetic force", "Nuclear force", "Gravitational force", "Centrifugal force"],
                correct: 2
            },
            {
                question: "What is the largest moon of Saturn?",
                answers: ["Europa", "Ganymede", "Titan", "Io"],
                correct: 2
            },
            {
                question: "Which organ produces insulin?",
                answers: ["Liver", "Kidney", "Pancreas", "Stomach"],
                correct: 2
            },
            {
                question: "What is the most common element in the Earth's crust?",
                answers: ["Silicon", "Aluminum", "Iron", "Oxygen"],
                correct: 3
            },
            {
                question: "Which war was fought between the North and South in America?",
                answers: ["Revolutionary War", "Civil War", "War of 1812", "Spanish-American War"],
                correct: 1
            },
            {
                question: "What is the process of water changing from liquid to gas?",
                answers: ["Condensation", "Evaporation", "Precipitation", "Sublimation"],
                correct: 1
            },
            {
                question: "Which is the largest mammal that ever lived?",
                answers: ["Woolly Mammoth", "Blue Whale", "Tyrannosaurus Rex", "Giant Ground Sloth"],
                correct: 1
            },
            {
                question: "What is the most spoken language in South America?",
                answers: ["Spanish", "Portuguese", "English", "French"],
                correct: 0
            },
            {
                question: "Which particle has no electric charge?",
                answers: ["Proton", "Electron", "Neutron", "Photon"],
                correct: 2
            },
            {
                question: "What is the largest art museum in the world?",
                answers: ["Metropolitan Museum", "British Museum", "Louvre", "Hermitage"],
                correct: 2
            },
            {
                question: "Which planet is known for its prominent ring system?",
                answers: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correct: 1
            },
            {
                question: "What is the most reactive metal?",
                answers: ["Sodium", "Potassium", "Cesium", "Francium"],
                correct: 3
            },
            {
                question: "Which country invented the compass?",
                answers: ["Greece", "Egypt", "China", "India"],
                correct: 2
            },
            {
                question: "What is the study of stars called?",
                answers: ["Astrology", "Astronomy", "Astrophysics", "Cosmology"],
                correct: 1
            }
        ];

        // Game state variables
        let currentQuestions = [];
        let currentQuestionIndex = 0;
        let score = 0;
        let timeLeft = 30;
        let timer;
        let startTime;
        let totalTimeTaken = 0;

        // Screen management
        function showScreen(screenId) {
            const screens = document.querySelectorAll('.screen');
            screens.forEach(screen => screen.classList.remove('active'));
            document.getElementById(screenId).classList.add('active');
        }

        // Start quiz function
        function startQuiz() {
            // Reset game state
            currentQuestionIndex = 0;
            score = 0;
            totalTimeTaken = 0;
            startTime = Date.now();
            
            // Select 20 random questions
            currentQuestions = getRandomQuestions(20);
            
            // Show quiz screen and start first question
            showScreen('quizScreen');
            showQuestion();
            startTimer();
        }

        // Get random questions from database
        function getRandomQuestions(count) {
            const shuffled = [...questionDatabase].sort(() => 0.5 - Math.random());
            return shuffled.slice(0, count);
        }

        // Display current question
        function showQuestion() {
            const question = currentQuestions[currentQuestionIndex];
            
            // Update question number and progress
            document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
            document.getElementById('questionNumber').textContent = `Question ${currentQuestionIndex + 1} of 20`;
            
            // Update progress bar
            const progress = ((currentQuestionIndex) / 20) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
            
            // Display question and answers
            document.getElementById('question').textContent = question.question;
            
            const answersContainer = document.getElementById('answers');
            answersContainer.innerHTML = '';
            
            question.answers.forEach((answer, index) => {
                const answerButton = document.createElement('div');
                answerButton.className = 'answer';
                answerButton.textContent = answer;
                answerButton.onclick = () => selectAnswer(index);
                answersContainer.appendChild(answerButton);
            });
            
            // Reset timer
            timeLeft = 30;
            updateTimerDisplay();
        }

        // Handle answer selection
        function selectAnswer(selectedIndex) {
            clearInterval(timer);
            
            const question = currentQuestions[currentQuestionIndex];
            const answers = document.querySelectorAll('.answer');
            
            // Disable all answers
            answers.forEach(answer => answer.classList.add('disabled'));
            
            // Show correct/incorrect feedback
            if (selectedIndex >= 0) {
                answers[selectedIndex].classList.add(selectedIndex === question.correct ? 'correct' : 'incorrect');
            }
            answers[question.correct].classList.add('correct');
            
            // Update score
            if (selectedIndex === question.correct) {
                score++;
            }
            
            // Move to next question after delay
            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < currentQuestions.length) {
                    showQuestion();
                    startTimer();
                } else {
                    endQuiz();
                }
            }, 2000);
        }

        // Timer functions
        function startTimer() {
            timer = setInterval(() => {
                timeLeft--;
                updateTimerDisplay();
                
                if (timeLeft <= 10) {
                    document.getElementById('timer').classList.add('warning');
                }
                
                if (timeLeft <= 0) {
                    selectAnswer(-1); // Time's up, wrong answer
                }
            }, 1000);
        }

        function updateTimerDisplay() {
            const timerElement = document.getElementById('timer');
            timerElement.textContent = timeLeft;
            
            if (timeLeft > 10) {
                timerElement.classList.remove('warning');
            }
        }

        // End quiz and show results
        function endQuiz() {
            totalTimeTaken = Math.floor((Date.now() - startTime) / 1000);
            
            // Calculate statistics
            const correctAnswers = score;
            const incorrectAnswers = 20 - score;
            const percentage = Math.round((score / 20) * 100);
            
            // Update results display
            document.getElementById('finalScore').textContent = `${score}/20`;
            document.getElementById('correctAnswers').textContent = correctAnswers;
            document.getElementById('incorrectAnswers').textContent = incorrectAnswers;
            document.getElementById('percentage').textContent = percentage + '%';
            document.getElementById('totalTime').textContent = formatTime(totalTimeTaken);
            
            showScreen('resultsScreen');
        }

        // Format time in minutes and seconds
        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
        }

        // Restart quiz
        function restartQuiz() {
            clearInterval(timer);
            showScreen('homeScreen');
        }

