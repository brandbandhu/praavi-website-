import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import storefronts from "@/assets/shop-story/storefronts.webp";
import recommendation from "@/assets/shop-story/recommendation.webp";
import office from "@/assets/shop-story/praavi-office.webp";
import styles from "./ShopStory.module.css";

const beats = [
  { id: "quiet-shop", camera: "quiet", line: "Another quiet morning. No customers yet." },
  { id: "notice-the-queue", camera: "quiet", line: "Why is everyone going to the shop next door?" },
  { id: "busy-shop", camera: "busy", line: "Thanks for your order! I’ll get it packed." },
  { id: "on-instagram", camera: "busy", line: "Some customers first saw us on Instagram." },
  { id: "on-facebook", camera: "busy", line: "Others found our shop on Facebook." },
  { id: "the-shop-website", camera: "busy", line: "Our website shows what we sell and where to find us." },
  { id: "whats-the-secret", camera: "left", line: "My shop is still so quiet. What am I missing?" },
  { id: "who-helps", camera: "left", line: "Who helps you get the word out?" },
  { id: "praavi-marketing", camera: "right", line: "Praavi Consultants handles my marketing." },
  { id: "praavi-branding", camera: "right", line: "They look after my branding, social media, and website." },
  { id: "customer-service", camera: "right", line: "I focus on orders and giving customers good service." },
  { id: "could-they-help", camera: "left", line: "Could they help my shop too?" },
  { id: "meet-praavi", camera: "right", line: "Of course. I’ll introduce you to Praavi." },
] as const;

const ShopStory = () => {
  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);

  useEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    if (!story || !stage) return;

    const markers = Array.from(story.querySelectorAll<HTMLElement>("[data-story-chapter]"));
    let frame: number | null = null;

    const updateBeat = () => {
      frame = null;
      const { top, height } = stage.getBoundingClientRect();
      const readingLine = top + height * 0.22;
      let visibleBeat = 0;
      for (let index = 1; index < markers.length; index += 1) {
        if (markers[index].getBoundingClientRect().top > readingLine) break;
        visibleBeat = index;
      }
      setActiveBeat(visibleBeat);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateBeat);
    };

    updateBeat();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={storyRef} className={styles.story} aria-labelledby="shop-story-title">
      <h1 id="shop-story-title" className="sr-only">Digital Marketing Agency in Pune</h1>
      <div className={styles.sequence}>
        <div ref={stageRef} className={styles.stage} data-scene={activeBeat} data-camera={beats[activeBeat].camera}>
          <div className={styles.art} aria-hidden="true">
            <img className={styles.storefronts} src={storefronts} alt="" width={1650} height={825} {...{ fetchpriority: "high" }} />
            <picture>
              <source media="(max-width: 639px)" srcSet="/shop-story/recommendation-mobile.webp" width={780} height={1560} />
              <img className={styles.recommendation} src={recommendation} alt="" width={1650} height={825} decoding="async" {...{ fetchpriority: "low" }} />
            </picture>
          </div>

          <div className={styles.controls}>
            <a className={styles.skip} href="#home-clients">Skip story</a>
          </div>

          <div className={styles.bubble}>
            <svg className={styles.cloud} viewBox="0 0 260 116" preserveAspectRatio="none" aria-hidden="true">
              <path d="M28 97C9 96 3 83 10 70C-1 61 4 45 18 41C10 24 26 12 44 18C53 1 82 1 98 16C111 0 141 0 157 15C176 1 207 7 215 25C230 19 246 27 246 42C264 50 262 72 247 80C251 96 231 107 213 101C200 117 174 116 160 105C146 118 118 115 106 104C90 118 62 116 52 102C43 105 32 103 28 97Z" />
            </svg>
            <span className={styles.tail} aria-hidden="true" />
            <ol className={styles.dialogue} aria-label="Two shopkeepers’ story">
              {beats.map(({ id, camera, line }, index) => (
                <li key={id} data-current={activeBeat === index}>
                  <span className="sr-only">{camera === "quiet" || camera === "left" ? "First shopkeeper: " : "Second shopkeeper: "}</span>
                  {line}
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.actions}>
            <a className={styles.scroll} href="#notice-the-queue" hidden={activeBeat !== 0}>Scroll to follow the story <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>

        <div className={styles.track} aria-hidden="true">
          {beats.map(({ id }) => (
            <div key={id} id={id} data-story-chapter className={styles.chapter} />
          ))}
        </div>
      </div>

      <figure id="praavi-office" className={styles.office}>
        <div className={styles.officeFacade}>
          <img className={styles.officeBackdrop} src={office} alt="Illustration of the Praavi Consultants office entrance" width={1650} height={825} loading="lazy" decoding="async" />
          <div className={styles.officeSign}>
            <img src={logo} alt="Praavi" width={230} height={90} />
            <span>Consultants</span>
          </div>
        </div>
        <figcaption className={styles.officeCaption}>
          <Link to="/contact" className={styles.cta}>Get a Free Strategy Call <ArrowRight size={17} aria-hidden="true" /></Link>
        </figcaption>
      </figure>
    </section>
  );
};

export default ShopStory;
