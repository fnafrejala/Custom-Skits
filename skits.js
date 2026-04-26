const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));



async function playRandomSkit() {

    const chatbar = document.getElementById('chatbar');

    if (!chatbar) {

        console.error("Chatbar not found!");

        return;

    }



    const dictionary = {

        PERSON: ["fune", "Jim", "Spongy", "Leafy", "Four", "X", "Announcer", "Rocky", "Gelatin", "Golf Ball", "Tennis Ball", "Firey", "Coiny", "Pencil", "Match", "David", "Dora", "The Face of Evil"],

        DOES: ["wants dance", "grounds", "screams at", "eats", "teleports", "disintegrates", "glitches", "recycles", "transcends", "obliterates", "reformats", "calculates", "melts", "deletes", "duplicates", "ascends"],

        THING: ["bfdi", "a gold trophy", "the universe", "a sandwich", "the recovery center", "yoylecake", "a budget cut", "the dream island", "a gravity distorter", "the H.O.L.E.", "a kinetic energy blaster", "a corrupted save file", "the source code"],

        NUM: ["BW", "42", "999", "7", "googol", "-1", "square root of fish", "NaN", "0.0000001", "infinity plus one", "ERROR_CODE_404", "π"],

        LOC: ["island", "the void", "Yoyle City", "a cardboard box", "the TLC", "the moon", "the 4th dimension", "the elimination area", "the hotel", "the backrooms", "a bowl of soup"],

        QUOTE: ["> ACK!!!", "> OH NO!", "> BEHOLD!", "> HUZZAH!", "> STOP IT!", "> YOYLECAKE!", "> [REDACTED]", "> UNACCEPTABLE!", "> HEE HEE HEE", "> BAZINGA"],

        ADJ: ["slimy", "glowing", "erratic", "radioactive", "spontaneous", "pixelated", "ancient", "forbidden", "extra-crispy", "sentient", "blue-tinted", "vibrating", "non-euclidean", "crunchy"],

        VERB_ING: ["dancing", "screaming", "phasing", "oscillating", "exploding", "rotating", "ascending", "falling", "collapsing", "duplicating", "jittering"],

        EFFECT: ["Infestation", "Glitch", "Protocol", "Containment Breach", "Singularity", "Meltdown", "Paradox", "Temporal Shift", "Reality Collapse", "Z-Struggle"],

        FILLER: ["in", "without", "and", "to", "has begin to", "from", "under", "while", "inside", "despite", "violently", "slowly", "because", "furthermore", "nonetheless", "with regards to", "underneath", "above", "through", "beyond", "amidst", "within", "but also", "therefore", "if"]

    };



    function generateTotalAnarchy() {

        let words = [];

        const targetLength = Math.floor(Math.random() * (207 - 47 + 1)) + 47;

        const keys = Object.keys(dictionary);

        while (words.length < targetLength) {

            let coinFlip = Math.random();

            let newWord = "";

            if (coinFlip > 0.95) {

                newWord = Math.random() > 0.5 ? "[OBJECT_OBJECT]" : "undefined_syntax_error";

            } else if (coinFlip > 0.4) {

                const randomKey = keys[Math.floor(Math.random() * keys.length)];

                const list = dictionary[randomKey];

                newWord = list[Math.floor(Math.random() * list.length)];

            } else {

                const raw = ["begin to", "emergency", "grounds", "without", "Infestation", "has", "it", "is"];

                newWord = raw[Math.floor(Math.random() * raw.length)];

            }

            const chaosRoll = Math.random();

            if (chaosRoll > 0.92) {

                newWord = newWord.toUpperCase();

            } else if (chaosRoll < 0.05) {

                newWord = newWord + "...";

            }

            words.push(newWord);

        }

        words = words.sort(() => Math.random() - 0.5);

        return words.join(" ");

    }



    const skits = [

        [

            { text: "Hey, here's a joke for you", delay: 2000 },

            { text: "You wanna see me pull", delay: 2000 },

            { text: "GLASSES.", delay: 1000 },

            { text: "out of my,", delay: 1000 },

            { text: "BANDICAM???", delay: 2000 },

            { text: "okay then.", delay: 2000 },

            { text: "/emote cool", delay: 3000 },

            { text: "Um, Bro", delay: 2000 },

            { text: "that my video is gone corrupted and it's gone too far", delay: 0 }

        ],

      
        [

            { text: "Hey, you know what would happen if I Made a Random Ways To Get Banned In BonziWORLD?", delay: 3500 },

            { text: "Oop, RossBlock is calling", delay: 2000 },

            { text: "...", delay: 3000 },

            { text: "Well guys the RossBlock told me i can't say the truth...", delay: 4000 },

            { text: "JUST KIDDING!", delay: 1000 },

            { text: "https://www.youtube.com/watch?v=LQSe3bAYSlw", delay: 0 }

        ],
        [

            { text: "Hey, you wanna see something cool?", delay: 2500 },

            { text: "/image https://files.catbox.moe/7xtv4m.png", delay: 2500 },

            { text: "Oh Wait", delay: 1000 },

            { text: "That's A-65's Screenshot lol xd", delay: 0 }

        ],
        [



            { text: "Hey, you wanna see something cool?", delay: 2500 },



            { text: "/image https://files.catbox.moe/lzapyl.webp", delay: 2500 },



            { text: "what do you call a chicken that crosses the road with a bluebird?", delay: 3500 },



            { text: "chicken bluebird. hahahahahahahahahahahahahaha", delay: 0 }



        ],

        [

            { text: "Oh hi guys, im {NAME},", delay: 2500 },

            { text: "And today,", delay: 1500 },

            { text: "Imma make a game!", delay: 2500 },

            { text: "On some blocks!", delay: 2500 },

            { text: "-Making a Game %%Loading...%%", delay: 4000 },

            { text: "Oh? you thought i was gonna make a GAME on THAT blocks?", delay: 4000 },

            { text: "Guys guys... I respect myself :D", delay: 0 }

        ],
        [



            { text: "Hi scratch, uhm, i have problems reading this.", delay: 3000 },



            { text: "/image https://www.dolmanlaw.com/wp-content/uploads/2025/06/Roblox-on-mobile-Roblox-Sexual-Abuse-Lawsuit-Roblox-Lawsuit-1.webp", delay: 3000 },



            { text: "So if you can read this, please let me know.", delay: 3000 },



            { text: "/image https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC6AnmwuhwAD4ggPmk3qIQOH-L5p_W30RWkA&s", delay: 3000 },



            { text: "Lawsuit filed against scratch? my my, does that say-", delay: 3000 },



            { text: "JUST KIDDING I HAVE NO READING PROBLEMS", delay: 3000 },



            { text: "FFFFFFFUCK YOU SCRATCH FOR REMOVING MY STUFF", delay: 3000 },



            { text: "IM GONNA PULL THIS GLASSES OUT OF MY", delay: 3000 },



            { text: "TOPPEST JEJ,", delay: 3000 },



            { text: "/emote cool", delay: 3000 },



            { text: "AND IM GONNA SHOVE IT BACK IN YOUR", delay: 3000 },



            { text: "BANDICAM, IM GONNA FUCKING FIGHT YOU", delay: 3000 },



            { text: "GAAAAAAAAAAAHHHHHHHHHHHHHHHH", delay: 3000 },



            { text: "/emote beat", delay: 1000 },



            { text: "/emote beat", delay: 1000 },



            { text: "/emote beat", delay: 0 }



        ],
        [

            { text: "pneumonoultramicroscopicsilicovolcanoconiosis-", delay: 2500 },

            { text: "pneumonoultramicroscopicsilicovolcanoconiosis?", delay: 1500 },

            { text: "pneumonoultramicroscopicsilicovolcanoconiosis?", delay: 2500 },

            { text: "> %sudo pneumonoultramicroscopicsilicovolcanoconiosis_mode exit", delay: 2500 },

            { text: "> exitting pneumonoultramicroscopicsilicovolcanoconiosis mode", delay: 4000 },

            { text: "eh, pneumonoultramicroscopicsilicovolcanoconiosis? next time i'll do it", delay: 0 }

        ],
        [

            { text: "Supercalifragilisticexpialidocious -", delay: 2500 },

            { text: "Supercalifragilisticexpialidocious?", delay: 1500 },

            { text: "Supercalifragilisticexpialidocious?", delay: 2500 },

            { text: "> %sudo Supercalifragilisticexpialidocious_mode exit", delay: 2500 },

            { text: "> exitting Supercalifragilisticexpialidocious mode", delay: 4000 },

            { text: "eh, Supercalifragilisticexpialidocious? next time i'll do it", delay: 0 }

        ],
        [

            { text: "behh behh behh behh-", delay: 2500 },

            { text: "behh?", delay: 1500 },

            { text: "behh behh behh?", delay: 2500 },

            { text: "> %sudo behh_mode exit", delay: 2500 },

            { text: "> exitting behh mode", delay: 4000 },

            { text: "eh, next time i'll do it", delay: 0 }

        ],
        [

            { text: (document.getElementById("nickname")?.value || "User") + " used the button. Whoop-dee-fucking doo.", delay: 4000 },

            { text: "Hey! Copyfuckers, Copy this!", delay: 1500 },

            { text: generateTotalAnarchy(), delay: 0 }

        ],

        [

            { text: "YOU KNOW HOW PEOPLE UPGRADE FROM LOSKI VIRUS", delay: 4000 },

            { text: "FROM A LITERAL BUTTON IN TAG THAT DOES RNG TO FIND A SKIT", delay: 4000 },

            { text: "WATCH THIS I AM GOING TO PULL A RANDOM NUMBER", delay: 4000 },

            { text: Math.floor(Math.random() * 100000), delay: 4000 },

            { text: "HOW THE FUCK IS THIS EVEN POSSIBLE?!?!??", delay: 4000 },

            { text: Math.floor(Math.random() * 1000)+" + "+Math.floor(Math.random() * 1000)+" / "+Math.floor(Math.random() * 1000)+" * "+Math.floor(Math.random() * 1000)+" can be equal to, "+ Math.floor(Math.random() * 1000)+Math.floor(Math.random() * 1000)/Math.floor(Math.random() * 1000)*Math.floor(Math.random() * 1000) + ", HOWWWWWWWWWWWWWWWWWWWWWWWW", delay: 0 }

        ],

        [

            { text: "I don't really understand...", delay: 2500 },

            { text: "about this,", delay: 1500 },

            { text: "ice, situation", delay: 2500 },

            { text: "Like if you release em,", delay: 2500 },

            { text: "They kill em!", delay: 2000 },

            { text: "and they don't even like the country anymore...", delay: 2500 },

            { text: 'like "Ooooh they will love it more"-', delay: 2000 },

            { text: "No you killed them all last day", delay: 0 }

        ]

    ];



    const selectedSkit = skits[Math.floor(Math.random() * skits.length)];



    for (const line of selectedSkit) {

        chatbar.value = line.text;



        chatbar.dispatchEvent(new Event('input', { bubbles: true }));



        const enter = new KeyboardEvent('keydown', {

            key: 'Enter',

            keyCode: 13,

            which: 13,

            bubbles: true

        });



        chatbar.dispatchEvent(enter);



        if (line.delay > 0) {

            await wait(line.delay);

        }

    }

}



playRandomSkit();