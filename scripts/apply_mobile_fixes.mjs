import fs from 'node:fs';

// 1. Update index.html
let indexHtml = fs.readFileSync('index.html', 'utf8');

// Update meta viewport
indexHtml = indexHtml.replace(
  '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">'
);

// Enforce overflow-x-hidden on body
indexHtml = indexHtml.replace(
  '<body class="antialiased selection:bg-brand-gold selection:text-white pb-20 lg:pb-0">',
  '<body class="antialiased selection:bg-brand-gold selection:text-white pb-20 lg:pb-0 overflow-x-hidden w-full max-w-full">'
);

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('index.html updated successfully');

// 2. Update landing.css
let landingCss = fs.readFileSync('assets/css/landing.css', 'utf8');

const globalOverflowRule = `/* Prevent horizontal overflow across all mobile screens */
html, body {
  overflow-x: hidden !important;
  max-width: 100vw !important;
  width: 100% !important;
}

img, svg, video, canvas, audio, iframe, embed, object {
  max-width: 100%;
}
`;

if (!landingCss.includes('overflow-x: hidden !important;')) {
  landingCss = globalOverflowRule + '\n' + landingCss;
  fs.writeFileSync('assets/css/landing.css', landingCss, 'utf8');
  console.log('landing.css updated with global overflow rule');
}

// 3. Update admin/index.html
let adminHtml = fs.readFileSync('admin/index.html', 'utf8');

// Update meta viewport
adminHtml = adminHtml.replace(
  '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">'
);

// Enforce overflow-x-hidden on body
adminHtml = adminHtml.replace(
  '<body class="min-h-screen bg-[#070b16] text-slate-100 antialiased selection:bg-brand-gold selection:text-black">',
  '<body class="min-h-screen bg-[#070b16] text-slate-100 antialiased selection:bg-brand-gold selection:text-black overflow-x-hidden w-full max-w-full">'
);

// Admin CSS updates in <style>
const adminStyleTarget = `    /* Custom Scrollbars */`;
const adminResponsiveStyles = `    /* Mobile responsiveness & overflow control */
    html, body {
      overflow-x: hidden !important;
      max-width: 100vw !important;
      width: 100% !important;
    }
    .nav-tab, .status-filter-btn {
      white-space: nowrap !important;
      flex-shrink: 0 !important;
    }
    .overflow-x-auto {
      -webkit-overflow-scrolling: touch !important;
    }
    @media (max-width: 640px) {
      .modal-card-responsive {
        width: calc(100vw - 1rem) !important;
        max-height: 92dvh !important;
        margin: 0.5rem auto !important;
      }
    }
    
    /* Custom Scrollbars */`;

if (adminHtml.includes(adminStyleTarget) && !adminHtml.includes('modal-card-responsive')) {
  adminHtml = adminHtml.replace(adminStyleTarget, adminResponsiveStyles);
}

// Responsive tables: min-width inside overflow-x-auto containers so columns don't crunch
adminHtml = adminHtml.replace(
  '<table class="w-full text-left text-xs border-collapse">',
  '<table class="w-full min-w-[680px] text-left text-xs border-collapse">'
);

// Responsive KPI grids: adapt to 1 col on small mobile screens
adminHtml = adminHtml.replace(
  '<div class="grid grid-cols-2 lg:grid-cols-4 gap-4">',
  '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">'
);

// Secondary KPI grid in analytics
adminHtml = adminHtml.replace(
  '<div class="grid grid-cols-2 lg:grid-cols-4 gap-4">',
  '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">'
);

// Notification dropdown sizing on mobile
adminHtml = adminHtml.replace(
  'w-80 sm:w-96 bg-[#111827]',
  'w-[calc(100vw-2rem)] max-w-sm sm:w-96 bg-[#111827]'
);

fs.writeFileSync('admin/index.html', adminHtml, 'utf8');
console.log('admin/index.html updated successfully');

