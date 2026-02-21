import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Calendar, MapPin, ChevronRight, Award, User, Building, Mail, Stethoscope, Send, CheckCircle, FileText, Clock, Info, Heart, PawPrint, Coffee, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Countdown = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: 'Gün', value: timeLeft.days },
    { label: 'Saat', value: timeLeft.hours },
    { label: 'Dakika', value: timeLeft.minutes },
    { label: 'Saniye', value: timeLeft.seconds },
  ];

  return (
    <div className="flex space-x-4 md:space-x-8">
      {items.map((item, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div className="w-16 h-16 md:w-24 md:h-24 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl flex items-center justify-center shadow-xl mb-2">
            <span className="text-2xl md:text-4xl font-bold text-white font-mono">
              {String(item.value).padStart(2, '0')}
            </span>
          </div>
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-white/70 font-bold">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const ProgramTimeline = () => {
  const program = [
    {
      day: '1. GÜN - 15 Mayıs',
      events: [
        { time: '09:00 - 10:00', title: 'Açılış Töreni ve Protokol Konuşmaları', icon: <Award size={18} /> },
        { time: '10:00 - 11:30', title: 'Panel: Sokak Hayvanları ve Toplum Sağlığı', icon: <Heart size={18} /> },
        { time: '11:30 - 12:00', title: 'Kahve Molası', icon: <Coffee size={18} /> },
        { time: '12:00 - 13:30', title: 'Sözlü Bildiri Sunumları - Salon A', icon: <BookOpen size={18} /> },
      ]
    },
    {
      day: '2. GÜN - 16 Mayıs',
      events: [
        { time: '09:30 - 11:00', title: 'Workshop: Egzotik Hayvanlarda İlk Yardım', icon: <Stethoscope size={18} /> },
        { time: '11:00 - 12:30', title: 'Poster Sunumları ve Sergi Alanı Gezisi', icon: <FileText size={18} /> },
        { time: '12:30 - 14:00', title: 'Öğle Yemeği', icon: <Coffee size={18} /> },
        { time: '14:00 - 16:00', title: 'Kapanış ve Ödül Töreni', icon: <Award size={18} /> },
      ]
    }
  ];

  return (
    <section id="program-akisi" className="py-24 bg-cu-accent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-cu-blue mb-4">Program Akışı</h2>
          <p className="text-slate-600">Kongre süresince gerçekleşecek etkinliklerin detaylı takvimi.</p>
          <div className="w-24 h-1 bg-cu-light-blue mx-auto rounded-full mt-6"></div>
        </div>

        <div className="space-y-12">
          {program.map((day, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-bold text-cu-blue mb-8 flex items-center">
                <Calendar className="mr-3 text-cu-light-blue" /> {day.day}
              </h3>
              <div className="space-y-4">
                {day.events.map((event, eIdx) => (
                  <motion.div 
                    key={eIdx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: eIdx * 0.1 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center hover:shadow-md transition-shadow"
                  >
                    <div className="w-24 flex-shrink-0 font-mono text-cu-light-blue font-bold text-sm">
                      {event.time}
                    </div>
                    <div className="w-px h-8 bg-slate-100 mx-6 hidden sm:block"></div>
                    <div className="flex items-center text-slate-700 font-medium">
                      <span className="mr-3 text-cu-sand">{event.icon}</span>
                      {event.title}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Navigation = ({ scrolled, navLinks, setIsModalOpen }: any) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || location.pathname !== '/' ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg p-2">
              <img src="https://veteriner.cu.edu.tr/storage/settings/March2019/p4iPTsA5oY9KMDebpEIW.png" alt="ÇÜ Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-bold text-xl leading-tight ${scrolled || location.pathname !== '/' ? 'text-cu-blue' : 'text-white'}`}>
                HAYVAN DOSTLARI
              </span>
              <span className={`text-[10px] uppercase tracking-widest font-medium ${scrolled || location.pathname !== '/' ? 'text-slate-500' : 'text-slate-200'}`}>
                1. Öğrenci Kongresi
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link: any) => {
              const isAnchor = link.href.includes('#');
              return isAnchor ? (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-cu-light-blue ${
                    scrolled || location.pathname !== '/' ? 'text-slate-700' : 'text-white'
                  }`}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-cu-light-blue ${
                    scrolled || location.pathname !== '/' ? 'text-slate-700' : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-cu-light-blue hover:bg-cu-sage text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-cu-light-blue/20"
            >
              Kayıt Ol
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md ${scrolled || location.pathname !== '/' ? 'text-slate-700' : 'text-white'}`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link: any) => {
                const isAnchor = link.href.includes('#');
                return isAnchor ? (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-cu-blue hover:bg-slate-50 rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-cu-blue hover:bg-slate-50 rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="w-full bg-cu-light-blue text-white px-5 py-3 rounded-xl font-semibold"
                >
                  Kayıt Ol
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="py-16 bg-cu-blue text-white/80">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-12 mb-12">
        <div>
          <div className="flex items-center space-x-4 mb-6">
            <PawPrint className="text-cu-sage" size={32} />
            <span className="font-serif font-bold text-2xl text-white">Hayvan Dostları</span>
          </div>
          <p className="text-sm leading-relaxed opacity-70">
            Çukurova Üniversitesi Veterinerlik Fakültesi bünyesinde düzenlenen ilk öğrenci kongresi. Bilim ve sevgiyle hayvan dostlarımız için.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Hızlı Bağlantılar</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-cu-sage transition-colors">Ana Sayfa</Link></li>
            <li><Link to="/bildiri-gonderimi" className="hover:text-cu-sage transition-colors">Bildiri Gönderimi</Link></li>
            <li><a href="#" className="hover:text-cu-sage transition-colors">Program Akışı</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">İletişim</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center"><Mail size={16} className="mr-3 text-cu-sage" /> info@hayvandostlarikongresi.org</li>
            <li className="flex items-center"><MapPin size={16} className="mr-3 text-cu-sage" /> ÇÜ Veteriner Fakültesi, Adana</li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-white/10 text-center text-xs opacity-50">
        <p>&copy; 2026 Çukurova Üniversitesi Veterinerlik Fakültesi. Tüm Hakları Saklıdır.</p>
      </div>
    </div>
  </footer>
);

const RegistrationModal = ({ isOpen, onClose, formData, handleInputChange, handleSubmit, isSubmitting, formSubmitted, errors }: any) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-cu-blue/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="bg-cu-light-blue p-8 text-white flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold font-serif">Kongre Kayıt Formu</h2>
              <p className="text-white/80 text-sm mt-1">Hayvan dostları ailesine katılmak için bilgilerinizi doldurun.</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={28} />
            </button>
          </div>

          <div className="p-8 max-h-[80vh] overflow-y-auto bg-cu-accent/20">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form key="form" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-cu-blue flex items-center">
                        <User size={16} className={`mr-2 ${errors.fullName ? 'text-red-500' : 'text-cu-light-blue'}`} />
                        Ad Soyad
                      </label>
                      <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Ahmet Yılmaz" className={`w-full px-4 py-3 rounded-xl border focus:ring-4 outline-none transition-all ${errors.fullName ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200 focus:border-cu-light-blue focus:ring-cu-light-blue/10'}`} />
                      {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-cu-blue flex items-center">
                        <Building size={16} className="mr-2 text-cu-light-blue" />
                        Üniversite / Bölüm
                      </label>
                      <input type="text" name="institution" value={formData.institution} onChange={handleInputChange} placeholder="Çukurova Üniversitesi" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cu-light-blue focus:ring-4 focus:ring-cu-light-blue/10 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-cu-blue flex items-center">
                        <Mail size={16} className={`mr-2 ${errors.email ? 'text-red-500' : 'text-cu-light-blue'}`} />
                        E-posta Adresi
                      </label>
                      <input type="text" name="email" value={formData.email} onChange={handleInputChange} placeholder="ahmet@example.com" className={`w-full px-4 py-3 rounded-xl border focus:ring-4 outline-none transition-all ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200 focus:border-cu-light-blue focus:ring-cu-light-blue/10'}`} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-cu-blue flex items-center">
                        <Stethoscope size={16} className="mr-2 text-cu-light-blue" />
                        İlgi Alanı
                      </label>
                      <input type="text" name="expertise" value={formData.expertise} onChange={handleInputChange} placeholder="Örn: Cerrahi" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cu-light-blue focus:ring-4 focus:ring-cu-light-blue/10 outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-cu-blue flex items-center">
                      <Globe size={16} className={`mr-2 ${errors.participationType ? 'text-red-500' : 'text-cu-light-blue'}`} />
                      Katılım Türü
                    </label>
                    <select name="participationType" value={formData.participationType} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-xl border focus:ring-4 outline-none transition-all bg-white ${errors.participationType ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200 focus:border-cu-light-blue focus:ring-cu-light-blue/10'}`}>
                      <option value="">Seçiniz...</option>
                      <option value="Dinleyici">Dinleyici</option>
                      <option value="Sözlü Bildiri">Sözlü Bildiri</option>
                      <option value="Poster Bildiri">Poster Bildiri</option>
                    </select>
                    {errors.participationType && <p className="text-red-500 text-xs mt-1">{errors.participationType}</p>}
                  </div>
                  <div className="pt-4">
                    <button type="submit" disabled={isSubmitting} className={`w-full bg-cu-light-blue hover:bg-cu-sage text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-cu-light-blue/20 transition-all flex items-center justify-center space-x-2 group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}>
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Gönderiliyor...</span>
                        </div>
                      ) : (
                        <>
                          <span>Kaydı Tamamla</span>
                          <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center space-y-6">
                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={56} />
                  </div>
                  <h3 className="text-3xl font-bold text-cu-blue font-serif">Hoş Geldiniz!</h3>
                  <p className="text-slate-600 max-w-md mx-auto">Kaydınız başarıyla tamamlandı. Hayvan dostları topluluğunun bir parçası olduğunuz için teşekkürler!</p>
                  <button onClick={onClose} className="bg-cu-light-blue text-white px-10 py-3 rounded-xl font-bold shadow-lg">Kapat</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const HomePage = ({ setIsModalOpen }: any) => {
  return (
    <>
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-cu-blue">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cu-blue/80 to-cu-blue z-10"></div>
          <img 
            src="https://veteriner.cu.edu.tr/storage/settings/March2019/p4iPTsA5oY9KMDebpEIW.png" 
            alt="ÇÜ Logo Background" 
            className="w-full h-full object-contain opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8">
                <PawPrint className="text-cu-sage" size={18} />
                <span className="text-white text-xs font-bold uppercase tracking-widest">Çukurova Üniversitesi Veterinerlik Fakültesi</span>
              </div>
              
              <h1 className="text-5xl md:text-8xl text-white font-bold leading-tight mb-8 font-serif">
                1. Hayvan <br />
                <span className="text-cu-sage italic">Dostları</span> <br />
                Kongresi
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 mb-12 max-w-xl leading-relaxed">
                Geleceğin veteriner hekimleri, hayvan dostlarımızın refahı ve sağlığı için bir araya geliyor. Bilimsel tutku ve hayvan sevgisiyle dolu bu yolculuğa siz de katılın.
              </p>

              <div className="mb-12">
                <p className="text-white/60 text-sm font-bold uppercase tracking-widest mb-6">Kongreye Kalan Süre</p>
                <Countdown targetDate="2026-05-15T09:00:00" />
              </div>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <button onClick={() => setIsModalOpen(true)} className="bg-cu-light-blue hover:bg-cu-sage text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center group shadow-xl shadow-cu-light-blue/20">
                  Kayıt Olun
                  <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
                </button>
                <Link to="/bildiri-gonderimi" className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center">
                  Bildiri Gönder
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-10 bg-cu-sage/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="relative w-full aspect-[16/9] mx-auto rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white/10 backdrop-blur-sm bg-white p-2 flex items-center justify-center">
                  <img 
                    src="https://lh3.googleusercontent.com/rd-gg-dl/AOI_d_8WT5Ywe31w-Ti9u1NBlb9DWU-wmzsDfCiAfVSazpT9GoSaxicDiYqg_6uYSphjpk_cETdx9LLSuo03WhaUccGkY7Rwliwv1fMkzx89VGtxnDPISfDrV9pj47sg3E6LAW5k3xApInETKE2bOiX3ZeUhnml55rLH9d0h9DLh-5mjnuYV06iIZcUHlkwy0Q6os7vj18LynKgtYO3DUUxvwqh0arTvyb10YkuwQcwOpt4ZzZLkIxRDgDuAQQPzrRi2v_v3xEOscmNZTLtIP4yyQgXjXOSkS0PTvpqYlb1SdPCbPsngicgm6Noj1TnFZG4i7snnpGtHbJPLysC7dubjaEMO05WQ4cSDj9y19GKLR8GpimEzjUL1Wu2MCM8kpczjZEmO8UMFZNZpPv6nsRQpS_-O-rLv0vVIzi6KfaohaChFFatsjFwzUPs0r0LZ7n4qVqJP6qqYoCn3i-pru2mDol2q21tXalkeFV_QUIsV_dFQUC0-R5MsCKr5W4Po09o8Kx-ejOn4-2XluS2Q4ZDFFAMii9yjRIYE1DykOsXDbaFr7XoojGHNQ2JE_aSj_3Ebtx2HsT34agThSNdlU1ZXqv4FH16cjbLfY_mZAyflhYGufrekARevEmDUSpf8nAZcVUVgTRktkLDSdON1N_wEceQuOEEgLTP4Ysd8lImr2OK1WCTdBTPMnYhWt7HKPe2sgErAa4DzAsBjUgHDw4ZJxW0G9Q6OFLqnE8Eo0DAucTyP3sZ5cBuTJqVu1YwuBYAj36Eth-32wqvr3JT0rivJHMF3AEE5xu80YK9obPI4sgwgFXAXA7xAd2kQysZtr2TfEz-AWOfFfCZbBF7SF09CnSwYx1Aq5PLV53rD8ysIKpjSIs94JJeeh8accqXsn1MtasESPKZbkm_eASOb7tWDxd0EErhKHzCI2_s0xaFby1duQ-mTTxTB3-g8tImeRJmewZ6QK0nz0JUQTO9YclL8ADqoRjzYs7Ca39YDX3K5bciHKiwQObgwiXPucZ-u6RveX7fG0__pw3wMgN130Y51WA-mmY8eSEDiI8RU8sZE-3sW22VLru3tfeLfaa9GmvWajWbfXhN0SQSisV-8CQ9rIkrxGJTL2D4pp2jVh3EOBWn1v03qBM6XsxRtkDThb1OW6J7ODXA1MvtbHOXyGSkBnAdR8bGcWPhzxVC8wmjMovNSRRF6ynyr=s1024-rj" 
                    alt="Hayvan Dostları Kongresi" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cu-blue/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                      <p className="text-white font-serif italic text-lg mb-1">"Hayvanları sevmek, insanlığın en saf halidir."</p>
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-px bg-cu-sage"></div>
                        <p className="text-cu-sage text-[10px] font-bold uppercase tracking-widest">Kongre Teması 2026</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Katılımcı', val: '500+', icon: <User className="text-cu-light-blue" /> },
              { label: 'Bildiri', val: '120+', icon: <FileText className="text-cu-sand" /> },
              { label: 'Konuşmacı', val: '25+', icon: <Award className="text-cu-sage" /> },
              { label: 'Şehir', val: 'Adana', icon: <MapPin className="text-red-400" /> },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-cu-accent transition-colors">
                <div className="mb-4">{stat.icon}</div>
                <p className="text-3xl font-bold text-cu-blue font-serif mb-1">{stat.val}</p>
                <p className="text-xs uppercase tracking-widest font-bold text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgramTimeline />

      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-cu-accent rounded-full -z-10"></div>
              <div className="grid grid-cols-2 gap-8">
                <div className="rounded-3xl shadow-lg mt-12 overflow-hidden aspect-square border-4 border-white">
                  <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="rounded-3xl shadow-lg overflow-hidden aspect-square border-4 border-white">
                  <img src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 bg-cu-sage text-white p-10 rounded-[40px] shadow-2xl hidden md:block">
                <PawPrint size={48} className="mb-4" />
                <p className="text-4xl font-bold font-serif">1.</p>
                <p className="text-sm uppercase tracking-widest font-bold opacity-80">Öğrenci Kongresi</p>
              </div>
            </div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl md:text-6xl font-bold text-cu-blue mb-8 font-serif leading-tight">
                Bilim ve Sevgiyle <br />
                <span className="text-cu-light-blue">Bir Aradayız</span>
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                <p>Çukurova Üniversitesi Veterinerlik Fakültesi olarak, geleceğin meslektaşlarımızı ilk kez düzenleyeceğimiz bu özel kongrede ağırlamaktan onur duyuyoruz.</p>
                <p>Hayvan dostlarımızın yaşam kalitesini artırmak, güncel tedavi yöntemlerini tartışmak ve etik değerlerimizi pekiştirmek için Adana'da buluşuyoruz.</p>
                <div className="pt-8 grid sm:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-4 p-4 rounded-2xl bg-cu-accent">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-cu-light-blue shadow-sm">
                      <Heart size={20} />
                    </div>
                    <span className="font-bold text-cu-blue text-sm">Hayvan Refahı</span>
                  </div>
                  <div className="flex items-center space-x-4 p-4 rounded-2xl bg-cu-accent">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-cu-light-blue shadow-sm">
                      <BookOpen size={20} />
                    </div>
                    <span className="font-bold text-cu-blue text-sm">Bilimsel Paylaşım</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-cu-blue relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cu-light-blue/10 skew-x-12 transform translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-[50px] p-10 md:p-20 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-cu-blue mb-6 font-serif">Siz de Aramıza Katılın!</h2>
              <p className="text-slate-600 text-lg mb-8">Erken kayıt fırsatlarını kaçırmayın. Hayvan dostları topluluğunun bir parçası olun.</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <div className="flex items-center text-cu-light-blue font-bold">
                  <CheckCircle className="mr-2" size={20} /> Sertifika
                </div>
                <div className="flex items-center text-cu-light-blue font-bold">
                  <CheckCircle className="mr-2" size={20} /> Sosyal Etkinlikler
                </div>
                <div className="flex items-center text-cu-light-blue font-bold">
                  <CheckCircle className="mr-2" size={20} /> Atölyeler
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-cu-light-blue hover:bg-cu-sage text-white px-12 py-6 rounded-[30px] font-bold text-xl shadow-2xl shadow-cu-light-blue/30 transition-all hover:scale-105"
            >
              Şimdi Kayıt Olun
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

const SubmissionPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 bg-cu-accent/30 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-white rounded-3xl shadow-sm mb-6">
              <FileText className="text-cu-light-blue" size={40} />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-cu-blue mb-4 font-serif">Bildiri Gönderimi</h1>
            <p className="text-slate-600 text-lg">Akademik çalışmalarınızı hayvan dostları ailesiyle paylaşın.</p>
            <div className="w-24 h-1 bg-cu-sand mx-auto rounded-full mt-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-cu-accent text-cu-light-blue rounded-2xl flex items-center justify-center mb-8">
                <Clock size={28} />
              </div>
              <h3 className="font-bold text-cu-blue text-xl mb-4 font-serif">Takvim</h3>
              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex justify-between border-b border-slate-50 pb-3">
                  <span>Başlangıç:</span>
                  <span className="font-bold text-cu-blue">01 Ocak 2026</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-3">
                  <span>Son Tarih:</span>
                  <span className="font-bold text-red-500">15 Mart 2026</span>
                </li>
                <li className="flex justify-between">
                  <span>Kabul İlanı:</span>
                  <span className="font-bold text-cu-light-blue">01 Nisan 2026</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 md:col-span-2">
              <div className="w-14 h-14 bg-cu-accent text-cu-sage rounded-2xl flex items-center justify-center mb-8">
                <BookOpen size={28} />
              </div>
              <h3 className="font-bold text-cu-blue text-xl mb-6 font-serif">Yazım Kuralları</h3>
              <div className="grid sm:grid-cols-2 gap-8 text-sm text-slate-600 leading-relaxed">
                <ul className="space-y-3 list-disc pl-4">
                  <li>Özet metni en fazla 300 kelime olmalıdır.</li>
                  <li>En az 3, en fazla 5 anahtar kelime eklenmelidir.</li>
                  <li>Başlık büyük harflerle ve kalın yazılmalıdır.</li>
                </ul>
                <ul className="space-y-3 list-disc pl-4">
                  <li>Yazar isimleri ve kurumları açıkça belirtilmelidir.</li>
                  <li>Metin Times New Roman, 12 punto olmalıdır.</li>
                  <li>Türkçe ve İngilizce özet zorunludur.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[50px] shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-cu-blue p-10 text-white">
              <h2 className="text-3xl font-bold font-serif flex items-center">
                <Send className="mr-4 text-cu-sage" /> Bildiri Formu
              </h2>
              <p className="text-white/70 mt-2">Lütfen bildiri dosyanızı ve bilgilerinizi eksiksiz yükleyiniz.</p>
            </div>
            <div className="p-10">
              <form className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-cu-blue">Sorumlu Yazar</label>
                    <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-cu-light-blue focus:ring-4 focus:ring-cu-light-blue/10 outline-none transition-all" placeholder="Ad Soyad" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-cu-blue">E-posta</label>
                    <input type="email" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-cu-light-blue focus:ring-4 focus:ring-cu-light-blue/10 outline-none transition-all" placeholder="email@adres.com" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-cu-blue">Bildiri Başlığı</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-cu-light-blue focus:ring-4 focus:ring-cu-light-blue/10 outline-none transition-all" placeholder="Bildiri başlığını buraya yazınız" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-cu-blue">Dosya Yükle (PDF)</label>
                  <div className="border-2 border-dashed border-slate-200 rounded-[30px] p-12 text-center hover:border-cu-light-blue transition-all cursor-pointer bg-slate-50 group">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <FileText className="text-slate-400 group-hover:text-cu-light-blue" size={32} />
                    </div>
                    <p className="text-slate-600 font-medium">Dosyayı buraya sürükleyin veya <span className="text-cu-light-blue font-bold">tıklayın</span></p>
                    <p className="text-xs text-slate-400 mt-2">PDF formatı, Maksimum 10MB</p>
                  </div>
                </div>
                <button type="button" className="w-full bg-cu-light-blue hover:bg-cu-sage text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-cu-light-blue/20 transition-all">
                  Bildiriyi Gönder
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    fullName: '',
    institution: '',
    email: '',
    expertise: '',
    participationType: ''
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Ad Soyad alanı boş bırakılamaz.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Geçerli bir e-posta adresi giriniz.';
    if (!formData.participationType) newErrors.participationType = 'Katılım türü seçilmelidir.';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzWCl0w-HoCvopgYGpATqx42gbUvwZM3HwKtVSbxkNMqaUT-lpHpuPbl4u5DaXqAPilxQ/exec';
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ fullName: '', institution: '', email: '', expertise: '', participationType: '' });
        setIsModalOpen(false);
      }, 3000);
    } catch (error) {
      alert('Bir hata oluştu.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const navLinks = [
    { name: 'Ana Sayfa', href: '/' },
    { name: 'Bildiri Gönderimi', href: '/bildiri-gonderimi' },
    { name: 'Program Akışı', href: '/#program-akisi' },
  ];

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Navigation scrolled={scrolled} navLinks={navLinks} setIsModalOpen={setIsModalOpen} />
        
        <Routes>
          <Route path="/" element={<HomePage setIsModalOpen={setIsModalOpen} />} />
          <Route path="/bildiri-gonderimi" element={<SubmissionPage />} />
        </Routes>

        <RegistrationModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          formData={formData}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          formSubmitted={formSubmitted}
          errors={errors}
        />
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}
