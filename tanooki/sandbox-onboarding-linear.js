import {PrototypeViewer,prototypeLink} from './onboarding-viewer.js?v=copy-edit1';
import {initializePathViewer} from './responsive.js?v=linear5';
import {initializeTabOverflow} from '../shared/responsive-viewers.js?v=tab-overflow1';


export function SandboxOnboardingLinear() {
 return `<section id="sandbox-onboarding-linear" class="sandbox-example" aria-labelledby="sandbox-onboarding-linear-title"><h2 id="sandbox-onboarding-linear-title" class="type-display-h3">Onboarding — linear tabs (tinted)</h2>${PrototypeViewer({idPrefix:'linear-',modifier:'onboarding-linear',rationaleClass:'type-body-small'})}</section>`;
}

// Same viewer logic as the case study; only the layout options differ.
export function initializeOnboardingLinear() {
 const root = document.querySelector('#sandbox-onboarding-linear');
 initializePathViewer(root.querySelector('.prototype-viewer'), {rationaleInPanel: true, aside: prototypeLink});
 initializeTabOverflow(root);
}
