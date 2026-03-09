import { events } from "./data.js";

const container = document.getElementById("card-container");
const searchInput = document.getElementById("search-input");

let filteredEvents = [...events];

function renderCards() {
  container.innerHTML = filteredEvents.map(event => `
    <div class="bg-white rounded-xl border border-gray-200 p-4 flex flex-col gap-4 shadow-sm hover:border-gray-400 transition-all duration-200">
      <!-- Title -->
      <h2 class="text-center font-semibold text-gray-800 border-b border-gray-100 pb-3 h-10 flex items-center justify-center leading-tight">
        ${event.title}
      </h2>
      
      <!-- Content -->
      <div class="flex gap-4">
        <!-- Image Container -->
        <div class="w-28 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50 border border-gray-100">
          <img 
            src="${event.image}" 
            alt="${event.title}" 
            onerror="this.src='https://placehold.co/150x150?text=Event'"
            class="w-full h-full object-cover"
          />
        </div>
        
        <!-- Details -->
        <div class="flex flex-col justify-between flex-1 py-1">
          <div class="space-y-1">
            <p class="text-xs font-bold text-blue-600 uppercase tracking-wide italic">${event.date}</p>
            <p class="text-xs text-gray-500 font-medium">Seats Available: <span class="${event.seatsAvailable > 0 ? 'text-gray-900' : 'text-red-500'}">${event.seatsAvailable}</span></p>
          </div>
          
          <button 
            onclick="bookSeat(${event.id})" 
            class="mt-2 text-xs font-bold py-2 px-3 rounded-lg border-2
            ${event.seatsAvailable > 0 
              ? 'border-black bg-black text-white hover:bg-white hover:text-black' 
              : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'}"
            ${event.seatsAvailable === 0 ? "disabled" : ""}
          >
            ${event.seatsAvailable > 0 ? "Book Now" : "Sold Out"}
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

window.bookSeat = function(id) {
  const event = events.find(e => e.id === id);
  if (event && event.seatsAvailable > 0) {
    event.seatsAvailable--;
    renderCards();
  }
};

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(query)
  );
  renderCards();
});

renderCards();
