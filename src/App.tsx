import { 
  TacticalSatellite, 
  TacticalLayers, 
  TacticalCpu, 
  TacticalHistory, 
  TacticalShield, 
  TacticalBuilding, 
  TacticalZap, 
  TacticalTerminal, 
  TacticalGlobe, 
  TacticalUsers, 
  TacticalTarget, 
  TacticalLandmark, 
  TacticalEye, 
  TacticalActivity, 
  TacticalMenu, 
  TacticalX, 
  TacticalArrowRight, 
  TacticalArrowUpRight, 
  TacticalChevronRight 
} from './components/TacticalIcons';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import Hls from 'hls.js';

function Preloader() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('INITIALIZING UPLINK');
  const [displayValue, setDisplayValue] = useState('0');
  const [systemLogs, setSystemLogs] = useState<string[]>([]);

  const statuses = [
    'ACQUIRING SATELLITE FEED',
    'DECRYPTING DATA STREAMS',
    'CALIBRATING GEOSPATIAL GRID',
    'ESTABLISHING SECURE CONNECTION',
    'READY'
  ];

  const logs = [
    'CORE_SYS: OK',
    'NET_LINK: SECURE',
    'ENC_V3: ACTIVE',
    'GEO_SYNC: 99.8%',
    'AUTH_NODE: VERIFIED',
    'SIGNAL: OPTIMAL'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Randomize progress speed for a more "realistic" feel
        const step = Math.random() > 0.8 ? 2 : 1;
        return Math.min(prev + step, 100);
      });
    }, 30);

    const statusInterval = setInterval(() => {
      setStatus(prev => {
        const currentIndex = statuses.indexOf(prev);
        if (currentIndex < statuses.length - 1) {
          return statuses[currentIndex + 1];
        }
        return prev;
      });
    }, 800);

    const logInterval = setInterval(() => {
      setSystemLogs(prev => {
        if (prev.length >= 4) return prev;
        return [...prev, logs[Math.floor(Math.random() * logs.length)]];
      });
    }, 400);

    return () => {
      clearInterval(interval);
      clearInterval(statusInterval);
      clearInterval(logInterval);
    };
  }, []);

  useEffect(() => {
    if (progress < 100) {
      setDisplayValue(progress.toString());
    } else {
      const timer1 = setTimeout(() => setDisplayValue('1'), 800);
      const timer2 = setTimeout(() => setDisplayValue('BRAVO1ALPHA'), 1600);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black font-mono text-white overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      
      <motion.div 
        animate={{ y: ['-100%', '100%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 h-[20vh] bg-gradient-to-b from-transparent via-white/[0.03] to-transparent pointer-events-none"
      />

      {/* Side HUD Elements */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4">
        {systemLogs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[8px] tracking-[0.2em] text-white/20"
          >
            {`> ${log}`}
          </motion.div>
        ))}
      </div>

      <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-1">
        <div className="text-[8px] tracking-[0.2em] text-white/20 uppercase">Lat: 50.4501° N</div>
        <div className="text-[8px] tracking-[0.2em] text-white/20 uppercase">Lon: 30.5234° E</div>
        <div className="h-12 w-[1px] bg-white/10 my-2" />
        <div className="text-[8px] tracking-[0.2em] text-white/20 uppercase">Alt: 179m</div>
      </div>
      
      <div className="relative flex flex-col items-center">
        {/* Circular HUD Ring */}
        <div className="absolute -inset-16 flex items-center justify-center pointer-events-none">
          <svg className="w-full h-full rotate-[-90deg]">
            <circle
              cx="50%"
              cy="50%"
              r="48%"
              className="stroke-white/[0.03] fill-none"
              strokeWidth="1"
            />
            <motion.circle
              cx="50%"
              cy="50%"
              r="48%"
              className="stroke-white/20 fill-none"
              strokeWidth="1"
              strokeDasharray="100 1000"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        <div className="relative w-80">
          {/* Main Display Area */}
          <div className="mb-12 flex flex-col items-center">
            <div className="mb-6 h-24 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {progress < 100 ? (
                  <motion.div
                    key="counter"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-7xl font-black tracking-tighter text-white font-mono"
                  >
                    {progress}
                  </motion.div>
                ) : (
                  <motion.div
                    key={displayValue}
                    initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`font-black tracking-tighter text-white whitespace-nowrap ${
                      displayValue.length > 3 ? 'text-4xl' : 'text-7xl'
                    }`}
                  >
                    {displayValue}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="text-center">
              <motion.div 
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[10px] font-bold tracking-[0.4em] text-white/40 mb-2 uppercase"
              >
                Tactical Intelligence Node
              </motion.div>
              <div className="text-[8px] tracking-[0.2em] text-white/10 uppercase">
                B1A_SECURE_UPLINK_V2.4 // {progress}%
              </div>
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="relative p-1 border border-white/5 rounded-sm">
            <div className="relative h-[2px] w-full bg-white/5 overflow-hidden">
              <motion.div 
                className="absolute left-0 top-0 h-full bg-white"
                style={{ width: `${progress}%` }}
              />
              {/* Scanning line */}
              <motion.div
                animate={{ left: ['-10%', '110%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 h-full w-20 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="h-1 w-1 rounded-full bg-white/40 animate-pulse" />
              <div className="text-[9px] tracking-[0.2em] text-white/60 uppercase">{status}</div>
            </div>
            <div className="text-[8px] tracking-[0.3em] text-white/20 uppercase font-mono">
              SYS_READY
            </div>
          </div>
        </div>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-12 left-12 h-8 w-8 border-l border-t border-white/10" />
      <div className="absolute top-12 right-12 h-8 w-8 border-r border-t border-white/10" />
      <div className="absolute bottom-12 left-12 h-8 w-8 border-l border-b border-white/10" />
      <div className="absolute bottom-12 right-12 h-8 w-8 border-r border-b border-white/10" />

      {/* Bottom info */}
      <div className="absolute bottom-12 left-12 flex items-center gap-3">
        <TacticalTerminal className="h-3 w-3 text-white/20" />
        <div className="text-[7px] tracking-[0.3em] text-white/10 uppercase">
          SECURE_ENCRYPTION_ACTIVE // B1A_PROTOCOL_7
        </div>
      </div>
    </motion.div>
  );
}

function VideoBackground({ src, y }: { src: string, y: any }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    const startVideo = () => {
      console.log("Video metadata loaded, attempting play...");
      video.play().catch(err => console.error("Playback failed:", err));
    };

    const isHLS = src.includes('.m3u8');

    if (isHLS) {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
        video.addEventListener('loadedmetadata', startVideo);
      } else if (Hls.isSupported()) {
        hls = new Hls({
          autoStartLoad: true,
          startLevel: 10, // Force high level from the start (Hls.js will cap to max available)
          abrEwmaDefaultEstimate: 20000000, // 20Mbps initial estimate
          testBandwidth: false, // Skip bandwidth testing to avoid starting low
          capLevelToPlayerSize: false,
          enableWorker: true,
          maxBufferLength: 30,
          maxMaxBufferLength: 60,
        });
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          console.log("HLS Manifest parsed");
          if (hls && hls.levels.length > 0) {
            const maxLevel = hls.levels.length - 1;
            hls.currentLevel = maxLevel;
            hls.loadLevel = maxLevel;
            hls.nextLevel = maxLevel;
          }
          startVideo();
        });
        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error("HLS Error:", data);
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                hls?.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                hls?.recoverMediaError();
                break;
              default:
                hls?.destroy();
                break;
            }
          }
        });
      }
    } else {
      // Standard video format (mp4, etc.)
      video.src = src;
      video.addEventListener('loadedmetadata', startVideo);
    }

    return () => {
      if (hls) hls.destroy();
      video.removeEventListener('loadedmetadata', startVideo);
    };
  }, [src]);

  return (
    <motion.div 
      style={{ y }}
      className="absolute inset-x-0 top-0 z-0 h-[160vh]"
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover opacity-100"
      />
      {/* Simplified Overlays */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_90%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
      
      {/* Bottom Fade Out - Transitions video to solid black */}
      <div className="absolute bottom-0 left-0 right-0 h-[80vh] bg-gradient-to-t from-black via-black/80 to-transparent" />

      {/* Tactical Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
    </motion.div>
  );
}

function ScrambleText({ text, delay = 0, trigger = true, speed = 1 }: { text: string, delay?: number, trigger?: boolean, speed?: number }) {
  const [displayText, setDisplayText] = useState('');
  const chars = '!@#$%^&*()_+1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const hasAnimated = useRef(false);
  
  useEffect(() => {
    if (!trigger || hasAnimated.current) return;
    
    let iteration = 0;
    let interval: any = null;
    
    const timeout = setTimeout(() => {
      hasAnimated.current = true;
      interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((letter, index) => {
              if (letter === " ") return " ";
              if (index < iteration) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
        }

        iteration += speed;
      }, 30);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, trigger, speed]);

  return <>{displayText || text.split('').map(() => chars[Math.floor(Math.random() * chars.length)]).join('')}</>;
}

const VIDEO_URL = 'https://imagine-public.x.ai/imagine-public/share-videos/d6be8b7b-a399-422e-85c7-9a0083811b0e_hd.mp4?cache=1';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const aboutRef = useRef(null);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = ['SERVICES', 'INDUSTRIES', 'TRAINING', 'FAQ', 'CONTACT'];
  const partners = ['Vantor', 'SatVu', 'Burevii', 'Mohoc', '360Lab'];
  const videoUrl = VIDEO_URL;

  // Parallax Setup
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
  const contentY = useTransform(scrollY, [0, 1000], [0, -50]);

  const { scrollYProgress: aboutScrollProgress } = useScroll({
    target: aboutRef,
    offset: ["start 0.5", "start 0.1"]
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.215, 0.61, 0.355, 1] as const, // subtle cubic-bezier
      },
    },
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      <motion.div
        initial="hidden"
        animate={isLoading ? "hidden" : "visible"}
        variants={containerVariants}
      >
        {/* Side Tactical Lines */}
        <div className="fixed left-6 top-0 bottom-0 w-[1px] bg-white/5 z-[45] hidden xl:block" />
        <div className="fixed right-6 top-0 bottom-0 w-[1px] bg-white/5 z-[45] hidden xl:block" />
        <div className="fixed left-12 top-0 bottom-0 w-[1px] bg-white/[0.02] z-[45] hidden 2xl:block" />
        <div className="fixed right-12 top-0 bottom-0 w-[1px] bg-white/[0.02] z-[45] hidden 2xl:block" />

        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 p-4 lg:p-6">
        <div className="mx-auto max-w-7xl">
          <div className="relative flex h-14 items-center justify-between rounded-sm border border-white/10 bg-black/40 px-8 backdrop-blur-3xl shadow-2xl">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="text-xl font-black tracking-tighter text-white">
                BRAVO<span className="text-white/40">1</span>ALPHA
              </div>
            </div>

            {/* Nav Links */}
            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="group flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-white/40 transition-colors hover:text-white"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="flex items-center gap-6">
              <a
                href="#contact"
                className="group relative flex items-center gap-2 border border-white bg-white px-4 py-2 text-[9px] font-bold tracking-[0.2em] text-black transition-all hover:bg-white/90 rounded-sm font-mono"
              >
                {/* Tactical corners */}
                <div className="absolute -left-[1px] -top-[1px] h-1.5 w-1.5 border-l border-t border-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute -right-[1px] -bottom-[1px] h-1.5 w-1.5 border-r border-b border-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
                
                GET IN TOUCH
                <TacticalArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-black/40 group-hover:text-black" />
              </a>
              
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-white/60 hover:text-white md:hidden"
              >
                {isMenuOpen ? <TacticalX className="h-6 w-6" /> : <TacticalMenu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-4 px-6 py-8">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium tracking-widest text-white/60 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative flex min-h-screen flex-col pt-32 pb-8">
        {/* Background Video & Overlays with Parallax */}
        <VideoBackground src={videoUrl} y={backgroundY} />

        {/* Section 1 — Hero */}
        <motion.section 
          style={{ y: contentY }}
          className="relative z-10 flex flex-grow flex-col justify-center"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="max-w-4xl">
              <motion.div variants={itemVariants} className="mb-6 flex flex-wrap gap-3">
                {[
                  { icon: TacticalGlobe, label: 'GEOSPATIAL INTELLIGENCE' },
                  { icon: TacticalShield, label: 'DEFENCE' },
                  { icon: TacticalLandmark, label: 'GOVERNMENT' }
                ].map((tag) => (
                  <div
                    key={tag.label}
                    className="relative flex items-center gap-2 bg-white/5 backdrop-blur-md px-3 py-1.5 border border-white/5 rounded-[2px]"
                  >
                    <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-white/10" />
                    <tag.icon className="h-3 w-3 text-white/30" />
                    <span className="text-[9px] font-bold tracking-[0.15em] text-white/40 uppercase font-mono">
                      {tag.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              <motion.h1 
                variants={itemVariants}
                className="mb-4 text-3xl font-light leading-[1.05] tracking-tight sm:text-4xl md:text-6xl lg:text-7xl"
              >
                Operational intelligence.<br />
                <span className="text-white/30 italic">Delivered instantly.</span>
              </motion.h1>

              <motion.div 
                variants={itemVariants}
                className="mb-6 max-w-xl space-y-1 text-sm font-light leading-relaxed text-white/50 sm:text-base md:text-lg"
              >
                <p>Advanced geospatial solutions for industry and government.</p>
                <p>Actionable data for mission-critical decisions.</p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.a
                  href="#contact"
                  className="group relative inline-flex items-center gap-4 border border-white/10 bg-white/5 px-6 py-3 text-[10px] font-bold tracking-[0.3em] text-white transition-all hover:bg-white/10 rounded-sm font-mono"
                >
                  {/* Tactical corners */}
                  <div className="absolute -left-[1px] -top-[1px] h-2 w-2 border-l border-t border-white/40 opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute -right-[1px] -bottom-[1px] h-2 w-2 border-r border-b border-white/40 opacity-0 transition-opacity group-hover:opacity-100" />
                  
                  <span className="relative z-10">GET IN TOUCH</span>

                  <div className="relative z-10 flex h-6 w-6 items-center justify-center border border-white/10 bg-white/5">
                    <TacticalArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Section 2 — Partners */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12"
        >
          <div className="py-12">
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
              <div className="text-[9px] font-bold tracking-[0.4em] text-white/20 uppercase shrink-0">
                TRUSTED BY
              </div>
              
              <div className="grid w-full flex-1 grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {partners.map((partner, index) => (
                  <motion.div
                    key={partner}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.6 }}
                    className="flex h-20 items-center justify-center rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-xl transition-all"
                  >
                    <div className="text-[11px] font-black tracking-tighter text-white/20 uppercase grayscale">
                      {partner}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* About Section */}
      <section 
        id="about" 
        ref={aboutRef}
        className="relative z-10 bg-black py-32 border-t border-white/5"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8 flex items-center gap-4">
                <div className="h-[1px] w-12 bg-white/20" />
                <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase font-mono">
                  ABOUT
                </span>
              </div>
              <h2 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl">
                {"Geospatial intelligence for rapid, informed action.".split(" ").map((word, wordIndex, wordsArr) => {
                  const prevWords = wordsArr.slice(0, wordIndex);
                  const charOffset = prevWords.join(" ").length + (wordIndex > 0 ? 1 : 0);
                  const totalChars = "Geospatial intelligence for rapid, informed action.".length;
                  const isItalic = wordIndex >= 3;

                  return (
                    <span key={wordIndex} className={`inline-block mr-[0.25em] whitespace-nowrap ${isItalic ? "italic" : ""}`}>
                      {word.split("").map((char, charIndex) => {
                        const globalIndex = charOffset + charIndex;
                        const start = globalIndex / totalChars;
                        const end = (globalIndex + 1) / totalChars;
                        
                        return (
                          <motion.span
                            key={charIndex}
                            style={{
                              color: useTransform(
                                aboutScrollProgress,
                                [start, end],
                                ["rgba(255, 255, 255, 0.2)", "rgba(255, 255, 255, 1)"]
                              ),
                            }}
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                    </span>
                  );
                })}
              </h2>
            </motion.div>
            
            <div className="flex flex-col justify-end space-y-8">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg font-light leading-relaxed text-white/60 md:text-xl"
              >
                Founded by veterans of elite intelligence and special operations units,
                Bravo1Alpha provides unparalleled clarity in complex operational environments.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-base font-light leading-relaxed text-white/40"
              >
                Our team bridges the gap between raw geospatial data and strategic execution,
                ensuring that decision-makers have the ground-truth intelligence required
                for high-stakes missions.
              </motion.p>
              
              <div className="pt-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8"
                >
                  <div>
                    <div className="text-[10px] font-bold tracking-widest text-white/20 uppercase mb-2">ESTABLISHED</div>
                    <div className="text-xl font-mono">2024</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-widest text-white/20 uppercase mb-2">OPERATIONS</div>
                    <div className="text-xl font-mono">GLOBAL</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />
      <StatsSection />
      <IndustriesSection />
      <TrainingSection />
      <FAQSection />

      </motion.div>

      {/* Simple Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="py-12 text-center text-[10px] tracking-widest text-white/20 uppercase"
      >
        © 2026 BRAVO1ALPHA. ALL RIGHTS RESERVED.
      </motion.footer>
    </div>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: TacticalSatellite,
      title: 'CLOSE SATELLITE SUPPORT',
      description: 'Direct tasking of high-resolution orbital assets for real-time situational awareness and target tracking.',
      image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800'
    },
    {
      icon: TacticalLayers,
      title: 'GEOINT INTEGRATION',
      description: 'Seamless merging of multiple geospatial data streams into a unified operating picture for command units.',
      image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800'
    },
    {
      icon: TacticalCpu,
      title: 'AI SAR ANALYTICS',
      description: 'Automated Synthetic Aperture Radar analysis to detect subtle changes in terrain and vessel movement.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
    },
    {
      icon: TacticalTarget,
      title: 'BATTLEFIELD INTEGRATION',
      description: 'Tactical data links delivering intelligence directly to operators on the edge for immediate action.',
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800'
    },
    {
      icon: TacticalHistory,
      title: 'CHANGE DETECTION',
      description: 'High-precision temporal analysis to identify infrastructure modifications or covert build-ups.',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800'
    },
    {
      icon: TacticalUsers,
      title: 'TRAINING & ADVISORY',
      description: 'Specialized doctrine development and operational training for intelligence wings and government agencies.',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section id="services" className="relative z-10 bg-black py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-white/20" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase font-mono">
              SERVICES
            </span>
          </div>
          <h2 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl">
            STRATEGIC <span className="italic text-white/30">SERVICES.</span>
          </h2>
        </motion.div>

        <div className="grid gap-px bg-white/5 lg:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative overflow-hidden bg-black p-8 md:p-12"
            >
              {/* Background Image on Hover */}
              <div 
                className="absolute inset-0 z-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-40"
                style={{ 
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Tactical corners */}
              <div className="absolute left-0 top-0 z-20 h-4 w-4 border-l border-t border-white/0 transition-all group-hover:border-white/20" />
              <div className="absolute right-0 bottom-0 z-20 h-4 w-4 border-r border-b border-white/0 transition-all group-hover:border-white/20" />
              
              <div className="relative z-20 mb-8 flex h-12 w-12 items-center justify-center border border-white/10 bg-white/5 transition-colors group-hover:border-white/40 group-hover:bg-white/10">
                <service.icon className="h-5 w-5 text-white/40 transition-colors group-hover:text-white" />
              </div>

              <h3 className="relative z-20 mb-4 font-mono text-xs font-bold tracking-[0.2em] text-white group-hover:text-white">
                {service.title}
              </h3>
              
              <p className="relative z-20 max-w-md text-sm font-light leading-relaxed text-white/40 transition-colors group-hover:text-white/80">
                {service.description}
              </p>

              <div className="relative z-20 mt-8 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="h-[1px] w-4 bg-white/40" />
                <span className="text-[8px] font-bold tracking-widest text-white/60 uppercase font-mono">
                  OPERATIONAL READY
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: '$2M+', label: 'ASSET VALUE SECURED' },
    { value: '200%', label: 'OPERATIONAL EFFICACY' },
    { value: '100+', label: 'GLOBAL DEPLOYMENTS' },
    { value: '40+', label: 'ACTIVE ANALYSTS' }
  ];

  return (
    <section id="stats" className="relative z-10 bg-black py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-white/20" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase font-mono">
              BY THE NUMBERS
            </span>
          </div>
          <h2 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl">
            OPERATIONAL <span className="italic text-white/30">METRICS.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-px lg:bg-white/5">
          {/* Testimonial Side */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col justify-center overflow-hidden bg-black p-8 lg:col-span-5 lg:p-16"
          >
            {/* Background Video for Testimonial */}
            <div className="absolute inset-0 z-0">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover opacity-20"
              >
                <source src={VIDEO_URL} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
            </div>

            <div className="relative z-10">
              <div className="absolute left-0 top-0 h-4 w-4 border-l border-t border-white/20" />
              
              <div className="mb-8 flex h-10 w-10 items-center justify-center border border-white/10 bg-white/5">
                <TacticalTerminal className="h-4 w-4 text-white/40" />
              </div>

              <blockquote className="mb-8">
                <p className="text-2xl font-light italic leading-snug text-white md:text-3xl">
                  "Bravo1Alpha's insights accelerate our response."
                </p>
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="h-10 w-[1px] bg-white/20" />
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-widest text-white uppercase">
                    Jordan Ellis
                  </div>
                  <div className="text-[10px] tracking-widest text-white/40 uppercase">
                    J2 JFCOMUKR
                  </div>
                </div>
              </div>

              {/* Tactical micro-label */}
              <div className="mt-12 flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-white/40 animate-pulse" />
                <span className="text-[8px] font-bold tracking-[0.3em] text-white/20 uppercase font-mono">
                  VERIFIED OPERATIONAL FEEDBACK
                </span>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid Side */}
          <div className="grid grid-cols-1 gap-px bg-white/5 sm:grid-cols-2 lg:col-span-7">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group relative bg-black p-10 md:p-16"
              >
                {/* Tactical corners */}
                <div className="absolute left-0 top-0 h-4 w-4 border-l border-t border-white/10" />
                <div className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-white/10" />
                
                <div className="flex flex-col items-start gap-4">
                  <motion.span 
                    className="text-5xl font-black tracking-tighter text-white sm:text-6xl md:text-7xl font-mono"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  >
                    <ScrambleText text={stat.value} delay={index * 0.1 + 0.4} speed={0.5} />
                  </motion.span>
                  
                  <div className="flex items-center gap-4">
                    <div className="h-[1px] w-6 bg-white/20" />
                    <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-white/40 uppercase">
                      {stat.label}
                    </span>
                  </div>
                </div>

                {/* Background scanline effect - static or removed */}
                <div className="absolute inset-0 z-0 overflow-hidden opacity-[0.02]">
                  <div className="h-full w-full bg-[linear-gradient(transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] bg-[length:100%_4px] animate-scanline" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrainingSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const trainingItems = [
    {
      title: 'DEFENSE',
      description: 'Structured training programs for defence personnel in geospatial awareness, target analysis, and operational decision-making.'
    },
    {
      title: 'INTELLIGENCE',
      description: 'Advanced courses in GEOINT, SAR interpretation, and multi-source intelligence fusion for analysts and commanders.'
    },
    {
      title: 'LAW ENFORCEMENT',
      description: 'Practical intelligence training for law enforcement units operating in complex urban and border environments.'
    }
  ];

  return (
    <section id="training" className="relative z-10 bg-black py-32 border-t border-white/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-white/20" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase font-mono">
                OPERATIONAL READINESS
              </span>
            </div>
            <h2 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl mb-12">
              TACTICAL <span className="italic text-white/30">TRAINING.</span>
            </h2>

            <div className="space-y-4">
              {trainingItems.map((item, index) => (
                <div 
                  key={item.title}
                  className="border-b border-white/10 pb-4"
                >
                  <button
                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                    className="flex w-full items-center justify-between py-4 text-left group"
                  >
                    <span className={`text-lg font-mono tracking-widest transition-colors duration-300 ${activeIndex === index ? 'text-white' : 'text-white/40 group-hover:text-white/70'}`}>
                      {item.title}
                    </span>
                    <motion.div
                      animate={{ rotate: activeIndex === index ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <TacticalArrowRight className={`h-4 w-4 transition-colors duration-300 ${activeIndex === index ? 'text-white' : 'text-white/20'}`} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm font-light leading-relaxed text-white/50 max-w-md">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Video with tactical elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square lg:aspect-auto lg:h-[600px] overflow-hidden border border-white/10 group"
          >
            {/* Background Video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-105"
            >
              <source src={VIDEO_URL} type="video/mp4" />
            </video>

            {/* Darkening Overlays */}
            <div className="absolute inset-0 z-10 bg-black/50" />
            <div className="absolute inset-0 z-10 bg-gradient-to-tr from-black/60 via-transparent to-transparent" />
            
            {/* Tactical UI Overlays */}
            <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-white/40 animate-pulse" />
                <span className="text-[8px] font-bold tracking-[0.2em] text-white/40 uppercase font-mono">LIVE_FEED_04</span>
              </div>
              <div className="h-px w-16 bg-white/20" />
            </div>

            <div className="absolute bottom-6 right-6 z-20">
              <div className="text-[8px] font-bold tracking-[0.3em] text-white/20 uppercase font-mono text-right">
                COORDINATES: 48.3794° N, 31.1656° E<br />
                STATUS: TRAINING_ACTIVE
              </div>
            </div>

            {/* Corner Accents */}
            <div className="absolute top-0 right-0 z-20 h-12 w-12 border-t border-r border-white/20" />
            <div className="absolute bottom-0 left-0 z-20 h-12 w-12 border-b border-l border-white/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  const industries = [
    {
      title: 'DEFENCE & SECURITY',
      description: 'Supporting armed forces and security agencies with real-time geospatial intelligence for mission-critical operations.',
      icon: TacticalShield,
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1200'
    },
    {
      title: 'GOVERNMENT AGENCIES',
      description: 'Providing national and regional authorities with actionable data for strategic planning and threat assessment.',
      icon: TacticalBuilding,
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200'
    },
    {
      title: 'INFRASTRUCTURE SECURITY',
      description: 'Monitoring critical assets and detecting vulnerabilities across energy, transport, and industrial sectors.',
      icon: TacticalZap,
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200'
    }
  ];

  return (
    <section id="industries" className="relative z-10 bg-black py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-white/20" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase font-mono">
              INDUSTRIES
            </span>
          </div>
          <h2 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl">
            WHO WE <span className="italic text-white/30">WORK WITH.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row h-auto lg:h-[600px] w-full gap-px bg-white/5 overflow-hidden border border-white/5">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative flex-1 hover:flex-[1.8] transition-all duration-700 ease-in-out overflow-hidden bg-black cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 z-0 opacity-20 grayscale transition-all duration-1000 ease-out group-hover:scale-110 group-hover:opacity-50 group-hover:grayscale-0"
                style={{ 
                  backgroundImage: `url(${industry.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="absolute inset-0 z-10 bg-black/40 transition-opacity duration-500 group-hover:opacity-0" />

              {/* Tactical corners */}
              <div className="absolute left-0 top-0 z-20 h-8 w-8 border-l border-t border-white/10 transition-all group-hover:border-white/40" />
              <div className="absolute right-0 bottom-0 z-20 h-8 w-8 border-r border-b border-white/10 transition-all group-hover:border-white/40" />

              <div className="relative z-20 flex h-full flex-col justify-between p-8 md:p-12">
                <div>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center border border-white/10 bg-white/5 transition-all duration-500 group-hover:border-white/40 group-hover:bg-white/10">
                    <industry.icon className="h-6 w-6 text-white/40 transition-colors duration-500 group-hover:text-white" />
                  </div>
                  
                  <h3 className="font-mono text-sm font-bold tracking-[0.2em] text-white/60 transition-colors duration-500 group-hover:text-white">
                    {industry.title}
                  </h3>
                </div>

                <div className="max-w-md">
                  <div className="h-px w-0 bg-white/20 transition-all duration-700 group-hover:w-12 mb-6" />
                  <p className="text-sm font-light leading-relaxed text-white/0 transition-all duration-500 group-hover:text-white/70">
                    {industry.description}
                  </p>
                </div>
              </div>
              
              {/* Vertical Title for collapsed state on desktop */}
              <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 whitespace-nowrap lg:block transition-opacity duration-500 group-hover:opacity-0">
                <span className="text-[10px] font-bold tracking-[0.5em] text-white/20 uppercase font-mono">
                  {industry.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is geospatial intelligence?',
      answer: 'Geospatial intelligence fuses satellite data, mapping, and analytics to deliver actionable insights for operational use.'
    },
    {
      question: 'How quickly is imagery delivered?',
      answer: 'We provide near real-time satellite imagery to support urgent operational needs.'
    },
    {
      question: 'Who are your primary clients?',
      answer: 'Our services support defence, government, and critical infrastructure operators requiring reliable intelligence.'
    },
    {
      question: 'Can your solutions integrate with existing systems?',
      answer: 'Our solutions integrate seamlessly with modern command-and-control and battlefield management systems.'
    }
  ];

  return (
    <section id="faq" className="relative z-10 bg-black py-32 overflow-hidden">
      {/* Full-width horizontal lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/10" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-white/10" />
      
      {/* Decorative vertical lines */}
      <div className="absolute left-[10%] top-0 bottom-0 w-px bg-white/[0.03] hidden lg:block" />
      <div className="absolute right-[10%] top-0 bottom-0 w-px bg-white/[0.03] hidden lg:block" />

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Header */}
          <motion.div 
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-white/20" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase font-mono">
                INTELLIGENCE BRIEF
              </span>
            </div>
            <h2 className="text-4xl font-light leading-tight tracking-tight sm:text-5xl italic text-white/90">
              MISSION-CRITICAL <br />
              <span className="text-white/30 not-italic">QUESTIONS ANSWERED.</span>
            </h2>
            
            <div className="mt-12 hidden lg:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-1 rounded-full bg-white/40 animate-pulse" />
                <span className="text-[8px] font-bold tracking-[0.3em] text-white/20 uppercase font-mono">SECURE_CHANNEL_ACTIVE</span>
              </div>
              <div className="text-[8px] font-mono text-white/10 uppercase tracking-widest">
                REF_ID: B1A-FAQ-2026
              </div>
            </div>
          </motion.div>

          {/* Accordion */}
          <div className="lg:col-span-8 space-y-px">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group relative border-b border-white/10 last:border-0"
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="flex w-full items-center justify-between py-10 text-left transition-all duration-500 hover:bg-white/[0.02] px-4 lg:px-8"
                >
                  <div className="flex items-center gap-6 lg:gap-12">
                    <span className="font-mono text-[10px] text-white/20 group-hover:text-white/40 transition-colors">
                      0{index + 1}
                    </span>
                    <span className={`text-lg lg:text-xl font-light tracking-tight transition-all duration-500 ${activeIndex === index ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ 
                      scale: activeIndex === index ? 1.1 : 1,
                      backgroundColor: activeIndex === index ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)'
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex h-10 w-10 items-center justify-center border rounded-full transition-colors duration-500 ${activeIndex === index ? 'border-white text-black' : 'border-white/10 text-white/20 group-hover:border-white/40 group-hover:text-white'}`}
                  >
                    <span className="text-xl font-light leading-none">
                      {activeIndex === index ? '−' : '+'}
                    </span>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-12 pl-14 lg:pl-32 pr-8">
                        <p className="max-w-2xl text-base lg:text-lg font-light leading-relaxed text-white/50">
                          {faq.answer}
                        </p>
                        
                        <div className="mt-10 flex items-center gap-4 opacity-10">
                          <div className="h-px w-12 bg-white" />
                          <span className="font-mono text-[7px] tracking-[0.4em] uppercase">End of Brief</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


