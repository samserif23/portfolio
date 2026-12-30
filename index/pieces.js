// Every piece on the Index page. To add one, copy an entry and give it a new id.
//
//  kinds, subjects  what the filters match. A filter only appears once a piece uses it.
//  images           the first is the default; more than one adds arrows, thumbnails and a "+n" badge.
//  tiles            where it sits in the scattered desktop layout, at a 1352px content width: [x, y, width, image number].
//                   Height comes from the image. A piece can have more than one tile.
//  video            on an image, plays this instead in the larger view; the image is its first frame.
//  href             sends the tile to a case study instead of opening the larger view.

// Files live in ../assets/index/ as <piece id>-<number>. Each has a large version (up to 1800px wide),
// -small if it's shown on the page itself, and -thumb if the piece has more than one image.
const image = (file, w, h, alt, caption = '', extra = {}) => {
  const path = '../assets/index/' + file;
  return {small: path + '-small.webp', large: path + '.webp', thumb: path + '-thumb.webp', w, h, alt, caption, ...extra};
};
const local = (name, w, h, alt) => ({small: '../assets/index/' + name, w, h, alt});

const coalition = 'Coalition to Protect Cyclists and Pedestrians';

export const kinds = [['product', 'Product'], ['web', 'Web'], ['brand', 'Brand'], ['illustration', 'Illustration'], ['editorial', 'Editorial'], ['photography', 'Photography']];
export const subjects = [['community', 'Community'], ['art', 'Art'], ['consumer', 'Consumer'], ['civic', 'Civic / Public sector'], ['impact', 'Social impact']];

export const pieces = [
  {id: 'pedal-pantry', title: 'Pedal Pantry 2026', client: coalition, kinds: ['illustration', 'brand'], subjects: ['community', 'impact'],
    text: 'Illustrated event graphic for the 2026 Pedal Pantry ride in Tower Grove Park.', tiles: [[0, 0, 300]],
    images: [image('pedal-pantry-01', 1800, 2250, 'Illustration of a turkey in a knit hat riding a bicycle with a basket of groceries, under the words Pedal Pantry 2026')]},
  {id: 'case-for-support', title: 'Case for Support booklet', client: 'MaTovu', kinds: ['editorial'], subjects: ['community', 'impact'],
    text: 'Print booklet for a local Jewish organization, part of a successful $750,000 campaign to purchase a synagogue in South St. Louis.', tiles: [[400, 60, 330, 1], [420, 633, 250, 0]],
    images: [
      image('case-for-support-01', 1122, 1402, 'Booklet cover with a Star of David over a yellow lattice window pattern', 'Cover'),
      image('case-for-support-02', 1536, 1024, 'Open booklet with a Hebrew verse, a photo of a gathering and the heading Who are we?', 'Opening spread'),
      image('case-for-support-03', 1536, 1024, 'Open booklet titled Our impact, with program numbers and survey results', 'Impact spread'),
      image('case-for-support-04', 1536, 1024, 'Open booklet titled Meeting Jewish community needs, with two photos and pull quotes', 'Community needs spread')]},
  {id: 'phoenix-fall', title: 'Phoenix, Fall 2015', client: 'University of Tennessee', kinds: ['editorial'], subjects: ['art'],
    text: 'Editorial design for the University of Tennessee’s literary arts magazine.', tiles: [[830, 0, 240]],
    images: [
      image('phoenix-fall-01', 1800, 1200, 'Magazine with an orange and purple painted cover and a brush-lettered Phoenix title', 'Cover'),
      image('phoenix-fall-02', 1800, 1120, 'Close-up of the magazine', 'Detail'),
      image('phoenix-fall-03', 1800, 1200, 'Inside spread of the magazine', 'Inside spread'),
      image('phoenix-fall-04', 1800, 1200, 'Inside spread of the magazine', 'Inside spread'),
      image('phoenix-fall-05', 1800, 1200, 'Inside spread with a full-bleed image across both pages', 'Inside spread'),
      image('phoenix-fall-06', 1164, 699, 'Close-up of the hand-lettered From the Editor page', 'Detail')]},
  {id: 'gravois-safety-ride', title: 'Gravois Safety Ride poster', client: coalition, kinds: ['brand', 'editorial'], subjects: ['community', 'civic'],
    text: 'Poster for a 12-mile ride along Gravois Avenue. The cross streets spell out the name.', tiles: [[1130, 90, 222]],
    images: [image('gravois-safety-ride-01', 1200, 1684, 'Purple and cream poster where one orange letter from each street name spells Gravois')]},
  {id: 'terra-stl', title: 'Terra STL', kinds: ['web'], subjects: ['consumer'],
    text: 'Website design proposal for a St. Louis restaurant, pairing atmospheric photography with expressive typography and clear paths to menus and reservations.', tiles: [[480, 336, 360]],
    images: [
      image('terra-stl-01', 1800, 1140, 'Terra restaurant website on a desktop browser and a phone', 'Desktop and phone'),
      image('terra-stl-02', 1296, 898, 'Scrolling through the Terra home page', 'Home page', {video: '../assets/index/terra-stl-02.mp4'}),
      image('terra-stl-03', 1296, 898, 'Scrolling through the Terra menu page', 'Menu page', {video: '../assets/index/terra-stl-03.mp4'})]},
  {id: 'fond', title: 'Fond, a Tanooki Labs case study', href: '../tanooki/', kinds: ['product'], subjects: ['consumer'], tiles: [[910, 230, 190]],
    images: [local('fond.webp', 640, 800, 'Two phone screens from the Fond food app')]},
  {id: 'integrative-alignment', title: 'Integrative Alignment website', client: 'Ted Smith', kinds: ['web'], subjects: ['consumer'], live: 'https://tedsmith.life',
    text: 'Website design for a local relationship coach.', tiles: [[60, 435, 300]],
    images: [
      image('integrative-alignment-01', 1586, 992, 'Home page with the line I’m here to guide you toward feeling immensely satisfied in your closest relationships', 'Home'),
      image('integrative-alignment-02', 1585, 992, 'Calendar and contact page', 'Calendar and contact'),
      image('integrative-alignment-03', 1586, 992, 'About page', 'About')]},
  {id: 'optical-obfuscations', title: 'Typographic experiments', kinds: ['editorial'], subjects: ['art'],
    text: 'Student work: photographed experiments with type, light and paper.', tiles: [[1160, 473, 192]],
    images: [
      image('optical-obfuscations-01', 500, 755, 'The words Optical Obfuscations on crumpled paper in iridescent light'),
      image('optical-obfuscations-02', 500, 755, 'Typographic experiment, second image'),
      image('optical-obfuscations-03', 500, 755, 'Typographic experiment, third image'),
      image('optical-obfuscations-04', 500, 755, 'Typographic experiment, fourth image')]},
  {id: 'coalition-cards', title: 'Coalition business cards', client: coalition, kinds: ['brand'], subjects: ['community', 'civic'],
    text: 'Visual identity and business cards for a St. Louis street safety group.', tiles: [[760, 623, 340]],
    images: [image('coalition-cards-01', 1536, 1024, 'Blue and white business cards reading We advocate for safer streets, on a yellow surface')]},
  {id: 'distracted', title: 'Distracted?', kinds: ['editorial'], subjects: ['art'],
    text: 'Student work: a magazine layout where the headline scatters across the page.', tiles: [[0, 692, 300]],
    images: [image('distracted-01', 1000, 709, 'Magazine spread with the word Distracted broken into three pieces across the page')]},
  {id: 'titan', title: 'Titan, a Cadre5 case study', href: '../titan/', kinds: ['product'], subjects: ['civic'], tiles: [[1090, 929, 262]],
    images: [local('titan.webp', 760, 540, 'Titan dashboard with colored widget columns')]},
  {id: 'talk-about-it', title: 'Talk About It', kinds: ['illustration', 'editorial'], subjects: ['art'],
    text: 'Student work: an illustrated cover for an article on Sex Week at the University of Tennessee, presented as a New York Times Magazine mockup.', tiles: [[400, 1016, 230]],
    images: [image('talk-about-it-01', 750, 908, 'Yellow magazine cover with two red faces speaking behind raised hands')]},
  {id: 'copy-paste-rip-create', title: 'Copy Paste Rip Create', kinds: ['editorial'], subjects: ['art'],
    text: 'Student work: a book exploring remix culture in art and music.', tiles: [[720, 919, 310]],
    images: [
      image('copy-paste-rip-create-01', 1800, 1280, 'Spiral-bound book open to large smeared letters reading Copy Paste Rip Create', 'Title spread'),
      image('copy-paste-rip-create-02', 1800, 1280, 'Contents page with the letters of Table of Contents scattered in mixed typefaces', 'Table of contents'),
      image('copy-paste-rip-create-03', 1800, 1280, 'Inside spread of the book', 'Inside spread'),
      image('copy-paste-rip-create-04', 1800, 1280, 'Inside spread of the book', 'Inside spread'),
      image('copy-paste-rip-create-05', 1800, 1280, 'Inside spread of the book', 'Inside spread')]},
  {id: 'union-bike-bus', title: 'Union Boulevard Bike Bus flyer', client: coalition, kinds: ['brand', 'editorial'], subjects: ['community', 'civic'],
    text: 'Flyer for a 16-mile group ride along Union and Goodfellow Boulevards.', tiles: [[90, 984, 210]],
    images: [image('union-bike-bus-01', 1200, 1684, 'Yellow flyer with bold blue street names joined by route lines, and bicycle wheels at the edges')]},
  {id: 'matovu-website', title: 'Community center website', client: 'MaTovu', kinds: ['web'], subjects: ['community'], live: 'https://www.matovustl.org/',
    text: 'Web design for a local Jewish organization in St. Louis.', tiles: [[1070, 1195, 282]],
    images: [image('matovu-website-01', 1536, 1024, 'MaTovu website on a desktop monitor and a phone')]},
  {id: 'phoenix-spring', title: 'Phoenix, Spring 2015', client: 'University of Tennessee', kinds: ['editorial'], subjects: ['art'],
    text: 'Editorial design for the University of Tennessee’s literary arts magazine.', tiles: [[380, 1375, 300]],
    images: [
      image('phoenix-spring-01', 1500, 957, 'Magazine cover with classical sculpture in blue on deep red, and a brush-lettered Phoenix title', 'Cover'),
      image('phoenix-spring-02', 1500, 1000, 'Inside spread of the magazine', 'Inside spread'),
      image('phoenix-spring-03', 1500, 1000, 'Inside spread of the magazine', 'Inside spread'),
      image('phoenix-spring-04', 1500, 900, 'Close-up of a full-page image inside the magazine', 'Detail'),
      image('phoenix-spring-05', 1500, 1000, 'Inside spread of the magazine', 'Inside spread'),
      image('phoenix-spring-06', 1500, 900, 'Close-up of a hand-lettered title page inside the magazine', 'Detail'),
      image('phoenix-spring-07', 1500, 1000, 'Inside spread of the magazine', 'Inside spread')]},
  {id: 'icrw', title: 'ICRW website', client: 'International Center for Research on Women', kinds: ['web'], subjects: ['impact'],
    text: 'Lead designer on the website for a global research institute.', tiles: [[760, 1229, 260]],
    images: [image('icrw-01', 1706, 1029, 'ICRW home page in teal and red, with the headline Where action and insight connect')]},
  {id: 'connecticut-scouts', title: 'Connecticut Rivers Council website', client: 'Boy Scouts of America', kinds: ['web'], subjects: ['community'],
    text: 'Junior designer on the website for a regional scouting council.', tiles: [[1090, 1473, 262]],
    images: [
      image('connecticut-scouts-01', 1380, 834, 'Three phone screens from the council website', 'Mobile'),
      image('connecticut-scouts-02', 1380, 834, 'Camp pages from the council website', 'Camp pages'),
      image('connecticut-scouts-03', 1380, 834, 'Find a unit page from the council website', 'Find a unit'),
      image('connecticut-scouts-04', 1380, 834, 'Icon set for the council website', 'Icons')]},
  {id: 'matovu-mailer', title: 'Community mailer', client: 'MaTovu', kinds: ['editorial'], subjects: ['community'],
    text: 'Print mailer for a local Jewish organization in St. Louis.', tiles: [[30, 1360, 250]],
    images: [image('matovu-mailer-01', 1122, 1402, 'Mailer with community photos in a diamond grid and the words How good it is')]},
  {id: 'grant-finder', title: 'Federal Grant Finder, a US Digital Response case study', href: '../usdr/', kinds: ['product'], subjects: ['civic', 'impact'], tiles: [[400, 1646, 280]],
    images: [local('usdr.webp', 760, 540, 'Grant page with a Grant Activity panel in front')]},
  {id: 'arts-of-the-present', title: 'Arts of the Present', kinds: ['editorial'], subjects: ['art'],
    text: 'Layout study for a magazine’s editorial direction.', tiles: [[760, 1466, 280]],
    images: [
      image('arts-of-the-present-01', 1785, 1288, 'Magazine spread titled Afghanistan, with a photograph and large opening text'),
      image('arts-of-the-present-02', 1800, 1298, 'Magazine spread from the layout study'),
      image('arts-of-the-present-03', 1352, 976, 'Magazine spread from the layout study'),
      image('arts-of-the-present-04', 1800, 1299, 'Magazine spread from the layout study'),
      image('arts-of-the-present-05', 1800, 1299, 'Magazine spread from the layout study'),
      image('arts-of-the-present-06', 1800, 1299, 'Magazine spread from the layout study'),
      image('arts-of-the-present-07', 1800, 1299, 'Magazine spread from the layout study'),
      image('arts-of-the-present-08', 1800, 1299, 'Magazine spread from the layout study'),
      image('arts-of-the-present-09', 1217, 878, 'Magazine spread from the layout study'),
      image('arts-of-the-present-10', 1800, 1299, 'Magazine spread from the layout study'),
      image('arts-of-the-present-11', 1800, 1299, 'Magazine spread from the layout study'),
      image('arts-of-the-present-12', 1800, 1299, 'Magazine spread from the layout study')]},
  {id: 'diplomacy-works', title: 'Diplomacy Works website', client: 'J Street', kinds: ['web'], subjects: ['civic'],
    text: 'Led design of the WordPress website for J Street’s Diplomacy Works initiative.', tiles: [[1130, 1770, 222]],
    images: [image('diplomacy-works-01', 1800, 1350, 'Diplomacy Works blog post in a browser window')]},
  {id: 'proactive-organizing', title: 'Proactive Organizing flyer', client: coalition, kinds: ['brand', 'editorial'], subjects: ['community', 'civic'],
    text: 'Flyer for a workshop on organizing for safer streets, held at MaTovu.', tiles: [[450, 1910, 180]],
    images: [image('proactive-organizing-01', 1200, 1684, 'Dark flyer with large yellow type reading Proactive Organizing for Safer Streets, over radiating dot patterns')]},
  {id: 'fei-invitation', title: 'Party animals invitation', client: 'FEI Knoxville', kinds: ['illustration', 'editorial'], subjects: ['community'],
    text: 'Concept and design for an event invitation at Zoo Knoxville, built around the zoo’s wax-a-matic figures with playful celebratory illustrations.', tiles: [[60, 1790, 290]],
    images: [image('fei-invitation-01', 1800, 1200, 'Folded invitation with wax gorilla, elephant and giraffe figures wearing drawn-on party hats and balloons')]},
  {id: 'sugarlands', title: 'Sugarlands website', client: 'Sugarlands Distilling Co.', kinds: ['web'], subjects: ['consumer'],
    text: 'Supporting assets for the distillery’s website.', tiles: [[780, 1800, 270]],
    images: [
      image('sugarlands-01', 1024, 768, 'Sugarlands website with the heading Legendary Shiners above five men in work clothes', 'Legendary Shiners page'),
      image('sugarlands-02', 1024, 768, 'Decorative brown lettering reading Legendary Shiners', 'Legendary Shiners lettering'),
      image('sugarlands-03', 1024, 768, 'Sugarlands whiskey page on a desktop monitor', 'Whiskey page'),
      image('sugarlands-04', 1024, 686, 'White lettering on brown reading Sugarlands Whiskey Project', 'Whiskey Project lettering')]}
];
