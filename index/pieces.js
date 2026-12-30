// Every piece on the Index page. To add one, copy an entry and give it a new id.
//
//  kinds, subjects  what the filters match. A filter only appears once a piece uses it.
//  images           the first is the default; more than one adds arrows, thumbnails and a "+n" badge.
//  tiles            where it sits in the scattered desktop layout, at a 1352px content width: [x, y, width, image number].
//                   Height comes from the image. A piece can have more than one tile.
//  href             sends the tile to a case study instead of opening the larger view.

// Preview only: these load from the old Squarespace site. Before launch, export the originals into assets/index/.
const old = (path, w, h, alt, caption = '') => {
  const url = 'https://images.squarespace-cdn.com/content/v1/54e5f65be4b05b713161723d/' + path;
  return {small: url + '?format=750w', large: url + '?format=1500w', thumb: url + '?format=300w', w, h, alt, caption};
};
const local = (name, w, h, alt) => ({small: '../assets/index/' + name, w, h, alt});

const coalition = 'Coalition to Protect Cyclists and Pedestrians';

export const kinds = [['product', 'Product'], ['web', 'Web'], ['brand', 'Brand'], ['illustration', 'Illustration'], ['editorial', 'Editorial'], ['photography', 'Photography']];
export const subjects = [['community', 'Community'], ['art', 'Art'], ['consumer', 'Consumer'], ['civic', 'Civic / Public sector'], ['impact', 'Social impact']];

export const pieces = [
  {id: 'pedal-pantry', title: 'Pedal Pantry 2026', client: coalition, kinds: ['illustration', 'brand'], subjects: ['community', 'impact'],
    text: 'Illustrated event graphic for the 2026 Pedal Pantry ride in Tower Grove Park.', tiles: [[0, 0, 300]],
    images: [old('73c311c0-5b16-4a62-898a-98811b471654/PedalPantry--InstagramPOST.png', 3486, 4358, 'Illustration of a turkey in a knit hat riding a bicycle with a basket of groceries, under the words Pedal Pantry 2026')]},
  {id: 'case-for-support', title: 'Case for Support booklet', client: 'MaTovu', kinds: ['editorial'], subjects: ['community', 'impact'],
    text: 'Print booklet for a local Jewish organization, part of a successful $750,000 campaign to purchase a synagogue in South St. Louis.', tiles: [[400, 60, 330, 1], [420, 633, 250, 0]],
    images: [
      old('34a5b3fc-64b5-4b44-bdf3-f9fa7a5bc3cf/MaTovu-Cover.png', 1122, 1402, 'Booklet cover with a Star of David over a yellow lattice window pattern', 'Cover'),
      old('1796599081605-F1RQKVS8QKTH6LM9OUN4/MaTovu-Opening-Spread.png', 1536, 1024, 'Open booklet with a Hebrew verse, a photo of a gathering and the heading Who are we?', 'Opening spread'),
      old('1796599082988-K8WD83IARLVTNO9ODJPN/MaTovu-Impact-Spread.png', 1536, 1024, 'Open booklet titled Our impact, with program numbers and survey results', 'Impact spread'),
      old('1796599081609-KH6IK3KJ8KACEZBWLZV6/Open+Jewish+community+booklet+mockup.png', 1536, 1024, 'Open booklet titled Meeting Jewish community needs, with two photos and pull quotes', 'Community needs spread')]},
  {id: 'phoenix-fall', title: 'Phoenix, Fall 2015', client: 'University of Tennessee', kinds: ['editorial'], subjects: ['art'],
    text: 'Editorial design for the University of Tennessee’s literary arts magazine.', tiles: [[830, 0, 240]],
    images: [
      old('1515629112103-YJFI5RJJM6EFE01SAUUK/Angle%2B45%2B-%2BCover%2BClosed.jpg', 2500, 1667, 'Magazine with an orange and purple painted cover and a brush-lettered Phoenix title', 'Cover'),
      old('1515629108152-7EJB339V9K867A26W7I6/Close%2Bup%2B1.jpg', 1920, 1195, 'Close-up of the magazine', 'Detail'),
      old('1515629114626-NTJMBII361M83XYA5LN6/Inside%2BSpread%2B2.jpg', 2500, 1667, 'Inside spread of the magazine', 'Inside spread'),
      old('1515629119993-IGO6ENOJ4CDKFSCMWRC0/Inside%2BSpread%2B3.jpg', 2500, 1667, 'Inside spread of the magazine', 'Inside spread'),
      old('1515629122892-0RBY5ZSWF7R03DIIWQPY/Inside%2BSpread%2B4.jpg', 2500, 1667, 'Inside spread with a full-bleed image across both pages', 'Inside spread'),
      old('1515629121862-22V49O6KL7XSYQS16JUR/Close%2Bup%2B2.jpg', 1164, 699, 'Close-up of the hand-lettered From the Editor page', 'Detail')]},
  {id: 'gravois-safety-ride', title: 'Gravois Safety Ride poster', client: coalition, kinds: ['brand', 'editorial'], subjects: ['community', 'civic'],
    text: 'Poster for a 12-mile ride along Gravois Avenue. The cross streets spell out the name.', tiles: [[1130, 90, 222]],
    images: [old('1796656429908-FMWHI4DILPPXD1OSVGHZ/Gravois+SR+V3.png', 1200, 1684, 'Purple and cream poster where one orange letter from each street name spells Gravois')]},
  {id: 'terra-stl', title: 'Terra STL', kinds: ['web'], subjects: ['consumer'],
    text: 'Website design proposal for a St. Louis restaurant, pairing atmospheric photography with expressive typography and clear paths to menus and reservations.', tiles: [[480, 336, 360]],
    images: [
      old('1796655314313-Q95A7VF1S28I9CA839DU/terrastl-home-mockup.png', 3000, 1900, 'Terra restaurant website on a desktop browser and a phone', 'Desktop and phone'),
      old('1796655893757-JYWO4LJMAYCPSB1098VC/terrastl-home-scroll.webp', 1296, 898, 'Scrolling through the Terra home page', 'Home page'),
      old('1796655912279-IR76BT7OP2WEE5YEWB3F/terrastl-menu-scroll.webp', 1296, 898, 'Scrolling through the Terra menu page', 'Menu page')]},
  {id: 'fond', title: 'Fond, a Tanooki Labs case study', href: '../tanooki/', kinds: ['product'], subjects: ['consumer'], tiles: [[910, 230, 190]],
    images: [local('fond.webp', 640, 800, 'Two phone screens from the Fond food app')]},
  {id: 'integrative-alignment', title: 'Integrative Alignment website', client: 'Ted Smith', kinds: ['web'], subjects: ['consumer'], live: 'https://tedsmith.life',
    text: 'Website design for a local relationship coach.', tiles: [[60, 435, 300]],
    images: [
      old('1796599361943-KA49FVJ3JBS3MNT9DTFU/Ted-Smith-Homepage-Browser.png', 1586, 992, 'Home page with the line I’m here to guide you toward feeling immensely satisfied in your closest relationships', 'Home'),
      old('1796599361926-UIA7ZKP871C6RW6XX1OZ/Ted-Smith-Calendar-Contact-Browser.png', 1585, 992, 'Calendar and contact page', 'Calendar and contact'),
      old('1796599363143-XZ58K079PO9NBPOKXNIW/Ted-Smith-About-Browser.png', 1586, 992, 'About page', 'About')]},
  {id: 'optical-obfuscations', title: 'Typographic experiments', kinds: ['editorial'], subjects: ['art'],
    text: 'Student work: photographed experiments with type, light and paper.', tiles: [[1160, 473, 192]],
    images: [
      old('1506214043654-DBLTK7TZP7HUK7VPWDM2/ob2.jpg', 500, 755, 'The words Optical Obfuscations on crumpled paper in iridescent light'),
      old('1506214043654-8AASWO5AVHD4D3TLEHP1/ob3.jpg', 500, 755, 'Typographic experiment, second image'),
      old('1506214045270-M0GL2AXSZJ0W9F5B8WC6/ob4.jpg', 500, 755, 'Typographic experiment, third image'),
      old('1506214045364-3MLM2ZD1YQA0JBQ91KNA/ob5.jpg', 500, 755, 'Typographic experiment, fourth image')]},
  {id: 'coalition-cards', title: 'Coalition business cards', client: coalition, kinds: ['brand'], subjects: ['community', 'civic'],
    text: 'Visual identity and business cards for a St. Louis street safety group.', tiles: [[760, 623, 340]],
    images: [old('adaf7210-468e-4113-a545-5e757a46c9cb/CP2+business+card+front+and+back.png', 1536, 1024, 'Blue and white business cards reading We advocate for safer streets, on a yellow surface')]},
  {id: 'distracted', title: 'Distracted?', kinds: ['editorial'], subjects: ['art'],
    text: 'Student work: a magazine layout where the headline scatters across the page.', tiles: [[0, 692, 300]],
    images: [old('1504915136402-5RI2X58X4A188FODZI6A/ty4%2Bcopy.jpg', 1000, 709, 'Magazine spread with the word Distracted broken into three pieces across the page')]},
  {id: 'titan', title: 'Titan, a Cadre5 case study', href: '../titan/', kinds: ['product'], subjects: ['civic'], tiles: [[1090, 929, 262]],
    images: [local('titan.webp', 760, 540, 'Titan dashboard with colored widget columns')]},
  {id: 'talk-about-it', title: 'Talk About It', kinds: ['illustration', 'editorial'], subjects: ['art'],
    text: 'Student work: an illustrated cover for an article on Sex Week at the University of Tennessee, presented as a New York Times Magazine mockup.', tiles: [[400, 1016, 230]],
    images: [old('1504915096694-6UF4ZT0745H3Y5459X1T/SexWeek.jpeg', 750, 908, 'Yellow magazine cover with two red faces speaking behind raised hands')]},
  {id: 'copy-paste-rip-create', title: 'Copy Paste Rip Create', kinds: ['editorial'], subjects: ['art'],
    text: 'Student work: a book exploring remix culture in art and music.', tiles: [[720, 919, 310]],
    images: [
      old('1563850835607-OD75YVAZRFE22J0HSPKP/Slidroom+CPRC+1.png', 2500, 1778, 'Spiral-bound book open to large smeared letters reading Copy Paste Rip Create', 'Title spread'),
      old('1563850830615-L7ERWK9OJZ0CJV3P9AGZ/Slidroom+CPRC+2.png', 2500, 1778, 'Contents page with the letters of Table of Contents scattered in mixed typefaces', 'Table of contents'),
      old('1563850852987-3BIW4YTKBNEPEQJL3Z20/Slidroom+CPRC+3.png', 2500, 1778, 'Inside spread of the book', 'Inside spread'),
      old('1563850856621-UM57I4LEQ3I6AOCVZH9P/Slidroom+CPRC+4.png', 2500, 1778, 'Inside spread of the book', 'Inside spread'),
      old('1563850932556-PC11QILOXSWOE8HP8IKL/Slidroom+CPRC+5.png', 2500, 1778, 'Inside spread of the book', 'Inside spread')]},
  {id: 'union-bike-bus', title: 'Union Boulevard Bike Bus flyer', client: coalition, kinds: ['brand', 'editorial'], subjects: ['community', 'civic'],
    text: 'Flyer for a 16-mile group ride along Union and Goodfellow Boulevards.', tiles: [[90, 984, 210]],
    images: [old('1796599228434-JXGJYRG8X4VQLPODI847/Union+Blvd+Bike+Bus+Flyer+V3.png', 1200, 1684, 'Yellow flyer with bold blue street names joined by route lines, and bicycle wheels at the edges')]},
  {id: 'matovu-website', title: 'Community center website', client: 'MaTovu', kinds: ['web'], subjects: ['community'], live: 'https://www.matovustl.org/',
    text: 'Web design for a local Jewish organization in St. Louis.', tiles: [[1070, 1195, 282]],
    images: [old('063a21aa-45de-4a21-b30b-63e43cb30959/MaTovu+responsive+device+showcase.png', 1536, 1024, 'MaTovu website on a desktop monitor and a phone')]},
  {id: 'phoenix-spring', title: 'Phoenix, Spring 2015', client: 'University of Tennessee', kinds: ['editorial'], subjects: ['art'],
    text: 'Editorial design for the University of Tennessee’s literary arts magazine.', tiles: [[380, 1375, 300]],
    images: [
      old('1515629368146-BW6WT1CH1NTMA336SP68/ph2.jpg', 1500, 957, 'Magazine cover with classical sculpture in blue on deep red, and a brush-lettered Phoenix title', 'Cover'),
      old('1515629367894-WZ36LVBNTV1FU30SDXF2/ph3.jpg', 1500, 1000, 'Inside spread of the magazine', 'Inside spread'),
      old('1515629369794-AKA64JXWM0ZXE4BO2NA2/ph6.jpg', 1500, 1000, 'Inside spread of the magazine', 'Inside spread'),
      old('1515629369759-AP63AZQUBZE0ZK9QJ7YG/ph8.jpg', 1500, 900, 'Close-up of a full-page image inside the magazine', 'Detail'),
      old('1515629370769-D4TKXQNBALRKLOXU5EKY/ph9.jpg', 1500, 1000, 'Inside spread of the magazine', 'Inside spread'),
      old('1515629370668-DXMA6ZIBIU109BUP5OC8/ph11.jpg', 1500, 900, 'Close-up of a hand-lettered title page inside the magazine', 'Detail'),
      old('1515629371725-1K4ZN20JFTZ3X3D3XAFL/ph12.jpg', 1500, 1000, 'Inside spread of the magazine', 'Inside spread')]},
  {id: 'icrw', title: 'ICRW website', client: 'International Center for Research on Women', kinds: ['web'], subjects: ['impact'],
    text: 'Lead designer on the website for a global research institute.', tiles: [[760, 1229, 260]],
    images: [old('b9aace41-bb21-43d6-8beb-9f78eb97fd93/ICRW+8%402x.jpg', 1706, 1029, 'ICRW home page in teal and red, with the headline Where action and insight connect')]},
  {id: 'connecticut-scouts', title: 'Connecticut Rivers Council website', client: 'Boy Scouts of America', kinds: ['web'], subjects: ['community'],
    text: 'Junior designer on the website for a regional scouting council.', tiles: [[1090, 1473, 262]],
    images: [
      old('1506215193654-P39RMUGAZ3UOWWAEV9WA/Mobile+Set+%402x.jpg', 1380, 834, 'Three phone screens from the council website', 'Mobile'),
      old('1506215193557-QY0IJJ0D4CNFWTRNG1E5/Camp+Set+%402x.jpg', 1380, 834, 'Camp pages from the council website', 'Camp pages'),
      old('1506215195419-XPXE59OX3VS4RVC8NQVH/FindUnit%402x.jpg', 1380, 834, 'Find a unit page from the council website', 'Find a unit'),
      old('1506215195446-KO3IQB6THPXCWKKP7KN2/Iconography%402x.jpg', 1380, 834, 'Icon set for the council website', 'Icons')]},
  {id: 'matovu-mailer', title: 'Community mailer', client: 'MaTovu', kinds: ['editorial'], subjects: ['community'],
    text: 'Print mailer for a local Jewish organization in St. Louis.', tiles: [[30, 1360, 250]],
    images: [old('ec800d13-818e-4288-8a37-43b5531b4f4f/MaTovu-Flyer-Mailer.png', 1122, 1402, 'Mailer with community photos in a diamond grid and the words How good it is')]},
  {id: 'grant-finder', title: 'Federal Grant Finder, a US Digital Response case study', href: '../usdr/', kinds: ['product'], subjects: ['civic', 'impact'], tiles: [[400, 1646, 280]],
    images: [local('usdr.webp', 760, 540, 'Grant page with a Grant Activity panel in front')]},
  {id: 'arts-of-the-present', title: 'Arts of the Present', kinds: ['editorial'], subjects: ['art'],
    text: 'Layout study for a magazine’s editorial direction.', tiles: [[760, 1466, 280]],
    images: [
      ['1562611676481-M0YI5XUKPPS1DQDY5SSC', '07', 1785, 1288], ['1562611676290-7X5MD6ZCJ76OXPI1RUUV', '08', 2500, 1803], ['1562611675804-RG8H1BJ5H3LRMY0OC4FP', '09', 1352, 976],
      ['1562611782150-R6XNLHL7G9CCJWPJGRXX', '12', 2500, 1804], ['1562611675410-YDZYW1AW89S8LF050SG9', '11', 2500, 1804], ['1562611674130-ZUW487IANKHNP5AZXRS2', '13', 2500, 1804],
      ['1562611678053-TRWIERGEIE2OJB2ZOO6J', '04', 2500, 1804], ['1562611677280-HB56N5ZTA4SKWZGWP26L', '06', 2500, 1804], ['1562611677117-6K724ZQQZW4L8MKN0WVH', '05', 1217, 878],
      ['1562611679415-81YJT0K2ACNHVI5DKEVL', '01', 2500, 1804], ['1562611678937-4WLRSC7L7V6M0B8E2ZV4', '02', 2500, 1804], ['1562611678575-VZHH0100ALVJ4I17Q3QE', '03', 2500, 1804]
    ].map(([key, page, w, h], i) => old(`${key}/More+Inside+Spreads+3_Page_${page}.jpg`, w, h, i ? 'Magazine spread from the layout study' : 'Magazine spread titled Afghanistan, with a photograph and large opening text'))},
  {id: 'diplomacy-works', title: 'Diplomacy Works website', client: 'J Street', kinds: ['web'], subjects: ['civic'],
    text: 'Led design of the WordPress website for J Street’s Diplomacy Works initiative.', tiles: [[1130, 1711, 222]],
    images: [old('ba572856-8048-42e5-98b1-d4671cd3466f/JStreet-Blog-Mockup.png', 2000, 1500, 'Diplomacy Works blog post in a browser window')]},
  {id: 'fei-invitation', title: 'Party animals invitation', client: 'FEI Knoxville', kinds: ['illustration', 'editorial'], subjects: ['community'],
    text: 'Concept and design for an event invitation at Zoo Knoxville, built around the zoo’s wax-a-matic figures with playful celebratory illustrations.', tiles: [[60, 1753, 290]],
    images: [old('2a03d708-7b1f-4c17-b456-0e8d2cfb5971/1.jpg', 3600, 2400, 'Folded invitation with wax gorilla, elephant and giraffe figures wearing drawn-on party hats and balloons')]},
  {id: 'sugarlands', title: 'Sugarlands website', client: 'Sugarlands Distilling Co.', kinds: ['web'], subjects: ['consumer'],
    text: 'Supporting assets for the distillery’s website.', tiles: [[780, 1748, 270]],
    images: [
      old('1506216645257-B4BRRR8ELJ1WPSRJQLW4/Sugarlands%2BDistillery%2B1.jpg', 1024, 768, 'Sugarlands website with the heading Legendary Shiners above five men in work clothes', 'Legendary Shiners page'),
      old('1506216645313-0UUS3QG8EJWPEUOU25U0/Sugarlands%2BDistillery%2B3.jpg', 1024, 768, 'Decorative brown lettering reading Legendary Shiners', 'Legendary Shiners lettering'),
      old('1506216647509-YWBGV6FLD9IVJUPJF6WX/Sugarlands%2BDistillery%2B4.jpg', 1024, 768, 'Sugarlands whiskey page on a desktop monitor', 'Whiskey page'),
      old('1506216643981-AIPZFHL87IRYE0VVUDTN/Sugarlands%2BWhiskey%2BProject%2BAlt%2B1.jpg', 1024, 686, 'White lettering on brown reading Sugarlands Whiskey Project', 'Whiskey Project lettering')]}
];
