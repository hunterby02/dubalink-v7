import type { Service } from '../data/services';

export interface EnquiryContext {
  service?: string;
  source: string;
  page: string;
  referrer?: string;
  timestamp: string;
}

export function buildEnquiryContext(serviceId?: string, source: string = 'general'): EnquiryContext {
  const serviceNames: Record<string, string> = {
    'digital-presence': 'Digital Presence Setup',
    'social-media': 'Social Media & Profile Management',
    'website-development': 'Website Design & Development',
    'crm-automation': 'CRM, Lead Management & Automation',
    'digital-growth': 'Digital Growth & Business Solutions',
    'branding': 'Branding & Creative Design',
    'whatsapp-business': 'WhatsApp Business Setup & Enquiry Flow',
    'google-business': 'Google Business Growth',
  };

  return {
    service: serviceId ? serviceNames[serviceId] : undefined,
    source,
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    referrer: typeof document !== 'undefined' ? document.referrer : undefined,
    timestamp: new Date().toISOString(),
  };
}

export function buildWhatsAppUrl(context: EnquiryContext, customMessage?: string): string {
  const basePhone = '971562232910';
  let message = customMessage || 'Hi DUBALINK, I\'d like to know more about your services.';

  if (context.service) {
    message = `Hi DUBALINK, I'm interested in your ${context.service} service. Could you tell me more?`;
  }

  if (context.page && context.page !== '/') {
    message += ` (From: ${context.page})`;
  }

  return `https://wa.me/${basePhone}?text=${encodeURIComponent(message)}`;
}

export function buildEmailUrl(context: EnquiryContext, customSubject?: string): string {
  const email = 'info@dubalink.ae';
  const subject = customSubject || `Enquiry from DUBALINK Website - ${context.service || 'General'}`;
  const body = `Hello DUBALINK team,\n\nI'd like to enquire about ${context.service || 'your services'}.\n\nPage: ${context.page}\nTime: ${context.timestamp}\n\nPlease contact me at your earliest convenience.\n\nThank you.`;

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildPhoneUrl(): string {
  return 'tel:+971562232910';
}