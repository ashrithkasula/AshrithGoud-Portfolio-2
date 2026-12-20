import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Sparkles, Code2, Cpu, Layers3, ExternalLink } from 'lucide-react';

const roles = ['AI-focused Engineer', 'Software Developer', 'Future Forward Deployer'];
const skills = [
  ['Java','Core fundamentals','Practising','java'],['HTML','Page structure','Practising','html'],
  ['CSS','Layouts & styling','Practising','css'],['JavaScript','Web interactivity','Learning','js'],
  ['React','Frontend framework','Learning','react'],['Spring Boot','Java backend','Exploring','spring'],
  ['MySQL','Database','Exploring','sql'],['Git & GitHub','Version control','Learning','git'],
  ['AI / LLMs','AI applications','Exploring','ai']
];
const projects = [
  {name:'RetinaAI',type:'AI + COMPUTER VISION',label:'AI Project',desc:'An AI-assisted concept for diabetic-retinopathy screening and explainable results.',tags:['Python','Streamlit','CNN'],symbol:'◉',tone:'retina',demo:'https://retinaai-sih2026.streamlit.app/' ,repo:'https://github.com/ashrithkasula'},
  {name:'Campus Canteen App',type:'FULL-STACK APPLICATION',label:'Full Stack',desc:'A student canteen ordering concept with menu, order tracking and owner management.',tags:['Java','Spring Boot','MySQL'],symbol:'▣',tone:'canteen',demo:'#',repo:'https://github.com/ashrithkasula'},
  {name:'MediChain',type:'BLOCKCHAIN CONCEPT',label:'Project Idea',desc:'A medicine-verification concept using QR codes and tamper-evident records.',tags:['QR Code','Blockchain','Web'],symbol:'⬡',tone:'medichain',demo:'#',repo:'https://github.com/ashrithkasula'}
];

function OrbitalScene(){
  const group=useRef();
  useFrame((state,delta)=>{ if(group.current){group.current.rotation.y += delta*.075; group.current.rotation.x = Math.sin(state.clock.elapsedTime*.2)*.12;} });
  return <group ref={group}>
    <Float speed={1.4} rotationIntensity={.25} floatIntensity={.6}>
      <mesh><icosahedronGeometry args={[1.25,2]}/><MeshDistortMaterial color="#7c5cff" emissive="#321b78" emissiveIntensity={.7} roughness={.18} metalness={.75} distort={.28} speed={2}/></mesh>
    </Float>
    <mesh rotation={[1.1,.4,.2]}><torusGeometry args={[1.75,.012,12,140]}/><meshBasicMaterial color="#42e8ff"/></mesh>
    <mesh rotation={[.4,1.1,.7]}><torusGeometry args={[2.05,.009,12,140]}/><meshBasicMaterial color="#ff62c8"/></mesh>
    <mesh position={[1.65,.8,.1]}><sphereGeometry args={[.12,24,24]}/><meshStandardMaterial color="#42e8ff" emissive="#42e8ff" emissiveIntensity={2}/></mesh>
    <mesh position={[-1.7,-.7,.2]}><sphereGeometry args={[.09,24,24]}/><meshStandardMaterial color="#ff62c8" emissive="#ff62c8" emissiveIntensity={2}/></mesh>
  </group>
}
function Scene(){return <div className="scene"><Canvas camera={{position:[0,0,6],fov:42}} dpr={[1,1.5]}><ambientLight intensity={1.4}/><pointLight position={[4,4,4]} intensity={25} color="#8a63ff"/><pointLight position={[-4,-2,3]} intensity={12} color="#28dfff"/><Suspense fallback={null}><Stars radius={45} depth={30} count={900} factor={2} saturation={.5} fade speed={.5}/><OrbitalScene/></Suspense><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.35}/></Canvas></div>}

function Reveal({children,className='',delay=0}){return <motion.div className={className} initial={{opacity:0,y:45,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.16}} transition={{duration:.75,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>}
function TiltCard({children,className=''}) {
  const ref=useRef(null); const [tilt,setTilt]=useState({x:0,y:0});
  function move(e){const r=ref.current.getBoundingClientRect();setTilt({x:((e.clientY-r.top)/r.height-.5)*-10,y:((e.clientX-r.left)/r.width-.5)*10})}
  return <motion.div ref={ref} className={`tilt-card ${className}`} onMouseMove={move} onMouseLeave={()=>setTilt({x:0,y:0})} animate={{rotateX:tilt.x,rotateY:tilt.y}} transition={{type:'spring',stiffness:180,damping:18}}>{children}</motion.div>
}
function App(){
  const [menu,setMenu]=useState(false); const [role,setRole]=useState(0); const [typed,setTyped]=useState(''); const [scroll,setScroll]=useState(0);
  const mx=useMotionValue(0), my=useMotionValue(0);
  const sx=useSpring(mx,{stiffness:80,damping:18}), sy=useSpring(my,{stiffness:80,damping:18});
  const heroX=useTransform(sx,[-500,500],[-12,12]), heroY=useTransform(sy,[-400,400],[10,-10]);
  useEffect(()=>{const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;setScroll(max>0?scrollY/max*100:0)};window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[]);
  useEffect(()=>{const onMove=e=>{mx.set(e.clientX-innerWidth/2);my.set(e.clientY-innerHeight/2)};window.addEventListener('pointermove',onMove);return()=>window.removeEventListener('pointermove',onMove)},[mx,my]);
  useEffect(()=>{let i=0;let timer;const type=()=>{const word=roles[role];setTyped(word.slice(0,i+1));i++;if(i<=word.length){timer=setTimeout(type,65)}else{timer=setTimeout(()=>setRole(v=>(v+1)%roles.length),1550)}};setTyped('');i=0;timer=setTimeout(type,250);return()=>clearTimeout(timer)},[role]);
  const close=()=>setMenu(false);
  return <div className="app-shell">
    <div className="scroll-progress" style={{transform:`scaleX(${scroll/100})`}}/>
    <div className="ambient ambient-a"/><div className="ambient ambient-b"/><div className="ambient ambient-c"/>
    <div className="grain"/>
    <header className="topbar">
      <a className="brand" href="#home">AG<span>.</span></a>
      <button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'nav-links open':'nav-links'}>{['Home','Skills','Projects','About','Contact'].map(x=><a key={x} href={`#${x.toLowerCase()}`} onClick={close}>{x}</a>)}</nav>
      <a className="top-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.2}}><i/> OPEN TO OPPORTUNITIES <span>·</span> 2026</motion.div>
          <motion.p className="hero-kicker" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>HELLO, WORLD. I'M</motion.p>
          <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.4}}>Kasula <span className="gradient-name">Ashrith Goud</span></motion.h1>
          <motion.div className="role-line" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}><span className="role-bracket">/</span> {typed}<span className="cursor">|</span></motion.div>
          <motion.p className="hero-description" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1}}>I’m learning to build intelligent, useful and user-friendly digital experiences with modern web technologies and AI.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.1}}>
            <a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="btn btn-ghost" href="/Resume.pdf" download><Download size={16}/> Download CV</a>
          </motion.div>
          <motion.div className="hero-meta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.3}}>
            <div><b>B.Tech</b><small>3rd Year</small></div><div><b>Java + Web</b><small>Learning & building</small></div><div><b>AI + FDE</b><small>Career direction</small></div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" style={{x:heroX,y:heroY}} initial={{opacity:0,scale:.82}} animate={{opacity:1,scale:1}} transition={{duration:1.1,delay:.3}}>
          <Scene/>
          <div className="orbit-label label-top"><Sparkles size={14}/> CREATIVE ENGINEERING</div>
          <div className="orbit-label label-bottom"><Code2 size={14}/> BUILD · LEARN · SHIP</div>
          <div className="floating-code"><span>const</span> future = <b>build()</b>;</div>
          <div className="floating-chip"><span className="chip-dot"/> Available to connect</div>
        </motion.div>
        <a className="scroll-cue" href="#skills"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <Reveal className="section-intro"><p className="eyebrow">01 / TOOLKIT</p><h2>Curiosity, meet <span className="gradient-text">capability.</span></h2><p>Technologies I'm learning, practising and using in projects.</p></Reveal>
        <div className="skill-grid">{skills.map(([name,desc,status,kind],i)=><Reveal key={name} delay={i*.045}><TiltCard className="skill-card"><div className={`skill-symbol ${kind}`}>{({java:'♨',html:'5',css:'3',js:'JS',react:'⚛',spring:'✿',sql:'▤',git:'⌘',ai:'✧'})[kind]}</div><h3>{name}</h3><p>{desc}</p><span className={`status ${status.toLowerCase()}`}>{status}</span></TiltCard></Reveal>)}</div>
        <p className="honesty-note"><Sparkles size={15}/> Skill labels reflect my current learning progress.</p>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <Reveal className="section-intro"><p className="eyebrow">02 / SELECTED WORK</p><h2>Ideas made <span className="gradient-text">tangible.</span></h2><p>A selection of projects and concepts from my development journey.</p></Reveal>
        <div className="project-grid">{projects.map((p,i)=><Reveal key={p.name} delay={i*.12}><TiltCard className="project-card"><div className={`project-art ${p.tone}`}><span className="project-symbol">{p.symbol}</span><span className="project-type">{p.type}</span><span className="art-orbit"/></div><div className="project-body"><div className="project-title"><h3>{p.name}</h3><span>{p.label}</span></div><p>{p.desc}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-links"><a href={p.demo} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14}/></a><a href={p.repo} target="_blank" rel="noreferrer">GitHub <Github size={14}/></a></div></div></TiltCard></Reveal>)}</div>
      </section>

      <section className="section-wrap about-section" id="about">
        <Reveal className="about-panel"><p className="eyebrow">03 / THE PERSON BEHIND THE CODE</p><h2>Curious mind.<br/><span className="gradient-text">Consistent builder.</span></h2><p>I'm a B.Tech student working towards a career in software development and AI-focused engineering. I enjoy learning step by step, turning concepts into practical projects, and improving through consistent practice.</p><div className="about-stats"><div><b>01</b><small>Stay curious</small></div><div><b>02</b><small>Build with purpose</small></div><div><b>03</b><small>Keep improving</small></div></div></Reveal>
        <Reveal className="quote-panel" delay={.15}><div className="quote-icon"><Layers3/></div><p>Learn deeply.<br/>Build boldly.<br/><span>Keep improving.</span></p><small>— MY DEVELOPER MINDSET</small><div className="quote-decoration">✳</div></Reveal>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <Reveal className="contact-card"><p className="eyebrow">04 / START A CONVERSATION</p><h2>Have something<br/><span className="gradient-text">interesting in mind?</span></h2><p>Have an idea, opportunity or collaboration in mind? Feel free to connect.</p><a className="btn btn-primary" href="mailto:ashrithkasula29@gmail.com"><Mail size={17}/> Email me <ArrowUpRight size={17}/></a><div className="social-row"><a href="https://www.linkedin.com/in/kasula-ashrith-8a4a29341/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a><a href="https://github.com/ashrithkasula" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.instagram.com/ashrithgoud/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://x.com/Icon_bhAAi" target="_blank" rel="noreferrer">X ↗</a></div></Reveal>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home">AG<span>.</span></a><p>Designed & built with curiosity <span>✦</span></p><small>© {new Date().getFullYear()} Ashrith Goud</small></footer>
    <button className="back-top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"><ArrowUpRight/></button>
  </div>
}
export default App;
