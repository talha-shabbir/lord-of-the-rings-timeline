const events = [
    {
        title: "The Fellowship Departs",
        year: 3018,
        location: "Rivendell",
        description: "The Fellowship of the Ring sets out on their journey to destroy the One Ring in Mount Doom."
    }
]

const timeline = document.getElementById('timeline');

events.forEach(event => {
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