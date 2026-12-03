import fs from 'fs';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { preloadAllRoutesForSSR } from '../src/App';
import { ROUTE_DATES, SITE_ORIGIN } from '../src/config';
import { FAQ_ITEMS } from '../src/data/samples';
import { ViewState } from '../src/types';

interface PageConfig {
  path: string;
  view: ViewState;
  title: string;
  description: string;
  canonical: string;
  expectedH1: string;
  isArticle?: boolean;
  breadcrumb?: { name: string; url: string }[];
}

const PAGES: PageConfig[] = [
  {
    path: '/',
    view: 'home',
    title: 'Free Background Remover & Color Changer | CutColor',
    description:
      'Remove photo backgrounds, download transparent PNGs, or add a solid color. Free in-browser processing, no signup, and no watermark.',
    canonical: `${SITE_ORIGIN}/`,
    expectedH1: 'Free Background Remover',
  },
  {
    path: '/how-it-works',
    view: 'how-it-works',
    title: 'How CutColor Works — In-Browser Background Removal Pipeline | CutColor',
    description:
      'Explore how CutColor runs neural segmentation (isnet_fp16) in browser memory via WebAssembly with zero server photo uploads.',
    canonical: `${SITE_ORIGIN}/how-it-works`,
    expectedH1: 'How CutColor Works: In-Browser Background Removal Pipeline',
    isArticle: true,
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'How It Works', url: `${SITE_ORIGIN}/how-it-works` },
    ],
  },
  {
    path: '/about',
    view: 'about',
    title: 'About CutColor — Client-Side Background Removal Architecture',
    description:
      "Explore CutColor's client-side architecture using ONNX Runtime, WebAssembly, and HTML5 Canvas for fast, private in-browser background removal.",
    canonical: `${SITE_ORIGIN}/about`,
    expectedH1: 'About CutColor',
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'About', url: `${SITE_ORIGIN}/about` },
    ],
  },
  {
    path: '/contact',
    view: 'contact',
    title: 'Contact & Feedback — CutColor Support & Bug Reports',
    description:
      'Submit feedback, feature ideas, edge-case reports, or bug notifications to the CutColor team.',
    canonical: `${SITE_ORIGIN}/contact`,
    expectedH1: 'Contact &amp; Feedback',
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'Contact & Feedback', url: `${SITE_ORIGIN}/contact` },
    ],
  },
  {
    path: '/privacy',
    view: 'privacy',
    title: 'Privacy Policy — CutColor Local Processing & Cookie Disclosures',
    description:
      'Learn how CutColor processes images locally in browser memory via WebAssembly without uploading photos, and review Google AdSense cookie disclosures.',
    canonical: `${SITE_ORIGIN}/privacy`,
    expectedH1: 'CutColor Privacy Policy',
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'Privacy Policy', url: `${SITE_ORIGIN}/privacy` },
    ],
  },
  {
    path: '/terms',
    view: 'terms',
    title: 'Terms of Use — CutColor Background Remover & Color Changer',
    description:
      "Terms of use, open-source AGPLv3 attribution, and acceptable use guidelines for CutColor's free client-side image editing application.",
    canonical: `${SITE_ORIGIN}/terms`,
    expectedH1: 'CutColor Terms of Use',
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'Terms of Use', url: `${SITE_ORIGIN}/terms` },
    ],
  },
  {
    path: '/how-to-make-a-background-transparent',
    view: 'transparent-png-guide',
    title: 'Make a Photo Background Transparent | CutColor',
    description:
      'Remove an image background and export a transparent PNG. Learn how alpha works and how to check your downloaded file.',
    canonical: `${SITE_ORIGIN}/how-to-make-a-background-transparent`,
    expectedH1: 'Make a Photo Background Transparent',
    isArticle: true,
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'How It Works', url: `${SITE_ORIGIN}/how-it-works` },
      { name: 'Transparent PNG Guide', url: `${SITE_ORIGIN}/how-to-make-a-background-transparent` },
    ],
  },
  {
    path: '/white-background-for-product-photos',
    view: 'white-background-guide',
    title: 'Add a White Background to Product Photos | CutColor',
    description:
      'Remove a product photo background, choose pure white (#FFFFFF), review the edges, and export your image.',
    canonical: `${SITE_ORIGIN}/white-background-for-product-photos`,
    expectedH1: 'Add a White Background to Product Photos',
    isArticle: true,
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'How It Works', url: `${SITE_ORIGIN}/how-it-works` },
      {
        name: 'White Background for Product Photos',
        url: `${SITE_ORIGIN}/white-background-for-product-photos`,
      },
    ],
  },
  {
    path: '/change-photo-background-color',
    view: 'change-color-guide',
    title: 'Change Photo Background Color Online | CutColor',
    description:
      'Remove a photo background, choose from 17 solid colors or a custom HEX value, then export your image as PNG or JPG.',
    canonical: `${SITE_ORIGIN}/change-photo-background-color`,
    expectedH1: 'Change a Photo Background Color Online',
    isArticle: true,
    breadcrumb: [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'How It Works', url: `${SITE_ORIGIN}/how-it-works` },
      {
        name: 'Change Photo Background Color',
        url: `${SITE_ORIGIN}/change-photo-background-color`,
      },
    ],
  },
];

function generateSitemapXml(): string {
  const urlEntries = Object.entries(ROUTE_DATES)
    .map(([routePath, meta]) => {
      const loc = routePath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${routePath}`;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${meta.dateModified}</lastmod>`,
        `    <changefreq>${meta.changefreq}</changefreq>`,
        `    <priority>${meta.priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
}

async function prerenderAllPages() {
  console.log('⚡ Starting CutColor static pages prerender pipeline...');
  await preloadAllRoutesForSSR();

  const distIndexPath = path.resolve('dist', 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    console.error('❌ dist/index.html not found! Run "vite build" first.');
    process.exit(1);
  }

  let baseHtmlTemplate = fs.readFileSync(distIndexPath, 'utf-8');
  const rootRegex = /<div id="root">[\s\S]*?<\/div>/;

  // Strip any residual Google Fonts links if present
  baseHtmlTemplate = baseHtmlTemplate.replace(
    /<link[^>]*href="https:\/\/fonts\.(googleapis|gstatic)\.com[^"]*"[^>]*>\s*/gi,
    ''
  );

  // Locate and inline generated CSS bundle(s) to eliminate render-blocking stylesheet requests
  const cssLinkRegex = /<link\s+[^>]*rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/gi;
  let cssMatch: RegExpExecArray | null;
  const cssLinksToReplace: { fullTag: string; cssContent: string; href: string }[] = [];

  while ((cssMatch = cssLinkRegex.exec(baseHtmlTemplate)) !== null) {
    const fullTag = cssMatch[0];
    const href = cssMatch[1];
    if (href.startsWith('/')) {
      const cssFilePath = path.resolve('dist', href.slice(1));
      if (fs.existsSync(cssFilePath)) {
        const cssContent = fs.readFileSync(cssFilePath, 'utf-8').trim();
        cssLinksToReplace.push({ fullTag, cssContent, href });
      }
    }
  }

  for (const item of cssLinksToReplace) {
    baseHtmlTemplate = baseHtmlTemplate.replace(
      item.fullTag,
      `<style data-inlined-css="${item.href}">${item.cssContent}</style>`
    );
    console.log(`✓ Inlined render-blocking CSS bundle ${item.href} (${item.cssContent.length} bytes) directly into <head>`);
  }

  if (/<link\s+[^>]*rel="stylesheet"/i.test(baseHtmlTemplate)) {
    console.error('❌ Render-blocking <link rel="stylesheet"> still present in baseHtmlTemplate!');
    process.exit(1);
  }
  if (/fonts\.(googleapis|gstatic)\.com/i.test(baseHtmlTemplate)) {
    console.error('❌ Google Fonts reference still present in baseHtmlTemplate!');
    process.exit(1);
  }

  for (const page of PAGES) {
    console.log(`\n📄 Prerendering [${page.path}] (view: ${page.view})...`);

    const renderedApp = renderToString(React.createElement(App, { initialView: page.view } as any));

    // Verify exactly one primary H1 and expected heading content
    const h1Matches = renderedApp.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
    if (!h1Matches || h1Matches.length !== 1) {
      console.error(`❌ Page ${page.path} does not have exactly one H1 tag! Found: ${h1Matches ? h1Matches.length : 0}`);
      process.exit(1);
    }

    if (!h1Matches[0].includes(page.expectedH1)) {
      console.error(`❌ Page ${page.path} H1 does not contain expected text "${page.expectedH1}". Got: ${h1Matches[0]}`);
      process.exit(1);
    }
    console.log(`  ✓ Verified exactly 1 primary H1: "${page.expectedH1}"`);

    // Verify zero Material Symbols / Icons spans remain in rendered markup
    if (renderedApp.includes('material-symbols') || renderedApp.includes('material-icons')) {
      console.error(`❌ Page ${page.path} still contains material-symbols or material-icons class!`);
      process.exit(1);
    }

    // Verify all <img> tags have a valid, non-empty src pointing to an existing file in public/
    const imgTags = renderedApp.match(/<img\b[^>]*>/gi) || [];
    for (const imgTag of imgTags) {
      const srcMatch = imgTag.match(/\bsrc="([^"]*)"/i);
      if (!srcMatch || !srcMatch[1] || srcMatch[1].trim() === '') {
        console.error(`❌ Page ${page.path} contains an <img> with empty or missing src: ${imgTag}`);
        process.exit(1);
      }
      const imgSrc = srcMatch[1].trim();
      if (imgSrc.startsWith('/')) {
        const publicAssetPath = path.resolve('public', imgSrc.slice(1));
        if (!fs.existsSync(publicAssetPath) || fs.statSync(publicAssetPath).size === 0) {
          console.error(`❌ Page ${page.path} references missing or 0-byte local image: ${imgSrc}`);
          process.exit(1);
        }
      }
    }
    console.log(`  ✓ Verified all ${imgTags.length} <img> tags have valid non-empty src attributes`);

    if (page.view === 'home') {
      const normalizedHtml = renderedApp
        .replace(/&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&');
      const allFaqsPresent = FAQ_ITEMS.every(
        faq => normalizedHtml.includes(faq.question) && normalizedHtml.includes(faq.answer)
      );
      if (!allFaqsPresent) {
        console.error('❌ Homepage missing some FAQ items in prerender.');
        process.exit(1);
      }
      console.log(`  ✓ Verified all ${FAQ_ITEMS.length} FAQ questions and answers in homepage markup`);
    }

    let pageHtml = baseHtmlTemplate;

    // 1. Title tag
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${page.title}</title>`);

    // 2. Meta description
    pageHtml = pageHtml.replace(
      /<meta\s+name="description"\s+content="[^"]*"/i,
      `<meta name="description" content="${page.description}"`
    );

    // 3. Canonical link
    pageHtml = pageHtml.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"/i,
      `<link rel="canonical" href="${page.canonical}"`
    );

    // 4. OpenGraph tags
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"/i,
      `<meta property="og:title" content="${page.title}"`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"/i,
      `<meta property="og:description" content="${page.description}"`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"/i,
      `<meta property="og:url" content="${page.canonical}"`
    );

    // 5. Twitter tags
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"/i,
      `<meta name="twitter:title" content="${page.title}"`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"/i,
      `<meta name="twitter:description" content="${page.description}"`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"/i,
      `<meta name="twitter:url" content="${page.canonical}"`
    );

    // 6. Schema.org Structured Data: Inject BreadcrumbList (and Article for guide pages using ROUTE_DATES)
    if (page.breadcrumb && page.breadcrumb.length > 0) {
      const routeDates = ROUTE_DATES[page.path] || {
        datePublished: '2026-11-15',
        dateModified: '2026-12-03',
      };

      const breadcrumbNode = {
        '@type': 'BreadcrumbList',
        itemListElement: page.breadcrumb.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: item.url,
        })),
      };

      const structuredDataPayload = page.isArticle
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              breadcrumbNode,
              {
                '@type': 'Article',
                headline: page.title,
                description: page.description,
                mainEntityOfPage: {
                  '@type': 'WebPage',
                  '@id': page.canonical,
                },
                author: {
                  '@type': 'Organization',
                  name: 'CutColor',
                  url: `${SITE_ORIGIN}/`,
                },
                publisher: {
                  '@type': 'Organization',
                  name: 'CutColor',
                  url: `${SITE_ORIGIN}/`,
                  logo: {
                    '@type': 'ImageObject',
                    url: `${SITE_ORIGIN}/favicon.svg`,
                  },
                },
                datePublished: routeDates.datePublished,
                dateModified: routeDates.dateModified,
              },
            ],
          }
        : {
            '@context': 'https://schema.org',
            ...breadcrumbNode,
          };

      const jsonLdString = JSON.stringify(structuredDataPayload, null, 2);
      pageHtml = pageHtml.replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json">\n${jsonLdString}\n    </script>`
      );
    }

    // Validate JSON-LD syntax on every prerendered page
    const jsonLdMatches = pageHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi) || [];
    for (const block of jsonLdMatches) {
      const inner = block.replace(/<script type="application\/ld\+json">/i, '').replace(/<\/script>/i, '').trim();
      JSON.parse(inner);
    }
    console.log(`  ✓ Validated ${jsonLdMatches.length} JSON-LD structured data block(s)`);

    // 7. Inject prerendered content into <div id="root">...</div>
    pageHtml = pageHtml.replace(rootRegex, `<div id="root">${renderedApp}</div>`);

    // Write file outputs
    if (page.path === '/') {
      fs.writeFileSync(distIndexPath, pageHtml, 'utf-8');
      console.log(`  ✓ Written to dist/index.html (${pageHtml.length} bytes)`);
    } else {
      const routeFolder = path.resolve('dist', page.path.slice(1));
      if (!fs.existsSync(routeFolder)) {
        fs.mkdirSync(routeFolder, { recursive: true });
      }
      const routeIndexPath = path.join(routeFolder, 'index.html');
      const flatHtmlPath = path.resolve('dist', `${page.path.slice(1)}.html`);

      fs.writeFileSync(routeIndexPath, pageHtml, 'utf-8');
      fs.writeFileSync(flatHtmlPath, pageHtml, 'utf-8');
      console.log(`  ✓ Written to dist${page.path}/index.html and dist${page.path}.html (${pageHtml.length} bytes)`);
    }
  }

  // Synchronize public/sitemap.xml and dist/sitemap.xml from shared ROUTE_DATES
  const sitemapXml = generateSitemapXml();
  fs.writeFileSync(path.resolve('public', 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.resolve('dist', 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log('\n✓ Synchronized public/sitemap.xml and dist/sitemap.xml from shared ROUTE_DATES');

  // Verify dist/ads.txt exists and contains the exact AdSense publisher record
  const distAdsTxtPath = path.resolve('dist', 'ads.txt');
  const requiredAdsRecord = 'google.com, pub-6848191601714172, DIRECT, f08c47fec0942fa0';
  if (!fs.existsSync(distAdsTxtPath)) {
    fs.writeFileSync(distAdsTxtPath, `${requiredAdsRecord}\n`, 'utf-8');
  } else {
    const existingAdsTxt = fs.readFileSync(distAdsTxtPath, 'utf-8');
    if (!existingAdsTxt.includes(requiredAdsRecord)) {
      const trimmed = existingAdsTxt.trim();
      fs.writeFileSync(
        distAdsTxtPath,
        trimmed ? `${trimmed}\n${requiredAdsRecord}\n` : `${requiredAdsRecord}\n`,
        'utf-8'
      );
    }
  }
  console.log(`✓ Verified dist/ads.txt contains exact publisher record: "${requiredAdsRecord}"`);

  console.log(`\n🎉 Prerendering completed successfully for all ${PAGES.length} public routes!`);
}

prerenderAllPages().catch(err => {
  console.error('❌ Prerendering failed:', err);
  process.exit(1);
});

