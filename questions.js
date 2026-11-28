"use strict";
const TRIVIA_QUESTIONS= [
    {
        id: 1,
        question: "What item is required to evolve Pikachu into Raichu?",
        options: ["Thunder Stone", "Up-Grade", "Shiny Stone", "Light Ball"],
        correctAnswer: "Thunder Stone",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
        imageAlt: "Official artwork of Pikachu"
    },

    {
        id: 2,
        question: "What is Charizard's secondary typing alongside Fire?",
        options: ["Dragon", "Flying", "Ground", "Fighting"],
        correctAnswer: "Flying",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
        imageAlt: "Official artwork of Charizard"
    },

    {
        id: 3,
        question: "How many total Eeveelutions can Eevee evolve into across the mainline series?",
        options: ["3", "6", "8", "9"],
        correctAnswer: "8",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
        imageAlt: "Official artwork of Eevee"
    },

    {
        id: 4,
        question: "In which Kanto location can Mewtwo be encountered in Pokémon Red and Blue?",
        options: ["Cerulean Cave", "Seafoam Islands", "Pokémon Mansion", "Victory Road"],
        correctAnswer: "Cerulean Cave",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
        imageAlt: "Official artwork of Mewtwo"
    },

    {
        id: 5,
        question: "How does Haunter evolve into Gengar in the mainline Pokémon games?",
        options: ["Trading it to another player","Leveling up at night","Using a Dusk Stone","Maxing out friendship"],
        correctAnswer: "Trading it to another player",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
        imageAlt: "Official artwork of Gengar"
    },

    {
        id: 6,
        question: "Which key item is needed to wake up a sleeping Snorlax blocking the path in Kanto?",
        options: ["Poké Flute", "Silph Scope", "Escape Rope", "Azure Flute"],
        correctAnswer: "Poké Flute",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
        imageAlt: "Official artwork of Snorlax"
    },

    {
        id: 7,
        question: "Which Pokémon region introduced Lucario in Generation IV?",
        options: ["Sinnoh", "Hoenn", "Unova", "Kalos"],
        correctAnswer: "Sinnoh",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
        imageAlt: "Official artwork of Lucario"
    },

    {
        id: 8,
        question: "At what level does Magikarp normally evolve into Gyarados?",
        options: ["Level 15", "Level 20", "Level 25", "Level 30"],
        correctAnswer: "Level 20",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png",
        imageAlt: "Official artwork of Gyarados"
    },

    {
        id: 9,
        question: "What is Greninja's dual type combination?",
        options: ["Water / Dark", "Water / Psychic", "Water / Fighting", "Water / Poison"],
        correctAnswer: "Water / Dark",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
        imageAlt: "Official artwork of Greninja"
    },

    {
        id: 10,
        question: "Lugia serves as the trio master for which group of Legendary Pokémon?",
        options: ["The Legendary Birds","The Legendary Beasts","The Lake Guardians","The Weather Trio"],
        correctAnswer: "The Legendary Birds",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
        imageAlt: "Official artwork of Lugia"
    },

    {
        id: 11,
        question: "Which Ability does Rayquaza possess that negates all weather effects in battle?",
        options: ["Air Lock", "Pressure", "Drizzle", "Cloud Nine"],
        correctAnswer: "Air Lock",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png",
        imageAlt: "Official artwork of Rayquaza"
    },

    {
        id: 12,
        question: "What caused the space virus that mutated into Deoxys?",
        options: ["A laser beam", "A Meteorite", "Solar radiation", "Ultra Wormhole energy"],
        correctAnswer: "A laser beam",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/386.png",
        imageAlt: "Official artwork of Deoxys Normal Forme"
    },

    {
        id: 13,
        question: "What is the name of Mimikyu's signature Ability that blocks the first damaging hit?",
        options: ["Disguise", "Illusion", "Wonder Guard", "Shadow Shield"],
        correctAnswer: "Disguise",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/778.png",
        imageAlt: "Official artwork of Mimikyu"
    },

    {
        id: 14,
        question: "How does Eevee evolve into Umbreon in games with a day-night cycle?",
        options: ["High friendship at night", "Using a Dusk Stone", "Leveling up in a cave","High friendship during the day"],
        correctAnswer: "High friendship at night",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/197.png",
        imageAlt: "Official artwork of Umbreon"
    },

    {
        id: 15,
        question: "Which Sinnoh Champion is famous for having Garchomp as her signature partner Pokémon?",
        options: ["Cynthia", "Diantha", "Iris", "Leon"],
        correctAnswer: "Cynthia",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/445.png",
        imageAlt: "Official artwork of Garchomp"
    },
    {
        id: 16,
        question: "How many distinct forms does the Mythical Pokémon Deoxys have?",
        options: ["2", "3", "4", "5"],
        correctAnswer: "4",
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/386.png",
        imageAlt: "Official artwork of Deoxys Normal Forme"
    }
];