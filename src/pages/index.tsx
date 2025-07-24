import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { useRouter } from "next/router";
import { supabase } from '@/utils/supabaseClient';
import { useEffect, useState } from "react";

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
  const [wishes, setWishes] = useState<Wishes[]>([]);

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
        setGuestName("");
        setValidFor("");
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
      const countDownDate = new Date(2025, 4, 28, 17, 30, 0, 0).getTime();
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


    {/* --- AUDIO CONTROL JSX EXAMPLE --- */}
    {/* 
      <div id="audioControl" onClick={toggleAudio}>
      {audioPlaying ? (
        <i className="fa-solid fa-volume-up" style={{ color: "#000" }}></i>
      ) : (
        <i className="fa-solid fa-volume-mute" style={{ color: "#000" }}></i>
      )}
      </div>
    */}

    {/* --- MOBILE MENU JSX EXAMPLE --- */}
    {/* 
      <div className={`${mobileMenuOpen ? '' : 'hidden'} ...`} id="mobileMenu">...</div>
    */}

    {/* --- MODAL JSX EXAMPLE --- */}
    {/* 
      <div className={`fixed ... ${modalOpen ? '' : 'hidden'}`} id="myModal">...</div>
      {Array.from({length: totalSlides}).map((_, i) => (
      <div key={i} className={`w-full flex-shrink-0 px-4 py-6 ${carouselSlide === i+1 ? '' : 'hidden'}`} id={`act${i+1}`}>
        <img src={`assets/slide_6/g${i+1}.avif`} ... />
      </div>
      ))}
    */}


  return (
  <body>
    <audio id="myAudio" autoPlay loop>
      <source src="assets/bgsound.mp3" type="audio/mpeg" />
      Your browser does not support the audio element.
    </audio>
    <div id="audioControl" onClick={toggleAudio}>
      <i className="fa-solid fa-volume-up" style={{ color: "#000" }}></i>
    </div>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent px-3 py-2">
      <div className="flex items-center justify-between">
        <a className="flex items-center" href="#">
          <img
            src="assets/slide_1/bg1_1.avif"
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
      <div className="hidden absolute top-full left-0 right-0 bg-[#C3C3C4] bg-opacity-50" id="mobileMenu">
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
      className="bg bg-[url('assets/slide_1/bg1.avif')] md:bg-[url('assets/desktop/bg1.avif')]"
      id="1"
    >
    </div>
    {/* break */}
   <div
      className="bg bg-[url('assets/slide_2/bg2.avif')] md:bg-[url('assets/desktop/bg2.avif')]"
      id="2"
    >
      <section className="text-center top-[0%]">
        <img
          src="assets/slide_2/bg2_1.avif"
          alt="invitation title"
          className="img-fluid img-float pt-[45vw] mobile-com"
        />
        <img
          src="assets/desktop/bg2_1.avif"
          alt="invitation title"
          className="img-fluid img-float mt-[0vw] ds-com"
        />
      </section>
    </div>
    {/* break */}
    <div
      className="bg bg-[url('assets/slide_3/bg3.avif')] md:bg-[url('assets/desktop/bg3.avif')]"
      id="3"
    >
      <section className="text-center top-[0%]">
          <img
            src="assets/slide_3/bg3_1.avif"
            alt="date title"
            className="img-fluid img-float mt-[75vw] mobile-com"
          />
          <img
            src="assets/desktop/bg3_1.avif"
            alt="date title"
            className="img-fluid img-float pl-[26vw] mt-[13vw] ds-com"
          />
          <div className="translate-x-[17vw] -translate-y-[62vw] md:-mt-[3.5vw] md:-translate-x-[8.5vw] md:-translate-y-[27vw]">
            <div className="grid grid-cols-3 timer justify-center px-[10vw] md:text-lg">
              <div
              >
                <p id="day" className="text-[5vw] md:text-[3vw]">{timer.days}</p>
              </div>
              <div
                className="mx-[2vw] md:mx-[1vw]"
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
      className="bg bg-[url('assets/slide_4/bg4.avif')] md:bg-[url('assets/desktop/bg4.avif')]"
      id="4"
    >
    <section className="text-center top-[0%]">
      <div className="relative w-full">
        <img
          src="assets/slide_4/bg4_1.avif"
          alt="venue title"
          className="img-fluid img-float mt-[3vw] pl-[10vw] pr-[14vw] md:mt-[5vw] md:pl-[53vw] md:pr-[6vw] relative z-20 pointer-events-none"
        /> 
        <a href="https://maps.app.goo.gl/r9uk4X3uGnQUuLRi7" className="block relative z-10 md:rotate-[-12deg]">
          <img
            src="assets/slide_4/bg4_2.avif"
            alt="venue title"
            className="img-fluid img-float pl-[10vw] md:pl-[53vw] pr-[0vw] md:pr-[2vw] -mt-[20vw] md:-mt-[10vw]"
          />
        </a> 
        <img
          src="assets/slide_4/bg4_3.avif"
          alt="venue title"
          className="img-fluid img-float -mt-[35vw] md:-mt-[2vw] md:pl-[54vw] md:pr-[3vw] relative z-20 pointer-events-none mobile-com"
        /> 
        <img
          src="assets/desktop/bg4_1.avif"
          alt="venue title"
          className="img-fluid img-float -mt-[46vw] md:-mt-[50vw] md:pl-[0vw] md:pr-[28vw] relative z-20 pointer-events-none ds-com"
        /> 
      </div>
    </section>
  
    </div>
    {/* break */}
    <div
      className="bg bg-[url('assets/slide_5/bg5.avif')] md:pt-[56.5%] md:bg-[url('assets/desktop/bg5.avif')]"
      id="5"
    >
      <section
        className="text-center top-[0%]"
      >
        <img
          src="assets/slide_5/bg5_1.avif"
          alt="attire title"
          className="img-fluid img-float pl-[4vw] pr-[40vw] mt-[22vw] mobile-com"
        />
        <img
          src="assets/desktop/bg5_1.avif"
          alt="attire title"
          className="img-fluid img-float pl-[4vw] pr-[48vw] mt-[8vw] ds-com"
        />
          <img
          src="assets/slide_5/bg5_2.avif"
          alt="attire color"
          className="img-fluid img-float mt-[10vw] pl-[15vw] pr-[15vw] md:pl-[50vw] md:pr-[15vw] md:-mt-[40vw]"
        />
      </section>
    </div>
    {/* break */}
    <div
      className="bg bg-[url('assets/slide_6/bg6.avif')] md:bg-[url('assets/desktop/bg6.avif')]"
      id="6"
    >
      <section className="text-center top-[0%]">
        <img
          src="assets/slide_6/bg6_1.avif"
          alt="attire title"
          className="img-fluid img-float pl-[10vw] pr-[10vw] mt-[11vw] mobile-com"
        />
        <img
          src="assets/desktop/bg6_1.avif"
          alt="attire title"
          className="img-fluid img-float pl-[7vw] pr-[46.5vw] mt-[10vw] ds-com"
        />
            <div className="grid grid-cols-1 -mt-[6vw] gap-x-[0vw] pl-[37vw] pr-[10vw] md:-mt-[36vw] md:pl-[55vw] md:pr-[10vw]">
              <div className="rotate-[17deg] md:-rotate-[17deg] ml-[18vw] md:ml-[1vw] md:mr-[19.5vw]">
                <img
                src="assets/slide_6/bg6_2.avif"
                alt="gallery img 3"
                className="img-fluid img-float"
                onClick={() => showSlide(1)}
              />
              </div>
              <div className="-rotate-[17deg] md:rotate-[17deg] mr-[21vw] -mt-[10.5vw] md:ml-[14vw] md:mr-[6vw]">
                <img
                src="assets/slide_6/bg6_3.avif"
                alt="gallery img 3"
                className="img-fluid img-float"
                onClick={() => showSlide(2)}
              /> 
              </div>
              <div className="rotate-[17deg] md:-rotate-[17deg] ml-[21vw] -mt-[9vw] md:ml-[0vw] md:mr-[20vw] md:-mt-[1vw]">
                <img
                src="assets/slide_6/bg6_4.avif"
                alt="gallery img 3"
                className="img-fluid img-float"
                onClick={() => showSlide(3)}
              />
              </div>
              <div className="-rotate-[17deg] md:rotate-[17deg] ml-[3vw] mr-[18vw] -mt-[10vw] md:ml-[12vw] md:mr-[8vw]">
                <img
                src="assets/slide_6/bg6_5.avif"
                alt="gallery img 3"
                className="img-fluid img-float"
                onClick={() => showSlide(4)}
              /> 
            </div>
              </div>
          <div>
            <img
            src="assets/slide_6/bg6_6.avif"
            alt="attire title"
            className="img-fluid img-float pl-[9vw] pr-[9vw] mt-[8vw] md:mt-[0vw] md:pl-[28vw] md:pr-[28vw] mobile-com"
          />
          </div>
      </section>
    </div>
    <div
    className="bg bg-[url('assets/slide_a/bga.avif')] md:bg-[url('assets/slide_a/bga_ds.avif')] md:pt-[61.6%]"
    
  >
    <section className="text-center top-[0%]">
      <img
        src="assets/slide_a/a1.avif"
        alt="invitation title"
        className="img-fluid img-float mt-[18vw] pl-[48vw] md:mt-[15vw] md:pl-[34vw] md:pr-[34vw]"
      />
      <img
        src="assets/slide_a/a2.avif"
        alt="invitation title"
        className="img-fluid img-float mt-[84vw] pl-[51vw] md:mt-[5vw] md:pl-[47vw] md:pr-[26vw]"
      />
    </section>
  </div>
  <div
    className="bg bg-[url('assets/slide_b/bgb.avif')] md:bg-[url('assets/slide_b/bgb_ds.avif')]"
    
  >
    <section className="text-center top-[0%]">
      <img
        src="assets/slide_b/b1.avif"
        alt="invitation title"
        className="img-fluid img-float mt-[90vw] pr-[53vw] md:mt-[24vw] md:pr-[72vw]"
      />

    </section>
  </div>
  
    {/* break */}
    <div
      className="bg bg-[url('assets/slide_7/bgg7.avif')] pt-[198%] text-[12px] md:bg-[url('assets/desktop/bg7.avif')] md:pt-[117%]"
      id="7"
    >
      <section
        className="text-center top-[0%]"
      >
        <img
          src="assets/slide_7/bg7_1.avif"
          alt="invitation"
          className="img-fluid img-float pl-[4vw] pr-[6vw] mt-[5vw] md:pl-[22vw] md:pr-[22vw] md:-mt-[5vw]"
        />

        <div className="pl-[18vw] pr-[18vw] mt-[7vw] md:mt-[4vw] md:px-[33vw]">
            <form
            action="{{ route('guests.wish') }}"
            method="post"
            className="wish-form text-slate-50"
          >
            <label htmlFor="sender" className="text-center text-black fw-light w-100 text-[4vw] mb-[4px]">
              NAMA:
            </label>
            <input
              type="text"
              name="sender"
              id="sender"
                className="w-full mb-[10px] p-[5px] md:p-[10px] border-none rounded-lg"
              required
            />

            <label htmlFor="wish" className="text-center text-black fw-light w-full text-[4vw] mb-[4px]">
              WISH:
            </label>
            <textarea
              name="wish"
              id="wish"
              rows={1}
              className="w-full mb-[15px] p-[5px] md:p-[10px] border-none rounded-lg"
              required
            ></textarea>

            <button
              type="submit"
              className="btn w-full mb-[2px] border-none p-[5px] md:p-[10px] rounded-lg bg-[#DAB585] text-black hover:text-black"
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
                  { wish.sender }<br />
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
          src="assets/slide_7/bg7_2.avif"
          alt="invitation"
          className="img-fluid img-float px-4 thanks"
        />
      </section>
    </div>
   {/* break */}
    <div
      className="fixed inset-0 z-50 hidden bg-black bg-opacity-50 flex items-center justify-center"
      id="myModal"
    >
      <div className="relative max-w-4xl w-full mx-4">
        <div className="bg-transparent rounded-lg overflow-hidden">
          <div className="relative" id="carouselExample">
            <div className="flex transition-transform duration-300 ease-in-out">
              <div className="w-full flex-shrink-0 px-4 py-6" id="act1">
                <img
                  src="assets/slide_6/g1.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 1"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act2">
                <img
                  src="assets/slide_6/g2.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 2"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act3">
                <img
                  src="assets/slide_6/g3.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 3"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act4">
                <img
                  src="assets/slide_6/g4.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 4"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act5">
                <img
                  src="assets/slide_6/g5.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 5"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act6">
                <img
                  src="assets/slide_6/g6.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 6"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act7">
                <img
                  src="assets/slide_6/g7.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 7"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act8">
                <img
                  src="assets/slide_6/g8.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 8"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act9">
                <img
                  src="assets/slide_6/g9.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 9"
                />
              </div>
              <div className="w-full flex-shrink-0 px-4 py-6 hidden" id="act10">
                <img
                  src="assets/slide_6/g10.avif"
                  className="block w-full h-auto lg:max-h-[80vh] rounded object-contain"
                  alt="Gallery image 10"
                />
              </div>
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
    <div id="overlay" onClick={hideOverlay}>
      <section
        id="overlay-contents"
        className="flex flex-col justify-center items-center"
      >
        <div className="bg-[url('assets/cover/bgcover_2.avif')] md:bg-[url('assets/cover/bgcover_1.avif')] dear-box translate-y-[7vw] md:translate-y-[11vw]">
          <p className="translate-y-[-7vw] text-light text-dark text-2xl md:text-3xl md:translate-y-[-10vw]">{guestName}</p>
        </div>
        <p
          className="cinzel text-bold mb-[2vw] md:mb-[1vw] mt-[4vw] text-md px-3 md:text-[1.8vw] text-white md:text-black"
        >
          Valid for: {validFor} person
        </p>
      </section>
    </div>
  </body>
  );
}

