import { render as rtlRender } from '@testing-library/react'
import type { ReactElement } from 'react'
import type { RenderOptions } from '@testing-library/react'

// Custom render function with providers
export function render(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return rtlRender(ui, {
    ...options,
  })
}

// Re-export everything
export * from '@testing-library/react'

