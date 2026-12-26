import {TitanFigure,TitanSplit,TitanSection} from './titan-blocks.js?v=v1review';

function exhibit(name,alt,options){
 return TitanFigure(`dashboard/dashboard-${name}.png`,alt,'',{frame:false,...options});
}

function DashboardIntro(){
 return TitanSection({id:'dashboard',background:'fafafa',content:TitanSplit(
  `<h2 id="dashboard-title" class="type-display-h2">Dashboard: Giving users a centralized view of their work.</h2>`,
  `<p>As Titan expanded, users struggled to keep track of their assignments, upcoming deadlines, and team progress. They navigated multiple modules to find relevant information or relied on managers to generate reports through Tableau.</p>
   <p>We spoke with individual contributors, managers, and executive leadership to understand what information they needed to make informed decisions about their work.</p>
   <p>Three questions emerged:</p>
   <ul class="dashboard-questions">
    <li>What needs my attention right now?</li>
    <li>What are my upcoming priorities?</li>
    <li>What are my organization's priorities?</li>
   </ul>`
 )+exhibit('task-radar','Task radar showing the work users need to track',{width:'ten-center'})});
}

function Explorations(){
 return TitanSection({id:'dashboard-explorations',background:'ffffff',content:TitanSplit('',
  `<h3 id="dashboard-explorations-title" class="copy-review-new type-h3">Finding the right home for the dashboard</h3>
   <p class="copy-review-new">Alongside another designer, I explored two approaches to bringing dashboard functionality into Titan.</p>`
 )+`<div class="dashboard-comparison">
  <article>
   <h4 class="copy-review-new type-h4">First exploration: Embedded widgets</h4>
   <p class="copy-review-new">We initially explored placing widgets within existing module pages, giving users contextual information about their workload. However, users would still have to navigate between modules to get an overview of their work.</p>
   ${exhibit('first-pass','Widgets embedded in a Titan module')}
  </article>
  <article>
   <h4 class="copy-review-new type-h4">Second exploration: Standalone dashboard</h4>
   <p>We moved toward a centralized dashboard with independent widgets. This addressed the navigation problem, but user feedback indicated a preference for a more structured layout with clearer information hierarchy.</p>
   ${exhibit('second-pass','Standalone dashboard with independent widgets')}
  </article>
 </div>`});
}

function Workshop(){
 return TitanSection({id:'dashboard-workshop',background:'fafafa',content:TitanSplit('',
  `<h3 id="dashboard-workshop-title" class="type-h3">Defining priorities with users</h3>
   <p>After the initial explorations, I took over as the sole designer on the dashboard initiative.</p>
   <p>Our team held a workshop with users to better understand what information the dashboard should surface and how users would interact with it. I helped facilitate discussions and prioritization exercises that informed the dashboard's requirements.</p>
   <table class="dashboard-needs type-body">
    <caption>Three needs emerged:</caption>
    <thead><tr><th scope="col">User need</th><th scope="col">Design implication</th></tr></thead>
    <tbody>
     <tr><td>A single location for monitoring work across modules</td><td>Centralized dashboard</td></tr>
     <tr><td>Access to the records behind each visualization</td><td>Interactive widgets and record previews</td></tr>
     <tr><td>Ability to share information with colleagues</td><td>Dashboard sharing and CSV exports</td></tr>
    </tbody>
   </table>`
 )+exhibit('workshop','Dashboard workshop notes and prioritization exercise')});
}

function DashboardDesign(){
 return TitanSection({id:'dashboard-design',background:'ffffff',content:TitanSplit('',
  `<h3 id="dashboard-design-title" class="copy-review-new type-h3">Organizing information around users' priorities</h3>
   <p class="copy-review-new">Drawing on user feedback, I developed a column-based layout that organized information into distinct, customizable groups. Users could scan multiple categories of information on a single page, with the flexibility to organize their dashboards around their individual responsibilities.</p>`
 )+exhibit('final','Final dashboard organized into customizable columns')+
 exhibit('record-preview','Expanded record preview within the dashboard')+
 TitanSplit('',`<p class="copy-review-new">I also incorporated record previews within widgets, allowing users to move from an overview of their work to the underlying records without navigating away from the dashboard.</p>`,'dashboard-takeaway')});
}

function Widgets(){
 return TitanSection({id:'dashboard-widgets',background:'fafafa',content:TitanSplit('',
  `<h3 id="dashboard-widgets-title" class="type-h3">Making room for new information and visualizations</h3>
   <p>As Titan continued to expand, we needed a dashboard that could accommodate new datasets without introducing inconsistent interactions.</p>
   <p>I developed reusable patterns for widget headers, tables, and filtering, giving us a consistent foundation for adding new visualizations.</p>`
 )+exhibit('add-widget','Interface for adding a widget to a dashboard')+
 TitanSplit('','<p>Users could add, remove, and configure widgets to tailor the dashboard to their needs.</p>','dashboard-takeaway')});
}

function DashboardOutcome(){
 return TitanSection({id:'dashboard-outcome',background:'000000',className:'titan-dark',content:TitanSplit(
  '<p class="type-eyebrow copy-review-new">Outcome</p>',
  `<p class="type-eyebrow copy-review-new">Part 2 · Dashboard</p>
   <h3 id="dashboard-outcome-title" class="copy-review-new type-h3">Early adoption of a centralized workspace.</h3>
   <p class="copy-review-new">The dashboard launched in October 2023, with early signs of adoption through page views, engagement, sharing, and exporting.</p>
   <p class="copy-review-new">By bringing reporting capabilities into Titan, we gave users a way to monitor their work without relying on a separate reporting platform. I left Cadre5 shortly after launch, before longer-term usability and efficiency could be evaluated.</p>`,
  'titan-outcome'
 )});
}

export function DashboardChapter(){
 return DashboardIntro()+Explorations()+Workshop()+DashboardDesign()+Widgets()+DashboardOutcome();
}
