/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Hotel, 
  Zap, 
  MessageCircle, 
  ChevronRight, 
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Target
} from 'lucide-react';

type Course = 'Kulinari' | 'Operasi Perhotelan' | 'Elektrik';

interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    score: Course;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Apabila anda melihat sesuatu yang tidak berfungsi dengan betul, apa reaksi pertama anda?",
    options: [
      { text: "Saya fikir bagaimana untuk mencantikkannya semula", score: 'Kulinari' },
      { text: "Saya cuba membantu orang yang terkesan dengannya", score: 'Operasi Perhotelan' },
      { text: "Saya ingin tahu bagaimana ia berfungsi di bahagian dalam", score: 'Elektrik' },
    ]
  },
  {
    id: 2,
    text: "Dalam kumpulan rakan-rakan, anda biasanya dikenali sebagai:",
    options: [
      { text: "Si kreatif yang sentiasa ada idea baru", score: 'Kulinari' },
      { text: "Si peramah yang pandai menjaga suasana", score: 'Operasi Perhotelan' },
      { text: "Si praktikal yang pandai selesaikan masalah", score: 'Elektrik' },
    ]
  },
  {
    id: 3,
    text: "Apakah jenis tugasan yang paling anda gemari?",
    options: [
      { text: "Tugasan yang memerlukan ketelitian dan seni", score: 'Kulinari' },
      { text: "Tugasan yang melibatkan interaksi dengan ramai orang", score: 'Operasi Perhotelan' },
      { text: "Tugasan yang mencabar logik dan teknikal", score: 'Elektrik' },
    ]
  },
  {
    id: 4,
    text: "Bagaimana anda menghabiskan masa lapang anda?",
    options: [
      { text: "Mencipta sesuatu yang boleh dinikmati deria", score: 'Kulinari' },
      { text: "Meluangkan masa memastikan orang sekeliling gembira", score: 'Operasi Perhotelan' },
      { text: "Membongkar dan memasang semula barang di rumah", score: 'Elektrik' },
    ]
  },
  {
    id: 5,
    text: "Jika anda bekerja dalam satu pasukan, peranan manakah yang anda pilih?",
    options: [
      { text: "Bahagian penghasilan produk akhir yang berkualiti", score: 'Kulinari' },
      { text: "Bahagian perhubungan dan pengurusan pelanggan", score: 'Operasi Perhotelan' },
      { text: "Bahagian teknikal dan penyelenggaraan sistem", score: 'Elektrik' },
    ]
  }
];

const COURSE_DETAILS = {
  'Kulinari': {
    title: 'Sijil Kulinari',
    description: 'Kuasai seni memasak, persembahan makanan, dan pengurusan dapur. Sesuai untuk bakal chef dan usahawan makanan.',
    icon: <Utensils className="w-8 h-8" />,
    color: 'bg-orange-500',
    accent: 'text-orange-600',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'
  },
  'Operasi Perhotelan': {
    title: 'Sijil Operasi Perhotelan',
    description: 'Pelajari selok-belok industri hospitaliti, dari operasi kaunter hadapan hingga pengurusan layanan tetamu.',
    icon: <Hotel className="w-8 h-8" />,
    color: 'bg-blue-600',
    accent: 'text-blue-700',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
  },
  'Elektrik': {
    title: 'Sijil Pemasangan Elektrik',
    description: 'Dapatkan kemahiran teknikal dalam pendawaian elektrik, penyelenggaraan, dan troubleshooting sistem elektrik.',
    icon: <Zap className="w-8 h-8" />,
    color: 'bg-yellow-500',
    accent: 'text-yellow-600',
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800'
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function App() {
  const [step, setStep] = useState<'home' | 'quiz' | 'result'>('home');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Course, number>>({
    'Kulinari': 0,
    'Operasi Perhotelan': 0,
    'Elektrik': 0
  });
  const [result, setResult] = useState<Course | null>(null);

  const startQuiz = () => {
    setStep('quiz');
    setCurrentQuestion(0);
    setScores({ 'Kulinari': 0, 'Operasi Perhotelan': 0, 'Elektrik': 0 });
  };

  const handleAnswer = (score: Course) => {
    const newScores = { ...scores, [score]: scores[score] + 1 };
    setScores(newScores);

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const winner = (Object.keys(newScores) as Course[]).reduce((a, b) => 
        newScores[a] > newScores[b] ? a : b
      );
      setResult(winner);
      setStep('result');
    }
  };

  const getWhatsAppLink = (course: string) => {
    const message = encodeURIComponent(`Hai, saya berminat untuk menyertai program ${course} di Kolej Komuniti Beaufort!`);
    return `https://wa.me/?text=${message}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      {/* Navigation / Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">B</div>
            <span className="font-bold tracking-tight text-slate-800">KK Beaufort</span>
          </motion.div>
          <motion.button 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            onClick={() => setStep('home')}
            className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors px-4 py-2 rounded-full hover:bg-slate-100"
          >
            Laman Utama
          </motion.button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {step === 'home' && (
            <motion.div 
              key="home"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              className="space-y-20"
            >
              {/* Hero Section */}
              <motion.section variants={itemVariants} className="text-center space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-bold tracking-wide uppercase">
                  <Sparkles className="w-4 h-4" />
                  Masa Depan Bermula Di Sini
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  Temui <span className="text-blue-600 relative">
                    Minat
                    <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </span> Anda di Kolej Komuniti Beaufort
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                  Sertai komuniti kami dan dapatkan kemahiran praktikal untuk kerjaya yang cemerlang. Tidak pasti kursus mana yang sesuai?
                </p>
                <div className="pt-4">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startQuiz}
                    className="group relative inline-flex items-center gap-3 px-10 py-5 bg-orange-500 text-white font-bold rounded-2xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-200"
                  >
                    Mula Kuiz Sekarang
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.section>

              {/* Course Cards */}
              <motion.section variants={itemVariants} className="grid md:grid-cols-3 gap-8">
                {(Object.entries(COURSE_DETAILS) as [Course, typeof COURSE_DETAILS['Kulinari']][]).map(([key, details]) => (
                  <motion.div 
                    key={key} 
                    whileHover={{ y: -10 }}
                    className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:shadow-blue-100 transition-all"
                  >
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={details.image} 
                        alt={details.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                        <div className={`${details.color} p-2 rounded-lg`}>
                          {details.icon}
                        </div>
                        <h3 className="font-bold text-lg">{details.title}</h3>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {details.description}
                      </p>
                      <a 
                        href={getWhatsAppLink(details.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 text-sm font-bold ${details.accent} hover:underline group/link`}
                      >
                        Hubungi Kami
                        <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </motion.section>
            </motion.div>
          )}

          {step === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-2xl shadow-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
                  <motion.div 
                    className="h-full bg-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>

                <div className="flex justify-between items-center mb-12 pt-4">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Soalan {currentQuestion + 1} daripada {QUESTIONS.length}
                  </span>
                </div>

                <h2 className="text-3xl font-bold mb-10 leading-tight text-slate-800">
                  {QUESTIONS[currentQuestion].text}
                </h2>

                <div className="space-y-4">
                  {QUESTIONS[currentQuestion].options.map((option, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.02, x: 10 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(option.score)}
                      className="w-full text-left p-6 rounded-2xl border-2 border-slate-100 hover:border-blue-600 hover:bg-blue-50 transition-all group flex items-center justify-between"
                    >
                      <span className="font-semibold text-lg group-hover:text-blue-700">{option.text}</span>
                      <div className="w-10 h-10 rounded-full border-2 border-slate-200 group-hover:border-blue-600 group-hover:bg-blue-600 flex items-center justify-center transition-all">
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-white" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 'result' && result && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto text-center space-y-8"
            >
              <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-blue-100 relative overflow-hidden">
                <div className="h-64 relative">
                  <img 
                    src={COURSE_DETAILS[result].image} 
                    alt={result}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                </div>
                
                <div className="px-12 pb-12 -mt-20 relative z-10">
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-24 h-24 bg-green-500 text-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-200 rotate-3"
                  >
                    <CheckCircle2 className="w-12 h-12" />
                  </motion.div>

                  <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Pilihan Terbaik Anda</h2>
                  <h3 className="text-4xl font-extrabold mb-6 text-slate-900 leading-tight">
                    {COURSE_DETAILS[result].title}
                  </h3>
                  
                  <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Berdasarkan jawapan anda, anda mempunyai bakat semula jadi dalam bidang ini! 
                    {COURSE_DETAILS[result].description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={getWhatsAppLink(COURSE_DETAILS[result].title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Hubungi Kami di WhatsApp
                    </motion.a>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={startQuiz}
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Ulang Kuiz
                    </motion.button>
                  </div>
                </div>
              </div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-slate-400 text-sm italic"
              >
                Sila kunjungi booth kami untuk berbincang dengan pensyarah dan melihat kemudahan kami!
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200 py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          <div className="flex justify-center items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">B</div>
            <p className="font-bold text-xl text-slate-800">Kolej Komuniti Beaufort</p>
          </div>
          <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
            Peti Surat 240, 89808 Beaufort, Sabah<br />
            Memperkasakan Komuniti melalui Kemahiran & Pengetahuan
          </p>
          <div className="flex justify-center gap-8 pt-4">
            {['Facebook', 'Instagram', 'Website'].map((social) => (
              <a key={social} href="#" className="text-sm font-semibold text-slate-400 hover:text-blue-600 transition-colors">
                {social}
              </a>
            ))}
          </div>
          <p className="text-slate-300 text-xs pt-8">
            &copy; 2024 Kolej Komuniti Beaufort. Hak Cipta Terpelihara.
          </p>
        </div>
      </footer>
    </div>
  );
}

