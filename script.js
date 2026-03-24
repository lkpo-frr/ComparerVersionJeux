// ==================== GESTION DES UTILISATEURS ====================
let currentUser = null;

// Charger les utilisateurs depuis localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Sauvegarder les utilisateurs
function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

// Fonction d'inscription
function register(username, email, password) {
    // Vérifier si l'utilisateur existe déjà
    const userExists = users.find(u => u.username === username || u.email === email);
    if (userExists) {
        showToast("Nom d'utilisateur ou email déjà utilisé", "error");
        return false;
    }
    
    // Vérifier la longueur du mot de passe
    if (password.length < 6) {
        showToast("Le mot de passe doit contenir au moins 6 caractères", "error");
        return false;
    }
    
    const newUser = {
        id: Date.now(),
        username: username,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers();
    showToast("Inscription réussie ! Vous pouvez maintenant vous connecter", "success");
    return true;
}

// Fonction de connexion
function login(username, password) {
    const user = users.find(u => (u.username === username || u.email === username) && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem("currentUser", JSON.stringify(user));
        updateUserInterface();
        showToast(`Bienvenue ${user.username} !`, "success");
        return true;
    } else {
        showToast("Nom d'utilisateur ou mot de passe incorrect", "error");
        return false;
    }
}

// Fonction de déconnexion
function logout() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    updateUserInterface();
    showToast("Déconnecté avec succès", "success");
    showPage("home");
}

// Utilisateur par défaut
function createDefaultUser() {
    // Vérifier si des utilisateurs existent déjà
    if (users.length === 0) {
        users.push({
            id: 1,
            username: "user",
            email: "user@gmail.com",
            password: "user123",
            createdAt: new Date().toISOString()
        });
        saveUsers();
        console.log("Utilisateur par défaut créé: user / user123");
    }
}

// Mettre à jour l'interface utilisateur
function updateUserInterface() {
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const userNameDisplay = document.getElementById("userNameDisplay");
    
    if (currentUser) {
        if (loginBtn) loginBtn.style.display = "none";
        if (registerBtn) registerBtn.style.display = "none";
        if (logoutBtn) logoutBtn.style.display = "inline-flex";
        if (userNameDisplay) {
            userNameDisplay.textContent = `👤 ${currentUser.username}`;
            userNameDisplay.style.display = "inline";
        }
    } else {
        if (loginBtn) loginBtn.style.display = "inline-flex";
        if (registerBtn) registerBtn.style.display = "inline-flex";
        if (logoutBtn) logoutBtn.style.display = "none";
        if (userNameDisplay) userNameDisplay.style.display = "none";
    }
}

// Vérifier si l'utilisateur est connecté
function isLoggedIn() {
    return currentUser !== null;
}

// ==================== DONNÉES DES JEUX ====================
let games = [
    {
        id: 1,
        title: "Final Fantasy VII",
        year: 1997,
        description: "Un RPG culte de Square Enix, révolutionnaire par ses graphismes 3D et son scénario émouvant.",
        cover: "ffiv_cover_art_original.jpg",
        versions: [
            {
                id: "v1",
                platform: "PlayStation (Original)",
                year: 1997,
                score: 9.5,
                graphics: 8.5,
                audio: 10,
                performance: 9,
                isOriginal: true,
                developer: "Square",
                publisher: "Square",
                strengths: ["Bande sonore légendaire", "Histoire épique", "Innovation technique", "Système Materia"],
                weaknesses: ["Graphismes vieillissants", "Temps de chargement longs", "Traduction absente"]
            },
            {
                id: "v2",
                platform: "PC (1998)",
                year: 1998,
                score: 7.5,
                graphics: 6.5,
                audio: 6,
                performance: 5.5,
                isOriginal: false,
                developer: "Square",
                publisher: "Eidos",
                strengths: ["Premier port PC"],
                weaknesses: ["MIDI audio dégradé", "Bugs graphiques"]
            },
            {
                id: "v3",
                platform: "PC (2012 Remaster)",
                year: 2012,
                score: 8.8,
                graphics: 8,
                audio: 9,
                performance: 8.5,
                isOriginal: false,
                developer: "Square Enix",
                publisher: "Square Enix",
                strengths: ["Résolutions modernes", "Achievements"],
                weaknesses: ["DRM problématique"]
            },
            {
                id: "v4",
                platform: "Nintendo Switch",
                year: 2019,
                score: 8.7,
                graphics: 7.5,
                audio: 9,
                performance: 8,
                isOriginal: false,
                developer: "Square Enix",
                publisher: "Square Enix",
                strengths: ["Jouable en portable"],
                weaknesses: ["Compression audio"]
            },
            {
                id: "v5",
                platform: "PlayStation 4",
                year: 2015,
                score: 8.9,
                graphics: 8,
                audio: 9.5,
                performance: 9,
                isOriginal: false,
                developer: "Square Enix",
                publisher: "Square Enix",
                strengths: ["Trophées", "Version améliorée"],
                weaknesses: ["Modèles basse résolution"]
            }
        ]
    },
    {
        id: 2,
        title: "The Legend of Zelda: Ocarina of Time",
        year: 1998,
        description: "Aventure épique et référence absolue du jeu d'action-aventure 3D.",
        cover: "the-legend-of-zelda-ocarina-of-time-nintendo-64-front-cover.jpg",
        versions: [
            {
                id: "z1",
                platform: "Nintendo 64 (Original)",
                year: 1998,
                score: 10,
                graphics: 9,
                audio: 10,
                performance: 9.5,
                isOriginal: true,
                developer: "Nintendo EAD",
                publisher: "Nintendo",
                strengths: ["Gameplay révolutionnaire", "Ambiance unique"],
                weaknesses: ["30fps instable"]
            },
            {
                id: "z2",
                platform: "Nintendo 3DS",
                year: 2011,
                score: 9.8,
                graphics: 9.5,
                audio: 10,
                performance: 10,
                isOriginal: false,
                developer: "Grezzo",
                publisher: "Nintendo",
                strengths: ["Graphismes refaits", "Master Quest incluse"],
                weaknesses: ["Écran plus petit"]
            },
            {
                id: "z3",
                platform: "Switch Online",
                year: 2021,
                score: 7.5,
                graphics: 7,
                audio: 8,
                performance: 6,
                isOriginal: false,
                developer: "Nintendo",
                publisher: "Nintendo",
                strengths: ["Accessible sur Switch"],
                weaknesses: ["Input lag notable"]
            }
        ]
    },
    {
        id: 3,
        title: "Resident Evil 4",
        year: 2005,
        description: "Survival-horror d'action qui a redéfini le genre.",
        cover: "resident-evil-4-gamecube-front-cover.jpg",
        versions: [
            {
                id: "r1",
                platform: "GameCube (Original)",
                year: 2005,
                score: 9.5,
                graphics: 9.5,
                audio: 9,
                performance: 10,
                isOriginal: true,
                developer: "Capcom",
                publisher: "Capcom",
                strengths: ["Graphismes excellents", "Gameplay nerveux"],
                weaknesses: ["Aucun contenu bonus"]
            },
            {
                id: "r2",
                platform: "PlayStation 2",
                year: 2005,
                score: 8.5,
                graphics: 8,
                audio: 8.5,
                performance: 8,
                isOriginal: false,
                developer: "Capcom",
                publisher: "Capcom",
                strengths: ["Contenu exclusif Separate Ways"],
                weaknesses: ["Graphismes dégradés"]
            },
            {
                id: "r3",
                platform: "PS5 / Xbox / PC (Remake)",
                year: 2023,
                score: 9.8,
                graphics: 10,
                audio: 9.8,
                performance: 9.5,
                isOriginal: false,
                developer: "Capcom",
                publisher: "Capcom",
                strengths: ["Graphismes next-gen", "Gameplay modernisé"],
                weaknesses: ["Quelques coupes"]
            }
        ]
    }
];

let nextId = 4;
let currentGameId = null;

// ==================== FONCTIONS UTILITAIRES ====================
function getGameAvgScore(game) {
    if (!game.versions.length) return 0;
    let sum = 0;
    for (let i = 0; i < game.versions.length; i++) {
        sum += game.versions[i].score;
    }
    return (sum / game.versions.length).toFixed(1);
}

function updateStats() {
    const gameCountEl = document.getElementById("gameCount");
    const aboutGameCountEl = document.getElementById("aboutGameCount");
    const versionCountEl = document.getElementById("versionCount");
    const aboutVersionCountEl = document.getElementById("aboutVersionCount");
    const avgScoreEl = document.getElementById("avgScore");
    const aboutAvgScoreEl = document.getElementById("aboutAvgScore");
    
    if (gameCountEl) gameCountEl.textContent = games.length;
    if (aboutGameCountEl) aboutGameCountEl.textContent = games.length;
    
    let totalVersions = 0;
    let totalScore = 0;
    
    for (let i = 0; i < games.length; i++) {
        totalVersions += games[i].versions.length;
        for (let j = 0; j < games[i].versions.length; j++) {
            totalScore += games[i].versions[j].score;
        }
    }
    
    if (versionCountEl) versionCountEl.textContent = totalVersions;
    if (aboutVersionCountEl) aboutVersionCountEl.textContent = totalVersions;
    let avg = totalVersions > 0 ? (totalScore / totalVersions).toFixed(1) : "0.0";
    if (avgScoreEl) avgScoreEl.textContent = avg + "/10";
    if (aboutAvgScoreEl) aboutAvgScoreEl.textContent = avg;
}

function getPlatformIcon(platform, size = "small") {
    const platformLower = platform.toLowerCase();
    const iconSize = size === "small" ? "14px" : "24px";
    if (platformLower.includes("playstation") || platformLower.includes("ps")) {
        return `<i class="fab fa-playstation" style="color: #0066cc; font-size: ${iconSize};"></i>`;
    } else if (platformLower.includes("xbox")) {
        return `<i class="fab fa-xbox" style="color: #107c10; font-size: ${iconSize};"></i>`;
    } else if (platformLower.includes("nintendo") || platformLower.includes("switch") || platformLower.includes("3ds") || platformLower.includes("64")) {
        return `<i class="fab fa-nintendo-switch" style="color: #e60012; font-size: ${iconSize};"></i>`;
    } else if (platformLower.includes("pc") || platformLower.includes("windows")) {
        return `<i class="fas fa-desktop" style="color: #00a8e8; font-size: ${iconSize};"></i>`;
    } else if (platformLower.includes("gamecube")) {
        return `<i class="fas fa-gamepad" style="color: #6b4c3b; font-size: ${iconSize};"></i>`;
    } else {
        return `<i class="fas fa-tv" style="color: #64748b; font-size: ${iconSize};"></i>`;
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = "toast";
    if (type === "error") {
        toast.style.background = "#dc2626";
    } else {
        toast.style.background = "#10b981";
    }
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(function() {
        toast.remove();
    }, 3000);
}

// ==================== AFFICHAGE DES JEUX ====================
function displayGames(filter = "all") {
    const container = document.getElementById("gamesContainer");
    if (!container) return;
    container.innerHTML = "";
    
    let gamesToShow = [];
    
    if (filter === "all") {
        gamesToShow = [...games];
    } else {
        gamesToShow = [...games].sort((a, b) => b.year - a.year);
    }
    
    for (let i = 0; i < gamesToShow.length; i++) {
        const game = gamesToShow[i];
        const avgScore = getGameAvgScore(game);
        
        let platforms = [];
        for (let j = 0; j < game.versions.length; j++) {
            let platformName = game.versions[j].platform.split(" ")[0];
            if (!platforms.includes(platformName)) {
                platforms.push(platformName);
            }
        }
        platforms = platforms.slice(0, 3);
        
        let platformsHtml = "";
        for (let j = 0; j < platforms.length; j++) {
            platformsHtml += `<span class="platform-badge">${platforms[j]}</span>`;
        }
        
        const gameCard = document.createElement("div");
        gameCard.className = "game-card";
        gameCard.setAttribute("data-game-id", game.id);
        gameCard.innerHTML = `
            <img src="${game.cover}" alt="${game.title}" onerror="this.src='https://via.placeholder.com/400x200?text=No+Image'">
            <div class="game-info">
                <div class="game-title">
                    ${game.title}
                    <span class="game-year">${game.year}</span>
                </div>
                <div class="game-desc">${game.description.substring(0, 80)}${game.description.length > 80 ? "..." : ""}</div>
                <div>${platformsHtml}</div>
                <div class="game-stats">
                    <span class="game-score">⭐ ${avgScore}/10</span>
                    <span class="game-versions">📦 ${game.versions.length} versions</span>
                </div>
            </div>
        `;
        
        gameCard.onclick = (function(id) {
            return function() { showGameDetails(id); };
        })(game.id);
        
        container.appendChild(gameCard);
    }
}

// ==================== NAVIGATION ====================
function showPage(pageName) {
    const pages = document.querySelectorAll(".page");
    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active");
    }
    const targetPage = document.getElementById(pageName + "Page");
    if (targetPage) targetPage.classList.add("active");
    
    const navLinks = document.querySelectorAll(".nav-link");
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");
        if (navLinks[i].getAttribute("data-page") === pageName) {
            navLinks[i].classList.add("active");
        }
    }
    
    if (pageName === "home") {
        updateStats();
        const activeFilter = document.querySelector(".filter.active");
        if (activeFilter) {
            displayGames(activeFilter.dataset.filter);
        } else {
            displayGames("all");
        }
        setupSearch();
    }
    
    scrollToTop();
}

// ==================== MODALS ====================
function closeModal() {
    const modals = document.querySelectorAll(".modal");
    for (let i = 0; i < modals.length; i++) {
        modals[i].remove();
    }
}

function openLoginModal() {
    const modalHtml = `
        <div id="loginModal" class="modal" style="display: block;">
            <div class="modal-content modal-small">
                <span class="close-modal" onclick="closeModal()">&times;</span>
                <h2><i class="fas fa-sign-in-alt"></i> Connexion</h2>
                <form id="loginFormModal">
                    <div class="form-group">
                        <label>Nom d'utilisateur ou Email</label>
                        <input type="text" id="loginUsername" required placeholder="Entrez votre pseudo ou email">
                    </div>
                    <div class="form-group">
                        <label>Mot de passe</label>
                        <input type="password" id="loginPassword" required placeholder="Entrez votre mot de passe">
                    </div>
                    <button type="submit" class="submit-btn">Se connecter</button>
                </form>
                <p class="modal-footer">Pas encore de compte ? <a href="#" id="switchToRegisterModal">S'inscrire</a></p>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHtml);
    
    document.getElementById("loginFormModal").onsubmit = function(e) {
        e.preventDefault();
        const username = document.getElementById("loginUsername").value;
        const password = document.getElementById("loginPassword").value;
        if (login(username, password)) {
            closeModal();
        }
    };
    
    document.getElementById("switchToRegisterModal").onclick = function(e) {
        e.preventDefault();
        closeModal();
        openRegisterModal();
    };
    
    const closeBtn = document.querySelector("#loginModal .close-modal");
    if (closeBtn) closeBtn.onclick = closeModal;
}

function openRegisterModal() {
    const modalHtml = `
        <div id="registerModal" class="modal" style="display: block;">
            <div class="modal-content modal-small">
                <span class="close-modal" onclick="closeModal()">&times;</span>
                <h2><i class="fas fa-user-plus"></i> Inscription</h2>
                <form id="registerFormModal">
                    <div class="form-group">
                        <label>Nom d'utilisateur *</label>
                        <input type="text" id="regUsername" required placeholder="Choisissez un pseudo">
                    </div>
                    <div class="form-group">
                        <label>Email *</label>
                        <input type="email" id="regEmail" required placeholder="votre@email.com">
                    </div>
                    <div class="form-group">
                        <label>Mot de passe *</label>
                        <input type="password" id="regPassword" required placeholder="Minimum 6 caractères">
                    </div>
                    <div class="form-group">
                        <label>Confirmer le mot de passe *</label>
                        <input type="password" id="regConfirmPassword" required placeholder="Retapez votre mot de passe">
                    </div>
                    <button type="submit" class="submit-btn">S'inscrire</button>
                </form>
                <p class="modal-footer">Déjà un compte ? <a href="#" id="switchToLoginModal">Se connecter</a></p>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHtml);
    
    document.getElementById("registerFormModal").onsubmit = function(e) {
        e.preventDefault();
        const username = document.getElementById("regUsername").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("regConfirmPassword").value;
        
        if (password !== confirmPassword) {
            showToast("Les mots de passe ne correspondent pas", "error");
            return;
        }
        
        if (register(username, email, password)) {
            closeModal();
        }
    };
    
    document.getElementById("switchToLoginModal").onclick = function(e) {
        e.preventDefault();
        closeModal();
        openLoginModal();
    };
    
    const closeBtn = document.querySelector("#registerModal .close-modal");
    if (closeBtn) closeBtn.onclick = closeModal;
}

// ==================== GESTION DES JEUX ====================
function showGameDetails(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    currentGameId = gameId;
    
    const sortedVersions = [...game.versions].sort((a, b) => b.score - a.score);
    const avgScore = getGameAvgScore(game);
    
    let versionsHtml = "";
    for (let i = 0; i < sortedVersions.length; i++) {
        const v = sortedVersions[i];
        versionsHtml += `
            <div class="version-card" data-version-id="${v.id}">
                <div class="version-header">
                    <div class="version-title">
                        ${getPlatformIcon(v.platform, "small")}
                        <span class="version-platform">${i + 1}. ${v.platform}</span>
                    </div>
                    <span class="version-year">${v.year}</span>
                </div>
                <div class="version-score">
                    <span class="score-number">★ ${v.score}</span>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${v.score * 10}%"></div>
                    </div>
                    ${v.isOriginal ? '<span class="original-badge">Original</span>' : ''}
                </div>
            </div>
        `;
    }
    
    const modalHtml = `
        <div id="gameDetailModal" class="modal" style="display: block;">
            <div class="modal-content modal-large">
                <div class="modal-header">
                    <h2 style="margin: 0;">${game.title}</h2>
                    <span class="close-modal" onclick="closeModal()">&times;</span>
                </div>
                <div style="margin-bottom: 20px;">
                    <p style="color: gray; margin: 0 0 10px 0;">Version originale: ${game.year}</p>
                    <p>${game.description}</p>
                    <div style="display: flex; gap: 20px; margin: 15px 0; padding: 10px 0; border-top: 1px solid #eee; border-bottom: 1px solid #eee;">
                        <div><strong>⭐ ${avgScore}/10</strong> note moyenne</div>
                        <div><strong>📦 ${game.versions.length}</strong> versions</div>
                    </div>
                    <button id="addVersionFromDetail" class="add-version-btn">
                        + Ajouter une Version
                    </button>
                </div>
                <h3 style="margin-bottom: 15px;">Classement des Versions</h3>
                <div id="versionsList">${versionsHtml}</div>
                <div class="modal-footer-buttons">
                    <button class="modal-back-btn" onclick="closeModal()">
                        <i class="fas fa-arrow-left"></i> Retour
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHtml);
    
    document.getElementById("addVersionFromDetail").onclick = function() {
        closeModal();
        if (!isLoggedIn()) {
            showToast("Veuillez vous connecter pour ajouter une version", "error");
            openLoginModal();
            return;
        }
        openAddVersionModal(gameId);
    };
    
    const versionCards = document.querySelectorAll(".version-card");
    for (let i = 0; i < versionCards.length; i++) {
        versionCards[i].onclick = function(e) {
            e.stopPropagation();
            const versionId = this.dataset.versionId;
            const version = game.versions.find(v => v.id === versionId);
            if (version) showVersionDetails(version);
        };
    }
}

function showVersionDetails(version) {
    closeModal();
    
    let strengthsHtml = "";
    for (let i = 0; i < version.strengths.length; i++) {
        strengthsHtml += `<li>✅ ${version.strengths[i]}</li>`;
    }
    
    let weaknessesHtml = "";
    for (let i = 0; i < version.weaknesses.length; i++) {
        weaknessesHtml += `<li>❌ ${version.weaknesses[i]}</li>`;
    }
    
    const modalHtml = `
        <div id="versionDetailModal" class="modal" style="display: block;">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="platform-header">
                        ${getPlatformIcon(version.platform, "large")}
                        <h2 style="margin: 0;">${version.platform}</h2>
                    </div>
                    <span class="close-modal" onclick="closeModal()">&times;</span>
                </div>
                <p style="color: gray; margin: 10px 0 20px 0;">${version.year}${version.isOriginal ? " · Version originale" : ""}</p>
                
                <div class="detail-section">
                    <h4>Scores par Catégorie</h4>
                    <div class="scores-detail">
                        <div class="score-item">
                            <div class="score-label">Graphismes</div>
                            <div class="score-value">${version.graphics}/10</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">Audio</div>
                            <div class="score-value">${version.audio}/10</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">Performance</div>
                            <div class="score-value">${version.performance}/10</div>
                        </div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h4>Points Forts</h4>
                    <ul class="strengths-list">${strengthsHtml}</ul>
                </div>
                
                <div class="detail-section">
                    <h4>Points Faibles</h4>
                    <ul class="weaknesses-list">${weaknessesHtml}</ul>
                </div>
                
                <div class="detail-section">
                    <h4>Informations</h4>
                    <p><strong>Développeur:</strong> ${version.developer || "Non renseigné"}</p>
                    <p><strong>Éditeur:</strong> ${version.publisher || "Non renseigné"}</p>
                </div>
                
                <div class="modal-footer-buttons">
                    <button class="modal-back-btn" onclick="showGameDetails(currentGameId)">
                        <i class="fas fa-arrow-left"></i> Retour au jeu
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function openAddVersionModal(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    const modalHtml = `
        <div id="addVersionModal" class="modal" style="display: block;">
            <div class="modal-content modal-large">
                <span class="close-modal" onclick="closeModal()">&times;</span>
                <h2>Ajouter une version pour ${game.title}</h2>
                <form id="addVersionForm">
                    <div class="form-group">
                        <label>Plateforme *</label>
                        <input type="text" id="versionPlatform" required placeholder="Ex: PlayStation 5, PC, Nintendo Switch...">
                    </div>
                    <div class="form-group">
                        <label>Année de sortie *</label>
                        <input type="number" id="versionYear" required placeholder="Ex: 2024">
                    </div>
                    <div class="form-group">
                        <label>Développeur</label>
                        <input type="text" id="versionDeveloper" placeholder="Ex: Square Enix">
                    </div>
                    <div class="form-group">
                        <label>Éditeur</label>
                        <input type="text" id="versionPublisher" placeholder="Ex: Sony">
                    </div>
                    <div class="form-group">
                        <label>Score Global (0-10): <span id="scoreValue">8.0</span></label>
                        <input type="range" id="globalScore" min="0" max="10" step="0.1" value="8">
                    </div>
                    <div class="scores-group">
                        <div class="form-group">
                            <label>Graphismes: <span id="graphicsValue">8.0</span></label>
                            <input type="range" id="graphicsScore" min="0" max="10" step="0.5" value="8">
                        </div>
                        <div class="form-group">
                            <label>Audio: <span id="audioValue">8.0</span></label>
                            <input type="range" id="audioScore" min="0" max="10" step="0.5" value="8">
                        </div>
                        <div class="form-group">
                            <label>Performance: <span id="performanceValue">8.0</span></label>
                            <input type="range" id="performanceScore" min="0" max="10" step="0.5" value="8">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Points Forts (séparés par des virgules)</label>
                        <input type="text" id="strengthsInput" placeholder="Ex: Graphismes HD, 60fps">
                    </div>
                    <div class="form-group">
                        <label>Points Faibles (séparés par des virgules)</label>
                        <input type="text" id="weaknessesInput" placeholder="Ex: Bugs, Temps de chargement">
                    </div>
                    <button type="submit" class="submit-btn">Ajouter la version</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHtml);
    
    const globalSlider = document.getElementById("globalScore");
    const globalValue = document.getElementById("scoreValue");
    globalSlider.oninput = function() { globalValue.textContent = parseFloat(this.value).toFixed(1); };
    
    const graphicsSlider = document.getElementById("graphicsScore");
    const graphicsValue = document.getElementById("graphicsValue");
    graphicsSlider.oninput = function() { graphicsValue.textContent = parseFloat(this.value).toFixed(1); };
    
    const audioSlider = document.getElementById("audioScore");
    const audioValue = document.getElementById("audioValue");
    audioSlider.oninput = function() { audioValue.textContent = parseFloat(this.value).toFixed(1); };
    
    const perfSlider = document.getElementById("performanceScore");
    const perfValue = document.getElementById("performanceValue");
    perfSlider.oninput = function() { perfValue.textContent = parseFloat(this.value).toFixed(1); };
    
    document.getElementById("addVersionForm").onsubmit = function(e) {
        e.preventDefault();
        addVersion(gameId);
    };
}

function addVersion(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    const platform = document.getElementById("versionPlatform").value;
    const year = parseInt(document.getElementById("versionYear").value);
    const developer = document.getElementById("versionDeveloper").value;
    const publisher = document.getElementById("versionPublisher").value;
    const score = parseFloat(document.getElementById("globalScore").value);
    const graphics = parseFloat(document.getElementById("graphicsScore").value);
    const audio = parseFloat(document.getElementById("audioScore").value);
    const performance = parseFloat(document.getElementById("performanceScore").value);
    const strengthsInput = document.getElementById("strengthsInput").value;
    const weaknessesInput = document.getElementById("weaknessesInput").value;
    
    const strengths = strengthsInput ? strengthsInput.split(",").map(s => s.trim()).filter(s => s) : [];
    const weaknesses = weaknessesInput ? weaknessesInput.split(",").map(s => s.trim()).filter(s => s) : [];
    
    if (!platform || !year) {
        showToast("Veuillez remplir les champs obligatoires", "error");
        return;
    }
    
    const newVersion = {
        id: "v" + Date.now(),
        platform: platform,
        year: year,
        score: score,
        graphics: graphics,
        audio: audio,
        performance: performance,
        isOriginal: false,
        developer: developer,
        publisher: publisher,
        strengths: strengths,
        weaknesses: weaknesses
    };
    
    game.versions.push(newVersion);
    updateStats();
    const activeFilter = document.querySelector(".filter.active");
    if (activeFilter) {
        displayGames(activeFilter.dataset.filter);
    } else {
        displayGames("all");
    }
    closeModal();
    showToast(`Version "${platform}" ajoutée avec succès !`, "success");
    
    setTimeout(function() {
        showGameDetails(gameId);
    }, 100);
}

function openAddGameModal() {
    if (!isLoggedIn()) {
        showToast("Veuillez vous connecter pour ajouter un jeu", "error");
        openLoginModal();
        return;
    }
    
    const modalHtml = `
        <div id="addGameModal" class="modal" style="display: block;">
            <div class="modal-content modal-large">
                <span class="close-modal" onclick="closeModal()">&times;</span>
                <h2>Ajouter un nouveau jeu</h2>
                <form id="addGameForm">
                    <div class="form-group">
                        <label>Titre du jeu *</label>
                        <input type="text" id="gameTitle" required placeholder="Ex: The Witcher 3">
                    </div>
                    <div class="form-group">
                        <label>Année de sortie originale *</label>
                        <input type="number" id="gameYear" required placeholder="Ex: 2015">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="gameDescription" rows="3" placeholder="Décrivez brièvement le jeu..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>URL de l'Image de Couverture</label>
                        <input type="url" id="gameCover" placeholder="https://...">
                    </div>
                    <button type="submit" class="submit-btn">Ajouter le Jeu</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHtml);
    
    document.getElementById("addGameForm").onsubmit = function(e) {
        e.preventDefault();
        addGame();
    };
}

function addGame() {
    const title = document.getElementById("gameTitle").value;
    const year = parseInt(document.getElementById("gameYear").value);
    const description = document.getElementById("gameDescription").value;
    let cover = document.getElementById("gameCover").value;
    
    if (!title || !year) {
        showToast("Veuillez remplir les champs obligatoires", "error");
        return;
    }
    
    if (!cover) {
        cover = "https://via.placeholder.com/400x200?text=" + encodeURIComponent(title);
    }
    
    const newGame = {
        id: nextId++,
        title: title,
        year: year,
        description: description || "Aucune description disponible",
        cover: cover,
        versions: []
    };
    
    games.push(newGame);
    updateStats();
    const activeFilter = document.querySelector(".filter.active");
    if (activeFilter) {
        displayGames(activeFilter.dataset.filter);
    } else {
        displayGames("all");
    }
    closeModal();
    showToast(`Jeu "${title}" ajouté avec succès !`, "success");
}

// ==================== RECHERCHE ET FILTRES ====================
function setupSearch() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;
    
    searchInput.addEventListener("keyup", function() {
        const search = searchInput.value.toLowerCase();
        const gameCards = document.querySelectorAll(".game-card");
        
        for (let i = 0; i < gameCards.length; i++) {
            const title = gameCards[i].querySelector(".game-title").textContent.toLowerCase();
            if (title.includes(search)) {
                gameCards[i].style.display = "block";
            } else {
                gameCards[i].style.display = "none";
            }
        }
    });
}

function setupFilters() {
    const filters = document.querySelectorAll(".filter");
    for (let i = 0; i < filters.length; i++) {
        if (filters[i].id === "addGameBtn") continue;
        filters[i].addEventListener("click", function() {
            for (let j = 0; j < filters.length; j++) {
                if (filters[j].id !== "addGameBtn") {
                    filters[j].classList.remove("active");
                }
            }
            this.classList.add("active");
            displayGames(this.dataset.filter);
            setupSearch();
        });
    }
}

// ==================== FOOTER LINKS ====================
function setupFooterLinks() {
    const footerLinks = document.querySelectorAll('.footer-links a');
    for (let i = 0; i < footerLinks.length; i++) {
        const link = footerLinks[i];
        const page = link.getAttribute('data-page');
        if (page) {
            link.onclick = function(e) {
                e.preventDefault();
                showPage(page);
                scrollToTop();
            };
        }
    }
    
    const footerAddGame = document.getElementById('footerAddGame');
    if (footerAddGame) {
        footerAddGame.onclick = function(e) {
            e.preventDefault();
            if (!isLoggedIn()) {
                showToast("Veuillez vous connecter pour ajouter un jeu", "error");
                openLoginModal();
                return;
            }
            openAddGameModal();
            scrollToTop();
        };
    }
    
    const footerLogin = document.getElementById('footerLogin');
    if (footerLogin) {
        footerLogin.onclick = function(e) {
            e.preventDefault();
            openLoginModal();
        };
    }
}

// ==================== INITIALISATION ====================
function init() {
    // Créer l'utilisateur par défaut si aucun utilisateur n'existe
    createDefaultUser();
    
    // Récupérer l'utilisateur connecté
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
    
    updateStats();
    displayGames("all");
    setupSearch();
    setupFilters();
    
    // Navigation
    const navLinks = document.querySelectorAll(".nav-link");
    for (let i = 0; i < navLinks.length; i++) {
        const link = navLinks[i];
        const page = link.getAttribute("data-page");
        if (page) {
            link.onclick = function(e) {
                e.preventDefault();
                showPage(page);
                scrollToTop();
            };
        }
    }
    
    // Setup footer links
    setupFooterLinks();
    
    // Boutons modals
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const addGameBtn = document.getElementById("addGameBtn");
    
    if (loginBtn) {
        loginBtn.onclick = function(e) {
            e.preventDefault();
            openLoginModal();
        };
    }
    
    if (registerBtn) {
        registerBtn.onclick = function(e) {
            e.preventDefault();
            openRegisterModal();
        };
    }
    
    if (logoutBtn) {
        logoutBtn.onclick = function(e) {
            e.preventDefault();
            logout();
            scrollToTop();
        };
    }
    
    if (addGameBtn) {
        addGameBtn.onclick = openAddGameModal;
    }
}


init();