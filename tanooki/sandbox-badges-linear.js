import {ElevatedStatusViewer,initializeBadgeExhibit} from './elevated-status.js?v=badges-linear1';
import {initializeTabOverflow} from '../shared/responsive-viewers.js?v=tab-overflow1';

// Brightlines badge problems exhibit with linear tabs. Same markup and logic as the case study; only the options differ.
export function SandboxBadgesLinear() {
 return `<section id="sandbox-badges-linear" class="sandbox-example" aria-labelledby="sandbox-badges-linear-title"><h2 id="sandbox-badges-linear-title" class="type-display-h3">Brightlines badges — linear tabs (tinted)</h2>${ElevatedStatusViewer({id:'sandbox-badges-linear-exhibit',idPrefix:'linear-',modifier:'review-linear'})}</section>`;
}

export function initializeBadgesLinear() {
 const root = document.querySelector('#sandbox-badges-linear');
 initializeBadgeExhibit(root.querySelector('.review-exhibit'), {desktopMin:0});
 initializeTabOverflow(root);
}
