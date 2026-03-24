import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { getFirestore, collection, addDoc, query, onSnapshot, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { 
  Search, 
  Globe, 
  Shield, 
  User, 
  Terminal, 
  ExternalLink, 
  Lock, 
  MapPin, 
  Database,
  Fingerprint,
  Link,
  MessageCircle,
  Send,
  Youtube,
  Instagram,
  Facebook,
  Music2,
  Zap
} from 'lucide-react';

const firebaseConfig = JSON.parse(__firebase_config);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'alipzzy-osint-web';

export default function App() {
  const [isIntro, setIsIntro] = useState(true);
  const [progress, setProgress] = useState(0);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const duration = 5000; 
    const intervalTime = 50;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          return 100;
        }
        return oldProgress + increment;
      });
    }, intervalTime);

    const timeout = setTimeout(() => {
      setIsIntro(false);
    }, duration);

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) { console.error(err); }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  const handleSocialSearch = (platform) => {
    if (!searchQuery) return;
    let url = '';
    switch(platform) {
      case 'tiktok': url = `https://www.tiktok.com/@${searchQuery}`; break;
      case 'instagram': url = `https://www.instagram.com/${searchQuery}`; break;
      case 'telegram': url = `https://t.me/${searchQuery}`; break;
      case 'facebook': url = `https://www.facebook.com/search/top/?q=${searchQuery}`; break;
      case 'youtube': url = `https://www.youtube.com/results?search_query=${searchQuery}`; break;
      default: break;
    }
    window.open(url, '_blank');
  };

  if (isIntro) {
    return (
      <div className="h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-6 select-none overflow-hidden relative">
        {}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute bg-blue-500/20 rounded-full animate-pulse"
              style={{
                width: Math.random() * 100 + 50 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animationDelay: Math.random() * 5 + 's',
                animationDuration: Math.random() * 10 + 5 + 's'
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="relative mb-12">
            {}
            <div className="w-32 h-32 border-2 border-blue-500/10 rounded-full absolute -top-4 -left-4 animate-[spin_3s_linear_infinite]"></div>
            <div className="w-32 h-32 border-t-2 border-blue-500 rounded-full animate-[spin_1s_linear_infinite]"></div>
            <Shield className="w-16 h-16 text-blue-500 absolute top-8 left-8 animate-pulse" />
          </div>

          <h1 className="text-5xl font-black text-white tracking-tighter mb-4 flex items-center gap-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">ALIPZZY</span>
            <span className="text-blue-500 italic">OSINT</span>
          </h1>
          
          <div className="flex items-center gap-3 mb-8 text-blue-400/60 font-mono text-xs tracking-[0.4em] uppercase">
            <Zap className="w-3 h-3 animate-bounce" />
            Initializing Secure Environment
            <Zap className="w-3 h-3 animate-bounce" />
          </div>

          {}
          <div className="w-72 space-y-2">
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1 uppercase tracking-widest">
              <span>Loading Modules</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-100 ease-out shadow-[0_0_20px_rgba(59,130,246,0.6)]" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-8 opacity-20">
             <div className="w-1 h-8 bg-blue-500 animate-[bounce_1s_infinite]"></div>
             <div className="w-1 h-8 bg-blue-500 animate-[bounce_1.2s_infinite]"></div>
             <div className="w-1 h-8 bg-blue-500 animate-[bounce_0.8s_infinite]"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {}
      <nav className="fixed bottom-0 left-0 w-full md:top-0 md:h-full md:w-64 bg-slate-900/95 backdrop-blur-2xl border-t md:border-t-0 md:border-r border-slate-800 z-50 transition-all">
        <div className="hidden md:flex p-8 items-center space-x-3">
          <div className="bg-gradient-to-br from-blue-600 to-blue-400 p-2.5 rounded-xl shadow-xl shadow-blue-500/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-black text-xl tracking-tighter text-white block">ALIPZZY</span>
            <span className="text-[10px] text-blue-500 font-black tracking-[0.3em] uppercase -mt-1 block italic">OSINT</span>
          </div>
        </div>

        <div className="flex md:flex-col justify-around md:justify-start md:mt-6 px-2 md:px-4 py-3 md:space-y-1">
          {[
            { id: 'search', icon: User, label: 'Sosmed' },
            { id: 'tracking', icon: Link, label: 'Track Link' },
            { id: 'dorking', icon: Terminal, label: 'Dorking' },
            { id: 'geo', icon: Globe, label: 'Geo-Intel' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col md:flex-row items-center p-3.5 rounded-2xl transition-all flex-1 md:flex-none ${
                activeTab === item.id 
                ? 'bg-blue-600/10 text-blue-400 border md:border-blue-500/20 shadow-lg shadow-blue-500/5' 
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'animate-pulse' : ''}`} />
              <span className="text-[9px] md:text-sm md:ml-4 font-bold md:uppercase mt-1 md:mt-0 tracking-wide">{item.label}</span>
            </button>
          ))}
        </div>

        {}
        <div className="hidden md:block absolute bottom-10 left-0 w-full px-8">
          <div className="space-y-4 border-t border-slate-800 pt-8">
            <p className="text-[10px] text-slate-600 uppercase tracking-[0.3em] font-black mb-2">Network Admin</p>
            <a href="https://wa.me/6281399649577" target="_blank" className="flex items-center gap-3 text-xs text-slate-400 hover:text-green-400 transition-colors group">
              <div className="p-1.5 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-colors">
                <MessageCircle className="w-4 h-4 text-green-500" />
              </div> 
              WhatsApp
            </a>
            <a href="https://t.me/AlipzzyOfficiaL" target="_blank" className="flex items-center gap-3 text-xs text-slate-400 hover:text-blue-400 transition-colors group">
              <div className="p-1.5 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                <Send className="w-4 h-4 text-blue-400" />
              </div>
              Telegram
            </a>
          </div>
        </div>
      </nav>

      {}
      <main className="pb-32 md:pb-12 md:ml-64 p-5 md:p-12 transition-all">
        <header className="mb-12 flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
              {activeTab === 'search' && 'Sosmed Investigator'}
              {activeTab === 'tracking' && 'Honey-Pot Link'}
              {activeTab === 'dorking' && 'Dorking Engine'}
              {activeTab === 'geo' && 'Geo Intelligence'}
            </h1>
            <div className="flex items-center gap-2">
              <div className="h-1 w-12 bg-blue-600 rounded-full"></div>
              <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Nodes: Active</span>
            </div>
          </div>
          <div className="md:hidden bg-slate-900 p-2 rounded-xl border border-slate-800">
             <Shield className="w-6 h-6 text-blue-500" />
          </div>
        </header>

        {}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-600/5 blur-2xl group-focus-within:bg-blue-600/10 transition-all rounded-3xl"></div>
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors z-10" />
            <input 
              type="text"
              placeholder="Masukkan Username, IP, atau Domain target..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="relative w-full bg-slate-900/50 backdrop-blur-md border-2 border-slate-800 rounded-3xl py-5 pl-16 pr-6 focus:outline-none focus:border-blue-600 transition-all text-base md:text-xl shadow-2xl placeholder:text-slate-600 z-10 font-mono"
            />
          </div>
        </div>

        {}
        {activeTab === 'search' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem] backdrop-blur-sm">
              <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tighter">
                <Fingerprint className="w-6 h-6 text-blue-500" /> Platform Cross-Check
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { id: 'tiktok', icon: Music2, name: 'TikTok', color: 'hover:border-pink-500/50 hover:bg-pink-500/5 text-pink-500/80' },
                  { id: 'instagram', icon: Instagram, name: 'Instagram', color: 'hover:border-purple-500/50 hover:bg-purple-500/5 text-purple-500/80' },
                  { id: 'telegram', icon: Send, name: 'Telegram', color: 'hover:border-blue-500/50 hover:bg-blue-500/5 text-blue-400' },
                  { id: 'facebook', icon: Facebook, name: 'Facebook', color: 'hover:border-indigo-500/50 hover:bg-indigo-500/5 text-indigo-400' },
                  { id: 'youtube', icon: Youtube, name: 'YouTube', color: 'hover:border-red-500/50 hover:bg-red-500/5 text-red-500' }
                ].map((p) => (
                  <button 
                    key={p.id}
                    onClick={() => handleSocialSearch(p.id)}
                    className={`flex items-center justify-between p-5 bg-slate-950/50 border border-slate-800/50 rounded-2xl transition-all group ${p.color}`}
                  >
                    <div className="flex items-center gap-4">
                      <p.icon className="w-6 h-6" />
                      <span className="font-bold text-sm tracking-wide uppercase">{p.name} Data Mining</span>
                    </div>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-[2.5rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <User className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                  <h4 className="font-black text-blue-500 uppercase tracking-[0.2em] text-[10px] mb-6">Target Dossier</h4>
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center border-2 border-slate-700 shadow-inner">
                      <User className="w-10 h-10 text-slate-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white truncate max-w-[200px]">{searchQuery || 'Pending...'}</p>
                      <p className="text-xs text-slate-500 font-mono italic">Waiting for query input</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                      <p className="text-[10px] text-slate-600 uppercase font-black mb-1">Status</p>
                      <p className="text-xs font-bold text-green-500">READY</p>
                    </div>
                    <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                      <p className="text-[10px] text-slate-600 uppercase font-black mb-1">Encrypted</p>
                      <p className="text-xs font-bold text-blue-500">YES</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-blue-600/5 border border-blue-500/20 rounded-[2rem] flex items-start gap-4">
                 <Lock className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
                 <p className="text-xs text-slate-400 leading-relaxed italic">
                   "Alipzzy Osint Engine secara otomatis mengekstrak ID unik, tanggal pembuatan akun, dan metadata tersembunyi jika profil bersifat publik."
                 </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tracking' && (
          <div className="max-w-3xl mx-auto animate-in slide-in-from-bottom-8 duration-700">
             <div className="bg-slate-900/60 border border-slate-800 p-10 md:p-16 rounded-[3rem] text-center backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
                
                <div className="bg-blue-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-600/40 transform -rotate-6">
                   <Link className="text-white w-10 h-10" />
                </div>
                
                <h3 className="text-3xl font-black mb-4 uppercase italic tracking-tighter">Tracking Honey-Pot</h3>
                <p className="text-slate-400 text-sm mb-12 max-w-md mx-auto leading-relaxed uppercase tracking-widest text-[10px]">Generate a redirect link to capture target metadata silently.</p>
                
                <div className="space-y-6 text-left relative z-10">
                  <div className="space-y-3">
                    <label className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em] ml-2">Redirect Destination (e.g YouTube)</label>
                    <input 
                      type="text" 
                      placeholder="https://youtube.com/watch?v=xyz..." 
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-sm font-mono outline-none focus:border-blue-600 transition-all shadow-inner"
                    />
                  </div>
                  <button className="group w-full bg-blue-600 hover:bg-blue-500 py-5 rounded-2xl font-black uppercase tracking-[0.3em] shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-3">
                    <Zap className="w-5 h-5 group-hover:animate-pulse" />
                    Forge Tracking Link
                  </button>
                </div>

                <div className="mt-12 p-8 bg-slate-950/80 border border-slate-800 border-dashed rounded-[2rem]">
                   <p className="text-[10px] text-slate-600 uppercase font-black mb-2 tracking-widest">Logs / Output</p>
                   <p className="text-xs text-slate-700 italic font-mono">Waiting for link generation & target interaction...</p>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'dorking' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in zoom-in-95 duration-700">
            {[
              { name: "Sensitive Files", query: `site:target.com filetype:pdf OR filetype:doc OR filetype:xlsx` },
              { name: "Server Directories", query: `site:target.com intitle:index.of` },
              { name: "Configs & Env", query: `site:target.com filetype:env OR filetype:yaml OR filetype:sql` },
              { name: "Subdomain Mining", query: `site:*.target.com -www` }
            ].map((d, i) => (
              <div key={i} className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] relative overflow-hidden group hover:border-blue-600/30 transition-all">
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-600/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Terminal className="w-10 h-10 text-blue-500/10" />
                </div>
                <h4 className="font-black text-slate-400 mb-6 uppercase text-[10px] tracking-[0.3em]">{d.name}</h4>
                <div className="bg-black/40 p-5 rounded-2xl border border-blue-900/10 mb-6">
                  <code className="block text-blue-400 text-[10px] font-mono break-all leading-relaxed tracking-wider">
                    {d.query.replace(/target\.com/g, searchQuery || 'google.com')}
                  </code>
                </div>
                <button 
                  onClick={() => window.open(`https://google.com/search?q=${encodeURIComponent(d.query.replace(/target\.com/g, searchQuery || 'google.com'))}`, '_blank')}
                  className="w-full bg-slate-800 hover:bg-blue-600 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95"
                >
                  Jalankan Investigasi
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'geo' && (
          <div className="max-w-5xl mx-auto animate-in fade-in duration-700">
             <div className="bg-slate-900 border border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl relative">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <Globe className="w-64 h-64" />
                </div>
                <div className="p-12 md:p-16 text-center border-b border-slate-800 bg-gradient-to-b from-blue-600/5 to-transparent">
                   <div className="bg-blue-600/10 w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                      <MapPin className="text-blue-500 w-12 h-12 animate-bounce" />
                   </div>
                   <h2 className="text-4xl font-black mb-4 uppercase italic tracking-tighter">Geo-Intelligence</h2>
                   <p className="text-slate-500 text-sm max-w-sm mx-auto uppercase tracking-widest text-[10px] font-bold">Trace physical coordinates via IP or Domain records.</p>
                </div>
                <div className="p-10 md:p-16 space-y-6">
                   <div className="flex flex-col sm:flex-row gap-3">
                     <input 
                       type="text" 
                       placeholder="Enter IP Target..." 
                       value={searchQuery}
                       onChange={e => setSearchQuery(e.target.value)}
                       className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5 font-mono text-sm outline-none focus:border-blue-600 shadow-inner"
                     />
                     <button 
                      onClick={() => window.open(`https://ipinfo.io/${searchQuery}`, '_blank')}
                      className="bg-blue-600 hover:bg-blue-500 px-10 py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-600/20 active:scale-95"
                     >
                        LOCATE
                     </button>
                   </div>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <a href="https://whois.domaintools.com/" target="_blank" className="p-6 bg-slate-950 border border-slate-800 rounded-[1.5rem] flex items-center gap-4 hover:border-blue-600/30 transition-all group">
                         <div className="p-3 bg-slate-900 rounded-xl group-hover:bg-blue-600/10 transition-colors">
                           <Globe className="w-6 h-6 text-slate-500 group-hover:text-blue-500" />
                         </div>
                         <span className="text-[10px] font-black uppercase tracking-widest">DNS Archives</span>
                      </a>
                      <a href="https://dnsdumpster.com/" target="_blank" className="p-6 bg-slate-950 border border-slate-800 rounded-[1.5rem] flex items-center gap-4 hover:border-blue-600/30 transition-all group">
                         <div className="p-3 bg-slate-900 rounded-xl group-hover:bg-blue-600/10 transition-colors">
                            <Database className="w-6 h-6 text-slate-500 group-hover:text-blue-500" />
                         </div>
                         <span className="text-[10px] font-black uppercase tracking-widest">Node Mapper</span>
                      </a>
                   </div>
                </div>
             </div>
          </div>
        )}
      </main>

      {}
      <div className="md:hidden fixed bottom-24 left-6 right-6 bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 flex items-center justify-between z-40 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest italic">Dev Admin:</span>
        <div className="flex gap-4">
           <a href="https://wa.me/6281399649577" target="_blank" className="bg-green-600/20 p-2.5 rounded-xl text-green-500"><MessageCircle className="w-6 h-6" /></a>
           <a href="https://t.me/AlipzzyOfficiaL" target="_blank" className="bg-blue-600/20 p-2.5 rounded-xl text-blue-400"><Send className="w-6 h-6" /></a>
        </div>
      </div>

      <footer className="hidden md:block ml-64 p-10 border-t border-slate-900 text-center">
        <p className="text-[10px] text-slate-700 font-black uppercase tracking-[0.8em] opacity-50">ALIPZZY OSINT DIGITAL • SECURE ACCESS GRANTED</p>
      </footer>
    </div>
  );
}
