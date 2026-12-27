import HBHome from './HBHome'
import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, X, Play } from 'lucide-react'

import '@fontsource/anton'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/700.css'
import '@fontsource/dm-sans/900.css'
import '@fontsource/playfair-display/700-italic.css'

import './App.css'
import './posters.css'

const categories = [
  'Development',
  'Graphic Design',
  'Photography',
  'Video Editing'
]

const previews = [
  '/images/ui-ux/aquamotion-ai/desktop/home.png',
  '/images/graphic-design/Poster/arovian.png',
  '/images/Portraits/portrait-11.png',
  '/images/films/Cinematic Travel/cinematic-travel-01.jpeg'
]

import DevelopmentPage from './pages/DevelopmentPage'
import { useEffect as useRouteEffect } from 'react'

import GraphicPage from './pages/GraphicPage'
import PhotoPage from './pages/PhotoPage'
import FilmsPage from './pages/FilmsPage'
import AboutPage from './pages/AboutPage'
import BeyondPage from './pages/BeyondPage'
import ContactPage from './pages/ContactPage'
import HBHeader from './HBHeader'
function App() {
 const [contactPage,setContactPage]=useState(location.hash==='#contact')
 const [beyondPage,setBeyondPage]=useState(location.hash==='#beyond-work')
 const [aboutPage,setAboutPage]=useState(location.hash==='#about')
 const [filmsPage,setFilmsPage]=useState(location.hash==='#films')
 const [photoPage,setPhotoPage]=useState(location.hash==='#photography')
  const [graphicPage,setGraphicPage]=useState(location.hash==='#graphic-design')
  const [devPage,setDevPage]=useState(location.hash==='#development')
  useRouteEffect(()=>{
    function sync(){
 setContactPage(location.hash==='#contact')
 setBeyondPage(location.hash==='#beyond-work')
 setAboutPage(location.hash==='#about')
 setFilmsPage(location.hash==='#films')
 setPhotoPage(location.hash==='#photography')
      setGraphicPage(location.hash==='#graphic-design')
      setDevPage(location.hash==='#development')
      requestAnimationFrame(()=>{
        if(location.hash==='#work') document.getElementById('work')?.scrollIntoView()
        else window.scrollTo(0,0)
      })
    }
    window.addEventListener('hashchange',sync)
    return ()=>window.removeEventListener('hashchange',sync)
  },[])
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const [info, setInfo] = useState('')

  function openInfo(page: string) {
 if(page==='Contact'){setMenuOpen(false);setInfo('');location.hash='contact';window.scrollTo(0,0);return}
    setMenuOpen(false)
    setInfo(page)
  }

  return (
    <main className="portfolio">

      <HBHeader mobile={menuOpen} setMobile={setMenuOpen} contact={()=>openInfo('Contact')} />
      {contactPage ? <ContactPage /> : beyondPage ? <BeyondPage /> : aboutPage ? <AboutPage /> : filmsPage ? <FilmsPage /> : photoPage ? <PhotoPage /> : graphicPage ? <GraphicPage /> : devPage ? <DevelopmentPage /> : <>
<section className="hero" id="home">

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <svg
            viewBox="0 0 1200 275"
            role="img"
            aria-label="Hamza Baksh"
          >
            <text
              x="0"
              y="257"
              textLength="1200"
              lengthAdjust="spacingAndGlyphs"
              fontSize="290"
            >
              HAMZA BAKSH
            </text>
          </svg>
        </motion.h1>

        <motion.div
          className="showcase"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >

          <button
            className="project-card development"
            onClick={() => { location.hash = 'development' }}
            aria-label="View Development"
          >
            <img
              src={previews[0]}
              alt="AquaMotion AI"
            />
          </button>

          <button
            className="project-card graphic"
            onClick={() => (location.hash='graphic-design')}
            aria-label="View Graphic Design"
          >
            <div className="poster-top">
              <span>Graphic<br />Design</span>
              <span>No.02</span>
            </div>

            <div className="poster-heading">
              TYPE<br />
              FORM<br />
              SYSTEM
            </div>

            <span className="poster-star">✳</span>

            <div className="poster-bottom">
              EXPERIMENTS IN<br />
              TYPOGRAPHY, FORM<br />
              AND IDENTITY
            </div>
          </button>

          <button
            className="project-card photography"
            onClick={() => (location.hash='photography')}
            aria-label="View Photography"
          >
            <img
              src={previews[2]}
              alt="Hamza Baksh portrait"
            />
          </button>

          <button
            className="project-card video"
            onClick={() => (location.hash='films')}
            aria-label="View Video Editing"
          >
            <img
              src={previews[3]}
              alt="Cinematic Travel"
            />

            <span className="play-icon">
              <Play size={24} fill="white" />
            </span>
          </button>

          <div className="smiley" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <path
                d="M34 25 L34 40 M64 25 L64 40"
                stroke="black"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M21 55 Q50 100 79 55"
                stroke="black"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

        </motion.div>

      </section>

      <section className="intro" id="work">

        <motion.div
          className="tagline"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <h2>I build for screens.</h2>
          <p>I shoot for stories.</p>
        </motion.div>

        <div className="work-list">

          {categories.map((category, index) => (
            <button
              className="work-item"
              key={category}
              onClick={() => { if(index===0) location.hash='development'; else if(index===1) location.hash='graphic-design'; else if(index===2) location.hash='photography'; else if(index===3) location.hash='films'; else setActive(index) }}
            >
              <span className="number">
                0{index + 1}
              </span>

              <span>{category}</span>

              <ArrowUpRight strokeWidth={3} />
            </button>
          ))}

        </div>

      </section>

      <HBHome />
</>}
{active !== null && (
        <div
          className="overlay"
          onClick={() => setActive(null)}
        >
          <div
            className="preview"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="preview-header">
              <h2>{categories[active]}</h2>
              <button
                aria-label="Close preview"
                onClick={() => setActive(null)}
              >
                <X />
              </button>
            </div>

            <img
              src={previews[active]}
              alt={categories[active]}
            />
          </div>
        </div>
      )}

      {info && (
        <div
          className="overlay"
          onClick={() => setInfo('')}
        >
          <div
            className="info-box"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-info"
              aria-label="Close"
              onClick={() => setInfo('')}
            >
              <X />
            </button>

            <h2>{info === 'About' ? 'About Me.' : "Let's talk."}</h2>

            {info === 'About' ? (
              <p>
                I'm Hamza Baksh, an engineering student
                exploring artificial intelligence, digital
                design, photography and filmmaking.
              </p>
            ) : (
              <p>Contact details coming soon.</p>
            )}
          </div>
        </div>
      )}

    </main>
  )
}

export default App
