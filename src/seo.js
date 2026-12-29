const SITE = 'https://celeritynetworks.com.ng';
const PAGES = {
  "/": [
    "Tech Training and Consultancy in Abuja | Celerity Networks Academy",
    "Celerity Networks is a tech training academy in Wuse Zone 5, Abuja. Learn data analysis, web development and digital skills, onsite or online."
  ],
  "/about": [
    "About Celerity Networks | Tech Academy in Abuja",
    "The story, mission and values of Celerity Networks, a technology training and consultancy company in Abuja."
  ],
  "/what-we-do": [
    "Technology Services and Consultancy in Abuja | Celerity Networks",
    "Data analysis, web development, cybersecurity, digital marketing, design and business technology support in Abuja."
  ],
  "/datasets": [
    "Practice Datasets for Data Analysis | Celerity Networks",
    "Browse and download practice datasets with descriptions and learning objectives."
  ],
  "/competitions": [
    "Data Competitions | Celerity Networks",
    "Take on practical data challenges and build your portfolio."
  ],
  "/register": [
    "Register for Tech Training in Abuja | Celerity Networks",
    "Register for onsite training in Abuja or virtual classes at Celerity Networks."
  ],
  "/training/data-analysis": [
    "Data Analysis Course in Abuja | Celerity Networks",
    "12-week data analysis training in Abuja or online: Excel, SQL, Power BI and Python."
  ],
  "/training/web-development": [
    "Web Development Course in Abuja | Celerity Networks",
    "16-week web development training in Abuja or online: HTML, CSS and JavaScript."
  ],
  "/training/digital-skills": [
    "Digital Skills Training in Abuja | Celerity Networks",
    "16-week digital marketing and design training in Abuja or online."
  ]
};
const PRIVATE = /^\/(admin|admin-preview|participant-login|participant-dashboard|competition-register)$/;

function tag(selector, name, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) element = document.head.appendChild(document.createElement(name));
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

export function applySeo(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (PRIVATE.test(path)) tag('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex' });
  const page = PAGES[path];
  if (page) {
    document.title = page[0];
    tag('meta[name="description"]', 'meta', { name: 'description', content: page[1] });
  }
  tag('link[rel="canonical"]', 'link', { rel: 'canonical', href: SITE + path });
}
