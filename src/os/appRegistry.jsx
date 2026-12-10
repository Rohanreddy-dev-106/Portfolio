import { lazy } from 'react'

/*
 * One registry drives the desktop, Start menu, taskbar and Search.
 * Apps are lazy-loaded so the desktop shell stays light.
 */
export const APPS = {
  computer: {
    icon: 'computer',
    component: lazy(() => import('../apps/FolderHubApp')),
    defaultProps: { kind: 'computer' },
    defaultSize: { width: 720, height: 500 },
  },
  about: {
    icon: 'about',
    component: lazy(() => import('../apps/AboutApp')),
    defaultSize: { width: 780, height: 560 },
  },
  projects: {
    icon: 'projects',
    component: lazy(() => import('../apps/ProjectsApp')),
    defaultSize: { width: 860, height: 580 },
  },
  ie: {
    icon: 'ie',
    component: lazy(() => import('../apps/InternetExplorerApp')),
    defaultSize: { width: 900, height: 620 },
  },
  skills: {
    icon: 'skills',
    component: lazy(() => import('../apps/ControlPanelApp')),
    defaultSize: { width: 820, height: 580 },
  },
  resume: {
    icon: 'resume',
    component: lazy(() => import('../apps/ResumeApp')),
    defaultSize: { width: 780, height: 620 },
  },
  experience: {
    icon: 'experience',
    component: lazy(() => import('../apps/ExperienceApp')),
    defaultSize: { width: 780, height: 540 },
  },
  contact: {
    icon: 'contact',
    component: lazy(() => import('../apps/ContactApp')),
    defaultSize: { width: 840, height: 580 },
  },
  recycle: {
    icon: 'recycleEmpty',
    component: lazy(() => import('../apps/RecycleBinApp')),
    defaultSize: { width: 700, height: 480 },
  },
  documents: {
    icon: 'documents',
    component: lazy(() => import('../apps/FolderHubApp')),
    defaultProps: { kind: 'documents' },
    defaultSize: { width: 720, height: 500 },
  },
  pictures: {
    icon: 'pictures',
    component: lazy(() => import('../apps/MyPicturesApp')),
    defaultSize: { width: 720, height: 520 },
  },
  settings: {
    icon: 'settings',
    component: lazy(() => import('../apps/DisplayPropertiesApp')),
    defaultSize: { width: 600, height: 540 },
  },
  notepad: {
    icon: 'notepad',
    component: lazy(() => import('../apps/NotepadApp')),
    singleton: false,
    defaultProps: { docId: 'welcome' },
    defaultSize: { width: 620, height: 480 },
  },
  search: {
    icon: 'search',
    component: lazy(() => import('../apps/SearchApp')),
    defaultSize: { width: 660, height: 500 },
  },
  help: {
    icon: 'help',
    component: lazy(() => import('../apps/HelpApp')),
    defaultSize: { width: 720, height: 540 },
  },
}

/** Icons shown on the desktop, top to bottom, in their default columns. */
export const DESKTOP_ICONS = [
  'about',
  'projects',
  'resume',
  'experience',
  'skills',
  'contact',
  'computer',
  'recycle',
]

/** Items pinned to the left column of the Start menu. */
export const START_PINNED = ['ie', 'about', 'projects', 'resume', 'experience', 'skills', 'contact']

/** Items on the right (system places) column of the Start menu. */
export const START_SYSTEM = [
  'documents',
  'pictures',
  'computer',
  'skills',
  'search',
  'help',
]

/** Everything listed under All Programs. */
export const ALL_PROGRAMS = [
  'ie',
  'about',
  'projects',
  'skills',
  'resume',
  'experience',
  'contact',
  'documents',
  'pictures',
  'computer',
  'settings',
  'search',
  'help',
  'recycle',
  'notepad',
]

export function getAppTitle(t, appId) {
  return t?.xp?.apps?.[appId]?.title ?? appId
}
