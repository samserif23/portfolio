import {PrototypeViewer} from './onboarding-viewer.js?v=linear3';
import {initializePathViewer} from './responsive.js?v=linear3';
import {initializeTabOverflow} from '../shared/responsive-viewers.js?v=tab-overflow1';

// Disabled until the prototype is published.
const prototypeLink = `<a class="linear-prototype-link" role="link" aria-disabled="true" title="Coming soon"><span>Live Prototype</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></a>`;

export function SandboxOnboardingLinear() {
 return `<section id="sandbox-onboarding-linear" class="sandbox-example" aria-labelledby="sandbox-onboarding-linear-title"><h2 id="sandbox-onboarding-linear-title" class="type-display-h3">Onboarding — linear tabs (tinted)</h2>${PrototypeViewer({idPrefix:'linear-',modifier:'onboarding-linear',rationaleClass:'type-body-small'})}</section>`;
}

// Same viewer logic as the case study; only the layout options differ.
export function initializeOnboardingLinear() {
 const root = document.querySelector('#sandbox-onboarding-linear');
 initializePathViewer(root.querySelector('.prototype-viewer'), {rationaleInPanel: true, aside: prototypeLink});
 initializeTabOverflow(root);
}
