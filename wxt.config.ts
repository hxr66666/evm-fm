import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  outDir: './dist',
  manifest:{
    permissions:['storage','runtime','nativeMessaging','notifications']
  }
});