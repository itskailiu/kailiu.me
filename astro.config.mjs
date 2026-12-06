import { defineConfig } from 'astro/config';

const isCN = process.env.DEPLOY_TARGET === 'cn';

export default defineConfig({
  site: isCN
    ? 'https://itskai.cn'
    : 'https://kailiu.me',
  base: isCN ? '/me/' : '/',
  outDir: isCN ? './dist-cn' : './dist',
  output: 'static',
});
