<script setup lang="ts">
import { computed, ref } from 'vue'

import { useCopy } from '../composables/useCopy'
import Icon from './Icon.vue'
import SectionHead from './SectionHead.vue'

type StepId = 'init' | 'bridge' | 'native' | 'plugin'

interface Step {
  readonly id: StepId
  readonly label: string
  readonly file: string
  readonly code: string
  readonly docLink: string
  readonly docText: string
}

const STEPS: readonly Step[] = [
  {
    id: 'init',
    label: '01 初始化',
    file: 'terminal',
    code: `pnpm add -g github:Aqutter/aqutter-cli#0.0.0
cd my-web-app
pnpm add github:Aqutter/aqutter-js#0.0.0
aqutter init --org=com.example --display-name="My App"
cp .env/.env.example .env/.env.dev
cd aqutter && flutter pub get && cd ..
aqutter dev macos`,
    docLink: '/guide/getting-started',
    docText: '完整快速開始',
  },
  {
    id: 'bridge',
    label: '02 呼叫原生',
    file: 'app.ts',
    code: `import { callFlutter, isFlutter } from '@aqutter/aqutter'
import { BridgeHandler } from '@aqutter/aqutter/contract'

if (isFlutter()) {
  const info = await callFlutter(BridgeHandler.PlatformInfo)
}`,
    docLink: '/guide/getting-started',
    docText: '在網頁內呼叫原生',
  },
  {
    id: 'native',
    label: '03 嵌入 NativeView',
    file: 'page.html',
    code: `import '@aqutter/aqutter/native' // 註冊 <aqutter-native>

<aqutter-native session="map" fit="cover"
  style="position:fixed;inset:0"></aqutter-native>
<div class="hud">這是疊在原生內容之上的 HTML</div>`,
    docLink: '/guide/nativeview',
    docText: 'Native view 文件',
  },
  {
    id: 'plugin',
    label: '04 開發 Plugin',
    file: 'haptics_plugin.dart',
    code: `// aqutter plugin create haptics
class HapticsPlugin extends AqutterPlugin {
  @override
  String get id => 'haptics';

  @override
  Map<String, AqutterPluginHandler> get handlers => {
        'impact': (payload) async {
          await HapticFeedback.mediumImpact();
          return {'ok': true};
        },
      };
}`,
    docLink: '/guide/plugins',
    docText: 'Plugin 開發',
  },
]

const activeId = ref<StepId>('init')
const { copied, copy } = useCopy()

const active = computed(() => STEPS.find(step => step.id === activeId.value) ?? STEPS.at(0))

const copyActive = (): Promise<void> => copy(active.value?.code ?? '')
</script>

<template>
  <section class="aq-section qs">
    <div class="aq-container">
      <SectionHead
        eyebrow="快速開始"
        title="四步，從網頁到原生"
        lead="在既有專案上直接加；不需要重寫前端，也不需要自己整合原生專案。"
      />

      <div class="qs__shell aq-card">
        <div class="qs__tabs" role="tablist" aria-label="快速開始步驟">
          <button
            v-for="step in STEPS"
            :key="step.id"
            class="qs__tab"
            :class="{ 'is-active': activeId === step.id }"
            role="tab"
            type="button"
            :aria-selected="activeId === step.id"
            @click="activeId = step.id"
          >
            {{ step.label }}
          </button>
        </div>

        <div v-if="active" class="qs__body" role="tabpanel">
          <div class="qs__bar">
            <span class="qs__file">{{ active.file }}</span>
            <button class="qs__copy" type="button" :aria-label="copied ? '已複製程式碼' : '複製程式碼'" @click="copyActive">
              <Icon :name="copied ? 'check' : 'copy'" :size="16" />
              <span>{{ copied ? '已複製' : '複製' }}</span>
            </button>
          </div>
          <pre class="aq-code qs__code"><code>{{ active.code }}</code></pre>
          <a class="qs__doc" :href="active.docLink">
            {{ active.docText }}
            <Icon name="arrow-right" :size="16" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.qs__shell {
  overflow: hidden;
}

.qs__tabs {
  display: flex;
  gap: 4px;
  padding: 8px;
  overflow-x: auto;
  border-bottom: 1px solid var(--aq-border);
  background: var(--vp-c-bg-alt);
}

.qs__tab {
  flex: none;
  min-height: 44px;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--aq-text-2);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.2s var(--aq-ease), color 0.2s var(--aq-ease);
}

.qs__tab:hover {
  color: var(--aq-text-1);
}

.qs__tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.qs__body {
  padding: 16px;
}

.qs__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.qs__file {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  color: var(--aq-text-muted);
}

.qs__copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 12px;
  border: 1px solid var(--aq-border-strong);
  border-radius: 8px;
  background: transparent;
  color: var(--aq-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s var(--aq-ease), color 0.2s var(--aq-ease);
}

.qs__copy:hover {
  background: var(--aq-surface-hover);
  color: var(--aq-text-1);
}

.qs__code {
  font-size: 13.5px;
}

.qs__doc {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.qs__doc:hover {
  text-decoration: underline;
}
</style>
