import { rm, writeFile } from 'node:fs/promises';

const output = new URL('../public/__hmnd_release.json', import.meta.url);
const { CONTEXT, COMMIT_REF, DEPLOY_URL } = process.env;
if (CONTEXT === 'production' && /^[0-9a-f]{40}$/.test(COMMIT_REF ?? '') && DEPLOY_URL) {
  await writeFile(output, JSON.stringify({ commit: COMMIT_REF, deployUrl: DEPLOY_URL }));
} else {
  await rm(output, { force: true });
}
