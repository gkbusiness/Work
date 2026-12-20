import { useMemo, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, BriefcaseBusiness, Building2, Check,
  ChevronDown, CircleHelp, Clock3, Compass, HardHat, Languages,
  MapPin, Menu, Search, ShieldCheck, Sparkles, Users, Wallet,
  X, Zap, HeartHandshake, BadgeCheck, CalendarDays, SlidersHorizontal
} from 'lucide-react'

type Language = 'en' | 'hi'
const copy = {
  en: {
    find: 'Find work', hire: 'Hire workers', how: 'How it works', safety: 'Safety', signIn: 'Sign in',
    join: 'Get started', eyebrow: 'A better way to find your next opportunity',
    headlineA: 'Good work starts', headlineB: 'with the right connection.',
    sub: 'A simpler way for workers and employers to find each other, agree on clear terms and get work moving.',
    workerCta: 'I’m looking for work', employerCta: 'I need workers',
    trust: 'Built around clarity, dignity and trust',
    discover: 'Discover opportunities', discoverSub: 'Explore the kinds of work people can find on WorkConnect.',
    search: 'Search skills or work', location: 'City or area', explore: 'Explore work',
    categories: 'Explore by category', categoriesSub: 'Find opportunities that match the work you know.',
    howTitle: 'Straightforward from the first step.', howSub: 'Less confusion. Clearer expectations. Better connections.',
    step1: 'Create your profile', step1d: 'Share your skills, experience and preferred work location.',
    step2: 'Find the right match', step2d: 'Explore opportunities or discover workers for your requirement.',
    step3: 'Agree and get started', step3d: 'Discuss the details and confirm the work directly.',
    safetyTitle: 'Trust should be part of every connection.', safetySub: 'Clear job details and thoughtful safety features help people make informed decisions.',
    wage: 'Clear work details', wageD: 'See wage, duration, location and expectations before applying.',
    privacy: 'Privacy by design', privacyD: 'Personal details should only be shared when needed and with care.',
    report: 'A way to raise concerns', reportD: 'Reporting and support are core parts of a responsible marketplace.',
    ready: 'Your next connection can start here.', readyD: 'Whether you are looking for work or building a team, take the first step.',
    getWorker: 'Continue as a worker', getEmployer: 'Continue as an employer',
    footer: 'Connecting Workers with Opportunities.', links: 'Explore', company: 'Company', support: 'Support',
    about: 'About WorkConnect', help: 'Help centre', contact: 'Contact', privacyLink: 'Privacy', terms: 'Terms',
    demo: 'Illustrative preview · Not live vacancies', sample: 'Sample', popular: 'Popular skills',
    all: 'All work', construction: 'Construction', driving: 'Driving', electrical: 'Electrical', hospitality: 'Hospitality',
    noResults: 'No matching sample categories. Try another search.',
    menu: 'Open navigation', close: 'Close navigation'
  },
  hi: {
    find: 'काम खोजें', hire: 'कामगार रखें', how: 'कैसे काम करता है', safety: 'सुरक्षा', signIn: 'साइन इन',
    join: 'शुरू करें', eyebrow: 'आपके अगले अवसर तक पहुँचने का बेहतर तरीका',
    headlineA: 'अच्छे काम की शुरुआत', headlineB: 'सही जुड़ाव से होती है।',
    sub: 'कामगारों और नियोक्ताओं को जोड़ने का आसान तरीका—स्पष्ट शर्तों और बेहतर तालमेल के साथ।',
    workerCta: 'मुझे काम चाहिए', employerCta: 'मुझे कामगार चाहिए',
    trust: 'स्पष्टता, सम्मान और भरोसे पर आधारित',
    discover: 'अवसर खोजें', discoverSub: 'WorkConnect पर मिलने वाले काम की श्रेणियाँ देखें।',
    search: 'कौशल या काम खोजें', location: 'शहर या क्षेत्र', explore: 'काम देखें',
    categories: 'काम की श्रेणी चुनें', categoriesSub: 'अपने कौशल से मेल खाते अवसर खोजें।',
    howTitle: 'पहले कदम से ही आसान।', howSub: 'कम उलझन। स्पष्ट अपेक्षाएँ। बेहतर जुड़ाव।',
    step1: 'अपनी प्रोफाइल बनाएँ', step1d: 'अपने कौशल, अनुभव और पसंदीदा कार्य-क्षेत्र की जानकारी दें।',
    step2: 'सही अवसर खोजें', step2d: 'काम खोजें या अपनी आवश्यकता के लिए कामगार देखें।',
    step3: 'शर्तें तय करें और शुरू करें', step3d: 'काम की जानकारी पर बात करें और आपसी सहमति बनाएँ।',
    safetyTitle: 'हर जुड़ाव में भरोसा ज़रूरी है।', safetySub: 'स्पष्ट जानकारी और सुरक्षा सुविधाएँ बेहतर निर्णय लेने में मदद करती हैं।',
    wage: 'काम की स्पष्ट जानकारी', wageD: 'आवेदन से पहले वेतन, अवधि, स्थान और अपेक्षाएँ देखें।',
    privacy: 'गोपनीयता का ध्यान', privacyD: 'व्यक्तिगत जानकारी केवल ज़रूरत पड़ने पर सावधानी से साझा हो।',
    report: 'समस्या बताने का विकल्प', reportD: 'शिकायत और सहायता एक जिम्मेदार प्लेटफॉर्म के जरूरी हिस्से हैं।',
    ready: 'आपका अगला जुड़ाव यहीं से शुरू हो सकता है।', readyD: 'काम खोज रहे हों या टीम बना रहे हों, पहला कदम उठाएँ।',
    getWorker: 'कामगार के रूप में आगे बढ़ें', getEmployer: 'नियोक्ता के रूप में आगे बढ़ें',
    footer: 'कामगारों को अवसरों से जोड़ना।', links: 'खोजें', company: 'कंपनी', support: 'सहायता',
    about: 'WorkConnect के बारे में', help: 'सहायता केंद्र', contact: 'संपर्क', privacyLink: 'गोपनीयता', terms: 'नियम',
    demo: 'उदाहरण प्रीव्यू · वास्तविक नौकरी नहीं', sample: 'उदाहरण', popular: 'लोकप्रिय कौशल',
    all: 'सभी काम', construction: 'निर्माण', driving: 'ड्राइविंग', electrical: 'इलेक्ट्रिकल', hospitality: 'हॉस्पिटैलिटी',
    noResults: 'कोई मिलती-जुलती उदाहरण श्रेणी नहीं मिली। दूसरा शब्द खोजें।',
    menu: 'नेविगेशन खोलें', close: 'नेविगेशन बंद करें'
  }
}
const categories = [
  { id:'construction', icon:HardHat, en:'Construction & site work', hi:'निर्माण और साइट का काम', count:'Masonry · Helper · Finishing' },
  { id:'electrical', icon:Zap, en:'Electrical & maintenance', hi:'इलेक्ट्रिकल और मेंटेनेंस', count:'Electrician · Technician' },
  { id:'driving', icon:Compass, en:'Driving & delivery', hi:'ड्राइविंग और डिलीवरी', count:'Driver · Delivery' },
  { id:'hospitality', icon:HeartHandshake, en:'Hospitality & services', hi:'हॉस्पिटैलिटी और सेवाएँ', count:'Kitchen · Housekeeping' }
]
const sampleJobs = [
  { title:'Site assistant', category:'construction', place:'Illustrative · Sagar', pay:'Wage to be agreed', type:'Sample listing' },
  { title:'Electrical maintenance', category:'electrical', place:'Illustrative · Jabalpur', pay:'Wage to be agreed', type:'Sample listing' },
  { title:'Local delivery driver', category:'driving', place:'Illustrative · Bhopal', pay:'Wage to be agreed', type:'Sample listing' }
]
function App() {
  const [lang,setLang] = useState<Language>('en')
  const [menuOpen,setMenuOpen] = useState(false)
  const [query,setQuery] = useState('')
  const [active,setActive] = useState('all')
  const t = copy[lang]
  const visible = useMemo(() => sampleJobs.filter(j => (active==='all'||j.category===active) && (j.title.toLowerCase().includes(query.toLowerCase()) || j.category.includes(query.toLowerCase()))),[active,query])
  const nav = <><a href="#discover">{t.find}</a><a href="#employers">{t.hire}</a><a href="#how">{t.how}</a><a href="#safety">{t.safety}</a></>
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#top" aria-label="WorkConnect home"><span className="brand-mark"><span/><span/><span/><span/></span><span>Work<span className="brand-accent">Connect</span><small>Connecting Workers with Opportunities.</small></span></a>
      <nav className="desktop-nav">{nav}</nav>
      <div className="nav-actions">
        <button className="language-btn" onClick={()=>setLang(lang==='en'?'hi':'en')} aria-label="Change language"><Languages size={16}/><span>{lang==='en'?'हिंदी':'English'}</span></button>
        <a className="signin-link" href="#get-started">{t.signIn}</a>
        <a className="button button-dark nav-join" href="#get-started">{t.join}<ArrowUpRight size={16}/></a>
        <button className="mobile-menu-btn" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?t.close:t.menu}>{menuOpen?<X/>:<Menu/>}</button>
      </div>
    </header>
    {menuOpen&&<div className="mobile-menu">{nav}<a href="#get-started" className="button button-dark">{t.join}<ArrowRight size={16}/></a></div>}
    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/>{t.eyebrow}</div>
          <h1>{t.headlineA}<br/><span>{t.headlineB}</span></h1>
          <p className="hero-sub">{t.sub}</p>
          <div className="hero-actions"><a className="button button-blue" href="#get-started">{t.workerCta}<ArrowUpRight size={17}/></a><a className="button button-outline" href="#employers">{t.employerCta}<ArrowUpRight size={17}/></a></div>
          <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={17}/></div><span>{t.trust}</span></div>
        </div>
        <div className="hero-visual" aria-label="Illustration of a worker and employer connecting">
          <div className="visual-topline"><span className="live-dot"/><span>WORKCONNECT / OPPORTUNITY NETWORK</span><span className="visual-number">01 — 03</span></div>
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="connection-line"><span/><span/><span/></div>
          <div className="person-card worker-card"><div className="avatar avatar-worker"><HardHat size={27}/></div><div><b>Skilled worker</b><small>Skills · Availability · Location</small></div><span className="card-check"><Check size={13}/></span></div>
          <div className="center-connect"><span className="connect-symbol"><HeartHandshake size={26}/></span><small>THE RIGHT<br/>CONNECTION</small></div>
          <div className="person-card employer-card"><div className="avatar avatar-employer"><Building2 size={26}/></div><div><b>Local employer</b><small>Clear work · Fair terms</small></div><span className="card-check"><Check size={13}/></span></div>
          <div className="visual-caption"><span>PEOPLE FIRST. WORK FORWARD.</span><ArrowUpRight size={17}/></div>
          <div className="floating-note"><Sparkles size={15}/><span>Skills meet opportunity</span></div>
        </div>
      </section>
      <section className="metrics-strip"><div><span className="metric-symbol"><Users size={18}/></span><b>Worker-first</b><small>Respect at every step</small></div><div><span className="metric-symbol"><Wallet size={18}/></span><b>Clear expectations</b><small>Understand work terms</small></div><div><span className="metric-symbol"><BadgeCheck size={18}/></span><b>Trust by design</b><small>Safety is not an add-on</small></div><div><span className="metric-symbol"><Languages size={18}/></span><b>Made for India</b><small>Hindi + English</small></div></section>
      <section className="section-wrap discover-section" id="discover">
        <div className="section-heading"><div><span className="section-kicker">01 / OPPORTUNITIES</span><h2>{t.discover}</h2><p>{t.discoverSub}</p></div><span className="demo-pill"><span/> {t.demo}</span></div>
        <div className="search-panel"><label className="search-field"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label><div className="search-location"><MapPin size={18}/><span>{t.location}</span><ChevronDown size={15}/></div><a href="#sample-results" className="button button-blue search-submit">{t.explore}<ArrowRight size={16}/></a></div>
        <div className="filter-row"><span>{t.popular}</span><button className={active==='all'?'filter active':'filter'} onClick={()=>setActive('all')}>{t.all}</button>{categories.map(c=><button key={c.id} className={active===c.id?'filter active':'filter'} onClick={()=>setActive(c.id)}>{t[c.id as keyof typeof t]}</button>)}</div>
        <div className="job-grid" id="sample-results">{visible.length?visible.map((job,i)=><article className="job-card" key={job.title}><div className="job-card-top"><span className="job-icon">{i===0?<HardHat/>:i===1?<Zap/>:<Compass/>}</span><span className="sample-label">{t.sample}</span></div><h3>{job.title}</h3><p className="job-place"><MapPin size={14}/>{job.place}</p><div className="job-card-bottom"><span>{job.pay}</span><span className="job-arrow"><ArrowUpRight size={17}/></span></div></article>):<p className="empty-results">{t.noResults}</p>}</div>
      </section>
      <section className="category-section"><div className="section-wrap"><div className="section-heading"><div><span className="section-kicker">02 / SKILLS & TRADES</span><h2>{t.categories}</h2><p>{t.categoriesSub}</p></div><a className="text-link" href="#discover">Explore all <ArrowUpRight size={16}/></a></div><div className="category-grid">{categories.map((c,i)=>{const Icon=c.icon;return <button className="category-card" key={c.id} onClick={()=>{setActive(c.id);document.getElementById('discover')?.scrollIntoView({behavior:'smooth'})}}><span className="category-index">0{i+1}</span><span className="category-icon"><Icon size={23}/></span><b>{lang==='en'?c.en:c.hi}</b><small>{c.count}</small><span className="category-arrow"><ArrowUpRight size={18}/></span></button>})}</div></div></section>
      <section className="section-wrap how-section" id="how"><div className="section-heading"><div><span className="section-kicker">03 / SIMPLE BY DESIGN</span><h2>{t.howTitle}</h2><p>{t.howSub}</p></div></div><div className="steps-grid"><article className="step-card"><span className="step-no">01</span><div className="step-icon"><Users/></div><h3>{t.step1}</h3><p>{t.step1d}</p><span className="step-line"/></article><article className="step-card"><span className="step-no">02</span><div className="step-icon"><Search/></div><h3>{t.step2}</h3><p>{t.step2d}</p><span className="step-line"/></article><article className="step-card"><span className="step-no">03</span><div className="step-icon"><HeartHandshake/></div><h3>{t.step3}</h3><p>{t.step3d}</p><span className="step-line"/></article></div></section>
      <section className="safety-section" id="safety"><div className="section-wrap safety-layout"><div className="safety-intro"><span className="section-kicker">04 / TRUST & SAFETY</span><h2>{t.safetyTitle}</h2><p>{t.safetySub}</p><a className="text-link" href="#footer">{t.help} <ArrowUpRight size={16}/></a></div><div className="safety-list"><article><span><Wallet/></span><div><h3>{t.wage}</h3><p>{t.wageD}</p></div><ArrowUpRight/></article><article><span><ShieldCheck/></span><div><h3>{t.privacy}</h3><p>{t.privacyD}</p></div><ArrowUpRight/></article><article><span><CircleHelp/></span><div><h3>{t.report}</h3><p>{t.reportD}</p></div><ArrowUpRight/></article></div></div></section>
      <section className="section-wrap cta-section" id="get-started employers"><div className="cta-card"><div className="cta-decoration"><span/><span/><span/></div><span className="section-kicker">05 / YOUR NEXT STEP</span><h2>{t.ready}</h2><p>{t.readyD}</p><div className="cta-actions"><a className="button button-white" href="mailto:hello@workconnect.in?subject=Worker%20interest">{t.getWorker}<ArrowUpRight size={16}/></a><a className="button button-ghost" href="mailto:hello@workconnect.in?subject=Employer%20interest">{t.getEmployer}<ArrowUpRight size={16}/></a></div><small className="prototype-note">Prototype only · Contact links are placeholders and do not create accounts.</small></div></section>
    </main>
    <footer id="footer"><div className="section-wrap footer-main"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><span/><span/><span/><span/></span><span>Work<span className="brand-accent">Connect</span><small>{t.footer}</small></span></a><p>Work with clarity. Connect with confidence.</p></div><div className="footer-col"><b>{t.links}</b><a href="#discover">{t.find}</a><a href="#employers">{t.hire}</a><a href="#how">{t.how}</a></div><div className="footer-col"><b>{t.company}</b><a href="#top">{t.about}</a><a href="#safety">{t.safety}</a><a href="#footer">{t.contact}</a></div><div className="footer-col"><b>{t.support}</b><a href="#safety">{t.help}</a><a href="#footer">{t.privacyLink}</a><a href="#footer">{t.terms}</a></div></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} WorkConnect. All rights reserved.</span><span>Designed for people. Built for opportunity.</span></div></footer>
    <nav className="mobile-bottom-nav" aria-label="Quick navigation"><a href="#discover"><Search size={19}/><span>{t.find}</span></a><a href="#employers"><Building2 size={19}/><span>{t.hire}</span></a><a href="#how"><CalendarDays size={19}/><span>{t.how}</span></a><a href="#safety"><ShieldCheck size={19}/><span>{t.safety}</span></a></nav>
  </div>
}
export default App