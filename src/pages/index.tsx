import { Geist, Geist_Mono } from "next/font/google";
import { useRouter } from "next/router";
import { supabase } from '@/utils/supabaseClient';
import { useEffect, useState, useRef } from "react";
import '@/styles/globals.css';
import Head from "next/head";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export type Wishes = {
  sender: string;
  wish: string;
};

export default function Home() {
  const router = useRouter();
  const { g } = router.query;
  const [guestName, setGuestName] = useState("");
  const [validFor, setValidFor] = useState("");
    const [name, setName] = useState("");
  const [wish, setWish] = useState("");
  const [wishes, setWishes] = useState<Wishes[]>([]);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!g) return;
    const fetchGuest = async () => {
      const { data, error } = await supabase
        .from('guests')
        .select('name, valid_for')
        .eq('id', g)
        .single();
      if (data) {
        setGuestName(data.name);
        setValidFor(data.valid_for);
      } else {
        setGuestName("Cleonima");
        setValidFor("1");
      }
    };
    fetchGuest();
    const fetchWish = async () => {
      const { data, error } = await supabase
        .from('wishes')
        .select('*');
      if (data) {
        setWishes(data);
      }
    };
    fetchWish();
  }, [g]);
    const handleAddWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !wish) return;
    const { error } = await supabase.from("wishes").insert({
      name,
      wish,
    });
    if (error) setError(error.message);
    else {
      setSuccess("Wish added successfully!");
      setName("");
      setWish("");
      setTimeout(() => setSuccess(""), 1000);
    }
    setLoading(false);
  };
    {/* --- HOOKS AND HANDLERS --- */}
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [audioPlaying, setAudioPlaying] = useState(true);
    const [showOverlay, setShowOverlay] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(1);
    const totalSlides = 10;
    const audioRef = useRef<HTMLAudioElement>(null);
    const [timer, setTimer] = useState({days: '00', hours: '00', minutes: '00', seconds: '00'});
    const [modalOpen, setModalOpen] = useState(false);
    const [carouselSlide, setCarouselSlide] = useState(1);

    {/* --- EFFECTS --- */}
      // Navbar background on scroll
      useEffect(() => {
      const handleScroll = () => {
        const nav = document.querySelector('nav');
        if (!nav) return;
        if (window.scrollY > 50) {
        nav.style.backgroundColor = "rgba(195, 195, 195, 0.5)";
        } else {
        nav.style.backgroundColor = "transparent";
        }
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      // Image fade-in/slide animations on scroll
      useEffect(() => {
      const animateImages = () => {
        const floats = document.querySelectorAll('img.img-float');
        floats.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          img.classList.add('animated');
          (img as HTMLElement).style.transform = 'translateY(0)';
          (img as HTMLElement).style.opacity = '1';
        } else {
          img.classList.remove('animated');
          (img as HTMLElement).style.transform = 'translateY(25px)';
          (img as HTMLElement).style.opacity = '0';
        }
        });
        const lefts = document.querySelectorAll('img.img-slide-left');
        lefts.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          img.classList.add('animated');
          (img as HTMLElement).style.transform = 'translateX(0)';
          (img as HTMLElement).style.opacity = '1';
        } else {
          img.classList.remove('animated');
          (img as HTMLElement).style.transform = 'translateX(100px)';
          (img as HTMLElement).style.opacity = '0';
        }
        });
        const rights = document.querySelectorAll('img.img-slide-right');
        rights.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          img.classList.add('animated');
          (img as HTMLElement).style.transform = 'translateX(0)';
          (img as HTMLElement).style.opacity = '1';
        } else {
          img.classList.remove('animated');
          (img as HTMLElement).style.transform = 'translateX(-100px)';
          (img as HTMLElement).style.opacity = '0';
        }
        });
      };
      window.addEventListener('scroll', animateImages);
      // Initial run
      animateImages();
      return () => window.removeEventListener('scroll', animateImages);
      }, []);

    {/* --- COUNTDOWN TIMER --- */}
      useEffect(() => {
      const countDownDate = new Date(2025, 7, 17, 17, 0, 0, 0).getTime();
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = countDownDate - now;
        if (distance < 0) {
        setTimer({days: '00', hours: '00', minutes: '00', seconds: '00'});
        clearInterval(interval);
        return;
        }
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        setTimer({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
        });
      }, 1000);
      return () => clearInterval(interval);
      }, []);

    {/* --- CAROUSEL HANDLERS --- */}
      const showSlide = (slide: number) => {
      setCarouselSlide(slide);
      setModalOpen(true);
      };
      const nextSlide = () => setCarouselSlide(carouselSlide === totalSlides ? 1 : carouselSlide + 1);
      const previousSlide = () => setCarouselSlide(carouselSlide === 1 ? totalSlides : carouselSlide - 1);
      const closeModal = () => setModalOpen(false);

    {/* --- MOBILE MENU HANDLER --- */}
      const toggleMobileMenu = () => setMobileMenuOpen(open => !open);

    {/* --- AUDIO HANDLER --- */}
      const toggleAudio = () => {
      if (!audioRef.current) return;
      if (audioRef.current.paused) {
        audioRef.current.play();
        setAudioPlaying(true);
      } else {
        audioRef.current.pause();
        setAudioPlaying(false);
      }
      };

    {/* --- OVERLAY HANDLER --- */}
      const hideOverlay = () => {
      setShowOverlay(false);
      if (audioRef.current) audioRef.current.play();
      };

    {/* --- JSX CHANGES --- */}
    {/* 
      - Replace all onClick={toggleMobileMenu()} with onClick={toggleMobileMenu}
      - For audio: <audio ref={audioRef} ... />
      - For mobile menu: use {mobileMenuOpen ? '' : 'hidden'} in className
      - For modal: use {modalOpen ? '' : 'hidden'} in className
      - For overlay: use {showOverlay ? '' : 'hidden'} in className
      - For carousel slides: show only the slide where index === carouselSlide
    */}

    {/* --- MODAL JSX EXAMPLE --- */}
    {/* 
      <div className={`fixed ... ${modalOpen ? '' : 'hidden'}`} id="myModal">...</div>
      {Array.from({length: totalSlides}).map((_, i) => (
      <div key={i} className={`w-full flex-shrink-0 px-4 py-6 ${carouselSlide === i+1 ? '' : 'hidden'}`} id={`act${i+1}`}>
        <img src={`/assets/slide_6/g${i+1}.avif`} ... />
      </div>
      ))}
    */}


  return (
  <body>
          <Head>
        <script
          src="https://kit.fontawesome.com/dacca0db2e.js"
          crossOrigin="anonymous"
        ></script>
      </Head>
    <audio ref={audioRef} id="myAudio" autoPlay loop>
      <source src="/assets/bgsound.mp3" type="audio/mpeg" />
      Your browser does not support the audio element.
    </audio>
    <div id="audioControl" onClick={toggleAudio}>
      {audioPlaying ? (
        <i className="fa-solid fa-volume-up" style={{ color: "#000" }}></i>
      ) : (
        <i className="fa-solid fa-volume-mute" style={{ color: "#000" }}></i>
      )}
    </div>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent px-3 py-2">
      <div className="flex items-center justify-between">
        <a className="flex items-center" href="#">
          <img
            src="/assets/slide_1/bg1_1.avif"
            alt="Illona Logo"
            width="80"
            height="45"
          />
        </a>
        <button
          className="block lg:hidden text-black/70 border-black/0 p-2 rounded-md transition-colors bg-transparent"
          type="button"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation"
          id="toggleButton"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
        <div className="hidden lg:flex items-center space-x-8" id="navbarNav">
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#2">Profile</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#3">The Day</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#4">Venue</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#5">Dresscode</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#6">Gallery</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#7">Wishes</a>
        </div>
      </div>
      {/* mobile */}
      <div className={`${mobileMenuOpen ? '' : 'hidden'} absolute top-full left-0 right-0 bg-[#C3C3C4]/50`} id="mobileMenu">
        <div className="flex flex-col space-y-2 p-4">
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#2">Profile</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#3">The Day</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#4">Venue</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#5">Dresscode</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#6">Gallery</a>
          <a className="text-gray-800 font-medium hover:text-gray-600 transition-colors px-4 py-2" href="#7">Wishes</a>
        </div>
      </div>
    </nav>
    {/* break */}
    <div
      className="bg bg-[url('/assets/slide_1/bg1.avif')] md:bg-[url('/assets/desktop/bg1.avif')]"
      id="1"
    >
    </div>
    {/* break */}
   <div
      className="bg bg-[url('/assets/slide_2/bg2.avif')] md:bg-[url('/assets/desktop/bg2.avif')]"
      id="2"
    >
      <section className="text-center top-[0%]">
        <img
          src="/assets/slide_2/bg2_1.avif"
          alt="invitation title"
          className="img-fluid img-float pt-[15vw] pl-[22vw] md:pl-[56vw] md:pt-[6vw] md:pr-[3vw]"
        />
        <img
          src="/assets/slide_2/bg2_2.avif"
          alt="invitation title"
          className="img-fluid img-float pl-[23vw] mt-[5vw] md:pl-[18vw] md:-mt-[24vw] md:pr-[42vw]"
        />
      </section>
    </div>
    {/* break */}
    <div
      className="bg bg-[url('/assets/slide_3/bg3.avif')] md:bg-[url('/assets/desktop/bg3.avif')]"
      id="3"
    >
      <section className="text-center top-[0%]">
          <img
            src="/assets/slide_3/bg3_1.avif"
            alt="date title"
            className="img-fluid img-float pl-[24vw] pr-[2vw] mt-[18vw] md:mt-[10vw] md:pl-[60vw] md:pr-[6.5vw]"
          />
                    <img
            src="assets/slide_3/bg3_2.avif"
            alt="date title"
            className="img-fluid img-float pl-[22vw] pr-[13vw] mt-[8vw] mobile-com"
          />
          <img
            src="assets/desktop/bg3_1.avif"
            alt="date title"
            className="img-fluid img-float pl-[8vw] pr-[41vw] -mt-[27vw] ds-com"
          />
          <div className="-translate-x-[19.5vw] -translate-y-[14vw] rotate-[8deg] md:rotate-[3deg] md:-mt-[3.5vw] md:translate-x-[8vw] md:-translate-y-[17.5vw] md:pl-[29vw]">
            <div className="grid grid-cols-3 timer flex justify-center px-[23vw] md:px-[20vw] md:text-lg">
              <div
              >
                <p id="day" className="text-[5vw] md:text-[3vw]">{timer.days}</p>
              </div>
              <div
                className="mx-[0vw] md:mx-[1vw]"
              >
                <p id="hrs" className="text-[5vw] md:text-[3vw]">{timer.hours}</p>
              </div>
              <div
              >
                <p id="min" className="text-[5vw] md:text-[3vw]">{timer.minutes}</p>
              </div>
            </div>
          </div>
      </section>
    </div>
    {/* break */}
    <div
      className="bg bg-[url('/assets/slide_4/bg4.avif')] md:bg-[url('/assets/desktop/bg4.avif')]"
      id="4"
    >
    <section className="text-center top-[0%]">
      <div className="relative w-full">
          <img
          src="assets/slide_4/bg4_1.avif"
          alt="venue title"
          className="img-fluid img-float mt-[16vw] pl-[16vw] pr-[15vw] md:mt-[12.5vw] md:pl-[57vw] md:pr-[10vw] relative z-20 pointer-events-none mobile-com"
        /> 
        <img
          src="assets/desktop/bg4_1.avif"
          alt="venue title"
          className="img-fluid img-float mt-[16vw] pl-[16vw] pr-[15vw] md:mt-[10vw] md:pl-[55vw] md:pr-[10vw] relative z-20 pointer-events-none ds-com"
        /> 
        <a href="https://maps.app.goo.gl/xMLM8K2SXtgaP7k19" className="block relative z-10 md:rotate-[5deg]">
          <img
            src="assets/slide_4/bg4_2.avif"
            alt="venue title"
            className="img-fluid img-float pl-[3vw] md:pl-[32vw] pr-[44vw] md:pr-[41vw] mt-[18vw] md:-mt-[3vw]"
          />
        </a> 
      </div>
    </section>
  
    </div>
    {/* break */}
    <div
      className="bg bg-[url('/assets/slide_5/bg5.avif')] md:pt-[56.5%] md:bg-[url('/assets/desktop/bg5.avif')]"
      id="5"
    >
      <section
        className="text-center top-[0%]"
      >
        <img
          src="assets/slide_5/bg5_1.avif"
          alt="attire title"
          className="img-fluid img-float pl-[23vw] pr-[18vw] mt-[12vw] md:pl-[50vw] md:pr-[18vw] md:mt-[2vw]"
        />
          <img
          src="assets/slide_5/bg5_2.avif"
          alt="attire color"
          className="img-fluid img-float mt-[70vw] pl-[0vw] pr-[0vw] md:pl-[42vw] md:pr-[9vw] md:-mt-[2.5vw]"
        />
      </section>
    </div>
    {/* break */}
    <div
      className="bg bg-[url('/assets/slide_6/bg6.avif')] md:bg-[url('/assets/desktop/bg6.avif')]"
      id="6"
    >
      <section className="text-center top-[0%]">
        <img
          src="assets/slide_6/bg6_1.avif"
          alt="attire title"
          className="img-fluid img-float pl-[17vw] pr-[10vw] mt-[11vw] md:mt-[2vw] md:pl-[32vw] md:pr-[32vw]"
        />
            <div className="grid grid-cols-2 mt-[2vw] gap-x-[0vw] pl-[13vw] pr-[10vw] md:grid-cols-3 md:pl-[26vw] md:pr-[26vw] md:mt-[0vw]">
              <div className="flex justify-center">
                <img
                  src="assets/slide_6/bg6_2.avif"
                  alt="gallery img 3"
                  className="img-fluid img-float rounded-full cursor-pointer"
                  style={{
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    width: '100%',
                    maxWidth: '100%',
                  }}
                  onClick={() => showSlide(1)}
                />
              </div>
              <div className="flex justify-center">
                <img
                  src="assets/slide_6/bg6_3.avif"
                  alt="gallery img 3"
                  className="img-fluid img-float rounded-full cursor-pointer"
                  style={{
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    width: '100%',
                    maxWidth: '100%',
                  }}
                  onClick={() => showSlide(2)}
                /> 
              </div>
              <div className="flex justify-center ds-com">
                <img
                  src="assets/slide_6/bg6_4.avif"
                  alt="gallery img 3"
                  className="img-fluid img-float rounded-full cursor-pointer ds-com"
                  style={{
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    width: '100%',
                    maxWidth: '100%',
                  }}
                  onClick={() => showSlide(3)}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 -mt-[6vw] gap-x-[0vw] pl-[34vw] pr-[30vw] mobile-com">
              <div className="flex justify-center mobile-com">
                <img
                  src="assets/slide_6/bg6_4.avif"
                  alt="gallery img 3"
                  className="img-fluid img-float rounded-full cursor-pointer mobile-com"
                  style={{
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    width: '100%',
                    maxWidth: '100%',
                  }}
                  onClick={() => showSlide(3)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 -mt-[6vw] gap-x-[0vw] pl-[13vw] pr-[10vw] md:pl-[35vw] md:pr-[35vw] md:-mt-[2vw]">
              <div className="flex justify-center">
                <img
                  src="assets/slide_6/bg6_5.avif"
                  alt="gallery img 3"
                  className="img-fluid img-float rounded-full cursor-pointer"
                  style={{
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    width: '100%',
                    maxWidth: '100%',
                  }}
                  onClick={() => showSlide(4)}
                />
              </div>
              <div className="flex justify-center">
                <img
                  src="assets/slide_6/bg6_6.avif"
                  alt="gallery img 3"
                  className="img-fluid img-float rounded-full cursor-pointer"
                  style={{
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    width: '100%',
                    maxWidth: '100%',
                  }}
                  onClick={() => showSlide(5)}
                />
              </div>
            </div>
          <div>
            <img
            src="assets/slide_6/bg6_7.avif"
            alt="attire title"
            className="img-fluid img-float pl-[32vw] pr-[25vw] mt-[1vw] md:mt-[0vw] md:pl-[40vw] md:pr-[40vw]"
          />
          </div>
      </section>
    </div>
  
    {/* break */}
    <div
      className="bg2 bg-[url('/assets/slide_7/bg7.avif')] pt-[208.6%] text-[12px] md:bg-[url('/assets/desktop/bg7.avif')] md:pt-[99%]"
      id="7"
    >
      <section
        className="text-center top-[0%]"
      >
        <img
          src="/assets/slide_7/bg7_1.avif"
          alt="invitation"
          className="img-fluid img-float pl-[8vw] pr-[10vw] mt-[12vw] md:pl-[32vw] md:pr-[32vw] md:mt-[9vw]"
        />

        <div className="pl-[20vw] pr-[20vw] mt-[17vw] md:mt-[10vw] md:px-[36vw]">
            <form
            onSubmit={handleAddWish}
            className="wish-form text-slate-50"
          >
            <div className="">
            <label className="text-center text-black fw-light w-100 text-[4vw] mb-[4px]">
              NAMA:
            </label>
            <input
              type="text"
              value={name}
                onChange={e => setName(e.target.value)}
                disabled={loading}
                className="w-full bg-white mb-[10px] p-[5px] md:p-[10px] border-none rounded-lg"
              required
            />
            </div>

            <label className="text-center text-black fw-light w-full text-[4vw] mb-[4px]">
              WISH:
            </label>
            <textarea
                value={name}
                onChange={e => setName(e.target.value)}
                disabled={loading}
              rows={1}
              className="w-full bg-white text-black mb-[15px] p-[5px] md:p-[10px] border-none rounded-lg"
              required
            ></textarea>

            <button
              type="submit"
              className="btn w-full mb-[2px] border-none p-[5px] md:p-[10px] rounded-lg bg-[#DAB585] text-black hover:text-black"
                            disabled={loading}
              style={{ transition: "background-color 0.3s", backgroundColor: "#DAB585" }}
              onMouseOver={e => (e.currentTarget.style.backgroundColor = '#E6C68A')}
              onMouseOut={e => (e.currentTarget.style.backgroundColor = '#DAB585')}
            >
              SUBMIT
            </button>
          </form>
            <div className="max-h-[28vw] mt-[1vw] md:mt-[4vw] overflow-y-scroll -mb-[5vw] md:mb-[4vw] md:max-h-[14vw]">
              {wishes.map(wish => (
                <div className="p-[5px] border-b-4 border-black md:text-lg text-black">
                  { wish.name }<br />
                  { wish.wish }
                </div>
              ))}
            </div>
            <p
            className="mb-1 mt-[9vw] text-lg md:text-[2vw] font-light md:mt-[1vw] md:pb-[2vw] text-black text-[2.8vw]"
          >
            Will you attend?
          </p>
          <div className="grid grid-cols-2 gap-4 px-[0vw] md:px-[2vw] mb-[5vw]">
            <a
              href="https://api.whatsapp.com/send/?phone=6282331558378&text=Aurel%20Sweet%20Seventeen%20Birthday%20Party\nNama%20(sesuai%20undangan)%20:%20{guestName}\nKehadiran%20:%20Hadir&type=phone_number&app_absent=0" 
              target="_blank"
              type="button"
              className="btn btn-rsvp shadow p-[5px] md:p-[10px] md:py-[1vw] rounded-lg text-md md:text-lg bg-[#DAB585] text-black"
              style={{ transition: "background-color 0.3s", backgroundColor: "#DAB585" }}
              onMouseOver={e => (e.currentTarget.style.backgroundColor = '#E6C68A')}
              onMouseOut={e => (e.currentTarget.style.backgroundColor = '#DAB585')}
              >YES</a>
            <a
              href="https://api.whatsapp.com/send/?phone=6282331558378&text=Aurel%20Sweet%20Seventeen%20Birthday%20Party\nNama%20(sesuai%20undangan)%20:%20{guestName}\nKehadiran%20:%20tidak%20Hadir&type=phone_number&app_absent=0" 
              target="_blank"
              type="button"
              className="btn btn-rsvp shadow md:btn-lg p-[5px] md:p-[10px] rounded-lg md:py-[1vw] md:text-lg bg-[#DAB585] text-black"
              style={{ transition: "background-color 0.3s", backgroundColor: "#DAB585" }}
              onMouseOver={e => (e.currentTarget.style.backgroundColor = '#E6C68A')}
              onMouseOut={e => (e.currentTarget.style.backgroundColor = '#DAB585')}
              >NO</a>
          </div>
        </div>
      </section>
      <section className="bottom-[2%] px-[2vw] md:bottom-[2%] md:px-[24vw]">
        <img
          src="/assets/slide_7/bg7_2.avif"
          alt="invitation"
          className="img-fluid img-float px-4 thanks"
        />
      </section>
    </div>
   {/* break */}
    <div
      className={`${modalOpen ? '' : 'hidden'} fixed inset-0 z-50 bg-black/50 flex items-center justify-center`}
      id="myModal"
    >
      <div className="relative max-w-4xl w-full mx-4">
        <div className="bg-transparent rounded-lg overflow-hidden">
          <div className="relative" id="carouselExample">
            <div className="flex transition-transform duration-300 ease-in-out">
            {Array.from({length: totalSlides}).map((_, i) => (
            <div key={i} className={`w-full flex-shrink-0 px-4 py-6 ${carouselSlide === i+1 ? '' : 'hidden'}`} id={`act${i+1}`}>
              <img src={`/assets/slide_6/g${i+1}.avif`} className="block w-full h-auto lg:max-h-[80vh] rounded object-contain" />
            </div>
            ))}
            </div>
            <button
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200"
              type="button"
              onClick={previousSlide}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <button
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200"
              type="button"
              onClick={nextSlide}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
            <button
              className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200"
              type="button"
              onClick={closeModal}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div id="gif"></div>
    <div id="overlay" onClick={hideOverlay} className={showOverlay ? '' : 'hidden'}>
      <section
        id="overlay-contents"
        className="flex flex-col justify-center items-center"
      >
        <div className="bg-[url('/assets/cover/bgcover_1.avif')] md:bg-[url('/assets/cover/bgcover_1.avif')] dear-box translate-y-[7vw] md:-translate-y-[2vw]">
          <p className="translate-y-[-7vw] text-light text-dark text-2xl md:text-3xl md:translate-y-[-10vw]">{guestName}</p>
        </div>
        <p
          className="cinzel text-bold mb-[2vw] md:mb-[1vw] mt-[4vw] text-md px-3 md:text-[1.8vw] text-black md:text-white"
        >
          Valid for: {validFor} person
        </p>
      </section>
    </div>
  </body>
  );
}

