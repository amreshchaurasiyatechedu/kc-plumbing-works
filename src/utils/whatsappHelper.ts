import { BUSINESS_INFO } from '../data/siteData';

export interface GeneralWhatsAppPayload {
  referenceId: string;
  customerName: string;
  mobileNumber: string;
  serviceRequired: string;
  location: string;
  description: string;
  originSection?: string;
}

export interface ProjectWhatsAppPayload {
  referenceId: string;
  contactName: string;
  contactNumber: string;
  projectLocation: string;
  projectType: string;
  numberOfFloors: string;
  constructionStage: 'New Construction' | 'Renovation';
  requiredServices: string[];
  projectDescription: string;
  originSection?: string;
}

export function buildGeneralEnquiryWhatsAppUrl(
  payload: GeneralWhatsAppPayload
): string {
  const lines = [
    `*New Service Enquiry – KC PLUMBING WORKS*`,
    `Origin: Website (${payload.originSection || 'General Service Enquiry Form'})`,
    `Reference ID: ${payload.referenceId}`,
    ``,
    `Customer Name: ${payload.customerName}`,
    `Mobile Number: ${payload.mobileNumber}`,
    `Service Required: ${payload.serviceRequired}`,
    `Location: ${payload.location}`,
    `Work Description: ${payload.description}`,
  ];
  return `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildProjectEnquiryWhatsAppUrl(
  payload: ProjectWhatsAppPayload
): string {
  const lines = [
    `*New Building / Civil Project Enquiry – KC PLUMBING WORKS*`,
    `Origin: Website (${payload.originSection || 'Building & Civil Project Form'})`,
    `Reference ID: ${payload.referenceId}`,
    ``,
    `Name / Company: ${payload.contactName}`,
    `Contact Number: ${payload.contactNumber}`,
    `Project Location: ${payload.projectLocation}`,
    `Project Type: ${payload.projectType}`,
    `Number of Floors: ${payload.numberOfFloors}`,
    `Stage: ${payload.constructionStage}`,
    `Required Services: ${payload.requiredServices.join(', ')}`,
    `Project Details: ${payload.projectDescription}`,
  ];
  return `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Opens a pre-filled WhatsApp chat URL safely using an anchor dispatch
 * (avoids window.open popup blocking inside iframe sandboxes).
 */
export function triggerWhatsAppChat(url: string): void {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
