const productionBranch = 'claude/design-overhaul-beauty-011CUp4KnRxvU9c8qWeS4B3u';
const dispatchUrl = 'https://api.github.com/repos/Jc-hammond/hmnd-studios/actions/workflows/linear-production.yml/dispatches';

// Netlify invokes this event handler after deployment. The reporter separately
// verifies the production marker before changing release records.
export default {
  async deploySucceeded({ deploy }) {
    const token = process.env.HMND_REPORT_DISPATCH_TOKEN;
    if (!token || deploy.context !== 'production' || deploy.branch !== productionBranch ||
        deploy.state !== 'ready' || !deploy.publishedAt || deploy.manual !== false ||
        !/^[0-9a-f]{40}$/.test(deploy.commitRef ?? '')) return;

    const response = await fetch(dispatchUrl, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ref: 'main',
        inputs: { site: 'portfolio', commit: deploy.commitRef },
      }),
    });
    if (!response.ok) throw new Error('Portfolio report dispatch failed (HTTP ' + response.status + ')');
  },
};
