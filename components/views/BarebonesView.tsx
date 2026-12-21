"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import "./BarebonesView.css";

const EMAIL = "davidcedricctan@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/davidcedricctan/";
const GITHUB = "https://github.com/david-cedric-tan";

const NAV = [
  { id: "home", label: "Home" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// A photo or certificate pinned beside a journey story, shown as a print
// like the hero photo. Put files in public/img/album/. `src` is the picture
// shown on the card; `href` (optional) is what opens on click, such as a
// certificate PDF. `meta` is the small line on the right of the caption.
type AlbumItem = { src: string; caption: string; meta?: string; href?: string };

// `size` is the column width on desktop, `max` the artwork width on mobile.
// `album` lists the prints shown to the right of the story when it opens.
export const STOPS: {
  image: string;
  name: string;
  role: string;
  date: string;
  size: string;
  max: string;
  meta: string;
  title: string;
  body: string;
  album?: AlbumItem[];
}[] = [
  {
    image: "usyd",
    name: "University of Sydney",
    role: "Computing & Commerce",
    date: "Class of 2027",
    size: "21.5%",
    max: "194px",
    meta: "University of Sydney · Camperdown, Sydney · Aug 2022 – Nov 2027 (expected)",
    title: "Software Development & Finance",
    body: "I’m studying a Bachelor of Advanced Computing and a Bachelor of Commerce. I get to spend one part of my week thinking about how software works and another asking how businesses make financial decisions. My favourite overlap so far has been building a mentoring platform for a real client in our capstone.",
  },
  {
    image: "jbhifi",
    name: "JB Hi-Fi",
    role: "Retail Sales",
    date: "2023 – 24",
    size: "16.85%",
    max: "154px",
    meta: "JB Hi-Fi · World Square, Sydney · Jul 2023 – Jul 2024",
    title: "Retail Salesperson",
    body: "Working at JB Hi-Fi meant I got to do something I genuinely enjoyed — talk about gadgets for a living. Working across eight product categories taught me to understand what customers wanted to achieve before getting into proper technical specs.\n\nAlong the way, I strengthened my communication and interpersonal skills while consistently exceeding sales targets and monthly KPIs, achieving weekly sales of up to AUD 30,000 during the peak holiday season.\n\nThis experience taught me that finding the right technology solution starts with understanding the people who use it, how they use it and why they need it. This is a mindset I continue to apply to my software development projects.",
  },
  {
    image: "pwc",
    name: "PwC Philippines",
    role: "Digital Solutions",
    date: "Jan – Feb 2026",
    size: "9.8%",
    max: "76px",
    meta: "PwC · Makati, Philippines · Jan – Feb 2026",
    title: "Digital Solutions Development Intern",
    body: "My internship with PwC’s Digital Solutions Development team gave me the opportunity to apply what I had learned at university to a real-world database migration project. I supported the migration of a payroll system from Microsoft Access to SQL Server script syntax, translating 92 existing queries into T-SQL.\n\nOne of the more interesting challenges was that not every query or function could be translated directly. In these instances, I had to understand the underlying business logic, research alternative approaches and adapt the queries to achieve the same intended functionality in SQL Server. I also prepared technical documentation and field mappings to support testing and deployment, which reinforced the importance of data accuracy and attention to detail.\n\nBeing my first corporate internship, it was also an opportunity to learn how to navigate a professional working environment, from using Microsoft Teams and Outlook for day-to-day communication to collaborating with team members, providing progress updates and seeking feedback.\n\nBeyond my project work, one of the coolest moments was when my manager showed me an Excel file containing the same types of information I had entered through Workday during my onboarding. It was interesting to see how a platform I had interacted with as an intern actually worked behind the scenes. This experience, along with conversations with the team about AWS, sparked my interest in cloud computing and the enterprise systems that support the back-office operations of businesses.",
  },
  {
    image: "deloitte",
    name: "Deloitte",
    role: "Emerging ERP",
    date: "Nov – Dec 2026",
    size: "9.6%",
    max: "70px",
    meta: "Deloitte · Sydney, Australia · Nov – Dec 2026",
    title: "Emerging ERP Vacationer",
    body: "I spent four weeks with Deloitte’s Dynamics 365 Finance & Operations team, where I got to experience both the business and technical sides of technology consulting. Contributing to two real client proposals helped me develop my business acumen and better understand the firm’s technology offerings, competitive differentiators and approach to project delivery. I also reviewed the technical team’s agentic AI solution demo, translating its workflow into a step-by-step visual walkthrough using screenshots and PowerPoint slides to support a senior manager’s demonstration.\n\nOn the technical side, I worked on consolidating dual-write field mapping excels and concluded my internship by preparing, recording and editing a demonstration of the customer invoicing and payment process in Dynamics 365 F&O.\n\nBeyond project work, I also got to exercise my creative side. I helped organise our monthly team meeting, facilitated an icebreaker and gave the December slide deck a Spotify Wrapped-inspired makeover. I even got to do some arts and crafts while creating visual organisational charts for the team’s offices across Australia!\n\nOne of my favourite parts of the internship was getting to meet people across the business, from fellow vacationers and graduate consultants to managers, directors and partners. I really enjoyed hearing about their career journeys, understanding what their day-to-day work looked like across different business areas and learning about their perspectives on industry trends and the future of agentic AI. These conversations gave me a broader understanding of the technology consulting landscape and the different career paths within it.\n\nThe experience not only strengthened my technical and business skills but also taught me the importance of collaboration, clear communication and bringing a little creativity into a professional environment.",
  },
];

const PROJECTS = [
  {
    name: "BIOTech Futures",
    summary: "Mentoring platform · Django, PostgreSQL & Azure",
    body: [
      "Our six-person capstone team built a place for mentors and students to share resources and organise events. My part was deciding how the different groups, people and permissions should fit together.",
      "I led the database design, built APIs for role-based access and tested the backend with Postman. We also connected Azure Blob Storage so people could upload and share files.",
    ],
  },
  {
    name: "Distributed e-commerce system",
    summary: "COMP4348 · Java, Spring Boot & RabbitMQ",
    body: [
      "How do you keep an order on track when the bank, the warehouse or the delivery service might fail halfway through? Our three-person team built an e-commerce system where separate Store, Bank, DeliveryCo and EmailService microservices handle inventory across warehouses, payments, delivery tracking and customer emails.",
      "I owned the messaging between the services. I used RabbitMQ with a transactional outbox and consumers that can safely receive the same message twice, so every order still reaches delivery when a service goes down. I also co-wrote the architecture, integration and reliability sections of our technical report.",
    ],
  },
  {
    name: "Career Tracker",
    summary: "Application organiser · Django & PostgreSQL",
    body: [
      "When I apply for a role, I want to know which résumé I sent, where the application stands and what I need to do next. I built a tracker to keep those details together.",
      "I linked applications to their documents in PostgreSQL and added role-based access and a ticketing system. I used Claude Code to help me test and refine the app.",
    ],
    link: {
      href: "https://mycareertracker.app/",
      label: "Open app",
      logo: "/img/home/career-tracker.png",
    },
  },
  {
    name: "PDF processing on AWS",
    summary: "Cloud infrastructure · Python, Flask & AWS",
    body: [
      "What happens when several people upload documents at once? I deployed a Flask application behind a load balancer and used an Auto Scaling group to adjust the number of EC2 instances.",
      "PDFs went into S3, with records in RDS. I used CloudWatch to follow CPU usage and security groups to control which services could talk to one another.",
    ],
    link: {
      href: "https://github.com/david-cedric-tan/Cloud-pdf-project",
      label: "View repository",
    },
  },
  {
    name: "Mood Messenger",
    summary: "OpenxAI hackathon · FastAPI & React Native",
    body: [
      "A short message can sound very different depending on who reads it. At the OpenxAI hackathon, our team explored whether showing extra context about tone could help.",
      "We prototyped a messaging app with real-time communication over WebSockets and experimented with emotion detection. One question I took away was how to show an uncertain prediction without making it look like a fact.",
    ],
    link: {
      href: "https://github.com/edbertswd/openxai",
      label: "View team repository",
    },
  },
];

const ICONS = {
  doc: (
    <path
      d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  ),
  linkedin: (
    <path
      fillRule="evenodd"
      d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2q0-2 2-2M3.2 5.4a2.1 2.1 0 1 0 4.2 0 2.1 2.1 0 1 0-4.2 0M3.5 9h3.6v11.5H3.5zm5.8 0h3.4v1.6C14 8 20.5 7 20.5 14v6.5H17V14q0-2-1.9-2-2.2 0-2.2 2.8v5.7H9.3z"
    />
  ),
  github: (
    <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.3 3.2 1.2a11.2 11.2 0 0 1 5.9 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.4 5.8.5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z" />
  ),
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function SocialLinks() {
  return (
    <>
      <a className="inline" href={LINKEDIN}>
        <Icon name="linkedin" /> LinkedIn
      </a>
      <a className="inline" href={GITHUB}>
        <Icon name="github" /> GitHub
      </a>
    </>
  );
}

// Day/night switch. The saved theme is applied before first paint in layout.tsx.
function ThemeButton() {
  const [night, setNight] = useState(false);

  useEffect(() => {
    setNight(document.documentElement.dataset.theme === "night");
  }, []);

  const toggle = () => {
    const next = night ? "day" : "night";
    setNight(!night);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("dt-theme", next);
    } catch {}
  };

  return (
    <button
      className="theme"
      role="switch"
      aria-label="Night mode"
      aria-checked={night}
      title={night ? "Switch to day" : "Switch to night"}
      onClick={toggle}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {night ? (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
          </>
        ) : (
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
        )}
      </svg>
    </button>
  );
}

function Header() {
  const [current, setCurrent] = useState("home");

  // Highlight the section being read; the last one wins at the page bottom.
  useEffect(() => {
    const track = () => {
      const root = document.documentElement;
      let id = "home";
      for (const item of NAV) {
        const top = document.getElementById(item.id)?.getBoundingClientRect().top;
        if (top !== undefined && top < window.innerHeight * 0.34) id = item.id;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= root.scrollHeight - 3
      )
        id = "contact";
      setCurrent(id);
    };
    track();
    // Opening a story or project changes the page height without scrolling.
    const resize = new ResizeObserver(track);
    resize.observe(document.body);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  return (
    <header>
      <div className="wrap top">
        <a className="brand" href="#home">
          David Tan
        </a>
        <nav aria-label="Main">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        {/* Right padding reserves room for the 2D/3D court in app/page.tsx */}
        <div className="controls">
          <ThemeButton />
        </div>
      </div>
    </header>
  );
}

// Jacarandas beside the Quadrangle.
function Jacaranda({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 60 70" aria-hidden="true">
      <path d="M29 70V44l-8-9m8 5 9-10m-9 18-6-4" stroke="#5b4334" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <g fill="#8c6bcf">
        <circle cx="16" cy="30" r="12" />
        <circle cx="30" cy="20" r="15" />
        <circle cx="45" cy="29" r="12" />
      </g>
      <g fill="#a98be3">
        <circle cx="22" cy="22" r="9" />
        <circle cx="38" cy="16" r="9" />
        <circle cx="30" cy="31" r="8" />
      </g>
      <g fill="#c4adf0">
        <circle cx="26" cy="12" r="3" />
        <circle cx="41" cy="22" r="2.5" />
        <circle cx="15" cy="27" r="2.5" />
        <circle cx="33" cy="26" r="2" />
      </g>
      <g fill="#a98be3" opacity=".8">
        <circle cx="8" cy="68" r="1.6" />
        <circle cx="47" cy="67" r="1.4" />
        <circle cx="38" cy="69" r="1.2" />
      </g>
    </svg>
  );
}

// The orange campus shuttle at the University of Sydney.
function Shuttle() {
  return (
    <svg className="bus" viewBox="0 0 64 30" aria-hidden="true">
        {/* exhaust smoke, puffing while parked or driving */}
        <circle className="puff puff0" cx="1.5" cy="23" r="1.8" />
        <circle className="puff puff1" cx="1.5" cy="23" r="1.8" />
        <circle className="puff puff2" cx="1.5" cy="23" r="1.8" />
      <path d="M5 4h46q8 0 10 10v9q0 2-2 2H4q-2 0-2-2V7q0-3 3-3Z" fill="#e8452c" />
      <path d="M5 4h46q5 0 7.5 5H2.5Q3 4 5 4Z" fill="#c9341f" />
      <path d="M6 8h9v7H6zm11 0h9v7h-9zm11 0h7v14h-7zm9 0h9v7h-9zm11 0h5.5q4 0 5.5 7H48z" fill="#222" />
      <path d="M49 9h3l4 6h-7z" fill="#5f7480" opacity=".7" />
      <rect x="58" y="19" width="3" height="2" rx=".6" fill="#ffe9a8" />
      <g fill="#222">
        <circle cx="15" cy="25" r="4.5" />
        <circle cx="49" cy="25" r="4.5" />
      </g>
      <g fill="#c8c8c8">
        <circle cx="15" cy="25" r="1.8" />
        <circle cx="49" cy="25" r="1.8" />
      </g>
    </svg>
  );
}

function UsydExtras() {
  return (
    <>
      {/* University flag flying above the Quadrangle clock tower */}
      <svg className="quad-flag" viewBox="0 0 40 70" aria-hidden="true">
        <path d="M3 4v66" stroke="#7d756c" strokeWidth="1.6" />
        <circle cx="3" cy="3" r="1.8" fill="#c9a24a" />
        {/* white field, washed red band with the gold lion, washed blue cross
            with four stars and the open book */}
        <path d="M4 5h28v17H4z" fill="#fbfaf5" stroke="#d8d2c8" strokeWidth=".4" />
        <path d="M4 5h28v5.5H4z" fill="#e2675c" />
        <path d="M6 9.4q1.4-2.6 3.4-1.6 1-1.6 2 0h10q2-1.4 4 0 1.6-.6 2.6.6l1.6-.8-1 1.8H25l-1-.8-1 .8H11.8l-1 .8-1-.8-1 .8z" fill="#f6d34a" />
        <path d="M16.4 10.5h3.2V22h-3.2zM4 14.5h28v3.2H4z" fill="#7b9cc9" />
        <g fill="#f6d34a">
          <circle cx="18" cy="12.4" r=".9" />
          <circle cx="18" cy="19.9" r=".9" />
          <circle cx="9" cy="16.1" r=".9" />
          <circle cx="27" cy="16.1" r=".9" />
        </g>
        <path d="M16.6 15.1h2.8v2h-2.8z" fill="#fff" />
        <path d="M18 15.1v2" stroke="#7b9cc9" strokeWidth=".3" />
      </svg>
      <Jacaranda className="tree tree-back" />
      <Jacaranda className="tree tree-front" />
    </>
  );
}

// Philippine flag beside the PwC office in Manila.
function PwcFlag() {
  const star = "M0-3 .9-.9 3-.9 1.3.4 1.9 2.5 0 1.2-1.9 2.5-1.3.4-3-.9-.9-.9Z";
  const pole = (
    <>
      <path d="M3 4v146" stroke="#8a8f94" strokeWidth="2" />
      <circle cx="3" cy="3" r="2" fill="#c9a24a" />
    </>
  );
  return (
    <>
      <svg className="flag flag-ph" viewBox="0 0 40 150" aria-hidden="true">
        {pole}
        {/* soft sunbeams from the flag's sun on hover; the two sets of
            beams fade in and out of step, so the light seems to shimmer */}
        <defs>
          <radialGradient id="beam" cx="9.5" cy="15" r="44" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffe066" stopOpacity=".95" />
            <stop offset="1" stopColor="#ffe066" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="rays" fill="url(#beam)">
          {[0, 1].map((set) => (
            <g key={set} className={`beams beams${set}`}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <path
                  key={i}
                  d={set ? "M9.5 15 7.6-19h3.8z" : "M9.5 15 7-29h5z"}
                  transform={`rotate(${i * 60 + set * 30} 9.5 15)`}
                />
              ))}
            </g>
          ))}
        </g>
        <path d="M4 6h34v9H4z" fill="#0038a8" />
        <path d="M4 15h34v9H4z" fill="#ce1126" />
        <path d="M4 6v18l15.6-9z" fill="#fff" />
        <circle cx="9.5" cy="15" r="2.3" fill="#fcd116" />
        <g fill="#fcd116">
          <path d={star} transform="translate(5.6 8.4) scale(.42)" />
          <path d={star} transform="translate(5.6 21.6) scale(.42)" />
          <path d={star} transform="translate(16.6 15) scale(.42)" />
        </g>
      </svg>
    </>
  );
}

// Hand-lettered price tags and yellow balloons that pop out on hover,
// like a JB Hi-Fi sale.
const SALE_TAGS = [
  { text: "SALE!", className: "burst" },
  { text: "$89", className: "card" },
  { text: "10% OFF", className: "burst" },
  { text: "$19", className: "card" },
];

function JbSale() {
  return (
    <span className="sale" aria-hidden="true">
      {SALE_TAGS.map((tag, i) => (
        <span key={tag.text} className={`tag tag${i} ${tag.className}`}>
          {tag.text}
        </span>
      ))}
      {[0, 1, 2].map((i) => (
        <span key={i} className={`balloon balloon${i}`} />
      ))}
    </span>
  );
}

// Tiny Australian flag (8 x 4 units), used on the ferry and the Opera House
function AusFlag({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect width="8" height="4" fill="#1f3f8f" />
      <path d="M0 0l4 2M4 0L0 2" stroke="#fff" strokeWidth=".5" />
      <path d="M2 0v2M0 1h4" stroke="#fff" strokeWidth=".7" />
      <path d="M2 0v2M0 1h4" stroke="#d23a32" strokeWidth=".35" />
      <g fill="#fff">
        <circle cx="2" cy="3.1" r=".45" />
        <circle cx="6.3" cy=".8" r=".3" />
        <circle cx="5.4" cy="1.9" r=".3" />
        <circle cx="7.2" cy="1.8" r=".3" />
        <circle cx="6.3" cy="3.2" r=".3" />
      </g>
    </g>
  );
}

// The front lawns of the University of Sydney behind the Quadrangle, faded
// in on hover like Circular Quay: striped lawns cut by stone paths, the low
// sandstone wall, trees and the city beyond.
function UsydLawns() {
  const lawns = [
    [0, 40],
    [48, 92],
    [100, 148],
    [156, 200],
    [208, 252],
    [260, 300],
  ];
  return (
    <svg className="quay scene-usyd" viewBox="0 0 300 90" aria-hidden="true">
      {/* distant city */}
      <g fill="#c9cfd2">
        <path d="M4 60V44h14v16zm22 0V36h10v24zm214 0V40h16v20zm22 0V46h12v14zm18 0V38h12v22z" />
      </g>
      {/* trees behind the buildings */}
      <g fill="#5f8f4e">
        {[12, 30, 46, 252, 268, 286].map((x, i) => (
          <circle key={x} cx={x} cy={58 - (i % 2) * 3} r={8 + (i % 3)} />
        ))}
      </g>
      {/* forecourt and the low sandstone wall */}
      <path d="M0 62h300v6H0z" fill="#b9b4aa" />
      <path d="M0 68h300v3H0z" fill="#c9a46a" />
      <path d="M0 68h300" stroke="#8f7650" strokeWidth=".6" />
      {/* the grey walkway running across the front of the Quadrangle */}
      <path d="M0 71h300v7H0z" fill="#a9a6a0" />
      <path d="M0 71h300M0 78h300" stroke="#8f8c86" strokeWidth=".5" />
      {/* striped lawns divided by paths */}
      <path d="M0 78h300v12H0z" fill="#a6a29a" />
      {lawns.map(([a, b]) => (
        <g key={a}>
          <path d={`M${a} 78H${b}V90H${a}z`} fill="#6fae3f" />
          {Array.from({ length: Math.floor((b - a) / 8) }, (_, i) => (
            <path key={i} d={`M${a + i * 8 + 4} 78h4V90h-4z`} fill="#7cbd48" />
          ))}
        </g>
      ))}
      {/* lamp posts along the forecourt */}
      {[60, 120, 180, 240].map((x) => (
        <g key={x}>
          <path d={`M${x} 68v-6`} stroke="#6f7478" strokeWidth=".7" />
          <circle cx={x} cy={61.6} r={0.9} fill="#f3efe2" />
        </g>
      ))}
    </svg>
  );
}

// Inside a shopping centre, behind JB Hi-Fi, faded in on hover: ceiling
// downlights, an upper-level balcony, neighbouring shopfronts and a shiny
// tiled floor.
function MallWalkway() {
  const shop = (x: number, w: number, awning: string) => (
    <g key={x}>
      <path d={`M${x} 40h${w}v34h-${w}z`} fill="#dfe8ec" />
      <path d={`M${x} 40h${w}v5h-${w}z`} fill={awning} />
      <path d={`M${x + 2} 48h${w - 4}v26h-${w - 4}z`} fill="#c4d6de" />
      <path d={`M${x + w / 2} 48v26`} stroke="#9fb3bc" strokeWidth=".6" />
      <path d={`M${x + 4} 50l6 10`} stroke="#ffffff" strokeWidth="1" opacity=".7" />
    </g>
  );
  return (
    <svg className="quay scene-jb" viewBox="0 0 200 90" aria-hidden="true">
      <defs>
        <linearGradient id="mall-floor" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d9d6cf" />
          <stop offset="1" stopColor="#f4f2ed" />
        </linearGradient>
      </defs>
      {/* ceiling with downlights */}
      <path d="M0 4h200v6H0z" fill="#f7f6f2" />
      {[10, 34, 58, 82, 118, 142, 166, 190].map((x) => (
        <ellipse key={x} cx={x} cy={7} rx={2.4} ry={1} fill="#fff1c2" />
      ))}
      {/* upper level and its glass balcony */}
      <path d="M0 10h200v20H0z" fill="#ecebe6" />
      {[0, 40, 160].map((x) => (
        <path key={x} d={`M${x + 4} 14h32v16h-32z`} fill="#d6e2e7" />
      ))}
      <path d="M0 30h200v4H0z" fill="#d8d5cd" />
      <path d="M0 26h200v4H0z" fill="#cfe3ea" opacity=".7" />
      <path d="M0 26h200" stroke="#9aa2a8" strokeWidth=".8" />
      {/* ground-floor wall and neighbouring shops */}
      <path d="M0 34h200v40H0z" fill="#efeee9" />
      {shop(2, 34, "#c25b4a")}
      {shop(164, 34, "#4a7fa8")}
      {/* columns */}
      <path d="M40 34h4v40h-4zm116 0h4v40h-4z" fill="#e2e0da" />
      {/* potted plants */}
      {[48, 152].map((x) => (
        <g key={x}>
          <path d={`M${x - 3} 74l.8-5h4.4l.8 5z`} fill="#8a8f94" />
          <circle cx={x} cy={65} r={4} fill="#5f9d45" />
        </g>
      ))}
      {/* floor with soft reflections */}
      <path d="M0 74h200v16H0z" fill="url(#mall-floor)" />
      <path d="M0 74h200" stroke="#bdbab2" strokeWidth=".6" />
      <path d="M10 80h30m120 0h30" stroke="#ffffff" strokeWidth="1" opacity=".7" />
    </svg>
  );
}

// Paseo de Roxas, Makati behind PwC, faded in on hover like Circular Quay:
// glass towers, street trees, a railing on the footpath and the road.
function MakatiStreet() {
  const tower = (x: number, w: number, top: number, tint: string) => (
    <g key={x}>
      <path d={`M${x} ${top}h${w}v${70 - top}h-${w}z`} fill={tint} />
      <path
        d={Array.from({ length: Math.floor((66 - top) / 5) }, (_, i) => `M${x + 2} ${top + 4 + i * 5}h${w - 4}`).join("")}
        stroke="#ffffff"
        strokeOpacity=".55"
        strokeWidth=".8"
      />
    </g>
  );
  const tree = (x: number, r: number) => (
    <g key={x}>
      <path d={`M${x} 70v-${r + 4}`} stroke="#6b4f3a" strokeWidth="1.4" />
      <ellipse cx={x} cy={66 - r - 6} rx={r * 1.6} ry={r * 0.7} fill="#4f8a4a" />
      <ellipse cx={x - r} cy={66 - r - 4} rx={r} ry={r * 0.5} fill="#5f9d55" />
      <ellipse cx={x + r} cy={66 - r - 5} rx={r} ry={r * 0.5} fill="#467d42" />
    </g>
  );
  return (
    <svg className="quay makati" viewBox="0 0 200 90" aria-hidden="true">
      {/* background towers */}
      {tower(4, 22, 30, "#b9cdd6")}
      {tower(28, 16, 18, "#a7c0cc")}
      {tower(150, 20, 22, "#a7c0cc")}
      {tower(172, 24, 34, "#b9cdd6")}
      {/* street trees */}
      {[tree(14, 7), tree(40, 6), tree(160, 6), tree(186, 7)]}
      {/* hedge median with potted shrubs and a looped railing, as on
          Paseo de Roxas outside the AIA Tower */}
      <path d="M0 68h200v4H0z" fill="#6f9e4f" />
      <path d="M0 68q3-2 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0" fill="#7fb05a" />
      <path
        d={Array.from({ length: 50 }, (_, i) => `M${i * 4} 68q2-3.4 4 0`).join("")}
        stroke="#4a4f53"
        strokeWidth=".45"
        fill="none"
      />
      <path d="M0 68h200" stroke="#4a4f53" strokeWidth=".5" />
      {[10, 58, 146, 192].map((x) => (
        <g key={x}>
          <path d={`M${x - 2.2} 68h4.4l-.7 3h-3z`} fill="#9a8466" />
          <circle cx={x} cy={65.6} r={3} fill="#5f9d45" />
        </g>
      ))}
      <path d="M0 72h200v1.6H0z" fill="#b9b7b0" />
      {/* street sign */}
      <path d="M124 68V54" stroke="#6f7478" strokeWidth=".9" />
      <rect x="112" y="50" width="25" height="5" rx=".6" fill="#1f6b45" />
      <text x="124.5" y="53.6" textAnchor="middle" fontSize="2.6" fontWeight="700" fill="#fff">
        PASEO DE ROXAS
      </text>
      {/* road */}
      <path d="M0 73.6h200V90H0z" fill="#8d8f8f" />
      <path
        d={Array.from({ length: 14 }, (_, i) => `M${i * 15 + 3} 82h8`).join("")}
        stroke="#f2f2f2"
        strokeWidth="1"
      />
    </svg>
  );
}

// Circular Quay behind the Deloitte office, faded in on hover: the Harbour
// Bridge on the left, the Opera House on the right, a ferry in between.
function CircularQuay() {
  return (
    <svg className="quay" viewBox="0 0 200 90" aria-hidden="true">
      {/* bridge and city scaled into the space left of the building */}
      <g transform="translate(0 19.2) scale(.7)">
      <g fill="#cfc6ba">
        <path d="M18 62h7V44h6v18h5V36h7v26h6V48h5v14h8V40h6v22h4v8H18z" />
      </g>
      <g fill="none" stroke="#5c6a74" strokeLinecap="round">
        <path d="M12 64Q41 22 70 64" strokeWidth="3" />
        <path d="M16 58Q41 30 66 58" strokeWidth="1.2" />
        <path d="M22 50v12m8-21v21m11-24v24m11 3v-24m8 10v11" strokeWidth=".8" />
        <path d="M0 64h82" strokeWidth="2.4" />
      </g>
      <g fill="#b9a78c">
        <path d="M5 50h8v16H5zm64 0h8v16h-8z" />
      </g>
      </g>
      {/* Opera House, its podium and flag */}
      <g transform="translate(8 0)">
      <path d="M132 70h78v8h-78z" fill="#d7bf9c" />
      <g fill="#fbfaf6" stroke="#b8b2a8" strokeWidth=".8" strokeLinejoin="round">
        <path d="M137 70q6-20 22-27-4 15-6 27z" />
        <path d="M151 70q7-24 25-31-4 18-7 31z" />
        <path d="M167 70q6-18 21-24-3 13-5 24z" />
      </g>
      {/* flagpole on the right of the Opera House */}
      <path d="M193 70V46" stroke="#9a9a9a" strokeWidth=".8" />
      <AusFlag x={193} y={46} scale={1.7} />
      </g>
      <path d="M0 76h222v14H0z" fill="#3f8090" />
      <path d="M0 76h222" stroke="#7fb3bd" strokeWidth=".8" />
      <g>
        <path d="M93 77h18l-2 4H95z" fill="#2f6b3f" />
        <path d="M96 73h12v4H96z" fill="#f2c53d" />
        <path d="M84 79h8" stroke="#d9ecef" strokeWidth=".8" />
      </g>
    </svg>
  );
}

// A blue NSW "Breathe easy" zero-emissions bus on route 438X that drives from JB Hi-Fi towards PwC on hover,
// like the campus shuttle at the University of Sydney.
function NswBus() {
  return (
    <svg className="bus bus-nsw" viewBox="0 0 180 52" aria-hidden="true">
      {/* roof pods of the zero-emissions bus */}
      <g fill="#f4f6f7" stroke="#c9d1d6" strokeWidth=".6">
        <rect x="22" y="1" width="30" height="6" rx="2" />
        <rect x="112" y="1" width="40" height="6" rx="2" />
      </g>
      {/* blue body */}
      <path d="M7 6h162q6 0 7 8v28q0 3-3 3H5q-3 0-3-3V12q0-6 5-6Z" fill="#3cb4e5" />
      {/* window band and windscreen */}
      <path d="M4 12h170v13H4z" fill="#1d2a33" />
      <path d="M164 9h7q4 1 4.5 7V25h-11.5z" fill="#2c3d48" />
      {/* destination sign: 438X City Martin Place */}
      <rect x="126" y="7.5" width="38" height="5" fill="#111" />
      <text x="127" y="11.3" fill="#ffd400" fontSize="3.5" fontFamily="monospace" fontWeight="700">
        438X CITY MARTIN PLACE
      </text>
      {/* "Breathe easy" banner */}
      <rect x="40" y="13.5" width="52" height="9" rx="4.5" fill="#fff" />
      <text x="66" y="20.4" textAnchor="middle" fill="#2795c7" fontSize="6.3" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">
        Breathe easy
      </text>
      <rect x="98" y="15" width="44" height="5" rx="2.5" fill="#fff" />
      <text x="120" y="18.7" textAnchor="middle" fill="#2795c7" fontSize="2.9" fontFamily="Helvetica, Arial, sans-serif">
        This is a zero emissions bus
      </text>
      {/* green tree decals along the lower side, and a walker */}
      {[
        [52, 30, 4.2],
        [86, 31, 3.6],
        [98, 29, 4.6],
        [118, 31, 3.4],
        [130, 30, 4],
      ].map(([x, y, r]) => (
        <g key={x}>
          <path d={`M${x} ${y + r}v${44 - y - r}`} stroke="#2f7d55" strokeWidth=".9" />
          <circle cx={x} cy={y} r={r} fill="#9fcf6b" />
        </g>
      ))}
      <circle cx="144" cy="30" r="1.4" fill="#e85a7a" />
      <path d="M144 31.5v8" stroke="#e85a7a" strokeWidth="1.6" />
      {/* doors, rear grille and fleet number */}
      <path d="M152 27h10v17h-10zM68 27h9v17h-9z" fill="#2c3d48" opacity=".35" />
      <path d="M6 30h12v12H6z" fill="#2795c7" />
      <path d="M8 31v10m2-10v10m2-10v10m2-10v10m2-10v10" stroke="#1f7aa5" strokeWidth=".6" />
      <text x="20" y="30.5" fill="#fff" fontSize="4" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">
        8360
      </text>
      <rect x="173" y="36" width="3" height="2" rx=".6" fill="#ffe9a8" />
      {/* wheels with silver hubs */}
      <g fill="#1b1b1b">
        <circle cx="38" cy="44" r="7" />
        <circle cx="140" cy="44" r="7" />
      </g>
      <g fill="#c8ccd0">
        <circle cx="38" cy="44" r="3.4" />
        <circle cx="140" cy="44" r="3.4" />
      </g>
      <g fill="#8a9096">
        <circle cx="38" cy="44" r="1.2" />
        <circle cx="140" cy="44" r="1.2" />
      </g>
    </svg>
  );
}

// A Philippine jeepney that drives past PwC towards Deloitte on hover,
// like the two buses.
function Jeepney() {
  return (
    <svg className="bus jeepney" viewBox="0 0 120 56" aria-hidden="true">
        {/* exhaust smoke, puffing while parked or driving */}
        <circle className="puff puff0" cx="1.5" cy="40" r="2.6" />
        <circle className="puff puff1" cx="1.5" cy="40" r="2.6" />
        <circle className="puff puff2" cx="1.5" cy="40" r="2.6" />
      {/* red roof with the swept fin at the front */}
      <path d="M6 6h84q4 0 5 2H5q0-2 1-2Z" fill="#d23a32" />
      <path d="M90 6l10-4-3 7h-5z" fill="#d23a32" />
      {/* silver passenger body */}
      <path d="M5 8h88v32H5z" fill="#bfc3c8" />
      {/* open windows with diamond trim, divided by posts */}
      <path d="M8 10h80v9H8z" fill="#3a3f45" />
      <g fill="#bfc3c8">
        <path d="M27 10h2v9h-2zm20 0h2v9h-2zm20 0h2v9h-2z" />
      </g>
      <g fill="none" stroke="#e8eaec" strokeWidth=".7">
        <path d="M10 14.5l4-3 4 3-4 3zm4 0h-4m8 0h7" />
        <path d="M31 14.5l4-3 4 3-4 3zm-2 0h2m8 0h6" />
        <path d="M51 14.5l4-3 4 3-4 3zm-2 0h2m8 0h6" />
        <path d="M71 14.5l4-3 4 3-4 3zm-2 0h2m8 0h7" />
      </g>
      <g fill="#d23a32">
        <path d="M26 10.5l1 4-1 4-1-4z" transform="translate(2 0)" />
        <path d="M46 10.5l1 4-1 4-1-4z" transform="translate(2 0)" />
        <path d="M66 10.5l1 4-1 4-1-4z" transform="translate(2 0)" />
      </g>
      {/* red and yellow side stripes */}
      <path d="M5 20h88v3H5z" fill="#d23a32" />
      <path d="M12 24h52v4H12z" fill="#f6d020" />
      <text x="38" y="27.2" textAnchor="middle" fill="#c2271f" fontSize="3" fontWeight="700" fontFamily="Impact, Arial Black, sans-serif">
        MANILA · PHILIPPINES
      </text>
      <path d="M5 37q20-4 44 0t44 0v3H5z" fill="#3f3fa0" />
      <rect x="9" y="30" width="13" height="4.5" rx="1" fill="#d23a32" />
      <text x="15.5" y="33.6" textAnchor="middle" fill="#fff" fontSize="3.2" fontWeight="700" fontFamily="Arial, sans-serif">
        MNL 143
      </text>
      {/* driver's cab, spare tyre and long chrome bonnet */}
      <path d="M88 8h6l4 14h-10z" fill="#3a3f45" />
      <circle cx="86" cy="27" r="7" fill="#7d6d55" />
      <circle cx="86" cy="27" r="4" fill="#a89778" />
      <path d="M93 23h17q4 0 5 4v9q0 2-2 2H93z" fill="#bfc3c8" />
      <path d="M96 24h12" stroke="#d23a32" strokeWidth="2" />
      <path d="M112 25h3v11h-3z" fill="#9aa0a6" />
      <path d="M113 26v9m1-9v9" stroke="#e8eaec" strokeWidth=".4" />
      <rect x="114" y="27" width="2.5" height="2.5" rx=".6" fill="#ffe9a8" />
      <path d="M114 22v-6" stroke="#555" strokeWidth=".7" />
      {/* bumper and "King of the Road" mud flap */}
      <path d="M2 39h6v3H2zm110 0h7v3h-7z" fill="#d9dcdf" />
      <rect x="52" y="41" width="30" height="5" fill="#f6d020" stroke="#3f3fa0" strokeWidth=".6" />
      <text x="67" y="44.8" textAnchor="middle" fill="#c2271f" fontSize="3.4" fontWeight="700" fontFamily="Impact, Arial Black, sans-serif">
        KING OF THE ROAD
      </text>
      {/* wheels */}
      <g fill="#1b1b1b">
        <circle cx="30" cy="46" r="8" />
        <circle cx="100" cy="46" r="8" />
      </g>
      <g fill="#c8ccd0">
        <circle cx="30" cy="46" r="4" />
        <circle cx="100" cy="46" r="4" />
      </g>
      <g fill="#8a9096">
        <circle cx="30" cy="46" r="1.4" />
        <circle cx="100" cy="46" r="1.4" />
      </g>
    </svg>
  );
}

// A green and gold Sydney ferry that sails across Circular Quay past
// Deloitte on hover, the same height as the buses and the jeepney.
function Ferry() {
  return (
    <svg className="bus ferry" viewBox="0 0 110 40" aria-hidden="true">
      {/* mast with flags */}
      <path d="M58 0.5v9.5" stroke="#c9a24a" strokeWidth="1" />
      {/* Australian flag */}
      <AusFlag x={58} y={0.5} scale={1.25} />
      {/* green wheelhouse roof and upper deck */}
      <path d="M44 9h30l3 3H41z" fill="#1f6b45" />
      <path d="M42 12h34v7H42z" fill="#f2dd9a" />
      <g fill="#2d3a3a">
        <path d="M45 13.5h5v3.5h-5zm7 0h5v3.5h-5zm7 0h5v3.5h-5zm7 0h6v3.5h-6z" />
      </g>
      <text x="69" y="12.2" textAnchor="middle" fill="#1f6b45" fontSize="1.8" fontWeight="700" fontFamily="Arial, sans-serif">
        CLONTARF
      </text>
      {/* lower passenger deck with railing */}
      <path d="M14 19h86l4 3H12z" fill="#f2dd9a" />
      <path d="M12 22h90v8H12z" fill="#f6e5ae" />
      <g fill="#2d3a3a">
        <path d="M16 23.5h7v4h-7zm9 0h7v4h-7zm9 0h7v4h-7zm9 0h7v4h-7zm9 0h7v4h-7zm9 0h7v4h-7zm9 0h7v4h-7z" />
      </g>
      <path d="M78 23.5h4v4h-4z" fill="#d23a32" />
      <path d="M12 22h90" stroke="#e7c766" strokeWidth=".8" />
      {/* green hull with the raised bow */}
      <path d="M4 30h86l8-6h10l-2 9q-1 5-6 5H9q-4 0-5-4z" fill="#1f6b45" />
      <path d="M90 30l8-6h10l-1 4H96z" fill="#16533a" />
      <text x="84" y="34" textAnchor="middle" fill="#fff" fontSize="2.2" fontWeight="700" fontFamily="Arial, sans-serif">
        CLONTARF
      </text>
      <path d="M4 36h100" stroke="#0f3a28" strokeWidth=".8" />
      {/* wake */}
      <path d="M0 38q6-2 12 0t12 0m60 0q6-2 12 0t12 0" stroke="#e8f4f6" strokeWidth=".9" fill="none" />
    </svg>
  );
}

function Journey() {
  const [active, setActive] = useState(-1);
  const [narrow, setNarrow] = useState(false);
  const stops = useRef<(HTMLButtonElement | null)[]>([]);
  const story = useRef<HTMLElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width:760px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const close = () => {
    stops.current[active]?.focus();
    setActive(-1);
  };

  useEffect(() => {
    if (active < 0) return;
    const el = story.current;
    if (window.matchMedia("(max-width:760px)").matches)
      stops.current[active]?.scrollIntoView({ block: "start" });
    else if (el && el.getBoundingClientRect().bottom > window.innerHeight - 12)
      el.scrollIntoView({ block: "nearest" });

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
      stops.current[active]?.focus();
      setActive(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active]);

  const open = STOPS[active];
  const details = open && (
    <article className="story" id="story" ref={story} aria-label={open.name}>
      <button aria-label="Close details" className="close" onClick={close}>
        ×
      </button>
      <div className="meta">{open.meta}</div>
      <h3>{open.title}</h3>
      <p>
        {/* "\n" in a body string starts a new line */}
        {open.body.split("\n").map((line, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </p>
      <Album items={open.album} />
    </article>
  );

  return (
    <section id="journey" className="wrap" aria-labelledby="journey-title">
      <h2 id="journey-title">
        My <em>journey</em>
      </h2>
      <div className="road">
        {STOPS.map((stop, i) => (
          <Fragment key={stop.image}>
            <button
              ref={(el) => {
                stops.current[i] = el;
              }}
              className="stop"
              id={`stop${i}`}
              style={
                { "--size": stop.size, "--max": stop.max } as React.CSSProperties
              }
              aria-controls={active === i ? "story" : undefined}
              aria-expanded={active === i}
              onClick={() => setActive(active === i ? -1 : i)}
            >
              <span className="art">
                <img alt="" src={`/img/home/${stop.image}-day.png`} />
                <img alt="" src={`/img/home/${stop.image}-night.png`} />
                {stop.image === "usyd" && <UsydExtras />}
                {stop.image === "pwc" && <PwcFlag />}
                {stop.image === "jbhifi" && <JbSale />}
                {stop.image === "usyd" && <UsydLawns />}
                {stop.image === "jbhifi" && <MallWalkway />}
                {stop.image === "pwc" && <MakatiStreet />}
                {stop.image === "deloitte" && <CircularQuay />}
              </span>
              {/* Vehicles sit outside the artwork so they pass in front of
                  the dot on the line. Parked when selected, driving on hover. */}
              {stop.image === "usyd" && <Shuttle />}
              {stop.image === "jbhifi" && <NswBus />}
              {stop.image === "pwc" && <Jeepney />}
              {stop.image === "deloitte" && <Ferry />}
              <span className="info">
                <strong>{stop.name}</strong>
                <span>{stop.role}</span>
                <time>{stop.date}</time>
              </span>
            </button>
            {narrow && active === i && details}
          </Fragment>
        ))}
      </div>
      {!open && (
        <p className="hint">Select a landmark to read about my time there.</p>
      )}
      {!narrow && details}
    </section>
  );
}

function CopyEmail() {
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setNotice("Copied");
    } catch {
      setNotice("Couldn’t copy. Please select the address.");
    }
  };

  return (
    <>
      <button
        id="copy"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={copy}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M15 5V3H3v12h2" />
        </svg>
      </button>
      <small role="status">{notice}</small>
    </>
  );
}

// Certifications & awards. Put badge images and certificate PDFs in
// public/img/certs/. `image` is the badge or a screenshot of the
// certificate (without one, `mark` shows on a coloured tile); `href` is
// what opens on click, such as the PDF or a Credly link.
const CERTS: {
  name: string;
  issuer: string;
  mark: string;
  image?: string;
  href?: string;
}[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "AMAZON WEB SERVICES", mark: "AWS" },
  { name: "AWS Academy Graduate – Cloud Architecting", issuer: "AWS ACADEMY", mark: "AWS" },
  { name: "AWS Academy Graduate – Cloud Foundations", issuer: "AWS ACADEMY", mark: "AWS" },
  { name: "IBM Experience Day Prize", issuer: "ENACTUS USYD", mark: "IBM" },
  { name: "EY-Enactus Mentorship Program", issuer: "EY · 2024", mark: "EY" },
];

// The prints beside an open journey story, fanned like photos on a desk.
// Hovering one straightens it and brings it forward. With no items, a
// dashed "add a photo" card shows while running locally only.
function Album({ items }: { items?: AlbumItem[] }) {
  if (!items?.length) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <aside className="album" aria-hidden="true">
        <div className="album-empty">
          Add photos or certificates to this stop&rsquo;s <code>album</code> in
          STOPS (files go in public/img/album/)
        </div>
      </aside>
    );
  }
  return (
    <aside className="album" aria-label="Photos and certificates">
      {items.map((item, i) => {
        const card = (
          <>
            <img src={item.src} alt={item.caption} loading="lazy" />
            <figcaption>
              <strong>{item.caption}</strong>
              {item.meta && (
                <span className="photo-meta">
                  <i />
                  {item.meta}
                </span>
              )}
            </figcaption>
          </>
        );
        return (
          <figure
            key={item.src}
            className="print album-print"
            style={{ "--i": i } as React.CSSProperties}
          >
            {item.href ? (
              <a href={item.href} target="_blank" rel="noreferrer">
                {card}
                {item.href.endsWith(".pdf") && <span className="pdf-tag">PDF</span>}
              </a>
            ) : (
              card
            )}
          </figure>
        );
      })}
    </aside>
  );
}

// One résumé entry: organisation and place on the first line, role and
// dates on the second, bullet points underneath. `inline` puts the role
// beside the organisation on one line (used for extracurriculars).
function CvEntry({
  org,
  place,
  role,
  dates,
  inline,
  children,
}: {
  org: string;
  place?: string;
  role: string;
  dates: string;
  inline?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="cv-entry">
      {inline ? (
        <div className="cv-row">
          <span>
            <b>{org}</b> – <i>{role}</i>
          </span>
          <span>{dates}</span>
        </div>
      ) : (
        <>
          <div className="cv-row">
            <b>{org}</b>
            <b>{place}</b>
          </div>
          <div className="cv-row">
            <i>{role}</i>
            <span>{dates}</span>
          </div>
        </>
      )}
      <ul>{children}</ul>
    </div>
  );
}

const CV_PROJECTS = [
  {
    name: "Distributed E-Commerce System",
    stack: "Java, Spring Boot, RabbitMQ",
    points: [
      "Built the asynchronous messaging layer between Store, Bank, DeliveryCo and EmailService microservices",
      "Implemented a transactional outbox and idempotent consumers for reliable order-to-delivery messaging under partial failure",
    ],
  },
  {
    name: "Career Application Tracker",
    href: "https://mycareertracker.app/",
    stack: "Django, PostgreSQL, Claude Code",
    points: [
      "Designed a career-tracking app with relational data modelling, file management, role-based access and an IT support ticketing system",
      "Used Claude Code for AI-assisted development, iterative testing and refinement; exposed the application via Cloudflare Tunnel",
    ],
  },
  {
    name: "Cloud-Based PDF Processing Platform",
    href: "https://github.com/david-cedric-tan/Cloud-pdf-project",
    stack: "AWS, Python Flask",
    points: [
      "Implemented AWS infrastructure using EC2, S3, RDS, ALB and Auto Scaling Groups to deploy a scalable PDF processing platform",
      "Utilised CloudWatch to monitor CPU utilisation and implemented Security Groups to enforce least-privilege network access",
    ],
  },
];

function Resume({ dialog }: { dialog: React.RefObject<HTMLDialogElement> }) {
  const close = () => dialog.current?.close();

  return (
    <dialog
      id="cv"
      ref={dialog}
      aria-labelledby="cvname"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="tools">
        <button className="inline primary" onClick={() => window.print()}>
          <Icon name="doc" /> Print / Save PDF
        </button>
        <button onClick={close}>Close ×</button>
      </div>
      <div className="cv">
        <h2 id="cvname">David Cedric Chan Tan</h2>
        <p className="cv-contact">
          Sydney, Australia | <a href={`mailto:${EMAIL}`}>{EMAIL}</a> |{" "}
          <a href={LINKEDIN}>LinkedIn</a> | <a href={GITHUB}>GitHub</a>
        </p>
        <p className="cv-summary">
          Fifth-year Software Development and Finance student at the University
          of Sydney with experience across technology consulting, data
          transformation, enterprise systems and retail sales. I enjoy using
          data and technology to solve practical business problems and am
          particularly interested in business analytics, process optimisation
          and data-driven decision-making. Outside of university, I enjoy
          building tools to automate daily tasks, photography and team sports.
        </p>

        <h3>Education</h3>
        <CvEntry
          org="University of Sydney"
          place="Sydney, Australia"
          role="Bachelor of Advanced Computing and Bachelor of Commerce (Majors in Software Development and Finance)"
          dates="Aug 2022 – Nov 2027"
        >
          <li>
            Relevant coursework: Usability and Security, Software Development
            Capstone Project (DI), Data and Information Management (DI),
            Analysis and Design of Web Information Systems (DI), AWS Cloud
            Computing (HD)
          </li>
        </CvEntry>

        <h3>Work experience</h3>
        <CvEntry
          org="Deloitte Australia"
          place="Sydney, Australia"
          role="Technology & Transformation Vacationer – Emerging ERP (Dynamics 365 Finance & Operations Team)"
          dates="Nov 2026 – Dec 2026"
        >
          <li>
            Collaborated with cross-functional teams on <b>two ERP proposals</b>,
            developing pitch decks (MS PowerPoint) and project timelines
          </li>
          <li>
            Consolidated <b>dual-write field mappings</b> between Dynamics 365
            Customer Engagement (CE) and Finance &amp; Operations (F&amp;O) using
            MS Excel
          </li>
          <li>
            Completed hands-on tasks in Dynamics 365 F&amp;O, including free text
            invoicing, remittance processing and customer payment journals
          </li>
          <li>
            Led the monthly team meeting, organising interactive activities and
            coordinating with senior team members
          </li>
        </CvEntry>
        <CvEntry
          org="PwC Philippines (Isla Lipana & Co.)"
          place="Makati, Philippines"
          role="Digital Solutions Development Intern"
          dates="Jan 2026 – Feb 2026"
        >
          <li>
            Translated <b>90+ MS Access queries</b> handling Workday-extracted HR
            payroll data into <b>T-SQL</b>, adapting date conversions, NULL
            handling and conditional business logic for SQL Server
          </li>
          <li>
            Collaborated with team members to test and validate translated
            queries, resolving issues identified during testing and documenting
            field mappings across <b>5 payroll tables</b> using MS Excel
          </li>
        </CvEntry>
        <CvEntry
          org="BIOTech Futures (Client Project – Software Engineering Capstone)"
          place="University of Sydney, Australia"
          role="Backend Software Engineer"
          dates="Aug 2025 – Nov 2025"
        >
          <li>
            Led the <b>PostgreSQL database schema design and refinement</b>{" "}
            within a <b>6-person development team</b>, collaborating on its
            integration with Django ORM to support roles, groups, events,
            resources and audit logging
          </li>
          <li>
            Built <b>RESTful APIs</b> and <b>role-based access control</b> using
            Django REST Framework, CRUD operations and Azure Blob Storage
            integration
          </li>
          <li>
            Led backend testing using <b>Postman</b>, increasing test coverage
            from <b>~25% to ~72%</b>, and supporting demos and client
            presentations
          </li>
        </CvEntry>
        <CvEntry
          org="JB Hi-Fi Limited"
          place="World Square, Sydney, Australia"
          role="Retail Salesperson"
          dates="Jul 2023 – Jul 2024"
        >
          <li>
            Engaged with a diverse customer base to understand individual needs,
            recommending tailored technology solutions across 8 product
            categories
          </li>
          <li>
            Built strong relationships with customers while{" "}
            <b>exceeding weekly sales targets (up to AUD 30,000)</b> and monthly
            KPIs
          </li>
        </CvEntry>

        <h3>Extracurriculars</h3>
        <CvEntry
          org="OpenxAI Hack Node Australia"
          role="Hackathon Member"
          dates="Aug 2025 – Sep 2025"
          inline
        >
          <li>
            Co-designed{" "}
            <a href="https://github.com/edbertswd/openxai">Mood Messenger</a>, a
            social networking platform using emotion detection and gamified
            virtual economies to address miscommunication
          </li>
        </CvEntry>
        <CvEntry
          org="Enactus University of Sydney"
          role="Research & Development Engineer"
          dates="Aug 2023 – Jul 2025"
          inline
        >
          <li>
            Contributed to developing 2 sustainability start-ups, received the{" "}
            <b>IBM Experience Day Prize</b>. Joined the{" "}
            <b>2024 EY-Enactus Mentorship Program</b>
          </li>
        </CvEntry>

        <h3>Skills</h3>
        <div className="cv-cols">
          <p>
            <b>Technical:</b> Python, Java, SQL, Microsoft Excel (Pivot Tables,
            VLOOKUP, charts), Django, PostgreSQL, Spring Boot
            <br />
            <b>Tools &amp; methods:</b> Dynamics 365 F&amp;O, Git, Jira, Postman,
            RabbitMQ, Agile
          </p>
          <p>
            <b>Certifications:</b> AWS Certified Cloud Practitioner, AWS Academy
            Graduate – Cloud Architecting and Foundations
            <br />
            <b>Languages:</b> English, Mandarin Chinese and Tagalog
          </p>
        </div>

        <h3>Projects</h3>
        <div className="cv-cols">
          {CV_PROJECTS.map((project) => (
            <div key={project.name} className="cv-proj">
              <p className="cv-project">
                {project.href ? (
                  <a href={project.href}>
                    <b>{project.name}</b>
                  </a>
                ) : (
                  <b>{project.name}</b>
                )}{" "}
                | <i>{project.stack}</i>
              </p>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
}

// The photo beside the intro. PHOTO picks which one visitors see. While
// running locally (npm run dev), the commented-out picker in HeroPhoto shows
// thumbnails to compare them.
// The caption reads like a photo credit: place, then coordinates, date and
// camera on a second line. Leave date or camera empty to hide them.
const PHOTOS = [
  {
    src: "/img/home/sydney.jpg",
    alt: "David at Circular Quay with the Sydney Harbour Bridge and a ferry behind him",
    place: "Circular Quay, Sydney",
    coords: "33°51′S 151°12′E",
    date: "",
    camera: "",
    focus: "center 50%",
  },
  {
    src: "/img/home/portrait-harbour.jpg",
    alt: "David above Sydney Harbour, with the Harbour Bridge and the Opera House behind him",
    place: "Sydney Harbour",
    coords: "33°51′S 151°13′E",
    date: "",
    camera: "",
    focus: "center 42%",
  },
  {
    src: "/img/home/portrait-suit.jpg",
    alt: "David in a suit above Sydney Harbour, with the Opera House and the Botanic Garden behind him",
    place: "Sydney Harbour",
    coords: "33°51′S 151°13′E",
    date: "",
    camera: "",
    focus: "center 52%",
  },
];
const PHOTO = 2;

function HeroPhoto() {
  const [pick, setPick] = useState(PHOTO);
  const card = useRef<HTMLElement>(null);

  // Tilt the print towards the mouse and move a soft glare with it.
  // Mouse only: touch and pen keep the card flat.
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    const el = card.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const reset = () => {
    const el = card.current;
    if (!el) return;
    for (const v of ["--rx", "--ry", "--gx", "--gy"]) el.style.removeProperty(v);
  };
  const photo = PHOTOS[pick];
  const meta = [photo.coords, photo.date, photo.camera].filter(Boolean).join("  ·  ");
  return (
    <figure className="print" ref={card} onPointerMove={tilt} onPointerLeave={reset}>
      <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.focus }} />
      {/* white strip under the photo, like a camera watermark: place on the
          left, coordinates (and date or camera, if filled in) on the right */}
      <figcaption>
        <strong>{photo.place}</strong>
        {meta && (
          <span className="photo-meta">
            <i aria-hidden="true" />
            {meta}
          </span>
        )}
      </figcaption>
      {/* Photo picker, switched off for now. To compare photos again,
          remove this comment wrapper (it only shows when running locally).
      {process.env.NODE_ENV === "development" && (
        <div className="photo-picker" aria-label="Compare photos (only shown locally)">
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              aria-pressed={i === pick}
              onClick={() => setPick(i)}
              title={`Option ${i}: set PHOTO = ${i} to keep it`}
            >
              <img src={p.src} alt="" />
              <span>{i}</span>
            </button>
          ))}
        </div>
      )}
      */}
    </figure>
  );
}

export function BarebonesView() {
  const resume = useRef<HTMLDialogElement>(null);

  const openResume = () => {
    resume.current?.showModal();
    if (resume.current) resume.current.scrollTop = 0;
  };

  return (
    <div className="site">
      <a className="skip" href="#home">
        Skip to introduction
      </a>
      <Header />

      <main>
        <section id="home" aria-labelledby="greeting">
          <div className="frame">
            <div>
              <p className="meta">SYDNEY, AUSTRALIA</p>
              <h1 id="greeting">
                Heyyy, I’m <em>David!</em>
              </h1>
              {/* the highlighted phrases get a marker sweep on hover */}
              <p className="intro">
                I&rsquo;m a fifth-year{" "}
                <span className="hl">Software Development and Finance</span> student at
                the University of Sydney, with experience across{" "}
                <span className="hl">technology consulting</span>, data transformation
                and enterprise systems. Outside uni, I build{" "}
                <span className="hl">tools that make my daily tasks easier to manage</span>,
                and I love <span className="hl">photography</span> and playing{" "}
                <span className="hl">team sports</span>.
              </p>
              <div className="links">
                <button
                  className="inline primary"
                  aria-haspopup="dialog"
                  onClick={openResume}
                >
                  <Icon name="doc" /> Résumé
                </button>
                <SocialLinks />
              </div>
            </div>
            <HeroPhoto />
          </div>
        </section>

        <Journey />

        <section className="section" id="projects">
          <div className="wrap columns">
            <div>
              <h2>
                Selected <em>projects</em>
              </h2>
              <a className="inline" href={GITHUB}>
                <Icon name="github" /> GitHub
              </a>
            </div>
            <div>
              {PROJECTS.map((project, i) => (
                <details key={project.name}>
                  <summary>
                    <span className="meta">0{i + 1}</span>
                    <span>
                      <strong>{project.name}</strong>
                      <small>{project.summary}</small>
                    </span>
                  </summary>
                  <div className="description">
                    {project.body.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                    {project.link && (
                      <a className="inline" href={project.link.href}>
                        {"logo" in project.link ? (
                          <img className="link-logo" src={project.link.logo} alt="" />
                        ) : (
                          <Icon name="github" />
                        )}{" "}
                        {project.link.label}
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="certifications">
          <div className="wrap columns">
            <div>
              <h2>
                Certifications &amp; <em>awards</em>
              </h2>
            </div>
            <ul className="certs">
              {CERTS.map((cert) => {
                const body = (
                  <>
                    <div className="cert-art">
                      {cert.image ? (
                        <img src={cert.image} alt="" loading="lazy" />
                      ) : (
                        <span>{cert.mark}</span>
                      )}
                    </div>
                    <strong>{cert.name}</strong>
                    <span className="photo-meta">
                      <i />
                      {cert.issuer}
                    </span>
                    {cert.href?.endsWith(".pdf") && <span className="pdf-tag">PDF</span>}
                  </>
                );
                return (
                  <li key={cert.name} className="cert">
                    {cert.href ? (
                      <a href={cert.href} target="_blank" rel="noreferrer">
                        {body}
                      </a>
                    ) : (
                      body
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap columns">
            <h2>
              Say <em>hello.</em>
            </h2>
            <div>
              <p>
                Working on something interesting, or up for a coffee in Sydney?
                I’d love to hear from you.
              </p>
              <div className="pair">
                <a className="email" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
                <CopyEmail />
              </div>
              <div className="links">
                <SocialLinks />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>David Tan · Sydney</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>

      <Resume dialog={resume} />
    </div>
  );
}
