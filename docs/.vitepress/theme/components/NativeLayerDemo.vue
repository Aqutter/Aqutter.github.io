<script setup lang="ts">
import { computed, ref } from 'vue'

import type { IconName } from '../icons'
import Icon from './Icon.vue'
import SectionHead from './SectionHead.vue'

type LayerId = 'hud' | 'webview' | 'native'
type ModeId = 'passthrough' | 'mirror'

interface LayerInfo {
  readonly title: string
  readonly subtitle: string
  readonly icon: IconName
  readonly summary: Record<ModeId, string>
  readonly snippet: Record<ModeId, string>
}

interface ModeOption {
  readonly id: ModeId
  readonly label: string
}

// 由上而下的合成順序
const LAYER_ORDER = ['hud', 'webview', 'native'] as const satisfies readonly LayerId[]

const MODES: readonly ModeOption[] = [
  { id: 'passthrough', label: '穿透模式' },
  { id: 'mirror', label: '鏡像模式' },
]

const HUD_SNIPPET = `<aqutter-native session="map" fit="cover"
  style="position:fixed;inset:0"></aqutter-native>
<div class="hud">這是疊在原生內容之上的 HTML</div>`

const DART_SNIPPET = `AqutterNative(
  sessionId: 'map',
  onMessage: (message) { /* 套用手勢 */ },
  child: MyWidget(),
)`

const LAYERS: Record<LayerId, LayerInfo> = {
  hud: {
    title: 'HTML / CSS 疊層',
    subtitle: '你的網頁',
    icon: 'layers',
    summary: {
      passthrough: '一般網頁元素疊在原生內容之上：工具列、卡片、動畫與 z-index 照常運作，不必為原生畫面另寫一套 UI。',
      mirror: '一般網頁元素疊在原生畫面的鏡像之上：工具列、卡片、動畫與 z-index 照常運作，不必為原生畫面另寫一套 UI。',
    },
    snippet: { passthrough: HUD_SNIPPET, mirror: HUD_SNIPPET },
  },
  webview: {
    title: 'WebView 合成層',
    subtitle: '<aqutter-native>',
    icon: 'git-branch',
    summary: {
      passthrough: '穿透：頁面背景自動讓開，元素只佔版面並在該處打洞，原生內容直接畫在 WebView 下方，沒有擷取與傳輸成本。',
      mirror: '鏡像：原生畫面即時擷取成 canvas 傳進網頁，手勢與指令再回控原生內容，所有平台通用。',
    },
    snippet: {
      passthrough: '<aqutter-native session="map" mode="passthrough"></aqutter-native>',
      mirror: '<aqutter-native session="map" mode="mirror" input="pointers"></aqutter-native>',
    },
  },
  native: {
    title: '原生 Flutter 層',
    subtitle: 'Flutter / PlatformView',
    icon: 'map-pin',
    summary: {
      passthrough: 'Flutter Widget 或 PlatformView（例如 Google Maps）直接畫在 WebView 下方，沿用整個 pub.dev 生態。',
      mirror: 'Flutter Widget 或 PlatformView 被即時鏡像到網頁，並以標準手勢或地圖手勢接收回控。',
    },
    snippet: { passthrough: DART_SNIPPET, mirror: DART_SNIPPET },
  },
}

const mode = ref<ModeId>('passthrough')
const selected = ref<LayerId>('webview')
const exploded = ref(false)

const layer = computed(() => LAYERS[selected.value])

// 只有展開後下層才點得到；疊合時改由右側清單選取
const selectFromStage = (id: LayerId): void => {
  if (exploded.value) {
    selected.value = id
  }
}
</script>

<template>
  <section class="aq-section nl">
    <div class="aq-container">
      <SectionHead
        eyebrow="核心差異"
        title="網頁疊在原生之上，三層各司其職"
        lead="多數 WebView 殼只能把網頁當整頁。Aqutter 讓 HTML 與原生地圖、Flutter 畫面同在一個版面裡合成，手勢雙向回控。"
      />

      <div class="nl__grid">
        <div class="nl__left">
          <div class="nl__controls">
            <div class="nl__segment" role="group" aria-label="合成模式">
              <button
                v-for="option in MODES"
                :key="option.id"
                class="nl__seg-btn"
                :class="{ 'is-active': mode === option.id }"
                type="button"
                :aria-pressed="mode === option.id"
                @click="mode = option.id"
              >
                {{ option.label }}
              </button>
            </div>
            <button
              class="nl__explode"
              :class="{ 'is-active': exploded }"
              type="button"
              :aria-pressed="exploded"
              @click="exploded = !exploded"
            >
              <Icon name="layers" :size="16" />
              展開圖層
            </button>
          </div>

          <div class="nl__stage" :class="{ 'is-exploded': exploded }">
            <div class="nl__stack">
              <div
                class="nl__layer nl__layer--native"
                :class="{ 'is-selected': selected === 'native' }"
                @click="selectFromStage('native')"
              >
                <svg class="nl__map" viewBox="0 0 320 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <rect width="320" height="210" class="nl__map-bg" />
                  <g class="nl__map-roads" fill="none" stroke-linecap="round">
                    <path d="M-10 150 C 60 120, 110 170, 170 120 S 280 70, 340 100" stroke-width="10" />
                    <path d="M40 -10 L 90 90 L 70 220" stroke-width="6" />
                    <path d="M210 -10 C 200 40, 250 90, 230 220" stroke-width="6" />
                    <path d="M-10 60 L 340 40" stroke-width="3" />
                    <path d="M-10 190 L 340 175" stroke-width="3" />
                  </g>
                  <g class="nl__map-pin">
                    <circle cx="170" cy="118" r="16" class="nl__map-halo" />
                    <circle cx="170" cy="118" r="6" />
                  </g>
                </svg>
                <span class="nl__tag">Flutter / Google Maps</span>
              </div>

              <div
                class="nl__layer nl__layer--webview"
                :class="[{ 'is-selected': selected === 'webview' }, `is-${mode}`]"
                @click="selectFromStage('webview')"
              >
                <span class="nl__tag">{{ mode === 'passthrough' ? '打洞 · 原生直接顯示' : 'canvas · 鏡像幀' }}</span>
              </div>

              <div
                class="nl__layer nl__layer--hud"
                :class="{ 'is-selected': selected === 'hud' }"
                @click="selectFromStage('hud')"
              >
                <div class="nl__toolbar"><span /><span /><span /></div>
                <div class="nl__card">
                  <strong>台北 101</strong>
                  <span>HTML 卡片疊在地圖之上</span>
                </div>
                <span class="nl__tag">HTML / CSS</span>
              </div>
            </div>
          </div>
        </div>

        <div class="nl__panel aq-card">
          <ol class="nl__list">
            <li v-for="id in LAYER_ORDER" :key="id">
              <button
                class="nl__item"
                :class="{ 'is-active': selected === id }"
                type="button"
                :aria-pressed="selected === id"
                @click="selected = id"
              >
                <Icon :name="LAYERS[id].icon" :size="18" />
                <span class="nl__item-text">
                  <strong>{{ LAYERS[id].title }}</strong>
                  <small>{{ LAYERS[id].subtitle }}</small>
                </span>
              </button>
            </li>
          </ol>

          <div class="nl__detail" aria-live="polite">
            <p class="nl__summary">{{ layer.summary[mode] }}</p>
            <pre class="aq-code"><code>{{ layer.snippet[mode] }}</code></pre>
            <a class="nl__more" href="/guide/nativeview">
              閱讀 Native view 文件
              <Icon name="arrow-right" :size="16" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nl__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 32px;
  align-items: start;
}

.nl__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.nl__segment {
  display: inline-flex;
  padding: 4px;
  border: 1px solid var(--aq-border-strong);
  border-radius: 999px;
  background: var(--aq-surface);
}

.nl__seg-btn,
.nl__explode {
  min-height: 40px;
  padding: 0 18px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--aq-text-2);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s var(--aq-ease), color 0.2s var(--aq-ease);
}

.nl__seg-btn:hover,
.nl__explode:hover {
  color: var(--aq-text-1);
}

.nl__seg-btn.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.nl__explode {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--aq-border-strong);
}

.nl__explode.is-active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

/* 舞台：疊合時三層同面，展開時以等角視角拉開 */
/* isolation 把 3D 變形限制在舞台自己的堆疊脈絡，展開後不會蓋住右側面板與導覽列 */
.nl__stage {
  position: relative;
  z-index: 0;
  isolation: isolate;
  width: 100%;
  aspect-ratio: 16 / 12;
  perspective: 1100px;
}

.nl__stack {
  position: absolute;
  inset: 12% 8%;
  transform-style: preserve-3d;
  transition: transform 0.7s var(--aq-ease);
}

.nl__stage.is-exploded .nl__stack {
  transform: rotateX(58deg) rotateZ(-32deg);
}

.nl__layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border: 1px solid var(--aq-border-strong);
  border-radius: 18px;
  transform: translateZ(var(--z, 0px));
  transition: transform 0.7s var(--aq-ease), border-color 0.2s var(--aq-ease), box-shadow 0.2s var(--aq-ease);
}

.nl__layer--native {
  --z: 0px;
  background: var(--aq-surface);
}

.nl__layer--webview {
  --z: 0.5px;
}

.nl__layer--hud {
  --z: 1px;
}

.nl__stage.is-exploded .nl__layer--webview {
  --z: 64px;
}

.nl__stage.is-exploded .nl__layer--hud {
  --z: 128px;
}

.nl__stage.is-exploded .nl__layer {
  cursor: pointer;
}

.nl__layer.is-selected {
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft), 0 18px 40px -18px var(--aq-glow);
}

.nl__tag {
  position: absolute;
  left: 12px;
  bottom: 10px;
  padding: 3px 10px;
  border: 1px solid var(--aq-border-strong);
  border-radius: 999px;
  background: color-mix(in srgb, var(--aq-surface) 90%, transparent);
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--aq-text-2);
}

/* 疊合時三個標籤落在同一角，以不同高度錯開避免互相遮住 */
.nl__layer--webview .nl__tag {
  bottom: 82px;
}

.nl__layer--hud .nl__tag {
  bottom: 46px;
}

/* 原生層：以向量繪製的簡化地圖 */
.nl__map {
  display: block;
  width: 100%;
  height: 100%;
}

.nl__map-bg {
  fill: #0f2a44;
}

.nl__map-roads {
  stroke: #2b5d8f;
}

.nl__map-pin circle {
  fill: #38bdf8;
}

.nl__map-pin .nl__map-halo {
  fill: rgba(56, 189, 248, 0.28);
}

:global(:root:not(.dark)) .nl__map-bg {
  fill: #dbeafe;
}

:global(:root:not(.dark)) .nl__map-roads {
  stroke: #8fb6e8;
}

:global(:root:not(.dark)) .nl__map-pin circle {
  fill: #0a6ddb;
}

:global(:root:not(.dark)) .nl__map-pin .nl__map-halo {
  fill: rgba(10, 109, 219, 0.22);
}

/* WebView 層：穿透時是一格洞，鏡像時是帶掃描線的畫布 */
.nl__layer--webview.is-passthrough {
  border-style: dashed;
  background: transparent;
}

.nl__layer--webview.is-mirror {
  background:
    repeating-linear-gradient(0deg, transparent 0 3px, color-mix(in srgb, var(--aq-accent-2) 10%, transparent) 3px 4px),
    color-mix(in srgb, var(--aq-surface) 22%, transparent);
}

/* HUD 層 */
.nl__layer--hud {
  background: color-mix(in srgb, var(--aq-accent-2) 5%, transparent);
}

.nl__toolbar {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid var(--aq-border-strong);
  border-radius: 999px;
  background: color-mix(in srgb, var(--aq-surface) 86%, transparent);
}

.nl__toolbar span {
  width: 36px;
  height: 6px;
  border-radius: 3px;
  background: var(--aq-border-strong);
}

.nl__toolbar span:first-child {
  width: 64px;
  background: var(--vp-c-brand-2);
}

.nl__card {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  border: 1px solid var(--aq-border-strong);
  border-radius: 12px;
  background: color-mix(in srgb, var(--aq-surface) 90%, transparent);
  font-size: 13px;
  color: var(--aq-text-1);
}

.nl__card span {
  font-size: 12px;
  color: var(--aq-text-muted);
}

/* 右側檢視面板 */
.nl__panel {
  position: relative;
  z-index: 1;
  padding: 20px;
}

.nl__list {
  display: grid;
  gap: 8px;
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
}

.nl__item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 52px;
  padding: 8px 14px;
  border: 1px solid var(--aq-border);
  border-radius: var(--aq-radius-sm);
  background: transparent;
  color: var(--aq-text-2);
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s var(--aq-ease), border-color 0.2s var(--aq-ease), color 0.2s var(--aq-ease);
}

.nl__item:hover {
  background: var(--aq-surface-hover);
}

.nl__item.is-active {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.nl__item-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.nl__item-text strong {
  font-size: 15px;
  color: var(--aq-text-1);
}

.nl__item-text small {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--aq-text-muted);
}

.nl__summary {
  margin: 0 0 16px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--aq-text-2);
}

.nl__more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.nl__more:hover {
  text-decoration: underline;
}

@media (max-width: 960px) {
  .nl__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 480px) {
  .nl__stage {
    aspect-ratio: 1 / 1;
  }
}
</style>
