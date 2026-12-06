<script setup lang="ts">
import Icon from './Icon.vue'
import SectionHead from './SectionHead.vue'

type PlatformStatus = 'supported' | 'experimental'

interface Platform {
  readonly name: string
  readonly status: PlatformStatus
  readonly detail: string
  readonly link: string
}

const STATUS_LABEL: Record<PlatformStatus, string> = {
  supported: '支援',
  experimental: '實驗中',
}

const PLATFORMS: readonly Platform[] = [
  { name: 'Android', status: 'supported', detail: 'Hybrid Composition++、Impeller；穿透與鏡像', link: '/guide/android' },
  { name: 'iOS', status: 'supported', detail: 'iOS 16+、WKWebView；穿透與鏡像', link: '/guide/ios' },
  { name: 'macOS', status: 'supported', detail: 'App Sandbox；鏡像已驗證', link: '/guide/macos' },
  { name: 'Windows', status: 'supported', detail: 'WebView2；穿透與鏡像', link: '/guide/windows' },
  { name: 'Linux', status: 'experimental', detail: 'WPE WebKit；僅在 WSL2 的 Debian 13 驗證', link: '/guide/linux' },
]
</script>

<template>
  <section class="aq-section pm">
    <div class="aq-container">
      <SectionHead
        eyebrow="平台"
        title="五個平台，一份網頁"
        lead="狀態如實標示：已驗證的範圍寫在各平台文件裡，Linux 目前仍是實驗性質。"
      />

      <ul class="pm__grid">
        <li v-for="platform in PLATFORMS" :key="platform.name">
          <a class="pm__card aq-card" :href="platform.link">
            <span class="pm__head">
              <strong class="pm__name">{{ platform.name }}</strong>
              <span class="pm__badge" :class="`is-${platform.status}`">{{ STATUS_LABEL[platform.status] }}</span>
            </span>
            <span class="pm__detail">{{ platform.detail }}</span>
            <span class="pm__more">
              平台佈線
              <Icon name="arrow-right" :size="16" />
            </span>
          </a>
        </li>
      </ul>

      <div class="pm__cta aq-card">
        <div>
          <h3 class="pm__cta-title">準備好把既有網頁打包成原生 App？</h3>
          <p class="pm__cta-body">從快速開始接上你的專案，十分鐘內在桌面或手機跑起來。</p>
        </div>
        <div class="pm__cta-actions">
          <a class="aq-btn aq-btn--primary" href="/guide/getting-started">
            開始閱讀文件
            <Icon name="arrow-right" :size="18" />
          </a>
          <a class="aq-btn aq-btn--ghost" href="https://github.com/Aqutter/aqutter" target="_blank" rel="noopener">
            <Icon name="github" :size="18" />
            前往 GitHub
          </a>
        </div>
      </div>

      <footer class="pm__footer">
        <span>以 Apache License 2.0 釋出</span>
        <span>Copyright © 2026 Aqutter</span>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.pm__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pm__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  padding: 20px;
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s var(--aq-ease), background-color 0.2s var(--aq-ease), transform 0.2s var(--aq-ease);
}

.pm__card:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--aq-surface-hover);
  transform: translateY(-2px);
}

.pm__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pm__name {
  font-size: 18px;
  color: var(--aq-text-1);
}

.pm__badge {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.pm__badge.is-supported {
  background: var(--aq-green-soft);
  color: var(--aq-green);
}

.pm__badge.is-experimental {
  background: var(--aq-amber-soft);
  color: var(--aq-amber);
}

.pm__detail {
  flex: 1;
  font-size: 14px;
  line-height: 1.7;
  color: var(--aq-text-2);
}

.pm__more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.pm__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 56px;
  padding: 32px;
  background:
    radial-gradient(60% 120% at 100% 0%, color-mix(in srgb, var(--aq-accent-2) 16%, transparent), transparent 70%),
    var(--aq-surface);
}

.pm__cta-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: var(--aq-text-1);
}

.pm__cta-body {
  margin: 8px 0 0;
  font-size: 15px;
  color: var(--aq-text-2);
}

.pm__cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.pm__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--aq-border);
  font-size: 13px;
  color: var(--aq-text-muted);
}

@media (max-width: 1100px) {
  .pm__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .pm__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .pm__cta {
    padding: 24px;
  }
}
</style>
