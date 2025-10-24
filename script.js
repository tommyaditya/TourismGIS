// Script for TourismGIS - Map-Based Tourism Information System

// Sample tourism data for Indonesia
const tourismData = [
  {
    name: "Kuta Beach",
    lat: -8.7203,
    lng: 115.1671,
    description: "Famous beach in Bali with white sand and waves suitable for surfing.",
    image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Kuta+Beach",
    hours: "24 Hours",
    googleMapsLink: "https://www.google.com/maps?q=-8.7203,115.1671"
  },
  {
    name: "Borobudur Temple",
    lat: -7.6079,
    lng: 110.2038,
    description: "The largest Buddhist temple in the world, a UNESCO World Heritage site in Magelang, Central Java.",
    image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Borobudur+Temple",
    hours: "06:00 - 17:00",
    googleMapsLink: "https://www.google.com/maps?q=-7.6079,110.2038"
  },
  {
    name: "Lake Toba",
    lat: 2.6845,
    lng: 98.8756,
    description: "The largest volcanic lake in the world, located in North Sumatra with beautiful scenery.",
    image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Lake+Toba",
    hours: "24 Hours",
    googleMapsLink: "https://www.google.com/maps?q=2.6845,98.8756"
  },
  {
    name: "Raja Ampat",
    lat: -0.2319,
    lng: 130.5200,
    description: "Archipelago with the greatest marine biodiversity, a paradise for divers.",
    image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Raja+Ampat",
    hours: "24 Hours",
    googleMapsLink: "https://www.google.com/maps?q=-0.2319,130.5200"
  },
  {
    name: "Mount Bromo",
    lat: -7.9425,
    lng: 112.9533,
    description: "Active volcano in East Java with spectacular sunrise and sea of sand.",
    image: "https://via.placeholder.com/400x300/2563EB/FFFFFF?text=Mount+Bromo",
    hours: "24 Hours",
    googleMapsLink: "https://www.google.com/maps?q=-7.9425,112.9533"
  }
];

// Initialize Leaflet map with initial position in Indonesia
const map = L.map('map').setView([-6.2, 106.8], 5); // Jakarta as initial center

// Add tile layer from OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Arrays to store markers and list items
let markers = [];
let listItems = [];

// Function to create markers and add them to the map
function addMarkers() {
  tourismData.forEach((place, index) => {
    const marker = L.marker([place.lat, place.lng]).addTo(map);

    // Simple popup on marker
    marker.bindPopup(`<b>${place.name}</b><br>${place.description}`);

    // Click event on marker to open modal
    marker.on('click', () => {
      showModal(place);
    });

    markers.push(marker);
  });
}

// Function to create tourism list in sidebar
function createTourismList() {
  const listElement = document.getElementById('tourism-list');
  tourismData.forEach((place, index) => {
    const li = document.createElement('li');
    li.textContent = place.name;
    li.dataset.index = index;

    // Click event on list item
    li.addEventListener('click', () => {
      const marker = markers[index];
      map.setView([place.lat, place.lng], 10); // Zoom to location
      marker.openPopup(); // Open marker popup
    });

    listElement.appendChild(li);
    listItems.push(li);
  });
}

// Function to display modal with place details
function showModal(place) {
  document.getElementById('modal-title').textContent = place.name;
  document.getElementById('modal-image').src = place.image;
  document.getElementById('modal-description').textContent = place.description;
  document.getElementById('modal-hours').textContent = `Opening Hours: ${place.hours}`;
  document.getElementById('route-link').href = place.googleMapsLink;

  document.getElementById('modal').classList.remove('hidden');
}

// Function to close modal
function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

// Event listener for close modal button
document.getElementById('close-modal').addEventListener('click', closeModal);

// Click outside modal to close
document.getElementById('modal').addEventListener('click', (e) => {
  if (e.target.id === 'modal') {
    closeModal();
  }
});

// Simple search function
function setupSearch() {
  const searchInput = document.getElementById('search');

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();

    listItems.forEach((item, index) => {
      const placeName = tourismData[index].name.toLowerCase();
      if (placeName.includes(query)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
}

// Initialize application
function initApp() {
  addMarkers();
  createTourismList();
  setupSearch();
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
