import { useRef } from 'react'
import XpIcon from '../os/icons/XpIcon'
import MenuBar from '../os/MenuBar'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { PERSONAL } from '../data/portfolioData'

export default function ResumeApp({ windowId }) {
  const { t } = useLanguage()
  const { closeWindow } = useWindows()
  const frameRef = useRef(null)
  const labels = t.xp?.resume ?? {}

  const openInTab = () => window.open(PERSONAL.resumeUrl, '_blank', 'noopener,noreferrer')

  const download = () => {
    const link = document.createElement('a')
    link.href = PERSONAL.resumeUrl
    link.download = PERSONAL.resumeFilename
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  const print = () => {
    try {
      frameRef.current?.contentWindow?.print()
    } catch {
      openInTab()
    }
  }

  const menus = [
    {
      label: t.xp?.menus?.file ?? 'File',
      items: [
        { label: labels.download ?? 'Download', onClick: download },
        { label: labels.openTab ?? 'Open in new tab', onClick: openInTab },
        { label: labels.print ?? 'Print', onClick: print },
        { separator: true },
        { label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) },
      ],
    },
    {
      label: t.xp?.menus?.view ?? 'View',
      items: [
        { label: labels.refresh ?? 'Refresh', onClick: () => frameRef.current?.contentWindow?.location.reload() },
      ],
    },
    {
      label: t.xp?.menus?.help ?? 'Help',
      items: [
        {
          label: labels.about ?? 'About this file',
          onClick: openInTab,
        },
      ],
    },
  ]

  return (
    <div className="resume-app">
      <MenuBar menus={menus} ariaLabel={labels.menuLabel ?? 'Resume menu'} />

      <div className="xp-toolbar">
        <button type="button" className="xp-tool-btn" onClick={download}>
          <XpIcon name="resume" size={20} />
          <span>{labels.download ?? 'Download'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={openInTab}>
          <XpIcon name="ie" size={20} />
          <span>{labels.openTab ?? 'Open in new tab'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={print}>
          <XpIcon name="print" size={20} />
          <span>{labels.print ?? 'Print'}</span>
        </button>
      </div>

      <div className="resume-info">
        <XpIcon name="filePdf" size={26} />
        <div className="resume-info-main">
          <strong>{PERSONAL.resumeFilename}</strong>
          <span className="xp-muted">{PERSONAL.resumeUrl}</span>
        </div>
        <span className="xp-badge">PDF</span>
      </div>

      <div className="resume-frame-wrap">
        <iframe ref={frameRef} src={PERSONAL.resumeUrl} title={labels.previewTitle ?? 'Resume preview'} className="resume-frame" />
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {labels.fallback ??
            'If the preview does not appear, use Open in new tab or Download above.'}
        </span>
        <span className="xp-status-seg">{labels.documentType ?? 'PDF Document'}</span>
      </div>
    </div>
  )
}
