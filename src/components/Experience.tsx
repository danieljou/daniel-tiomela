import { Calendar, MapPin, Briefcase, CheckCircle2, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    company: 'CUD-SIG / IDG',
    role: 'Lead Technique',
    period: 'Avril 2025 – Juillet 2025',
    duration: '4 mois',
    location: 'Douala, Cameroun',
    type: 'Mission gouvernementale',
    description: 'Direction technique d\'un projet stratégique de transformation numérique pour la Communauté Urbaine de Douala. Conception et développement d\'un système d\'information géographique (SIG) complet avec infrastructure de données géographiques (IDG) pour la gestion urbaine.',
    context: 'Projet d\'envergure nationale visant à moderniser la gestion des infrastructures urbaines de la deuxième plus grande ville du Cameroun.',
    stack: ['Next.js', 'Django REST Framework', 'PostgreSQL', 'PostGIS', 'Geoserver', 'Docker', 'GitLab CI/CD', 'Nginx'],
    achievements: [
      'Architecture full-stack complète avec séparation frontend/backend et APIs RESTful',
      'Développement de 4 modules métier : urbanisme, voirie, éclairage public, et sanitaire',
      'Mise en place d\'une infrastructure de données géographiques (IDG) avec Geoserver',
      'Intégration de PostGIS pour la gestion avancée de données géospatiales',
      'Déploiement avec Docker et pipeline CI/CD automatisé sur GitLab',
      'Formation complète des équipes utilisateurs et documentation technique',
      'Optimisation des performances pour gérer des milliers d\'entités géographiques',
    ],
    impact: 'Solution déployée auprès de 50+ utilisateurs, gestion de plus de 10,000 entités géographiques',
  },
  {
    id: 2,
    company: 'CUY SREC',
    role: 'Lead Technique',
    period: 'Novembre 2024 – Avril 2025',
    duration: '6 mois',
    location: 'Yaoundé, Cameroun',
    type: 'Mission gouvernementale',
    description: 'Pilotage du développement d\'une application stratégique de gestion et de suivi des recettes pour la Communauté Urbaine de Yaoundé. Solution complète de gestion financière avec modules de reporting avancés et analytics en temps réel.',
    context: 'Modernisation du système de collecte et de suivi des recettes municipales pour améliorer la transparence et l\'efficacité administrative.',
    stack: ['Next.js', 'Django REST Framework', 'PostgreSQL', 'Docker', 'Redis', 'Celery', 'Chart.js'],
    achievements: [
      'Conception et modélisation complète de la base de données avec relations complexes',
      'Développement de modules : gestion des recettes, paiements, reporting et analytics',
      'Implémentation d\'un système de tableau de bord avec visualisations interactives',
      'Architecture multi-tenant pour gestion de multiples départements',
      'Mise en place de tâches asynchrones avec Celery pour les traitements lourds',
      'Système de notifications et alertes en temps réel',
      'Déploiement en production avec haute disponibilité',
    ],
    impact: 'Traitement de milliers de transactions mensuelles, augmentation de 40% de l\'efficacité de collecte',
  },
  {
    id: 3,
    company: 'PAGIRN PPTIC',
    role: 'Développeur Full Stack',
    period: 'Juillet 2024 – Novembre 2024',
    duration: '5 mois',
    location: 'Afrique Centrale',
    type: 'Projet international',
    description: 'Développement d\'une plateforme interactive pour l\'Observatoire du Numérique en Afrique Centrale. Système de collecte, analyse et visualisation de données sur la transformation numérique régionale.',
    context: 'Initiative régionale pour le suivi des indicateurs de développement numérique en Afrique Centrale.',
    stack: ['React', 'Django REST Framework', 'PostgreSQL', 'Docker', 'D3.js', 'Pandas'],
    achievements: [
      'Développement de modules statistiques avancés avec visualisations D3.js',
      'Création d\'APIs RESTful optimisées pour l\'export de données',
      'Implémentation de filtres dynamiques et recherche avancée',
      'Optimisation des performances avec mise en cache stratégique',
      'Renforcement de la sécurité avec authentification JWT et permissions granulaires',
      'Documentation complète de l\'API et support utilisateurs',
      'Traitement et analyse de datasets complexes avec Pandas',
    ],
    impact: 'Plateforme utilisée par des décideurs de 6 pays d\'Afrique Centrale',
  },
  {
    id: 4,
    company: 'GIZ ODN6',
    role: 'Développeur Web',
    period: 'Mai 2024 – Juillet 2024',
    duration: '3 mois',
    location: 'Bénin',
    type: 'Coopération internationale',
    description: 'Contribution au développement de l\'Observatoire du Numérique pour le Bénin. Création de dashboards de données et APIs pour le suivi des indicateurs numériques nationaux.',
    context: 'Projet de la GIZ (Coopération allemande) pour accompagner la transformation numérique du Bénin.',
    stack: ['Angular', 'Django REST Framework', 'PostgreSQL', 'Docker', 'Plotly'],
    achievements: [
      'Développement de dashboards interactifs avec Angular et Plotly',
      'Création d\'APIs RESTful documentées avec Swagger',
      'Implémentation de tests unitaires et d\'intégration',
      'Migration et import de données historiques',
      'Documentation technique complète en français et anglais',
      'Formation des équipes locales à la maintenance',
    ],
    impact: 'Outil de pilotage stratégique pour les politiques numériques nationales',
  },
  {
    id: 5,
    company: 'CYCLEIS',
    role: 'Développeur Full Stack',
    period: 'Novembre 2023 – Mai 2024',
    duration: '7 mois',
    location: 'Cameroun',
    type: 'Sécurité et authentification',
    description: 'Développement d\'une plateforme d\'authentification des parchemins officiels de l\'État du Cameroun. Système sécurisé de vérification et de gestion des documents officiels avec blockchain pour l\'intégrité.',
    context: 'Solution anti-fraude pour sécuriser l\'émission et la vérification des diplômes et documents officiels.',
    stack: ['Django', 'HTMX', 'JavaScript', 'PostgreSQL', 'HTML/CSS', 'QR Code'],
    achievements: [
      'Architecture complète du système d\'authentification sécurisé',
      'Intégration HTMX pour une expérience utilisateur fluide sans SPA',
      'Génération et vérification de QR codes pour documents officiels',
      'Système de permissions et rôles multi-niveaux',
      'Interface d\'administration avancée pour gestion des documents',
      'Formation complète des agents gouvernementaux',
      'Déploiement avec protocoles de sécurité renforcés',
    ],
    impact: 'Sécurisation de milliers de documents officiels, réduction drastique de la fraude documentaire',
  },
];

export default function Experience() {
  return (
    <section className="min-h-screen px-4 py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Expériences Professionnelles
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Plus de 3 ans à concevoir et développer des solutions innovantes pour des organisations gouvernementales et internationales
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="absolute left-6 top-8 w-5 h-5 bg-cyan-400 rounded-full border-4 border-slate-900 hidden md:block" />

                <div className="md:ml-20 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-cyan-400/50 transition-all">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-3xl font-bold text-cyan-400">
                          {exp.company}
                        </h3>
                        <span className="px-3 py-1 bg-cyan-400/10 text-cyan-400 rounded-full text-xs font-semibold">
                          {exp.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-white mb-3">
                        <Briefcase size={18} className="text-cyan-400" />
                        <span className="font-semibold text-lg">{exp.role}</span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar size={16} className="text-cyan-400" />
                        <span>{exp.period}</span>
                        <span className="px-2 py-0.5 bg-slate-700 rounded text-xs">
                          {exp.duration}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <MapPin size={16} className="text-cyan-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-gray-300 text-lg leading-relaxed mb-3">
                        {exp.description}
                      </p>
                      <div className="bg-slate-700/30 border-l-4 border-cyan-400 p-4 rounded">
                        <p className="text-sm text-gray-400 italic">
                          <span className="font-semibold text-cyan-400">Contexte : </span>
                          {exp.context}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-gray-400 uppercase mb-3 flex items-center gap-2">
                      <TrendingUp size={16} className="text-cyan-400" />
                      Stack Technique
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((tech, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-slate-700 text-cyan-400 rounded-lg text-sm font-medium hover:bg-slate-600 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-gray-400 uppercase mb-3 flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-cyan-400" />
                      Réalisations Clés
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, index) => (
                        <li key={index} className="text-gray-300 flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-r from-cyan-400/10 to-blue-500/10 border border-cyan-400/30 rounded-lg p-4">
                    <p className="text-sm text-gray-300">
                      <span className="font-bold text-cyan-400">Impact : </span>
                      {exp.impact}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
