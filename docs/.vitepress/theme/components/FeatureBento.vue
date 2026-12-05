<script setup lang="ts">
import type { IconName } from '../icons'
import Icon from './Icon.vue'
import SectionHead from './SectionHead.vue'

interface Feature {
  readonly icon: IconName
  readonly title: string
  readonly body: string
  readonly link: string
}

const FEATURES: readonly Feature[] = [
  {
    icon: 'layers',
    title: 'NativeView 穿透與鏡像',
    body: '把地圖與 Flutter 畫面放進網頁版面，HTML 疊在上面，手勢與指令雙向回控。',
    link: '/guide/nativeview',
  },
  {
    icon: 'plug',
    title: '沿用 pub.dev 生態',
    body: 'Plugin 同時是 npm 與 Dart 套件，直接包裝既有的 Flutter 套件，不必自寫原生綁定。',
    link: '/guide/plugins',
  },
  {
    icon: 'shield-check',
    title: 'Ed25519 簽章 OTA',
    body: '只更新網頁包、不必重新上架；內建簽章驗證、原子換名與逾時自動回滾。',
    link: '/guide/hot-update',
  },
  {
    icon: 'terminal',
    title: '一行指令接上既有專案',
    body: 'aqutter init 偵測 Nuxt、Next、Vite，展開 Flutter App、env 範例與設定檔。',
    link: '/guide/getting-started',
  },
  {
    icon: 'sliders',
    title: '多環境、Flavor 與簽章',
    body: '一份設定管理 dev、staging、prod 的 env、flavor 與各平台簽章。',
    link: '/guide/build-and-signing',
  },
  {
    icon: 'file-check',
    title: 'Release Manifest 相容性',
    body: '框架、殼、核心、client 與 Flutter 基準由清單統一宣告，doctor 與 upgrade 自動對齊。',
    link: '/guide/releases',
  },
]
</script>

<template>
  <section class="aq-section fb">
    <div class="aq-container">
      <SectionHead
        eyebrow="能力"
        title="從開發到上線，一條龍"
        lead="不是只把網頁塞進 WebView：開發、打包、簽章、更新與原生擴充都有對應的工具。"
      />
      <ul class="fb__grid">
        <li v-for="feature in FEATURES" :key="feature.title">
          <a class="fb__card aq-card" :href="feature.link">
            <span class="fb__icon"><Icon :name="feature.icon" :size="22" /></span>
            <h3 class="fb__title">{{ feature.title }}</h3>
            <p class="fb__body">{{ feature.body }}</p>
            <span class="fb__more">
              了解更多
              <Icon name="arrow-right" :size="16" />
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.fb__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.fb__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  padding: 24px;
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s var(--aq-ease), background-color 0.2s var(--aq-ease), transform 0.2s var(--aq-ease);
}

.fb__card:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--aq-surface-hover);
  transform: translateY(-2px);
}

.fb__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.fb__title {
  margin: 8px 0 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--aq-text-1);
}

.fb__body {
  flex: 1;
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--aq-text-2);
}

.fb__more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

@media (max-width: 960px) {
  .fb__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .fb__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
