import { ref } from 'vue'

// 「已複製」提示維持的毫秒數
const FEEDBACK_MS = 1600

/** 複製文字到剪貼簿，並短暫提供 `copied` 狀態供按鈕顯示回饋。 */
export const useCopy = () => {
  const copied = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  const copy = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text)
    }
    catch {
      // 剪貼簿權限被拒（非 https 或使用者封鎖）時不顯示「已複製」，避免給出錯誤回饋
      copied.value = false
      return
    }
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, FEEDBACK_MS)
  }

  return { copied, copy }
}
