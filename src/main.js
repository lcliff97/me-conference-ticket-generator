import "./style.css";

/* ================================================
   MASS EFFECT TICKET GENERATOR - JAVASCRIPT
   ================================================
   
   This file handles all the interactive logic:
   - Form submission
   - Character selection
   - Ticket generation
   - Theme switching
   - Screen management
*/

// ================================================
// 1. CHARACTER DATA
// ================================================
/*
   This is our source of truth for all characters.
   Each character object contains:
   - id: unique identifier (used in data attributes)
   - name: display name
   - description: their role/title
   - homeworld: where they're from
   - theme: CSS theme class (matches data-theme values)
   - avatar: emoji representation
*/

const characters = [
  {
    id: "shepard",
    name: "Commander Shepard",
    description: "Legendary Alliance Officer",
    homeworld: "Earth",
    theme: "n7",
    avatar: "🛡️",
  },
  {
    id: "femshep",
    name: "Commander FemShep",
    description: "Legendary Alliance Officer",
    homeworld: "Earth",
    theme: "n7",
    avatar: "⚔️",
  },
  {
    id: "kaidan",
    name: "Kaidan Alenko",
    description: "Alliance Biotic Specialist",
    homeworld: "Earth",
    theme: "alliance",
    avatar: "🔵",
  },
  {
    id: "ashley",
    name: "Ashley Williams",
    description: "Alliance Soldier",
    homeworld: "Earth",
    theme: "alliance",
    avatar: "🎖️",
  },
  {
    id: "james",
    name: "James Vega",
    description: "Alliance Ground Commando",
    homeworld: "Earth",
    theme: "alliance",
    avatar: "💪",
  },
  {
    id: "jacob",
    name: "Jacob Taylor",
    description: "Cerberus Biotic",
    homeworld: "Unknown",
    theme: "cerberus",
    avatar: "⚡",
  },
  {
    id: "miranda",
    name: "Miranda Lawson",
    description: "Cerberus Operative",
    homeworld: "Unknown",
    theme: "cerberus",
    avatar: "🎯",
  },
  {
    id: "wrex",
    name: "Urdnot Wrex",
    description: "Krogan Warlord",
    homeworld: "Tuchanka",
    theme: "tuchanka",
    avatar: "🐉",
  },
  {
    id: "grunt",
    name: "Urdnot Grunt",
    description: "Krogan Berserker",
    homeworld: "Tuchanka",
    theme: "tuchanka",
    avatar: "🔥",
  },
  {
    id: "zaeed",
    name: "Zaeed Massani",
    description: "Blue Suns Mercenary",
    homeworld: "Unknown",
    theme: "blue-suns",
    avatar: "⛓️",
  },
  {
    id: "mordin",
    name: "Mordin Solus",
    description: "Omega Scientist",
    homeworld: "Sur'kesh",
    theme: "omega",
    avatar: "🧪",
  },
  {
    id: "garrus",
    name: "Garrus Vakarian",
    description: "Palaven Rebel",
    homeworld: "Palaven",
    theme: "palaven",
    avatar: "🔫",
  },
  {
    id: "liara",
    name: "Liara T'Soni",
    description: "Thessian Archaeologist",
    homeworld: "Thessia",
    theme: "thessia",
    avatar: "📚",
  },
  {
    id: "tali",
    name: "Tali'Zorah",
    description: "Migrant Fleet Engineer",
    homeworld: "Rannoch",
    theme: "migrant-fleet",
    avatar: "⚙️",
  },
  {
    id: "legion",
    name: "Legion",
    description: "Geth Consensus",
    homeworld: "Rannoch",
    theme: "geth",
    avatar: "🤖",
  },
  {
    id: "samara",
    name: "Samara",
    description: "Thessian Justicar",
    homeworld: "Thessia",
    theme: "thessia",
    avatar: "⚪",
  },
  {
    id: "thane",
    name: "Thane Krios",
    description: "Drell Assassin",
    homeworld: "Kahje",
    theme: "drell",
    avatar: "🐍",
  },
  {
    id: "jack",
    name: "Jack",
    description: "Biotic Commando",
    homeworld: "Unknown",
    theme: "biotic",
    avatar: "💥",
  },
  {
    id: "javik",
    name: "Javik",
    description: "Prothean Warrior",
    homeworld: "Ilos",
    theme: "prothean",
    avatar: "👽",
  },
  {
    id: "kasumi",
    name: "Kasumi Goto",
    description: "Shadow Broker Operative",
    homeworld: "Unknown",
    theme: "shadow-broker",
    avatar: "🕵️",
  },
  {
    id: "edi",
    name: "EDI",
    description: "Artificial Intelligence",
    homeworld: "Normandy",
    theme: "edi",
    avatar: "✨",
  },
  {
    id: "morinth",
    name: "Morinth",
    description: "Thessian Ardat-Yakshi",
    homeworld: "Thessia",
    theme: "thessia",
    avatar: "👹",
  },
];

// ================================================
// 2. GET DOM REFERENCES
// ================================================
/*
   We get "pointers" to HTML elements so we can
   manipulate them with JavaScript.
   
   It's good practice to get all references at the top
   so we know what we're working with.
*/

// Screens
const formScreen = document.getElementById("formScreen");
const ticketScreen = document.getElementById("ticketScreen");

// Form elements
const ticketForm = document.getElementById("ticketForm");
const characterSelect = document.getElementById("characterSelect");
const userName = document.getElementById("userName");

// Ticket display
const ticketContainer = document.getElementById("ticket");

// Buttons
const generateAnotherBtn = document.getElementById("generateAnother");

// ================================================
// 3. INITIALIZE THE APP
// ================================================
/*
   This runs when the page first loads.
   We populate the dropdown with character options.
*/

function initializeApp() {
  // Populate character dropdown
  populateCharacterSelect();

  // Add event listeners
  ticketForm.addEventListener("submit", handleFormSubmit);
  generateAnotherBtn.addEventListener("click", resetToForm);
}

// ================================================
// 4. POPULATE CHARACTER DROPDOWN
// ================================================
/*
   Loop through our characters array and create
   <option> elements for the dropdown.
   
   This is a great example of:
   - Array iteration (forEach)
   - DOM creation (createElement)
   - DOM manipulation (appendChild)
*/

function populateCharacterSelect() {
  // For each character, create an option element
  characters.forEach((character) => {
    // Create a new <option> element
    const option = document.createElement("option");

    // Set its value and display text
    option.value = character.id;
    option.textContent = `${character.avatar} ${character.name}`;

    // Add it to the dropdown
    characterSelect.appendChild(option);
  });
}

// ================================================
// 5. HANDLE FORM SUBMISSION
// ================================================
/*
   When user clicks "Generate Ticket", this runs.
   
   We:
   1. Prevent default form behavior (page reload)
   2. Validate the form (character selected)
   3. Get the selected character data
   4. Generate the ticket
   5. Switch screens
*/

function handleFormSubmit(event) {
  // Prevent form from reloading the page
  event.preventDefault();

  // Get the selected character ID from dropdown
  const selectedCharacterId = characterSelect.value;

  // Validate that a character was selected
  if (!selectedCharacterId) {
    alert("Please select a character!");
    return;
  }

  // Find the character object that matches the selected ID
  const selectedCharacter = characters.find(
    (char) => char.id === selectedCharacterId,
  );

  // Generate and display the ticket
  generateTicket(selectedCharacter);

  // Switch from form screen to ticket screen
  switchScreen("ticket");
}

// ================================================
// 6. GENERATE TICKET
// ================================================
/*
   This creates the HTML for the ticket display.
   
   We build the HTML string with the character's data,
   then insert it into the ticketContainer.
   
   Key techniques:
   - Template literals (backticks) for HTML strings
   - Data attributes (data-theme) for styling
   - Calling helper functions
*/

function generateTicket(character) {
  // Generate a random ticket ID
  const ticketId = generateTicketId();

  // Build the HTML for the ticket
  const ticketHTML = `
    <div class="ticket" data-theme="${character.theme}">
      <!-- Left side: Character image/avatar -->
      <div class="ticket-image">
        ${character.avatar}
      </div>

      <!-- Right side: Character info -->
      <div class="ticket-info">
        <!-- Header with name and ticket ID -->
        <div class="ticket-header">
          <h2 class="ticket-title">${character.name}</h2>
          <div class="ticket-id">${ticketId}</div>
        </div>

        <!-- Character details -->
        <div class="ticket-detail">
          <div class="ticket-detail-label">Role</div>
          <div class="ticket-detail-value">${character.description}</div>
        </div>

        <div class="ticket-detail">
          <div class="ticket-detail-label">Homeworld</div>
          <div class="ticket-detail-value">${character.homeworld}</div>
        </div>
      </div>
    </div>
  `;

  // Insert the HTML into the page
  ticketContainer.innerHTML = ticketHTML;
}

// ================================================
// 7. GENERATE RANDOM TICKET ID
// ================================================
/*
   Creates a ticket ID like: ME-7K9M2
   
   This demonstrates:
   - Random number/character generation
   - String concatenation
   - Template literals
   
   Break down:
   1. "ME-" is the prefix (Mass Effect)
   2. Generate 5 random alphanumeric characters
   3. Convert characters to uppercase
*/

function generateTicketId() {
  // All possible characters for the ID
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  // Build a random string of 5 characters
  let randomString = "";
  for (let i = 0; i < 5; i++) {
    // Pick a random character from the chars string
    const randomIndex = Math.floor(Math.random() * chars.length);
    randomString += chars[randomIndex];
  }

  // Return the formatted ticket ID with ME prefix
  return `ME-${randomString}`;
}

// ================================================
// 8. SCREEN SWITCHING
// ================================================
/*
   Toggle between form and ticket screens.
   
   We use the "screen--active" class to show/hide.
   Only one screen should have this class at a time.
*/

function switchScreen(screenName) {
  if (screenName === "form") {
    // Show form, hide ticket
    formScreen.classList.add("screen--active");
    ticketScreen.classList.remove("screen--active");
  } else if (screenName === "ticket") {
    // Hide form, show ticket
    formScreen.classList.remove("screen--active");
    ticketScreen.classList.add("screen--active");
  }
}

// ================================================
// 9. RESET TO FORM
// ================================================
/*
   When user clicks "Generate Another", reset everything
   back to the initial state.
*/

function resetToForm() {
  // Clear the form inputs
  ticketForm.reset();
  characterSelect.value = "";
  userName.value = "";

  // Switch back to form screen
  switchScreen("form");

  // Focus on the dropdown for better UX
  characterSelect.focus();
}

// ================================================
// 10. START THE APP
// ================================================
/*
   When the page loads, run the initialization function.
   This sets up the dropdown and event listeners.
*/

// Wait for the DOM to be fully loaded before running
document.addEventListener("DOMContentLoaded", initializeApp);

/*
   Alternative (simpler):
   You could also just call initializeApp() at the bottom
   of the file, but using DOMContentLoaded is safer.
   
   Why? Because it ensures all HTML is loaded before
   we try to access elements with getElementById.
*/
