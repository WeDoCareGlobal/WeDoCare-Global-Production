// HubSpot Configuration - DO NOT COMMIT
// Copy to config.local.js and add to .gitignore

window.HUBSPOT_CONFIG = {
  portalId: '3655213',
  formId: '3161234',
  formEndpoint: 'https://forms.hubspot.com/oneform/',
  // Optional: form fields mapping
  fieldMap: {
    name: 'firstname',
    email: 'email',
    interest: 'topic',
    message: 'message'
  }
};

// Environment detection
window.IS_PRODUCTION = window.location.hostname !== 'localhost' && 
                       window.location.hostname !== '127.0.0.1';