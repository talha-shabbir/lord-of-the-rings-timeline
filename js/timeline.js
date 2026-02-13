const events = [

    {
        title: "The Battle of the Last Alliance",
        date: "End of Age",
        year: 3441, // This is Second Age (S.A.)
        location: "Slopes of Mount Doom",
        category: "Prologue",
        characters: ["Sauron", "Isildur", "Elendil"],
        description: "The original defeat of Sauron. Isildur cuts the Ring from Sauron's hand but refuses to destroy it.",
        loreNote: "This event ended the Second Age. The Ring then 'betrayed' Isildur in the River Anduin, where it lay lost for 2,500 years."
    },
    
    // --- PART 1: THE FELLOWSHIP OF THE RING ---
    {
        title: "Bilbo's 111th Birthday",
        date: "September 22",
        year: 3001,
        location: "The Shire",
        category: "Event",
        characters: ["Bilbo", "Frodo", "Gandalf"],
        description: "Bilbo Baggins leaves the Shire, passing the One Ring to his heir, Frodo.",
        loreNote: "In the movie, the 'Time Jump' after this is brief, but in the books, Frodo lives peacefully in the Shire for 17 more years before his journey begins."
    },
    {
        title: "Shadow of the Past",
        date: "April 12",
        year: 3018,
        location: "Bag End",
        category: "Crisis",
        characters: ["Gandalf", "Frodo"],
        description: "Gandalf returns to the Shire and confirms the Ring's identity by throwing it into Frodo's fireplace.",
        loreNote: "The inscription on the Ring is in Black Speech, but written in Elvish script (Tengwar) because Mordor had no script of its own."
    },
    {
        title: "At the Sign of the Prancing Pony",
        date: "September 29",
        year: 3018,
        location: "Bree",
        category: "Meeting",
        characters: ["Frodo", "Strider", "Sam", "Merry", "Pippin"],
        description: "The Hobbits meet a mysterious Ranger named Strider after Frodo accidentally puts on the Ring in the common room.",
        loreNote: "Butterbur, the innkeeper, was supposed to send a letter from Gandalf to Frodo months earlier but forgot."
    },
    {
        title: "Flight to the Ford",
        date: "October 20",
        year: 3018,
        location: "Ford of Bruinen",
        category: "Crisis",
        characters: ["Arwen", "Frodo", "The Nazgûl"],
        description: "Arwen defies the Nine Riders to carry a wounded Frodo across the river into the protection of Rivendell.",
        loreNote: "In the books, it was an Elf-lord named Glorfindel who rescued Frodo. The movies gave this role to Arwen to strengthen her character's introduction."
    },
    {
        title: "The Council of Elrond",
        date: "October 25",
        year: 3018,
        location: "Rivendell",
        category: "Meeting",
        characters: ["Frodo", "Gandalf", "Elrond", "Aragorn", "Boromir", "Legolas", "Gimli"],
        description: "Representatives of the Free Peoples gather to decide the fate of the One Ring.",
        loreNote: "In the books, the Council lasted all day. Glóin (Gimli's father) was there and told the story of how Balin was lost in Moria."
    },
    {
        title: "The Fellowship Departs",
        date: "December 25",
        year: 3018,
        location: "Rivendell",
        category: "Journey",
        characters: ["The Nine Walkers"],
        description: "The Nine Walkers set out to counter the Nine Riders (Nazgûl).",
        loreNote: "The Fellowship left at dusk. Elrond refused to let the members take any oaths, saying their hearts must be their only guide."
    },
    {
        title: "The Fall of Gandalf",
        date: "January 15",
        year: 3019,
        location: "Bridge of Khazad-dûm",
        category: "Battle",
        characters: ["Gandalf", "The Balrog"],
        description: "Gandalf falls into the abyss while defending the Fellowship from a Balrog.",
        loreNote: "Gandalf and the Balrog actually fought for 10 days, falling to the bottom of the world and climbing back up to the peak of the mountain."
    },
    {
        title: "The Farewell to Lórien",
        date: "February 16",
        year: 3019,
        location: "Lothlórien",
        category: "Journey",
        characters: ["Galadriel", "Celeborn", "The Fellowship"],
        description: "Galadriel gives the members gifts, including the Phial of Galadriel and elven cloaks.",
        loreNote: "Gimli asking for a single strand of Galadriel's hair is a huge deal; Fëanor (the greatest Elf ever) asked three times and was always denied."
    },
    {
        title: "The Breaking of the Fellowship",
        date: "February 26",
        year: 3019,
        location: "Amon Hen",
        category: "Crisis",
        characters: ["Aragorn", "Boromir", "Frodo", "Sam"],
        description: "Boromir dies defending Merry and Pippin; Frodo and Sam leave for Mordor alone.",
        loreNote: "This happened at the 'Seat of Seeing' on Amon Hen, an ancient Gondorian hilltop where one could see for hundreds of miles."
    },

    // --- PART 2: THE TWO TOWERS ---
    {
        title: "The Entmoot Begins",
        date: "February 30",
        year: 3019,
        location: "Fangorn Forest",
        category: "Meeting",
        characters: ["Treebeard", "Merry", "Pippin"],
        description: "The Ents gather to decide whether to go to war against Saruman.",
        loreNote: "Ents speak so slowly that it took them three days just to say 'Hello' and agree that they were not Orcs."
    },
    {
        title: "The Resurrection of Gandalf",
        date: "March 1",
        year: 3019,
        location: "Fangorn Forest",
        category: "Event",
        characters: ["Gandalf the White", "Aragorn", "Legolas", "Gimli"],
        description: "Gandalf returns from death as Gandalf the White to replace Saruman.",
        loreNote: "Gandalf was sent back by Eru (the God of Middle-earth) because his task was not yet finished."
    },
    {
        title: "The Battle of Helm's Deep",
        date: "March 3",
        year: 3019,
        location: "Rohan",
        category: "Battle",
        characters: ["Theoden", "Aragorn", "Gimli", "Legolas", "Eomer"],
        description: "The Rohirrim make a final stand against 10,000 Uruk-hai.",
        loreNote: "In the books, the Elves did not fight at Helm's Deep. It was purely a victory for the Men of Rohan (and the trees!)."
    },
    {
        title: "The Destruction of Isengard",
        date: "March 3",
        year: 3019,
        location: "Isengard",
        category: "Battle",
        characters: ["Treebeard", "Merry", "Pippin"],
        description: "The Ents break the dam and flood Isengard, trapping Saruman in his tower.",
        loreNote: "The Ents were motivated by the 'clearcutting' of their forest by Saruman’s machines."
    },

    // --- PART 3: THE RETURN OF THE KING ---
    {
        title: "The Lighting of the Beacons",
        date: "March 8",
        year: 3019,
        location: "Gondor",
        category: "Event",
        characters: ["Pippin", "Gandalf"],
        description: "The beacons are lit to signal that Gondor is under attack and needs Rohan’s aid.",
        loreNote: "There are seven beacons between Minas Tirith and Rohan, kept ready at all times by mountain-dwelling guards."
    },
    {
        title: "The Paths of the Dead",
        date: "March 8",
        year: 3019,
        location: "Dimholt",
        category: "Journey",
        characters: ["Aragorn", "Legolas", "Gimli"],
        description: "Aragorn summons the King of the Dead to fulfill his ancient oath.",
        loreNote: "The Dead had been cursed by Isildur for 3,000 years because they broke their promise to fight Sauron the first time."
    },
    {
        title: "The Battle of Pelennor Fields",
        date: "March 15",
        year: 3019,
        location: "Minas Tirith",
        category: "Battle",
        characters: ["Eowyn", "Theoden", "Witch-king", "Aragorn"],
        description: "The greatest battle of the Third Age. The Witch-king is defeated by Éowyn.",
        loreNote: "On this same day, Denethor (The Steward) dies, and the Battle under the Trees happens in the North."
    },
    {
        title: "The Battle of the Black Gate",
        date: "March 25",
        year: 3019,
        location: "Morannon",
        category: "Battle",
        characters: ["Aragorn", "Gandalf", "Mouth of Sauron"],
        description: "The armies of the West march on the Black Gate to distract Sauron from Frodo.",
        loreNote: "Aragorn's army was only 7,000 men facing over 60,000 Orcs. It was a suicide mission."
    },
    {
        title: "The Destruction of the Ring",
        date: "March 25",
        year: 3019,
        location: "Mount Doom",
        category: "Crisis",
        characters: ["Frodo", "Sam", "Gollum"],
        description: "Gollum falls into the fire with the Ring, and Sauron is finally defeated.",
        loreNote: "With the destruction of the Ring, the three Elven Rings (held by Elrond, Galadriel, and Gandalf) also lost their power."
    },
    {
        title: "The Coronation of King Elessar",
        date: "May 1",
        year: 3019,
        location: "Minas Tirith",
        category: "Event",
        characters: ["Aragorn", "Arwen", "Gandalf", "The Hobbits"],
        description: "Aragorn is crowned King of the Reunited Kingdom of Arnor and Gondor.",
        loreNote: "This event effectively marks the end of the Third Age and the beginning of the Fourth Age (The Age of Men)."
    }
];