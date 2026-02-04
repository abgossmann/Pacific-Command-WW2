/**
 * PACIFIC THEATER 1941 - GAME LOGIC
 * State Machine Implementation
 */

// --- ENUMS & CONSTANTS ---
const GAME_PHASES = {
    PROLOGUE_START: 'PROLOGUE_START',
    PROLOGUE_RESOLVED: 'PROLOGUE_RESOLVED',
    CHARACTER_CREATION: 'CHARACTER_CREATION'
};

// --- STATE MANAGEMENT ---
const GAME_STATE = {
    phase: GAME_PHASES.PROLOGUE_START,
    currentLocation: "Pearl Harbor, Oahu",
    currentDate: "December 7, 1941",
    currentImage: "https://www.historyonthenet.com/wp-content/uploads/2021/04/Pearl-Harbor-.jpeg", // Will be set in init
    narrativeLog: [], // Populated on init
    squad: [] // Populated on init
};

// --- DATA: INITIAL DUMMY SQUAD (Context for the scene) ---
const PROLOGUE_SQUAD = [
    {
        id: '1', name: 'Unknown Sailor', rank: 'S2c', bio: 'Caught in the barracks during the attack.', status: 'Healthy', stats: { accuracy: 10, strength: 10, morale: 10 }, imageUrl: 'https://picsum.photos/seed/soldier1/200/200'
    },
    {
        id: '2', name: 'Unknown Marine', rank: 'Private', bio: 'Running towards the armory.', status: 'Healthy', stats: { accuracy: 12, strength: 14, morale: 12 }, imageUrl: 'https://picsum.photos/seed/soldier2/200/200'
    },
    {
        id: '3', name: 'Chief Taylor', rank: 'CPO', bio: 'Barking orders to get fires out.', status: 'Healthy', stats: { accuracy: 14, strength: 12, morale: 18 }, imageUrl: 'https://picsum.photos/seed/soldier3/200/200'
    },
    {
        id: '4', name: 'Seaman Hayes', rank: 'S1c', bio: 'Wounded with burns on his hands.', status: 'Wounded', stats: { accuracy: 8, strength: 10, morale: 15 }, imageUrl: 'https://picsum.photos/seed/soldier4/200/200'
    },
    {
        id: '5', name: 'Cook Smith', rank: 'Petty Officer', bio: 'Still wearing his apron.', status: 'Dead', stats: { accuracy: 6, strength: 16, morale: 8 }, imageUrl: 'https://picsum.photos/seed/soldier5/200/200'
    }
];

// --- CORE FUNCTIONS ---

function initGame() {
    // Set initial state for Prologue
    GAME_STATE.phase = GAME_PHASES.PROLOGUE_START;
    GAME_STATE.currentLocation = "Pearl Harbor, Oahu";
    GAME_STATE.currentDate = "December 7, 1941";
    
    // SCENE: Flying formation of Japanese Zero fighters dive bombing the USS Arizona
    GAME_STATE.currentImage = "https://www.historyonthenet.com/wp-content/uploads/2021/04/Pearl-Harbor-.jpeg";
    
    GAME_STATE.squad = PROLOGUE_SQUAD;
    
    // Initial Narrative Hook
    GAME_STATE.narrativeLog = [
        "0750 HOURS: The morning air is warm and smells of sea salt and hibiscus. It is a peaceful Sunday.",
        "0753 HOURS: A low hum vibrates the coffee cup in your hand. Clouds break to the North.",
        "0755 HOURS: TORA! TORA! TORA! The sky fills with Zeroes. Torpedoes slam into Battleship Row.",
        "COMMAND: WE ARE UNDER ATTACK! THIS IS NO DRILL! GENERAL QUARTERS!"
    ];

    render();
}

function render() {
    renderLocationInfo();
    renderNarrative();
    renderSquadList(); 
    renderControls(); 
}

function renderLocationInfo() {
    const locElement = document.getElementById('location-text');
    const dateElement = document.getElementById('date-text');
    const imgElement = document.querySelector('.scene-image');
    
    if (locElement) locElement.textContent = GAME_STATE.currentLocation;
    if (dateElement) dateElement.textContent = GAME_STATE.currentDate;
    
    // Update image based on the state's current image
    if (imgElement) {
        imgElement.src = GAME_STATE.currentImage;
    }
}

function renderNarrative() {
    const logContainer = document.getElementById('narrative-log');
    if (!logContainer) return;

    logContainer.innerHTML = ''; 

    GAME_STATE.narrativeLog.forEach((entry, index) => {
        const isLatest = index === GAME_STATE.narrativeLog.length - 1;
        const p = document.createElement('p');
        p.className = `log-entry ${isLatest ? 'latest' : ''}`;
        
        if (isLatest) {
            p.innerHTML = `<span class="cursor-blink"></span>${entry}`;
        } else {
            p.textContent = entry;
        }
        
        logContainer.appendChild(p);
    });

    logContainer.scrollTop = logContainer.scrollHeight;
}

function renderSquadList() {
    const listContainer = document.getElementById('squad-list');
    if (!listContainer) return;

    listContainer.innerHTML = ''; 

    GAME_STATE.squad.forEach(soldier => {
        const card = createSquadCard(soldier);
        listContainer.appendChild(card);
    });
}

function createSquadCard(soldier) {
    const isDead = soldier.status === 'Dead';
    const isWounded = soldier.status === 'Wounded';
    let statusClass = 'status-healthy';
    if (isWounded) statusClass = 'status-wounded';
    if (isDead) statusClass = 'status-dead';

    const cardDiv = document.createElement('div');
    cardDiv.className = `squad-card ${statusClass}`;

    cardDiv.innerHTML = `
        <div class="mugshot-container">
            <img src="${soldier.imageUrl}" alt="${soldier.name}" class="mugshot ${isDead ? 'grayscale' : ''}">
            ${isWounded ? '<div class="badge badge-wnd">WND</div>' : ''}
            ${isDead ? '<div class="badge badge-kia">KIA</div>' : ''}
        </div>
        <div class="card-info">
            <h3 class="soldier-name">${soldier.name}</h3>
            <div class="soldier-rank">${soldier.rank}</div>
            <div class="health-bar-container">
                <div class="health-bar-fill ${isWounded ? 'wounded' : ''} ${isDead ? 'dead' : ''}"></div>
            </div>
        </div>
        <div class="dossier-tooltip">
            <h4 class="dossier-title">PERSONNEL RECORD</h4>
            <div>
                <span class="dossier-section-title">BIOGRAPHY</span>
                <p class="dossier-bio">${soldier.bio}</p>
            </div>
            <div class="stat-grid">
                <div class="stat-box"><div class="stat-label">ACC</div><div class="stat-value">${soldier.stats.accuracy}</div></div>
                <div class="stat-box"><div class="stat-label">STR</div><div class="stat-value">${soldier.stats.strength}</div></div>
                <div class="stat-box"><div class="stat-label">MOR</div><div class="stat-value">${soldier.stats.morale}</div></div>
            </div>
            <div class="dossier-footer">ID: ${soldier.id}-US-PACIFIC</div>
        </div>
    `;
    return cardDiv;
}

// --- CONTROLS & LOGIC ---

function renderControls() {
    const controlsHeader = document.querySelector('.controls-header');
    const buttonGrid = document.querySelector('.button-grid');
    
    if (!buttonGrid) return;
    buttonGrid.innerHTML = ''; // Clear existing buttons

    if (GAME_STATE.phase === GAME_PHASES.PROLOGUE_START) {
        controlsHeader.textContent = "CRITICAL SITUATION - CHOOSE ACTION";
        
        const actions = [
            { text: "Man the AA Gun", target: 15, id: 'AA' },
            { text: "Help the Wounded", target: 10, id: 'HELP' },
            { text: "Run for Cover", target: 5, id: 'RUN' }
        ];

        actions.forEach(action => {
            const btn = document.createElement('button');
            btn.className = 'tactical-btn';
            btn.innerHTML = `<strong>${action.text}</strong> <span style="float:right; opacity:0.7;">Target: ${action.target}+</span>`;
            btn.onclick = () => handlePrologueChoice(action);
            buttonGrid.appendChild(btn);
        });

    } else if (GAME_STATE.phase === GAME_PHASES.PROLOGUE_RESOLVED) {
        controlsHeader.textContent = "FATE SEALED";
        
        const btn = document.createElement('button');
        btn.className = 'tactical-btn';
        btn.style.gridColumn = "1 / -1"; // Make button full width
        btn.style.textAlign = "center";
        btn.textContent = "ENLIST TODAY! (Enter Character Creation)";
        btn.onclick = () => transitionToCharacterCreation();
        buttonGrid.appendChild(btn);

    } else if (GAME_STATE.phase === GAME_PHASES.CHARACTER_CREATION) {
        controlsHeader.textContent = "RECRUITMENT OFFICE";
        buttonGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #4a5d23; font-weight:bold; font-family:var(--font-typewriter);">INITIALIZING RECRUITMENT PROTOCOLS...</div>';
    }
}

function handlePrologueChoice(action) {
    // 1. Roll Dice (d20)
    const roll = Math.floor(Math.random() * 20) + 1;
    const isSuccess = roll >= action.target;

    // 2. Add Roll to Narrative
    GAME_STATE.narrativeLog.push(`> ACTION: ${action.text} | ROLLED: ${roll} (Target ${action.target}) | RESULT: ${isSuccess ? 'SUCCESS' : 'FAILURE'}`);

    // 3. Determine Outcome Text & Image
    let outcomeText = "";
    
    if (action.id === 'AA') {
        if (isSuccess) {
            outcomeText = "You swing the .50 caliber around. Tracers tear through a Zero's wing, sending it spiraling into the water. A cheer rises, cut short as a second plane strafes your position. Darkness takes you.";
            // SCENE: Dramatic image of character firing on the gun shooting down a Japanese fighter plane
            GAME_STATE.currentImage = "https://taskandpurpose.com/wp-content/uploads/2020/11/18986170-1.jpg?quality=85&w=600";
        } else {
            outcomeText = "The gun jams! You struggle frantically with the charging handle. You look up just in time to see the bomb release. The deck disappears beneath you.";
            // SCENE: Character lying on the ground, failed to reach gun
            GAME_STATE.currentImage = "https://static.wikia.nocookie.net/world-war-2/images/7/77/Bofors_firing_USS_Hornet.jpg/revision/latest?cb=20130429221638";
        }
    } else if (action.id === 'HELP') {
        if (isSuccess) {
            outcomeText = "You drag a burning sailor from the oil-slicked water. He grips your hand in thanks. A moment later, the magazine of the Arizona detonates. The shockwave is the last thing you feel.";
            // SCENE: Dragging wounded
            GAME_STATE.currentImage = "https://picsum.photos/seed/dragging_wounded_hero/800/400";
        } else {
            outcomeText = "The smoke is too thick. You stumble, coughing, trying to find the screams. A bulkhead collapses, trapping you in the inferno.";
            // SCENE: Trapped in inferno
            GAME_STATE.currentImage = "https://picsum.photos/seed/fire_overwhelmed/800/400";
        }
    } else if (action.id === 'RUN') {
        if (isSuccess) {
            outcomeText = "You dive behind a stack of crates just as bullets chew up the wood where you stood. You survive the strafing run, but not the 500lb bomb that lands ten feet away.";
            // SCENE: Diving behind cover
            GAME_STATE.currentImage = "https://picsum.photos/seed/safe_behind_cover/800/400";
        } else {
            outcomeText = "Panic roots you to the spot. You freeze, staring at the rising sun emblem on the wings. The cannons walk a line of fire across the deck, directly through you.";
            // SCENE: Frozen/Strafed
            GAME_STATE.currentImage = "https://picsum.photos/seed/exposed_on_deck/800/400";
        }
    }

    GAME_STATE.narrativeLog.push(outcomeText);
    GAME_STATE.narrativeLog.push(">>> STATUS: KILLED IN ACTION");

    // 4. Update State
    GAME_STATE.phase = GAME_PHASES.PROLOGUE_RESOLVED;
    render();
}

function transitionToCharacterCreation() {
    GAME_STATE.phase = GAME_PHASES.CHARACTER_CREATION;
    
    // Clear Screen Visuals for transition
    GAME_STATE.narrativeLog = [
        "December 8, 1941",
        "President Roosevelt addresses Congress.",
        "\"Yesterday, December 7th, 1941—a date which will live in infamy...\"",
        "Thousands line up at recruiting stations across the country.",
        "You are one of them.",
        "WELCOME TO CHARACTER CREATION."
    ];
    GAME_STATE.currentLocation = "Recruitment Office, San Francisco";
    GAME_STATE.currentDate = "December 8, 1941";
    
    // SCENE: Recruitment office
    GAME_STATE.currentImage = "https://www.historyonthenet.com/authentichistory/1939-1945/1-war/2-PH/19411208_FDR_Speech_Before_Congress_view2.jpg";
    
    // Clear squad for creation (screen wipe effect)
    GAME_STATE.squad = []; 

    render();
}

// --- BOOTSTRAP ---
document.addEventListener('DOMContentLoaded', () => {
    initGame();
});