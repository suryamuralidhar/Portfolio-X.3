/* ============================================================
   SURYA PORTFOLIO — MASTER CONFIGURATION (V4.0)
   Edit this file to update frequently changed content and visuals.
   Keep image paths relative to the website root.
   ============================================================ */
window.SURYA_CONFIG = {
  /* Change the site theme here only. No theme picker is shown to visitors. */
  activeTheme: "cosmic",
  personal: {
    name: "Suryamuralidhar A L",
    role: "Architect · Interior Designer · 3D Visualizer",
    location: "Namakkal, Tamil Nadu, India",
    copyright: "© Suryamuralidhar A L",
    availability: "Open to architecture, interior design and 3D visualization opportunities"
  },
  social: {
    phone: { label: "Call", href: "tel:+919894565903" },
    email: { label: "Gmail", href: "mailto:suryamuralidhar.offi@gmail.com" },
    instagram: { label: "Instagram", href: "https://www.instagram.com/", newTab: true },
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/suryamuralidhar", newTab: true }
  },
  images: {
    heroPortrait: "assets/images/01-portrait-of-suryamuralidhar-a-l.png",
    standingPortrait: "assets/images/suryamuralidhar-full-standing.png",
    contactIcons: { phone: "assets/images/logos/phone.jpg", email: "assets/images/logos/gmail.png", instagram: "assets/images/logos/instagram.jpg", linkedin: "assets/images/logos/linkedin.jpg" },
    hamRadio: "https://upload.wikimedia.org/wikipedia/commons/b/b6/VU3LWD.jpg",
    certifications: {
      coa: "", amateurRadio: "", udemy: "", linkedinDesign: "", linkedinSpeaking: "", coursera: ""
    }
  },
  imageDisplay: {
    /* Individual image sizing controls. Edit these values to resize each image group. */
    heroPortrait: { width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 22%" },
    standingPortrait: { width: "100%", maxWidth: "820px", height: "auto", maxHeight: "1100px", objectFit: "contain", objectPosition: "center top", mobile: { maxWidth: "100%", maxHeight: "760px" } },
    renderCards: { width: "100%", aspectRatio: "16 / 10", objectFit: "cover" },
    projectCovers: { width: "100%", aspectRatio: "16 / 10", objectFit: "cover" },
    projectGallery: { width: "100%", aspectRatio: "16 / 10", objectFit: "cover" },
    hobbyImages: { width: "100%", height: "auto", objectFit: "cover" },
    certificationLogos: { width: "68px", height: "68px", objectFit: "contain" },
    logos: {
      coa: { width: "76px", height: "76px", fit: "contain", padding: "4px" },
      governmentOfIndia: { width: "76px", height: "76px", fit: "contain", padding: "4px" },
      udemy: { width: "76px", height: "76px", fit: "contain", padding: "4px" },
      linkedin: { width: "72px", height: "72px", fit: "contain", padding: "4px" },
      coursera: { width: "72px", height: "72px", fit: "contain", padding: "4px" },
      phone: { width: "58px", height: "58px", fit: "contain", padding: "0" },
      gmail: { width: "58px", height: "58px", fit: "contain", padding: "0" },
      instagram: { width: "58px", height: "58px", fit: "contain", padding: "0" },
      contactLinkedin: { width: "58px", height: "58px", fit: "contain", padding: "0" }
    },
    journeyAvatar: { width: "78px", height: "78px", fit: "cover", borderWidth: "3px" },
    journeyAvatarImage: { width: "78px", height: "78px", fit: "cover" },
    contactCards: { width: "96px", height: "96px", radius: "25px", padding: "12px", iconGap: "26px" },
    certificationCard: { logoTile: "84px", gap: "20px", padding: "24px", radius: "16px", mobile: { logoTile: "58px", gap: "14px", padding: "17px" } }
  },
  /* GLOBAL VISUAL CONTROLS — change these instead of hunting through CSS. */
  effects: {
    cardShadow: 0.10, backdropBlur: 14, imageShadow: 0.18,
    hoverLift: 5, focusRingWidth: 2
  },
  appearance: {
    favicon: "assets/images/favicon.png",
    typography: { heading: "Playfair Display", body: "DM Sans", script: "Caveat", baseSize: "16px", bodyLineHeight: 1.6 },
    layout: { contentMaxWidth: "1440px", sectionGap: "clamp(4rem, 8vw, 8rem)", navHeight: "72px", cardRadius: "18px", buttonRadius: "999px" },
    backgrounds: { textureOpacity: 0.16, gridSize: "46px", pageGlowOpacity: 0.12 },
    animation: { enabled: true, revealDurationMs: 650, hoverDurationMs: 250, smoothScroll: true }
  },
  themes: {
    forest:{name:"Forest Ivory",bg:"#F3F0E8",bg2:"#D8CBB8",ink:"#292B28",muted:"#72543E",wine:"#465747",deep:"#344437",card:"#F3F0E8",line:"#D8CBB8",sand:"#A58A60",olive:"#858B70",forest:"#465747",walnut:"#72543E",bronze:"#A58A60"},
    sage:{name:"Sage Linen",bg:"#F1F2EA",bg2:"#D9DFD0",ink:"#2D352D",muted:"#687461",wine:"#657A62",deep:"#435644",card:"#F8F8F2",line:"#CDD5C5",sand:"#B29A6A",olive:"#A0AD91",forest:"#52684F",walnut:"#766B55",bronze:"#B29A6A"},
    coastal:{name:"Coastal Blue",bg:"#F0F4F4",bg2:"#D6E2E3",ink:"#26343A",muted:"#5D7378",wine:"#426D73",deep:"#294A50",card:"#F8FAF9",line:"#C7D7D9",sand:"#B89A70",olive:"#78979A",forest:"#426D73",walnut:"#6C7776",bronze:"#B89A70"},
    terracotta:{name:"Terracotta Warmth",bg:"#F7F0E8",bg2:"#E6D3C2",ink:"#352B27",muted:"#80604D",wine:"#A45F48",deep:"#754233",card:"#FBF7F1",line:"#E0C8B5",sand:"#C19A6A",olive:"#B27D65",forest:"#81513F",walnut:"#805B45",bronze:"#C19A6A"},
    slate:{name:"Lavender Slate",bg:"#F1F0F5",bg2:"#DAD8E4",ink:"#2E2D38",muted:"#696579",wine:"#66617F",deep:"#46445F",card:"#F9F8FC",line:"#D4D1E0",sand:"#B39A75",olive:"#9290A8",forest:"#5D5978",walnut:"#6C6576",bronze:"#B39A75"},
    blush:{name:"Blush Cocoa",bg:"#F6EFEC",bg2:"#E8D7D0",ink:"#352C2A",muted:"#80675E",wine:"#8B625E",deep:"#634744",card:"#FCF8F6",line:"#E3D0C8",sand:"#B89A76",olive:"#B18A80",forest:"#805A55",walnut:"#80675E",bronze:"#B89A76"},
    sunset:{name:"Sunset Pop",bg:"#FFF0E9",bg2:"#FFD1BE",ink:"#432B2A",muted:"#A35E55",wine:"#D45F50",deep:"#8E3F3C",card:"#FFF9F5",line:"#F0B9A8",sand:"#F2A65A",olive:"#D88770",forest:"#B84E48",walnut:"#87524B",bronze:"#E9A15C"},
    citrus:{name:"Playful Citrus",bg:"#F8F7D9",bg2:"#E8E9A9",ink:"#333A25",muted:"#68713C",wine:"#879B35",deep:"#52652B",card:"#FFFFEC",line:"#D8DD91",sand:"#D8A832",olive:"#A9B64E",forest:"#71852E",walnut:"#77713E",bronze:"#D8A832"},
    ocean:{name:"Ocean Dream",bg:"#E7F8F7",bg2:"#BDEAE5",ink:"#173B42",muted:"#477B80",wine:"#168C91",deep:"#155B68",card:"#F5FFFF",line:"#B4DEDA",sand:"#E1B76B",olive:"#64B7B0",forest:"#187C82",walnut:"#527B7C",bronze:"#D5A85E"},
    candy:{name:"Candy Pastel",bg:"#F8F0FF",bg2:"#E8D9F7",ink:"#3E304B",muted:"#80668E",wine:"#A77BC4",deep:"#6C4C87",card:"#FFFAFF",line:"#E1CDED",sand:"#E8A7A7",olive:"#B9A0D5",forest:"#8867A8",walnut:"#80658D",bronze:"#D9A2A2"},
    retro:{name:"Retro Studio",bg:"#F5EBD4",bg2:"#E4D19F",ink:"#35352D",muted:"#76664A",wine:"#397A78",deep:"#285B5B",card:"#FFF8E9",line:"#D9C38F",sand:"#C99B38",olive:"#8B9A65",forest:"#397A78",walnut:"#92594A",bronze:"#C99B38"},
    bubblegum:{name:"Bubblegum Blast",bg:"#FFF0F6",bg2:"#FFC6DF",ink:"#48253C",muted:"#9A557D",wine:"#E84D9B",deep:"#A92F72",card:"#FFF9FC",line:"#F5B6D5",sand:"#FFB547",olive:"#B85D9C",forest:"#D93E8A",walnut:"#87506E",bronze:"#FFB547"},
    electric:{name:"Electric Playground",bg:"#F0F5FF",bg2:"#C9D8FF",ink:"#1E2850",muted:"#5264A0",wine:"#5657E8",deep:"#3035A8",card:"#FBFCFF",line:"#B9C7F4",sand:"#FFB52E",olive:"#7B78EF",forest:"#4D51D5",walnut:"#5B578C",bronze:"#FFB52E"},
    watermelon:{name:"Watermelon Disco",bg:"#FFF3EF",bg2:"#FFD1C7",ink:"#3D3030",muted:"#8C5A59",wine:"#E84D68",deep:"#A92E4D",card:"#FFFAF7",line:"#F4B8B5",sand:"#8DCB69",olive:"#F18A91",forest:"#D94360",walnut:"#80545A",bronze:"#9BCB63"},
    tropical:{name:"Tropical Punch",bg:"#EEFFF5",bg2:"#BDEFD8",ink:"#1D3D35",muted:"#4D806F",wine:"#11A77C",deep:"#087A64",card:"#F8FFFB",line:"#B1E3CD",sand:"#FFB84D",olive:"#62C6A0",forest:"#159B78",walnut:"#55796A",bronze:"#F2A83B"},
    cosmic:{name:"Cosmic Confetti",bg:"#F5F0FF",bg2:"#D9C9FF",ink:"#30264B",muted:"#76629A",wine:"#8A55D7",deep:"#56319D",card:"#FCFAFF",line:"#D2C0F4",sand:"#F5B84B",olive:"#A58AE0",forest:"#7446C4",walnut:"#6E5C8A",bronze:"#F0B44B"},
    sherbet:{name:"Sherbet Arcade",bg:"#FFF0D9",bg2:"#FFD2A8",ink:"#3F2C48",muted:"#8C5B70",wine:"#F06B8B",deep:"#B73F75",card:"#FFFBF2",line:"#F5C39B",sand:"#F5C94C",olive:"#7BCDB2",forest:"#E95D83",walnut:"#80566D",bronze:"#F5C94C"},
    popart:{name:"Pop Art Party",bg:"#FFF9C9",bg2:"#FFE36E",ink:"#22234D",muted:"#595A88",wine:"#F0449A",deep:"#5937C9",card:"#FFFFFF",line:"#E8D45B",sand:"#FF8B32",olive:"#36BFC0",forest:"#E83F8E",walnut:"#4D4A80",bronze:"#FF9B32"},
    dragonfruit:{name:"Dragonfruit Splash",bg:"#FFEAF5",bg2:"#F7B9E0",ink:"#382044",muted:"#86517E",wine:"#D92E91",deep:"#812A9E",card:"#FFF8FC",line:"#E8A8D4",sand:"#FFB34F",olive:"#65C9AE",forest:"#C52D86",walnut:"#744A75",bronze:"#FFB34F"},
    lagoon:{name:"Lagoon Lemonade",bg:"#E4FFF8",bg2:"#A8EEE0",ink:"#173D46",muted:"#4B7D82",wine:"#00AFA4",deep:"#087C88",card:"#F8FFFC",line:"#A3E4D8",sand:"#F9D64A",olive:"#7BCB80",forest:"#009B92",walnut:"#4D777A",bronze:"#F3C943"},
    confetti:{name:"Confetti Carnival",bg:"#FFF1E8",bg2:"#FFC8BA",ink:"#3B2B46",muted:"#805D83",wine:"#FF5D75",deep:"#A73C9D",card:"#FFFCF8",line:"#F3B7C3",sand:"#FFC247",olive:"#5DC8C0",forest:"#E94F80",walnut:"#79547A",bronze:"#FFC247"}
  },
  certifications: [
    {id:"coa",title:"Architect",issuer:"Council of Architecture — India",issued:"Jun 2025",expires:"Dec 2027",credentialId:"",skills:["Architecture","Professional registration"],logo:"assets/images/logos/council-of-architecture.jpg",logoText:"COA"},
    {id:"amateurRadio",title:"Indian Amateur Radio Operator License",issuer:"Government of India",issued:"Sep 2025",expires:"Sep 2036",credentialId:"VU36VU",skills:["Disaster Communication Support","Emergency Communications"],logo:"assets/images/logos/government-of-india.png",logoText:"GOVT. OF INDIA",credentialLabel:"Licensed Amateur Radio Operator (Call sign: VU36VU)"},
    {id:"udemy",title:"Complete 3ds Max and Chaos Corona Course from Scratch",issuer:"Udemy",issued:"Apr 2025",expires:"No expiry",credentialId:"UC-cb21a315-e621-42a9-a0ef-17202243a3ff",skills:["3D Modeling","Autodesk 3ds Max","Chaos Corona"],logo:"assets/images/logos/udemy.png",logoText:"Udemy"},
    {id:"linkedinDesign",title:"Understanding the Architectural Design Process",issuer:"LinkedIn",issued:"Feb 2022",expires:"No expiry",credentialId:"",skills:["Presentation Skills","Architectural Design"],logo:"assets/images/logos/linkedin.jpg",logoText:"in"},
    {id:"linkedinSpeaking",title:"Speaking Confidently and Effectively",issuer:"LinkedIn",issued:"Feb 2022",expires:"No expiry",credentialId:"",skills:["Presentation Skills"],logo:"assets/images/logos/linkedin.jpg",logoText:"in"},
    {id:"coursera",title:"Making Architecture",issuer:"Coursera",issued:"Oct 2021",expires:"No expiry",credentialId:"U7UVCSL22S92",skills:["Conceptual Design","Architectural Design"],logo:"assets/images/logos/coursera.png",logoText:"coursera"}
  ],
  journey: {
    avatar: "assets/images/journey-avatar.png",
    avatarSize: 78,
    avatarTrailOffset: 42,
    /* Route geometry is centralised here so the fixed shape can be edited without hunting through SVG markup. */
    routePath: "M260 850 L260 760 C260 700 175 700 125 700 C55 700 55 590 125 590 L395 590 C465 590 465 480 395 480 L125 480 C55 480 55 370 125 370 L395 370 C465 370 465 260 395 260 L260 260 L260 45",
    scroll: { desktopHeight: "450svh", tabletHeight: "242svh", mobileHeight: "232svh", avatarTrailOffset: 42, wheelSensitivity: 1, touchSensitivity: 1, keyboardSensitivity: 1 },
    avatarOptions: { size: 78, ringWidth: 3, haloSize: 7, trailOffset: 42, scale: 1, imageFit: "cover" },
    confetti: { enabled: true, particles: 48, durationMs: 1750, spread: 112, particleMinSize: 4, particleMaxSize: 8, rotation: 300, sound: true, soundVolume: 0.16, soundFrequencies: [880, 1174.66, 1396.91], soundWave: "sine", soundNoteGap: 0.075, soundNoteDuration: 0.34, palette: ["#8A55D7", "#F5B84B", "#E85D9E", "#57BFA5", "#4C8ED9", "#F18B45"] },
    roadside: {
      grassLayer: true, grassWidth: 210, grassEdgeWidth: 194, grassDensity: "high", grassOpacity: 0.96, grassWindDuration: "3.4s", grassWindAngle: "7deg",
      sidewalkWidth: 170, sidewalkColorStart: "#F8F5ED", sidewalkColorMid: "#E9E4D9", sidewalkColorEnd: "#D7D0C4", sidewalkJointColor: "#BDB7AB", sidewalkJointOpacity: 0.46,
      curbWidth: 116, curbColor: "#77797d", asphaltWidth: 100, asphaltColorTop: "#55575B", asphaltColorMid: "#45474B", asphaltColorBottom: "#3D3F43", asphaltGrainOpacity: 0.68, centerLineColor: "#FFFFFF", centerLineWidth: 4.5, centerLineDash: "17 22", centerLineOpacity: 0.9,
      houseRoofColor: "#777b7c", houseWallColor: "#fffdf6", treeCanopyColor: "#4e8750", grassTextureOpacity: 0.42,
      pedestrianAnimation: true, pedestrianCount: 4, pedestrianScale: 1.6, pedestrianWalkDuration: "2.4s", pedestrianOpacity: 1,
      houseScale: 1, houseShadow: 0.2, houseYardScale: 1, streetFurniture: true, trees: true, flowerBeds: true,
      /* Keep all houses and trees outside the road's outer grass verge. */
      buildings: [{x:655,y:105,scale:.52},{x:655,y:300,scale:.52},{x:655,y:505,scale:.52},{x:655,y:710,scale:.52}],
      trees: [{x:755,y:205,scale:.42},{x:755,y:425,scale:.42},{x:755,y:640,scale:.42},{x:755,y:805,scale:.42}],
      pedestrians: [{x:60,y:625,scale:1.65,duration:"7s"},{x:470,y:535,scale:1.6,duration:"8.5s"},{x:60,y:410,scale:1.6,duration:"6.8s"},{x:470,y:300,scale:1.6,duration:"9s"}],
      mobile: {grassWidth:194,grassEdgeWidth:180,sidewalkWidth:150,curbWidth:104,asphaltWidth:88,pedestrianScale:1.1}
    },
    startLabel: "2019",
    milestones: [
      {year:"2019",period:"2019–2024",title:"Began Bachelor of Architecture",description:"Started Bachelor of Architecture studies.",kind:"education"},
      {year:"2023",period:"2023",title:"Architectural Intern",description:"The Inside Out Studio · HSR, Bangalore. Worked on residential projects, working drawings, electrical layouts, façade design and rendering.",kind:"internship"},
      {year:"2024",period:"2024",title:"Completed Bachelor of Architecture",description:"Graduated from Lovely Professional University, Punjab, India.",kind:"graduation"},
      {year:"2024",period:"2024–2025",title:"Freelance Interior Designer",description:"Produced interior visualizations for residential and commercial projects.",kind:"freelance"},
      {year:"2025",period:"2025–Present",title:"Hectare Engineering Consultants",subtitle:"Riyadh, Saudi Arabia",description:"Worked on luxury residential interior projects including majlis, living rooms and villa interiors. Responsible for concept visualization, 3D modelling and photorealistic rendering.",kind:"current"}
    ]
  },
  /* Cursor, navigation, sections and component controls. */
  cursor: { enabled: true, glowEnabled: true, glowSize: "420px", glowOpacity: 0.44, glowSoftness: 72, glowColor: "theme", blendMode: "normal", followSpeed: 0.16, hideOnTouch: true },
  navigation: { sticky: true, height: "72px", activeLinkColor: "theme", mobileBreakpoint: 640 },
  components: {
    cards: { radius: "18px", shadowOpacity: 0.10, hoverLift: "4px", borderOpacity: 0.18, blur: "14px" },
    buttons: { radius: "999px", hoverScale: 1.02, transition: "250ms" },
    sectionHeadings: { kickerTracking: "0.2em", underlineWidth: "64px" },
    contact: { cardWidth: "96px", cardHeight: "96px", iconGap: "26px", iconPadding: "12px" }
  },
  responsive: { tabletBreakpoint: 1000, mobileBreakpoint: 620, smallMobileBreakpoint: 380, reduceMotionRespect: true },
  /* PDF/flipbook tuning; the PDF itself is intentionally not bundled. */
  flipbook: { pdfPath: "./assets/Portfolio.pdf", maxTextureSize: 1600, minTextureSize: 512, pixelRatioCap: 1.15, rangeChunkSize: 524288, pdfRenderQuality: 0.84, webgl: true, webglShadow: false, soundEnable: false, textureLoadFallback: "blank", pageTurnDuration: 480, preloadPages: 4, preloadAhead: 2, preloadBehind: 1, showLoadingIndicator: true, loadingFadeMs: 160, cachePageTextures: true },

};
