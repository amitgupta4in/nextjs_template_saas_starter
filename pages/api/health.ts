/**
 * Health check endpoint for template monitoring
 * GET /api/health
 */

import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    template: 'nextjs_template_saas_starter',
    version: '1.0.0',
    service: 'SaaS Starter Template - Business Landing Page'
  });
}
