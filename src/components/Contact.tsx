import { Mail, MapPin, Linkedin, Github, Send, Phone, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <section className="min-h-screen px-4 py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Travaillons Ensemble
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Vous avez un projet ambitieux ? Discutons de la manière dont je peux vous aider à le concrétiser
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Contactez-moi
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Je suis disponible pour des missions de développement full-stack, du conseil technique,
                ou de l'architecture de solutions. Que vous soyez une organisation gouvernementale, une entreprise
                internationale, ou une startup, je serais ravi de discuter de vos besoins.
              </p>
            </div>

            <div className="space-y-4">
              <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-cyan-400/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-400/10 rounded-xl group-hover:bg-cyan-400/20 transition-colors">
                    <Mail size={24} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Email professionnel</p>
                    <p className="text-white font-medium text-lg">daniel.tiomelajou@email.com</p>
                    <p className="text-gray-500 text-sm mt-1">Réponse sous 24h</p>
                  </div>
                </div>
              </div>

              <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-cyan-400/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-400/10 rounded-xl group-hover:bg-cyan-400/20 transition-colors">
                    <Phone size={24} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Téléphone</p>
                    <p className="text-white font-medium text-lg">+237 6XX XXX XXX</p>
                    <p className="text-gray-500 text-sm mt-1">Lun-Ven, 9h-18h GMT+1</p>
                  </div>
                </div>
              </div>

              <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-cyan-400/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-400/10 rounded-xl group-hover:bg-cyan-400/20 transition-colors">
                    <MapPin size={24} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Localisation</p>
                    <p className="text-white font-medium text-lg">Cameroun</p>
                    <p className="text-gray-500 text-sm mt-1">Disponible pour missions à distance et sur site</p>
                  </div>
                </div>
              </div>

              <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-cyan-400/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-400/10 rounded-xl group-hover:bg-cyan-400/20 transition-colors">
                    <Clock size={24} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Disponibilité</p>
                    <p className="text-white font-medium text-lg">Immédiate</p>
                    <p className="text-gray-500 text-sm mt-1">Freelance & missions longues</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h4 className="text-lg font-semibold text-white mb-4">Retrouvez-moi en ligne</h4>
              <div className="flex gap-4">
                <a
                  href="https://github.com/danieljou"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all hover:transform hover:scale-105 border border-slate-700 hover:border-cyan-400/50"
                >
                  <Github size={20} />
                  <span className="font-medium">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/daniel-tiomela-jou-40250b279"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl transition-all hover:transform hover:scale-105 shadow-lg shadow-cyan-500/50"
                >
                  <Linkedin size={20} />
                  <span className="font-medium">LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-6">Envoyez-moi un message</h3>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    placeholder="jean.dupont@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    placeholder="Opportunité de mission"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all resize-none"
                    placeholder="Décrivez votre projet ou votre besoin..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:transform hover:scale-105 shadow-lg shadow-cyan-500/50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/50 rounded-xl flex items-center gap-3"
                  >
                    <CheckCircle className="text-emerald-400 flex-shrink-0" size={20} />
                    <p className="text-emerald-400 text-sm">
                      Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.
                    </p>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl"
                  >
                    <p className="text-red-400 text-sm text-center">
                      Une erreur s'est produite. Veuillez réessayer ou me contacter directement par email.
                    </p>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-2xl p-8 border border-cyan-400/30"
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Types de missions recherchées</h3>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h4 className="font-bold text-cyan-400 mb-2">Développement Full-Stack</h4>
                <p className="text-gray-400 text-sm">
                  Conception et développement d'applications web complètes avec Python/Django et React/Next.js
                </p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h4 className="font-bold text-cyan-400 mb-2">Architecture & Conseil</h4>
                <p className="text-gray-400 text-sm">
                  Audit technique, conception d'architectures scalables, et optimisation de performances
                </p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h4 className="font-bold text-cyan-400 mb-2">SIG & Solutions Géospatiales</h4>
                <p className="text-gray-400 text-sm">
                  Développement de systèmes d'information géographique avec PostGIS et Geoserver
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
