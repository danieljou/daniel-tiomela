import { Github, Linkedin, Mail, MapPin, Award, TrendingUp, Users, Rocket, Download, ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { icon: Award, value: '5+', label: 'Projets majeurs' },
  { icon: TrendingUp, value: '3 ans', label: 'Expérience' },
  { icon: Users, value: '10+', label: 'Clients satisfaits' },
  { icon: Rocket, value: '15+', label: 'Technologies maîtrisées' },
];

const highlights = [
  'Lead Technique sur des projets gouvernementaux',
  'Expert en systèmes d\'information géographique',
  'Architecte de solutions SaaS multi-tenant',
  'Spécialiste DevOps et automatisation',
];

export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-400/10 via-transparent to-transparent w-full h-full"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/5 via-transparent to-transparent w-full h-full"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJoc2xhKDIxMCwgMjAlLCAxOCUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50"></div>
        </div>
        <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-gradient-to-tr from-cyan-500/5 to-transparent rounded-full mix-blend-soft-light blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/4 w-full h-full bg-gradient-to-tl from-blue-500/5 to-transparent rounded-full mix-blend-soft-light blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="relative z-10 text-center mb-16">
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="mb-12 flex flex-col items-center"
          >
            <motion.div 
              className="relative group"
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.div 
                className="absolute -inset-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 rounded-full blur-lg opacity-70 group-hover:opacity-90 transition-all duration-700 group-hover:duration-300"
                animate={{
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
              />
              <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-white text-7xl font-bold shadow-2xl shadow-cyan-500/30 backdrop-blur-sm">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-100">TJ</span>
              </div>
              <motion.div 
                className="absolute -z-10 -inset-4 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  repeatType: 'loop',
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative inline-block"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-blue-200">
                TIOMELA JOU Daniel
              </span>
            </motion.h1>
            <motion.div 
              className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative"
          >
            <motion.div 
              className="absolute -left-6 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cyan-400/30"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'loop',
              }}
            />
            <h2 className="text-3xl md:text-4xl mb-4 font-semibold">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                Développeur Full Stack Senior
              </span>
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xl">
              {['Python', 'React', 'Next.js', 'DevOps'].map((tech, index) => (
                <motion.span 
                  key={tech}
                  className="px-4 py-1.5 rounded-full bg-slate-800/50 backdrop-blur-sm text-gray-300 font-medium border border-slate-700 hover:border-cyan-400/50 transition-all"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: 0.5 + (index * 0.1),
                    type: 'spring',
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -2,
                    boxShadow: '0 10px 25px -5px rgba(34, 211, 238, 0.1), 0 8px 10px -6px rgba(34, 211, 238, 0.1)'
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-3 text-gray-300 mb-8 mt-6"
          >
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full border border-slate-700 hover:border-cyan-400/50 transition-all"
              whileHover={{ scale: 1.03 }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
              >
                <MapPin size={18} className="text-cyan-400" />
              </motion.div>
              <span className="text-sm font-medium">Cameroun</span>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-cyan-500/20 text-cyan-400 font-medium"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 0 15px rgba(34, 211, 238, 0.2)'
              }}
            >
              <motion.div
                animate={{
                  x: [0, 3, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              >
                <Rocket size={16} className="text-cyan-400" />
              </motion.div>
              <span className="text-sm">Disponible pour missions</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <p className="text-lg text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed">
                <span className="relative inline-block">
                  <span className="relative z-10">
                    <span className="text-cyan-300 font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-cyan-500">
                      Ingénieur des Systèmes d'Information
                    </span>
                  </span>
                  <span className="absolute -bottom-1 left-0 w-full h-1 bg-cyan-400/30 rounded-full"></span>
                </span>{' '}
                passionné par la création de solutions technologiques innovantes.
                Avec{' '}
                <span className="relative">
                  <span className="relative z-10 text-cyan-300 font-semibold">3 ans d'expérience</span>
                  <span className="absolute -bottom-0.5 left-0 w-full h-1.5 bg-blue-500/20 rounded-full"></span>
                </span>, je transforme des besoins complexes en applications performantes,
                scalables et sécurisées.
              </p>
              <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                Spécialisé dans les architectures modernes, les <span className="text-cyan-300 font-medium">SIG</span> et les solutions <span className="text-blue-300 font-medium">SaaS</span> pour organisations gouvernementales et entreprises.
              </p>

              {/* Bannière CTA */}
              <motion.div 
                className="relative max-w-3xl mx-auto p-6 md:p-8 rounded-2xl bg-gradient-to-r from-slate-800/50 to-slate-800/30 border border-slate-700/50 backdrop-blur-sm overflow-hidden mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                {/* Effet de fond */}
                <div className="absolute -top-1/2 -right-1/4 w-[150%] h-[200%] bg-gradient-to-br from-cyan-500/5 to-transparent rounded-full -z-10"></div>
                <div className="absolute -bottom-1/2 -left-1/4 w-[150%] h-[200%] bg-gradient-to-tr from-blue-500/5 to-transparent rounded-full -z-10"></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Prêt à concrétiser votre projet ?</h3>
                  <p className="text-gray-300 mb-6 max-w-2xl">
                    Discutons de la manière dont je peux vous aider à transformer vos idées en solutions technologiques performantes.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.a
                      href="#contact"
                      className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                      whileHover={{ 
                        scale: 1.03,
                        boxShadow: '0 10px 25px -5px rgba(34, 211, 238, 0.3), 0 8px 10px -6px rgba(34, 211, 238, 0.3)'
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Me contacter</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                    
                    <motion.a
                      href="#projects"
                      className="px-8 py-4 bg-slate-700/50 hover:bg-slate-600/50 text-white font-medium rounded-xl border border-slate-600 hover:border-cyan-400/50 transition-all duration-300 flex items-center justify-center gap-2 group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Voir mes projets</span>
                      <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-cyan-500/5 rounded-full mix-blend-color blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/5 rounded-full mix-blend-color blur-3xl"></div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-slate-700"
          >
            <h3 className="text-xl font-bold text-white mb-6">Points forts</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3 text-left">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-300">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-400/50 transition-all hover:transform hover:scale-105"
                >
                  <Icon className="text-cyan-400 mb-3 mx-auto" size={32} />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4 justify-center mb-8"
          >
            <a
              href="https://github.com/danieljou"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all hover:transform hover:scale-105 border border-slate-700 hover:border-cyan-400/50"
            >
              <Github size={22} />
              <span className="font-medium">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/daniel-tiomela-jou-40250b279"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl transition-all hover:transform hover:scale-105 shadow-lg shadow-cyan-500/50"
            >
              <Linkedin size={22} />
              <span className="font-medium">LinkedIn</span>
            </a>
            <a
              href="mailto:danieltiomelajou@gmail.com"
              className="flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all hover:transform hover:scale-105 border border-slate-700 hover:border-cyan-400/50"
            >
              <Mail size={22} />
              <span className="font-medium">Me contacter</span>
            </a>
            {/* <button className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl transition-all hover:transform hover:scale-105 shadow-lg shadow-emerald-500/50">
              <Download size={22} />
              <span className="font-medium">Télécharger CV</span>
            </button> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className="flex flex-col items-center gap-2 text-gray-500 mt-12"
          >
            <span className="text-sm">Découvrir mon parcours</span>
            <ArrowDown size={24} className="animate-bounce" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
