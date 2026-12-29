import {TitanFigure,TitanSplit,TitanSection} from './titan-blocks.js?v=qa1';

function exhibit(name,alt,options){
 return TitanFigure(`dashboard/dashboard-${name}.webp`,alt,'',{frame:false,...options});
}

function DashboardIntro(){
 return TitanSection({id:'dashboard',background:'fafafa',content:TitanSplit(
  `<h2 id="dashboard-title" class="type-display-h2">Dashboard: Giving users a centralized view of their work.</h2>`,
  `<p>As Titan expanded, users struggled to keep track of their assignments, upcoming deadlines, and team progress. They either searched through multiple modules or relied on managers to generate Tableau reports.</p>
   <p>We spoke with individual contributors, managers, and executive leadership about the information they needed to make decisions. Three questions emerged:</p>
   <ul class="dashboard-questions">
    <li>What needs my attention right now?</li>
    <li>What are my upcoming priorities?</li>
    <li>What are my organization’s priorities?</li>
   </ul>`
 )+TitanFigure('dashboard/dashboard-task-radar.webp','Chart placing tasks for individual contributors, managers, and executives by scope, from personal to division, and by time, from now to the future','How work differs by role, from an individual’s tasks today to a division’s long-term planning.',{width:'ten-center',frame:false})});
}

function Explorations(){
 return TitanSection({id:'dashboard-explorations',background:'ffffff',content:TitanSplit('',
  `<h3 id="dashboard-explorations-title" class="type-h3">Finding the right home for the dashboard</h3>
   <p>Another designer and I explored two ways to bring a dashboard into Titan.</p>`
 )+`<div class="dashboard-comparison">
  <article>
   <h4 class="type-h4">First exploration: Embedded widgets</h4>
   <p>We first tried placing widgets on existing module pages, close to the related work. But users would still have had to move between modules to see their overall workload.</p>
   ${exhibit('first-pass','Widgets embedded in a Titan module')}
  </article>
  <article>
   <h4 class="type-h4">Second exploration: Standalone dashboard</h4>
   <p>We then moved to a central dashboard with independent widgets. That solved the navigation problem, but users told us they wanted a clearer, more structured layout.</p>
   ${exhibit('second-pass','Standalone dashboard with independent widgets')}
  </article>
 </div>`});
}

function Workshop(){
 return TitanSection({id:'dashboard-workshop',background:'fafafa',content:TitanSplit('',
  `<h3 id="dashboard-workshop-title" class="type-h3">Defining priorities with users</h3>
   <p>After those explorations, I took over as the sole designer on the dashboard. Our team held a workshop with users to learn what it should show and how they would use it, and I helped facilitate the discussions and prioritization exercises that shaped its requirements.</p>
   <table class="dashboard-needs type-body">
    <caption>Three needs emerged:</caption>
    <thead><tr><th scope="col">User need</th><th scope="col">Design implication</th></tr></thead>
    <tbody>
     <tr><td>A single location for monitoring work across modules</td><td>Centralized dashboard</td></tr>
     <tr><td>Access to the records behind each visualization</td><td>Interactive widgets and record previews</td></tr>
     <tr><td>Ability to share information with colleagues</td><td>Dashboard sharing and CSV exports</td></tr>
    </tbody>
   </table>`
 )+TitanFigure('dashboard/dashboard-workshop-blank.webp','Workshop board with prompts on data and visualization, the current Tableau setup, and usage and workflow; sticky notes are blank','Workshop structure; responses removed.',{frame:false})});
}

function DashboardDesign(){
 return TitanSection({id:'dashboard-design',background:'ffffff',content:TitanSplit('',
  `<h3 id="dashboard-design-title" class="type-h3">Organizing information around users’ priorities</h3>
   <p>I organized the dashboard around the three questions users raised during discovery. Each became a dedicated column, helping users distinguish between immediate responsibilities, upcoming deadlines, and organizational priorities. Within each column, users could customize widgets around their individual needs.</p>`
 )+exhibit('final','Final dashboard with columns for my to-dos, items coming due and overdue, and my organization, and a filter open on one widget')+
 exhibit('record-preview','Expanded record preview within the dashboard')+
 TitanSplit('',`<p>I also added record previews to the widgets, so users could go from the overview to the underlying records without leaving the dashboard.</p>`,'dashboard-takeaway')});
}

function Widgets(){
 return TitanSection({id:'dashboard-widgets',background:'fafafa',content:TitanSplit('',
  `<h3 id="dashboard-widgets-title" class="type-h3">Making room for new information and visualizations</h3>
   <p>As Titan expanded, the dashboard had to take on new datasets without each one behaving differently. I developed reusable patterns for widget headers, tables, and filters that we could build on as we added visualizations.</p>`
 )+exhibit('add-widget','Interface for adding a widget to a dashboard')+
 TitanSplit('','<p>Users could add, remove, and configure widgets to tailor the dashboard to their needs.</p>','dashboard-takeaway')});
}

function DashboardOutcome(){
 return TitanSection({id:'dashboard-outcome',background:'accent',className:'titan-dark',content:TitanSplit(
  '<p class="type-eyebrow">Outcome</p>',
  `<h3 id="dashboard-outcome-title" class="type-h3">Early adoption of a centralized workspace.</h3>
   <p>The dashboard launched in September 2023, and page views, sharing, and exports showed early signs of adoption.</p>
   <p>Users could now see urgent assignments, upcoming deadlines, and team progress in Titan, then preview the records behind each widget without switching to a separate reporting tool.</p>`,
  'titan-outcome'
 )});
}

export function DashboardChapter(){
 return DashboardIntro()+Explorations()+Workshop()+DashboardDesign()+Widgets()+DashboardOutcome();
}
