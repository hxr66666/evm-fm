import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  outDir: './dist',
  manifest:{
    description:'实时监控Web3地址交易数据和Token价格',
    permissions:['storage','runtime','nativeMessaging','notifications']
  }
});