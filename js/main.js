
let currentYear = 3018;

const events = [
    {
        title: "The Council of Elrond",
        year: 3018,
        location: "Rivendell",
        description: "Representatives of Elves, Men, Dwarves, and Hobbits gather to decide the fate of the One Ring."
    },
    {
        title: "The Fellowship Departs",
        year: 3018,
        location: "Rivendell",
        description: "The Fellowship of the Ring sets out on their journey to destroy the One Ring in Mount Doom."
    },
    {
        title: "The Watcher in the Water",
        year: 3019,
        location: "West-gate of Moria",
        description: "A mysterious creature attacks the Fellowship, forcing them to enter the Mines of Moria."
    },
    {
        title: "The Fall of Gandalf",
        year: 3019,
        location: "Bridge of Khazad-dûm",
        description: "Gandalf confronts the Balrog and falls into the abyss, allowing the Fellowship to escape Moria."
    },
    {
        title: "The Breaking of the Fellowship",
        year: 3019,
        location: "Amon Hen",
        description: "Boromir falls to temptation and later dies defending Merry and Pippin. Frodo decides to continue the quest alone."
    }
];

const timeline = document.getElementById('timeline');

const eventsToShow = events.filter(event => event.year === currentYear);

timeline.innerHTML = "";

eventsToShow.forEach(event =>  {

    const card = document.createElement('article');
    card.classList.add("event-card");

    card.innerHTML = `
    <div class="event-header">
      <h2 class="event-title">${event.title}</h2>
      <span class="event-year">${event.year}</span>
    </div>
    <div class="event-body">
      <p class="event-location"><strong>Location:</strong> ${event.location}</p>
      <p class="event-description">${event.description}</p>
    </div>
  `;

  
  timeline.appendChild(card);
})