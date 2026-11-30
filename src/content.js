// Add each original photo to public/images and use its /images/ URL here.
export const overview = [];
export const headshot = {
  src: '/images/oren-hurwitz-headshot.webp',
  alt: 'Professional headshot of Oren Hurwitz',
};
const pagePhotos = import.meta.glob('./brainbook-pages/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});

function notebookPhoto(stem, alt) {
  const match = Object.entries(pagePhotos).find(([path]) => path.startsWith(`./brainbook-pages/${stem}.`));
  return match ? { src: match[1], alt } : null;
}

export const frontCover = notebookPhoto('cover', 'Green notebook cover with Oren’s BrainBook handwritten in black');

const photographedSpreads = [
  ['Collaboration and Design', 'Design notes emphasize different perspectives, quick prototyping, and attention to the user. The spread also includes a career decision matrix and an illustrated reflection on learning.', ['creative', 'critical', 'collaboration'], 'Design principles and a career comparison matrix beside a colorful drawing about learning'],
  ['Thinking Preferences and a Classroom Pitch', 'The spread includes notes on a haircut concept, a reflection on an HBDI assessment, and a drawing and notes about a classroom food-truck pitch.', ['creative', 'critical', 'communication'], 'Handwritten HBDI notes and haircut brainstorming beside an illustration and classroom pitch reflection'],
  ['Sketches and the Manhunt Map', 'A pencil sketch appears beside a map that uses color and labels to show the playground and boundaries for a game of Manhunt.', ['creative', 'communication'], 'Pencil sketch beside a hand-drawn Manhunt map'],
  ['30 Circles and the Border Seesaw', 'The 30 Circles exercise turns repeated shapes into different objects. The facing page considers how a seesaw across a border wall created a shared activity.', ['creative', 'critical'], 'Notes on a border seesaw beside a 30 Circles worksheet'],
  ['Taco Assignment and a Little Reminder', 'An annotated taco concept appears above a handmade booklet decorated with a heart, flower, and star.', ['creative', 'communication'], 'Annotated taco sketch and a small illustrated booklet attached with string'],
];

export const submissions = Array.from({ length: 15 }, (_, index) => {
  const spread = photographedSpreads[index];
  if (!spread) return { title: '', summary: '', goals: [], pages: [] };
  const [title, summary, goals, alt] = spread;
  const image = notebookPhoto(`spread-${index + 1}`, alt);
  return { title, summary, goals, pages: image ? [image] : [] };
});

export const goals = {
  creative: 'Creative Thinking',
  critical: 'Critical Thinking',
  collaboration: 'Collaboration',
  communication: 'Communication',
};

export const projects = [
  ['SmartPlay360', 'Founded a youth athletic and academic development program serving 75+ youth.', 'Oren founded the program and brought athletic and academic development into one youth initiative.', 'Designing for two kinds of development calls for a program that can adapt to different needs.', ['creative', 'communication']],
  ['Instant ZiNG', 'Brand ambassadorship spanning sales, marketing, and business development.', 'Oren supported sales, marketing, and business development as a brand ambassador.', 'The role connects audience awareness with how a product is presented in conversations and campaigns.', ['communication', 'collaboration']],
  ['QuestBreak', 'A gamified mobile app concept for healthier screen habits among children.', 'Oren is developing the application.', 'The concept invites a design question about how a screen-based product can encourage breaks from screens.', ['creative', 'critical']],
  ['Hand to Hand', 'A Startup Weekend concept connecting businesses in conflict-affected countries with international consumers.', 'Oren contributed to the concept at Startup Weekend.', 'Designing for buyers and sellers calls for evaluating what each group needs from the connection.', ['creative', 'critical', 'collaboration']],
  ['Saving Grace', 'A food-service business concept for night-shift healthcare workers.', 'Oren worked on the concept through an entrepreneurship course.', 'Focusing on a specific shift makes it possible to evaluate a service around workers’ schedules and access to food.', ['creative', 'critical']],
  ['StructPact', 'An AI-powered construction payment negotiation hackathon project.', 'Oren contributed to the hackathon project.', 'A negotiation tool calls for considering how stakeholders communicate and where automated support could be appropriate.', ['critical', 'collaboration']],
  ['LoveBar', 'An AI Build-a-Thon project supporting in-person social connections.', 'Oren contributed to the Build-a-Thon project.', 'The project explores how a digital product can support a social interaction that takes place in person.', ['creative', 'collaboration']],
  ['Fishtagged', 'Scientific research and interactive GIS mapping involving 5,000+ geographic and fish data points.', 'Oren contributed to the research and interactive mapping work.', 'Mapping ties data analysis to visual communication by making geographic patterns easier to inspect.', ['critical', 'communication']],
  ['Rise Hybrid Private Academy', 'A marketing internship centered on visual and audience communication.', 'Oren worked on graphic design, promotional videos, and audience communication.', 'Working across formats offers practice matching a message and its presentation to an audience.', ['creative', 'communication']],
  ['Pop For A Cause', 'Nonprofit leadership, national chapter expansion, and $7,500+ raised for charities.', 'Oren contributed through nonprofit leadership and chapter expansion.', 'Expanding a chapter network calls for shared goals and communication across local teams.', ['collaboration', 'communication']],
  ['Bound By Hope', 'A team fundraising effort supporting blood cancer research and treatment.', 'Oren contributed to a team that raised $150,000+.', 'A shared fundraising goal connects individual contributions with coordinated outreach.', ['collaboration', 'communication']],
  ['AP Seminar', 'Research and presentations on healthcare access, homelessness, sports psychology, and mental toughness.', 'Oren researched and presented on these topics.', 'Turning research into presentations calls for evaluating evidence and explaining it in a form an audience can follow.', ['critical', 'communication']],
].map(([title, description, contribution, significance, goals]) => ({ title, description, contribution, significance, goals }));

export const qualifications = [
  ['Education', 'Miami University, Farmer School of Business, Class of 2030', 'Marketing major · Entrepreneurship and Behavioral Health minors · Healthcare Sales Certificate pathway', 'Presidential Fellows Program · Competitive four-year full-ride merit scholarship', 'Poolesville High School Global Ecology Magnet Program · 4.8 weighted GPA · 1530 SAT'],
  ['Professional Experience', 'Instant ZiNG, Fishtagged, Rise Hybrid Private Academy, and Calleva'],
  ['Leadership & Campus', 'SmartPlay360, Pop For A Cause, Crochet4Change, Hero Club, and Bound By Hope', 'Founders Club and Healthcare Sales Organization'],
  ['Skills & Languages', 'Sales, marketing, leadership, networking, fundraising, research, website and app development, graphic design, and public speaking', 'Intermediate Chinese and limited working proficiency in French'],
  ['Awards', 'National Merit Commended Scholar, AP Scholar with Distinction, Superintendent’s SSL Award, and DECA Regional Marketing Competition third place'],
  ['Athletics', 'Four-year varsity track athlete, four-time national qualifier, and four-time school record holder'],
];

export const reflections = {
  creative: 'QuestBreak and Saving Grace both start with a specific audience. The first explores how game design can encourage healthier habits, while the second frames food service around the working hours of night-shift healthcare staff.',
  critical: 'Fishtagged and AP Seminar illustrate two ways of making evidence useful. Interactive maps help readers inspect geographic patterns, while research presentations require selecting and explaining the evidence behind a claim.',
  collaboration: 'Bound By Hope and Pop For A Cause show how a shared goal takes different forms. One centers on a fundraising target, while the other requires people across chapters to coordinate their work.',
  communication: 'The work at Rise Hybrid Private Academy and Instant ZiNG spans graphics, video, and product conversations. Each format changes what the audience can take in and how a message can move them to act.',
};
