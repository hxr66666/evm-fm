<script lang="ts" setup>
import {Chain, Chains} from "@/components/chains";
import {storage} from '#imports';
import {sendMessage} from "@/components/messaging";

const chainsMap = new Map<string, Chain>();
for (let chain of Chains) {
  chainsMap.set(chain.id,chain)
}

const selectChainName =ref('');
storage.getItem<string>('local:selectChainId').then((chainId)=>{
  selectChainName.value=chainId as string;
});
const chainsList =ref(Chains);

function selectChainChange(e: Event){
  const target = e.target as HTMLSelectElement;
  const chainId: string = target.value;
  let chain = chainsMap.get(chainId);
  storage.setItem('local:selectChainId', chainId).then(e=>{
    selectChainName.value= chain?.name as string;
    sendMessage('selectChainChange',chain as Chain)
  })

}
const intervalRef = ref();

function addChangeColor(){

  if (intervalRef.value !== null) {
    clearInterval(intervalRef.value)
  }

  let interval = setInterval(()=>{
    let selectChainP = document.getElementById('selectChainName') as HTMLParagraphElement | null;
    if (selectChainP == null){
      return
    }
    if (selectChainP.innerHTML === '') {
      return
    }
    let color = selectChainP.style.color;
    if (color === 'chartreuse'){
      selectChainP.style.color='#4a6cf7';
    }else {
      selectChainP.style.color='chartreuse'
    }
  },500);
  intervalRef.value = interval;

  return interval;
}





</script>



<template>

  <div class="container">
    <div class="header">
      <h1>EVM区块监听器</h1>
      <p id="selectChainName">{{selectChainName}}</p>
    </div>

    <div class="tabs">
      <div class="tab active" data-tab="tab1">即时交易</div>
      <div class="tab" data-tab="tab2">设置金额过滤</div>
      <div class="tab" data-tab="tab3">查询历史</div>
    </div>

    <div class="content">
      <!-- 标签页1：下拉框和卡片列表 -->
      <div class="tab-content active" id="tab1">
        <div class="filter-section">
          <label class="filter-label">监听的链</label>
          <select class="custom-select" id="selectChain" @change="selectChainChange">
            <option v-for="chain in chainsList"  :value="chain.id">{{chain.name}}</option>
          </select>
        </div>

        <div class="card-list">
          <div class="card">
            <div class="card-header">
              <div class="card-title">现代UI设计指南</div>
              <div class="card-badge">设计</div>
            </div>
            <div class="card-content">
              包含最新的设计趋势和UI组件，帮助您创建出色的用户界面。
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">响应式布局框架</div>
              <div class="card-badge">开发</div>
            </div>
            <div class="card-content">
              一套完整的响应式布局解决方案，支持多种屏幕尺寸和设备。
            </div>
          </div>


        </div>
      </div>

      <!-- 标签页2：设置表单 -->
      <div class="tab-content" id="tab2">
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
      <div class="tab-content" id="tab3">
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
