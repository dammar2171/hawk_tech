import type { Service } from "@/types/service";
import { serviceRoute } from "@/constants/routes";

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    category: "Development",
    shortDescription:
      "We create responsive websites and web applications designed around your business needs.",
    description:
      "From company websites to custom web platforms, we design and build fast, secure and responsive products that fit how your business actually works. Every project is built with clean code, search-engine-friendly structure and room to grow.",
    image: "/services/web%20de.jpg",
    icon: "Code2",
    features: [
      {
        title: "Custom Design",
        description: "Layouts built around your brand and customers, not generic templates.",
      },
      {
        title: "Fully Responsive",
        description: "Works smoothly on mobile, tablet and desktop.",
      },
      {
        title: "SEO-Friendly Structure",
        description: "Clean markup, fast loading and proper metadata so search engines can find you.",
      },
      {
        title: "Secure and Scalable",
        description: "Built with security best practices and ready for more users and features later.",
      },
    ],
    process: [
      { title: "Discovery", description: "We learn about your business, goals and target users." },
      { title: "Design", description: "We create wireframes and visual designs for your approval." },
      { title: "Development", description: "We build the website with clean, maintainable code." },
      { title: "Launch and Support", description: "We deploy, test and stay available for updates." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
   faqs: [
  {
    question: "How long does a website take to build?",
    answer:
      "A typical business website takes a few weeks. Larger web applications take longer depending on features. We give a clear timeline after the discovery stage.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Yes. Every website we build is fully responsive across all screen sizes.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. We offer maintenance and support so your website stays secure and up to date.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We can redesign your existing website with a modern interface, improved performance, and a better user experience.",
  },
  {
    question: "Will I be able to manage my website content?",
    answer:
      "Yes. We can integrate a content management system or admin dashboard so you can easily update your website content.",
  },
  {
    question: "Will my website be SEO-friendly?",
    answer:
      "Yes. We follow SEO best practices, including optimized page structure, metadata, performance, and mobile-friendly design.",
  },
  {
    question: "Can you build custom web applications?",
    answer:
      "Yes. We develop custom web applications tailored to your business requirements, workflows, and specific goals.",
  },
  {
    question: "Will my website be secure?",
    answer:
      "Yes. We follow security best practices, implement appropriate protections, and use secure development techniques to help protect your website and its data.",
  },
],
  },
  {
    slug: "mobile-development",
    title: "Mobile App Development",
    category: "Mobile Solutions",
    shortDescription:
      "We build intuitive mobile applications that connect your business with people on the go.",
    description:
      "We design and develop mobile apps that are easy to use and reliable in everyday life. Whether you need an app for customers, staff or a new product idea, we take it from concept to a working app on your users' phones.",
    image: "/services/app%20dev.jpg",
    icon: "Smartphone",
    features: [
      {
        title: "Android and iOS",
        description: "One app that reaches users on both major platforms.",
      },
      {
        title: "Intuitive Interface",
        description: "Simple, familiar interactions that people can use without instructions.",
      },
      {
        title: "Backend Integration",
        description: "Secure connection to your data, accounts and payment or notification services.",
      },
      {
        title: "Performance Focused",
        description: "Smooth screens and quick loading, even on average devices.",
      },
    ],
    process: [
      { title: "Planning", description: "We define features, users and the scope of the first version." },
      { title: "UI/UX Design", description: "We design the screens and user flow before building." },
      { title: "Development", description: "We build and test the app on real devices." },
      { title: "Release and Support", description: "We help publish the app and handle updates." },
    ],
    technologies: ["React Native", "TypeScript", "Expo", "Firebase", "REST APIs"],
    faqs: [
  {
    question: "Do you build for both Android and iOS?",
    answer:
      "Yes. We use cross-platform technology so one codebase can serve both platforms, which saves time and cost.",
  },
  {
    question: "Can you help publish the app to the app stores?",
    answer:
      "Yes. We guide you through preparing and submitting the app to Google Play and the Apple App Store.",
  },
  {
    question: "Can the app connect to my existing system?",
    answer:
      "In most cases, yes. We can integrate through APIs with your existing website or database.",
  },
  {
    question: "How long does it take to develop a mobile app?",
    answer:
      "Development time depends on the app's complexity and features. A basic app may take a few weeks, while larger applications require more time.",
  },
  {
    question: "Can you develop custom mobile applications?",
    answer:
      "Absolutely. We build custom mobile applications based on your business goals, target audience, and specific requirements.",
  },
  {
    question: "Will my mobile app be secure?",
    answer:
      "Yes. We follow security best practices, including secure authentication, data protection, and API security to help keep your application and user information safe.",
  },
  {
    question: "Can I add new features to my app in the future?",
    answer:
      "Yes. We build scalable applications that can be upgraded with new features, integrations, and improvements as your business grows.",
  },
  {
    question: "Do you provide maintenance and updates after launch?",
    answer:
      "Yes. We offer ongoing maintenance, bug fixes, performance improvements, and updates to keep your mobile application running smoothly.",
  },
],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    category: "Creative Design",
    shortDescription:
      "We create visual identities and creative assets that give your brand a distinctive presence.",
    description:
      "Good design makes a business easy to recognize and trust. We create logos, brand identities and marketing visuals that stay consistent across print and digital, so your brand looks professional everywhere.",
    image: "/services/graphics.jpg",
    icon: "Palette",
    features: [
      {
        title: "Logo and Brand Identity",
        description: "Logos, colors and typography that define how your brand looks.",
      },
      {
        title: "Social Media Graphics",
        description: "Consistent post and banner designs for your online channels.",
      },
      {
        title: "Print Materials",
        description: "Brochures, flyers, banners and business cards ready for printing.",
      },
      {
        title: "Brand Consistency",
        description: "Clear guidelines so every design matches your brand.",
      },
    ],
    process: [
      { title: "Brief", description: "We understand your brand, audience and what you need." },
      { title: "Concepts", description: "We present initial design directions for feedback." },
      { title: "Refinement", description: "We improve the chosen concept based on your input." },
      { title: "Delivery", description: "You receive final files in all formats you need." },
    ],
    technologies: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
    faqs: [
  {
    question: "What graphic design services do you offer?",
    answer:
      "We offer professional graphic design services, including logo design, brand identity, social media graphics, business cards, brochures, banners, posters, and custom marketing materials.",
  },
  {
    question: "Can you create a professional logo for my business?",
    answer:
      "Yes. We create unique and memorable logo designs that represent your brand identity, communicate your business values, and help your business stand out.",
  },
  {
    question: "Do you provide complete brand identity design?",
    answer:
      "Yes. We develop complete brand identities, including logos, color palettes, typography, brand guidelines, and visual elements to maintain consistency across your business.",
  },
  {
    question: "Can you design social media posts and advertisements?",
    answer:
      "Absolutely. We design engaging social media graphics, promotional banners, advertisements, and creative content for platforms like Facebook, Instagram, and LinkedIn.",
  },
  {
    question: "How long does a graphic design project take?",
    answer:
      "The timeline depends on the project's complexity and requirements. Simple designs can be completed quickly, while complete branding projects may require more time.",
  },
  {
    question: "Can you redesign my existing brand or logo?",
    answer:
      "Yes. We can refresh your existing logo and visual identity with a modern design while maintaining the important elements that make your brand recognizable.",
  },
  {
    question: "Do you provide custom graphic designs for printing?",
    answer:
      "Yes. We create print-ready designs for business cards, flyers, brochures, posters, banners, and other marketing materials in suitable formats and resolutions.",
  },
  {
    question: "How much do professional graphic design services cost?",
    answer:
      "Pricing depends on the type of design, project complexity, and required deliverables. Contact us with your requirements, and we'll provide a customized quotation.",
  },
],
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    category: "Visual Storytelling",
    shortDescription:
      "We turn raw footage into engaging videos for brands, businesses and digital platforms.",
    description:
      "Strong video helps people understand and remember your message. We edit raw footage into clear, polished videos for promotions, social media, events and company stories.",
    image: "/services/video-editing.jpg",
    icon: "Video",
    features: [
      {
        title: "Promotional Videos",
        description: "Short, focused videos that present your product or service.",
      },
      {
        title: "Social Media Content",
        description: "Reels and clips sized and paced for each platform.",
      },
      {
        title: "Motion Graphics",
        description: "Titles, animations and effects that add polish.",
      },
      {
        title: "Color and Sound",
        description: "Color correction and audio cleanup for a professional finish.",
      },
    ],
    process: [
      { title: "Brief", description: "We agree on the goal, style and length of the video." },
      { title: "Editing", description: "We cut and arrange your footage into a first version." },
      { title: "Review", description: "You give feedback and we make the changes." },
      { title: "Final Export", description: "We deliver the video in the right format for each platform." },
    ],
    technologies: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve"],
    faqs: [
  {
    question: "What video editing services do you offer?",
    answer:
      "We offer professional video editing services, including promotional videos, YouTube videos, social media reels, corporate videos, event highlights, product videos, and creative advertisements.",
  },
  {
    question: "Can you edit videos for YouTube and social media?",
    answer:
      "Yes. We edit engaging videos for YouTube, Instagram, Facebook, TikTok, and other platforms, optimized for their preferred formats and audience expectations.",
  },
  {
    question: "Do you provide professional promotional video editing?",
    answer:
      "Absolutely. We create professional promotional and marketing videos that showcase your products, services, and brand while helping you connect with your target audience.",
  },
  {
    question: "How long does it take to edit a video?",
    answer:
      "The editing timeline depends on the video's length, complexity, and required effects. We provide an estimated delivery time after understanding your project requirements.",
  },
  {
    question: "Can you add subtitles, transitions, and visual effects?",
    answer:
      "Yes. We can include subtitles, smooth transitions, motion graphics, visual effects, animations, and other creative elements to make your videos more engaging.",
  },
  {
    question: "Can you edit videos according to my brand identity?",
    answer:
      "Yes. We customize video styles, colors, typography, animations, and other visual elements to match your brand identity and maintain consistency across your content.",
  },
  {
    question: "What video formats do you deliver?",
    answer:
      "We deliver videos in commonly used formats such as MP4 and other suitable formats based on your platform requirements, including vertical, square, and widescreen videos.",
  },
  {
    question: "How much do professional video editing services cost?",
    answer:
      "Video editing costs depend on video duration, editing complexity, effects, and project requirements. Contact us with your ideas, and we'll provide a customized quotation.",
  },
],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    category: "Digital Growth",
    shortDescription:
      "We help businesses reach their audience through thoughtful digital content and campaigns.",
    description:
      "We help your business get found and remembered online. From content and social media to paid campaigns, we plan marketing around your goals and measure what actually works.",
    image: "/services/dm.jpg",
    icon: "Megaphone",
    features: [
      {
        title: "Social Media Management",
        description: "Planned content and regular posting across your platforms.",
      },
      {
        title: "Paid Advertising",
        description: "Targeted campaigns on platforms like Meta and Google.",
      },
      {
        title: "Content Strategy",
        description: "Content ideas based on your audience and business goals.",
      },
      {
        title: "Performance Reports",
        description: "Clear reports showing reach, engagement and results.",
      },
    ],
    process: [
      { title: "Research", description: "We study your market, audience and competitors." },
      { title: "Strategy", description: "We build a plan with clear goals and channels." },
      { title: "Execution", description: "We create content and run the campaigns." },
      { title: "Review and Improve", description: "We track results and adjust the plan." },
    ],
    technologies: ["Meta Ads", "Google Ads", "Google Analytics", "Search Console"],
   faqs: [
  {
    question: "What digital marketing services do you offer?",
    answer:
      "We offer comprehensive digital marketing services, including search engine optimization (SEO), social media marketing, Google Ads, content marketing, paid advertising, and online brand promotion.",
  },
  {
    question: "How can digital marketing help grow my business?",
    answer:
      "Digital marketing helps your business reach more potential customers, increase online visibility, generate quality leads, build brand awareness, and improve sales through targeted online strategies.",
  },
  {
    question: "Do you provide search engine optimization (SEO) services?",
    answer:
      "Yes. We provide SEO services, including keyword research, on-page SEO, technical SEO, content optimization, and link-building strategies to improve your website's visibility in search engines.",
  },
  {
    question: "Can you manage my social media accounts?",
    answer:
      "Absolutely. We provide social media management services, including content planning, creative post design, publishing, audience engagement, and performance monitoring across major social platforms.",
  },
  {
    question: "Do you run Google Ads and social media advertising campaigns?",
    answer:
      "Yes. We create and manage targeted advertising campaigns on Google, Facebook, Instagram, and other platforms to help your business reach the right audience and generate potential customers.",
  },
  {
    question: "How long does it take to see digital marketing results?",
    answer:
      "Results depend on your marketing strategy, industry, competition, and budget. Paid advertising can generate visibility quickly, while SEO and organic marketing generally require consistent effort over time.",
  },
  {
    question: "Can you create a digital marketing strategy for my business?",
    answer:
      "Yes. We develop customized digital marketing strategies based on your business goals, target audience, industry, and budget to help you achieve sustainable online growth.",
  },
  {
    question: "How much do digital marketing services cost?",
    answer:
      "Digital marketing costs depend on the services you need, campaign objectives, advertising budget, and project requirements. Contact us for a customized marketing package that fits your business goals.",
  },
],
  },
];

export function getAllServices(): Service[] {
  return services;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceHref(service: Service): string {
  return serviceRoute(service.slug);
}