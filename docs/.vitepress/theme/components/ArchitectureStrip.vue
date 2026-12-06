<script setup lang="ts">
import Icon from './Icon.vue'
import SectionHead from './SectionHead.vue'

interface OtaStep {
  readonly title: string
  readonly command?: string
  readonly body: string
}

interface Repo {
  readonly name: string
  readonly role: string
  readonly url: string
}

const GITHUB_ORG = 'https://github.com/Aqutter/'

const OTA_STEPS: readonly OtaStep[] = [
  { title: '打包網頁包', command: 'aqutter seed', body: '產出靜態網頁與 UTC 時戳版本的 version.json。' },
  { title: '簽章', command: 'aqutter bundle sign', body: 'Ed25519 私鑰只留在簽署端，公鑰編進 App。' },
  { title: '上傳並發佈版本', body: '上傳 bundle.zip 與帶 sha256、signature 的 version.json。' },
  { title: '殼驗證並切換', body: '驗簽通過才解包，原子換名；失敗時現行版本完全不動。' },
  { title: '回報就緒或回滾', command: 'app_ready', body: '網頁載入後呼叫一次；逾時沒回報就自動回滾前一版。' },
]

const REPOS: readonly Repo[] = [
  { name: 'aqutter', role: '殼、文件、版本清單', url: `${GITHUB_ORG}aqutter` },
  { name: 'aqutter_core', role: 'WebView 核心', url: `${GITHUB_ORG}aqutter_core` },
  { name: 'aqutter-cli', role: '命令列工具', url: `${GITHUB_ORG}aqutter-cli` },
  { name: 'aqutter-js', role: '網頁端 client', url: `${GITHUB_ORG}aqutter-js` },
  { name: 'aqutter-plugins', role: '官方 plugin', url: `${GITHUB_ORG}aqutter-plugins` },
]
</script>

<template>
  <section class="aq-section as">
    <div class="aq-container">
      <SectionHead
        eyebrow="安全更新"
        title="只換網頁包，簽章把關"
        lead="sha256 只能發現傳輸損壞，擋不住伺服器被換包。Aqutter 要求你用私鑰簽章，App 只接受簽過的網頁包。"
      />

      <ol class="as__steps">
        <li v-for="(step, index) in OTA_STEPS" :key="step.title" class="as__step aq-card">
          <span class="as__num">{{ index + 1 }}</span>
          <h3 class="as__title">{{ step.title }}</h3>
          <code v-if="step.command" class="as__cmd">{{ step.command }}</code>
          <p class="as__body">{{ step.body }}</p>
        </li>
      </ol>

      <a class="as__doc" href="/guide/hot-update">
        閱讀熱更新與簽章文件
        <Icon name="arrow-right" :size="16" />
      </a>

      <div class="as__repos">
        <h3 class="as__repos-title">五個 repo，各司其職</h3>
        <ul class="as__repo-grid">
          <li v-for="repo in REPOS" :key="repo.name">
            <a class="as__repo aq-card" :href="repo.url" target="_blank" rel="noopener">
              <Icon name="github" :size="18" />
              <span class="as__repo-text">
                <strong>{{ repo.name }}</strong>
                <small>{{ repo.role }}</small>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.as__steps {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.as__step {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
}

/* 步驟之間的連接線：只在桌面橫排時出現 */
.as__step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 38px;
  right: -17px;
  width: 16px;
  height: 2px;
  background: var(--aq-border-strong);
}

.as__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  font-weight: 600;
}

.as__title {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--aq-text-1);
}

.as__cmd {
  align-self: flex-start;
  padding: 2px 8px;
  border: 1px solid var(--aq-border);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--vp-c-brand-1);
}

.as__body {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--aq-text-2);
}

.as__doc {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 20px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.as__doc:hover {
  text-decoration: underline;
}

.as__repos {
  margin-top: 56px;
}

.as__repos-title {
  margin: 0 0 18px;
  font-size: 20px;
  font-weight: 700;
  color: var(--aq-text-1);
}

.as__repo-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.as__repo {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 64px;
  height: 100%;
  padding: 12px 16px;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  transition: border-color 0.2s var(--aq-ease), background-color 0.2s var(--aq-ease);
}

.as__repo:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--aq-surface-hover);
}

.as__repo-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.as__repo-text strong {
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  color: var(--aq-text-1);
  overflow-wrap: anywhere;
}

.as__repo-text small {
  font-size: 12.5px;
  color: var(--aq-text-muted);
}

@media (max-width: 1100px) {
  .as__steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .as__step::after {
    display: none;
  }

  .as__repo-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .as__steps,
  .as__repo-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
