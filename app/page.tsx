'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              Your brain isn't{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                broken
              </span>
              .<br />
              It's overloaded.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
          >
            You don't need more notes. You need a{' '}
            <span className="text-white font-semibold">smarter memory</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          >
            <button className="group relative px-10 py-5 text-lg font-semibold rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:scale-105">
              Join the Waitlist
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></span>
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-gray-400 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-8">
              The{' '}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Attention Recession
              </span>
            </h2>
            <p className="text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              We consume more content than ever. Yet we remember almost none of it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stat: '34 GB',
                label: 'of information consumed daily',
                gradient: 'from-cyan-400 to-blue-500',
              },
              {
                stat: '< 1%',
                label: 'retention rate after 48 hours',
                gradient: 'from-orange-400 to-red-500',
              },
              {
                stat: '2.5 hours',
                label: 'spent searching for lost information',
                gradient: 'from-purple-400 to-pink-500',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-800 hover:border-gray-700 transition-all duration-300"
              >
                <div
                  className={`text-6xl font-bold mb-4 bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                >
                  {item.stat}
                </div>
                <div className="text-gray-400 text-lg">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-8">
              Remember{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Everything
              </span>
              .<br />
              Search{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Nothing
              </span>
              .
            </h2>
            <p className="text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Your second brain that captures, understands, and resurfaces insights exactly when you need them.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: '🎥',
                title: 'Capture Everything',
                description:
                  'Videos, podcasts, articles, tweets, conversations. Every piece of content automatically processed and understood.',
              },
              {
                icon: '🧠',
                title: 'Zero Effort Retention',
                description:
                  'No tagging. No organizing. No manual note-taking. The system learns what matters to you.',
              },
              {
                icon: '✨',
                title: 'Contextual Resurfacing',
                description:
                  'Insights appear exactly when relevant. Writing an email? Past conversations surface. In a meeting? Related notes emerge.',
              },
              {
                icon: '🔮',
                title: 'Predictive Intelligence',
                description:
                  'Anticipates what you need before you search. Your knowledge graph evolves with you.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="relative p-10 rounded-3xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-800 hover:border-indigo-800/50 transition-all duration-300 group"
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold text-center mb-20"
          >
            Your Knowledge,{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Amplified
            </span>
          </motion.h2>

          <div className="space-y-20">
            {[
              {
                step: '01',
                title: 'Passive Collection',
                description:
                  'Browse, watch, listen like you always do. Our system runs in the background, capturing and processing everything.',
              },
              {
                step: '02',
                title: 'Intelligent Understanding',
                description:
                  'AI extracts key insights, connects ideas across sources, and builds your personal knowledge graph.',
              },
              {
                step: '03',
                title: 'Effortless Recall',
                description:
                  'No searching required. Relevant insights surface automatically in your workflow, exactly when you need them.',
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex items-start gap-8"
              >
                <div className="text-7xl font-bold bg-gradient-to-br from-gray-700 to-gray-900 bg-clip-text text-transparent flex-shrink-0">
                  {step.step}
                </div>
                <div className="flex-1 pt-4">
                  <h3 className="text-4xl font-bold mb-4">{step.title}</h3>
                  <p className="text-xl text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-12 leading-tight">
              We believe knowledge should be{' '}
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                effortless
              </span>
            </h2>
            <div className="space-y-8 text-xl md:text-2xl text-gray-300 leading-relaxed">
              <p>
                Every article you've read. Every video you've watched. Every conversation you've had.
              </p>
              <p className="text-2xl md:text-3xl font-semibold text-white">
                What if none of it was ever lost?
              </p>
              <p>
                The average person forgets 70% of new information within 24 hours. Not because we're flawed—but
                because our tools are.
              </p>
              <p className="text-gray-400 italic">
                We're done with folders. Done with tags. Done with searching through notes we took months ago.
              </p>
              <p className="text-2xl md:text-3xl font-bold text-white mt-12">
                The future of knowledge isn't stored.
                <br />
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  It's alive.
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative p-16 rounded-3xl bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border border-indigo-800/50 backdrop-blur-xl"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              End the
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Attention Recession
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Join the waitlist and be among the first to experience a mind that never forgets.
            </p>
            <button className="group relative px-12 py-6 text-xl font-semibold rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:scale-105">
              Request Early Access
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-6 border-t border-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                The Attention Recession
              </div>
              <div className="text-gray-500">Remember everything. Search nothing.</div>
            </div>
            <div className="flex gap-8 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
          <div className="text-center text-gray-600 mt-12 text-sm">
            © 2025 The Attention Recession. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
