import { useState, useEffect, useRef } from 'react';
import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { drawConnectors, drawLandmarks, HAND_CONNECTIONS } from '@mediapipe/drawing_utils';

// --- DATA REASONS ---
const loveReasons = [
  { id: 1, text: "The way your eyes crinkle when you genuinely laugh. It's the best sight in the world." },
  { id: 2, text: "How you always know exactly what to say when I've had a rough day, even without me saying a word." },
  { id: 3, text: "You never judge me, no matter what I say or do" },
  { id: 4, text: "The fact that you make even boring errands feel like a fun little adventure." },
  { id: 5, text: "Your kindness to strangers. It shows how beautiful your heart really is." },
  { id: 6, text: "How safe and calm I feel whenever I'm close to you. You're my safe spot." },
  { id: 7, text: "Your silly dance moves that you only show me." },
  { id: 8, text: "Because you support my dreams, no matter how crazy they sound." },
  { id: 9, text: "The way you get super focused when you're passionate about something." },
  { id: 10, text: "Your morning voice. (Yes, really)." },
  { id: 11, text: "Because you're the only person I want to share my secrets with." },
  { id: 12, text: "How you remember the little details I mentioned weeks ago." },
  { id: 13, text: "Your patience with me when I'm being stubborn." },
  { id: 14, text: "The way you look at me when you think I'm not noticing." },
  { id: 15, text: "You never make me feel small or unworthy." },
  { id: 16, text: "You're always willing to try new things and push yourself to be better." },
  { id: 17, text: "I love how you always make me an effort to show me how much you care." },
  { id: 18, text: "Your smile brightens up my entire day." },
  { id: 19, text: "I love your intelligence and your ability to think critically" },
  { id: 20, text: "You have a beautiful soul that radiates warmth and kindness." },
  { id: 21, text: "The way you steal my hoodie and somehow make it look better than I ever could." },
  { id: 22, text: "How you get excited over the tiniest things, and it makes me excited too." },
  { id: 23, text: "Because you always find a way to turn my worst mood into laughter." },
  { id: 24, text: "Because you make ordinary days feel extraordinary." },
  { id: 25, text: "Your hugs have this magical ability to make everything feel okay." },
  { id: 26, text: "The way you look at me like I’m the only person in the room." },
  { id: 27, text: "Because you’re my favorite notification every message from you makes my day." },
  { id: 28, text: "Because you’ve already changed the way I see the world, every laugh, every spark, every moment with you reminds me how beautiful life can be when you’re in it." },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-gray-900 font-sans selection:bg-[#E62429] selection:text-white overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className={`fixed left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 flex justify-between items-center px-6 md:px-12 backdrop-blur-xl border
        ${scrolled 
          ? 'top-4 w-[95%] md:w-[65%] py-4 bg-white/90 rounded-full border-white/50 shadow-2xl'
          : 'top-0 w-full py-8 bg-white/40 border-transparent'
        }
      `}>
        <div onClick={() => navigateTo('home')} className="text-2xl md:text-3xl font-serif font-black tracking-tighter text-[#0062FF] cursor-pointer group">
          LOVE<span className="text-[#E62429] group-hover:animate-pulse">.VERSE</span>
        </div>

        <div className="flex gap-6 md:gap-10 text-xs md:text-sm font-black uppercase tracking-[0.2em] text-gray-700">
          <button onClick={() => navigateTo('home')} className={`hover:text-[#E62429] transition-all ${currentPage === 'home' ? 'text-[#E62429] border-b-2 border-[#E62429]' : ''}`}>Dashboard</button>
          <button onClick={() => navigateTo('moments')} className={`hover:text-[#0062FF] transition-all ${currentPage === 'moments' ? 'text-[#0062FF] border-b-2 border-[#0062FF]' : ''}`}>Reasons</button>
          <button onClick={() => navigateTo('journal')} className={`hover:text-[#E62429] transition-all ${currentPage === 'journal' ? 'text-[#E62429] border-b-2 border-[#E62429]' : ''}`}>Journal</button>
        </div>
      </nav>

      <main>
        {currentPage === 'home' && <HomeView />}
        {currentPage === 'moments' && <MomentsView />}
        {currentPage === 'journal' && <JournalView />}
      </main>
    </div>
  );
}

// ==========================================
// HALAMAN 1: HOME (GABUNGAN HERO & DASHBOARD)
// ==========================================
function HomeView() {
  const [time, setTime] = useState(new Date());
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => { 
      setTime(new Date()); 
      const now = new Date(); 
      let val = new Date(now.getFullYear(), 1, 14); 
      if (now > val) val.setFullYear(now.getFullYear() + 1); 
      const diff = val - now; 
      setTimeLeft({ 
        days: Math.floor(diff / (1000 * 60 * 60 * 24)), 
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24), 
        minutes: Math.floor((diff / 1000 / 60) % 60), 
        seconds: Math.floor((diff / 1000) % 60) 
      }); 
    }, 1000); 
    return () => clearInterval(timer); 
  }, []);

  return (
    <div className="animate-fade-in bg-[#FDFCF8]">
      
      {/* SECTION 1: THE ULTIMATE HERO (THE ONE EXCEPTION + TILES) */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-4">
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
            <img src="https://images.unsplash.com/photo-1536890992765-f42a1ee1e2a8?q=80&w=2071&auto=format&fit=crop" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FDFCF8]"></div>
        </div>

        <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center">
            <span className="bg-[#0062FF]/10 text-[#0062FF] px-5 py-1.5 rounded-full text-[11px] font-black tracking-[0.4em] uppercase border border-[#0062FF]/20 mb-6">Mission: Valentine</span>
            <h1 className="text-6xl md:text-9xl font-serif font-black text-gray-900 mb-4 tracking-tighter leading-none">The One <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0062FF] to-[#E62429]">Exception.</span></h1>
            <p className="text-xl md:text-2xl font-medium text-gray-500 italic mb-12">"In every universe, there is always you."</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full md:w-[90%] mb-12 text-left">
              <div className="bg-white/70 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white shadow-xl hover:-translate-y-2 transition duration-500">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-3 h-3 rounded-full bg-[#E62429] animate-ping"></span>
                    <h3 className="text-sm font-black uppercase tracking-widest text-[#E62429]">Message_Log_01</h3>
                  </div>
                  <p className="text-gray-800 font-medium text-lg leading-loose">"Welcome to your space. I made this specifically for you because, honestly? You totally deserve it. I want you to know you mean the world to me, and I hope this little digital corner makes you feel super loved."</p>
              </div>
              <div className="bg-[#0062FF] backdrop-blur-xl p-10 rounded-[2.5rem] border border-[#0062FF] shadow-2xl text-white hover:-translate-y-2 transition duration-500 relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-[10rem] opacity-10 -rotate-12 pointer-events-none">🕸️</div>
                  <div className="flex items-center gap-3 mb-6 relative z-10"><span className="text-2xl">🌍</span><h3 className="text-sm font-black uppercase tracking-widest text-blue-200">You're My Everything</h3></div>
                  <p className="font-medium text-lg leading-loose opacity-90 relative z-10">"Every little thing I do, every dream I have, it all comes back to you. You're my safe spot, the one who makes my heart feel full. I'm so lucky to have you."</p>
                  <div className="mt-8 pt-4 border-t border-white/20 text-xs font-mono text-blue-100 flex justify-between relative z-10"><span>STATUS: LOCKED ON YOU</span><span>∞ TIMES</span></div>
              </div>
            </div>

            <div className="flex items-center gap-6 bg-white/80 px-8 py-3 rounded-full border border-white shadow-lg backdrop-blur-md mb-20">
              <span className="text-xs font-black uppercase text-gray-400 tracking-[0.3em]">Countdown</span>
              <div className="flex gap-6 font-mono font-black text-2xl text-[#E62429]">
                <span>{timeLeft.days}d</span><span>{timeLeft.hours}h</span><span>{timeLeft.minutes}m</span><span>{timeLeft.seconds}s</span>
              </div>
            </div>

            {/* --- DASHBOARD TILES SECTION (WINDOWS 8 x iOS) --- */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-min w-full text-left">
              {/* TILE 1: CLOCK (iOS Glass) */}
              <div className="md:col-span-2 bg-white/40 backdrop-blur-2xl p-12 rounded-[3.5rem] border border-white/50 shadow-sm flex flex-col justify-center">
                  <p className="text-[#E62429] font-black text-xs uppercase tracking-[0.4em] mb-4">Live System Time</p>
                  <h2 className="text-8xl md:text-9xl font-black tracking-tighter text-gray-900 leading-none">
                      {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                  </h2>
                  <p className="text-xl text-gray-400 font-bold mt-6 uppercase tracking-[0.5em]">{time.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</p>
              </div>

              {/* TILE 2: NOTIFICATION (iOS Dark) */}
              <div className="md:col-span-2 bg-[#1a1a1a] p-10 rounded-[3.5rem] shadow-2xl border border-white/10 flex flex-col justify-between relative overflow-hidden group">
                  <div className="flex items-center gap-4 mb-8">
                      <div className="w-14 h-14 bg-gradient-to-tr from-red-600 to-pink-500 rounded-3xl flex items-center justify-center text-3xl shadow-xl shadow-red-500/20">💬</div>
                      <div>
                          <h3 className="text-white font-black text-xl tracking-tight">System Message</h3>
                          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Earth-143 ● Just Now</p>
                      </div> 
                  </div>
                  <p className="text-gray-200 text-2xl leading-relaxed font-medium italic relative z-10">"You are the best thing that ever happened here—the spark that makes this whole space feel alive."</p>
                  <div className="absolute -right-10 -bottom-10 text-[15rem] opacity-5 rotate-12 group-hover:rotate-0 transition-all duration-1000">💌</div>
              </div>

              {/* TILE 3: MINI GALLERY */}
              <div className="md:col-span-1 bg-white p-6 rounded-[3rem] shadow-sm border border-gray-100 group cursor-pointer overflow-hidden">
                  <div className="w-full aspect-square rounded-[2.5rem] overflow-hidden relative">
                      <img src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-black text-xs uppercase tracking-widest">View</div>
                  </div>
              </div>

              {/* TILE 4: STATUS */}
              <div className="md:col-span-1 bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col justify-between">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Heart Rate</span>
                  <div className="text-5xl font-black text-[#E62429] animate-pulse">120<span className="text-sm ml-1 text-gray-500">BPM</span></div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden"><div className="bg-[#E62429] h-full w-[90%]"></div></div>
              </div>

              {/* TILE 5: SPIDER SENSE (Red Tile) */}
              <div className="md:col-span-2 bg-gradient-to-br from-[#E62429] to-[#b91c1c] p-12 rounded-[3.5rem] shadow-xl text-white relative overflow-hidden group">
                  <div className="absolute -bottom-20 -right-10 text-[18rem] opacity-10 rotate-12 group-hover:rotate-0 transition-all duration-1000">🕸️</div>
                  <h3 className="text-5xl font-black tracking-tighter mb-6 uppercase">The Pull</h3>
                  <p className="text-xl font-medium opacity-90 leading-relaxed">My gut was right—you’ve always been the one, and you always will be</p>
              </div>
            </div>
        </div>
      </section>

      {/* SECTION 2: OUR COLLECTION */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 px-4 md:px-10 bg-[#FDFCF8] z-20 overflow-hidden">
        
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-50 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto relative z-10 w-full">

          <h2 className="text-center text-4xl font-serif font-bold text-gray-900 mb-20">
            <span className="text-[#E62429]">The Chronicles</span> 
          </h2>

          {/* ⭐ GRID 3 x 2 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 place-items-center">

            <SlantedCard
              theme="red"
              icon="🕷️"
              title="The Sense"
              shortDesc="Intuition."
              fullDesc="I still remember when you first came into my life. It didn’t feel loud or dramatic, but somehow it felt different. Ada rasa nyaman yang muncul tanpa dipaksa, kayak semuanya ngalir aja. I didn’t expect you to become this important to me. But little by little, conversation by conversation, you started to mean more than just someone I talk to. Dari semua kemungkinan yang bisa terjadi, aku bersyukur semesta somehow mempertemukan aku sama kamu. And if I could go back to that very first moment, I think I would still choose to know you all over again."
              rotation="rotate-[-6deg]"
            />

            <SlantedCard
              theme="blue"
              icon="🕸️"
              title="The Trap"
              shortDesc="Caught In Your Web"
              fullDesc="I never noticed when it began. One moment we were just talking, and suddenly I was staying longer, smiling more, waiting for the next conversation. There’s something about you effortless yet impossible to ignore. The way you think, the way you care, it pulled me closer, not by force but naturally, like gravity. If this is your web, then maybe it isn’t a trap at all, but a place where I feel unexpectedly comfortable and strangely happy to stay."
              rotation="rotate-[4deg]"
            />

            <SlantedCard
              theme="red"
              icon="🏙️"
              title="The Team"
              shortDesc="Swinging Through Moments"
              fullDesc="Every conversation with you feels like swinging between buildings sometimes fast, sometimes calm, sometimes unpredictable, but always exciting. I love the simple things we share: random talks that last longer than planned, laughter at things only we’d get, and the quiet comfort when words aren’t even needed. It’s not about grand gestures, but the small steady moments that build something real. And somehow, those little moments with you have started to mean more than I expected. If time keeps moving like this, I wouldn’t mind continuing the swing as long as it’s with you beside me."
              rotation="rotate-[-3deg]"
            />

            {/* ⭐ SECTION 4 */}
            <SlantedCard
              theme="blue"
              icon="🛡️"
              title="Safe Between The Chaos"
              shortDesc="Comfort."
              fullDesc="Life is rarely calm noise, doubts, and battles are always there. Yet somewhere in that chaos, talking to you feels like finding a quiet rooftop in the middle of a crowded city. A place to breathe, to slow down, to be honest without judgment. I don’t expect you to carry my burdens, nor do I want to add weight to yours. What I hope for is simple: that we can be a place of rest for each other when the world feels overwhelming. Sometimes, just knowing someone is there is already enough."
              rotation="rotate-[-4deg]"
            />

            {/* ⭐ SECTION 5 */}
            <SlantedCard
              theme="red"
              icon="💫"
              title="The Gravity"
              shortDesc="Always Pulling Back"
              fullDesc="Life moves, priorities shift, moods change, and days don’t always feel easy. But there’s something steady in knowing that no matter how far our thoughts wander, there is still a quiet pull that brings us back into the same space. Not because we have to. Not because we feel forced to stay. But because somewhere along the way, choosing each other starts to feel familiar and safe. I don’t expect us to always think the same or react the same way. What I hope for is something simpler that when distance happens, emotionally or mentally, we don’t let it turn into silence. We let it become something we talk through, something we understand, something we grow from."
              rotation="rotate-[3deg]"
            />

            {/* ⭐ SECTION 6 */}
            <SlantedCard
              theme="blue"
              icon="🌌"
              title="The Forever Swing"
              shortDesc="No End Point"
              fullDesc="I don’t know where this path will lead, and I don’t need everything to be certain. What matters to me is knowing that we’re moving forward, learning each other as we go. Maybe we’ll move fast sometimes, maybe we’ll slow down and breathe. But as long as we keep choosing honesty, patience, and understanding, I think the journey itself will always feel meaningful."
              rotation="rotate-[-2deg]"
            />

          </div>
        </div>
      </section>

      {/* SECTION 3: REVEAL MIRROR */}
      <section className="py-20 flex flex-col items-center justify-center border-t border-gray-100 bg-[#FDFCF8]">
          <h2 className="text-4xl font-serif font-black mb-12 text-gray-900 uppercase tracking-tighter">The Reveal Mirror</h2>
          <HandTracker />
      </section>
    </div>
  );
}


// ==========================================
// HALAMAN 3: JOURNAL (ULTIMATE SCRAPBOOK - 4 PAGES)
// ==========================================
function JournalView() {
  const [journalPage, setJournalPage] = useState(1); 
  const inkColor = "text-[#4a4036]";
  
  return (
    <div className="pt-32 pb-20 px-2 md:px-8 min-h-screen bg-[#e8e0d5] bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] animate-fade-in-up flex flex-col items-center shadow-inner relative">
       
       <div className="text-center mb-12 relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif font-black text-[#3d362e] tracking-tighter underline decoration-wavy decoration-[#E62429]">
            Our Chronicles
          </h2>
          <p className="mt-4 text-[#5c5248] font-mono text-xs tracking-[0.4em] uppercase bg-white/60 px-6 py-2 rounded-full inline-block shadow-sm">Confidential Files • Top Secret</p>
       </div>

       {/* NAVIGASI HALAMAN (TOMBOL 1-4) */}
       <div className="flex gap-2 md:gap-4 mb-8 z-50 overflow-x-auto pb-2">
          {[1, 2, 3, 4].map((num) => (
            <button 
              key={num}
              onClick={() => setJournalPage(num)}
              className={`px-5 md:px-8 py-2 rounded-full font-black text-[10px] md:text-xs uppercase tracking-widest transition-all duration-300 ${
                journalPage === num 
                ? 'bg-[#E62429] text-white shadow-[0_10px_20px_-5px_rgba(230,36,41,0.4)] scale-110' 
                : 'bg-white/50 text-gray-500 hover:bg-white'
              }`}
            >
              Page 0{num}
            </button>
          ))}
       </div>

       {/* BUKU SCRAPBOOK */}
       <div className="relative w-full max-w-[1250px] min-h-[1600px] md:min-h-[1050px] bg-[#fdfbf7] rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col md:flex-row border-4 border-[#d7c4a1] overflow-hidden md:overflow-visible transition-all duration-500">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-60 pointer-events-none"></div>
          
          {/* Spiral Tengah */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 h-full w-16 bg-transparent z-[60] flex-col justify-evenly items-center py-6">
             {[...Array(20)].map((_, i) => (
                <div key={i} className="w-14 h-5 bg-gradient-to-b from-gray-400 to-gray-600 rounded-full shadow-lg border border-gray-700"></div>
             ))}
          </div>

          {/* --- LOGIKA HALAMAN --- */}
          
          {/* PAGE 1: ORIGINAL SCRAPBOOK */}
          {journalPage === 1 && (
            <>
              <div className="w-full md:w-1/2 p-10 relative border-b md:border-b-0 md:border-r border-[#d7c4a1]/60 bg-[#fffefae0] animate-fade-in">
                 <div className="absolute top-24 left-10 w-80 h-[450px] bg-[#d7c4a1]/40 -rotate-3 z-0 shadow-sm border-2 border-dashed border-[#b09a7a] p-6 flex flex-col">
                    <p className="font-mono text-[11px] text-[#8b5a2b] font-black uppercase tracking-widest border-b border-[#8b5a2b]/30 pb-3 mb-4">Draft_01.txt</p>
                    <p className="font-serif text-xs text-[#5c4033] leading-[2.4] text-justify opacity-80" style={{fontFamily: 'Courier New, monospace'}}>
                        It wasn't love at first sight, exactly. It was something more like familiarity. Like: "Oh, hello, it’s you. It’s been you all along."<br/><br/>
                        Every time we talk, I feel like I'm reading my favorite book for the first time. I don't know how the story ends, but I know I want to read every single page with you.
                    </p>
                    <div className="mt-auto pt-4 text-right font-handwriting text-2xl text-[#8b5a2b]/60 -rotate-6">forever yours,</div>
                 </div>

                 <div className="absolute top-[68%] left-[62%] transform -translate-x-1/2 -translate-y-1/2 w-[340px] bg-[#d7c4a1] p-8 pt-12 shadow-2xl rotate-[2deg] rounded-sm border-2 border-[#c0ad8d] z-20">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-10 bg-white/40 backdrop-blur-sm -rotate-1 shadow-sm border border-white/20"></div>
                    <div className="bg-[#fdfbf7] p-6 shadow-sm -mt-14 mb-4 relative z-10 border border-gray-200">
                       <p className={`font-serif italic ${inkColor} text-xs leading-[2] font-bold`}>
                          "It’s not selalu momen besar yang diingat. Kadang yang paling bermakna itu obrolan ringan, tawa yang lepas gitu aja, dan rasa nyaman yang ga perlu alasan."
                       </p>
                    </div>
                    <div className="absolute bottom-3 left-3 text-[10px] font-black uppercase tracking-[0.2em] text-red-900/40 border-2 border-red-900/20 px-3 py-1 rotate-1">Priority Mail</div>
                 </div>

                 <div className="absolute top-10 right-10 w-48 bg-white p-4 shadow-xl rotate-[12deg] border border-gray-100 z-10 group hover:rotate-0 transition-transform">
                    <div className="flex items-center gap-3 border-b border-gray-100 pb-3 mb-3">
                        <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-2xl shadow-lg">🌻</div>
                        <div className="leading-tight text-xs font-black uppercase tracking-tighter">Sunflower<br/><span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Post Malone</span></div>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="w-2/3 h-full bg-[#E62429]"></div></div>
                 </div>

                 <div className="absolute top-[65%] left-[10%] w-32 bg-white p-4 shadow-xl rotate-[-8deg] z-30 border border-gray-200 text-center">
                    <div className="text-xs text-red-600 font-black mb-2 uppercase">February</div>
                    <div className="grid grid-cols-7 text-[8px] gap-2 font-black"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span></span><span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span className="text-red-600 border-2 border-red-600 rounded-full w-5 h-5 flex items-center justify-center mx-auto transform -rotate-12 shadow-sm">
  14
</span></div>
                 </div>

                 <div className="absolute bottom-12 left-10 w-40 bg-orange-50 p-4 border-t-4 border-b-4 border-orange-200 rotate-[4deg] z-10 shadow-lg">
                    <div className="flex justify-between font-mono text-xs text-orange-800 font-black mb-1"><span>ME</span><span>➜</span><span>YOU</span></div>
                    <div className="text-[8px] text-center text-orange-600 font-bold uppercase tracking-widest">Boarding Pass: Soulmate</div>
                 </div>

                 <div className="absolute top-1/2 left-8 w-24 h-24 border-4 border-red-800/20 rounded-full flex items-center justify-center rotate-[-15deg] pointer-events-none z-0">
                    <div className="text-[10px] font-black text-red-800/30 text-center uppercase tracking-widest leading-tight">OFFICIAL<br/>LOVER</div>
                 </div>
              </div>

              <div className="w-full md:w-1/2 p-10 relative bg-[#fdfbf7] animate-fade-in">
                 <div className="relative inline-block mt-4 ml-6 z-30">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-48 h-10 bg-yellow-400/30 rotate-1 mix-blend-multiply"></div>
                    <h3 className={`font-serif font-black text-5xl ${inkColor} rotate-[-1deg] decoration-[#0062FF] underline decoration-4 underline-offset-8`}>Chapter: Us</h3>
                 </div>

                 <div className="absolute top-10 right-12 w-52 bg-white p-6 shadow-2xl rotate-[8deg] font-mono text-[11px] text-gray-700 border border-gray-100 z-40">
                    <div className="text-center border-b-2 border-dashed border-gray-200 pb-4 mb-4">
                        <h4 className="font-black text-sm text-black uppercase tracking-tighter">Official Receipt</h4>
                    </div>
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between"><span>Hugs</span><span>Unlimited</span></div>
                        <div className="flex justify-between"><span>Kisses</span><span>Unlimited</span></div>
                        <div className="flex justify-between font-black pt-4 border-t-2"><span>TOTAL</span><span>MY HEART</span></div>
                    </div>
                 </div>

                 <div className="absolute top-48 left-12 w-80 z-20 group">
                    <div className="absolute -left-8 top-8 w-20 h-10 bg-red-400/20 -rotate-12 border border-red-500/10 shadow-sm"></div>
                    <p className={`font-serif text-base ${inkColor} leading-[2] tracking-wide bg-white/95 p-10 rounded-lg shadow-2xl border border-gray-100`} style={{fontFamily: 'Courier New, monospace'}}>
                      "To me, you are not simply a gift. You are the reason the world feels less fragile, the heartbeat that makes time itself feel like a blessing."
                    </p>
                 </div>

                 <div className="absolute top-[65%] left-24 z-40 group cursor-pointer">
                    <div className="relative w-48 bg-white p-4 pb-12 shadow-2xl rotate-[-8deg] transition-all group-hover:rotate-0 z-50">
                        <div className="w-full aspect-square bg-gray-200 overflow-hidden"><img src="https://i.postimg.cc/w7mnb0yj/pict1.jpg" className="w-full h-full object-cover" /></div>
                        <p className={`font-handwriting text-center mt-6 ${inkColor} text-lg font-black tracking-tighter`}>us &lt;3</p>
                    </div>
                 </div>

                 <div className="absolute bottom-32 right-12 w-44 bg-white p-6 shadow-2xl rotate-[6deg] border border-blue-100 z-30" style={{backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '100% 24px'}}>
                    <h5 className={`font-black ${inkColor} text-xs mb-3 uppercase tracking-[0.2em] border-b-2 border-red-500/30 inline-block`}>To-Do:</h5>
                    <ul className={`text-[11px] ${inkColor} space-y-4 list-none pt-2 font-black`}>
                        <li>✔ Say "I Love You"</li><li>✔ Pampering You</li><li>☐ Stay Forever</li>
                    </ul>
                 </div>

                 {/* SPOTIFY LYRICS CARD - YELLOW */}
                 <div className="absolute top-[23%] right-[101%] z-30 group cursor-pointer">
                    <div className="relative w-64 bg-[#C87C28] rounded-2xl p-4 shadow-2xl rotate-[5deg] transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 border border-white/5">
                        <div className="flex items-center gap-3 mb-4">
                            <img src="https://www.coldplay.com/wp/wp-content/uploads/2015/11/art_parachutes.jpg" className="w-10 h-10 rounded shadow-lg overflow-hidden shrink-0" />
                            <div className="text-black text-left leading-tight">
                                <h4 className="font-bold text-sm">Yellow</h4>
                                <p className="text-[10px] opacity-80">Coldplay</p>
                            </div>
                        </div>
                        <h2 className="text-xl md:text-2xl font-black text-black leading-tight tracking-tight">Look at the stars<br/>Look how they<br/>shine for you</h2>
                    </div>
                 </div>

                 <div className="absolute top-1/2 right-6 z-[60] rotate-12 text-8xl drop-shadow-2xl animate-float">💐</div>
                 
                 <div className="absolute top-[28%] right-[22%] w-24 bg-white p-2 pb-5 shadow-[4px_4px_10px_rgba(0,0,0,0.3)] rotate-[6deg] z-30 border border-gray-100 hover:scale-110 transition-transform duration-300">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-6 bg-yellow-200/40 rotate-1 backdrop-blur-[1px] shadow-sm z-40"></div>
                    <div className="space-y-2">
                      <div className="w-full aspect-[4/5] bg-gray-900 overflow-hidden border-[3px] border-white shadow-inner">
                        <img src="https://i.postimg.cc/G4dpzB7J/pict2.jpg" className="w-full h-full object-cover grayscale contrast-125 opacity-90" />
                      </div>
                      <div className="w-full aspect-[4/5] bg-gray-900 overflow-hidden border-[3px] border-white shadow-inner">
                        <img src="https://i.postimg.cc/sQQf15x1/pict4.jpg" className="w-full h-full object-cover grayscale contrast-125 opacity-90" />
                      </div>
                      <div className="w-full aspect-[4/5] bg-gray-900 overflow-hidden border-[3px] border-white shadow-inner">
                        <img src="https://i.postimg.cc/2q3rXn4G/pict3.jpg" className="w-full h-full object-cover grayscale contrast-125 opacity-90" />
                      </div>
                    </div>
                    <div className="mt-3 text-center"><p className="font-mono text-[6px] text-gray-400 tracking-[0.2em] uppercase">2026</p></div>
                 </div>

                 <div className="absolute bottom-10 left-1/2 w-28 h-10 bg-white border-2 border-gray-400 rotate-[-4deg] flex items-center justify-center z-20 shadow-md p-1"><div className="w-full h-full bg-[repeating-linear-gradient(90deg,black,black_2px,transparent_2px,transparent_4px)] opacity-80"></div></div>
              </div>
            </>
          )}

          {/* PAGE 2: NARRATIVES */}
          {journalPage === 2 && (
            <>
              <div className="w-full md:w-1/2 p-12 relative border-b md:border-b-0 md:border-r border-[#d7c4a1]/60 bg-[#fffefae0] animate-fade-in">
                 <h3 className="font-serif font-black text-4xl text-[#3d362e] mb-10 border-b-2 border-dashed border-[#d7c4a1] pb-4 uppercase">The Narratives</h3>
                 <div className="space-y-6">
                    <p className="font-serif text-lg leading-loose text-gray-700 italic">
                      Aku kangen kamu dalam semua cara yang ga terlihat, di senyap sebelum aku tidur, di cahaya pagi menyingkap wajahku, namun justru menegaskan ketidakhadiranmu seperti pelukan yang tak pernah sampai. every little thing in my day somehow reminds me of you, a scent, a song, a fleeting memory dan tiba tiba senyum kamu muncul lagi di pikiran aku.
                    </p>
                    <p className="font-serif text-lg leading-loose text-gray-700 italic">
                      aku simpan suara kamu di hatiku, kayak melodi favorit yang selalu berputar lembut di semua hal yang aku lakukan. jarak memang membuat kita jauh, but honestly, it only makes me love you deeper, stronger, more real.
                    </p>
                    <p className="font-serif text-lg leading-loose text-gray-700 italic">
                      one day soon, semua “i miss you” ini bakal berubah jadi “i’m here now.” dan aku bakal peluk kamu se-erat mungkin, sampai dipisahin warga #jk. 
                    </p>
                    <p className="font-serif text-lg leading-loose text-gray-700 italic">
                      With warmth and gratitude, Ian.
                    </p>
                 </div>
                 <div className="absolute bottom-20 left-10 text-6xl opacity-30 rotate-12">📝</div>
              </div>
              <div className="w-full md:w-1/2 p-10 relative bg-[#fdfbf7] animate-fade-in flex flex-col items-center justify-center">
                 <div className="w-full aspect-[3/4] max-w-sm bg-gray-100 rounded-[2rem] shadow-xl border-8 border-white rotate-3 overflow-hidden">
                    <img src="https://i.pinimg.com/736x/59/a6/88/59a6882d98d668824f2aac254c4a69c8.jpg" className="w-full h-full object-cover" />
                 </div>
                 <p className="mt-6 font-mono text-[10px] text-gray-400 uppercase tracking-widest italic">LOVE PASSES // VALID FOREVER</p>
              </div>
            </>
          )}

          {/* PAGE 3: MORE TEXT & DECORATION */}
          {journalPage === 3 && (
            <>
              <div className="w-full md:w-1/2 p-12 relative border-b md:border-b-0 md:border-r border-[#d7c4a1]/60 bg-[#fffefae0] animate-fade-in">
                 <div className="bg-white/50 p-10 rounded-[2rem] shadow-inner border border-white">
                    <p className="font-serif text-lg leading-loose text-gray-700 italic">
                      Aku bersyukur semesta mempertemukan kita, karena dari caramu hadir aku belajar bahwa cahaya bisa datang dalam bentuk manusia. Semoga setiap langkahmu selalu ditemani bintang yang menuntunmu ke arah kebaikan, dan semoga langit tak pernah berhenti menurunkan hujan keberkahan untukmu. Aku berdoa agar hatimu tetap teduh seperti senja yang menenangkan, dan setiap mimpi yang kamu simpan tumbuh mekar seperti bunga yang tak pernah layu. Semoga setiap luka yang pernah singgah berubah jadi jalan menuju kekuatan, dan setiap doa yang kamu bisikkan di malam sunyi dijawab dengan jawaban terbaik. Aku berharap semoga kamu selalu merasa dicintai, dihargai, dan tidak pernah berjalan sendirian karena semesta akan selalu menemukan cara untuk menjagamu.
                    </p>
                    <p className="mt-6 font-serif text-lg leading-loose text-gray-700 italic">
                      Thank you for being you. For every laugh, every stubborn moment, every spark of kindness, and every little thing that makes you irreplaceable to me. All these reasons are just pieces of the bigger truth: I love you not for what you do, but for who you are, and I’ll never stop being grateful that it’s you I get to love.</p>
                 </div>
                 <div className="absolute top-10 right-10 text-4xl opacity-20 rotate-12">🕊️</div>
              </div>
              <div className="w-full md:w-1/2 p-10 relative bg-[#fdfbf7] animate-fade-in">
                 <div className="w-full h-full flex flex-col items-center justify-center gap-10">
                    <div className="w-64 h-64 bg-[#E62429]/5 rounded-full flex items-center justify-center relative">
                        <div className="absolute inset-0 border-2 border-dashed border-[#E62429]/20 rounded-full animate-spin-slow"></div>
                        <span className="text-9xl drop-shadow-lg">❤️</span>
                    </div>
                    <p className="text-center font-serif text-[#3d362e] text-2xl italic max-w-xs">
                      "In every page, there is a piece of you."
                    </p>
                 </div>
              </div>
            </>
          )}

          {/* PAGE 4: RESERVED MEMORY */}
          {journalPage === 4 && (
            <>
              <div className="w-full md:w-1/2 p-12 relative border-b md:border-b-0 md:border-r border-[#d7c4a1]/60 bg-[#fffefae0] animate-fade-in flex items-center justify-center">
                 <div className="text-center">
                    <h3 className="font-serif font-black text-4xl text-[#3d362e] mb-4 uppercase tracking-tighter">To Be Continued...</h3>
                    <div className="w-20 h-1 bg-[#E62429] mx-auto mb-6"></div>
                    <p className="font-serif italic text-xl text-gray-600 max-w-xs leading-relaxed">
                      "Karena cerita kita belum selesai, dan setiap detiknya layak untuk dicatat."
                    </p>
                 </div>
              </div>
              <div className="w-full md:w-1/2 p-10 relative bg-[#fdfbf7] animate-fade-in flex flex-col items-center justify-center">
                 <div className="w-full max-w-sm aspect-video bg-gray-50 rounded-[2.5rem] border-4 border-dashed border-[#d7c4a1] flex flex-col items-center justify-center text-[#d7c4a1] group hover:border-[#E62429] hover:bg-red-50 transition-all cursor-pointer">
                    <span className="text-6xl group-hover:scale-125 transition-transform mb-4 drop-shadow-sm">📸</span>
                    <span className="font-mono text-xs font-black uppercase tracking-[0.3em] text-center px-4">Reserved for new memory</span>
                 </div>
                 <p className="mt-10 text-center font-serif text-[#5c5248] text-xl font-medium italic opacity-70 px-10">
                   "Because one page isn't enough to hold everything I want to tell you."
                 </p>
                 <div className="absolute bottom-10 right-10 text-4xl opacity-20 rotate-[-15deg]">✍️</div>
              </div>
            </>
          )}

       </div>
    </div>
  );
}

// ==========================================
// HALAMAN 2: THE REASONS (CARDS)
// ==========================================
function MomentsView() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const handleNext = () => setCurrentIndex((prevIndex) => (prevIndex + 1) % loveReasons.length);
  const currentReason = loveReasons[currentIndex];

  return (
    <div className="pt-32 pb-0 px-6 min-h-screen bg-[#FDFCF8] flex flex-col items-center justify-between relative overflow-hidden">
       
       {/* --- AREA ATAS: JUDUL & KARTU --- */}
       <div className="flex flex-col items-center z-20 w-full mb-10">
           <h2 className="text-4xl md:text-7xl font-serif font-black text-[#E62429] mb-8 uppercase tracking-tighter text-center drop-shadow-sm">Reasons Why</h2>
           
           <div 
             onClick={handleNext}
             className="w-full max-w-md h-[450px] md:h-[500px] bg-white rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(230,36,41,0.15)] border border-red-50 p-8 md:p-10 flex flex-col justify-between cursor-pointer group hover:-translate-y-4 transition-all duration-500 relative bg-white/80 backdrop-blur-sm"
           >
               <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                  <h3 className="text-2xl font-black text-[#E62429] uppercase tracking-widest">#{currentReason.id}</h3>
                  <div className="text-4xl group-hover:scale-125 group-active:scale-95 transition duration-300">❤️</div>
               </div>
               
               <div className="flex-grow flex items-center justify-center py-6">
                 <p className="text-xl md:text-3xl font-serif text-gray-800 leading-relaxed font-medium italic text-center">
                   "{currentReason.text}"
                 </p>
               </div>
               
               <div className="text-xs font-black text-gray-300 uppercase tracking-[0.3em] text-center border-t border-gray-50 pt-4 group-hover:text-[#E62429] transition-colors">
                  Tap for next reason →
               </div>
           </div>
       </div>

       {/* --- FILLER DEKORASI (PENGHUBUNG TENGAH) --- */}
       <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-[60%] left-[10%] text-3xl opacity-10 animate-bounce duration-[3000ms]">🌱</div>
          <div className="absolute top-[65%] right-[15%] text-2xl opacity-10 rotate-12">🌿</div>
          <div className="absolute top-[70%] left-[40%] text-xl opacity-10 -rotate-6">🍀</div>
       </div>

       {/* --- AREA BAWAH: KEBUN BUNGA + TANAH EKSTENSI --- */}
       <div className="w-full relative z-10 mt-auto">
          <ScrollBloomingGarden />
          
          {/* 🔥 INI FIX NYA: TANAH TAMBAHAN DI PALING BAWAH 🔥 */}
          {/* Div ini nutupin area putih di bawah bunga biar jadi hijau semua */}
          <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-t from-[#14532d]/10 to-transparent translate-y-full"></div> 
       </div>

       {/* --- LAPISAN TANAH ABADI (INFINITE GROUND) --- */}
       {/* Ini lapisan paling belakang di bagian bawah, maksa warnanya jadi hijau pudar */}
       <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#dcfce7] via-[#f0fdf4] to-transparent z-0 pointer-events-none"></div>
    </div>
  );
}

// ==========================================
// KOMPONEN TAMBAHAN: SCROLL-ACTIVATED BLOOMING GARDEN
// ==========================================
function ScrollBloomingGarden() {
  const [bloomedCount, setBloomedCount] = useState(0);
  const gardenRef = useRef(null);

  const flowers = [
    { id: 1, type: "🌹", left: "5%", height: "h-40", color: "from-red-600 to-rose-400", rot: "-rotate-3", delay: 100 },
    { id: 2, type: "🌻", left: "18%", height: "h-56", color: "from-yellow-500 to-orange-400", rot: "rotate-2", delay: 300 },
    { id: 3, type: "🌷", left: "30%", height: "h-32", color: "from-pink-500 to-fuchsia-400", rot: "-rotate-1", delay: 500 },
    { id: 4, type: "🌼", left: "42%", height: "h-48", color: "from-yellow-300 to-amber-300", rot: "rotate-3", delay: 700 },
    { id: 5, type: "🌺", left: "55%", height: "h-36", color: "from-red-400 to-pink-400", rot: "-rotate-2", delay: 900 },
    { id: 6, type: "💐", left: "68%", height: "h-44", color: "from-purple-500 to-violet-400", rot: "rotate-1", delay: 1100 },
    { id: 7, type: "🪷", left: "80%", height: "h-32", color: "from-pink-400 to-rose-300", rot: "-rotate-3", delay: 1300 },
    { id: 8, type: "💮", left: "92%", height: "h-40", color: "from-red-500 to-orange-400", rot: "rotate-2", delay: 1500 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Mulai mekar satu per satu dengan jeda
          flowers.forEach((flower, index) => {
            setTimeout(() => {
              setBloomedCount((prev) => Math.min(prev + 1, flowers.length));
            }, flower.delay);
          });
          observer.disconnect(); // Berhenti observasi setelah mekar
        }
      },
      { threshold: 0.3 } // Mekar saat 30% elemen terlihat
    );

    if (gardenRef.current) {
      observer.observe(gardenRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={gardenRef} className="relative w-full h-80 flex justify-center items-end overflow-hidden pb-10">
      {flowers.map((flower, index) => {
        const isBloomed = index < bloomedCount;
        return (
          <div 
            key={flower.id} 
            className="absolute bottom-0 transition-all duration-1000 ease-in-out origin-bottom group"
            style={{ left: flower.left }}
          >
            {/* TANGKAI BERSINAR */}
            <div 
              className={`w-1.5 md:w-2.5 bg-gradient-to-t from-green-800 via-green-600 to-green-400 rounded-full mx-auto origin-bottom transition-all duration-[1500ms] ease-out ${isBloomed ? `${flower.height} ${flower.rot}` : 'h-0 scale-y-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Efek Glow Tangkai */}
              <div className={`absolute inset-0 bg-green-400 blur-md opacity-50 ${isBloomed ? 'animate-pulse-slow' : 'opacity-0'}`}></div>
            </div>

            {/* DAUN KIRI & KANAN */}
            <div className={`absolute bottom-10 -left-4 w-6 h-6 bg-green-600/80 rounded-tr-full rounded-bl-full transform -rotate-45 transition-all duration-1000 delay-[500ms] ${isBloomed ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}></div>
            <div className={`absolute bottom-16 -right-3 w-5 h-5 bg-green-600/80 rounded-tl-full rounded-br-full transform rotate-45 transition-all duration-1000 delay-[700ms] ${isBloomed ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}></div>

            {/* BUNGA MEKAR DENGAN EFEK GLOW & PARTIKEL */}
            <div 
              className={`absolute -top-8 left-1/2 -translate-x-1/2 transition-all duration-[2000ms] cubic-bezier(0.34, 1.56, 0.64, 1) ${isBloomed ? 'scale-100 opacity-100 translate-y-0' : 'scale-0 opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 150 + 500}ms` }}
            >
              <div className={`text-5xl md:text-6xl drop-shadow-[0_0_15px_rgba(255,255,255,0.6)] bg-gradient-to-br ${flower.color} bg-clip-text text-transparent animate-float`}>
                {flower.type}
              </div>
              {/* Partikel Cahaya di Sekitar Bunga */}
              <div className={`absolute -inset-4 bg-gradient-to-r ${flower.color} opacity-20 blur-xl rounded-full animate-pulse-slow mix-blend-screen`}></div>
            </div>
          </div>
        )
      })}
      
      {/* Rumput & Tanah Bercahaya di Bawah */}
      <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-green-900/40 via-green-600/20 to-transparent blur-xl"></div>
      <div className="absolute -bottom-10 w-full h-20 bg-gradient-to-t from-green-800 to-transparent opacity-30 blur-2xl"></div>
    </div>
  );
}

// ==========================================
// KOMPONEN HAND TRACKER
// ==========================================
function HandTracker() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [message, setMessage] = useState("Waiting...");

  useEffect(() => {
    const hands = new Hands({ locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}` });
    hands.setOptions({ maxNumHands: 1, modelComplexity: 1, minDetectionConfidence: 0.6, minTrackingConfidence: 0.5 });
    
    hands.onResults((results) => {
        const ctx = canvasRef.current.getContext('2d');
        ctx.fillStyle = '#FFFFFF'; 
        ctx.fillRect(0, 0, 320, 180);

        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          const lm = results.multiHandLandmarks[0];
          
          // Gambar titik-titik tangan
          drawConnectors(ctx, lm, HAND_CONNECTIONS, { color: '#0062FF', lineWidth: 2 }); 
          drawLandmarks(ctx, lm, { color: '#E62429', lineWidth: 1, radius: 2 });

          // --- BAGIAN PENTING: HITUNG JARI ---
          let fingerCount = 0;

          // 1. Ibu Jari (Thumb)
          if (lm[4].x < lm[3].x - 0.01) fingerCount++; 
          // 2. Telunjuk (Index)
          if (lm[8].y < lm[6].y) fingerCount++;
          // 3. Jari Tengah (Middle)
          if (lm[12].y < lm[10].y) fingerCount++;
          // 4. Jari Manis (Ring)
          if (lm[16].y < lm[14].y) fingerCount++;
          // 5. Kelingking (Pinky)
          if (lm[20].y < lm[18].y) fingerCount++;

          // --- BARU MASUK KE PESAN ---
          if (fingerCount === 1) setMessage("You're kinda my comfort person. The one I instinctively look for when my day feels heavy");
          else if (fingerCount === 2) setMessage("It's funny how it slowly turned into 'us'. Two people, two different worlds but somehow everything feels easier when you're here ");
          else if (fingerCount === 3) setMessage("I love you. Not just in big dramatic ways, but in the quiet ones too... like wanting to tell you random things, or missing you for no reason at all");
          else if (fingerCount === 4) setMessage("Being close to you feels steady. Not overwhelming, not forced just calm in a way that makes me want to stay");
          else if (fingerCount === 5) setMessage("Happy Valentine's, my favorite person, my sweetheart. Being with you feels safe, exciting, soft, and real all at once and honestly, i wouldn't trade that for anything");
          else setMessage("Show me your hand. I promise I'll make it worth it.");
          
        } else {
          setMessage("Waiting...");
        }
    });

    if (videoRef.current) {
      new Camera(videoRef.current, {
        onFrame: async () => { if (videoRef.current) await hands.send({ image: videoRef.current }); },
        width: 640, height: 360,
      }).start();
    }
  }, []);

  return (
    <div className="flex flex-col items-center">
        <video ref={videoRef} className="hidden" />
        
        {/* Box Kamera */}
        <canvas 
          ref={canvasRef} 
          width={320} 
          height={180} 
          className="rounded-[2.5rem] border-4 border-white shadow-2xl mb-10 bg-gray-50" 
        />
        
        {/* Teks Pesan - Font Diganti ke Serif Italic */}
        <div className="max-w-4xl min-h-[80px] flex items-center justify-center px-4">
          <h1 className="text-xl md:text-3xl font-serif italic text-gray-800 tracking-tight text-center leading-tight transition-all duration-500 ease-in-out">
            {message}
          </h1>
        </div>
    </div>
  );
}

// ==========================================
// HELPERS
// ==========================================
function SlantedCard({ theme, icon, title, shortDesc, fullDesc, rotation, zIndex = "z-0" }) {
  const bgColor = theme === 'red' ? 'bg-[#E62429]' : 'bg-[#0062FF]';
  return (
    <div className={`relative group w-full max-w-[300px] ${rotation} hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer ${zIndex}`}>
        <div className="absolute -top-6 -right-4 text-5xl drop-shadow-lg transform rotate-12 group-hover:rotate-0 transition-all duration-500 z-10">{icon}</div>
        <div className={`${bgColor} text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden flex flex-col gap-4 min-h-[400px]`}>
            <h3 className="text-3xl font-black tracking-tight leading-none uppercase">{title}</h3>
            <p className="font-bold text-lg opacity-90">{shortDesc}</p>
            <div className="w-full h-0.5 bg-white/20 my-2"></div>
            <p className="text-sm leading-relaxed font-medium text-white/90">{fullDesc}</p>
        </div>
    </div>
  );
}