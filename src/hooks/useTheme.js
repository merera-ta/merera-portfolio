import { useContext } from 'react'
import { ThemeContext } from '../context/themeContext.js'

// Single shared theme state backed by ThemeProvider so Navbar, App, and any
// future consumer stay in sync without duplicate state instances.
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
