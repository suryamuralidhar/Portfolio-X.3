/* =========================================================
   RENDER GALLERY SETUP — EDIT THIS FILE ONLY
   Add one project object for each project you want displayed.
   Delete an object to remove that project. No blank cards are generated.

   For each project:
   1) Put its cover image in assets/images/R/Covers/<category>/
   2) Put renders in its folder as render-01.jpg, render-02.jpg, ...
      JPG, PNG and WEBP are supported. Number continuously from 01.
   3) Add/update the small project object below.

   The gallery automatically detects real images and stops at the first
   missing render number. You never enter projectCount or renderCount.
   ========================================================= */
window.SURYA_RENDER_PROJECTS = [
  {
    id: "residential-kitchen-dining",
    category: "interior", // use "interior" or "exterior"
    title: "Residential Kitchen & Dining",
    description: "Kitchen, island and dining-space visualizations",
    cover: "assets/images/R/Covers/Interior/residential-kitchen-dining.png",
    folder: "assets/images/R/Interior/residential-kitchen-dining"
  }

  // ADD A NEW PROJECT by copying this template, filling the details,
  // and placing its images in the matching folders:
  // ,{
  //   id: "modern-villa",
  //   category: "exterior",
  //   title: "Modern Villa",
  //   description: "Contemporary villa exterior",
  //   cover: "assets/images/R/Covers/Exterior/modern-villa.jpg",
  //   folder: "assets/images/R/Exterior/modern-villa"
  // }
];
