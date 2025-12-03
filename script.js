/* script.js */

// 1. Theme Toggle Logic
const toggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const icon = toggleBtn.querySelector('i');

// Check local storage for saved theme
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);
updateIcon(currentTheme);

toggleBtn.addEventListener('click', () => {
    let theme = htmlElement.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
});

function updateIcon(theme) {
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// 2. GitHub API Integration (Only runs on pages with id="github-grid")
const githubGrid = document.getElementById('github-grid');

if (githubGrid) {
    // Replace 'Ojogor' with your actual GitHub username if different
    const username = 'Ojogor'; 
    const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            // Filter out forks if you want, or just show everything
            // const myRepos = data.filter(repo => !repo.fork); 
            
            // Limit to top 6 recently updated
            data.slice(0, 6).forEach(repo => {
                const card = document.createElement('div');
                card.className = 'card fade-in';
                
                // Format description (cut off if too long)
                const desc = repo.description ? repo.description : "No description available.";
                
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between;">
                        <i class="fas fa-code-branch" style="color: var(--accent-color); font-size: 1.5rem;"></i>
                        <a href="${repo.html_url}" target="_blank" style="color: var(--text-color);"><i class="fas fa-external-link-alt"></i></a>
                    </div>
                    <h3 style="margin-top: 1rem; font-size: 1.2rem;">${repo.name}</h3>
                    <p style="font-size: 0.85rem; margin-bottom: 1rem; color: var(--secondary-text);">${desc}</p>
                    <div class="repo-stats">
                        <span><i class="fas fa-circle" style="color: ${getLanguageColor(repo.language)}; font-size: 0.6rem;"></i> ${repo.language || 'Code'}</span>
                        <span><i class="far fa-star"></i> ${repo.stargazers_count}</span>
                        <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
                    </div>
                `;
                
                githubGrid.appendChild(card);
            });
        })
        .catch(error => {
            githubGrid.innerHTML = `<p style="color:red;">Error fetching GitHub data. Rate limit may be exceeded.</p>`;
            console.error(error);
        });
}

// Helper to color code languages
function getLanguageColor(lang) {
    const colors = {
        'JavaScript': '#f1e05a',
        'Python': '#3572A5',
        'PHP': '#4F5D95',
        'HTML': '#e34c26',
        'CSS': '#563d7c',
        'Java': '#b07219'
    };
    return colors[lang] || '#ccc';
}

// 3. Typing Animation
const typingText = document.getElementById('typing-text');
const phrases = [
    "Software Engineer",
    "Full Stack Developer",
    "Automation Enthusiast",
    "Problem Solver"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before typing next
    }

    setTimeout(type, typeSpeed);
}

// Start typing if element exists
if (typingText) {
    document.addEventListener('DOMContentLoaded', type);
}

// 4. Modal Logic
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body-content');

// Make openModal global so it can be called from HTML
window.openModal = function(projectId) {
    const details = document.getElementById(projectId + '-details');
    if (details && modal && modalBody) {
        modalBody.innerHTML = details.innerHTML;
        modal.style.display = "flex";
    }
}

window.closeModal = function() {
    if (modal) {
        modal.style.display = "none";
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}
