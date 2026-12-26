import type { APIRoute } from 'astro';
import { absolute } from '../i18n/config';

const aiSearchBots = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended'
];

export const GET: APIRoute = () => {
  const body = [
    `# LLMs (EN): ${absolute('/llms.txt')}`,
    `# LLMs (FR): ${absolute('/fr/llms.txt')}`,
    `# Full text: ${absolute('/llms-full.txt')}`,
    `# TorpedoQuery LLMs: ${absolute('/torpedoquery/llms.txt')}`,
    '',
    'User-agent: *',
    'Allow: /',
    '',
    ...aiSearchBots.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${absolute('/sitemap.xml')}`,
    `Sitemap: ${absolute('/torpedoquery/sitemap.xml')}`,
    ''
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
