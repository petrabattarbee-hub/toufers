// EDIT THE MAP PAGE HERE

// The illustrated map at the top of the page.
const mapImage = "images/sophias-world-map.jpg";

// The postcards. Click one to zoom in, click again to flip it over.
//   symbol: the little picture on the front (or add  photo: "photos/your-file.jpg",
//           to show a photo on the front instead)
//   color:  the background behind the symbol: shoreline, jardin, dance, coffee,
//           park, yogurt, burger, tap or school
//   message: the words on the back
const postcards = [
  { place: "Shoreline", symbol: "☀", color: "shoreline",
    message: "For all the beautiful sunsets and good eats we had, and for many more to come!" },
  { place: "Jardin Drive", symbol: "⌂", color: "jardin",
    message: "All the hangouts we had, the movie nights, the stargazing, the crafting, and all the baking." },
  { place: "WVDC", symbol: "✧", color: "dance",
    message: "Long nights spent dancing, practicing your solo, teaching minis, talking with Stella and Veera, and being bombarded by Jazz, Duru, and Ida." },
  { place: "Starbucks", symbol: "☕", color: "coffee",
    message: "All of your Frappuccinos over the years, all the times we came after school to study, and all the times you got breakfast here before school after climbing." },
  { place: "Cuesta Park", symbol: "❀", color: "park",
    message: "All of the Dance Spectrum kickoffs, and the times we hung out before hoco trying to do work." },
  { place: "Yogurtland", symbol: "♡", color: "yogurt",
    message: "The countless times you got a $13+ bowl, freshman to senior year. It was always a blast." },
  { place: "In n out", symbol: "🍟", color: "burger",
    message: "All of the milkshakes and fries we ordered after DS shows or football games." },
  { place: "Tap In", symbol: "✧", color: "tap",
    message: "All of the Sundays you spent studying on the way there and tappin' your little heart out for hours." },
  { place: "MV High School", symbol: "✎", color: "school",
    message: "Where we spent the majority of our year. All the fun times in dance and lunch, and the not-so-fun times in hard and annoying classes. Only a little bit to go!" }
];

// The photo slideshow at the bottom. Add, remove or reorder file names.
const carouselPhotos = [
  "photos/memory-1.jpg",
  "photos/memory-2.jpg",
  "photos/memory-3.jpg",
  "photos/memory-4.jpg",
  "photos/memory-5.jpg",
  "photos/memory-6.jpg",
  "photos/memory-7.jpg",
  "photos/memory-8.jpg"
];
