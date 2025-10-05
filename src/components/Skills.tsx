import { Code, Database, Server, Cloud, Wrench, Target, Zap, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    title: 'Langages de programmation',
    icon: Code,
    color: 'from-cyan-400 to-blue-500',
    skills: [
      { name: 'Python', level: 95, years: '3 ans' },
      { name: 'TypeScript', level: 90, years: '2.5 ans' },
      { name: 'JavaScript', level: 90, years: '3 ans' },
      { name: 'SQL', level: 85, years: '3 ans' },
      { name: 'HTML/CSS', level: 90, years: '3 ans' },
    ],
  },
  {
    title: 'Frameworks & Bibliothèques',
    icon: Server,
    color: 'from-emerald-400 to-teal-500',
    skills: [
      { name: 'Django / Django REST Framework', level: 95, years: '3 ans' },
      { name: 'React', level: 90, years: '2.5 ans' },
      { name: 'Next.js', level: 90, years: '2 ans' },
      { name: 'Angular', level: 75, years: '1 an' },
      { name: 'HTMX', level: 80, years: '1.5 an' },
      { name: 'Tailwind CSS', level: 90, years: '2 ans' },
    ],
  },
  {
    title: 'Bases de données',
    icon: Database,
    color: 'from-violet-400 to-purple-500',
    skills: [
      { name: 'PostgreSQL / PostGIS', level: 90, years: '3 ans' },
      { name: 'MySQL', level: 80, years: '2 ans' },
      { name: 'Redis', level: 75, years: '1.5 an' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: Cloud,
    color: 'from-orange-400 to-red-500',
    skills: [
      { name: 'Docker / Docker Compose', level: 85, years: '2.5 ans' },
      { name: 'GitLab CI/CD', level: 80, years: '2 ans' },
      { name: 'Nginx', level: 75, years: '2 ans' },
      { name: 'DigitalOcean', level: 80, years: '2 ans' },
      { name: 'AWS (EC2, S3)', level: 70, years: '1 an' },
      { name: 'Vercel', level: 85, years: '1.5 an' },
    ],
  },
  {
    title: 'Outils & Technologies',
    icon: Wrench,
    color: 'from-pink-400 to-rose-500',
    skills: [
      { name: 'Git / GitHub / GitLab', level: 90, years: '3 ans' },
      { name: 'Linux (Ubuntu, Debian)', level: 85, years: '3 ans' },
      { name: 'Geoserver', level: 80, years: '1.5 an' },
      { name: 'Celery', level: 75, years: '1.5 an' },
    ],
  },
  {
    title: 'SIG & Cartographie',
    icon: Target,
    color: 'from-blue-400 to-indigo-500',
    skills: [
      { name: 'PostGIS', level: 90, years: '2 ans' },
      { name: 'Geoserver', level: 80, years: '1.5 an' },
      { name: 'Leaflet / OpenLayers', level: 75, years: '1.5 an' },
    ],
  },
];

const specializations = [
  {
    icon: Target,
    title: 'Systèmes d\'information géographique (SIG)',
    description: 'Conception et développement de solutions SIG complètes avec PostGIS, Geoserver, et cartographie interactive.',
  },
  {
    icon: Server,
    title: 'Architectures SaaS et multi-tenant',
    description: 'Conception d\'applications SaaS scalables avec isolation des données et gestion multi-organisations.',
  },
  {
    icon: Zap,
    title: 'Automatisation CI/CD et DevOps',
    description: 'Mise en place de pipelines CI/CD, containerisation Docker, et déploiement automatisé.',
  },
  {
    icon: Shield,
    title: 'Sécurité et authentification',
    description: 'Implémentation de systèmes d\'authentification robustes, JWT, RLS, et bonnes pratiques de sécurité.',
  },
];

function SkillBar({ skill, delay }: { skill: { name: string; level: number; years: string }; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-300 font-medium">{skill.name}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">{skill.years}</span>
          <span className="text-cyan-400 text-sm font-semibold">
            {skill.level}%
          </span>
        </div>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isVisible ? `${skill.level}%` : 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2.5 rounded-full"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="min-h-screen px-4 py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Compétences Techniques
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Une expertise approfondie dans les technologies modernes du développement web full-stack
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-cyan-400/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 bg-gradient-to-br ${category.color} rounded-xl`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skillIndex}
                      skill={skill}
                      delay={skillIndex * 0.1}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Domaines de spécialisation
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {specializations.map((spec, index) => {
              const Icon = spec.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-cyan-400/50 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-cyan-400/10 rounded-xl flex-shrink-0">
                      <Icon size={28} className="text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-2">{spec.title}</h4>
                      <p className="text-gray-400 leading-relaxed">{spec.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-8 border border-cyan-400/30">
            <h3 className="text-2xl font-bold text-white mb-4">Formation</h3>
            <p className="text-cyan-400 font-semibold text-lg mb-2">
              Ingénieur des Systèmes d'Information
            </p>
            <p className="text-gray-400 text-sm">
              Formation complète en développement logiciel, architecture système, et gestion de projet
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-8 border border-emerald-400/30">
            <h3 className="text-2xl font-bold text-white mb-4">Expérience</h3>
            <p className="text-emerald-400 font-semibold text-lg mb-2">
              3 ans en production
            </p>
            <p className="text-gray-400 text-sm">
              5 projets majeurs déployés avec succès pour des organisations gouvernementales et internationales
            </p>
          </div>

          <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-2xl p-8 border border-violet-400/30">
            <h3 className="text-2xl font-bold text-white mb-4">Langues</h3>
            <div className="space-y-3">
              <div>
                <span className="text-violet-400 font-semibold">Français : </span>
                <span className="text-white">Excellent</span>
              </div>
              <div>
                <span className="text-violet-400 font-semibold">Anglais : </span>
                <span className="text-white">Moyen</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
