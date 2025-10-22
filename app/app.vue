<template>
  <div class="portfolio">
    <!-- Header avec navigation -->
    <header class="header">
      <nav class="nav">
        <div class="nav-brand">
          <h1>Mon Portfolio</h1>
        </div>
        <ul class="nav-links">
          <li><a href="#profil">Profil</a></li>
          <li><a href="#realisations">Réalisations</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>

    <!-- Section Profil -->
    <section id="profil" class="profil-section">
      <div class="container">
        <div class="profil-content">
          <div class="profil-image">
            <img src="/profile-photo.jpg" alt="Photo de profil" class="profile-img">
          </div>
          <div class="profil-info">
            <h2 class="profil-title">Développeur Full Stack</h2>
            <div class="experience-badge">
              <span class="years">{{ experienceYears }}</span>
              <span class="label">années d'expérience</span>
            </div>
            <p class="profil-description">
              Passionné par le développement web et mobile, je crée des solutions innovantes 
              et performantes. Spécialisé dans les technologies modernes avec une approche 
              centrée sur l'utilisateur.
            </p>
            <div class="skills">
              <span class="skill-tag">Flutter Dart</span>
              <span class="skill-tag">PHP</span>
              <span class="skill-tag">Javascript/JQuery</span>
              <span class="skill-tag">C#</span>
              <span class="skill-tag">NUXT</span>
              <span class="skill-tag">My SQL</span>
              <span class="skill-tag">SQL SERVER</span>
              <span class="skill-tag">PRISMA</span>
            </div>
            
            <div class="cv-button">
              <a href="/cv.pdf" target="_blank" class="cv-link">
                <span>📄</span> Voir mon CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Réalisations -->
    <section id="realisations" class="realisations-section">
      <div class="container">
        <h2 class="section-title">Mes Réalisations</h2>
        <div class="realisations-grid">
          <div v-for="realisation in realisations" :key="realisation.id" class="realisation-card">
            <div class="realisation-content">
              <h3 class="realisation-title">{{ realisation.titre }}</h3>
              <p class="realisation-description">{{ realisation.description }}</p>
              
              <div class="fonctionnalites">
                <h4>Fonctionnalités :</h4>
                <ul>
                  <li v-for="fonctionnalite in realisation.fonctionnalites" :key="fonctionnalite">
                    {{ fonctionnalite }}
                  </li>
                </ul>
              </div>
              <div class="realisation-tech">
                <span v-for="tech in realisation.technologies" :key="tech" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Contact -->
    <section id="contact" class="contact-section">
      <div class="container">
        <h2 class="section-title">Contact</h2>
        <div class="contact-content">
          <p>Intéressé par mon travail ? N'hésitez pas à me contacter !</p>
          <div class="contact-links">
            <a href="mailto:aminasow98@gmail.com" class="contact-link">
              <span>📧</span> aminasow98@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/ndeye-aminata-sow-8b4581144?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" class="contact-link">
              <span>💼</span> LinkedIn
            </a>
           
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <p>&copy; 2024 Mon Portfolio. Tous droits réservés.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
// Données du portfolio
const experienceYears = 5

const realisations = [
  {
    id: 1,
    titre: "Application Mobile : AGSIL",
    description: "Applicatio de mise en avant des evenements senegalais et lieux culturels, touristiques etc",
     fonctionnalites: [
      "Catalogue des evenements sur Dakar",
      "Informations sur l'evenement",
      "Localisation de l'evenement sur le maps",
      "Chat Bot qui permet de bien definir la recherche",
      "Passer un appel a partir de l'app",
      "Interface d'administration complète",
      "Notifications planifiées",
      "Integration Google Analytics"
    ],
    technologies: ["flutter/dart", "PHP", "My SQL", "Git"]
  },
  {
    id: 2,
    titre: "Application Mobile : Taar",
    description: "Concept Store pour exposition et Vente des produits Made In Senegal",
    fonctionnalites: [
      "Catalogue de produit",
      "Informations sur le produit et le designer",
      "Remplir son panier"
    ],
    technologies: ["flutter/dart", "PHP", "My SQL", "Git"]
  },
  {
    id: 3,
    titre: "Application Mobile : Cabinet Bruno",
    description: "Plateforme de gestion syndicale",
    fonctionnalites: [
      "Gestion des biens de la societe",
      "Plannifiaction de reunion",
      "Tenue de reunion en temos reel",
      "Gestion Calendrier",
      "Prise RV",
      "Etude Terrain avec des questionnaires",
      "Traitement des reponses aux questionnaires et etablissament de tableau de bord"
    ],
    technologies: ["flutter/dart", "PHP", "My SQL", "Git"]
  },
  {
    id: 4,
    titre: "Application Web : Cabinet Bruno",
    description: "Plateforme de gestion syndicale",
    fonctionnalites: [
      "Gestion des biens de la societe",
      "Plannifiaction de reunion",
      "Tenue de reunion en temos reel",
      "Gestion Calendrier",
      "Prise RV",
      "Etude Terrain avec des questionnaires",
      "Traitement des reponses aux questionnaires et etablissament de tableau de bord"
    ],
    technologies: ["Javascript", "PHP", "My SQL", "Git"]
  },
  {
    id: 5,
    titre: "Application Mobile : Njeg yii",
    description: "Presentation des produits et des prix officiels fixe par l'etat du Senegal",
    fonctionnalites: [
      "Catalogue de produits",
      "Informations sur le produit",
      "Date de mise a jour",
      "Plateforme d'administration"
    ],
    technologies: ["flutter/dart", "PHP", "My SQL", "Git"]
  },
  {
    id: 6,
    titre: "Application Mobile / Front End : Kondane",
    description: "Plateforme de gestion de l'epargne et MarketPlace",
    fonctionnalites: [
      "Creer une epargne bloquee",
      "Deposer de l'argent via les mobile money",
      "Retirer de l'argent via les mobile money",
      "Catalogue de produit",
    ],
    technologies: ["flutter/dart", "Git"]
  },
  {
    id: 7,
    titre: "Application Mobile / Front End  : Lebfay",
    description: "Wallet, MarketPlace, Driving service",
    fonctionnalites: [
      "Gestion Wallet : Depot et retrait d'argent",
      "Catalogue produit d ela MarketPlace",
      "Commander une course",
      "Integration Maps",
    ],
    technologies: ["flutter/dart", "Git"]
  },
  {
    id: 8,
    titre: "Application Web : Site Vitrine",
    description: "Presentation de l'activite d'une entreprise",
    fonctionnalites: [
      "Informations et contact de l'entreprise",
      "Catalogue de realisation",
    ],
    technologies: ["PHP", "My SQL", "Git"]
  },
  {
    id: 9,
    titre: "Application Mobile / Front End : Yohride",
    description: "Service de location de voiture",
    fonctionnalites: [
      "Catalogue des voitures",
      "Informations sur les voitures",
      "Mode Clair / Mode Sombre",
      "Integration Google Auth",
      "Integration Push notifications",
      "Changement de Langue",
      "Paiement integre"
    ],
    technologies: ["flutter/dart", "Git"]
  }
]
</script>

<style scoped>
/* Variables CSS */
:root {
  --primary-color: #6366f1;
  --secondary-color: #4f46e5;
  --accent-color: #8b5cf6;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
  --text-color: #1f2937;
  --text-light: #6b7280;
  --bg-color: #ffffff;
  --bg-light: #f8fafc;
  --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --card-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --border-color: #e5e7eb;
  --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-colored: 0 10px 25px -5px rgba(99, 102, 241, 0.3);
}

/* Reset et base */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  color: var(--text-color);
}

.portfolio {
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Header */
.header {
  background: var(--bg-color);
  box-shadow: var(--shadow);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.nav-brand h1 {
  color: var(--primary-color);
  font-size: 1.5rem;
  font-weight: 700;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-links a {
  text-decoration: none;
  color: var(--text-color);
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-links a:hover {
  color: var(--primary-color);
}

/* Section Profil */
.profil-section {
  padding: 8rem 0 4rem;
  background: var(--bg-gradient);
  position: relative;
  overflow: hidden;
}

.profil-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="50" cy="10" r="0.5" fill="rgba(255,255,255,0.1)"/><circle cx="10" cy="60" r="0.5" fill="rgba(255,255,255,0.1)"/><circle cx="90" cy="40" r="0.5" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
  opacity: 0.3;
}

.profil-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

.profil-image {
  text-align: center;
}

.profile-img {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid var(--primary-color);
  box-shadow: var(--shadow-lg);
}

.profil-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
  text-shadow: 0 2px 4px rgba(255, 255, 255, 0.5);
}

.experience-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #ff6b6b, #ffa500);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow-colored);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

.years {
  font-size: 1.5rem;
  font-weight: 700;
}

.label {
  font-size: 0.9rem;
}

.profil-description {
  font-size: 1.1rem;
  color: #374151;
  margin-bottom: 2rem;
  line-height: 1.7;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-tag {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
}

.skill-tag:hover {
  transform: translateY(-2px);
}

.cv-button {
  margin-top: 2rem;
}

.cv-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #ff6b6b, #ffa500, #ff6b6b);
  background-size: 200% 200%;
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  border-radius: 2rem;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-colored);
  animation: gradientShift 3s ease infinite;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.cv-link:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 15px 30px -5px rgba(255, 107, 107, 0.4);
  border-color: rgba(255, 255, 255, 0.6);
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Section Réalisations */
.realisations-section {
  padding: 4rem 0;
  background: var(--bg-color);
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-color);
  margin-bottom: 3rem;
}

.realisations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

.realisation-card {
  background: var(--bg-color);
  border-radius: 1rem;
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(99, 102, 241, 0.1);
  position: relative;
}

.realisation-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #feca57);
  background-size: 300% 100%;
  animation: gradientMove 3s ease infinite;
}

@keyframes gradientMove {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.realisation-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px -10px rgba(99, 102, 241, 0.3);
  border-color: rgba(99, 102, 241, 0.3);
}

.realisation-image {
  height: 200px;
  overflow: hidden;
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.realisation-content {
  padding: 1.5rem;
  position: relative;
  z-index: 1;
}

.realisation-title {
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
}

.realisation-description {
  color: var(--text-light);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.fonctionnalites h4,
.ecrans h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 0.5rem;
}

.fonctionnalites ul {
  list-style: none;
  margin-bottom: 1.5rem;
}

.fonctionnalites li {
  color: var(--text-light);
  margin-bottom: 0.5rem;
  padding-left: 1rem;
  position: relative;
}

.fonctionnalites li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: var(--primary-color);
  font-weight: bold;
}

.ecrans-gallery {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  overflow-x: auto;
}

.ecran-img {
  width: 80px;
  height: 60px;
  object-fit: cover;
  border-radius: 0.5rem;
  border: 2px solid var(--border-color);
}

.realisation-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-tag {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.8rem;
  font-weight: 500;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.tech-tag:hover {
  transform: translateY(-1px);
}

/* Section Contact */
.contact-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
}

.contact-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
  opacity: 0.3;
}

.contact-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.contact-content p {
  font-size: 1.1rem;
  color: #374151;
  margin-bottom: 2rem;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
}

.contact-links {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #1f2937;
  font-weight: 500;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(10px);
}

.contact-link:hover {
  transform: translateY(-3px) scale(1.05);
  background: rgba(255, 255, 255, 1);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 255, 255, 0.8);
}

/* Footer */
.footer {
  background: var(--text-color);
  color: white;
  text-align: center;
  padding: 2rem 0;
}

/* Responsive */
@media (max-width: 768px) {
  .nav {
    flex-direction: column;
    gap: 1rem;
  }

  .nav-links {
    gap: 1rem;
  }

  .profil-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  .profile-img {
    width: 200px;
    height: 200px;
  }

  .profil-title {
    font-size: 2rem;
  }

  .realisations-grid {
    grid-template-columns: 1fr;
  }

  .contact-links {
    flex-direction: column;
    align-items: center;
  }
}
</style>
