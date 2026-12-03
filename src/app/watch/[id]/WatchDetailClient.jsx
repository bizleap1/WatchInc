"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Share2, Maximize2, ChevronDown, Play, X } from "lucide-react";
import { collection } from "@/data/collection";
import { SITE_CONFIG, getPractitionerName } from "@/data/site-config";
import { useStore } from "@/store/useStore";
import Navbar from "@/components/layout/Navbar";
import FooterSection from "@/components/sections/FooterSection";
import CartDrawer from "@/components/cart/CartDrawer";
import PrelaunchWaitlistModal from "@/components/forms/PrelaunchWaitlistModal";
import styles from "./WatchDetailClient.module.css";

const isRealValue = (value) => value != null && String(value).trim() !== "" && !/[{}]/.test(String(value));

export default function WatchDetailClient({ product }) {
  const openWaitlist = useStore((s) => s.openWaitlist);
  const setActiveWorld = useStore((s) => s.setActiveWorld);
  const [activeImage, setActiveImage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [accordion, setAccordion] = useState(null);
  const [filmAvailable, setFilmAvailable] = useState(false);
  const [showFilm, setShowFilm] = useState(false);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);
  const touchStart = useRef(null);
  const gallery = [
    { src: product.images.front, label: "Front view", contain: true },
    { src: product.images.moody, label: "Diagonal view", contain: true },
    { src: product.images.dialMacro, label: "Stone detail", contain: false },
  ].filter((image) => image.src);
  const price = isRealValue(product.price) ? product.price : isRealValue(SITE_CONFIG.watchPrice) ? SITE_CONFIG.watchPrice : null;
  const otherPieces = collection.filter((item) => item.id !== product.id);
  const practitioner = getPractitionerName();

  useEffect(() => {
    setActiveWorld(product.id);
    setActiveImage(0);
    setFilmAvailable(false);
    setShowFilm(false);
    try { setSaved(localStorage.getItem(`watchinc-saved-${product.id}`) === "yes"); } catch {}
    let cancelled = false;
    fetch("/api/films/status").then((r) => r.ok ? r.json() : { available: [] }).then((data) => {
      if (!cancelled) setFilmAvailable(Array.isArray(data.available) && data.available.includes(product.id));
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [product.id, setActiveWorld]);

  useEffect(() => {
    if (!zoom) return;
    lastFocus.current = document.activeElement;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape") setZoom(false);
      if (event.key === "ArrowRight") setActiveImage((i) => (i + 1) % gallery.length);
      if (event.key === "ArrowLeft") setActiveImage((i) => (i - 1 + gallery.length) % gallery.length);
      if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll("button");
        if (!controls?.length) return;
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = before; window.removeEventListener("keydown", handleKey); lastFocus.current?.focus(); };
  }, [zoom, gallery.length]);

  const toggleSaved = () => {
    setSaved((previous) => {
      try { localStorage.setItem(`watchinc-saved-${product.id}`, !previous ? "yes" : "no"); } catch {}
      return !previous;
    });
  };
  const share = async () => {
    const url = `${window.location.origin}/watch/${product.id}`;
    try {
      if (navigator.share) { await navigator.share({ title: `${product.name} — Watch Inc`, url }); return; }
      await navigator.clipboard.writeText(url);
      setShareStatus("Link copied");
    } catch (error) { if (error.name !== "AbortError") setShareStatus("Copy the page URL to share"); }
  };
  const join = () => openWaitlist(product.id);

  return <>
    <Navbar />
    <main className={styles.page}>
      <div className={styles.breadcrumb}><Link href="/watches">The collection</Link><span>/</span><span>{product.name}</span></div>
      <section className={styles.hero} aria-labelledby="product-title">
        <div className={styles.gallery}>
          <button className={styles.mainImage} type="button" aria-label={`Enlarge ${gallery[activeImage].label}`} onClick={() => setZoom(true)}
            onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => { if (touchStart.current == null) return; const distance = touchStart.current - e.changedTouches[0].clientX; if (Math.abs(distance) > 45) setActiveImage((i) => (i + (distance > 0 ? 1 : -1) + gallery.length) % gallery.length); touchStart.current = null; }}>
            <Image key={gallery[activeImage].src} src={gallery[activeImage].src} alt={`${product.name}, ${product.stone} — ${gallery[activeImage].label}`} fill priority sizes="(max-width: 900px) 100vw, 58vw" className={gallery[activeImage].contain ? styles.contain : styles.cover} />
            <span className={styles.zoomLabel}><Maximize2 size={15} /> Explore the details</span>
          </button>
          <div className={styles.thumbnails} aria-label="Product views">{gallery.map((image, index) => <button key={image.label} type="button" onClick={() => setActiveImage(index)} aria-pressed={activeImage === index} aria-label={image.label} className={activeImage === index ? styles.selected : ""}><span><Image src={image.src} alt="" fill sizes="64px" className={image.contain ? styles.contain : styles.cover} /></span><small>{image.label}</small></button>)}</div>
        </div>
        <div className={styles.dossier}>
          <div className={styles.metaRow}><p className={styles.eyebrow}>THE STONE COLLECTION</p><div className={styles.tools}><button type="button" aria-label={saved ? "Remove from saved watches" : "Save watch"} aria-pressed={saved} onClick={toggleSaved}><Heart size={18} fill={saved ? "currentColor" : "none"} /></button><button type="button" aria-label="Share watch" onClick={share}><Share2 size={17} /></button></div></div>
          <h1 id="product-title" className="font-serif">{product.name}</h1>
          <p className={styles.stone}>{product.stone} dial <span>·</span> 38mm</p>
          <p className={`${styles.intention} font-serif`}>{product.intention}</p>
          <p className={styles.summary}>Natural stone. An individual pattern. A timepiece chosen for what it means to you.</p>
          {price && <p className={styles.price}>{price}</p>}
          <button type="button" className={styles.cta} onClick={join}>Join the Waitlist</button>
          <p className={styles.ctaNote}>Receive launch updates for {product.name}.</p>
          <p className={styles.status} role="status">{shareStatus}</p>
          <div className={styles.accordions}>{[
            { id: "stone", title: "The stone & the watch", body: `${product.mineralDetails?.veiningDescription || "Natural variations make each stone pattern individual"}. ${product.stone} dial, 38mm case and metal bracelet.` },
            { id: "ritual", title: "The ritual record", body: `Before dispatch, each watch is energized as a ritual${isRealValue(practitioner) ? ` by ${practitioner}` : ""}. An accompanying record documents the ritual performed.` },
            { id: "selenite", title: "Selenite resting plate", body: "An optional resting plate, available as an add-on at checkout. Selenite is used as a resting surface for stones in crystal traditions." },
          ].map((item) => <div key={item.id}><h3><button type="button" aria-expanded={accordion === item.id} aria-controls={`pdp-${item.id}`} onClick={() => setAccordion(accordion === item.id ? null : item.id)}>{item.title}<ChevronDown size={15} style={{ transform: accordion === item.id ? "rotate(180deg)" : undefined }} /></button></h3><p id={`pdp-${item.id}`} hidden={accordion !== item.id}>{item.body}</p></div>)}</div>
        </div>
      </section>

      <section className={styles.story} aria-labelledby="stone-story"><div className={styles.texture}><Image src={product.images.dialMacro} alt={`${product.stone} natural mineral texture`} fill sizes="(max-width: 900px) 100vw, 55vw" className={styles.cover} /></div><div className={styles.editorialCopy}><p className={styles.eyebrow}>THE STONE, UP CLOSE</p><h2 id="stone-story" className="font-serif">Nature never<br />repeats itself.</h2><p>{product.mineralDetails?.veiningDescription}. Each natural stone carries its own variations in tone and pattern.</p><p className={`${styles.quote} font-serif`}>{product.line || product.intention}</p><small>Stone meanings belong to cultural and crystal traditions.</small></div></section>

      {filmAvailable && <section className={styles.film} aria-labelledby="film-title"><div className={styles.sectionHeading}><p className={styles.eyebrow}>IN MOTION</p><h2 id="film-title" className="font-serif">A closer look at {product.name}.</h2></div>{showFilm ? <video key={product.id} className={styles.video} controls autoPlay playsInline preload="metadata" poster={`/videos/${product.id}-poster.jpg`} src={`/videos/${product.id}.mp4`} /> : <button className={styles.filmPoster} onClick={() => setShowFilm(true)} type="button" aria-label={`Play the ${product.name} film`}><Image src={product.images.moody} alt="" fill sizes="100vw" className={styles.contain} /><span><Play size={20} fill="currentColor" /> Watch the film</span></button>}</section>}

      <section className={styles.details} aria-labelledby="details-title"><div className={styles.sectionHeading}><p className={styles.eyebrow}>LOOK A LITTLE CLOSER</p><h2 id="details-title" className="font-serif">Details worth noticing.</h2></div><div className={styles.detailGrid}>{[
        { title: "The dial", src: product.images.dialMacro, copy: `Natural ${product.stone.toLowerCase()}, with a pattern individual to the stone.`, contain: false },
        { title: "The silhouette", src: product.images.moody, copy: "A 38mm case, viewed from a different perspective.", contain: true },
        { title: "The bracelet", src: product.images.front, copy: "A metal bracelet that completes the timepiece.", contain: true },
      ].map((item) => <article key={item.title}><div className={styles.detailImage}><Image src={item.src} alt={`${product.name} — ${item.title}`} fill sizes="(max-width: 600px) 86vw, 33vw" className={item.contain ? styles.contain : styles.cover} /></div><h3 className="font-serif">{item.title}</h3><p>{item.copy}</p></article>)}</div></section>

      <section className={styles.ritual} aria-labelledby="ritual-title"><p className={styles.eyebrow}>THE RITUAL BEFORE THE JOURNEY</p><h2 id="ritual-title" className="font-serif">More than a moment.<br /><em>A personal tradition.</em></h2><p>Before your watch leaves us, its stone is energized as a ritual. The accompanying record keeps that moment with your timepiece.</p><Link href="/#ritual">Discover the ritual</Link></section>

      <section className={styles.specifications} aria-labelledby="specs-title"><div><p className={styles.eyebrow}>THE ESSENTIALS</p><h2 id="specs-title" className="font-serif">The watch,<br />in detail.</h2></div><dl>{[["Model", product.name], ["Case diameter", "38mm"], ["Dial", product.stone], ["Bracelet", "Metal bracelet"], ["Ritual", "Performed before dispatch"], ["Optional add-on", "Selenite resting plate"]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>

      <section className={styles.box} aria-labelledby="box-title"><div className={styles.boxImage}><Image src={SITE_CONFIG.images.presentationBox} alt="Watch Inc presentation box" fill sizes="(max-width: 900px) 100vw, 55vw" className={styles.contain} /></div><div className={styles.editorialCopy}><p className={styles.eyebrow}>IN THE BOX</p><h2 id="box-title" className="font-serif">The beginning<br />of your ritual.</h2><ul><li>Your {product.name} timepiece</li><li>Watch Inc presentation box</li><li>The accompanying ritual record</li></ul><p className={styles.small}>Selenite resting plate is an optional add-on at checkout.</p><button type="button" onClick={join} className={styles.textButton}>Join the Waitlist</button></div></section>

      <section className={styles.related} aria-labelledby="related-title"><div className={styles.relatedHeading}><div><p className={styles.eyebrow}>ANOTHER STONE, ANOTHER STORY</p><h2 id="related-title" className="font-serif">Find what speaks to you.</h2></div><Link href="/watches">Explore the collection</Link></div><div className={styles.relatedGrid}>{otherPieces.map((other) => <Link href={`/watch/${other.id}`} key={other.id} className={styles.relatedCard}><div><Image src={other.images.front} alt={`${other.name}, ${other.stone} watch`} fill sizes="(max-width: 600px) 68vw, 20vw" className={styles.contain} /></div><small>{other.stone}</small><h3 className="font-serif">{other.name}</h3></Link>)}</div></section>
      <div className={styles.mobileCta}><span>{product.name}{price && <small>{price}</small>}</span><button onClick={join} type="button">Join the Waitlist</button></div>
    </main>
    {zoom && <div className={styles.lightbox} ref={dialogRef} role="dialog" aria-modal="true" aria-label={`${product.name} enlarged gallery`}><button ref={closeRef} className={styles.close} onClick={() => setZoom(false)} aria-label="Close gallery"><X /></button><div className={styles.lightboxImage}><Image src={gallery[activeImage].src} alt={`${product.name} — ${gallery[activeImage].label}`} fill sizes="100vw" className={styles.contain} /></div><div className={styles.lightboxControls}><button onClick={() => setActiveImage((i) => (i - 1 + gallery.length) % gallery.length)}>Previous</button><span>{activeImage + 1} / {gallery.length}</span><button onClick={() => setActiveImage((i) => (i + 1) % gallery.length)}>Next</button></div></div>}
    <PrelaunchWaitlistModal initialStone={product.id} /><CartDrawer /><FooterSection />
  </>;
}
