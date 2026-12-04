<script setup lang="ts">
import { ref } from 'vue'

import { useCopy } from '../composables/useCopy'
import Icon from './Icon.vue'

type ManagerId = 'pnpm' | 'npm' | 'yarn'

const MANAGER_IDS = ['pnpm', 'npm', 'yarn'] as const satisfies readonly ManagerId[]

const INSTALL_COMMANDS: Record<ManagerId, string> = {
  pnpm: 'pnpm add -g github:Aqutter/aqutter-cli#0.0.0',
  npm: 'npm i -g github:Aqutter/aqutter-cli#0.0.0',
  yarn: 'yarn global add github:Aqutter/aqutter-cli#0.0.0',
}

const INIT_COMMAND = 'aqutter init'

const active = ref<ManagerId>('pnpm')
const { copied, copy } = useCopy()

const copyActive = (): Promise<void> => copy(`${INSTALL_COMMANDS[active.value]}\n${INIT_COMMAND}`)
</script>

<template>
  <section class="aq-hero">
    <div class="aq-container aq-hero__grid">
      <div class="aq-hero__copy">
        <span class="aq-hero__badge">
          <span class="aq-hero__dot" aria-hidden="true" />
          開源 · Apache-2.0 · Flutter 3.50+
        </span>

        <h1 class="aq-hero__title">
          讓既有網頁，<br>
          <span class="aq-hero__accent">展翼成原生 App</span>
        </h1>

        <p class="aq-hero__lead">
          把 Nuxt、Vite、Next 專案包進 Flutter 殼：網頁能直接疊在原生地圖與 Flutter 畫面之上，
          更新走 Ed25519 簽章的 OTA，原生能力則由 pub.dev 生態擴充。
        </p>

        <div class="aq-hero__cta">
          <a class="aq-btn aq-btn--primary" href="/guide/getting-started">
            快速開始
            <Icon name="arrow-right" :size="18" />
          </a>
          <a class="aq-btn aq-btn--ghost" href="https://github.com/Aqutter/aqutter" target="_blank" rel="noopener">
            <Icon name="github" :size="18" />
            瀏覽 GitHub
          </a>
        </div>

        <div class="aq-install aq-card">
          <div class="aq-install__bar">
            <div class="aq-install__tabs" role="tablist" aria-label="套件管理器">
              <button
                v-for="id in MANAGER_IDS"
                :key="id"
                class="aq-install__tab"
                :class="{ 'is-active': active === id }"
                role="tab"
                type="button"
                :aria-selected="active === id"
                @click="active = id"
              >
                {{ id }}
              </button>
            </div>
            <button class="aq-install__copy" type="button" :aria-label="copied ? '已複製安裝指令' : '複製安裝指令'" @click="copyActive">
              <Icon :name="copied ? 'check' : 'copy'" :size="16" />
              <span>{{ copied ? '已複製' : '複製' }}</span>
            </button>
          </div>
          <pre class="aq-install__code"><code><span class="aq-install__prompt">$</span> {{ INSTALL_COMMANDS[active] }}
<span class="aq-install__prompt">$</span> {{ INIT_COMMAND }}</code></pre>
        </div>
      </div>

      <div class="aq-hero__visual" aria-hidden="true">
        <div class="aq-hero__aura" />
        <svg class="aq-hero__frame" viewBox="0 0 400 400" fill="none">
          <defs>
            <linearGradient id="aq-frame-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="var(--aq-accent-1)" stop-opacity="0.9" />
              <stop offset="1" stop-color="var(--aq-accent-3)" stop-opacity="0.15" />
            </linearGradient>
          </defs>
          <polygon points="200,34 366,334 34,334" stroke="url(#aq-frame-grad)" stroke-width="1.5" stroke-linejoin="round" />
          <polygon points="200,86 322,308 78,308" stroke="url(#aq-frame-grad)" stroke-width="1" stroke-linejoin="round" opacity="0.6" />
          <polygon points="200,138 278,282 122,282" stroke="url(#aq-frame-grad)" stroke-width="1" stroke-linejoin="round" opacity="0.35" />
        </svg>
        <img class="aq-hero__logo" src="/aqutter-logo.webp" alt="" width="1254" height="1254" decoding="async">

        <span class="aq-hero__pill aq-hero__pill--a">
          <Icon name="package" :size="16" />5 大平台
        </span>
        <span class="aq-hero__pill aq-hero__pill--b">
          <Icon name="shield-check" :size="16" />Ed25519 OTA
        </span>
        <span class="aq-hero__pill aq-hero__pill--c">
          <Icon name="layers" :size="16" />NativeView 穿透
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.aq-hero {
  position: relative;
  padding: 72px 0 64px;
  isolation: isolate;
}

.aq-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(60% 50% at 78% 22%, color-mix(in srgb, var(--aq-accent-2) 20%, transparent), transparent 70%),
    radial-gradient(40% 40% at 8% 4%, color-mix(in srgb, var(--aq-accent-1) 12%, transparent), transparent 70%);
}

.aq-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: 56px;
}

.aq-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border: 1px solid var(--aq-border-strong);
  border-radius: 999px;
  background: var(--aq-surface);
  font-size: 13px;
  font-weight: 500;
  color: var(--aq-text-2);
}

.aq-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--aq-green);
  box-shadow: 0 0 0 0 var(--aq-green-soft);
  animation: aq-pulse 2.4s ease-out infinite;
}

.aq-hero__title {
  margin: 22px 0 0;
  font-size: clamp(38px, 6vw, 64px);
  line-height: 1.12;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--aq-text-1);
}

.aq-hero__accent {
  background: linear-gradient(120deg, var(--aq-from), var(--aq-to));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  --aq-from: #0a6ddb;
  --aq-to: #0044cc;
}

:global(.dark) .aq-hero__accent {
  --aq-from: #7fdcff;
  --aq-to: #2e93ff;
}

.aq-hero__lead {
  margin: 22px 0 0;
  max-width: 560px;
  font-size: 18px;
  line-height: 1.75;
  color: var(--aq-text-2);
}

.aq-hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.aq-install {
  margin-top: 36px;
  max-width: 560px;
  overflow: hidden;
  background: var(--aq-code-bg);
  border-color: var(--aq-border-strong);
}

.aq-install__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px 6px 12px;
  border-bottom: 1px solid #1a2a47;
}

.aq-install__tabs {
  display: flex;
  gap: 4px;
}

.aq-install__tab,
.aq-install__copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #9db0cc;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s var(--aq-ease), color 0.2s var(--aq-ease);
}

.aq-install__tab:hover,
.aq-install__copy:hover {
  color: #e8f0fc;
  background: rgba(255, 255, 255, 0.06);
}

.aq-install__tab.is-active {
  color: #7fdcff;
  background: rgba(76, 198, 255, 0.12);
}

.aq-install__code {
  margin: 0;
  padding: 16px 18px;
  overflow-x: auto;
  color: #dbe8fb;
  font-family: var(--vp-font-family-mono);
  font-size: 13.5px;
  line-height: 1.8;
}

.aq-install__code code {
  font-family: inherit;
  white-space: pre;
}

.aq-install__prompt {
  color: #5f7699;
  user-select: none;
}

.aq-hero__visual {
  position: relative;
  width: 100%;
  max-width: 460px;
  aspect-ratio: 1;
  margin: 0 auto;
}

.aq-hero__aura {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(closest-side, var(--aq-glow), transparent 72%);
  filter: blur(18px);
}

.aq-hero__frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.aq-hero__logo {
  position: absolute;
  inset: 17% 14% 11%;
  width: 72%;
  height: 72%;
  object-fit: contain;
  animation: aq-float 7s ease-in-out infinite;
}

.aq-hero__pill {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--aq-border-strong);
  border-radius: 999px;
  background: color-mix(in srgb, var(--aq-surface) 88%, transparent);
  backdrop-filter: blur(8px);
  font-size: 13px;
  font-weight: 600;
  color: var(--aq-text-1);
  box-shadow: var(--aq-shadow);
}

.aq-hero__pill :deep(.aq-icon) {
  color: var(--vp-c-brand-1);
}

.aq-hero__pill--a {
  top: 6%;
  left: 0;
}

.aq-hero__pill--b {
  top: 46%;
  right: 0;
}

.aq-hero__pill--c {
  bottom: 6%;
  left: 4%;
}

@keyframes aq-float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}

@keyframes aq-pulse {
  0% {
    box-shadow: 0 0 0 0 var(--aq-green-soft);
  }

  70%,
  100% {
    box-shadow: 0 0 0 10px transparent;
  }
}

@media (max-width: 960px) {
  .aq-hero {
    padding-top: 40px;
  }

  .aq-hero__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .aq-hero__visual {
    max-width: 360px;
  }
}
</style>
