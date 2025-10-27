<script lang="ts" setup>
import {Chain, Chains, ChainTransaction} from "@/components/chains";
import {storage} from '#imports';
import {sendMessage, onMessage} from "@/components/messaging";

const transactionList = ref(new Array<ChainTransaction>());
onMessage('chainMessage', chainTransaction => {
  let data = chainTransaction.data as ChainTransaction;
  let value = transactionList.value;
  if (value.length>50) {
    value.slice(0,50);
  }
  value.push(data);
});

const chainsMap = new Map<string, Chain>();
for (let chain of Chains) {
  chainsMap.set(chain.id, chain)
}

const selectChainName = ref('');
storage.getItem<string>('local:selectChainId').then((chainId) => {
  if (chainId) {
    let chain = chainsMap.get(chainId);
    selectChainName.value = chain?.name as string;
  }
});
const chainsList = ref(Chains);

function selectChainChange(e: Event) {
  const target = e.target as HTMLSelectElement;
  const chainId: string = target.value;
  let chain = chainsMap.get(chainId);
  storage.setItem('local:selectChainId', chainId).then(e => {
    selectChainName.value = chain?.name as string;
    sendMessage('selectChainChange', chain as Chain)
  })

}

const intervalRef = ref();

function addChangeColor() {

  if (intervalRef.value !== null) {
    clearInterval(intervalRef.value)
  }

  let interval = setInterval(() => {
    let selectChainP = document.getElementById('selectChainName') as HTMLParagraphElement | null;
    if (selectChainP == null) {
      return
    }
    if (selectChainP.innerHTML === '') {
      return
    }
    let color = selectChainP.style.color;
    if (color === 'chartreuse') {
      selectChainP.style.color = '#4a6cf7';
    } else {
      selectChainP.style.color = 'chartreuse'
    }
  }, 500);
  intervalRef.value = interval;

  return interval;
}

addChangeColor();

const activeTab = ref(1);

function changeTab(tab: number) {
  activeTab.value = tab;
}


</script>


<template>

  <div class="container">
    <div class="header">
      <h1>EVM区块监听器</h1>
      <p id="selectChainName">{{ selectChainName }}</p>
    </div>

    <div class="tabs">
      <div class="tab" :class="{active:activeTab===1}" data-tab="tab1" @click="changeTab(1)">即时交易</div>
      <div class="tab" :class="{active:activeTab===2}" data-tab="tab2" @click="changeTab(2)">设置金额过滤</div>
      <div class="tab" :class="{active:activeTab===3}" data-tab="tab3" @click="changeTab(3)">查询历史</div>
    </div>

    <div class="content">
      <!-- 标签页1：下拉框和卡片列表 -->
      <div class="tab-content" :class="{active:activeTab===1}" id="tab1">
        <div class="filter-section">
          <label class="filter-label">监听的链</label>
          <select class="custom-select" id="selectChain" @change="selectChainChange">
            <option v-for="chain in chainsList" :value="chain.id">{{ chain.name }}</option>
          </select>
        </div>

        <div class="card-list">

          <div class="card" v-for="txItem in transactionList">
            <div class="card-header">
              <div class="card-title">交易HASH:{{txItem.tx}}}</div>
              <div class="card-badge">链:{{txItem.chainName}}</div>
            </div>
            <div class="card-content">
              发送方:{{txItem.from}}<br/>
              接收方:{{txItem.to}}<br/>
              金额:{{txItem.amount}}-{{txItem.tokenName}}<br/>
              合约地址/基础币:{{txItem.tokenId}}
            </div>
          </div>
        </div>

      </div>

      <!-- 标签页2：设置表单 -->
      <div class="tab-content" :class="{active:activeTab===2}" id="tab2">
        <form class="settings-form">
          <div class="form-group">
            <label class="form-label">用户名</label>
            <input type="text" class="form-input" placeholder="请输入用户名">
          </div>

          <div class="form-group">
            <label class="form-label">邮箱地址</label>
            <input type="email" class="form-input" placeholder="请输入邮箱地址">
          </div>

          <div class="form-group">
            <label class="form-label">个人简介</label>
            <textarea class="form-textarea" placeholder="请简要介绍自己"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">通知设置</label>
            <div class="form-checkbox">
              <input type="checkbox" id="notify-email" checked>
              <label for="notify-email">邮件通知</label>
            </div>
            <div class="form-checkbox">
              <input type="checkbox" id="notify-push" checked>
              <label for="notify-push">推送通知</label>
            </div>
            <div class="form-checkbox">
              <input type="checkbox" id="notify-sms">
              <label for="notify-sms">短信通知</label>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">主题偏好</label>
            <select class="form-input">
              <option value="light">浅色模式</option>
              <option value="dark">深色模式</option>
              <option value="auto">跟随系统</option>
            </select>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary">取消</button>
            <button type="button" class="btn btn-primary">保存设置</button>
          </div>
        </form>
      </div>

      <!-- 标签页3：卡片流和搜索表单 -->
      <div class="tab-content" :class="{active:activeTab===3}" id="tab3">
        <div class="search-section">
          <form class="search-form">
            <input type="text" class="search-input" placeholder="搜索内容...">
            <button type="button" class="search-btn">搜索</button>
          </form>
        </div>

        <div class="card-grid">
          <div class="grid-card">
            <div class="grid-card-img">图片占位</div>
            <div class="grid-card-title">简约设计</div>
            <div class="grid-card-content">极简主义设计理念，去除不必要的元素。</div>
          </div>

          <div class="grid-card">
            <div class="grid-card-img">图片占位</div>
            <div class="grid-card-title">用户体验</div>
            <div class="grid-card-content">关注用户需求，提供流畅的交互体验。</div>
          </div>

          <div class="grid-card">
            <div class="grid-card-img">图片占位</div>
            <div class="grid-card-title">品牌标识</div>
            <div class="grid-card-content">创建独特且一致的品牌视觉识别系统。</div>
          </div>

          <div class="grid-card">
            <div class="grid-card-img">图片占位</div>
            <div class="grid-card-title">响应式设计</div>
            <div class="grid-card-content">确保在各种设备上都能完美展示。</div>
          </div>

          <div class="grid-card">
            <div class="grid-card-img">图片占位</div>
            <div class="grid-card-title">色彩心理学</div>
            <div class="grid-card-content">了解色彩如何影响用户情绪和行为。</div>
          </div>

          <div class="grid-card">
            <div class="grid-card-img">图片占位</div>
            <div class="grid-card-title">排版艺术</div>
            <div class="grid-card-content">选择合适的字体和排版提升可读性。</div>
          </div>
        </div>
      </div>
    </div>
  </div>


</template>


<style scoped>


</style>
