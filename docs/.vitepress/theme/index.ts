import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import AqutterHome from './components/AqutterHome.vue'
import './custom.css'

const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('AqutterHome', AqutterHome)
  },
}

export default theme
