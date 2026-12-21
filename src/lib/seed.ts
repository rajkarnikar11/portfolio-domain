import type { SiteContent } from "./types";
import { yearsOfExperienceWord } from "./experience";

/**
 * Static site content. Edit text here for every section except Services and
 * FAQ, which come from Sanity (these entries are only their fallback when
 * Sanity is not configured or has nothing published).
 */
export const seed: SiteContent = {
  settings: {
    email: "salilrajkarnikar@gmail.com",
    location: "Kathmandu",
    heroTitle: "Your business already has flavour.",
    heroTitleAccent: "Your website should too.",
    heroText:
      "Websites that look as good as your place feels. Fast, easy to find and simple to update yourself.",
    aboutHeading: "Hi, I'm Salil.",
    aboutLead:
      "A web developer in Kathmandu, working with businesses around the world.",
    aboutParagraphs: [
      `I've spent ${yearsOfExperienceWord()} years working in large-scale web development.`,
      "Now I bring that same care to small businesses: Sites that look good, work fast and are easy to look after.",
    ],
    aboutValuesTitle: "Big-product standards, small-business friendly",
    aboutValues: [
      { title: "Fast", text: "Loads quickly, even on slow mobile data." },
      { title: "Secure", text: "Kept up to date and protected." },
      { title: "For everyone", text: "Easy to read and use, for every customer." },
      { title: "Built to last", text: "Clean, reliable and simple to hand over." },
    ],
    yearsLine: "Building products for large international teams",
    nowLine: "Doing my own thing: That same craft, for independent businesses",
    familiarTitle: "Great place.|Shame about the website",
    familiarClosing: "Sound like you? That's exactly what I fix.",
    servicesTitle: "Everything your business needs online, in one place.",
    audienceTitle: "Small places with big personality.",
    audienceIntro:
      "Every business is different, but most need the same few things done really well.",
    fixTitle: "A website, or a good website?",
    fixIntro: "The five details that decide it.",
    stats: [
      { value: "98", label: "Lighthouse performance" },
      { value: "<2s", label: "to load on 4G" },
      { value: "100", label: "Accessibility score" },
      { value: "0", label: "PDFs to download" },
    ],
    stepsTitle: "From first chat to launch in four steps.",
    contactLabel: "Let's talk",
    contactTitle: "Let's give your website some flavour.",
    contactText:
      "Tell me a little about your business and what you need. I'll get back to you soon.",
  },

  problems: [
    {
      icon: "instagram",
      title: "Only on Instagram",
      text: "Customers search for you and find nothing official.",
    },
    {
      icon: "pdf",
      title: "A blurry PDF menu",
      text: "Hard to read on a phone and out of date the moment prices change.",
    },
    {
      icon: "hourglass",
      title: "Slow and dated",
      text: "An old site that's painful to update, so it never is.",
    },
    {
      icon: "search",
      title: "Hard to find",
      text: "Wrong hours on Google, no map, no easy way to get in touch.",
    },
  ],

  services: [
    { preview: "design", title: "Custom design", text: "A site that feels like your place, not a template." },
    { preview: "update", title: "Update it yourself", text: "Change your menu, services or products from your phone. No developer needed." },
    { preview: "menu", title: "Menus that work", text: "A proper online menu, readable on a phone and easy to update. No more blurry PDFs." },
    { preview: "booking", title: "Bookings & enquiries", text: "Reservation and enquiry forms that land straight in your inbox." },
    { preview: "fast", title: "Fast on every phone", text: "Most of your visitors are on mobile. Your site will load quickly and look sharp there." },
    { preview: "hosting", title: "Hosting & care", text: "Domain, hosting and updates handled, with help when you need it." },
  ],

  audiences: [
    {
      tabLabel: "Cafés & coffee shops",
      heading: "What a café site needs",
      icon: "cup",
      mockup: "cafe",
      bullets: [
        "A menu that's easy to read on a phone",
        "Specials and seasonal bakes you can update in seconds",
        "Photos that make people want to visit",
      ],
    },
    {
      tabLabel: "Bars & pubs",
      heading: "What a bar site needs",
      icon: "glass",
      mockup: "bar",
      bullets: [
        "Events, live music and quiz nights, always current",
        "Drinks and food menus without the PDF",
        "Table and group booking enquiries straight to your inbox",
      ],
    },
    {
      tabLabel: "Shops & boutiques",
      heading: "What a shop site needs",
      icon: "bag",
      mockup: "shop",
      bullets: [
        "A showcase of what's in store right now",
        "New arrivals and opening hours, easy to change",
        "Directions, so browsers become visitors",
      ],
    },
    {
      tabLabel: "Studios & salons",
      heading: "What a studio site needs",
      icon: "palette",
      mockup: "studio",
      bullets: [
        "Your services and prices, clearly laid out",
        "A gallery of your best work",
        "Booking enquiries without the back-and-forth",
      ],
    },
  ],

  fixes: [
    { problem: "Menu or price list is a PDF", fix: "A proper page, readable on any phone" },
    { problem: "Tiny text, no phone layout", fix: "Built for phones first, easy to read and tap" },
    { problem: "Slow, heavy images", fix: "Optimised images that load fast" },
    { problem: "No way to book or enquire", fix: "Enquiries straight to your inbox" },
    { problem: "Last updated years ago", fix: "You update it yourself in minutes" },
  ],

  steps: [
    { kicker: "STEP 01 · START", title: "A free chat", text: "20 minutes about your business, your customers and what you need." },
    { kicker: "STEP 02 · BEFORE ANY CODE", title: "Design preview", text: "You see how your site will look before anything is built." },
    { kicker: "STEP 03 · THE BUILD", title: "Build & walkthrough", text: "I build it, then show you how to update it yourself." },
    { kicker: "STEP 04 · GO LIVE", title: "Launch & support", text: "Your site goes live, and I'm around after launch for questions and changes." },
  ],

  faqs: [
    { chip: "How do you quote?", question: "How do you quote?", answer: "Every business is different. After a free 20-minute chat, I'll send a clear quote with no surprises." },
    { chip: "How long does it take?", question: "How long does it take?", answer: "Most sites take 3–5 weeks from our first chat to launch, depending on the size of the site and how quickly content is ready." },
    { chip: "Can I update it myself?", question: "Can I update the site myself?", answer: "Yes. Menus, services, prices, photos and hours are all editable from your phone or laptop." },
    { chip: "Who looks after it?", question: "Who looks after the site once it's live?", answer: "I can. A simple monthly care plan covers hosting, your domain and any fixes, so the technical side is never your problem. Already have hosting? We can use that too." },
    { chip: "Can you redo my site?", question: "I already have a website. Can you redo it?", answer: "Of course. I'll keep what works and rebuild the rest." },
    { chip: "My time zone?", question: "Do you work in my time zone?", answer: "I'm based in Nepal and keep flexible hours, so we'll always find a time that suits you for calls." },
    { chip: "Logos and photos?", question: "Do you do logos and photos?", answer: "I focus on the website and work with your existing logo and photos, and I can suggest simple ways to get better ones." },
  ],

  // "Recent work" stays hidden until you publish at least one item in Sanity.
  work: [],
};
