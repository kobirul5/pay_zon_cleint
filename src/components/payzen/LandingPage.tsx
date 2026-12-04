"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Bell, CreditCard, Fingerprint, KeyRound, LockKeyhole, Menu, ShieldCheck, Wallet, X } from "lucide-react";

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.65, ease: "easeOut" as const } };

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#hero" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="PayZen home"><span className="brand-mark" aria-hidden="true">Z</span><span>PayZen</span></a>;
}

function PhoneMock({ type = "balance" }: { type?: "balance" | "bills" | "activity" }) {
  return <div className={`phone-scene phone-${type}`} aria-label="PayZen mobile app preview">
    <div className="phone"><div className="phone-screen"><div className="phone-status"><span>9:41</span><span>▮▮ ◉ ▰</span></div><div className="phone-top"><div className="avatar">LT</div><div><small>Hello, welcome back</small><strong>Leo Turner</strong></div><Bell size={17} /></div>
      {type === "balance" ? <><p className="screen-label">Total Balance</p><div className="balance">$36,280<span>.00</span></div><div className="card-meta">PayZen Debit <span>•• 2365</span><span className="mastercard">●●</span></div><div className="quick-actions"><span><ArrowUpRight />Send</span><span><ArrowDownLeft />Receive</span><span><ArrowLeftRight />Transfer</span><span><Menu />More</span></div><p className="screen-label recent-title">Recent activity <small>See all</small></p><Transaction name="Coffee House" amount="−$8.50" /></> : type === "bills" ? <><p className="screen-label">Bill payments</p><div className="bill-categories"><span>💡<small>Utilities</small></span><span>▦<small>Internet</small></span><span>⌂<small>Rent</small></span><span>◉<small>More</small></span></div><p className="screen-label recent-title">Due this week</p><div className="bill-row"><b className="bill-icon">⚡</b><span><strong>Electric Co.</strong><small>Due in 2 days</small></span><b>$84.20</b></div><div className="bill-row"><b className="bill-icon lilac">◉</b><span><strong>Stream Plus</strong><small>Due tomorrow</small></span><b>$14.99</b></div><button className="screen-button">Pay all bills</button></> : <><p className="screen-label">Transactions</p>{["James Wilson", "Northstar Market", "Spotify Premium", "Maya Chen"].map((name, i) => <Transaction key={name} name={name} amount={["+$350.00", "−$42.80", "−$10.99", "+$120.00"][i]} />)}</>}
    </div><div className="phone-island" /></div>
  </div>;
}

function Transaction({ name, amount }: { name: string; amount: string }) { return <div className="transaction"><span className="transaction-icon"><ArrowDownLeft size={17} /></span><span><strong>{name}</strong><small>Today · Payment</small></span><b className={amount.startsWith("+") ? "positive" : ""}>{amount}</b></div>; }

function HeroCards() { return <div className="cards-stage" aria-label="Three PayZen payment cards"><div className="grid-glow" />
  <div className="bank-card card-amber"><span>Leo Turner</span><CreditCard /><b>••••</b><strong>PAYZEN</strong></div>
  <div className="bank-card card-violet"><span>Leo Turner</span><CreditCard /><b>••••</b><strong>PAYZEN</strong></div>
  <div className="bank-card card-slate"><span>Leo Turner</span><CreditCard /><b>••••</b><strong>PAYZEN</strong></div>
  <a className="scroll-badge" href="#security"><span>Explore more · Explore more ·</span><i><ArrowDown size={26} /></i></a>
 </div>; }

export default function LandingPage() {
  const [open, setOpen] = useState(false);
  const links = [["Home", "#hero"], ["Security", "#security"], ["Features", "#features"], ["How It Works", "#how-it-works"]];
  return <div className="payzen-site">
    <section className="hero" id="hero">
      <header className="site-nav"><div className="nav-inner"><Brand /><nav className="desktop-links" aria-label="Primary navigation">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav><a className="nav-login" href="#get-started">Login</a><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button></div>
        <AnimatePresence>{open && <motion.nav className="mobile-links" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label="Mobile navigation">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a href="#get-started" onClick={() => setOpen(false)}>Login</a></motion.nav>}</AnimatePresence>
      </header>
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: "easeOut" }}><span className="eyebrow"><span /> MONEY, MADE MORE HUMAN</span><h1>Manage your money.<br />Send payments. <em>Stay in control.</em></h1><p>Meet the secure digital wallet that makes everyday money feel effortless. Pay, send and keep track of it all in one place.</p><div className="hero-actions"><a className="button button-primary" href="#get-started">Create free account <ArrowUpRight size={18} /></a><a className="button button-light" href="#how-it-works">See how it works <ArrowDown size={17} /></a></div><div className="hero-proof"><span className="avatar-stack"><i>J</i><i>M</i><i>A</i></span><span><strong>Payments with peace of mind</strong><small>Built for your everyday</small></span><ShieldCheck size={20} /></div></motion.div>
      <motion.div className="hero-art" initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .18 }}><HeroCards /></motion.div>
      <div className="hero-bottom-wave" />
    </section>

    <section className="security section-wrap" id="security"><motion.div className="security-intro" {...reveal}><div className="security-copy"><span className="eyebrow"><span /> YOUR MONEY, PROTECTED</span><h2>Built with security<br />you can <em>trust.</em></h2><p>We protect every payment with thoughtful safeguards and trusted partners, so you can focus on what matters.</p><a className="button button-primary" href="#features">Explore our security standards <ArrowUpRight size={18} /></a></div><div className="shield-art" aria-hidden="true"><div className="shield-halo"/><div className="shield-shape"><ShieldCheck size={142} strokeWidth={1.25} /></div><div className="shield-sparkle">✦</div></div></motion.div>
      <div className="security-points">{[[<LockKeyhole />, "Bank-grade encryption", "Your personal and payment data stays encrypted at every step."], [<Fingerprint />, "Two-factor authentication", "An extra layer of identity checks keeps your account yours."], [<KeyRound />, "Trusted payment partners", "We work with regulated partners to handle payments securely."]].map(([icon, title, copy]) => <motion.article key={String(title)} {...reveal} className="security-point"><span className="point-icon">{icon}</span><h3>{title}</h3><p>{copy}</p></motion.article>)}</div>
    </section>

    <section className="features" id="features"><div className="section-wrap"><motion.div className="features-heading" {...reveal}><div><span className="eyebrow"><span /> THE EVERYDAY, SIMPLIFIED</span><h2>Everything you need<br />to manage <em>payments.</em></h2></div><p>From the first tap to the final receipt, PayZen keeps your money moving simply and clearly.</p></motion.div>
      <div className="feature-list">
        <Feature number="01" title="Send & receive money" description="Move money in moments. Send to friends or get paid with a few taps, with clear updates along the way." type="balance" />
        <Feature number="02" title="Bills, handled" description="Pay utilities and subscriptions from one place. Schedule payments and stay ahead of every due date." type="bills" reverse />
        <Feature number="03" title="Know where it goes" description="See every payment as it happens. Search your activity and get a clearer picture of your spending." type="activity" />
      </div></div></section>

    <section className="steps section-wrap" id="how-it-works"><motion.div className="steps-title" {...reveal}><span className="eyebrow"><span /> SIMPLE FROM THE START</span><h2>Get started in<br />three simple <em>steps.</em></h2><p>Your next step toward easier everyday money is just a few minutes away.</p></motion.div><div className="step-grid">{[["01", "Create your account", "Sign up with your email or phone number in minutes."], ["02", "Fund your account", "Add money securely with a trusted payment method."], ["03", "Start paying & managing", "Send money, pay bills and keep everything in view."]].map(([number, title, copy], index) => <motion.article key={number} {...reveal} transition={{ ...reveal.transition, delay: index * .1 }} className="step-card"><span className="step-kicker">STEP {number}</span><div className="step-icon">{index === 0 ? <Wallet /> : index === 1 ? <CreditCard /> : <ArrowUpRight />}</div><h3>{title}</h3><p>{copy}</p><span className="outline-number">{number}</span><span className="step-arrow"><ArrowUpRight size={19} /></span></motion.article>)}</div></section>

    <section className="cta" id="get-started"><div className="cta-orb cta-orb-one"/><div className="cta-orb cta-orb-two"/><div className="cta-inner section-wrap"><motion.div className="cta-copy" {...reveal}><span className="eyebrow eyebrow-white"><span /> A BETTER WAY TO PAY</span><h2>Make your money<br />move <em>with you.</em></h2><p>Get started with PayZen today. The simple, secure way to handle your everyday payments.</p><a className="button button-white" href="mailto:hello@payzen.example">Create free account <ArrowUpRight size={18} /></a><small>No monthly fee. No fuss. Just more control.</small></motion.div><motion.div className="cta-phone" initial={{ opacity: 0, y: 30, rotate: 4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}><PhoneMock /></motion.div></div></section>

    <footer className="site-footer"><div className="section-wrap"><div className="footer-main"><div className="footer-brand-col"><Brand footer /><p>Your money, in good hands.<br />A secure digital wallet for everyday life.</p><div className="socials"><a href="#footer" aria-label="Instagram">ig</a><a href="#footer" aria-label="LinkedIn">in</a><a href="#footer" aria-label="X">𝕏</a></div></div><FooterColumn title="Product" items={[["Features", "#features"], ["Security", "#security"], ["How it works", "#how-it-works"]]} /><FooterColumn title="Company" items={[["About us", "#footer"], ["Careers", "#footer"], ["Journal", "#footer"]]} /><FooterColumn title="Support" items={[["Help center", "mailto:hello@payzen.example"], ["FAQs", "mailto:hello@payzen.example"], ["Contact us", "mailto:hello@payzen.example"]]} /></div><div className="footer-bottom"><span>© 2026 PayZen. All rights reserved.</span><div><a href="#footer">Privacy</a><a href="#footer">Terms</a><span>Made for everyday life <span className="footer-heart">♥</span></span></div></div></div></footer>
  </div>;
}

function Feature({ number, title, description, type, reverse = false }: { number: string; title: string; description: string; type: "balance" | "bills" | "activity"; reverse?: boolean }) { return <motion.article className={`feature-row ${reverse ? "feature-reverse" : ""}`} {...reveal}><div className="feature-visual"><PhoneMock type={type} />{type === "bills" && <div className="float-note bill-note"><span>✓</span><div><strong>Bill paid</strong><small>Electric Co. · just now</small></div></div>}{type === "activity" && <div className="float-note spend-note"><span>↗</span><div><strong>Looking good</strong><small>You’re on track this week</small></div></div>}</div><div className="feature-copy"><span className="feature-number">/{number}</span><h3>{title}</h3><p>{description}</p><a href="#get-started" className="learn-link">Learn more <ArrowUpRight size={16} /></a></div></motion.article>; }

function FooterColumn({ title, items }: { title: string; items: string[][] }) { return <div className="footer-column"><h3>{title}</h3>{items.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>; }
