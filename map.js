// EDIT THE MAP PAGE HERE

// The illustrated map at the top of the page.
const mapImage = "images/sophias-world-map.jpg";

// The postcards. Click one to zoom in, click again to flip it over.
//   symbol: the little picture on the front
//   color:  the background behind the symbol: shoreline, jardin, dance, coffee,
//           park, yogurt, burger, tap or school
//   photo:  the picture on the back (leave the line out if there isn't one)
//   focus:  which part of the photo to keep if it gets cropped, like "50% 20%"
//   zoom:   moves in closer on the focus point, like 1.4
//   turn:   straightens a sideways photo
//   message: the words on the back, under the photo
const postcards = [
  { place: "Shoreline", symbol: "☀", color: "shoreline",
    photo: "photos/shoreline.jpg", turn: 90,
    message: "For all the beautiful sunsets and good eats we had, and for many more to come!" },
  { place: "Jardin Drive", symbol: "⌂", color: "jardin",
    photo: "photos/jardin.jpg", focus: "50% 30%",
    message: "All the hangouts we had, the movie nights, the stargazing, the crafting, and all the baking." },
  { place: "WVDC", symbol: "✧", color: "dance",
    photo: "photos/WVDC.jpg", focus: "50% 55%",
    message: "Long nights spent dancing, practicing your solo, teaching minis, talking with Stella and Veera, and being bombarded by Jazz, Duru, and Ida." },
  { place: "Starbucks", symbol: "☕", color: "coffee",
    photo: "photos/starbucks.jpg",
    message: "All of your Frappuccinos over the years, all the times we came after school to study, and all the times you got breakfast here before school after climbing." },
  { place: "Cuesta Park", symbol: "❀", color: "park",
    photo: "photos/CuestaPark.jpg",
    message: "All of the Dance Spectrum kickoffs, and the times we hung out before hoco trying to do work." },
  { place: "Yogurtland", symbol: "♡", color: "yogurt",
    photo: "photos/Yougurtland.jpg",
    message: "The countless times you got a $13+ bowl, freshman to senior year. It was always a blast." },
  { place: "In n out", symbol: "🍟", color: "burger",
    photo: "photos/innout.jpg",
    message: "All of the milkshakes and fries we ordered after DS shows or football games." },
  { place: "Tap In", symbol: "✧", color: "tap",
    photo: "photos/tapin-web.jpg", focus: "50% 25%",
    message: "All of the Sundays you spent studying on the way there and tappin' your little heart out for hours." },
  { place: "MV High School", symbol: "✎", color: "school",
    photo: "photos/MVHS-1.jpg", focus: "100% 0%", zoom: 1.4,
    message: "Where we spent the majority of our year. All the fun times in dance and lunch, and the not-so-fun times in hard and annoying classes. Only a little bit to go!" }
];
