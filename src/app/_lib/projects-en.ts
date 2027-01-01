import type { Project } from "../projects";

export type ProjectEnOverride = Partial<
  Omit<Project, "images"> & {
    images?: { caption: string }[];
  }
>;

export const projectsEn: Record<string, ProjectEnOverride> = {
  pichsel: {
    title: "Pichsel",
    hook: "Turn your own cat or dog photo into a realistic 32-bit pixel art companion that lives right on your Windows & macOS desktop.",
    description:
      "A 32-bit pixel cat or dog that lives on top of your windows or only on the desktop. Start with the ready-made Cat (Mochi) or Dog (Milo) and drop them onto your desktop: with 32 fluid movements they roam, sleep, play, get hungry, get up to mischief and bring you gift boxes. Hover to see what they need, click to place food, water, a ball, a laser, yarn or a bed; pick them up and throw them. In the full version you make your own pet: copy the prompt from the Create tab, give it to Gemini or ChatGPT with your photo and drop the drawing back in. Pichsel removes the background, cuts the frames and plays every animation before you keep it. No signup, no API fees. On itch.io: a free web version you play in the browser and the full version for Windows and macOS for $3.33 or more; the full version gets signed updates from inside the app.",
    platform: "Windows · macOS (itch.io) · Electron, React 19, TypeScript",
    status: "Live · v1.7.0 · Free web version · Full version $3.33+",
    role: "Concept · Electron transparent overlay & OTA · 2D sprite slicer · Behavior/physics engine · UI/UX",
    highlights: [
      "Your own pet: drop, paste or choose the drawing and watch every animation before you keep it. If something is off you see why and get a fix prompt to paste to the AI",
      "24 animations in 6 packs and 8 tricks in the Market, each described pose by pose for cats and dogs. Sharp pixels without blur, and a rhythm of its own for every animation",
      "A mind of its own: cuddly, sleepy, playful, greedy, curious or cheeky. It naps in its favourite spot, dreams, watches your cursor and catches the ball you throw in mid-air",
      "Gifts and a 20-piece Album, the 30-second Treat Rush mini game, and a focus timer you share with your pet",
      "The window itself is its room: a wooden cabinet, a cork board, a shop with an awning, lit by the hour. A toy swings in your hand, and your pet leans into it when you stroke it",
      "Living gameplay: free roaming, connected needs, speech and mischief, Ghost Mode (Ctrl+Shift+P) and Vacation Mode",
      "Sharing: moving GIFs, stickers without background and 9:16 story cards",
    ],
    ctaLabel: "Get it on itch.io",
    downloadStatus:
      "Free web version · on the itch.io page, in your browser: the starter cat Mochi and dog Milo (care, toys, gifts, the mini game, Market, accessories, themes). Full version · $3.33 or more · Windows and macOS: life on your real desktop, Ghost Mode, updates, and also turns photos of your own pet into a pixel pet with 24 animations, up to 12 saved pets, .pichsel.json import / export and custom AI animations in the Market.",
    tags: ["Desktop App", "32-Bit Pixel Art", "Electron + OTA", "Interactive Pet"],
    images: [
      {
        caption:
          "Pichsel Play view: the pet in its own room, its needs, the toy cabinet and the cork board with the daily tasks",
      },
      {
        caption:
          "Pichsel Create view: every animation of the dropped drawing plays before you keep it",
      },
    ],
  },
  pixcast: {
    title: "Pixcast",
    hook: "A glass globe in the corner of your desktop: inside it a small island, the real weather where you are right now, and a little explorer who lives by himself.",
    description:
      "A desktop game that brings the real, live weather where you are (Open-Meteo) into a small glass world: when it rains outside, it rains here and the ground gets wet, snow covers the island, storms bend the trees, and evening comes when it comes to you. It finds your place by itself; the city and the temperature are always on the globe, and one click opens the whole week, hour by hour. Choose a day or an hour and the island lives its weather. You don't have to do anything: the inhabitant opens his umbrella in the rain, goes fishing when it is dry, flies a kite in the wind, reads on the bench and goes to bed when it gets late. The Windows version is made with Godot and Blender: real light, shadows and reflections, still pixel by pixel. If you want more, switch on the adventure in the settings: he rides over to the mountain and digs through seven lands, his tunnels spread over your desktop, and you help him with six miracles. On the itch.io page the classic 1.5 edition plays in the browser for free; the full version is $3.33 or more: 2.2 for Windows, the classic 1.5.1 for Mac.",
    platform: "Windows · macOS and web: classic edition (itch.io) · Godot 4.7, Blender",
    status: "Live · v2.2.1 (Windows) · Free web version · Full version $3.33+",
    role: "Concept · Game design · Light and pixel rendering in Godot · Blender models · Autonomous character & procedural world · UI/UX",
    highlights: [
      "Real weather: the rain, snow, fog, wind, sunrise and sunset where you are live in the island's own sky",
      "The whole week, hour by hour: temperature, rain and wind for seven days; the island lives the hour you choose, or plays the whole day",
      "An explorer with a life of his own: he does what the weather is good for, opens his umbrella, goes fishing, flies a kite, builds a snowman",
      "Good company at work: a small globe in the corner of your screen that you can drag anywhere; he minds his own work during your focus time, and your island can be saved as a postcard",
      "An adventure for those who want it: one switch opens the mine, six miracles, 7 lands, 27 hats and 26 achievements; switch it off and the island is calm again",
    ],
    ctaLabel: "Open on itch.io",
    downloadStatus:
      "Free web version · in the browser on itch.io: the classic 1.5 edition with its earlier, flat pixel look. Full version · $3.33 or more · Windows: 2.2, the globe that lives in the corner of your desktop with the real weather where you are, and an optional adventure. macOS: the classic 1.5.1.",
    tags: ["Desktop Game", "Live Weather", "Godot + Blender", "Autonomous Pixel Game"],
    images: [
      {
        caption:
          "The globe in the corner of the desktop, with the forecast open beside it",
      },
      {
        caption: "Choose a day and the island lives it: Thursday, Friday and Monday in the same city",
      },
      {
        caption:
          "When it rains outside, it rains here: the explorer under his umbrella in front of his cottage",
      },
    ],
  },
  "asi-hatay": {
    title: "Asi — Rebel Flavours of Hatay",
    hook: "Stuffed köfte, kısır and vine leaves made at home by my mother; olive oil, pomegranate syrup and pepper paste brought from Hatay. A small ordering site for Istanbul, now open for a trial.",
    description:
      "Asi is the ordering site of a family kitchen. Home-made dishes can be ordered until 8 pm and arrive the next day; goods from Hatay are collected once a week and delivered on Saturday. Customers order without an account, follow their order, and leave stars and a review after delivery. The family runs the same orders from a phone: what to cook, what goes into which parcel, who is on the way. The look comes from the mosaics of ancient Antioch. The site is in its trial period: anybody can place an order, but the payment is only pretended, no card is asked for and nothing is sent. The site itself is in Turkish.",
    platform: "Responsive web · Phone, tablet and desktop",
    status: "Live · Trial version",
    role: "Brand and interface design · Product design · Full-stack development",
    highlights: [
      "A basket that works out the delivery day: home-made food the next day, goods from Hatay on Saturday, a mixed basket all at once",
      "One order only, even when the connection drops or the button is pressed twice; nothing typed is lost",
      "An admin panel with large text and few buttons: the next job is shown in red and every step can be undone",
      "Stars and reviews only from delivered orders; bad reviews are published too, and the shop answers underneath",
      "Write your name in stone: make your own mosaic in the browser and share it",
    ],
    ctaLabel: "Try the site",
    tags: ["E-commerce", "Hatay Cuisine", "Orders & Admin", "Next.js"],
    images: [
      { caption: "Home page: a cover drawn after Antioch's \"Be cheerful, enjoy your life\" mosaic" },
      { caption: "Home-made dishes: unit price, the nearest delivery day and the last hour to order" },
      { caption: "Write your name in stone: the word you type turns into a mosaic" },
      { caption: "Admin panel with sample orders: today's jobs in order" },
    ],
  },
  "ay-sonu": {
    title: "Ay Sonu — Stretch the Wage",
    hook: "Can one minimum-wage worker make it to the end of the month in Turkey? Test the 2026 net minimum wage against auto-updating real Turkish supermarket prices, rent, and monthly bills.",
    description:
      "An interactive cost-of-living simulator built around Turkey's 2026 net minimum wage (₺28,075.50) and live daily supermarket prices pulled automatically from marketfiyati.org.tr across BİM, A101, ŞOK, Migros, CarrefourSA, Tarım Kredi, Hakmar, and Istanbul Halk Ekmek via GitHub Actions. Covers 232 real-photo essentials including rent, electricity/water/gas/phone/internet bills, transit, healthcare, hygiene, and everyday groceries. Click any item's price to enter your own custom rent or local price (with one-click reset back to average), inspect live unit price + qty × unit subtotals on every card, track credit-card debt below ₺0, and export your itemized monthly receipt as a shareable Story PNG.",
    platform: "Web (React 18, TypeScript, Vite & GitHub Actions)",
    status: "Live web version · v1.0",
    role: "Concept · Live grocery price pipeline · Daily automation · UI/UX design",
    highlights: [
      "Auto-updating real Turkish market data: GitHub Actions daily workflow syncing official marketfiyati.org.tr prices across 7 supermarket chains plus Istanbul Halk Ekmek",
      "Built for real single-worker survival: 232 real-photo items spanning rent, utility & phone bills, transit, pharmacy/healthcare, hygiene, and everyday groceries",
      "Editable custom prices & live subtotals: click any card price to enter your own amount (with instant reset to market average) and view both unit price and qty × unit total live",
      "Negative-balance credit-card debt mode, one-click 1-Month Basic Basket preset, and downloadable thermal receipt Story PNG",
    ],
    ctaLabel: "Try the budget",
    tags: ["Live Market Data", "Cost of Living", "Daily Cron", "React"],
    images: [
      {
        caption:
          "Ay Sonu main interface: essentials-first ordering, inline custom price editing, and live unit price + qty × unit subtotals on every card",
      },
      {
        caption:
          "1-Month Basic Basket & Credit-Card Debt mode: live negative-balance tracking once rent, bills, and 30-day groceries exceed the minimum wage",
      },
    ],
  },
  mizan: {
    title: "MIZAN",
    hook: "A 10-instrument human calibration lab measuring the true error margin of your eye, ear, and timing — without rulers, protractors, or stopwatches.",
    description:
      "Brings 10 randomized perception and precision instruments together inside a Swiss metrology aesthetic. Its freehand geometry solver evaluates circles, equilateral/isosceles/right triangles, squares, and rectangles completely independent of size, rotation, or orientation using interior angles and side ratios. Also includes a protractor dial, midpoint/centroid/golden-ratio locator (accepting both 0.618 and 0.382 cuts), parallel & 90° orthogonal alignment, gridless area equivalence, CIE L*a*b* ΔE color spectrometer, calibrated 5×5 odd-shade matrix, blind chronometer, Web Audio metronome drift test, and optical kerning — concluding with a 10-axis SVG radar chart and printable calibration ledger.",
    platform: "Web (React 19, TypeScript, Canvas 2D & Web Audio)",
    status: "Live web version · v1.0",
    role: "Concept · Geometry & color-science solvers · Web Audio · UI/UX design",
    highlights: [
      "Orientation-, flip-, and scale-invariant freehand shape evaluator measuring actual interior angles and side ratios across 6 geometric forms",
      "Geometry & optics suite: randomized protractor dial, dual-cut golden ratio & centroid finder, parallel/90° orthogonal beam, gridless area equivalence, CIE ΔE spectrometer, and 5×5 shade matrix",
      "Time & typography suite: blind chronometer (blackout at 1.00 s), Web Audio 4-beat metronome tempo test, and asymmetric-range optical kerning",
      "Instant visual truth overlay + exact error delta after every round, plus a final 10-axis SVG radar calibration report (bilingual TR / EN, copy & PDF print)",
    ],
    ctaLabel: "Open the lab",
    tags: ["Metrology Lab", "Geometry", "CIE ΔE", "Web Audio"],
    images: [
      {
        caption:
          "MIZAN home screen: Swiss metrology layout with Vernier progress strip and 10 randomized calibration instruments",
      },
      {
        caption:
          "MIZAN Calibration Report: 10-axis SVG radar chart, sharpest/weakest sense summary, and itemized accuracy ledger",
      },
    ],
  },
  "how-to-spend-128b": {
    title: "Spend $128B",
    hook: "An interactive true-physical-scale spending simulator for $128 billion with live FX rates, 270 sourced items, and a shrinking real-volume banknote bale tower.",
    description:
      "Turns $128 billion from an abstract number into tangible physical scale. Beside a 1.75 m human reference silhouette stands the true cubic volume of the remaining budget stacked in the active currency's highest-denomination banknotes (200 ₺, $100, or 500 €), displaying weight in tons, exact value per bale (e.g. $100M / $1B / 10 Mr ₺), and depleting live as you spend. Browse 270 items sorted cheapest to most expensive — from Turkish tulip tea and Togg T10X to a B-2 Spirit bomber, Three Gorges Dam, and the entire NBA — neatly grouped by category along the ground footline with HTTP-verified price source links.",
    platform: "Web (React 19, TypeScript & Vite)",
    status: "Live web version · v1.0",
    role: "Concept · Data curation & price sourcing · True-scale viewport engine · UI/UX design",
    highlights: [
      "Real-volume banknote bale monument beside a 1.75 m human figure (200 ₺, $100, 500 €): live remaining note count, tonnage, per-bale value labels, and real-time depletion",
      "270 items ordered cheapest to most expensive across 10 categories: Turkish icons, military mega-machines, architectural landmarks, space megaprojects, and verified source URLs",
      "1:1 native screen-pixel pan & zoom arena (10 cm to kilometer scale): every item aligns strictly to the human footline (y = 0) in clean category zones",
      "Live USD / TRY / EUR exchange rates, bilingual TR/EN interface, live qty × unit subtotals on every card, and a printable/copyable official spending ledger",
    ],
    ctaLabel: "Start spending",
    tags: ["Interactive Data", "1:1 Scale", "Live FX", "React"],
    images: [
      {
        caption:
          "True-scale arena: shrinking 200 ₺ banknote bale monument (10 Mr ₺ per bale) beside a 1.75 m human silhouette, with Togg T10X and M1A2 Abrams at real physical scale",
      },
      {
        caption:
          "270-item catalog sorted cheapest to most expensive with live qty × unit subtotals, clickable price source citations, and dynamic architectural scale bar",
      },
    ],
  },
  simulab: {
    title: "SimuLab",
    hook: "A 3D oscillation and chaos laboratory with verified numerical solvers, in which every result is measured and compared with theory.",
    description:
      "Solves a damped, driven spring–mass oscillator and chaotic pendulum chains of one to six links in the browser with fixed-step Runge–Kutta (RK4 at 1 kHz by default) and the adaptive Dormand–Prince method. An energy ledger shows the numerical error live; virtual instruments put the period, amplitude, damping, resonance curve, spectrum, Lyapunov exponent and Poincaré section next to the theory. Fourteen verification experiments (67 criteria) can be rerun in the browser, and theory, methods and verification come with the app as a bilingual technical report with 147 references.",
    platform: "Web (Next.js 15, React 19, Three.js & KaTeX)",
    status: "Live web version · v2.1",
    role: "Computational physics · Numerical methods · Verification · Product & UI/UX design",
    highlights: [
      "Five integrators (explicit Euler to Dormand–Prince 5(4)) and fixed steps from 60 to 2000 Hz; the energy-ledger residual measures the numerical error live",
      "Pendulum of 1–6 links: twin trajectory, Lyapunov exponent by Benettin's method, Poincaré section and normal modes",
      "Driven oscillator: comparison with the closed-form solution, frequency response, amplitude spectrum and stops with Newtonian restitution",
      "14 verification experiments, 67 criteria and 154 automated tests; 9 task sheets in a predict–observe–explain format",
      "Interface aimed at WCAG 2.2 AA: camera and mass selection from the keyboard, MathML formulas, Turkish and English",
    ],
    ctaLabel: "Open the laboratory",
    tags: ["Computational Physics", "Chaos Theory", "Numerical Analysis", "Verification"],
    images: [
      {
        caption:
          "Chaotic double pendulum: twin separation, Lyapunov estimate, Poincaré section and normal modes",
      },
      {
        caption:
          "Driven oscillator at resonance: theoretical and measured frequency response, amplitude spectrum and parameter panel",
      },
    ],
  },
  "life-of-a-photon": {
    title: "Life of a Photon",
    hook: "A first-person special-relativity simulation that shows in real time what a traveller sees while speeding up to 99.999% of the speed of light: the street crowding forward, Doppler colours and heat light becoming visible.",
    description:
      "Answers, as far as physics allows, the question Einstein asked at sixteen: 'What would I see if I chased a beam of light?' The view of an observer accelerating along a night-time avenue from rest to 0.99999 c is computed pixel by pixel with the exact law of relativistic aberration, the Doppler shift, the Lorentz transformation of radiance, the CIE 1931 colour-matching functions and Planck's law. Besides the 'seen' and 'measured' views there is a thesis-level bilingual scientific dossier and a live panel that explains everything on the screen in words a child understands: it marks on the picture what it talks about, and a guided tour of nine stops leads through the whole range of speeds.",
    platform: "Web (Next.js, React Three Fiber, WebGL 2)",
    status: "Live web version · v1.0",
    role: "Relativity and colour-science modelling · GLSL shaders · UI/UX design",
    highlights: [
      "Exact relativistic aberration: at 0.99999 c the whole forward hemisphere fits into a cone of 0.26°",
      "Every light source's spectrum is integrated with the CIE 1931 observer after its Doppler shift: the Doppler rainbow ring of the LEDs, a red traffic light turning green at 0.2 c",
      "The invisible heat light of the 15 °C street glows red ahead, then white, as the speed grows; above 0.995 c it outshines the surface of the Sun",
      "A thesis-level bilingual scientific dossier with 77 references",
      "The 'Why does it look like this?' panel: explains what is seen in primary-school words, explains every object and instrument on the screen, marks on the picture what it talks about; a guided tour and two small drawings",
    ],
    ctaLabel: "Launch the simulation",
    tags: ["Special relativity", "Optics", "WebGL", "Three.js"],
    images: [
      {
        caption:
          "Stop 5 of the guided tour, 0.99 c: the whole forward hemisphere fits into a cone of 8.1°; the Doppler rainbow ring marked, the thermal glow of the surroundings in the middle",
      },
      {
        caption:
          "Stop 2 of the tour, 0.2 c: heading into its waves, the red traffic light looks green; the mark shows the light itself",
      },
      {
        caption:
          "'What is on the screen?': every object and instrument explained in plain words; the selected Moon is marked on the picture",
      },
      {
        caption:
          "Scientific dossier: Lorentz boost, proper time and rapidity; numbered equations, figures and a referenced bilingual text",
      },
    ],
  },
  "event-horizon": {
    title: "Event Horizon",
    hook: "A real-time general-relativity black hole simulator visualizing Kerr spacetime curvature, Stephen Hawking's horizon physics, and live non-linear spaghettification of a 3D NASA Space Shuttle.",
    description:
      "Integrates 3D Schwarzschild/Kerr null geodesics per pixel in WebGL 2, featuring a volumetric GRMHD accretion disk with Beer–Lambert dark dust lanes, HDR optical bloom with AgX filmic tonemapping, relativistic Doppler beaming (I ∝ g⁴), Bardeen's asymmetric D-shaped shadow, Blandford–Znajek polar jets, and a 3D Flamm's Paraboloid curvature funnel. As you scroll inward, the official 3D NASA Space Shuttle Orbiter undergoes non-linear GPU Weyl spaghettification (1/r³ axial nose stretching, lateral wing crushing, Kerr frame-drag twist, gravitational redshift, and a 460-particle tidal debris stream). Compare Cygnus X-1, Sagittarius A*, M87*, and TON 618 across Hawking External Observer, Proper Time (τ) interior plunge, and Cockpit views, backed by 5 graphics presets and a 10-chapter plain-language + KaTeX scientific guide with 14 clickable peer-reviewed citations.",
    platform: "Web (React 19, Three.js, WebGL 2 / GLSL & KaTeX)",
    status: "Live web version · v1.0",
    role: "General relativity & astrophysics modelling · GLSL raytracer · 3D GPU deformation · UI/UX",
    highlights: [
      "Real-time 3D Schwarzschild/Kerr null geodesic raytracing: HDR volumetric GRMHD accretion disk, Beer–Lambert dust lanes, n=1/n=2 photon subring, AgX tonemapping, and Blandford–Znajek polar jets",
      "Non-linear GPU Weyl spaghettification on the 3D NASA Space Shuttle (onBeforeCompile), 460-particle tidal disruption debris stream, gravitational redshift, and time-dilated freezing navigation strobes",
      "4 peer-reviewed black holes (Cygnus X-1, Sagittarius A*, M87*, TON 618), 3 reference frames (Hawking Distant Observer, Proper Time τ plunge to r→0, Cockpit), 3D Flamm curvature grid, and 5 graphics quality presets",
      "Plain-language 'In Simple Words' analogies paired with KaTeX equations, clear separation of proven observations vs. open hypotheses, 14 clickable academic citations, bilingual TR/EN UI, and 12 analytical unit tests",
    ],
    ctaLabel: "Launch the simulation",
    tags: ["General Relativity", "Black Holes", "WebGL 2 / GLSL", "Astrophysics"],
    images: [
      {
        caption:
          "Cygnus X-1 (a* = 0.998): D-shaped Kerr shadow, blue-white approaching / crimson receding Doppler accretion disk, Blandford–Znajek polar jet, and 3D NASA Space Shuttle",
      },
      {
        caption:
          "Live non-linear GPU Weyl spaghettification: 1/r³ tidal gradient pulls the Shuttle nose into a glowing molten filament while crushing its delta wings inward and stripping superheated debris",
      },
      {
        caption:
          "3D Flamm's Paraboloid spacetime curvature funnel alongside the plain-language + KaTeX bilingual Science Guide with 14 clickable peer-reviewed references",
      },
    ],
  },
  "pulse-plus": {
    title: "PULSE+",
    hook: "An interactive acoustic physics digital twin and puzzle instrument that sculpts 45,000+ free ballistic sand grains into digits, words, and drawings on an uncut flat metal plate via Kirchhoff–Love wave interference.",
    description:
      "Solves the 4th-order Kirchhoff–Love free-edge thin elastic plate equation (ρh ∂²w/∂t² + D∇⁴w + c ∂w/∂t = F) across 266+ Euler–Bernoulli flexural modes on a 25×25 cm × 1.5 mm flat plate. With zero grooves, 7-segment bars, or reference lines, a 2-stage target-adaptive solver scans 16 natural modal bands to pick the optimal 8 (or 10) frequencies per shape and optimizes complex perimeter piezo amplitudes and phases via Minimax-Barrier Adam gradient descent — carving quiet nodal valleys (I ≈ 0) inside the glyph while enforcing I ≥ 0.48 outside to eliminate stray sand clumps. 45,000–85,000 3D ballistic sand grains respond strictly to local plate acceleration (Γ = a/g > 1) and intensity gradients (−∇I). Includes a non-blocking side-expanding Physics Lab with per-channel manual gain (0%–200%), real-time Kirchhoff–Love Hz retuning, and individual (↺) reset controls, an 8-level Lorentzian resonance cipher game, 35 contextual (?) help popovers, a 5-chapter kid-friendly + academic bilingual (TR/EN) guide with 8 clickable peer-reviewed papers, and real hardware Channel CSV export.",
    platform: "Web (ES Modules, Web Worker, Web Audio API & Canvas 2D)",
    status: "v1.0 · Open source code",
    role: "Acoustic plate physics & inverse wave solver · 3D granular sand simulation · Web Audio · UI/UX",
    highlights: [
      "Free-edge Kirchhoff–Love plate solver validated against NASA SP-160 (Leissa, 1969: λ₁,₁ = 13.89 vs. reference 13.49) across 4 materials (Aluminum 6061-T6, Brass C260, Steel 304, Acrylic PMMA)",
      "2-stage target-adaptive frequency discovery + Minimax-Barrier Adam synthesis: ~89% avg IoU (14.3× contrast) on 8 Piezos, ~95% avg IoU (19.0× contrast) on 16 Piezos, ~98% avg IoU on 40 Piezos, plus 1-Speaker symmetry bound validation (~16% IoU)",
      "Non-blocking side-expanding Physics Lab: independent per-channel gain (0%–200%) and live Hz tuning that recomputes exact Kirchhoff–Love Green's wavefields in the Web Worker, with individual (↺) and global reset controls",
      "45,000–85,000 3D ballistic sand grains, real-time multi-channel Web Audio synthesizer, 8-level Lorentzian acoustic cipher game, 35 contextual (?) tooltips, bilingual (TR/EN) plain-language + academic guide with 8 peer-reviewed citations, and hardware Channel CSV/JSON export",
    ],
    tags: ["Acoustic Physics", "Kirchhoff–Love PDE", "Chladni Plate", "Web Audio"],
    images: [
      {
        caption:
          "Studio view: digit '3' formed in loose golden silica sand on an uncut flat metal plate via 16 perimeter piezos and 8 simultaneous frequencies (1940 Hz peak · Mode 2,6 · 93.1% IoU · 15.4× contrast)",
      },
      {
        caption:
          "Non-blocking side-expanding Physics Laboratory: per-channel manual frequency console (F1–F8) with independent gain (0%–200%), live Kirchhoff–Love Hz retuning, and individual (↺) channel reset",
      },
      {
        caption:
          "'How It Works' bilingual (TR/EN) guide: kid-friendly trampoline and noise-cancelling analogies, standing-wave SVG diagram, simple/full-science reading toggle, and 8 peer-reviewed papers",
      },
    ],
  },
  "cayan-kuzu-cv": {
    title: "Çayan Kuzu CV",
    hook: "A bilingual CV site that shows the same content on screen and on paper.",
    description:
      "The web page and the downloadable PDF are built from the same content. Page one covers profile, experience, education, academic work and skills; page two has projects by category. Each project links to its page here, and a QR code does that job on paper.",
    platform: "Responsive web · Print/PDF",
    status: "Live · Actively maintained",
    role: "Information architecture · Content & copywriting · UI/UX · Frontend engineering",
    highlights: [
      "Two-page A4 PDFs in Turkish and English",
      "A new version can't go live until the PDFs match the content",
      "One column on phones, two on wide screens",
    ],
    ctaLabel: "View CV",
    tags: ["Personal system"],
    images: [
      { caption: "First screen on desktop" },
      { caption: "Two-page A4 PDF" },
      { caption: "Profile and selected projects on a phone" },
    ],
  },
  universe: {
    title: "UniVerse",
    hook: "A two-sided campus mobile platform connecting university students and student clubs around events and community feeds.",
    description:
      "End-to-end mobile platform addressing event ticketing for student clubs and campus discovery for university students. Designed and built from scratch—from Figma design system and Supabase backend architecture to Expo/React Native engineering and live App Store & Google Play publishing.",
    platform: "iOS · Android",
    status: "Live on iOS & Android",
    role: "Product & UI/UX design · Mobile & Supabase engineering",
    highlights: [
      "Dedicated student and club profiles, event discovery, and campus social follow architecture",
      "Photo/video event albums, community feed interactions, and real-time push notifications",
      "Approved, actively downloadable production builds live on both the App Store and Google Play",
    ],
    ctaLabel: "Open in App Store",
    tags: ["Campus", "Social"],
    images: [
      { caption: "Main feed: university club events" },
      { caption: "Search: events and student clubs" },
      { caption: "Student profile and event albums" },
    ],
  },
  "stack-drift": {
    title: "STACK DRIFT",
    hook: "Drift through an open city, thread the traffic, shake off the police. The pixel face at the wheel falls apart a little more with every crash.",
    description:
      "A free open-city drift, destruction and police-chase game to download for Windows and Android, with a horror tone and plenty of blood. In a wet, neon-lit city at night every car has its own weight, sound and grip; the bodywork dents as you crash, and from inside you see the driver's hands. The driving is built on a real tyre model, so the car does not slide on its own: a drift starts with Space, is held with the throttle and angled with the steering. Six drivers have real-time 3D pixel faces that bleed, hurt and talk to suit the moment. Near misses, drifts and destruction build the combo multiplier, and a full gauge unlocks rage mode. Police box in and bust a car that stops, and five stars bring a helicopter. There are missions, ranks and car upgrades, and the Daily Hunt gives everyone the same car, the same rule and 90 seconds. The best 12 seconds of each run become a vertical clip to share, and a score becomes a challenge link for a friend. Four atmospheres; chase, cockpit and top-down cameras; Turkish and English. The blood can be turned off in settings.",
    platform: "Windows PC · Android · Single player · 18+",
    status: "Out now · v1.2.0 · Free",
    role: "Independent game design · Vehicle physics, city simulation and real-time face rendering",
    highlights: [
      "Driving built on a real tyre model: drifts that start with Space, are held on the throttle and caught with counter-steer; near misses, combos and rage mode",
      "Six pixel driver faces drawn by a ray-marching shader: portraits that take wounds, talk and get a close-up when they die",
      "An automatic 12-second vertical clip of every run, a score card and a challenge link; 18 cars, missions and a Daily Hunt that changes every day",
    ],
    ctaLabel: "Download on itch.io",
    tags: ["Drift", "Open City", "Destruction"],
    images: [
      { caption: "A night drift on wet asphalt, with neon signs reflected in the road" },
      { caption: "The cockpit: the driver's hands, working gauges and the mirror" },
      { caption: "Under the police helicopter's light in the rain, among pieces of a fallen building" },
      { caption: "The garage: driver, car, upgrades, missions and the Daily Hunt" },
    ],
  },
  beatter: {
    title: "beaTTer",
    hook: "Rock paper scissors played in front of your camera: it reads your move while your fingers are still opening in mid-air and locks its answer before your hand lands.",
    description:
      "Rock paper scissors played with your real hand in front of a camera. The game tracks the hand with MediaPipe; a small neural network predicts your move from the way the fingers travel through the air, and the AI locks its answer with SHA-256 before your hand lands. When the round ends the lock is opened, showing that the decision was not changed afterwards. The referee never looks at the AI's move: under the tournament rule the AI cannot lose a valid round, by rule; a move opened after the hand has landed is a foul and the round is replayed. Rounds follow one another without pressing a button. Without a camera, the game can be watched with a synthetic hand. All numbers are simulations; data from real play is limited to one person's first camera sessions. The camera picture never leaves the device.",
    platform: "Web (computer · tablet · phone) · With a camera or a camera-free demo",
    status: "Live web version · v5.0.0",
    role: "Algorithms & game theory · Computer vision · Cryptographic commitment · UI/UX · Thesis",
    highlights: [
      "Early decision: the move is locked with SHA-256 before the hand lands; at the end of the round the lock is opened and verified",
      "A prediction network that reads the fingers frame by frame: the right prediction settles a median 151 ms before the landing, up from 131 ms in the previous version (simulation, 14 conditions)",
      "No loss in a valid round under the tournament rule: zero in 18,640 valid rounds of a 16,000-session adversarial test (simulation)",
      "An interface rewritten from scratch: you on the left, a 3D robot hand on the right; checked at 20 sizes from phones to 4K screens",
      "135 automated tests, round details, a laboratory and a thesis in Turkish; sharing statistics is optional and off by default",
    ],
    ctaLabel: "Play in the arena",
    tags: ["AI", "Computer Vision", "Game Theory"],
    images: [
      {
        caption:
          "Camera-free demo (synthetic hand): the AI read paper 130 ms before the landing, with 34% of the move formed, and locked scissors",
      },
      { caption: "During the stroke: the hand is still in the air, the AI's decision is locked, about 217 ms to the landing" },
      { caption: "Round details: the first prediction, the moment of decision and the check of the lock" },
      {
        caption:
          "Laboratory: score, decision time and prediction quality over 13 synthetic rounds, with confidence intervals and a simulation label",
      },
    ],
  },
  "battle-ground": {
    title: "Battle Ground",
    hook: "Paint 117 real 3D units onto an arena, live-convert armies across 6 visual modes, and clash forces balanced from real-world physics data.",
    description:
      "A real-time 3D tactical battle simulator running in the browser. Default HP, damage, speed, armor, and knockback are derived from real physical mass (kg), speed (km/h), and kinetic or bite energy (J/N). Ultra Realistic, Stylized, Feudal Manga, Voxel 3D, and Architectural CAD each use dedicated 3D asset libraries and live-convert active units on mode switch, while Hybrid mode merges all universes into one arena. Includes 14 autonomous special powers (live 3D frog polymorph, divine smite, dragon fire breath, necromancy, etc.), 4 factions, 4 AI protocols, a live unit inspector, and 13 preset scenarios.",
    platform: "Web · Desktop (Three.js, WebGL 2, TypeScript)",
    status: "Live web version · v1.0",
    role: "Game design · 3D engine & shaders · Scientific balancing · UI/UX",
    highlights: [
      "117 playable units and structures (101 verified CC0 GLB models + 16 procedural 3D constructs), auto-ranked strongest to weakest with live 3D studio portraits",
      "6 visual & game modes (Hybrid All-in-One, Ultra Realistic PBR, Stylized, Seinen Manga ink/halftone, 100% Voxel 3D Bayer, Architectural CAD) with live arena model conversion",
      "14 stochastic special powers: 5.5s live 3D frog Polymorph, Divine Smite, Dragon Breath, EMP Overload, Seismic Leap, Stampede trample, and manual casting via inspector",
      "Scientifically grounded defaults (65-ton / 12 MJ M1A2 Tank, 8.8-ton / 57 kN T-Rex, 18 mythological gods & dragons), per-unit telemetry drawer, 5 biomes, 13 scenarios, and bilingual TR/EN UI",
    ],
    ctaLabel: "Play in the arena",
    tags: ["3D Simulation", "Three.js", "Tactical Sandbox", "WebGL"],
    images: [
      {
        caption:
          "Hybrid / All-Assets mode: Archangel Seraph, Voxel Zeus, Shogun, M1A2 Tank, T-Rex, and Dragons clashing in one 3D arena",
      },
      {
        caption:
          "Ultra Realistic mode & live unit inspector: manual special-power casting, polymorphed frogs, and the 18-unit mythological roster",
      },
      {
        caption:
          "Command panel, collapsible quick-start bar, and 117 units ranked strongest-to-weakest with live 3D studio portraits",
      },
    ],
  },
  sorita: {
    title: "SoRita",
    hook: "Turn the city from an ordinary map into a social discovery story you write together with your friends.",
    description:
      "Mobile product where users create venue cards on an interactive map with personal photos, videos, and experience notes, curating them into themed lists and sharing them in a social feed. Unites geographic exploration with social network dynamics in a single interface.",
    platform: "iOS · Android",
    status: "Live on iOS & Android",
    role: "Product & UI/UX design · Mobile & backend engineering",
    highlights: [
      "Venue cards with photos, videos, titles, and personal experience notes",
      "Public and private curated lists; follow, like, comment, block, and reporting flows",
    ],
    ctaLabel: "Open in App Store",
    tags: ["Map", "Social"],
    images: [
      { caption: "Feed: shared venue lists on the interactive map" },
      { caption: "Explore: curated lists and places" },
      { caption: "User profile and saved lists" },
    ],
  },
  zlip: {
    title: "Zlip",
    hook: "Turn Galaxy Z Flip's cover screen into a live showcase, lock-screen saver and interactive mini hub.",
    description:
      "Android app turning foldable hardware limits into a creative UI/UX surface. Built with Jetpack WindowManager and Compose, it powers smart cards, background notification playback controls, screen mirroring and cover-screen interaction whether the phone is open or folded.",
    platform: "Android · Galaxy Z Flip",
    status: "Live · v1.2.7 APK · Google Play coming soon",
    role: "Product & UI/UX design · Android engineering",
    highlights: [
      "Continuous background cover playback: keeps the cover display active even when the app is closed or swiped away, with Spotify / YouTube Music style ongoing and dismissible notification controls",
      "Unified UI/UX for open and folded states: screen saver in front of the cover lock screen, date & clock overlay, LED matrix style, Pomodoro focus timer, stopwatch, spinner wheel, 3D dice, coin flip and counter",
      "Photo/GIF/video playlists, pan-and-zoom screen mirroring, built-in media player (mm:ss scrub bar), pixel art, marquee LED text, collage, countdowns, QR cards and one-tap lossless in-app OTA updates",
    ],
    tags: ["Android"],
    images: [
      { caption: "Home screen: active cover content and playback controls" },
      { caption: "Add to cover: gallery media, pixel drawing, marquee text, collage, groups and smart cards" },
      { caption: "Settings: cover display, folded behaviour and controls" },
    ],
  },
  "makro-kopru": {
    title: "Makro Köprü",
    hook: "Whatever plays in YouTube Music also plays in makromusic in the background, so matching goes on while you listen.",
    description:
      "An Android bridge between two music apps. It reads song changes, pauses and resumes from YouTube Music, runs makromusic on an invisible display and repeats them there. It never interrupts what you are doing on the phone, rests makromusic when the battery runs low or the phone gets hot, and installs its own small updates.",
    platform: "Android 13 and up · Samsung",
    status: "Live · v2.2.1 APK",
    role: "Product design · Android engineering · Web",
    tools: ["Java", "Android SDK", "ADB", "MediaSession", "Accessibility API"],
    highlights: [
      "Both apps change together when a song ends and a skip catches up in 2-4 seconds: the next track is read from the YouTube Music queue and searched in makromusic ahead of time",
      "Runs on an invisible display: it does not interrupt the app in front, keeps going with the screen off, and makromusic has its own volume",
      "In-app updates: small versions install themselves when the music stops (OTA), bigger ones take one button, and a broken version falls back to the previous engine",
    ],
    tags: ["Android"],
    images: [
      { caption: "The interactive bridge on the website: the makromusic card follows the YouTube Music card" },
      { caption: "Home screen: the song playing in makromusic, the resync button, bridge switch and volume (sample songs)" },
      { caption: "The card shown on top when a new version is out: what changed and the install button" },
    ],
  },
  wmatch: {
    title: "WMatch",
    hook: "Let what you watch decide who you match with.",
    description:
      "18+ mobile product turning movie and TV taste into social matching. Users explore titles in the TMDB catalog, build favorites and watch histories, inspect profiles with taste compatibility scores, match, and chat in real time.",
    platform: "iOS · Android",
    status: "Live on iOS · Android in preparation",
    role: "Product & UI/UX design · Mobile & backend engineering",
    highlights: [
      "Compatibility score computed from shared favorites and watch history; matching after mutual likes",
      "Real-time chat, online/typing indicators, read receipts, and push notifications",
    ],
    ctaLabel: "Open in App Store",
    tags: ["Entertainment", "Social"],
    images: [
      { caption: "Explore: currently watching and popular movies" },
      { caption: "Taste compatibility score screen" },
      { caption: "Real-time messages" },
      { caption: "Profile and viewing preferences" },
    ],
  },
  trai: {
    title: "trAI",
    hook: "See any fashion item on your own photo in multiple sizes before buying.",
    description:
      "Mobile-first virtual try-on MVP leveraging generative AI to render selected catalog garments realistically onto user front/back photos. Provides size recommendation decision support and outfit collection saving.",
    platform: "Mobile-first responsive web",
    status: "Controlled MVP · Live demo",
    role: "Product framing & UI/UX · Fullstack development · AI integration",
    highlights: [
      "AI garment rendering on user's front and back photos",
      "Size recommendation decision support and named outfit collections",
    ],
    ctaLabel: "Try demo",
    tags: ["AI"],
    images: [
      { caption: "Opening screen: try garments on your own photo" },
    ],
  },
  etkinlink: {
    title: "EtkinLink",
    hook: "Discover an event; meet people who share the exact same excitement.",
    description:
      "Social event application combining real-world event discovery, filtering, and saving flows with event-specific chat rooms and peer matching exclusively among users attending the same event.",
    platform: "iOS · Android",
    status: "In development · Pre-store",
    role: "Product & UI/UX design · Mobile & backend engineering",
    highlights: [
      "City, search, and filter-driven event discovery powered by etkinlik.io data",
      "Dedicated event chat rooms, attendance-based matching, and post-match messaging",
    ],
    ctaLabel: "Open Figma prototype",
    tags: ["Events", "Social"],
    images: [
      { caption: "Explore: upcoming events" },
      { caption: "Dedicated event chat rooms" },
      { caption: "Matching with fellow event attendees" },
      { caption: "Post-match conversation" },
    ],
  },
  mrap: {
    title: "MRAP",
    hook: "Draw routes on city streets; the areas you enclose on the map become yours.",
    description:
      "Responsive web MVP combining real-world map route enclosure, unique territory ownership, and a social map feed. Includes a demo mode with virtual GPS movement to paint territories, explore community claims, and climb leaderboards.",
    platform: "Responsive web · Location-based social game",
    status: "MVP · Live demo",
    role: "Product & game design · Geospatial UX · Technical development",
    highlights: [
      "Territory enclosure via route segments, unique ownership scoring, and re-painting rules",
      "Playable virtual-location demo mode; discovery feed of claimed area cards and leaderboards",
    ],
    ctaLabel: "Try demo",
    tags: ["Map"],
    images: [
      { caption: "Explore feed: territory cards painted by the community" },
    ],
  },
  bibish: {
    title: "Bibish",
    hook: "Join one of two armies; capture outposts, paint the terrain, and shape open-field warfare.",
    description:
      "Online WebGL FPS where Red and Blue factions battle over 10 outposts on Bibish Island. Players engage with ranged and melee weapons while directly painting the terrain in their team's colors.",
    platform: "Web · Desktop",
    status: "Live",
    role: "Independent game design · 3D WebGL client · Real-time backend",
    highlights: [
      "10 capturable outposts and team-colored terrain painting in a single global room",
      "Combat and paint modes: capturing an outpost unlocks a new spawn point, and the match ends when the map is filled",
    ],
    ctaLabel: "Play game",
    tags: ["3D", "Multiplayer", "WebGL"],
    images: [
      { caption: "Outpost skirmish and live leaderboard" },
    ],
  },
  "speak-to-me": {
    title: "Speak To Me",
    hook: "A visitor says a line, you say it back in their accent. Miss it and the whole room turns red.",
    description:
      "A voice comedy for one player, or up to three online. A visitor walks into Room 4, sits down and says a line in English; you say the same line into the microphone in their accent. The game listens to both the words and the accent: get it right and the light goes green, get it wrong and the room turns red, the visitor tells you what they think and you try again. Miss it three times and things start flying: a slipper, a tomato, a form with forty pages, a boomerang that comes back. Friends at the table duck and laugh. It also tells you which accent you sounded like. There are 40 visitors from 20 places, each with the accent of their own country, their own jokes and a lot of drama. Some come in disguise: trust the voice, not the hat. Send friends a room code to play together, with voice chat built in. At the end of the shift your best and worst takes are played back to everyone. The speech check runs offline on the player's own computer. The game updates itself. The interface is in Turkish and English. $3.33 or more on itch.io.",
    platform: "Windows PC · Online for 1–3 players · Microphone needed",
    status: "Live · v1.3.0 · $3.33+",
    role: "Independent game design · Speech and accent recognition, 3D characters and online play",
    highlights: [
      "A speech engine that judges words and accent separately and works offline: 20 accents, a verdict in a few seconds",
      "40 visitors whose mouths move as they talk, who cheer, heckle and throw things when they are angry; some come in disguise",
      "Online play for up to three with a room code, built-in voice chat, and your best and worst takes played back after the shift",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/speak-to-me", label: "Buy ($3.33+)", store: "itch.io" },
    images: [
      { caption: "Nope: the room turns red and Marco's tomato is on its way" },
      { caption: "Kerem's grandmother heard it too, and the slipper is coming" },
      { caption: "Three players online at one table: your friends sit next to you" },
      { caption: "Yes: a green light and a thumbs up from Anya" },
    ],
  },
  raddy: {
    title: "RADDY",
    hook: "One drives, one reads the map. Rival crews and real two-way traffic on narrow rally roads, and a new road every day.",
    description:
      "An online co-op rally game for up to six players across three two-seat crews. The driver sees only the road through a windshield that gets muddier by the metre; the navigator reads a real paper map and road book, picks the shortcuts and calls every crest, junction and hairpin with their own voice (the game never speaks); one key pressed at the right moment puts the call on the driver's screen. Rival crews fill the empty cars. With v0.11 the whole game was made again: a new car inside and out, new forest, canyon and villages, real skies and stars, a real engine recorded; the car leans and dives, and rivals pass 120 km/h. With v0.12 only your own lamps light the night, the map is read by a small lamp of its own, and hands really hold the wheel. There are 72 new roads: the Daily Stage is another one every day, the same for everybody in the world. Three main stages, each a road network: Pine Road through the forest (4.5 km), Canyon Road through the desert (4.6 km) and Eagle's Nest up the mountain (4 km), with narrow rally roads, shortcuts that cost something, three-way forks, dead ends that look like the road, towns to go round and a three-arch stone bridge. Real traffic runs both ways: every car, dolmuş and lorry is a physical vehicle with weight, springs and tyres that keeps its lane, slows for corners, overtakes, pulls over when you honk and becomes a wreck when hit hard. 120 Hz Jolt physics, four driving feels, dents, cracked glass and lamps, a bonnet that comes loose; rain that turns the road to mud with ruts that stay, fog, snow, dust storms and four times of day. Room codes with no port forwarding, world leaderboards, close calls, a ghost car, the race's best moment saved as a GIF, the Rally Weekend, a Solo mode with a bot co-driver, RADDY FM and signed in-game updates. On itch.io: the full game at $3.33 or more.",
    platform: "Windows PC · Online 1–6 players · Single player",
    status: "Out now · v0.12.0 · Full version $3.33+",
    role: "Independent game design · Vehicle physics, traffic AI, procedural stages & networking",
    highlights: [
      "Driver + navigator co-op: a real paper map, road book, trip meter, hand signs and crew voice chat; no minimap, no arrows on the road",
      "Three road-network stages, 72 new roads, rival crews and physical two-way traffic: cars, dolmuşes and lorries that overtake, pull over and wreck",
      "Room codes for up to 3 crews, world leaderboards, a ghost car and Solo mode; the $3.33+ full version on itch.io and in-game updates",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/raddy", label: "Get the full version ($3.33+)", store: "itch.io" },
    tags: ["Racing", "Co-op", "Physics"],
    images: [
      { caption: "Pine Road at golden hour: a rival's dust over the dirt road through the forest" },
      { caption: "The navigator's seat: paper map, road book and pace notes" },
      { caption: "Canyon Road: three crews at the start arch" },
      { caption: "Eagle's Nest in snow: wheel tracks and a mountain bend behind its guard rail" },
    ],
  },
  mort: {
    title: "MORT",
    hook: "A fax arrives at 03:13. It names someone who used to be human. All he remembers is one children's game: beat him at it, drive him home, sew his face back on.",
    description:
      "A surreal first-person horror game about the last job a body needs. The man in the faxed photograph is not a man any more: you hunt him, bag him, drive him home by truck through a road that is not quite a road, then cut, sew and paint in the morgue until his family can recognise him in the open casket. Each of the thirteen remembers a single children's game: statues in a church, hide and seek in a cinema, musical chairs in a classroom, the floor is lava on a metro platform. One rule a night, three rounds; lose one and he comes running. The morgue gives you one job at a time: cut off the growths, sew the wounds you made, straighten the skull, close the eye in his forehead and press his old photograph back onto his face; the body carries exactly the damage you gave it. 13 nights, 13 witnesses, a different place with its own rule every night, and one night in 1971 that nobody wants to talk about. A truck with a real cab, blood on the glass and an absurd radio with 142 songs. English and Turkish. For players of 18 and over: gore, corpses, body horror, flashing lights and sudden sounds. On itch.io for Windows: the full game at $3.33 or more.",
    platform: "Windows PC · Single player · 18+",
    status: "Out now · v0.19.0 · Full version $3.33+",
    role: "Independent game design · First-person horror, driving, morgue systems & shaders",
    highlights: [
      "Hunt, road, morgue, open casket: four different jobs for the same body every night, and the family tells you what they see",
      "13 nights, 13 places, 13 children's games: you already know the rules, the hard part is who you are playing with",
      "The damage you do stays on the body: you sew the wounds you made and work the face back towards his old photograph",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/mort", label: "Get the full version ($3.33+)", store: "itch.io" },
    tags: ["Horror", "Surreal", "First-Person"],
    images: [
      { caption: "The road home: the truck's cab and the sun going black over the road" },
      { caption: "Night one: the butcher with his back to you, under the only lamp" },
      { caption: "The morgue table: the job list, his old photograph and the eye in his forehead" },
      { caption: "Night three: the church without a roof. When the choir stops, don't move" },
    ],
  },
  futbox: {
    title: "FUTBOX",
    hook: "Football where you can punch: fill the fire bar, launch a rival into the net. It counts.",
    description:
      "First-person football, but everyone wears boxing gloves. 3v3, 90 seconds, no fouls. Every punch that lands fills the fire bar, and when it is full you can hit the ball for a flaming shot, or hit a player and watch them fly: in the net, it is a goal. When your punch would send a rival into the net, the goal posts light up: hit now. Three punches in a row send a rival flying, and a well-timed punch sends a burning ball back. For the last 15 seconds everyone's fire bar fills fast. On a draw the keepers leave and the first goal ends the match; every win makes the next rivals stronger. Press PLAY and you are on the pitch: nothing to unlock, nothing to study. To play with friends, create a room and send the 6-letter code: up to 8 players, bots fill the empty places, voice chat included. Matches take place in a sold-out night arena: a punch throws the part it hits, flaming shots burn a line into the grass, and kits move like cloth and get dirty. A radio by the pitch has 290+ absurd Turkish songs and changes the song when you punch it. Graphics go from Very Low to Ultra. Keyboard and mouse or gamepad, in English and Turkish. On itch.io for Windows: the full game at $3.33 or more.",
    platform: "Windows PC · Single player and online (up to 8 players)",
    status: "Out now · v0.24.1 · Full version $3.33+",
    role: "Independent game design · First-person football and boxing, bot AI, online rooms",
    highlights: [
      "Man goal: punch when the posts light up; a rival launched into the net by a flaming punch counts; a match lasts 90 seconds",
      "Impact: a punch throws the part it hits, knocked-out rivals go limp, flaming shots burn the grass",
      "Online rooms with a 6-letter code: up to 8 players, bots fill the empty places, and the match goes on if the host leaves",
      "Win streak: every win makes the next rivals stronger",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/futbox", label: "Get the full version ($3.33+)", store: "itch.io" },
    tags: ["Football", "Boxing", "Multiplayer"],
    images: [
      { caption: "A flaming punch: the rival is about to fly" },
      { caption: "Flaming goal: the ball burned a line into the grass" },
      { caption: "Goal replay: the punched rival flies towards the net" },
      { caption: "Full time: score, knockouts and win streak" },
    ],
  },
  "floor-13": {
    title: "FLOOR 13",
    hook: "At every floor a neighbour comes to the gate. Is it really them? The answer is in their home.",
    description:
      "You are Rıza, the caretaker of a block of flats without power; only the lift still moves, and at every floor somebody you know is waiting to be taken up. You get out, walk through their home with your lamp and find the one photograph that still has a face. Then you go back, compare it with the one at the gate and press one of two buttons: let them in, or send them away. There are always two of them; the other one is in the home with you. The lift is the only safe place: if you are caught out there, somebody who trusted you pays for it. Every home has a fear of its own (water, webs, holes, needles, insects, tight places, dolls), and it stays on your own hand when you leave. The people you save know their neighbours, so listen when they whisper. There is no button for floor 13; the lift goes there all the same. Two endings. In Turkish and English, with mouse, keyboard or gamepad. On itch.io for Windows for $3.33 or more.",
    platform: "Windows PC · Single player",
    status: "Out now · v5.0.0 · Full version $3.33+",
    role: "Independent game design · First-person horror, face and movement systems, shaders",
    highlights: [
      "One question, two buttons: is it really them at the gate? A night takes about a quarter of an hour, and the next one opens other homes to other people",
      "Twelve homes in one block of the 1970s, another phobia in each, all built in Blender as one house",
      "The fear gets on your own hand: webs, maggots, holes, stitches, and it stays there when you leave",
      "The neighbours speak Turkish and English, and their lips move with it; the spoken lines are AI-made voices",
      "Measures the computer at the first start and goes over to a lighter picture by itself on a weak one",
    ],
    ctaLabel: "Open on itch.io",
    tags: ["Horror", "3D", "Short Game"],
    images: [
      { caption: "The question at the gate: is the mark on the same side as in the photograph? Left click lets them in, right click sends them away" },
      { caption: "Deniz's home: the answer is on the other side of these webs" },
      { caption: "It was not Deniz: eyes open all over the face, and the spiders come along" },
      { caption: "Ferit could never throw anything away: the corridor gets tighter with every step" },
      { caption: "Caught in Nermin's kitchen" },
      { caption: "Floor 13: the one in the photograph is you. Do you go up with them, or stay?" },
    ],
  },
  "whats-in-the-box": {
    title: "What's in the box?",
    hook: "333,333 closed shoe boxes. One holds 128 billion dollars; you won't know what is in the others until you open them.",
    description:
      "A short, one-button first-person horror comedy. A dim warehouse holds a heap of 333,333 closed shoe boxes, and all you do is hit it. You start with a fist; the more boxes you open, the bigger your power grows by itself: a hammer, an axe, a golden slipper, bombs, a tornado made of boxes, a black hole and finally your mother's slipper, as big as a truck, down through the ceiling. Boxes fly by the thousand and the heap runs like sand into every hole you make. Out come absurd 3D things from a single slipper to an elephant, animals and giants; some boxes put their shoes on and run. And about twice a minute the radio dies and fear comes to your own arm: spiders, a centipede, maggots, a needle, a python winding round it, holes opening in the skin. Shake it off with the same button and you go wild for five seconds; each of the 12 kinds can be turned off. One of the boxes, a different one every run, holds 128 billion dollars in play money; finding it stops the clock, and your best time is kept. The radio on the desk plays the studio's own 142 songs, made with Suno. Made to really get to people who have the phobia; for players 18 and over. On itch.io for Windows: the full version from $3.33.",
    platform: "Windows (itch.io) · Single player",
    status: "Live · v0.7.0 · Full version $3.33+",
    role: "Independent game design · Physics, destruction & fear systems",
    highlights: [
      "One button, one goal: eight powers that arrive by themselves, from a fist to your mother's slipper; nothing to explain",
      "Hundreds of boxes in flight at once and a heap of 333,333 that flows like sand; a radio with 3D sound and 142 original songs",
      "Low to Ultra graphics presets with an OpenGL fallback for older PCs; signed automatic updates from inside the game",
    ],
    ctaLabel: "Open on itch.io",
    purchase: {
      href: "https://memode.itch.io/whats-in-the-box",
      label: "Get the full version ($3.33+)",
      store: "itch.io",
    },
    downloadStatus:
      "Full version · Windows · $3.33 or more: 333,333 boxes, eight powers, every find and scare, the 128-billion-dollar box and all 142 songs.",
    tags: ["Comedy", "Physics", "Indie game"],
    images: [
      { caption: "The last power: you, your mother's slipper and a mountain of boxes" },
      { caption: "The radio has died and the fear is on your arm: left click to shake it off" },
      { caption: "The 128 billion dollars are found: a sea of money rises over the boxes" },
    ],
  },
  "trophe-as-cat": {
    title: "Trophe As Cat",
    hook: "One cat. One city. Total chaos. You are the cat that cannot die, in a city where everything breaks.",
    description:
      "A 3D chaos sandbox where you play Trophe, an immortal cat loose in a whole city. You start in Kediköy, the old harbour quarter of the fictional Mırmara, about 4 x 5 km. Buildings come down piece by piece with realistic physics, glass shatters and the debris stays where it lands; people scream, run, fight back and call the police. Rob shops, steal cars, dig real holes and bury things. There are 8 optional jobs and 3 heists, and a full Chaos Meter starts the 90-second Last Stand. Kediköy Radyo plays 142 original Turkish songs. On itch.io the full game for Windows is $3.33 or more; development ended in December 2026.",
    platform: "Windows (itch.io) · Single player",
    status: "Development ended · v0.16.0 · Full version $3.33+",
    role: "Independent game design · Destruction, physics & chaos systems",
    highlights: [
      "Buildings that collapse with realistic physics, ragdolls and dismemberment; police pursuit that escalates to tanks",
      "Optional jobs and heists, a graded Last Stand finale, unlockable cats and radios you can carry",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/trophe-as-cat", label: "Get the full version ($3.33+)", store: "itch.io" },
    downloadStatus:
      "Full version · Windows · $3.33 or more: the whole city, five stars and the tank, jobs and heists, the Last Stand, every cat and the whole radio.",
    tags: ["Sandbox", "Destruction", "Indie game"],
    images: [
      { caption: "Chaos in Kediköy: whatever breaks stays where it lands" },
      { caption: "A scene from an earlier version: Experiment 47" },
      { caption: "A building coming down piece by piece" },
    ],
  },
  merbut: {
    title: "Merbut",
    hook: "Two heroes, ten realms, and a singular destiny leading to Aku.",
    description:
      "Local two-player 2.5D action game where Hazrat Ali and Samurai Jack are controlled on the same keyboard or with two gamepads. Ten realms each with its own mechanic, Aku's Shadow, and a three-phase Aku boss; original album-cover-style artwork and dynamic combat music. On itch.io for Windows: the full game for $3.33 or more, updating itself from inside the game. An unofficial, independent fan game.",
    platform: "Windows (itch.io) · Local two-player",
    status: "Released · v3.3.0 · Full version $3.33+",
    role: "Independent game design · Combat, progression & boss systems",
    highlights: [
      "Ten realms, ten mechanics; four difficulty tiers, 19 achievements, and save-state continuation",
      "Three-hit combo chains, Twin Strike, projectile deflection, and a time-portal finale",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/merbut", label: "Get the full version ($3.33+)", store: "itch.io" },
    downloadStatus:
      "Full version · Windows · $3.33 or more: all ten realms, the Aku's Shadow and Aku boss fights, four difficulties, 19 achievements and chapter select.",
    tags: ["Action", "Co-op", "Indie game"],
    images: [
      { caption: "Main menu: hero and Aku's legion face to face" },
      { caption: "Each realm opens like an album track card" },
      { caption: "Combat in Aku Metropolis and Jack's shield" },
    ],
  },
  wheatever: {
    title: "Wheatever",
    hook: "A wheat depot that is full on paper. You dig, foam fills the hole, and the guard asks what you think you are doing.",
    description:
      "A short, simple co-op heist comedy for one to three players. There is one job: move the wheat in the depot to your own. Load empty sacks and foam onto the truck, take the two-kilometre road through the town, past the lake and the sunflowers, dig with a shovel and plug the hole with foam before a guard sees it. Carry the full sacks to the truck, put back whatever falls off on the way, drive home, unload them one by one and go again. No money, no shop, no night counter: day and night run on their own and you can rob the place at any hour. When a guard comes, pull a sack over your head and keep still: he wonders, and leaves. A guard who gets close shocks you with a stun baton and ties your hands: sidestep, jump or slide away, or let a friend untie you. You jump onto the back of the truck, and the load has real weight: take a bend too fast and it spills. The friend in the back feels the bends, the boards and the wind. A guard on a moped chases the loaded truck home, and a friend in a sack can be carried, thrown and loaded like any other. Easy, Normal and Hard change how many guards there are and how sharp they get. When the depot is empty the scandal makes the paper: who carried how many sacks and who got caught how often. Play online with a room code and voice chat, or alone; one job takes about an hour. In Turkish and English. The people, institutions and events in the game are fictional. On itch.io for Windows: the full game at $3.33 or more.",
    platform: "Windows PC · Online 1–3 players · Single player",
    status: "Released · v0.10.0 · Full version $3.33+",
    role: "Independent game design · Physical carrying, guard AI & networking",
    highlights: [
      "One loop with nothing to explain: load, drive, dig, plug it with foam, drive back, unload",
      "Slapstick with physics: throw a sack or a friend, swing the shovel, brake and let the guard on the moped meet the tailgate",
      "Guards who search around open holes, carry torches at night and swing stun batons; a friend opens your cuffs, and the paper prints photos of your funniest moments",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/wheatever", label: "Get the full version ($3.33+)", store: "itch.io" },
    tags: ["Co-op", "Heist", "Comedy"],
    images: [
      { caption: "The guard's stun baton: the thief is zapped, the shovel is in the air" },
      { caption: "The guard on a moped hooks sacks off the back of the loaded truck" },
      { caption: "The way home between the sunflowers: fourteen sacks on the back, room for twenty" },
      { caption: "The depot is empty: the local paper, with a real photo and the crew's scores" },
    ],
  },
  parking: {
    hook: "Park on a moving trailer, get catapulted off, park again. The rest is chaos.",
    description:
      "An online parking derby born from the real \"King of the Hill Trailer Race\" at American short tracks. Each round one player drives the hauler while the rest climb the ramp and try to stay on the moving trailer's deck until the lock fills. A park scores, then the catapult under the deck throws the car into the sky and its driver tries again; the most parks in two minutes takes the round, and parks in the last 20 seconds count double. The hauler can pull the catapult's lever by hand, and a turbo that fills by sliding, flying and hitting helps you catch the trailer or ram a door. Alone, or when a room has empty places, computer rivals chase, ram and park. Real 3D car models, tyre physics on every wheel (wheelspin, lock-ups, drifts; switchable ABS, traction and stability control), damage that changes how the car drives (crumpled bodywork, a weakening engine, failing suspension, wheels that come off), a cockpit with live mirrors, proximity voice chat that comes from the talker's car, and KORNA FM with 142 songs, playing from a boombox in the garage and on every track that gets louder as you get close. Every day everyone plays the same event in the same car on its own world board (Today's Challenge). 2–16 players meet online with a six-character room code; the full version on itch.io for Windows ($3.33 or more) gets signed (RSA) updates inside the game.",
    role: "Independent game design · Vehicle physics, damage and online networking",
    highlights: [
      "Tyre physics on every wheel, damage that changes the driving, a cockpit with live mirrors, photographed skies, and Blender-made grandstands and light towers at 7 venues (OVALanche, Figure H8, RUST IN PEACE, DOCK AND ROLL harbour, snowy SNOW WAY OUT, ROCK BOTTOM quarry, BOWLDOZER)",
      "2–16 player online rooms with no port forwarding, voice chat that comes from the talker's car and stays light even with 16 players, signed automatic patches",
      "Bodywork that crumples where it is hit and parts that tear off, the LAST MAN RUSTING derby mode, SCRAPPY HOUR and CRASH COURSE events, computer rivals, a 6-cup career with a boss in every cup, world leaderboards and a fresh Today's Challenge every day; every car is open from the start",
    ],
    platform: "Windows (itch.io) · Online 2–16 players",
    status: "Live · v0.27 · Full version $3.33+",
    images: [
      { caption: "OVALanche Speedway: the moving ramp trailer and the derby track" },
      { caption: "Figure H8 Fairgrounds: a sunset dirt track and cross-traffic chaos" },
      { caption: "The driver's cockpit with live rear-view and side mirrors" },
      { caption: "The 3D garage, 11 cars and KORNA FM's 142 songs" },
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/parking", label: "Get the full version ($3.33+)", store: "itch.io" },
    downloadStatus:
      "Full version · Windows · $3.33 or more: all seven venues, three modes, computer rivals, 2–16 player rooms, a 6-cup career, Today's Challenge, every car and all 142 KORNA FM songs.",
  },
  stresst: {
    title: "sTressT",
    hook: "You have 3 minutes: wreck an office, a supermarket and a hotel with real physics, and beat your record.",
    description:
      "A first-person stress-relief destruction game. You have three minutes, a bat and a place full of things (an office, a supermarket, a hotel): smash, throw, blow up. Things come apart for real: fracture physics, dents, dust, glass and splinters. The adults inside panic, flee and hide; in the later rooms security fights back. The combo grows while you keep breaking; your points open new rooms, and every room gives a new tool. Type what you are angry at, it hangs on things in the room, break it; or turn the clock off and play No Clock. Adults only; blood setting Full / Reduced / Off. It needs an NVIDIA or AMD graphics card; it was not tested on Intel graphics. For Windows on itch.io, $3.33 or more.",
    platform: "Windows (itch.io) · Keyboard and mouse",
    status: "Live · v3.2.0 · Full version $3.33+",
    role: "Independent game design · Jolt physics & fracture systems · Godot 4.7.2 Forward+ programming",
    highlights: [
      "Three places (Office, Supermarket, Hotel), eighteen rooms; rooms open with the points you earn by breaking",
      "A three-minute shift, one score, one record; a frenzy at ×5, the boss in the red suit, a daily shift, and No Clock",
      "Real fracture: from the fridge to the sofa, from the clocks to the paintings, everything breaks; pre-computed breaking, dents, dust, glass and splinters, on Jolt physics",
    ],
    ctaLabel: "Open on itch.io",
    purchase: { href: "https://memode.itch.io/haluk", label: "Get the full version ($3.33+)", store: "itch.io" },
    tags: ["Destruction", "First-person", "Physics"],
    images: [
      { caption: "A baseball bat in the office: desk, lamp and monitor in the air" },
      { caption: "People panic and run; the screen turns red" },
      { caption: "A broken monitor and a scattered desk: everything you break is points" },
      { caption: "A glass partition shattered" },
    ],
  },
  strolly: {
    title: "STROLLY",
    hook: "Scroll and time flows, look around and meaning shifts: nine short stories you can turn 360° inside.",
    description:
      "Nine cinematic, scroll-driven interactive short stories: LIVING, BEYOND, ONE FOOT, RAGE EXPERIENCE SIMULATION, OBSESSION, PARALLEL-CORPSE, RECURRENCE, BRAIN-STEM, and STATE—all adapted from the author's original texts. Scrolling is time; drag to look 360° around the scene, where certain details exist only behind you. At times the reader questions a machine or makes a choice that alters subsequent lines, staging, and sound. Characters, screens, and all audio are generated procedurally in code; models, textures, and lighting are CC0 scans (Poly Haven). In Turkish and English.",
    platform: "Web · Desktop and mobile",
    status: "Live",
    role: "Independent narrative game · Writing & staging · 3D client & procedural audio",
    highlights: [
      "Nine stories, each bound line-by-line to a 3D stage; branching choices, journal, discoveries, and chapter saves",
      "Real CC0 scanned models and surfaces, procedurally generated characters and spatial audio; frame-verified sync",
      "Turkish and English; accessibility settings and a WebGL-free reading mode",
    ],
    ctaLabel: "Read the stories",
    tags: ["Narrative", "3D", "Interactive"],
    images: [
      { caption: "RECURRENCE: a room whose walls open into a forest; a real 360° photograph on the screen walls" },
      { caption: "BEYOND: a ship bound for the galactic centre, Earth shrinking behind it" },
      { caption: "PARALLEL-CORPSE: a swing set up on the edge of a cliff" },
      { caption: "STATE: asking the machine that knows the state of everything about a single electron" },
      { caption: "LIVING: a kid in an internet café whose time is about to run out" },
      { caption: "ONE FOOT: punishment by the bin corner; the whole class looking at Eren" },
      { caption: "OBSESSION: a shadow cast on the wall through a half-open door" },
      { caption: "Selection screen of the nine stories" },
    ],
  },
  "dream-of-the-photo": {
    title: "The Dream of the Photo",
    hook: "The dream of a photograph turns hair white; the dream of a photograph, every evening, half.",
    description:
      "One evening at half past six you leave the dinner table, go out into the street and photograph the house. The photograph is the narrator: while its image comes up in your hand it dreams the thirty-three years in which you never go back in; seven evenings, a minute for every year. Each evening is a run of short scenes, each built on a common fear, and it breaks off in the middle of the motto, a little later every time: you are back in the street, your hair a little whiter, the window of the house a little emptier. A 33-minute cinematic nightmare, narrated and subtitled in Turkish and English; it plays by itself, and scrolling hurries it.",
    platform: "Web · Desktop and mobile",
    status: "Live",
    role: "Independent short-film experience · Script, editing and staging · 3D client, sound and score",
    highlights: [
      "A story the photograph tells: more than 160 lines in three voices (the narrator, the mother in the house, the people of the dream), synthetic speech made locally in two languages with every take checked by speech recognition; subtitles follow the voice",
      "Cut like a short film: 39 scenes cut like shots, entered late and left early; every evening breaks off in the middle of the motto, and the lullaby gets a bar further each evening and is played whole only at the last table",
      "Real-time three.js: scenes compiled ahead and built under the cut to black; a warp that bends all of space, individually licence-checked 3D assets and a sound design of more than 600 real recordings, levelled room by room",
    ],
    ctaLabel: "Enter the nightmare",
    tags: ["Horror", "Experimental", "Surreal"],
    images: [
      { caption: "The title, and the motto that breaks off every evening" },
      { caption: "Coming home unseen: the first warm light of the film, before your place at the table is cleared" },
      { caption: "The barber: a headless man in the mirror cuts your hair white" },
      { caption: "The cellar: a hand with a ring sets your plate aside, every evening" },
      { caption: "The family portrait: years pass with every flash, your place stays empty" },
      { caption: "The plane: your kitchen window flies alongside the wing" },
      { caption: "The lift: the doors open on a wall holding a photo of the crowd you stand in" },
      { caption: "The dentist, from inside your own mouth" },
      { caption: "The flood: dinner below the waterline" },
      { caption: "Holes: a man whose face opens into holes" },
      { caption: "The oil sea, the half sun and a duck the size of a house" },
      { caption: "Thirty-three years later: the white-haired man still standing in the street" },
    ],
  },
  remember: {
    title: "Remember You Must Die",
    hook: "Dare to walk inside a world that reminds you of mortality.",
    description:
      "Experimental web experience transforming SUICIDE SILENCE's 'You Must Die' into a single interactive 3D memento mori stage. Explore the Ouroboros, skull, DNA helix, hourglass, and galaxy through music and dynamic lighting.",
    platform: "Web · Desktop-first",
    status: "Live · Experimental",
    role: "Independent concept · 3D experience & UI design · Frontend",
    highlights: [
      "Cinematic camera, OrbitControls, and per-object/global lighting controls",
      "Bilingual TR/EN content, synchronized music & lyrics interface, and draggable windows",
    ],
    ctaLabel: "Enter experience",
    tags: ["3D", "Music", "WebGL"],
    images: [
      { caption: "Ouroboros and skull stage with interactive lighting controls" },
    ],
  },
  desain: {
    title: "desAIn",
    hook: "Enter your room dimensions; turn them into a 3D interior layout in a few taps.",
    description:
      "Desktop-focused low-poly 3D interior editor where users define exact room geometry and real-world dimensions, then drag and place parametric furniture pieces.",
    platform: "Web · Desktop",
    status: "Live MVP",
    role: "Product framing & UI/UX · 3D editor experience · Technical development",
    highlights: [
      "Rectangular, square, L-shaped, and custom room footprints; parametric furniture inventory",
      "Collision and clearance validation, randomized layouts, and account-based project saving",
    ],
    ctaLabel: "Open editor",
    tags: ["3D Editor", "Interior", "Web"],
    images: [
      { caption: "3D editor viewport and room configuration panel" },
      { caption: "Living room layout" },
      { caption: "Bedroom layout" },
      { caption: "L-shaped room configuration" },
    ],
  },
  audioroom: {
    title: "AudioRoom",
    hook: "Don't just listen to an album; walk inside its world.",
    description:
      "A library of music experiences transforming albums and singles into walkable, playable 3D worlds. On itch.io for Windows: the full version with every world and a music video for every song is $3.33 or more. An independent fan project with no official affiliation to the artists.",
    platform: "Windows (itch.io) · 3D album worlds",
    status: "Completed · Full version $3.33+",
    role: "Concept & experience design · Product/UI-UX · Creative frontend engineering",
    highlights: [
      "Four playable 3D music worlds for Hayko Cepkin, Henry the Lee, and Redd",
      "Full version on itch.io, with signed automatic updates",
    ],
    ctaLabel: "Open on itch.io",
    tags: ["3D", "Audio", "WebGL"],
    images: [
      { caption: "Redd — Mükemmel Boşluk world" },
      { caption: "Hayko Cepkin — Beni Büyüten Şarkılar world" },
      { caption: "Klostrofobik Kaplumbağa world" },
      { caption: "Quantum Entanglement world" },
    ],
  },
  atkafasi: {
    title: "AtKafası Fanzin",
    hook: "Print and digital culture zine where independent ideas, illustrations, and street culture collide.",
    description:
      "Two-issue independent publication series I created end-to-end—from articles and visual identity to an 18-piece sticker series and page layouts. Available in print and digital formats via Shopier and Gumroad.",
    platform: "Independent publication · Digital & print distribution",
    status: "2 issues published · On Sale",
    role: "Content & writing · Editorial & visual identity · Page layout · Publishing",
    highlights: [
      "Print and digital distribution with supporter flow across Shopier and Gumroad",
    ],
    ctaLabel: "Buy on Shopier",
    secondaryLabel: "Explore on Gumroad",
    tags: ["Editorial", "Zine", "Print"],
    images: [
      { caption: "Issue 1 cover" },
      { caption: "Issue 2 cover" },
      { caption: "Gumroad digital storefront" },
    ],
  },
  "atkafasi-stickers": {
    title: "AtKafası Sticker Series",
    hook: "18 stickers for Issue 1 of AtKafası Zine: the zine's horse mascot, characters, and slogans.",
    description:
      "Prepared in Canva, every sticker in this 18-piece series shares the signature @atkafasifanzin circular frame, combining the horse motif, characters, and sharp slogans. One illustration in the set is by Derin Su (@theoryofapen).",
    platform: "Circular sticker set",
    status: "Completed",
    role: "Sticker design · Visual language · Typography",
    highlights: [
      "“Issue 1 is out.” launch sticker with a QR code linking to the zine's Linktree",
      "Stickers titled Sisyphus, On Ash, Homunculus, Were-Man, Bet-Men, Call to Reality, and Ampulistan 4891",
    ],
    ctaLabel: "Explore stickers on Canva",
    tags: ["Canva", "AtKafası"],
    images: [
      { caption: "Six stickers from the series" },
      { caption: "All 18 stickers in the collection" },
      { caption: "“Issue 1 is out.”" },
      { caption: "“Just horsing around…”" },
      { caption: "Sisyphus" },
      { caption: "Ampulistan 4891" },
      { caption: "“Don't think. Don't feel. Just consume.”" },
    ],
  },
  "quantum-entanglement": {
    title: "Quantum Entanglement",
    hook: "What Einstein called 'spooky action at a distance': do entangled particles really influence each other instantaneously?",
    description:
      "Physics research paper examining quantum entanglement, Bell's inequality, and the local hidden-variables debate through the lens of the 2022 Nobel Prize in Physics experiments—tracing the path from the EPR paradox to Alain Aspect's tests.",
    platform: "PDF · Independent research paper",
    status: "Completed",
    role: "Research · Academic writing",
    highlights: [
      "Bell inequality tests and the experimental bounds of local hidden-variable theories",
      "Chronological narrative from the EPR paradox to the 2022 Nobel Prize in Physics experiments",
    ],
    ctaLabel: "Read document",
    tags: ["Physics"],
    images: [
      { caption: "2022 Nobel Prize in Physics: Aspect, Clauser, and Zeilinger" },
      { caption: "Schrödinger's cat thought experiment" },
      { caption: "The historic debate between Einstein and Bohr" },
    ],
  },
  "general-relativity": {
    title: "General Relativity",
    hook: "How does gravity bend light? Observational evidence from Mercury's orbit to the Twin Quasar.",
    description:
      "Physics presentation bringing together the core principle of general relativity, the equivalence of gravity and acceleration, and real observational evidence of light bending (Mercury's perihelion precession and the Twin Quasar).",
    platform: "PowerPoint presentation",
    status: "Completed",
    role: "Research · Presentation design",
    highlights: [
      "Logical progression from the equivalence principle to gravitational light deflection",
      "Observational proofs including Mercury's orbital precession and the Twin Quasar",
    ],
    ctaLabel: "Read document",
    tags: ["Physics"],
    images: [
      { caption: "Starlight bending as it passes near the Sun" },
      { caption: "Spacetime curved by mass" },
      { caption: "Gravitational lensing and the Twin Quasar" },
    ],
  },
  "dyson-ring": {
    title: "Dyson Ring",
    hook: "Is it possible to build a giant energy ring around a star? Research proposal prepared for TÜBİTAK 2209-A.",
    description:
      "Formal research proposal prepared at Marmara University for the TÜBİTAK 2209-A Undergraduate Research Projects Support Program, evaluating the technical and economic feasibility of a Dyson ring through literature review, simulation, and prototyping.",
    platform: "Word document · Formal research proposal",
    status: "TÜBİTAK 2209-A application",
    role: "Researcher · Proposal author",
    highlights: [
      "Four work packages covering literature review, simulation modeling, and prototype production",
      "Advisor: Caner Değer · Marmara University",
    ],
    ctaLabel: "Read document",
    tags: ["Astrophysics"],
    images: [
      { caption: "TÜBİTAK 2209-A application form cover" },
      { caption: "Project aims and objectives" },
      { caption: "Risk management and research facilities tables" },
    ],
  },
  "jump-analysis": {
    title: "Jump Height Analysis",
    hook: "End-to-end machine learning study predicting vertical jump height from biomechanical data.",
    description:
      "End-to-end data analysis and machine learning presentation spanning dataset curation, correlation heatmaps, feature engineering, and comparative evaluation of Gradient Boosting, Random Forest, and KNN models.",
    platform: "Canva presentation",
    status: "Completed",
    role: "Data analysis · Presentation design",
    highlights: [
      "Exploratory data analysis via correlation heatmap and feature engineering",
      "Comparative evaluation of Gradient Boosting, Random Forest, and KNN models",
    ],
    ctaLabel: "Open presentation on Canva",
    tags: ["Machine learning"],
    images: [
      { caption: "Presentation overview" },
      { caption: "Correlation heatmap" },
      { caption: "Feature engineering breakdown" },
    ],
  },
  "damped-oscillator": {
    title: "Damped Harmonic Oscillator",
    hook: "How does a spring's oscillation decay? Numerical solution in Python, energy plots, and interactive simulation.",
    description:
      "Numerical study solving the equation of motion of a forced damped harmonic oscillator using Euler's method in Python, comparing the effects of mass, damping coefficient, spring constant, driving force, and initial conditions on position, velocity, phase space, and energy. Prepared with a four-person team for Marmara University's COMP2083 Scientific Programming course and summarized in a scientific poster.",
    platform: "Python · Google Colab · Scientific poster",
    status: "Completed · Course project",
    role: "Team of four · Numerical modeling, simulation & analysis",
    highlights: [
      "Step-by-step numerical solution of the equation of motion via Euler's method (dt = 0.01 s)",
      "Comparison table summarizing the effect of seven parameters on position, velocity, and energy",
    ],
    ctaLabel: "Open code in Colab",
    secondaryLabel: "Inspect poster",
    tags: ["Python", "Numerical methods"],
    images: [
      { caption: "Animation frame: position, velocity, phase diagram, and energy" },
      { caption: "COMP2083 scientific poster" },
      { caption: "Total energy across different spring constants and masses" },
      { caption: "Forced spring simulation across varying initial positions" },
      { caption: "Parameter interaction comparison table" },
    ],
  },
  "kepce-operatoru": {
    title: "Excavator Arm Scale Model",
    hook: "An excavator arm made of popsicle sticks: four servos, four potentiometers, four independent axes.",
    description:
      "Scale model built with an Arduino Uno as a high-school senior physics project, simulating the motion axes of a real excavator. The boom and chassis were constructed from wooden popsicle sticks; 4 servo motors wired to 4 potentiometers independently drive base rotation, boom, dipper, and bucket axes, while a Nokia 5110 LCD displays live telemetry.",
    platform: "Arduino Uno · Physical scale model",
    status: "Completed",
    role: "Electronics design · Arduino programming · Physical model building",
    highlights: [
      "4-axis excavator arm independently controlled via 4 servo motors and 4 potentiometers",
      "Popsicle-stick chassis and real-time status feedback on a Nokia 5110 LCD screen",
    ],
    tags: ["Electronics"],
    images: [
      { caption: "Scale model, Nokia 5110 LCD screen, and potentiometer control panel" },
    ],
  },
  "uniforumhub-flyer": {
    title: "UniForumHub Brochure",
    hook: "Brochure for a university forum where students share everything from lecture notes to second-hand gear.",
    description:
      "Canva brochure design introducing the UniForumHub university forum concept—bringing together lecture note sharing, event ideas, book/film/music discussions, roommate search, and second-hand listings, with featured posts cross-published in AtKafası Zine.",
    platform: "Canva brochure design",
    status: "Design completed",
    role: "Visual design · Concept",
    highlights: [
      "All-in-one campus forum concept uniting lecture notes, events, second-hand listings, and discussions",
      "Cross-promotion with AtKafası Zine",
    ],
    ctaLabel: "Explore on Canva",
    tags: ["Canva"],
    images: [
      { caption: "Brochure cover" },
      { caption: "QR codes and forum overview" },
      { caption: "AtKafası Zine cross-promotion page" },
    ],
  },
  "sorita-promo": {
    title: "SoRita Promo Video",
    hook: "Promotional motion design communicating SoRita's 'follow friends, see the places they save' promise.",
    description:
      "Short promotional video template designed in Canva to announce the social map experience of the SoRita mobile application.",
    platform: "Canva video template",
    status: "Completed",
    role: "Visual design",
    highlights: [
      "Promotional narrative highlighting SoRita's venue saving and friend-following features",
      "Visuals backed by real SoRita mobile app screens",
    ],
    ctaLabel: "Explore on Canva",
    tags: ["Canva", "SoRita"],
    images: [
      { caption: "Key frame of the promotional video" },
    ],
  },
  "universe-poster": {
    title: "UniVerse Investor Deck",
    hook: "28-page startup pitch deck for UniVerse: problem, solution, competitor analysis, and business model.",
    description:
      "28-page Canva startup presentation prepared under the 'Mobile Apps by MeMoDe' banner, covering UniVerse's student/club problem space, solution, real app screenshots, competitor analysis (UniClubs, Kampüslü), and business model—presented alongside SoRita and WMatch.",
    platform: "Canva presentation · 28 pages",
    status: "Completed",
    role: "Visual design · Pitch content",
    highlights: [
      "Real application screenshots showcasing clubs, events, and social follow flows",
      "Full deck including competitor analysis (UniClubs, Kampüslü) and business model slides",
    ],
    ctaLabel: "Open deck on Canva",
    tags: ["Canva", "UniVerse"],
    images: [
      { caption: "Cover: Mobile Apps by MeMoDe" },
      { caption: "Student and club problem statements" },
      { caption: "Competitor analysis" },
    ],
  },
  "audio-room-poster": {
    title: "AudioRoom Promo Poster",
    hook: "Poster explaining AudioRoom's 'Mükemmel Boşluk' world with control schemes and QR codes.",
    description:
      "Canva poster introducing AudioRoom's 3D world for Redd's 'Mükemmel Boşluk' album with keyboard controls, minimap, and player UI, while listing live and upcoming worlds (Hayko Cepkin, Pink Floyd, Quantum Entanglement).",
    platform: "Canva promotional poster",
    status: "Completed",
    role: "Visual design",
    highlights: [
      "Single-frame layout summarizing keyboard controls, map, and audio player UI",
      "Showcase of live and upcoming AudioRoom 3D worlds",
    ],
    ctaLabel: "Explore on Canva",
    tags: ["Canva", "AudioRoom"],
    images: [
      { caption: "Poster with controls and QR codes" },
      { caption: "Live and upcoming 3D worlds" },
    ],
  },
  "card-race": {
    title: "Card Race Game",
    hook: "Four aces, four lanes, and a race that shifts with every drawn card.",
    description:
      "Playing-card race game where four aces compete along eight-step suit lanes. Each drawn card advances its matching suit; whenever all aces pass a checkpoint, a penalty card flips and pushes its suit backward.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Game mechanics · Python prototype · Browser adaptation",
    highlights: [
      "Probability loop driven by four independent lanes and eight checkpoint penalty cards",
      "Responsive, touch-friendly game where the leading ace wins if the deck runs out",
    ],
    ctaLabel: "Play game",
    tags: ["Cards", "Casual"],
    images: [
      { caption: "Ace Race: suit lanes and card deck" },
    ],
  },
  battleship: {
    title: "Battleship",
    hook: "Replay classic naval warfare with music, sound effects, and drag-and-drop fleet placement.",
    description:
      "Seven-ship 10×10 Battleship game. Players drag, rotate, or randomly place their fleet before taking turns firing against a computer opponent.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Game development · UI & interaction design · Web adaptation",
    highlights: [
      "Long-press and double-tap ship rotation on touchscreens",
      "Hit accuracy statistics and independent music & SFX controls",
    ],
    ctaLabel: "Play game",
    tags: ["Strategy", "Grid"],
    images: [
      { caption: "Fleet placement and radar grid" },
    ],
  },
  "old-maid": {
    title: "Old Maid (Papaz Kaçtı)",
    hook: "Draw a hidden card from the hand on your right; don't be left holding the unmatched King.",
    description:
      "Four-player card game played with one human and three computer opponents. Matching pairs are discarded, and the last player left holding the lone King loses.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Game logic · Object-oriented Python · Web adaptation",
    highlights: [
      "Reshuffled hands each round and discarded pairs tracked live on the table",
      "Two-second card reveal pacing designed for both desktop and mobile play",
    ],
    ctaLabel: "Play game",
    tags: ["Cards", "Classic"],
    images: [
      { caption: "Four-player card table" },
    ],
  },
  tictactoe: {
    title: "Tic Tac Toe",
    hook: "Pick your board size; win the rivalry from three-in-a-row up to five-in-a-row.",
    description:
      "Expanded Tic Tac Toe game where two players on the same device compete across 3×3, 4×4, 5×5, or 6×6 boards.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Game logic · Python/NumPy prototype · Web interface",
    highlights: [
      "Three-, four-, or five-in-a-row win conditions scaled to board size",
      "Winning line highlight and session X/O/draw scoreboard",
    ],
    ctaLabel: "Play game",
    tags: ["Classic", "Grid"],
    images: [
      { caption: "Board size selection and game grid" },
    ],
  },
  "son-40-saniye": {
    title: "Son 40 Saniye",
    hook: "You're doomed to die; you have 40 seconds to purge 33 search history entries and save your reputation.",
    description:
      "Dark-comedy reputation game built around managing 33 browser search records in 40 seconds after a traffic accident. Keeping innocent searches and deleting incriminating ones determines your final reputation score from 0 to 1000.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Concept & game design · Product/UI-UX · Frontend & API engineering",
    highlights: [
      "Community-contributed search pool, global leaderboard, and 20 reputation titles",
      "Moderation/score management, IP/device rate-limiting, and audit logs",
    ],
    ctaLabel: "Play game",
    tags: ["Dark Comedy", "Arcade"],
    images: [
      { caption: "Opening screen and browser search history records" },
    ],
  },
  asmaca: {
    title: "Asmaca (Hangman)",
    hook: "Knowledge decides fate; every answer you give changes the verdict on stage.",
    description:
      "Bilingual (Turkish & English) web game combining cited trivia questions with a cinematic 3D gallows stage.",
    platform: "Responsive web · Desktop and mobile",
    status: "Live",
    role: "Game & experience design · 3D frontend · UI/UX & content system",
    highlights: [
      "Classic, HANG, and RESCUE modes across three difficulty tiers",
      "Six characters; 99 questions per difficulty tier with clickable source citations",
    ],
    ctaLabel: "Play game",
    tags: ["3D", "Trivia", "Word game"],
    images: [
      { caption: "Cinematic 3D gallows stage" },
    ],
  },
  "monster-wrangler": {
    title: "Monster Wrangler",
    hook: "Catch the target color; hitting the wrong monster costs you a life.",
    description:
      "Arcade game where you catch moving monsters matching the target color in the center pen. Each correct catch scores points; each wrong collision costs a life.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Pygame development · Web adaptation · Responsive control design",
    highlights: [
      "Five lives, two starting warps, and one bonus warp earned per cleared round",
      "Growing monster swarms each round with touch-friendly controls",
    ],
    ctaLabel: "Play game",
    tags: ["Arcade", "2D Action"],
    images: [
      { caption: "Target color pen and moving monsters" },
    ],
  },
  "catch-the-clown": {
    title: "Catch the Clown",
    hook: "Every catch speeds the clown up; every miss costs a life.",
    description:
      "Reflex arcade game where every click on the bouncing clown increases both your score and its speed. Each miss costs one of five lives.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Pygame development · Browser adaptation · Touch interaction",
    highlights: [
      "Direction changes and accelerating speed on every hit",
      "Pointer/touch input with custom sound effects and background music",
    ],
    ctaLabel: "Play game",
    tags: ["Arcade", "Reflex"],
    images: [
      { caption: "Gameplay screen: score and remaining lives" },
    ],
  },
  snake: {
    title: "Snake",
    hook: "Every apple grows your tail; your own body makes the next turn harder.",
    description:
      "Web adaptation of the classic arcade game where you steer a growing snake to collect apples without hitting the walls or your own body.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Pygame development · Web adaptation · Mobile control design",
    highlights: [
      "Keyboard, on-screen D-pad, and swipe gesture controls",
      "Collision-safe apple spawning on empty cells and independent audio toggle",
    ],
    ctaLabel: "Play game",
    tags: ["Retro", "Arcade"],
    images: [
      { caption: "Gameplay grid and score" },
    ],
  },
  "burger-dog": {
    title: "Burger Dog",
    hook: "Burgers fall faster, the dog gets hungrier; every missed bite costs a life.",
    description:
      "Reflex arcade game where you steer a dog to catch falling burgers. Every catch boosts burger fall speed and score; each missed burger costs a life.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Pygame development · Responsive web adaptation · Control design",
    highlights: [
      "Three lives and a regenerating sprint boost meter",
      "Dynamic scoring scaled by fall speed and catch distance",
    ],
    ctaLabel: "Play game",
    tags: ["2D", "Casual"],
    images: [
      { caption: "Gameplay screen: score, lives, and boost meter" },
    ],
  },
  "feed-the-dragon": {
    title: "Feed the Dragon",
    hook: "Every coin feeds the dragon, speeds up the stream, and tightens the next move.",
    description:
      "Arcade game where you steer a dragon vertically to catch incoming gold coins from the right. Every coin increases score and scroll speed; missed coins cost a life.",
    platform: "Responsive web · Desktop and mobile browser",
    status: "Live",
    role: "Pygame development · Web adaptation · Mobile interaction design",
    highlights: [
      "Five lives and a continuously accelerating arcade loop",
      "Keyboard, on-screen buttons, and touch-drag controls",
    ],
    ctaLabel: "Play game",
    tags: ["Arcade", "Action"],
    images: [
      { caption: "Gameplay screen: dragon and incoming gold coin" },
    ],
  },
};

/**
 * Returns the localized project object based on the requested locale.
 */
export function getLocalizedProject(project: Project, locale: "tr" | "en"): Project {
  if (locale === "tr") return project;
  const en = projectsEn[project.id];
  if (!en) return project;

  return {
    ...project,
    ...en,
    images: project.images.map((img, idx) => ({
      ...img,
      caption: en.images?.[idx]?.caption ?? img.caption,
    })),
  };
}

/**
 * Returns all projects localized to the given locale.
 */
export function getLocalizedProjects(projects: Project[], locale: "tr" | "en"): Project[] {
  if (locale === "tr") return projects;
  return projects.map((p) => getLocalizedProject(p, locale));
}
