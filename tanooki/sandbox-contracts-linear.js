import {ElevatedContracts,initializeElevatedContracts} from './elevated-contracts.js?v=contracts-linear1';
import {initializeTabOverflow} from '../shared/responsive-viewers.js?v=tab-overflow1';

// Brightlines contracts viewer with linear tabs. Same markup and logic as the case study; only the options differ.
export function SandboxContractsLinear() {
 return `<section id="sandbox-contracts-linear" class="sandbox-example brightlines-sandbox" aria-labelledby="sandbox-contracts-linear-title"><h2 id="sandbox-contracts-linear-title" class="type-display-h3">Brightlines contracts — linear tabs (tinted)</h2>${ElevatedContracts({id:'sandbox-contracts-linear-exhibit',idPrefix:'linear-',modifier:'contracts-linear',defaultIndex:0})}</section>`;
}

export function initializeContractsLinear() {
 const root = document.querySelector('#sandbox-contracts-linear');
 initializeElevatedContracts(root.querySelector('.review-exhibit'), {idPrefix:'linear-', defaultIndex:0, equalize:true});
 initializeTabOverflow(root);
}
