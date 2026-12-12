const prologue = {
    title: "The Battle of the Last Alliance",
    date: "End of the Second Age",
    year: "S.A. 3441",
    location: "Slopes of Mount Doom",
    category: "Prologue",
    film: "prologue",
    characters: ["Sauron", "Isildur", "Elendil", "Gil-galad"],
    description: "The armies of Elves and Men march on Mordor in the last great alliance of the free peoples. Elendil and Gil-galad are slain. Isildur cuts the One Ring from Sauron's hand — and refuses to destroy it.",
    loreNote: "This ended the Second Age. The Ring lay lost in the River Anduin for 2,500 years — until Déagol found it, and was murdered by his cousin Sméagol for it. That hobbit became Gollum."
};

const events = [
    // ── FOTR ──────────────────────────────────────
    {
        title: "Bilbo's 111th Birthday",
        date: "September 22",
        year: "T.A. 3001",
        location: "The Shire",
        category: "Fellowship",
        film: "fotr",
        characters: ["Bilbo", "Frodo", "Gandalf"],
        description: "Bilbo Baggins throws his famous eleventy-one birthday party, vanishes with a flash, and passes the One Ring to his nephew Frodo before departing for Rivendell.",
        loreNote: "In the movies the time jump after this is brief, but in the books Frodo lives quietly in the Shire for 17 more years before the journey begins. Gandalf spent those years hunting down the truth about the Ring."
    },
    {
        title: "Shadow of the Past",
        date: "April 12",
        year: "T.A. 3018",
        location: "Bag End",
        category: "Fellowship",
        film: "fotr",
        characters: ["Gandalf", "Frodo"],
        description: "Gandalf returns to the Shire and confirms the Ring's identity by casting it into Frodo's fireplace — revealing the fiery script of the Black Speech. The shadow of Mordor has reached the Shire.",
        loreNote: "The inscription reads in Black Speech but is written in Elvish Tengwar script, because Mordor had no writing system of its own. Gandalf refused to speak the words aloud in the Shire."
    },
    {
        title: "At the Sign of the Prancing Pony",
        date: "September 29",
        year: "T.A. 3018",
        location: "Bree",
        category: "Fellowship",
        film: "fotr",
        characters: ["Frodo", "Strider", "Sam", "Merry", "Pippin"],
        description: "The hobbits arrive in Bree and meet the mysterious Ranger called Strider. Frodo accidentally puts on the Ring in the common room, vanishing before a crowd of strangers.",
        loreNote: "Butterbur the innkeeper had been holding a letter from Gandalf for Frodo for months — and forgot to send it. That letter contained critical warnings about the Nazgûl and named Strider as a friend."
    },
    {
        title: "Flight to the Ford",
        date: "October 20",
        year: "T.A. 3018",
        location: "Ford of Bruinen",
        category: "Fellowship",
        film: "fotr",
        characters: ["Arwen", "Frodo", "The Nazgûl"],
        description: "A wounded Frodo, stabbed by the Witch-king's Morgul blade, is carried to the Ford of Bruinen by Arwen, who defies all Nine Riders and summons the river against them.",
        loreNote: "In the books it was the Elf-lord Glorfindel who rescued Frodo — a warrior who had once slain a Balrog in the First Age. The movies gave the role to Arwen to deepen her presence in the story."
    },
    {
        title: "The Council of Elrond",
        date: "October 25",
        year: "T.A. 3018",
        location: "Rivendell",
        category: "Fellowship",
        film: "fotr",
        characters: ["Frodo", "Gandalf", "Elrond", "Aragorn", "Boromir", "Legolas", "Gimli"],
        description: "Representatives of Elves, Men, Dwarves and Hobbits gather at Rivendell to decide the fate of the One Ring. After long debate, Frodo volunteers to carry it. The Fellowship of Nine is formed.",
        loreNote: "The Council lasted the entire day. Glóin — Gimli's father and one of Bilbo's original thirteen companions — was present and recounted how Sauron's messengers had come to the Dwarves seeking the Ring."
    },
    {
        title: "The Fellowship Departs",
        date: "December 25",
        year: "T.A. 3018",
        location: "Rivendell",
        category: "Fellowship",
        film: "fotr",
        characters: ["The Nine Walkers"],
        description: "On midwinter's night the Nine Walkers set out from Rivendell — nine companions to counter the nine Nazgûl. The Quest of the Ring has truly begun.",
        loreNote: "Elrond deliberately refused to bind the Company with oaths or commands. He said their only guide must be their own hearts — because the road ahead was too uncertain for promises."
    },
    {
        title: "The Mines of Moria",
        date: "January 13",
        year: "T.A. 3019",
        location: "Moria",
        category: "Fellowship",
        film: "fotr",
        characters: ["Gandalf", "Frodo", "The Fellowship"],
        description: "Turned back by the snows of Caradhras, the Fellowship descends into the ancient Dwarf kingdom of Moria. They find only darkness, bones, and the drums of Orcs closing in.",
        loreNote: "The Fellowship found the tomb of Balin — Thorin's companion from the Hobbit — who had led a colony of Dwarves to reclaim Moria 30 years earlier. None survived. His book of records told the grim story."
    },
    {
        title: "The Fall of Gandalf",
        date: "January 15",
        year: "T.A. 3019",
        location: "Bridge of Khazad-dûm",
        category: "Fellowship",
        film: "fotr",
        characters: ["Gandalf", "The Balrog"],
        description: "Deep in the mines of Moria, Gandalf stands alone on the Bridge of Khazad-dûm and faces the ancient Balrog of Morgoth. He breaks the bridge — and falls into the abyss below.",
        loreNote: "The fall was not the end. Gandalf and the Balrog fought for ten days — plunging to the roots of the earth, battling through subterranean lakes and tunnels, before emerging at the peak of Zirakzigil."
    },
    {
        title: "The Mirror of Galadriel",
        date: "February 14",
        year: "T.A. 3019",
        location: "Lothlórien",
        category: "Fellowship",
        film: "fotr",
        characters: ["Galadriel", "Frodo", "Sam"],
        description: "Galadriel shows Frodo and Sam visions of possible futures in her mirror. Frodo offers her the One Ring. She refuses — revealing what she might become if she accepted it.",
        loreNote: "Galadriel bore Nenya, one of the three Elven Rings. Her power in Lothlórien was sustained by it. She knew that destroying the One Ring would also destroy her ring's power and cause Lothlórien to fade."
    },
    {
        title: "The Breaking of the Fellowship",
        date: "February 26",
        year: "T.A. 3019",
        location: "Amon Hen",
        category: "Fellowship",
        film: "fotr",
        characters: ["Aragorn", "Boromir", "Frodo", "Sam"],
        description: "Boromir, broken by the Ring's power, attempts to take it from Frodo. He dies defending Merry and Pippin from Uruk-hai. Frodo and Sam slip away alone toward Mordor.",
        loreNote: "Amon Hen was the Hill of Sight — an ancient watchtower of Gondor where one could see across hundreds of miles. It was here that Frodo briefly saw the Eye of Sauron directly and nearly gave himself away."
    },

    // ── TTT ──────────────────────────────────────
    {
        title: "The Dead Marshes",
        date: "February 28",
        year: "T.A. 3019",
        location: "The Dead Marshes",
        category: "Two Towers",
        film: "ttt",
        characters: ["Frodo", "Sam", "Gollum"],
        description: "Gollum leads Frodo and Sam through the eerie Dead Marshes — a vast bog filled with the ghostly faces of warriors who fell in the Battle of Dagorlad thousands of years ago.",
        loreNote: "The faces in the marshes are the lingering wraiths of Elves, Men and Orcs slain in the War of the Last Alliance. Gollum warns that touching the lights means death — he speaks from experience."
    },
    {
        title: "The Liberation of Théoden",
        date: "March 2",
        year: "T.A. 3019",
        location: "Edoras, Rohan",
        category: "Two Towers",
        film: "ttt",
        characters: ["Gandalf", "Théoden", "Éowyn", "Gríma Wormtongue"],
        description: "Gandalf the White arrives at the Golden Hall of Edoras and breaks Saruman's grip on King Théoden, restoring him to his right mind. Gríma Wormtongue is cast out.",
        loreNote: "Gríma was Saruman's spy planted in Théoden's court for years, slowly poisoning the king's mind. His surname Wormtongue was given to him by the Rohirrim — it was not a name he was born with."
    },
    {
        title: "Faramir's Choice",
        date: "March 7",
        year: "T.A. 3019",
        location: "Ithilien",
        category: "Two Towers",
        film: "ttt",
        characters: ["Faramir", "Frodo", "Sam", "Gollum"],
        description: "Faramir, Captain of Gondor, captures Frodo and Sam in the woods of Ithilien. He learns of the Ring and must choose between his duty to Gondor and his conscience.",
        loreNote: "In the books, Faramir immediately refuses the Ring without hesitation — saying he would not pick it up if he found it on the road. The film changed this to add tension, which many fans felt misrepresented his character."
    },
    {
        title: "The Entmoot",
        date: "February 30",
        year: "T.A. 3019",
        location: "Fangorn Forest",
        category: "Two Towers",
        film: "ttt",
        characters: ["Treebeard", "Merry", "Pippin"],
        description: "The Ents gather in their ancient council to debate whether the destruction of Fangorn by Saruman's machines is their war to fight. After three days of deliberation, they decide to march.",
        loreNote: "Ents speak so slowly and carefully that the three-day Entmoot was considered hasty by their standards. They were debating whether to commit their entire ancient race to a war from which there might be no return."
    },
    {
        title: "The Resurrection of Gandalf",
        date: "March 1",
        year: "T.A. 3019",
        location: "Fangorn Forest",
        category: "Two Towers",
        film: "ttt",
        characters: ["Gandalf the White", "Aragorn", "Legolas", "Gimli"],
        description: "Aragorn, Legolas and Gimli encounter a robed figure in Fangorn they take for Saruman — until he turns and reveals himself as Gandalf, returned from death, now clothed in white.",
        loreNote: "Gandalf was sent back by Eru Ilúvatar — the supreme deity of Middle-earth — because his task was unfinished. He returned with greater power and clearer purpose, having shed the grey."
    },
    {
        title: "The Battle of Helm's Deep",
        date: "March 3",
        year: "T.A. 3019",
        location: "Rohan",
        category: "Two Towers",
        film: "ttt",
        characters: ["Théoden", "Aragorn", "Gimli", "Legolas", "Éomer"],
        description: "Ten thousand Uruk-hai lay siege to the ancient fortress of Hornburg. In the darkest hour before dawn, Gandalf arrives with Éomer and the tide of battle turns completely.",
        loreNote: "In Tolkien's original text no Elves fought at Helm's Deep — it was entirely a victory of Men. The film's addition of an Elvish host was a departure that divided fans of the books deeply."
    },
    {
        title: "The Destruction of Isengard",
        date: "March 3",
        year: "T.A. 3019",
        location: "Isengard",
        category: "Two Towers",
        film: "ttt",
        characters: ["Treebeard", "Merry", "Pippin"],
        description: "While the Battle of Helm's Deep rages, the Ents break the dam above Isengard and drown Saruman's great industrial fortress, trapping the wizard in his tower of Orthanc.",
        loreNote: "The Ents' fury was driven by the sight of their ancient forest clear-cut by Saruman's machines to fuel the furnaces of Isengard. It was an act of grief as much as war."
    },
    {
        title: "The Stairs of Cirith Ungol",
        date: "March 10",
        year: "T.A. 3019",
        location: "Cirith Ungol",
        category: "Two Towers",
        film: "ttt",
        characters: ["Frodo", "Sam", "Gollum"],
        description: "Gollum leads Frodo and Sam up the treacherous stairs carved into the cliffs of Cirith Ungol — the secret pass into Mordor. His plan to reclaim the Ring is taking shape.",
        loreNote: "Gollum chose this route deliberately. He knew what waited at the top — Shelob, the ancient spider — and planned to let her take Frodo so he could recover the Ring from her lair."
    },

    // ── ROTK ──────────────────────────────────────
    {
        title: "The Palantír of Orthanc",
        date: "March 5",
        year: "T.A. 3019",
        location: "Isengard",
        category: "Return",
        film: "rotk",
        characters: ["Pippin", "Gandalf", "Sauron"],
        description: "Pippin looks into the recovered Palantír and is seized by Sauron's mind. Gandalf rides with him to Minas Tirith to prevent Sauron from learning what he saw.",
        loreNote: "The Palantíri were seven seeing-stones made by the Elves of Valinor. Sauron had long used the one in Barad-dûr to corrupt Denethor's mind through the stone of Minas Tirith — driving him slowly to despair."
    },
    {
        title: "Shelob's Lair",
        date: "March 12",
        year: "T.A. 3019",
        location: "Cirith Ungol",
        category: "Return",
        film: "rotk",
        characters: ["Frodo", "Sam", "Shelob", "Gollum"],
        description: "Gollum's trap is sprung. Frodo is stung by Shelob and left for dead. Sam takes the Ring and the quest rests entirely on his shoulders — until he discovers Frodo is still alive.",
        loreNote: "Shelob was the last child of Ungoliant — the primordial spider-creature who helped Morgoth destroy the Two Trees of Valinor in the First Age. She was ancient beyond reckoning, answering to no one."
    },
    {
        title: "The Lighting of the Beacons",
        date: "March 8",
        year: "T.A. 3019",
        location: "Gondor",
        category: "Return",
        film: "rotk",
        characters: ["Pippin", "Gandalf"],
        description: "Pippin secretly lights the first beacon of Gondor — the signal chain that calls Rohan to war. One by one the mountain fires answer, carrying the call across hundreds of miles.",
        loreNote: "Seven beacons stretch from Minas Tirith to the border of Rohan, kept ready for generations by dedicated mountain guards. In the books it was Denethor who lit them — but only after much reluctant delay."
    },
    {
        title: "The Paths of the Dead",
        date: "March 8",
        year: "T.A. 3019",
        location: "Dimholt",
        category: "Return",
        film: "rotk",
        characters: ["Aragorn", "Legolas", "Gimli"],
        description: "Aragorn enters the Haunted Mountain and summons the Dead Men of Dunharrow, compelling them to honor the oath their ancestors broke three thousand years before.",
        loreNote: "The Dead had been cursed by Isildur himself after they pledged to fight Sauron and then betrayed their oath at the last moment. They had lingered in torment for three millennia, unable to pass on."
    },
    {
        title: "Denethor's Madness",
        date: "March 15",
        year: "T.A. 3019",
        location: "Minas Tirith",
        category: "Return",
        film: "rotk",
        characters: ["Denethor", "Faramir", "Pippin", "Gandalf"],
        description: "Denethor, broken by grief and the visions of Sauron's power seen through his Palantír, attempts to burn himself and his wounded son Faramir alive on a funeral pyre.",
        loreNote: "Denethor was not a weak man — he was one of the greatest minds in Gondor. But years of looking into the Palantír while Sauron deliberately showed him only despair had destroyed his will to fight."
    },
    {
        title: "The Battle of Pelennor Fields",
        date: "March 15",
        year: "T.A. 3019",
        location: "Minas Tirith",
        category: "Return",
        film: "rotk",
        characters: ["Éowyn", "Théoden", "The Witch-king", "Aragorn"],
        description: "The greatest battle of the Third Age. The Rohirrim charge the vast armies of Mordor. Théoden falls. Éowyn and Merry slay the Witch-king of Angmar, fulfilling an ancient prophecy.",
        loreNote: "The prophecy said no man could kill the Witch-king. Éowyn was a woman, and Merry's blade was an ancient Barrow-blade forged to wound the Lord of the Nazgûl specifically. Both were needed to bring him down."
    },
    {
        title: "The Battle of the Black Gate",
        date: "March 25",
        year: "T.A. 3019",
        location: "Morannon",
        category: "Return",
        film: "rotk",
        characters: ["Aragorn", "Gandalf", "Mouth of Sauron"],
        description: "Seven thousand soldiers of the West march to the Black Gate of Mordor — not to win, but to draw Sauron's eye away from Frodo. A desperate gamble at the end of all hope.",
        loreNote: "Aragorn's host faced over sixty thousand Orcs. Every soldier knew they were likely marching to their deaths. It was not a battle plan — it was a sacrifice to buy Frodo one last chance at the mountain."
    },
    {
        title: "The Destruction of the One Ring",
        date: "March 25",
        year: "T.A. 3019",
        location: "Mount Doom, Mordor",
        category: "Return",
        film: "rotk",
        characters: ["Frodo", "Sam", "Gollum"],
        description: "At the Crack of Doom, Frodo claims the Ring for himself — but Gollum bites off his finger and falls into the fire. The Ring is unmade. Sauron is destroyed forever. The Age ends.",
        loreNote: "Frodo could not destroy the Ring by his own will — its power was too great at the last. Tolkien wrote that it was ultimately Bilbo's pity for Gollum, long ago in a dark tunnel, that saved all of Middle-earth."
    },
    {
        title: "The Coronation of King Elessar",
        date: "May 1",
        year: "T.A. 3019",
        location: "Minas Tirith",
        category: "Return",
        film: "rotk",
        characters: ["Aragorn", "Arwen", "Gandalf", "The Hobbits"],
        description: "Aragorn son of Arathorn is crowned King Elessar of the Reunited Kingdom of Arnor and Gondor. Arwen Undómiel comes as his queen. A new Age of Men begins.",
        loreNote: "This moment ended the Third Age and began the Fourth — the Age of Men. The Elven Rings lost their power forever, and the long fading of the Elves from Middle-earth had truly, irrevocably begun."
    }
];

const filmMeta = {
    fotr: {
        ornament: 'I',
        accentColor: '#2f6b35',
        categoryLabel: 'The Fellowship of the Ring'
    },
    ttt: {
        ornament: 'II',
        accentColor: '#7a6010',
        categoryLabel: 'The Two Towers'
    },
    rotk: {
        ornament: 'III',
        accentColor: '#7a2010',
        categoryLabel: 'Return of the King'
    }
};

function buildFilmCards(film) {
    const filmEvents = events.filter(e => e.film === film);
    const meta = filmMeta[film];
    const filmId = film.charAt(0).toUpperCase() + film.slice(1);
    const track = document.getElementById(`track${filmId}`);
    track.innerHTML = '';

    filmEvents.forEach((e, i) => {
        const card = document.createElement('div');
        card.className = 'event-card';

        card.innerHTML = `
            <div class="card-left">
                <div class="card-category-row">
                    <span class="card-category-badge" style="color:${meta.accentColor}; background:${meta.accentColor}1a; border:1px solid ${meta.accentColor}55;">
                        ${e.category}
                    </span>
                    <span class="card-index">${String(i + 1).padStart(2, '0')} / ${String(filmEvents.length).padStart(2, '0')}</span>
                </div>
                <div class="card-title">${e.title}</div>
                <div class="card-location-date">
                    ${e.location} <span>·</span> ${e.date}, ${e.year}
                </div>
                <div class="card-h-rule"></div>
                <div class="card-description">${e.description}</div>
                <div class="card-characters-label">Characters</div>
                <div class="card-characters">
                    ${e.characters.map(c => `<span class="card-char-tag">${c}</span>`).join('')}
                </div>
            </div>
            <div class="card-right">
                <div class="card-lore-heading">Lore Note</div>
                <div class="card-lore-text">${e.loreNote}</div>
                <div class="card-ornament">${meta.ornament}</div>
            </div>
        `;

        track.appendChild(card);
    });
}

function initFilm(film) {
    const filmId = film.charAt(0).toUpperCase() + film.slice(1);
    const track   = document.getElementById(`track${filmId}`);
    const prevBtn = document.getElementById(`prev${filmId}`);
    const nextBtn = document.getElementById(`next${filmId}`);
    const counter = document.getElementById(`counter${filmId}`);
    const filmEvents = events.filter(e => e.film === film);
    const total = filmEvents.length;
    let current = 0;

    function getCardWidth() {
        const firstCard = track.querySelector('.event-card');
        if (!firstCard) return 900;
        return firstCard.getBoundingClientRect().width;
    }

    function go(n) {
        current = Math.max(0, Math.min(total - 1, n));
        const cardWidth = getCardWidth();
        track.style.transform = `translateX(-${current * cardWidth}px)`;
        counter.textContent = `${current + 1} / ${total}`;
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === total - 1;
    }

    prevBtn.addEventListener('click', () => go(current - 1));
    nextBtn.addEventListener('click', () => go(current + 1));

    // Recalculate on resize so rotation/zoom changes are handled
    window.addEventListener('resize', () => go(current));

    go(0);

    return {
        section: document.getElementById(`events-${film}`),
        prev: () => go(current - 1),
        next: () => go(current + 1)
    };
}

// The carousel whose section contains the vertical centre of the viewport,
// so arrow keys only ever move one carousel at a time.
function activeCarousel(carousels) {
    const mid = window.innerHeight / 2;
    return carousels.find(c => {
        const rect = c.section.getBoundingClientRect();
        return rect.top <= mid && rect.bottom >= mid;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const carousels = ['fotr', 'ttt', 'rotk'].map(film => {
        buildFilmCards(film);
        return initFilm(film);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const active = activeCarousel(carousels);
        if (!active) return;
        if (e.key === 'ArrowRight') active.next();
        else active.prev();
    });

    document.getElementById('eventCount').textContent = events.length;
});