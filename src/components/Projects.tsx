import { ExternalLink, Code, Users, TrendingUp, Database, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'CUD-SIG / IDG',
    category: 'Système d\'Information Géographique',
    tagline: 'Transformation numérique de la gestion urbaine',
    websiteLinks: [
      { name: 'CUD-SIG', url: 'https://cud-sig.afreetech.net' },
      { name: 'CUD-IDG', url: 'https://cud.idg.afreetech.net' }
    ],
    description: 'Système complet de gestion géographique pour la Communauté Urbaine de Douala. Solution intégrée combinant un SIG et une infrastructure de données géographiques (IDG) pour moderniser la gestion des infrastructures urbaines.',
    image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stack: ['Next.js', 'Django REST', 'PostgreSQL/PostGIS', 'Geoserver', 'Docker', 'GitLab CI/CD'],
    features: [
      'Cartographie interactive avec couches géospatiales',
      '4 modules métier : urbanisme, voirie, éclairage, sanitaire',
      'Infrastructure de données géographiques (IDG)',
      'Déploiement CI/CD automatisé',
      'Formation de 50+ utilisateurs',
      'Gestion de 10,000+ entités géographiques',
    ],
    highlights: {
      users: '50+',
      entities: '10,000+',
      modules: '4',
    },
    challenge: 'Moderniser la gestion des infrastructures d\'une métropole avec des données géospatiales complexes',
    solution: 'Architecture full-stack avec PostGIS pour données géospatiales et Geoserver pour publication de couches cartographiques',
  },
  {
    id: 2,
    title: 'CUY SREC',
    category: 'Gestion Financière',
    tagline: 'Digitalisation des recettes municipales',
    websiteLinks: [
      { name: 'SREC', url: 'https://srec.afreetech.net' }
    ],
    description: 'Application stratégique de gestion et suivi des recettes pour la Communauté Urbaine de Yaoundé. Solution complète avec reporting avancé et analytics en temps réel pour améliorer la transparence administrative.',
    image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stack: ['Next.js', 'Django REST', 'PostgreSQL', 'Docker', 'Redis', 'Celery', 'Chart.js'],
    features: [
      'Tableau de bord analytique avec visualisations',
      'Gestion des recettes et paiements',
      'Reporting en temps réel',
      'Architecture multi-tenant',
      'Tâches asynchrones avec Celery',
      'Système de notifications',
    ],
    highlights: {
      transactions: '1000+/mois',
      efficiency: '+40%',
      departments: '10+',
    },
    challenge: 'Moderniser la collecte des recettes municipales et améliorer l\'efficacité administrative',
    solution: 'Architecture SaaS multi-tenant avec analytics en temps réel et système de reporting automatisé',
  },
  {
    id: 3,
    title: 'PAGIRN PPTIC',
    category: 'Observatoire du Numérique',
    tagline: 'Données pour la transformation numérique',
    websiteLinks: [
      { name: 'PAGIRN-PPTIC', url: 'https://pagirn-pptic.afreetech.net' }
    ],
    description: 'Plateforme interactive de l\'Observatoire du Numérique pour l\'Afrique Centrale. Système complet de collecte, analyse et visualisation de données sur la transformation numérique régionale.',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stack: ['React', 'Django REST', 'PostgreSQL', 'Docker', 'D3.js', 'Pandas'],
    features: [
      'Visualisations de données avec D3.js',
      'Modules statistiques avancés',
      'API RESTful optimisée',
      'Filtres dynamiques et recherche avancée',
      'Export de données en multiples formats',
      'Documentation API complète',
    ],
    highlights: {
      countries: '6',
      indicators: '100+',
      datasets: '50+',
    },
    challenge: 'Centraliser et visualiser les indicateurs numériques de 6 pays d\'Afrique Centrale',
    solution: 'Plateforme d\'analytics avec visualisations interactives et API publique pour partage de données',
  },
  {
    id: 4,
    title: 'GIZ ODN',
    category: 'Observatoire National',
    tagline: 'Pilotage des politiques numériques',
    websiteLinks: [],
    description: 'Observatoire du Numérique pour le Bénin en partenariat avec la GIZ. Dashboard de données et APIs pour le suivi des indicateurs numériques nationaux et aide à la décision stratégique.',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stack: ['Angular', 'Django REST', 'PostgreSQL', 'Docker', 'Plotly', 'Swagger'],
    features: [
      'Dashboards interactifs Angular',
      'API RESTful documentée avec Swagger',
      'Tests unitaires et d\'intégration',
      'Import de données historiques',
      'Documentation bilingue (FR/EN)',
      'Formation des équipes locales',
    ],
    highlights: {
      indicators: '50+',
      reports: '20+',
      stakeholders: '30+',
    },
    challenge: 'Créer un outil de pilotage pour accompagner la transformation numérique nationale',
    solution: 'Dashboard de business intelligence avec APIs documentées et import automatisé de données',
  },
  {
    id: 5,
    title: 'CYCLEIS',
    category: 'Authentification Officielle',
    tagline: 'Sécurisation des documents officiels',
    websiteLinks: [],
    description: 'Plateforme d\'authentification des parchemins officiels de l\'État du Cameroun. Système sécurisé de vérification et gestion des documents avec QR codes pour lutter contre la fraude documentaire.',
    image: 'https://images.pexels.com/photos/8112178/pexels-photo-8112178.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stack: ['Django', 'HTMX', 'JavaScript', 'PostgreSQL', 'QR Code'],
    features: [
      'Authentification sécurisée multi-niveaux',
      'Génération et vérification QR codes',
      'Interface réactive avec HTMX',
      'Système de permissions granulaires',
      'Interface d\'administration avancée',
      'Formation des agents gouvernementaux',
    ],
    highlights: {
      documents: '5000+',
      fraud: '-90%',
      agents: '100+',
    },
    challenge: 'Sécuriser l\'émission et la vérification des diplômes et documents officiels',
    solution: 'Système d\'authentification avec QR codes uniques et vérification instantanée en ligne',
  },
  {
    id: 6,
    title: 'SaaS Multi-tenant',
    category: 'Architecture SaaS',
    tagline: 'Solutions évolutives pour entreprises',
    websiteLinks: [],
    description: 'Conception d\'architectures SaaS multi-tenant pour diverses applications d\'entreprise. Isolation des données, gestion des organisations, et scalabilité horizontale.',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
    stack: ['Next.js', 'Django REST', 'PostgreSQL', 'Docker', 'Redis'],
    features: [
      'Isolation stricte des données par tenant',
      'Gestion des organisations et rôles',
      'Facturation et abonnements',
      'Scalabilité horizontale',
      'API multi-tenant',
      'Dashboard d\'administration',
    ],
    highlights: {
      tenants: '50+',
      uptime: '99.9%',
      scalability: '1000+',
    },
    challenge: 'Créer des applications SaaS scalables avec isolation parfaite des données clients',
    solution: 'Architecture multi-tenant avec PostgreSQL schemas et système de routing intelligent',
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  return (
    <section className="min-h-screen px-4 py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Projets Réalisés
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Solutions innovantes développées pour des organisations gouvernementales, internationales et entreprises
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedProject(project.id)}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="px-3 py-1.5 bg-cyan-400/20 backdrop-blur-md text-cyan-400 rounded-full text-xs font-semibold border border-cyan-400/30">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-cyan-400 text-sm font-semibold mb-3">
                  {project.tagline}
                </p>
                {project.websiteLinks && project.websiteLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.websiteLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700/50 hover:bg-slate-600/50 text-cyan-400 rounded-md text-xs font-medium transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={12} />
                        {link.name}
                      </a>
                    ))}
                  </div>
                )}
                <p className="text-gray-400 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 bg-slate-700/50 text-cyan-400 rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-2.5 py-1 bg-slate-700/50 text-gray-400 rounded-md text-xs">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4 pt-4 border-t border-slate-700">
                  {Object.entries(project.highlights).slice(0, 3).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-cyan-400 font-bold text-lg">{value}</div>
                      <div className="text-gray-500 text-xs capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg text-sm font-medium transition-all">
                    <ExternalLink size={16} />
                    Détails
                  </button>
                  <button className="px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                    <Code size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-slate-900/95 backdrop-blur-sm z-50 overflow-y-auto p-4"
            onClick={() => setSelectedProject(null)}
          >
            <div className="max-w-4xl mx-auto my-8" onClick={(e) => e.stopPropagation()}>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden"
              >
                {projects.map((project) => {
                  if (project.id !== selectedProject) return null;

                  return (
                    <div key={project.id}>
                      <div className="relative h-64">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="absolute top-4 right-4 p-2 bg-slate-900/80 hover:bg-slate-800 text-white rounded-lg transition-colors"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="p-8">
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                          <span className="px-3 py-1 bg-cyan-400/10 text-cyan-400 rounded-full text-xs font-semibold">
                            {project.category}
                          </span>
                        </div>
                        <p className="text-cyan-400 font-semibold mb-4">{project.tagline}</p>
                        <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                          <div className="bg-slate-700/30 rounded-xl p-4 border border-slate-600">
                            <h4 className="text-sm font-bold text-cyan-400 uppercase mb-2 flex items-center gap-2">
                              <Database size={16} />
                              Défi
                            </h4>
                            <p className="text-gray-300 text-sm">{project.challenge}</p>
                          </div>
                          <div className="bg-slate-700/30 rounded-xl p-4 border border-slate-600">
                            <h4 className="text-sm font-bold text-emerald-400 uppercase mb-2 flex items-center gap-2">
                              <Layers size={16} />
                              Solution
                            </h4>
                            <p className="text-gray-300 text-sm">{project.solution}</p>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h4 className="text-sm font-bold text-gray-400 uppercase mb-3 flex items-center gap-2">
                            <Code size={16} className="text-cyan-400" />
                            Stack Technique Complète
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech, index) => (
                              <span
                                key={index}
                                className="px-4 py-2 bg-slate-700 text-cyan-400 rounded-lg text-sm font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mb-6">
                          <h4 className="text-sm font-bold text-gray-400 uppercase mb-3 flex items-center gap-2">
                            <TrendingUp size={16} className="text-cyan-400" />
                            Fonctionnalités Clés
                          </h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            {project.features.map((feature, index) => (
                              <div
                                key={index}
                                className="flex items-start gap-2 text-gray-300 text-sm"
                              >
                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-xl p-6 border border-cyan-400/30">
                          <h4 className="text-sm font-bold text-cyan-400 uppercase mb-4 flex items-center gap-2">
                            <Users size={16} />
                            Impacts Mesurables
                          </h4>
                          <div className="grid grid-cols-3 gap-4">
                            {Object.entries(project.highlights).map(([key, value]) => (
                              <div key={key} className="text-center">
                                <div className="text-2xl font-bold text-white mb-1">{value}</div>
                                <div className="text-gray-400 text-xs capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
