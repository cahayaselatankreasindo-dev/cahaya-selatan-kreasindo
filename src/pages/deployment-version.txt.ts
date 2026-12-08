import { env } from 'node:process';

export const prerender = true;

export function GET() {
  const commitSha = env.CF_PAGES_COMMIT_SHA ?? env.GITHUB_SHA ?? 'local';

  return new Response(commitSha, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
