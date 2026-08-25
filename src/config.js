// Central place for business details used across the site.
// Update here if contact info changes.

export const PHONE_PRIMARY = '918830739938';       // used for tel: / wa.me links (with country code)
export const PHONE_DISPLAY_PRIMARY = '88307 39938'; // shown to users

export const WHATSAPP_LINK = `https://wa.me/${PHONE_PRIMARY}`;

export const CONTACT_EMAIL = 'info@sharayuxraydiagnostic.com'; // dummy — replace with real email later

export const BUSINESS_NAME = 'Sharayu X-Ray Diagnostic, Pune';
export const TAGLINE = 'Portable Diagnostics, Delivered With Care';

export const SERVICE_AREAS = ['PCMC (Pimpri-Chinchwad)', 'PMC (Pune City)'];

export const SERVICES = [
  {
    id: 'portable-xray',
    name: 'Portable X-Ray at Home',
    short: 'Digital X-Ray done at your doorstep — chest, spine, limbs and more.',
    description: 'Our technicians bring a fully digital portable X-Ray unit to your home, ideal for bedridden or elderly patients who cannot travel. Reports are shared quickly with a radiologist for interpretation.',
    icon: 'xray',
  },
  {
    id: 'ecg',
    name: 'ECG at Home',
    short: 'Accurate ECG testing in the comfort of your home, any time of day.',
    description: 'A trained technician visits your home with a portable ECG machine to record your heart activity, with results made available promptly.',
    icon: 'ecg',
  },
  {
    id: 'blood-test',
    name: 'Blood Test Home Collection',
    short: 'Sample collection at home by trained phlebotomists, hygienically done.',
    description: 'Skip the queue at the lab — our phlebotomists collect blood samples safely at your home and get them tested at certified labs.',
    icon: 'blood',
  },
];
