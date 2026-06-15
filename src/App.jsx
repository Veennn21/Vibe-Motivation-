import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Settings, 
  Home, 
  RefreshCw, 
  Clock, 
  CheckCircle2, 
  Plus,
  Trash2,
  Quote as QuoteIcon,
  List,
  Sparkles,
  ChevronRight,
  Sun,
  Moon
} from 'lucide-react';

const DEFAULT_QUOTES = [
  { id: 1, text: "Satu-satunya cara untuk melakukan pekerjaan besar adalah dengan mencintai apa yang Anda lakukan.", author: "Steve Jobs" },
  { id: 2, text: "Jangan biarkan hari kemarin menyita terlalu banyak waktu hari ini.", author: "Will Rogers" },
  { id: 3, text: "Tetaplah lapar, tetaplah bodoh.", author: "Steve Jobs" },
  { id: 4, text: "Inovasi membedakan antara pemimpin dan pengikut.", author: "Steve Jobs" }
];

export default function App() {
  const [view, setView] = useState('dashboard'); 
  const [quotes, setQuotes] = useState([]);
  const [currentQuote, setCurrentQuote] = useState(null);
  const [refreshTime, setRefreshTime] = useState('08:00');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [newQuote, setNewQuote] = useState({ text: '', author: '' });
  
  // State untuk Dark Mode
  const [darkMode, setDarkMode] = useState(false);

  // Load data on mount
  useEffect(() => {
    const savedQuotes = localStorage.getItem('personal_quotes');
    const initialQuotes = savedQuotes ? JSON.parse(savedQuotes) : DEFAULT_QUOTES;
    setQuotes(initialQuotes);
    
    // Pick a random quote to start
    const randomIndex = Math.floor(Math.random() * initialQuotes.length);
    setCurrentQuote(initialQuotes[randomIndex]);
    
    const savedTime = localStorage.getItem('refresh_time');
    if (savedTime) setRefreshTime(savedTime);

    // Load saved theme preferences
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  // Save quotes whenever they change
  useEffect(() => {
    if (quotes.length > 0) {
      localStorage.setItem('personal_quotes', JSON.stringify(quotes));
    }
  }, [quotes]);

  // Handle pergantian theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    localStorage.setItem('theme', !darkMode ? 'dark' : 'light');
  };

  const handleRefresh = () => {
    if (quotes.length === 0) return;
    setIsRefreshing(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setCurrentQuote(quotes[randomIndex]);
      setIsRefreshing(false);
    }, 600);
  };

  const addQuote = (e) => {
    e.preventDefault();
    if (!newQuote.text.trim()) return;
    
    const quoteToAdd = {
      id: Date.now(),
      text: newQuote.text,
      author: newQuote.author || 'Anonim'
    };
    
    const updatedQuotes = [quoteToAdd, ...quotes];
    setQuotes(updatedQuotes);
    setNewQuote({ text: '', author: '' });
    
    setCurrentQuote(quoteToAdd);
    setView('dashboard');
  };

  const deleteQuote = (id) => {
    const updatedQuotes = quotes.filter(q => q.id !== id);
    setQuotes(updatedQuotes);
    if (currentQuote?.id === id) {
      setCurrentQuote(updatedQuotes[0] || null);
    }
  };

  const renderDashboard = () => (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-6 text-center animate-in fade-in zoom-in-95 duration-1000">
      {currentQuote ? (
        <div className="max-w-3xl w-full space-y-12">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase border transition-colors ${darkMode ? 'bg-zinc-900/60 text-zinc-400 border-zinc-800/60' : 'bg-zinc-100/50 text-zinc-500 border-zinc-200/30'}`}>
            <Sparkles size={12} className="text-amber-500" />
            Vibe of the Day
          </div>
          
          <div className="relative group">
            <QuoteIcon className={`absolute -top-16 left-0 w-32 h-32 -z-10 opacity-60 transition-colors ${darkMode ? 'text-zinc-900' : 'text-zinc-100'}`} />
            <h1 className={`text-4xl md:text-6xl font-serif tracking-tight leading-[1.15] italic transition-colors ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
              "{currentQuote.text}"
            </h1>
            <div className="mt-10 flex flex-col items-center gap-2">
              <div className={`h-px w-8 mb-2 transition-colors ${darkMode ? 'bg-zinc-800' : 'bg-zinc-200'}`}></div>
              <p className={`font-medium tracking-[0.2em] uppercase text-xs transition-colors ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                {currentQuote.author}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 pt-10">
            <button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className={`p-5 rounded-full border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-90 disabled:opacity-50 group ${darkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-200' : 'bg-white border-zinc-200 text-zinc-400 group-hover:text-zinc-900'}`}
              title="Cari inspirasi baru"
            >
              <RefreshCw size={24} className={`transition-colors ${isRefreshing ? 'animate-spin' : ''} ${darkMode ? 'group-hover:text-zinc-100' : 'group-hover:text-zinc-900'}`} />
            </button>
            <p className={`text-[10px] font-medium uppercase tracking-widest transition-colors ${darkMode ? 'text-zinc-600' : 'text-zinc-300'}`}>
              Automated refresh at {refreshTime}
            </p>
          </div>
        </div>
      ) : (
        <div className={`text-center space-y-4 ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
          <p className="text-lg">Koleksi motivasimu kosong.</p>
          <button onClick={() => setView('manage')} className={`font-bold underline underline-offset-4 ${darkMode ? 'text-zinc-100 decoration-zinc-800' : 'text-zinc-900 decoration-zinc-200'}`}>Mulai tambahkan sekarang</button>
        </div>
      )}
    </div>
  );

  const renderManageQuotes = () => (
    <div className="max-w-2xl mx-auto pt-24 pb-40 px-6 animate-in slide-in-from-bottom-8 duration-700">
      <header className="mb-12">
        <h2 className={`text-4xl font-bold tracking-tighter mb-3 transition-colors ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>Your Library</h2>
        <p className={`text-lg transition-colors ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>Tuliskan kata-kata yang ingin kamu lihat setiap hari.</p>
      </header>

      <form onSubmit={addQuote} className={`border p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] mb-12 space-y-6 transition-colors ${darkMode ? 'bg-zinc-900/40 border-zinc-800/60' : 'bg-white border-zinc-100'}`}>
        <div className="space-y-2">
          <label className={`text-[10px] font-bold uppercase tracking-widest ml-1 transition-colors ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>The Message</label>
          <textarea 
            placeholder="Apa yang memotivasimu hari ini?"
            className={`w-full border rounded-2xl p-5 text-base outline-none min-h-[120px] resize-none transition-all ${darkMode ? 'bg-zinc-950 border-zinc-800 focus:ring-4 ring-zinc-900/50 text-zinc-100 placeholder:text-zinc-700' : 'bg-zinc-50/50 border-zinc-100 focus:ring-4 ring-zinc-50 text-zinc-900 placeholder:text-zinc-300'}`}
            value={newQuote.text}
            onChange={(e) => setNewQuote({...newQuote, text: e.target.value})}
            required
          />
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <label className={`text-[10px] font-bold uppercase tracking-widest ml-1 transition-colors ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Author / Source</label>
            <input 
              type="text" 
              placeholder="Nama Tokoh atau 'Self'"
              className={`w-full border rounded-xl px-5 py-4 text-sm outline-none transition-all ${darkMode ? 'bg-zinc-950 border-zinc-800 focus:ring-4 ring-zinc-900/50 text-zinc-100 placeholder:text-zinc-700' : 'bg-zinc-50/50 border-zinc-100 focus:ring-4 ring-zinc-50 text-zinc-900 placeholder:text-zinc-300'}`}
              value={newQuote.author}
              onChange={(e) => setNewQuote({...newQuote, author: e.target.value})}
            />
          </div>
          <button 
            type="submit"
            className={`px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-3 font-bold text-sm shadow-lg md:self-end ${darkMode ? 'bg-zinc-100 text-zinc-900 hover:bg-white shadow-none' : 'bg-zinc-900 text-white hover:bg-black shadow-zinc-200'}`}
          >
            <Plus size={18} />
            Add to Library
          </button>
        </div>
      </form>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-2 mb-6">
          <h3 className={`font-bold flex items-center gap-2 transition-colors ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
            <List size={16} /> 
            All Quotes <span className={darkMode ? 'text-zinc-600' : 'text-zinc-300'}>({quotes.length})</span>
          </h3>
        </div>
        
        {quotes.map(quote => (
          <div key={quote.id} className={`border p-6 rounded-2xl flex justify-between items-center gap-6 transition-all hover:shadow-sm ${darkMode ? 'bg-zinc-900/20 border-zinc-800/60 hover:border-zinc-700' : 'bg-white border-zinc-100 hover:border-zinc-200'}`}>
            <div className="flex-1">
              <p className={`text-[15px] leading-relaxed mb-1 font-medium transition-colors ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>"{quote.text}"</p>
              <p className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>— {quote.author}</p>
            </div>
            <button 
              type="button"
              onClick={() => deleteQuote(quote.id)}
              className={`transition-colors p-2 rounded-lg ${darkMode ? 'text-zinc-600 hover:text-red-400 hover:bg-red-950/30' : 'text-zinc-200 hover:text-red-500 hover:bg-red-50'}`}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        {quotes.length === 0 && (
          <div className={`py-20 text-center border-2 border-dashed rounded-3xl ${darkMode ? 'border-zinc-800 text-zinc-600' : 'border-zinc-100 text-zinc-300'}`}>
            <p className="font-medium">Belum ada kutipan tersimpan.</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${darkMode ? 'bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-zinc-100' : 'bg-[#fafafa] text-zinc-900 selection:bg-zinc-200 selection:text-zinc-900'}`}>
      
      {/* Floating Navbar (Kembali ke Versi Original Kamu) */}
      <nav className={`fixed bottom-8 left-1/2 -translate-x-1/2 border px-6 py-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex gap-8 items-center z-50 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] ${darkMode ? 'bg-zinc-900/90 border-zinc-800/80' : 'bg-white/90 backdrop-blur-xl border-zinc-200/50'}`}>
        <button 
          onClick={() => setView('dashboard')}
          className={`flex flex-col items-center gap-1 transition-all ${view === 'dashboard' ? (darkMode ? 'text-zinc-100 scale-110' : 'text-zinc-900 scale-110') : 'text-zinc-400 hover:text-zinc-500'}`}
        >
          <Home size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </button>
        <button 
          onClick={() => setView('manage')}
          className={`flex flex-col items-center gap-1 transition-all ${view === 'manage' ? (darkMode ? 'text-zinc-100 scale-110' : 'text-zinc-900 scale-110') : 'text-zinc-400 hover:text-zinc-500'}`}
        >
          <Plus size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Add</span>
        </button>
        <button 
          onClick={() => setView('settings')}
          className={`flex flex-col items-center gap-1 transition-all ${view === 'settings' ? (darkMode ? 'text-zinc-100 scale-110' : 'text-zinc-900 scale-110') : 'text-zinc-400 hover:text-zinc-500'}`}
        >
          <Settings size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Set</span>
        </button>
      </nav>
      
      <main className="container mx-auto max-w-5xl">
        {view === 'dashboard' && renderDashboard()}
        {view === 'manage' && renderManageQuotes()}
        {view === 'settings' && (
          <div className="max-w-xl mx-auto pt-24 px-6 animate-in slide-in-from-bottom-8 duration-700">
            <h2 className={`text-4xl font-bold tracking-tighter mb-3 transition-colors ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>Preferences</h2>
            <p className={`mb-12 text-lg transition-colors ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>Atur kapan kamu ingin mendapatkan inspirasi baru.</p>
            
            <div className={`border p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] transition-colors ${darkMode ? 'bg-zinc-900/40 border-zinc-800/60' : 'bg-white border-zinc-100'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl shadow-lg ${darkMode ? 'bg-zinc-100 text-zinc-900 shadow-none' : 'bg-zinc-900 text-white shadow-zinc-200'}`}>
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className={`font-bold transition-colors ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>Update Hour</h3>
                    <p className={`text-xs font-medium uppercase tracking-tight transition-colors ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Daily reset time</p>
                  </div>
                </div>
                <input 
                  type="time" 
                  value={refreshTime}
                  onChange={(e) => {
                    setRefreshTime(e.target.value);
                    localStorage.setItem('refresh_time', e.target.value);
                  }}
                  className={`border rounded-xl px-4 py-3 text-lg font-bold outline-none transition-all ${darkMode ? 'bg-zinc-950 border-zinc-800 focus:ring-4 ring-zinc-900/50 text-zinc-100' : 'bg-zinc-50 border-zinc-100 focus:ring-4 ring-zinc-50 text-zinc-900'}`}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Decorative Fixed Header/Footer + Pojok Kanan Atas Toggle Button */}
      <footer className="fixed top-0 left-0 w-full p-8 flex justify-between items-start pointer-events-none z-50">
        <div className={`text-[10px] font-black tracking-[0.3em] uppercase transition-colors pt-2.5 ${darkMode ? 'text-zinc-800' : 'text-zinc-300'}`}>
          Daily / Insp / v1.2
        </div>
        
        {/* Kontainer Gabungan Tanggal & Tombol di Pojok Kanan Atas */}
        <div className="flex items-center gap-6 pointer-events-auto">
          <div className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${darkMode ? 'text-zinc-700' : 'text-zinc-300'}`}>
            {new Date().toLocaleDateString('id-ID', { month: 'long', day: 'numeric' })}
          </div>
          
          {/* Tombol Sakelar Melayang Pojok Kanan Atas */}
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full border transition-all hover:scale-105 active:scale-95 ${darkMode ? 'bg-zinc-900 border-zinc-800 text-amber-400 hover:bg-zinc-800 hover:border-zinc-700' : 'bg-white border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:shadow-sm'}`}
            title={darkMode ? "Ubah ke Light Mode" : "Ubah ke Dark Mode"}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </footer>
    </div>
  );
}