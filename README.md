# SaaS Starter Template - Multi-Tenant Next.js Template

A professional SaaS and business landing page template for the multi-tenant system. Built with styled-components for flexible theming.

## Features

- ✨ Professional SaaS design
- 📱 Fully responsive
- 🎨 Styled-components theming
- ⚡ Built with Next.js 12 and React 17
- 🎯 Dynamic tenant customization
- 📊 TypeScript support
- 🚀 Server-side rendering

## Sections

- Hero section with gradient background
- Features grid with icons
- Pricing tables with highlighted plans
- Testimonials carousel
- Contact information
- Footer with social links

## Installation

```bash
npm install
# or
yarn install
```

## Development

```bash
npm run dev
# or
yarn dev
```

The template will be available at [http://localhost:3004](http://localhost:3004)

## API Endpoints

### Health Check
```
GET /api/health
```

Returns the template health status.

### Render
```
POST /api/template/render
Headers: X-Template-Secret: your-template-secret
Body: { tenant: {...}, page: "home" }
```

Renders the template with tenant-specific data and returns HTML, CSS, and metadata.

## Environment Variables

Create a `.env.local` file:

```env
TEMPLATE_SECRET=your-template-secret
PORT=3004
NODE_ENV=development
SITE_NAME=SaaS Starter
```

**Important:** The `TEMPLATE_SECRET` must match the secret configured in the main multi-tenant application.

## Usage in Multi-Tenant System

This template is designed to work with the multi-tenant system. It accepts tenant data via the `/api/template/render` endpoint and dynamically generates a customized landing page with styled-components.

### Tenant Data Structure

The template expects tenant data in the following structure:

```json
{
  "_id": "tenant-id",
  "branding": {
    "businessName": "Your SaaS",
    "logo": "https://minio.example.com/logo.png",
    "tagline": "Your tagline"
  },
  "theme": {
    "primaryColor": "#6366f1",
    "secondaryColor": "#764ba2",
    "fontFamily": "Inter, sans-serif"
  },
  "content": {
    "heroHeading": "Welcome to Your SaaS",
    "heroDescription": "The ultimate solution"
  },
  "features": [...],
  "pricingPlans": [...],
  "testimonials": [...],
  "contact": {...},
  "social": {...}
}
```

## Styled Components

This template uses styled-components for styling. The render endpoint automatically extracts the CSS using `ServerStyleSheet` and includes it in the response.

### Theme Customization

Colors and fonts can be customized through the tenant data:

```json
{
  "theme": {
    "primaryColor": "#your-color",
    "secondaryColor": "#your-color",
    "fontFamily": "Your Font, sans-serif",
    "customCSS": "/* Additional CSS */"
  }
}
```

## Integration

1. Start the template: `npm run dev`
2. Register in `templates-registry.json`
3. Load into multi-tenant system: `node scripts/load-templates.js`
4. Select in admin panel when creating tenants

## License

MIT License

## Credits

Based on [Next SaaS Starter](https://github.com/Blazity/next-saas-starter)
