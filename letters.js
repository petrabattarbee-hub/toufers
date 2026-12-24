// ADD OR EDIT LETTERS HERE
//
// Each letter is one { ... } block. To add a photo, put the picture in the
// "photos" folder and write its file name after photo:, like
//   photo: "photos/athena.jpg",
// If the picture gets cropped badly, add a line like  photoPosition: "top",
// (other choices: "center", "bottom", or "50% 20%" for fine-tuning).
// In a message or signature, \n starts a new line and \" is a quote mark.
// A letter with no photo yet shows a soft blue heart instead.

const letters = [
  {
    name: "Athena",
    photo: "photos/athena.jpg",
    photoPosition: "top",
    caption: "One of our favorite days",
    message: "Dear Sophia,\nHappy Holidays!! I hope (and know) you’re having a wonderful time. It is so wonderful to see you around this time of year because you temporarily get out of your seasonal depression to be extremely joyful. Your energy has been so infectious and wonderful and I am truly so happy to have you as a friend. We’re gonna have the best second semester Senior year ever.",
    signature: "All the love, Thena"
  },
  {
    name: "Rowan",
    photo: "photos/rowan.jpg",
    caption: "A day worth remembering",
    message: "Sophia is the sweetest, most thoughtful girl ever! She’ll never fail to make you smile and is always a good time to be around. She is one of the most amazing friends you’ll ever have and I love her so so much!!",
    signature: "Rowan ♡"
  },
  {
    name: "Elyse",
    photo: "photos/elyse.jpg",
    caption: "Together ♡",
    message: "what’s up sooooph. did you know that i love you and respect you so so so so much. you are so cool and talented and gorg (obvs) and funny and genuine and amazing. i’ve appreciated all our years of friendship so far and am sooooo happy that we get to spend our last year of high school together!! i know together we’ll have the best time with all our friends and can’t wait to make more viral reels. ok i love you lots and merry christmaaaaaas 😛😛",
    signature: "Elyse ♡"
  },
  {
    name: "Stella",
    photo: "photos/stella.jpg",
    caption: "A special memory",
    message: "Sophia,\nI hope you are having an absolute blast in your last year of high school! I don't know how I'm surviving without you and your bubbly and upbeat personality; you are always such a joy to be around! We have to hang out more during our school breaks so we can catch up. In the meantime, keep being your talented and beautiful self. Happy holidays! xoxoxooxoxox :D",
    signature: "Love ya!\nStella ⭐"
  },
  {
    name: "Petra",
    photo: "photos/petra.jpg",
    photoPosition: "top",
    caption: "A moment to remember",
    message: "TOUFERSSSSS\nIm so so sooo proud to call you my best friend. I love alll the times we can hangout sporadically. Im so sooo proud of you for getting into LMU, Ik your future will be very sunny and bright!\nI am excited for all our collage excursions and fun times were we dont have to worry about curfews or driving restrictions. I am so sooo happy we get to have our trip of joy(and hopefully many many more!)  I love you so sooo much. Merry Christmas!!!!",
    signature: "pretz"
  },
  {
    name: "Emmy",
    photo: "photos/emmy.jpg",
    caption: "Together ♡",
    message: "HIIIIIIII SOPHIA!! MERRY CHRISTMASSSSSSSS!!! I love you so much, you're literally pure sunshine and the most outgoing, welcoming person I know. Forever grateful to seminar that I met you 💛 you make every moment so much funner and I'm sooooo glad we didn't become weird hallway friends lol. Thank you for always making me laugh and for being such a cheerful, whimsical, and sunny person. I can't wait for memories to come (yes, you're stuck with me)!!!!",
    signature: "Love you, Emmy ♡"
  },
  {
    name: "Tati",
    photo: "photos/tati.jpg",
    caption: "Together ♡",
    message: "Merry Christmas Sophia!! I’m so grateful for you and am so glad to call you my friend. Your the most organized and funniest person I know LOVE YOU SOSOSOOS MUCH",
    signature: "Tati ♡"
  },
  {
    name: "Veera",
    photo: "photos/veera.jpg",
    caption: "Together ♡",
    message: "Hellooo!\nI miss you so much :( It’s always so much fun hanging out with you. You always want to go out and do something fun so there’s never a boring moment. I feel like we always do something different when we hang out which you don’t get with a lot of people. You’re so energetic and enthusiastic about a lot of things and I love that about you. Can’t wait til the next time we hang!",
    signature: "Ily <3\nVeera :)"
  },
  {
    name: "Duru",
    photo: "photos/duru.jpg",
    caption: "Together ♡",
    message: "Dear Sophia,\nI don’t know if I’ve ever told you this in person, but ever since when the Mountain View studio opened up I’ve looked up to u and I can’t believe that now we dance with each other. You are an amazing dance but above all else you are a fantastic mentor to me and I’m so grateful that we dance together and that I can see you at school every day. I’m also very very sad that you are a senior and I’m going to miss you so so much next year, I don’t know what we are going to do without you. Please come back to visit all the time, and I hope that you have a lot of fun wherever life takes you next.",
    signature: "XOXO Duru"
  },
  {
    name: "Maya",
    photo: "photos/maya-web.jpg",
    caption: "Together ♡",
    message: "Hii Soph!! wanted to say how lucky I feel to have you as a friend. you’re one of the kindest, most caring people I know and an incredible joy to be around. i’m super duper looking forward to the year ahead and wishing you a merry merry christmas!!",
    signature: "- Maya 😁😁✨🐢🎄🌙⭐✨⚡🎄🎄🎄🧀🧀🐙"
  },
  {
    name: "Sam",
    photo: "photos/sam-web.jpg",
    photoPosition: "50% 30%",
    caption: "Together ♡",
    message: "Wow. Look how far we’ve come. Sometimes I really can’t believe it’s been so long. The past 10 years with you have been so much fun, full of laughter and adventures, and I’m truly so thankful to you for everything you’ve done for me during our friendship. You have pushed me to try new things, to learn and adventure beyond what I would normally be comfortable with. Just being around you inspires me, you inspire me, with your dedication and excitement and outgoingness. Your support has truly meant so so much to me as you were there for me through the hardest times of my life, I hope I’ve said that enough that you really know it. I’ve loved growing up with you and watching both of us come into our own. It’s crazy to think how we used to be basically the same person when we’re so different now, but we’re still so connected. I will cherish our memories together forever, I love you so much!",
    signature: "Sam ♡"
  },
  {
    name: "Ida",
    photo: "photos/ida-web.jpg",
    caption: "Together ♡",
    message: "I honestly can’t believe we’ve been dancing together for almost 8 years, and it’s going to feel so weird not seeing you at the studio every week. You’re seriously one of the nicest, most caring people I know, and I’m really going to miss having you there as such a responsible team leader who always keeps us focused and helps everyone out. You’ve always made rehearsals better just by being there, whether we were actually locking in on a routine or laughing when we messed up the choreography. College is so lucky to get someone as amazing and loving as you, and I’m genuinely going to miss you a ton.",
    signature: "Ida ♡"
  },
  {
    name: "Ms Kato",
    photo: "photos/ms-kato.jpg",
    caption: "Together ♡",
    message: "Dear Sophia,\nI have loved being your dance teacher throughout your entire high school career. It has been so fun watching you grow from a super bubbly, passionate young freshman girl who remembered every detail of all choreography to a young woman who still remembers every detail of choreography but is much more articulate, confident, and ambitious. You are a wonderful leader and role model to all, and you are always choosing kindness. Who knows what your future will bring, but I know it will be bright! Thank you so much for always staying true to yourself and modeling what it means to be a good human being. Also, thank you for acknowledging when I'm talking to the class. Your nods go a long way. You have no idea how much I've appreciated you nodding over the past 4 years! Happy holidays to you and your family!",
    signature: "With Love (as a teacher loves a student),\nMs. Kato"
  },
  {
    name: "Ms Shiyo",
    photo: "photos/ms-shiyo.jpg",
    photoPosition: "50% 15%",
    caption: "Together ♡",
    message: "Merry Christmas, Sophia! I hope your holiday season is filled with joy, love, and lots of laughter!",
    signature: "Ms. Shiyo"
  }
];
