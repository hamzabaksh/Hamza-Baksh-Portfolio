import {hb} from '../content'
import {useState,useEffect} from 'react'
import './hbAbout.css'

export default function AboutPage(){
 const [resume,setResume]=useState(false)
 useEffect(()=>{
  const controller=new AbortController()
  fetch('/resume.pdf',{method:'HEAD',signal:controller.signal})
   .then(r=>setResume(r.ok && !!r.headers.get('content-type')?.includes('application/pdf')))
   .catch(()=>{})
  return ()=>controller.abort()
 },[])
 return <section className="hbAbout">
  <a href="#home">{hb("9d77e66490dc11d1","← Back to home")}</a>
  <div className="abGrid">
   <h1><svg viewBox="0 0 400 160" preserveAspectRatio="none" aria-label="About"><text y="156" fontSize="180" textLength="398" lengthAdjust="spacingAndGlyphs">{hb("1c8655d5224104a0","ABOUT")}</text></svg><em>{hb("df2070d834fee9be","Me")}</em></h1>
   <figure><div><img src={hb("b7f795836cd16d2a","/images/Portraits/portrait-02.png")} alt="Hamza Baksh in a pinstripe suit and sunglasses"/></div>
    <svg className="abSticker" viewBox="0 0 100 100" aria-hidden="true">
     <circle cx="50" cy="50" r="48" fill="#ffe600" stroke="white" strokeWidth="3"/>
     <path d="M36 27v12m28-12v12M19 54q31 52 62 0" fill="none" stroke="black" strokeWidth="6" strokeLinecap="round"/>
    </svg>
   </figure>
   <div className="abBio abStoryV2">
    <h2>{hb("3e777f95716cef73","Hi, I’m Hamza Baksh.")}</h2>
    <p>{hb("0913380be687ee5a","I build web apps, design brand identities and tell stories through photography and film.")}</p>
    <div className="abLinks">
     <a href="#contact" onClick={()=>window.scrollTo(0,0)}>{hb("8dca510e5c0778a4","Let’s talk ↗")}</a>
     <a href="#work">{hb("b47ef62673359eda","Explore my work ↗")}</a>
     {resume && <a href="/resume.pdf" download>{hb("4df0e41e5258bdf8","Résumé ↓")}</a>}
    </div>
   </div>
  </div>
  <dl className="abFacts">
   <div><dt>{hb("2e3d3d55f89482c0","Hometown")}</dt><dd>{hb("d3014f0bf4d3c331","Burhanpur, MP")}</dd></div>
   <div><dt>{hb("ef96a726b09429b1","Based in")}</dt><dd>{hb("9bcf76c669a50c54","Bhopal, MP")}</dd></div>
   <div><dt>{hb("8a37e39e45b53aa9","Age")}</dt><dd>{hb("d6c58e761f7d165e","19 years")}</dd></div>
   <div><dt>{hb("76ebf04b57363189","Currently")}</dt><dd>{hb("f6cb7a1e5743b11c","2nd year, B.Tech")}</dd></div>
  </dl>
  <section className="abRow">
   <h3><span>01</span> {hb("15a2acaa8ea65137","My story")}</h3>
   <div><p>{hb("80aa920407638b43","I’m from Burhanpur and now study computer science in Bhopal. My camera still shapes the way I design. When I’m framing a street photo or laying out an app screen, I start with the same question.")}</p>
   <blockquote>{hb("f6d796371c628eef","What should you notice first?")}</blockquote></div>
  </section>
  <section className="abRow">
   <h3><span>02</span> {hb("6f86b67ac49e527d","Education")}</h3>
   <div className="abSchools"><div><small>{hb("eb67c7c1e6e38316","College · Bhopal")}</small><h4>{hb("b404536d84bac37b","TIT College")}</h4><p>{hb("75aea53f58d445ac","B.Tech in Computer Science & Engineering, specialising in Artificial Intelligence & Data Science.")}</p></div>
   <div><small>{hb("beed49fe6a38d388","School · Burhanpur")}</small><h4>{hb("15c42871de6fe016","Hakimia English School")}</h4><p>{hb("801e067a689d6834","Burhanpur, Madhya Pradesh.")}</p></div></div>
  </section>
  <section className="abRow">
   <h3><span>03</span> {hb("b536149181ed5164","What I do")}</h3>
   <div className="abPractice">
    <article><a href="#development"><span className="abPracticeLabel">{hb("f227b2eece12d2b1","Development & AI")}</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>{hb("6ca231b78b51e093","My projects range from Gahana Puzzle, a 20-level pattern game, to AquaMotion AI, a team project exploring how swimmers can review their technique.")}</p></article>
    <article><a href="#graphic-design"><span className="abPracticeLabel">{hb("a4630b5fa52832f7","Design & branding")}</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>{hb("bf29a53d3b8a189d","I work on interfaces, logos and print layouts. For AL-AROVIAN, I explored how a perfume brand could carry the same look from a poster to an online store.")}</p></article>
    <article><a href="#photography"><span className="abPracticeLabel">{hb("1eb97c95914cb46d","Photography")}</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>{hb("0c1d6630989cb748","I photograph street scenes, architecture and nature, looking for the details that give a place its character.")}</p></article>
    <article><a href="#films"><span className="abPracticeLabel">{hb("bed6074fa30e0e16","Film & editing")}</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>{hb("ddc63039ff12b372","I edit travel reels and project explainers. For JeewanSetu AI, I used simple Hindi narration to explain life insurance through everyday situations.")}</p></article>
   </div>
  </section>
  <section className="abRow">
   <h3><span>04</span> {hb("7b327999b35b315a","Off the clock")}</h3>
   <div><p>{hb("b0be8c7e05a867df","On trips, I collect short clips, photos and ideas for my next edit.")}</p><a className="abMore" href="#beyond-work">{hb("0d1f262a83f0d643","Beyond Work ↗")}</a></div>
  </section>
  <footer className="abEnd"><h3>{hb("c63aa8241af6a522","Have a project in mind?")}</h3><a href="#contact" onClick={()=>window.scrollTo(0,0)}>{hb("2acb2e08069e9e0b","Start a conversation ↗")}</a></footer>
 </section>
}
