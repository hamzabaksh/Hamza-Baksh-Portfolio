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
  <a href="#home">← Back to home</a>
  <div className="abGrid">
   <h1><svg viewBox="0 0 400 160" preserveAspectRatio="none" aria-label="About"><text y="156" fontSize="180" textLength="398" lengthAdjust="spacingAndGlyphs">ABOUT</text></svg><em>Me</em></h1>
   <figure><div><img src="/images/Portraits/portrait-02.png" alt="Hamza Baksh in a pinstripe suit and sunglasses"/></div>
    <svg className="abSticker" viewBox="0 0 100 100" aria-hidden="true">
     <circle cx="50" cy="50" r="48" fill="#ffe600" stroke="white" strokeWidth="3"/>
     <path d="M36 27v12m28-12v12M19 54q31 52 62 0" fill="none" stroke="black" strokeWidth="6" strokeLinecap="round"/>
    </svg>
   </figure>
   <div className="abBio abStoryV2">
    <h2>Hi, I’m Hamza Baksh.</h2>
    <p>I build web apps, design brand identities and tell stories through photography and film.</p>
    <div className="abLinks">
     <a href="#contact" onClick={()=>window.scrollTo(0,0)}>Let’s talk ↗</a>
     <a href="#work">Explore my work ↗</a>
     {resume && <a href="/resume.pdf" download>Résumé ↓</a>}
    </div>
   </div>
  </div>
  <dl className="abFacts">
   <div><dt>Hometown</dt><dd>Burhanpur, MP</dd></div>
   <div><dt>Based in</dt><dd>Bhopal, MP</dd></div>
   <div><dt>Age</dt><dd>19 years</dd></div>
   <div><dt>Currently</dt><dd>2nd year, B.Tech</dd></div>
  </dl>
  <section className="abRow">
   <h3><span>01</span> My story</h3>
   <div><p>I’m from Burhanpur and now study computer science in Bhopal. My camera still shapes the way I design. When I’m framing a street photo or laying out an app screen, I start with the same question.</p>
   <blockquote>What should you notice first?</blockquote></div>
  </section>
  <section className="abRow">
   <h3><span>02</span> Education</h3>
   <div className="abSchools"><div><small>College · Bhopal</small><h4>TIT College</h4><p>B.Tech in Computer Science &amp; Engineering, specialising in Artificial Intelligence &amp; Data Science.</p></div>
   <div><small>School · Burhanpur</small><h4>Hakimia English School</h4><p>Burhanpur, Madhya Pradesh.</p></div></div>
  </section>
  <section className="abRow">
   <h3><span>03</span> What I do</h3>
   <div className="abPractice">
    <article><a href="#development"><span className="abPracticeLabel">Development &amp; AI</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>My projects range from Gahana Puzzle, a 20-level pattern game, to AquaMotion AI, a team project exploring how swimmers can review their technique.</p></article>
    <article><a href="#graphic-design"><span className="abPracticeLabel">Design &amp; branding</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>I work on interfaces, logos and print layouts. For AL-AROVIAN, I explored how a perfume brand could carry the same look from a poster to an online store.</p></article>
    <article><a href="#photography"><span className="abPracticeLabel">Photography</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>I photograph street scenes, architecture and nature, looking for the details that give a place its character.</p></article>
    <article><a href="#films"><span className="abPracticeLabel">Film &amp; editing</span><span className="abPracticeArrow" aria-hidden="true">↗</span></a><p>I edit travel reels and project explainers. For JeewanSetu AI, I used simple Hindi narration to explain life insurance through everyday situations.</p></article>
   </div>
  </section>
  <section className="abRow">
   <h3><span>04</span> Off the clock</h3>
   <div><p>On trips, I collect short clips, photos and ideas for my next edit.</p><a className="abMore" href="#beyond-work">Beyond Work ↗</a></div>
  </section>
  <footer className="abEnd"><h3>Have a project in mind?</h3><a href="#contact" onClick={()=>window.scrollTo(0,0)}>Start a conversation ↗</a></footer>
 </section>
}
