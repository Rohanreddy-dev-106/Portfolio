import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'
import { APPS } from './appRegistry'

const WindowManagerContext = createContext(null)

const CASCADE = 26
const TASKBAR_HEIGHT = 40

function isMobileViewport() {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), Math.max(min, max))
}

function defaultRect(app, count, mobile) {
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1280
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 800
  const maxWidth = viewportWidth - 16
  const maxHeight = viewportHeight - TASKBAR_HEIGHT - 16
  const desired = app.defaultSize ?? { width: 720, height: 520 }
  const width = clamp(desired.width, 320, maxWidth)
  const height = clamp(desired.height, 240, maxHeight)

  if (mobile) {
    return { x: 0, y: 0, width: maxWidth, height: maxHeight }
  }

  const offset = (count % 7) * CASCADE
  const x = clamp(46 + offset, 8, viewportWidth - width - 8)
  const y = clamp(28 + offset, 8, viewportHeight - TASKBAR_HEIGHT - height - 8)
  return { x, y, width, height }
}

const initialState = {
  windows: [],
  activeId: null,
  zCounter: 20,
  nextId: 1,
  recentApps: [],
}

function reducer(state, action) {
  switch (action.type) {
    case 'open': {
      const { appId, app, props, instanceKey, mobile } = action
      const existing = app.singleton === false
        ? state.windows.find(
            (win) => win.appId === appId && (instanceKey ? win.instanceKey === instanceKey : false)
          )
        : state.windows.find((win) => win.appId === appId)

      if (existing) {
        const z = state.zCounter + 1
        return {
          ...state,
          zCounter: z,
          activeId: existing.id,
          recentApps: [appId, ...state.recentApps.filter((id) => id !== appId)].slice(0, 8),
          windows: state.windows.map((win) =>
            win.id === existing.id
              ? {
                  ...win,
                  minimized: false,
                  z,
                  props: props ? { ...win.props, ...props } : win.props,
                }
              : win
          ),
        }
      }

      const id = instanceKey
        ? `${appId}:${instanceKey}:${state.nextId}`
        : app.singleton === false
          ? `${appId}:${state.nextId}`
          : appId
      const rect = defaultRect(app, state.windows.length, mobile)
      const z = state.zCounter + 1
      const nextWindow = {
        id,
        appId,
        instanceKey: instanceKey ?? null,
        icon: app.icon,
        title: null,
        props: { ...(app.defaultProps ?? {}), ...(props ?? {}) },
        minimized: false,
        maximized: mobile,
        prevRect: null,
        z,
        ...rect,
      }
      return {
        ...state,
        windows: [...state.windows, nextWindow],
        activeId: id,
        zCounter: z,
        nextId: state.nextId + 1,
        recentApps: [appId, ...state.recentApps.filter((item) => item !== appId)].slice(0, 8),
      }
    }

    case 'close': {
      const windows = state.windows.filter((win) => win.id !== action.id)
      const nextActive = windows
        .filter((win) => !win.minimized)
        .sort((a, b) => b.z - a.z)[0]
      return { ...state, windows, activeId: nextActive?.id ?? null }
    }

    case 'focus': {
      if (state.activeId === action.id) return state
      const target = state.windows.find((win) => win.id === action.id)
      if (!target) return state
      const z = state.zCounter + 1
      return {
        ...state,
        zCounter: z,
        activeId: action.id,
        windows: state.windows.map((win) =>
          win.id === action.id ? { ...win, z, minimized: false } : win
        ),
      }
    }

    case 'minimize': {
      const windows = state.windows.map((win) =>
        win.id === action.id ? { ...win, minimized: true } : win
      )
      const nextActive = windows
        .filter((win) => !win.minimized)
        .sort((a, b) => b.z - a.z)[0]
      return { ...state, windows, activeId: nextActive?.id ?? null }
    }

    case 'restore': {
      const z = state.zCounter + 1
      return {
        ...state,
        zCounter: z,
        activeId: action.id,
        windows: state.windows.map((win) =>
          win.id === action.id ? { ...win, minimized: false, z } : win
        ),
      }
    }

    case 'toggleMaximize': {
      return {
        ...state,
        windows: state.windows.map((win) => {
          if (win.id !== action.id) return win
          if (win.maximized) {
            return {
              ...win,
              maximized: false,
              ...(win.prevRect ?? { x: 40, y: 30, width: 760, height: 520 }),
              prevRect: null,
            }
          }
          return {
            ...win,
            maximized: true,
            prevRect: { x: win.x, y: win.y, width: win.width, height: win.height },
          }
        }),
      }
    }

    case 'setRect': {
      return {
        ...state,
        windows: state.windows.map((win) =>
          win.id === action.id ? { ...win, ...action.rect, maximized: false, prevRect: null } : win
        ),
      }
    }

    case 'setTitle': {
      return {
        ...state,
        windows: state.windows.map((win) =>
          win.id === action.id ? { ...win, title: action.title } : win
        ),
      }
    }

    case 'minimizeAll': {
      const anyVisible = state.windows.some((win) => !win.minimized)
      return {
        ...state,
        activeId: null,
        windows: state.windows.map((win) => ({ ...win, minimized: anyVisible })),
      }
    }

    case 'cycle': {
      const ordered = [...state.windows].sort((a, b) => b.z - a.z)
      if (ordered.length === 0) return state
      const currentIndex = ordered.findIndex((win) => win.id === state.activeId)
      const next = ordered[(currentIndex + 1) % ordered.length]
      const z = state.zCounter + 1
      return {
        ...state,
        zCounter: z,
        activeId: next.id,
        windows: state.windows.map((win) =>
          win.id === next.id ? { ...win, minimized: false, z } : win
        ),
      }
    }

    default:
      return state
  }
}

export function WindowManagerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const openApp = useCallback((appId, props, options = {}) => {
    const app = APPS[appId]
    if (!app) return null
    dispatch({
      type: 'open',
      appId,
      app,
      props,
      instanceKey: options.instanceKey,
      mobile: isMobileViewport(),
    })
    return appId
  }, [])

  const closeWindow = useCallback((id) => dispatch({ type: 'close', id }), [])
  const focusWindow = useCallback((id) => dispatch({ type: 'focus', id }), [])
  const minimizeWindow = useCallback((id) => dispatch({ type: 'minimize', id }), [])
  const restoreWindow = useCallback((id) => dispatch({ type: 'restore', id }), [])
  const toggleMaximize = useCallback((id) => dispatch({ type: 'toggleMaximize', id }), [])
  const setWindowRect = useCallback((id, rect) => dispatch({ type: 'setRect', id, rect }), [])
  const setWindowTitle = useCallback((id, title) => dispatch({ type: 'setTitle', id, title }), [])
  const minimizeAll = useCallback(() => dispatch({ type: 'minimizeAll' }), [])
  const cycleWindows = useCallback(() => dispatch({ type: 'cycle' }), [])

  const value = useMemo(
    () => ({
      ...state,
      openApp,
      closeWindow,
      focusWindow,
      minimizeWindow,
      restoreWindow,
      toggleMaximize,
      setWindowRect,
      setWindowTitle,
      minimizeAll,
      cycleWindows,
    }),
    [
      state,
      openApp,
      closeWindow,
      focusWindow,
      minimizeWindow,
      restoreWindow,
      toggleMaximize,
      setWindowRect,
      setWindowTitle,
      minimizeAll,
      cycleWindows,
    ]
  )

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>
}

export function useWindows() {
  const context = useContext(WindowManagerContext)
  if (!context) throw new Error('useWindows must be used inside WindowManagerProvider')
  return context
}

export function useWindowInstance(id) {
  const { windows, ...api } = useWindows()
  const win = windows.find((item) => item.id === id) ?? null
  return { win, ...api }
}
