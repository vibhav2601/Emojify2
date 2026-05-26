/* ==========================================================================
   THE ONLY FILE YOU NEED TO EDIT.
   Replace placeholder photos/videos with your own files in assets/,
   and update the text. Everything below is just data.
   ==========================================================================
   Each ITEM has either:
     type: "slideshow"  → photos: [{ src, caption }]
     type: "video"      → videoSrc: "assets/videos/foo.mp4"
   ========================================================================== */

window.CONTENT = {

  // ---- Branding (the red wordmark) ----
  brand: {
    text: "OURFLIX",          // change to NETFLIX, her name, "VIBSFLIX", whatever
    wordmark: "A Birthday Original"  // small text under the TUDUM N
  },

  // ---- "Who's watching?" screen ----
  profiles: [
    {
      name: "HER NAME",                       // <-- replace with her name
      avatar: "https://picsum.photos/seed/her/300/300",  // <-- replace with her photo
      isHer: true
    },
    {
      name: "Guest",
      avatar: "https://picsum.photos/seed/guest/300/300",
      isHer: false
    }
  ],

  // ---- Hero banner on the browse screen ----
  hero: {
    title: "Our Story",
    tagline: "A Love Story in Seasons · Drama · Romance · Comedy",
    description: "From strangers to soulmates. Watch the unforgettable journey of two people who found each other and never let go. Now streaming, on her birthday.",
    backgroundImage: "https://picsum.photos/seed/hero/1920/1080",
    // Optional: clicking Play on the hero jumps to this item id
    playItemId: "ep-1"
  },

  // ---- Rows of content. Add/remove rows freely. ----
  rows: [
    {
      title: "Season 1: How We Met",
      items: [
        {
          id: "ep-1",
          title: "The Beginning",
          thumbnail: "https://picsum.photos/seed/ep1/600/340",
          type: "slideshow",
          photos: [
            { src: "https://picsum.photos/seed/p1a/1600/900", caption: "Where it all started" },
            { src: "https://picsum.photos/seed/p1b/1600/900", caption: "Our first photo together" },
            { src: "https://picsum.photos/seed/p1c/1600/900", caption: "Already inseparable" }
          ],
          music: ""  // optional: "assets/music/song1.mp3"
        },
        {
          id: "ep-2",
          title: "First Date",
          thumbnail: "https://picsum.photos/seed/ep2/600/340",
          type: "slideshow",
          photos: [
            { src: "https://picsum.photos/seed/p2a/1600/900", caption: "Nervous and excited" },
            { src: "https://picsum.photos/seed/p2b/1600/900", caption: "Best night ever" }
          ]
        },
        {
          id: "ep-3",
          title: "Making It Official",
          thumbnail: "https://picsum.photos/seed/ep3/600/340",
          type: "slideshow",
          photos: [
            { src: "https://picsum.photos/seed/p3a/1600/900", caption: "Yes." }
          ]
        }
      ]
    },
    {
      title: "Season 2: Adventures",
      items: [
        {
          id: "ep-4",
          title: "Road Trip",
          thumbnail: "https://picsum.photos/seed/ep4/600/340",
          type: "slideshow",
          photos: [
            { src: "https://picsum.photos/seed/p4a/1600/900", caption: "On the road" },
            { src: "https://picsum.photos/seed/p4b/1600/900", caption: "Sunset stop" }
          ]
        },
        {
          id: "ep-5",
          title: "That One Trip",
          thumbnail: "https://picsum.photos/seed/ep5/600/340",
          type: "slideshow",
          photos: [
            { src: "https://picsum.photos/seed/p5a/1600/900", caption: "Best vacation ever" }
          ]
        },
        {
          id: "ep-6",
          title: "Concert Night",
          thumbnail: "https://picsum.photos/seed/ep6/600/340",
          type: "slideshow",
          photos: [
            { src: "https://picsum.photos/seed/p6a/1600/900", caption: "Front row" }
          ]
        }
      ]
    },
    {
      title: "Behind The Scenes (Videos)",
      items: [
        {
          id: "v-1",
          title: "The Goofy Reel",
          thumbnail: "https://picsum.photos/seed/v1/600/340",
          type: "video",
          // Drop your real video at assets/videos/goofy.mp4 and uncomment:
          // videoSrc: "assets/videos/goofy.mp4"
          videoSrc: ""  // empty = placeholder card; player will show "coming soon"
        },
        {
          id: "v-2",
          title: "Dance Off",
          thumbnail: "https://picsum.photos/seed/v2/600/340",
          type: "video",
          videoSrc: ""
        }
      ]
    },
    {
      title: "Top 10 Moments",
      items: [
        {
          id: "m-1",
          title: "The Laugh",
          thumbnail: "https://picsum.photos/seed/m1/600/340",
          type: "slideshow",
          photos: [{ src: "https://picsum.photos/seed/m1big/1600/900", caption: "That laugh." }]
        },
        {
          id: "m-2",
          title: "The Look",
          thumbnail: "https://picsum.photos/seed/m2/600/340",
          type: "slideshow",
          photos: [{ src: "https://picsum.photos/seed/m2big/1600/900", caption: "The look that started it all." }]
        },
        {
          id: "m-3",
          title: "The Hug",
          thumbnail: "https://picsum.photos/seed/m3/600/340",
          type: "slideshow",
          photos: [{ src: "https://picsum.photos/seed/m3big/1600/900" }]
        },
        {
          id: "m-4",
          title: "The Promise",
          thumbnail: "https://picsum.photos/seed/m4/600/340",
          type: "slideshow",
          photos: [{ src: "https://picsum.photos/seed/m4big/1600/900" }]
        }
      ]
    }
  ],

  // ---- Final credits / "finale" ----
  credits: {
    title: "Happy Birthday",
    message: "You are the best part of every season.\nI love you more than words can say.\nHere's to many more episodes together.",
    cast: [
      { role: "Starring", name: "HER NAME" },
      { role: "And", name: "YOU" },
      { role: "Directed by", name: "Fate" },
      { role: "Produced by", name: "A whole lot of love" },
      { role: "Original Score by", name: "Every song we love" },
      { role: "Filmed on Location in", name: "Everywhere we've been together" },
      { role: "Special Thanks", name: "To you, for being you ❤️" }
    ]
  },

  // ---- Timing knobs ----
  timing: {
    tudumDurationMs: 4000,        // how long the TUDUM screen stays
    slideshowMsPerPhoto: 5500,    // duration each photo shows in a slideshow
    autoSkipIntroIfMuted: false   // if true, won't wait for audio
  }
};
