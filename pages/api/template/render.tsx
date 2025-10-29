/**
 * Template Render Endpoint
 * POST /api/template/render
 *
 * Renders the template with tenant-specific data
 * Returns HTML, CSS, and metadata for the multi-tenant system
 */

import { NextApiRequest, NextApiResponse } from 'next';
import { renderToStaticMarkup } from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';
import TemplatePage from '../../../components/template-page';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Verify template secret
    const secret = req.headers['x-template-secret'];
    if (secret !== process.env.TEMPLATE_SECRET) {
      return res.status(403).json({
        error: 'Forbidden - Invalid template secret'
      });
    }

    // Parse request body
    const { tenant, page = 'home' } = req.body;

    if (!tenant || !tenant._id) {
      return res.status(400).json({
        error: 'Bad Request - Missing tenant data'
      });
    }

    // Create styled-components sheet
    const sheet = new ServerStyleSheet();

    try {
      // Render template to static HTML with styled-components
      const html = renderToStaticMarkup(
        sheet.collectStyles(<TemplatePage tenant={tenant} />)
      );

      // Extract CSS from styled-components
      const styledComponentsCSS = sheet.getStyleTags();

      // Generate additional CSS based on theme
      const themeCSS = generateThemeCSS(tenant.theme);

      // Combine CSS
      const css = `${themeCSS}\n${styledComponentsCSS}`;

      // Build metadata
      const metadata = {
        title: tenant.seo?.title || `${tenant.branding?.businessName || 'SaaS Starter'} - Business Solution`,
        description: tenant.seo?.description || tenant.content?.heroDescription || 'The ultimate SaaS solution for your business',
        keywords: tenant.seo?.keywords || [],
        ogImage: tenant.seo?.ogImage || tenant.branding?.logo || null,
        themeColor: tenant.theme?.primaryColor || '#6366f1',
        favicon: tenant.branding?.favicon || null
      };

      // Return rendered content
      return res.status(200).json({
        html,
        css,
        metadata,
        cacheKey: `${tenant._id}-${page}`,
        ttl: 3600, // Cache for 1 hour
        template: 'nextjs_template_saas_starter',
        version: '1.0.0',
        renderTime: new Date().toISOString()
      });

    } finally {
      sheet.seal();
    }

  } catch (error: any) {
    console.error('Error rendering template:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: error.message,
      template: 'nextjs_template_saas_starter'
    });
  }
}

/**
 * Generate theme CSS based on tenant configuration
 */
function generateThemeCSS(theme?: any): string {
  const primaryColor = theme?.primaryColor || '#6366f1';
  const secondaryColor = theme?.secondaryColor || '#764ba2';
  const fontFamily = theme?.fontFamily || 'Inter, -apple-system, BlinkMacSystemFont, sans-serif';
  const customCSS = theme?.customCSS || '';

  return `
    :root {
      --primary-color: ${primaryColor};
      --secondary-color: ${secondaryColor};
      --font-family: ${fontFamily};
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: var(--font-family);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    /* Custom CSS from tenant */
    ${customCSS}
  `;
}
