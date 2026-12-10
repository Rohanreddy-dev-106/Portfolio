/*
 * Rohan XP interface strings (EN / FR).
 * Portfolio content itself still lives in the original `translations.js`
 * sections (about, projects, skills, education, contact) and is reused.
 */

const EN = {
  start: 'start',
  apps: {
    computer: { title: 'My Computer' },
    about: { title: 'About Me' },
    projects: { title: 'My Projects' },
    ie: { title: 'Internet Explorer' },
    skills: { title: 'Control Panel' },
    resume: { title: 'My Resume' },
    experience: { title: 'Experience' },
    contact: { title: 'Contact' },
    recycle: { title: 'Recycle Bin' },
    documents: { title: 'My Documents' },
    pictures: { title: 'My Pictures' },
    settings: { title: 'Display Properties' },
    notepad: { title: 'Notepad' },
    search: { title: 'Search' },
    help: { title: 'Help and Support' },
  },
  common: { ok: 'OK', cancel: 'Cancel', apply: 'Apply', close: 'Close' },
  menus: { file: 'File', edit: 'Edit', view: 'View', format: 'Format', tools: 'Tools', help: 'Help' },
  explorer: {
    back: 'Back',
    forward: 'Forward',
    up: 'Up',
    home: 'Home',
    search: 'Search',
    folders: 'Folders',
    views: 'Views',
    refresh: 'Refresh',
    address: 'Address',
    go: 'Go',
    objects: '{count} objects',
    empty: 'This folder is empty',
    notFound: 'Folder not found',
    linkCopied: 'Link copied',
    copyFailed: 'Copy failed',
    otherPlaces: 'Other Places',
    open: 'Open',
    properties: 'Properties',
  },
  desktop: {
    open: 'Open',
    emptyRecycle: 'Empty Recycle Bin',
    emptyRecycleConfirm: 'Are you sure you want to permanently delete these items?',
    empty: 'Empty',
    properties: 'Properties',
    propertiesType: 'Type: Portfolio application',
    propertiesTarget: 'Target',
    desktopMenu: 'Desktop',
    autoArrange: 'Auto Arrange Icons',
    alignGrid: 'Align Icons to Grid',
    refresh: 'Refresh',
    paste: 'Paste',
    changeWallpaper: 'Change Wallpaper…',
    displayProperties: 'Display Properties…',
  },
  taskbar: {
    quickLaunch: 'Quick Launch',
    internet: 'Internet Explorer',
    showDesktop: 'Show Desktop',
    myComputer: 'My Computer',
    restore: 'Restore',
    minimize: 'Minimize',
    maximize: 'Maximize',
    minimizeAll: 'Minimize All Windows',
    properties: 'Properties',
    taskbarMenu: 'Taskbar menu',
  },
  startMenu: {
    userSubtitle: 'Data Science · Machine Learning · AI',
    allPrograms: 'All Programs',
    recentDocuments: 'My Recent Documents',
    noRecent: 'No recent documents',
    logOff: 'Log Off',
    turnOff: 'Turn Off Computer',
    back: 'Back',
  },
  tray: {
    language: 'Language',
    english: 'English',
    french: 'French',
    volume: 'Volume',
    network: 'Network',
    dateTime: 'Date and time',
    volumeLevel: 'Volume level',
    mute: 'Mute',
    testSound: 'Play test sound',
    soundSettings: 'Sounds and Audio Devices',
    localArea: 'Local Area Connection',
    connected: 'Connected',
    offline: 'Offline',
    networkHint: 'Status is reported by your browser.',
    openBrowser: 'Open Internet Explorer',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
  },
  boot: {
    clickToContinue: 'Click to continue',
    skip: 'Skip',
    edition: 'Professional',
    starting: 'Starting up…',
    copyright: 'Copyright © 2026 Sai Rohan Reddy',
    loadingHint: 'Click to continue',
    welcomeBrand: 'Welcome',
    userSub: 'Data Science · Machine Learning · AI',
    logonHint: 'Click your user name to log on',
    footerLeft: 'Copyright © 2026 Sai Rohan Reddy',
    footerRight: 'To begin, click your user name',
  },
  shutdown: {
    message: 'Rohan XP is shutting down…',
    offMessage: 'It’s now safe to turn off your computer.',
    powerOn: 'Turn the computer on',
    powerHint: 'Press the power button to start again.',
  },
  logoff: {
    heading: 'Log Off',
    subtitle: 'Click to log back on',
    hint: 'Your session has ended. Click your user name to continue.',
    footerLeft: 'Rohan XP · Portfolio Edition',
    footerRight: 'Work saved on this computer is not affected.',
  },
  power: {
    title: 'Turn off computer',
    logOffTitle: 'Log Off Windows',
    logOffMessage: 'Are you sure you want to log off?',
    logOff: 'Log Off',
    question: 'What do you want the computer to do?',
    standBy: 'Stand By',
    turnOff: 'Turn Off',
    restart: 'Restart',
    cancel: 'Cancel',
    standbyMessage: 'The computer is on stand by.',
    standbyWake: 'Click to resume',
  },
  errors: {
    appFailed: 'This application could not be loaded.',
    loadingApp: 'Loading…',
  },
  projects: {
    rootFolder: 'My Projects',
    folders: {
      all: 'All Projects',
      ml: 'Machine Learning',
      dl: 'Deep Learning',
      nlp: 'NLP',
      llm: 'LLM Applications',
      security: 'AI Security',
      analysis: 'Data Analysis',
      vision: 'Computer Vision',
      web: 'Web Development',
    },
    tasks: 'Project Tasks',
    openCaseStudy: 'Open case study',
    viewGithub: 'View on GitHub',
    openAll: 'Open all projects',
    githubProfile: 'Open GitHub profile',
    details: 'Details',
    selectHint: 'Select a project to see its details.',
    copyLink: 'Copy link',
    empty: 'This folder is empty',
    emptyNote: 'No published project in this category yet. Other categories may contain related work.',
    largeIcons: 'Large Icons',
    listView: 'List',
    favorites: 'Favorites',
    about: 'About My Projects',
    aboutText:
      'Real projects only, grouped by the domains they belong to. Empty categories are shown honestly rather than filled with invented work.',
    openResume: 'Open resume',
    menuLabel: 'Projects menu',
  },
  about: {
    general: 'General',
    education: 'Education',
    interests: 'Interests',
    career: 'Career',
    tabs: 'About sections',
    system: 'System:',
    portfolioEdition: 'Portfolio Edition',
    registeredTo: 'Registered to:',
    computer: 'Computer:',
    contact: 'Contact:',
    viewProjects: 'View projects',
    openResume: 'Open resume',
    contactMe: 'Contact me',
    educationNote: 'Academic records, newest first.',
    openExperience: 'Open experience timeline',
    learningJourney: 'Learning journey',
    focusAreas: 'Focus areas',
    focusData: 'Exploratory analysis, statistics and measurable results.',
    focusMl: 'Supervised and unsupervised workflows, evaluation.',
    focusDl: 'Computer vision and neural network pipelines.',
    focusLlm: 'Language models, RAG and LangChain applications.',
    focusSecurity: 'Prompt-injection defense and LLM guardrails.',
    objective: 'Career objective',
    openTo: 'Open to opportunities',
    openToText:
      'Data Science, Machine Learning and AI internship or entry-level roles. Reach out by email or through the contact form.',
  },
  ie: {
    homeTitle: 'Home Page',
    articlesTitle: 'Articles',
    notesTitle: 'Learning Notes',
    journeyTitle: 'AI Learning Journey',
    profilesTitle: 'Profiles',
    menuLabel: 'Internet Explorer menu',
    addFavorite: 'Add to Favorites',
    removeFavorite: 'Remove from Favorites',
    copyAddress: 'Copy Address',
    about: 'About Internet Explorer',
    aboutText:
      'Rohan XP · Internet Explorer 6-inspired shell. Every page is part of this portfolio.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    welcomeHeading: 'Welcome!',
    whatsNew: 'What’s New',
    quickLinks: 'Quick Links',
    contactBox: 'Contact',
    noticeTitle: 'About this site',
    noticeText:
      'This personal home page is part of the Rohan XP desktop portfolio. Every project and article here is real work from the portfolio; nothing is a placeholder.',
    bestViewed: 'Best viewed at 1024 × 768',
    articlesIntro:
      'Case studies from the project files: the problem, the solution and the stack behind each build.',
    readMore: 'Read the case study',
    notesIntro:
      'First-person notes on the tools and methods used across the projects: what each skill is, how it is used, and what is being learned next.',
    relatedProjects: 'Related projects',
    profilesIntro: 'Find the portfolio and the person behind it elsewhere on the web.',
    openResume: 'Open resume',
    errorTip1: 'Check that the address is spelled correctly.',
    errorTip2: 'Use the Links bar to open a known page.',
    openExternally: 'Open in a new tab',
    focusAreas: 'Focus areas',
    focusData: 'Exploratory analysis, statistics and measurable results.',
    focusMl: 'Supervised and unsupervised workflows, evaluation.',
    focusDl: 'Computer vision and neural network pipelines.',
    focusLlm: 'Language models, RAG and LangChain applications.',
    focusSecurity: 'Prompt-injection defense and LLM guardrails.',
  },
  skillsApp: {
    controlPanel: 'Control Panel',
    intro: 'Windows XP-style settings for the Rohan XP portfolio.',
    skills: 'Skills',
    seeAlso: 'See Also',
    display: 'Display',
    sounds: 'Sounds',
    language: 'Language',
    system: 'System Information',
    pictures: 'Wallpapers',
    help: 'Help',
    helpTopics: 'Help and Support',
    contact: 'Contact Rohan',
    pickCategory: 'Pick a category',
    levelsNote:
      'No proficiency percentages are shown. Each skill note explains how the skill is actually used and what is being learned next.',
    inProjects: 'Used in projects',
    backToSkills: 'Back to skills',
  },
  resume: {
    download: 'Download',
    openTab: 'Open in new tab',
    print: 'Print',
    refresh: 'Refresh',
    about: 'About this file',
    menuLabel: 'Resume menu',
    previewTitle: 'Resume preview',
    fallback: 'If the preview does not appear, use Open in new tab or Download above.',
    documentType: 'PDF Document',
  },
  contactApp: {
    menuLabel: 'Contact menu',
    newMessage: 'New Message',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Copy failed',
    folders: {
      contacts: 'Contacts',
      inbox: 'Inbox',
      outbox: 'Outbox',
      sent: 'Sent Items',
      deleted: 'Deleted Items',
    },
    github: 'GitHub',
    linkedin: 'LinkedIn',
    openResume: 'Open resume',
    messageMenu: 'Message',
    clear: 'Clear',
    help: 'Contact help',
    addressBook: 'Address Book',
    find: 'Find',
    composeTitle: 'New Message',
    to: 'To',
    formHint: 'Messages are delivered by EmailJS.',
    emptyFolder: 'There are no items in this view.',
    ready: 'Ready',
    encryption: 'No encryption (portfolio demo)',
  },
  recycle: {
    title: 'Recycle Bin',
    menuLabel: 'Recycle Bin menu',
    empty: 'Empty Recycle Bin',
    restore: 'Restore',
    tasks: 'Recycle Bin Tasks',
    restoreAll: 'Restore all items',
    emptyTitle: 'Confirm Delete',
    emptyMessage: 'Are you sure you want to delete these items?',
    restoreTitle: 'Restore item',
    restoreError:
      'This item belongs to the previous version of the portfolio and has no original location to restore to.',
    selectAll: 'Select All',
    refresh: 'Refresh',
    about: 'About Recycle Bin',
    aboutText: 'The Recycle Bin keeps deleted files from the previous portfolio design.',
    nameColumn: 'Name',
    originColumn: 'Original Location',
    typeColumn: 'Type',
    item: 'item',
    items: 'items',
    selected: '1 item selected',
    noneSelected: 'No items selected',
    emptyState: 'The Recycle Bin is empty',
    emptyStateNote: 'Deleted items will appear here.',
  },
  experience: {
    title: 'Experience & Milestones',
    subtitle: 'Academic and project record, 2020 – 2026.',
    tasks: 'Experience Tasks',
    openResume: 'Open resume',
    openProjects: 'Open project files',
    contact: 'Contact Rohan',
    about: 'About me',
    profiles: 'Profiles',
    noteTitle: 'Note',
    note: 'This timeline lists academic milestones and personal projects only. No professional employment is claimed.',
    entries: 'milestones',
    openCaseStudy: 'Open case study',
  },
  folderHub: {
    storedOnComputer: 'Files Stored on This Computer',
    hardDrives: 'Hard Disk Drives',
    other: 'Other',
    localDisk: 'Local Disk (C:)',
    driveContentsSuffix: ' contents',
    filesFolders: 'Files and Folders',
    systemTasks: 'System Tasks',
    fileTasks: 'File and Folder Tasks',
    systemInfo: 'View system information',
    programs: 'Add or remove programs',
    changeSetting: 'Change a setting',
    largeIcons: 'Large Icons',
    listView: 'List',
    folderOptions: 'Folder options',
  },
  pictures: {
    menuLabel: 'My Pictures menu',
    setBackground: 'Set as Desktop Background',
    openSettings: 'Display Properties',
    openAbout: 'About Me',
    tasks: 'Picture Tasks',
    noteTitle: 'Note',
    note: 'All wallpapers are original artwork drawn for this portfolio.',
    current: 'Current',
    profilePhoto: 'Profile photo',
    applied: 'Desktop background changed.',
    help: 'Help and Support',
  },
  settings: {
    title: 'Display Properties',
    desktopTab: 'Desktop',
    appearanceTab: 'Appearance',
    soundsTab: 'Sounds',
    languageTab: 'Language',
    wallpaper: 'Background',
    themes: {
      luna: 'Windows XP style (Blue)',
      olive: 'Windows XP style (Olive Green)',
      silver: 'Windows XP style (Silver)',
    },
    wallpapers: {
      bliss: 'Bliss (Green Hills)',
      azul: 'Azul',
      sunset: 'Sunset Ridge',
      crystal: 'Crystal',
    },
    restoreDefault: 'Restore default',
    undo: 'Undo changes',
    appearanceHint:
      'Choose a window and taskbar colour scheme. Changes apply to the whole desktop.',
    theme: 'Windows and buttons',
    soundScheme: 'Sound scheme',
    soundHint: 'Interface sounds are generated in the browser and never autoplay.',
    muteAll: 'Mute all sounds',
    volume: 'Volume',
    soundEvents: {
      startup: 'Startup',
      shutdown: 'Shutdown',
      open: 'Open window',
      close: 'Close window',
      error: 'Error',
      notify: 'Notification',
      menu: 'Menu command',
    },
    play: 'Play',
    languageTitle: 'Language',
    languageHint:
      'Choose the interface language. Content in both languages comes from the same portfolio files.',
    languageApplies: 'Language changes apply immediately.',
    resetAll: 'Reset all',
  },
  notepad: {
    menuLabel: 'Notepad menu',
    new: 'New',
    saveAs: 'Save As…',
    print: 'Print…',
    copyAll: 'Copy all',
    copied: 'Copied!',
    copyFailed: 'Copy failed',
    selectAll: 'Select all',
    clear: 'Clear',
    wordWrap: 'Word wrap',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    zoomReset: 'Reset zoom',
    statusBar: 'Status bar',
    aboutFile: 'About this file',
    aboutText: 'A document from the Rohan XP portfolio.',
    saved: 'File saved.',
    line: 'Ln',
    column: 'Col',
  },
  help: {
    title: 'Help and Support',
    searchPlaceholder: 'Search for help',
    search: 'Search',
    pickTopic: 'Pick a Help topic',
    noResults: 'No help topics match your search.',
    askSomeone: 'Ask someone',
    contact: 'Contact Rohan',
    readingHint: 'Help topic from the Rohan XP documentation.',
    openNotepad: 'Open in Notepad',
    displayProperties: 'Display Properties',
    topics: 'Help topics',
    topicsCount: 'topics',
  },
  search: {
    title: 'Search Companion',
    intro: 'Search the whole portfolio: applications, project files, skills and web pages.',
    chooseScope: 'Choose a search option',
    all: 'All',
    apps: 'Applications',
    projects: 'Projects',
    skills: 'Skills',
    web: 'Web pages',
    prompt: 'Search for files, folders, projects, skills or pages',
    placeholder: 'Type a name or keyword…',
    search: 'Search',
    hint: 'Type a keyword to begin. Try “Python”, “DataLens” or “wallpaper”.',
    noResults: 'No results found. Try a different keyword or scope.',
    results: 'Results',
    appHint: 'Open this application',
    resultsCount: 'results',
  },
  docs: {
    welcome: {
      title: 'welcome.txt',
      content: `Rohan XP · Portfolio Edition
Welcome to the desktop of Sai Rohan Reddy.

This portfolio is a working desktop: icons select and drag, windows move and resize, and every application opens real content.

Try this:
- Double-click a desktop icon.
- Right-click the desktop for display options.
- Click start to explore every program.
- Switch between English and French from the system tray (EN/FR).

No account is needed. Nothing is installed on your computer.

Copyright © 2026 Sai Rohan Reddy`,
    },
    readme: {
      title: 'readme.txt',
      content: `ROHAN XP README.TXT
===================

A portfolio built as a Windows XP-style desktop.

Contents:
- About Me: background, education, interests, career objective.
- My Projects: real project files, grouped by domain.
- Internet Explorer: case studies and learning notes.
- Control Panel: skills and detailed notes.
- My Resume: preview, print, download.
- Experience: academic and project milestones.
- Contact: Outlook Express-style contact form.

All portfolio content is preserved from the previous site.
No projects, employers or achievements were invented.

Built with React, Vite and Three.js.`,
    },
    'recycle-old-portfolio': {
      title: 'old-portfolio.html',
      content: `old-portfolio.html
==================

This file is a souvenir of the previous, scrolling portfolio design.

It was replaced by the Rohan XP desktop experience you are using now. The old interface is gone, but its content lives on in About Me, My Projects, Control Panel, My Resume and Experience.

Double-clicking this file will not bring the old site back. The Recycle Bin is a safe place for it to rest.`,
    },
    'help-desktop': {
      title: 'Desktop basics',
      content: `Desktop basics
==============

The desktop is the large area above the taskbar.

Icons
- Single-click an icon to select it.
- Double-click to open it (on touch screens, tap twice).
- Drag icons to move them.
- Right-click the desktop for Refresh, Arrange Icons and Display Properties.

Taskbar
- start opens the Start menu.
- Buttons for open programs appear next to it.
- The notification area on the right holds the clock, volume, network and the EN/FR language switch.`,
    },
    'help-windows': {
      title: 'Working with windows',
      content: `Working with windows
====================

Every application opens in a window.

- Drag the title bar to move a window.
- Drag any edge or corner to resize it.
- Use the buttons on the title bar to minimize, maximize or close.
- Drag a window to the top edge to maximize it, or to the left/right edge to snap it to half the screen.
- Double-click the title bar to maximize or restore.
- Click a taskbar button to switch to that window; click it again to minimize.
- Alt+Tab cycles windows. Alt+F4 closes the active window. Escape closes menus.`,
    },
    'help-shortcuts': {
      title: 'Keyboard shortcuts',
      content: `Keyboard shortcuts
==================

Desktop
- Arrow keys move between icons when the desktop has focus.
- Enter opens the selected icon.
- F5 refreshes the desktop.
- Escape closes the Start menu.

Windows
- Alt+Tab: switch between windows.
- Alt+F4: close the active window.
- Escape: close menus and dialogs.
- Arrow keys + Enter: move through menus and activate an item.
- Tab / Shift+Tab: move focus inside the window.

Some shortcuts may be reserved by your browser or operating system.`,
    },
    'help-display': {
      title: 'Changing the look',
      content: `Changing the look
=================

Right-click the desktop and choose Display Properties (or open it from Control Panel).

Desktop tab: choose a wallpaper. All wallpapers are original artwork.
Appearance tab: switch between Luna Blue, Olive Green and Silver.
Language tab: switch between English and French.
Sounds tab: mute, set the volume and test interface sounds.

Changes are saved in your browser and remembered next time.`,
    },
    'help-sound': {
      title: 'Sounds',
      content: `Sounds
======

Interface sounds are optional and generated with the Web Audio API.

- Use the speaker icon in the notification area to mute or change the volume.
- Open Sounds and Audio Devices from that popup for a full list of sounds.
- Browsers block sound until you interact with the page; the first click enables it.
- Sounds never autoplay and the mute setting is remembered.`,
    },
    'help-projects': {
      title: 'Finding work',
      content: `Finding work
============

My Projects
- The project explorer groups real projects by domain.
- Folders with no published project are shown as empty rather than filled with invented work.
- Select a project to see its stack and result in the Details pane.
- Double-click a project to open its case study in Internet Explorer.

Internet Explorer
- Articles: problem/solution case studies.
- Learning Notes: first-person skill notes.
- AI Learning Journey and Profiles complete the site.

Control Panel has the same skills, organised as XP applets.`,
    },
    'help-contact': {
      title: 'Contact',
      content: `Contact
=======

Open Contact from the desktop or Start menu.

- Use the form to send a message through EmailJS.
- Copy the email address with one click.
- GitHub and LinkedIn links open in a new tab.
- The resume can be previewed, printed or downloaded.`,
    },
    'help-about': {
      title: 'About this portfolio',
      content: `About this portfolio
====================

Rohan XP is a portfolio for Sai Rohan Reddy, a B.Tech Computer Science graduate (2026) from St. Martin's Engineering College, Telangana, focused on data science, machine learning and AI.

The interface is an original Windows XP-inspired recreation. It uses no Microsoft wallpaper, icons or sounds: all graphics are drawn as SVG and all sounds are synthesised in the browser.

Built with React, Vite, React Three Fiber and Three.js.

Copyright © 2026 Sai Rohan Reddy.`,
    },
  },
}

const FR = {
  start: 'démarrer',
  apps: {
    computer: { title: 'Poste de travail' },
    about: { title: 'À propos de moi' },
    projects: { title: 'Mes projets' },
    ie: { title: 'Internet Explorer' },
    skills: { title: 'Panneau de configuration' },
    resume: { title: 'Mon CV' },
    experience: { title: 'Expérience' },
    contact: { title: 'Contact' },
    recycle: { title: 'Corbeille' },
    documents: { title: 'Mes documents' },
    pictures: { title: 'Mes images' },
    settings: { title: 'Propriétés de l’affichage' },
    notepad: { title: 'Bloc-notes' },
    search: { title: 'Rechercher' },
    help: { title: 'Aide et support' },
  },
  common: { ok: 'OK', cancel: 'Annuler', apply: 'Appliquer', close: 'Fermer' },
  menus: { file: 'Fichier', edit: 'Édition', view: 'Affichage', format: 'Format', tools: 'Outils', help: 'Aide' },
  explorer: {
    back: 'Précédent',
    forward: 'Suivant',
    up: 'Monter',
    home: 'Accueil',
    search: 'Rechercher',
    folders: 'Dossiers',
    views: 'Affichage',
    refresh: 'Actualiser',
    address: 'Adresse',
    go: 'Aller',
    objects: '{count} objets',
    empty: 'Ce dossier est vide',
    notFound: 'Dossier introuvable',
    linkCopied: 'Lien copié',
    copyFailed: 'Échec de la copie',
    otherPlaces: 'Autres emplacements',
    open: 'Ouvrir',
    properties: 'Propriétés',
  },
  desktop: {
    open: 'Ouvrir',
    emptyRecycle: 'Vider la corbeille',
    emptyRecycleConfirm: 'Voulez-vous vraiment supprimer définitivement ces éléments ?',
    empty: 'Vider',
    properties: 'Propriétés',
    propertiesType: 'Type : application du portfolio',
    propertiesTarget: 'Cible',
    desktopMenu: 'Bureau',
    autoArrange: 'Réorganiser automatiquement',
    alignGrid: 'Aligner sur la grille',
    refresh: 'Actualiser',
    paste: 'Coller',
    changeWallpaper: 'Changer le fond d’écran…',
    displayProperties: 'Propriétés de l’affichage…',
  },
  taskbar: {
    quickLaunch: 'Lancement rapide',
    internet: 'Internet Explorer',
    showDesktop: 'Afficher le Bureau',
    myComputer: 'Poste de travail',
    restore: 'Restaurer',
    minimize: 'Réduire',
    maximize: 'Agrandir',
    minimizeAll: 'Réduire toutes les fenêtres',
    properties: 'Propriétés',
    taskbarMenu: 'Menu de la barre des tâches',
  },
  startMenu: {
    userSubtitle: 'Science des données · Machine Learning · IA',
    allPrograms: 'Tous les programmes',
    recentDocuments: 'Mes documents récents',
    noRecent: 'Aucun document récent',
    logOff: 'Fermer la session',
    turnOff: 'Arrêter l’ordinateur',
    back: 'Retour',
  },
  tray: {
    language: 'Langue',
    english: 'Anglais',
    french: 'Français',
    volume: 'Volume',
    network: 'Réseau',
    dateTime: 'Date et heure',
    volumeLevel: 'Niveau du volume',
    mute: 'Couper le son',
    testSound: 'Jouer un son de test',
    soundSettings: 'Sons et périphériques audio',
    localArea: 'Connexion au réseau local',
    connected: 'Connecté',
    offline: 'Hors ligne',
    networkHint: 'L’état est fourni par votre navigateur.',
    openBrowser: 'Ouvrir Internet Explorer',
    previousMonth: 'Mois précédent',
    nextMonth: 'Mois suivant',
  },
  boot: {
    clickToContinue: 'Cliquez pour continuer',
    skip: 'Passer',
    edition: 'Professionnel',
    starting: 'Démarrage…',
    copyright: 'Copyright © 2026 Sai Rohan Reddy',
    loadingHint: 'Cliquez pour continuer',
    welcomeBrand: 'Bienvenue',
    userSub: 'Science des données · Machine Learning · IA',
    logonHint: 'Cliquez sur votre nom d’utilisateur pour ouvrir la session',
    footerLeft: 'Copyright © 2026 Sai Rohan Reddy',
    footerRight: 'Pour commencer, cliquez sur votre nom d’utilisateur',
  },
  shutdown: {
    message: 'Rohan XP s’arrête…',
    offMessage: 'Vous pouvez maintenant éteindre votre ordinateur.',
    powerOn: 'Allumer l’ordinateur',
    powerHint: 'Appuyez sur le bouton d’alimentation pour redémarrer.',
  },
  logoff: {
    heading: 'Fermer la session',
    subtitle: 'Cliquez pour rouvrir la session',
    hint: 'Votre session est terminée. Cliquez sur votre nom d’utilisateur pour continuer.',
    footerLeft: 'Rohan XP · Édition Portfolio',
    footerRight: 'Les travaux enregistrés sur cet ordinateur ne sont pas affectés.',
  },
  power: {
    title: 'Arrêter l’ordinateur',
    logOffTitle: 'Fermer la session Windows',
    logOffMessage: 'Voulez-vous vraiment fermer la session ?',
    logOff: 'Fermer la session',
    question: 'Que voulez-vous que l’ordinateur fasse ?',
    standBy: 'Mettre en veille',
    turnOff: 'Arrêter',
    restart: 'Redémarrer',
    cancel: 'Annuler',
    standbyMessage: 'L’ordinateur est en veille.',
    standbyWake: 'Cliquez pour reprendre',
  },
  errors: {
    appFailed: 'Cette application n’a pas pu être chargée.',
    loadingApp: 'Chargement…',
  },
  projects: {
    rootFolder: 'Mes projets',
    folders: {
      all: 'Tous les projets',
      ml: 'Apprentissage automatique',
      dl: 'Deep Learning',
      nlp: 'NLP',
      llm: 'Applications LLM',
      security: 'Sécurité de l’IA',
      analysis: 'Analyse de données',
      vision: 'Vision par ordinateur',
      web: 'Développement web',
    },
    tasks: 'Tâches des projets',
    openCaseStudy: 'Ouvrir l’étude de cas',
    viewGithub: 'Voir sur GitHub',
    openAll: 'Ouvrir tous les projets',
    githubProfile: 'Ouvrir le profil GitHub',
    details: 'Détails',
    selectHint: 'Sélectionnez un projet pour afficher ses détails.',
    copyLink: 'Copier le lien',
    empty: 'Ce dossier est vide',
    emptyNote:
      'Aucun projet publié dans cette catégorie pour l’instant. D’autres catégories peuvent contenir des travaux associés.',
    largeIcons: 'Grandes icônes',
    listView: 'Liste',
    favorites: 'Favoris',
    about: 'À propos de mes projets',
    aboutText:
      'Uniquement de vrais projets, classés par domaine. Les catégories vides sont affichées honnêtement plutôt que remplies de travaux inventés.',
    openResume: 'Ouvrir le CV',
    menuLabel: 'Menu des projets',
  },
  about: {
    general: 'Général',
    education: 'Formation',
    interests: 'Centres d’intérêt',
    career: 'Carrière',
    tabs: 'Sections À propos',
    system: 'Système :',
    portfolioEdition: 'Édition Portfolio',
    registeredTo: 'Enregistré au nom de :',
    computer: 'Ordinateur :',
    contact: 'Contact :',
    viewProjects: 'Voir les projets',
    openResume: 'Ouvrir le CV',
    contactMe: 'Me contacter',
    educationNote: 'Dossiers scolaires, du plus récent au plus ancien.',
    openExperience: 'Ouvrir la chronologie',
    learningJourney: 'Parcours d’apprentissage',
    focusAreas: 'Domaines de prédilection',
    focusData: 'Analyse exploratoire, statistiques et résultats mesurables.',
    focusMl: 'Flux supervisés et non supervisés, évaluation.',
    focusDl: 'Vision par ordinateur et pipelines de réseaux de neurones.',
    focusLlm: 'Modèles de langage, RAG et applications LangChain.',
    focusSecurity: 'Défense contre l’injection de prompts et garde-fous LLM.',
    objective: 'Objectif professionnel',
    openTo: 'Ouvert aux opportunités',
    openToText:
      'Stages ou premiers postes en science des données, machine learning et IA. Contactez-moi par e-mail ou via le formulaire.',
  },
  ie: {
    homeTitle: 'Page d’accueil',
    articlesTitle: 'Articles',
    notesTitle: 'Notes d’apprentissage',
    journeyTitle: 'Parcours d’apprentissage IA',
    profilesTitle: 'Profils',
    menuLabel: 'Menu Internet Explorer',
    addFavorite: 'Ajouter aux favoris',
    removeFavorite: 'Retirer des favoris',
    copyAddress: 'Copier l’adresse',
    about: 'À propos d’Internet Explorer',
    aboutText:
      'Rohan XP · interface inspirée d’Internet Explorer 6. Chaque page fait partie de ce portfolio.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    welcomeHeading: 'Bienvenue !',
    whatsNew: 'Nouveautés',
    quickLinks: 'Liens rapides',
    contactBox: 'Contact',
    noticeTitle: 'À propos de ce site',
    noticeText:
      'Cette page personnelle fait partie du portfolio de bureau Rohan XP. Chaque projet et article est un travail réel ; rien n’est un espace réservé.',
    bestViewed: 'Optimisé pour 1024 × 768',
    articlesIntro:
      'Études de cas issues des dossiers projets : le problème, la solution et la pile technique de chaque réalisation.',
    readMore: 'Lire l’étude de cas',
    notesIntro:
      'Notes à la première personne sur les outils et méthodes utilisés : ce qu’est chaque compétence, comment elle est employée et ce qui est approfondi ensuite.',
    relatedProjects: 'Projets associés',
    profilesIntro: 'Retrouvez le portfolio et la personne derrière ailleurs sur le web.',
    openResume: 'Ouvrir le CV',
    errorTip1: 'Vérifiez l’orthographe de l’adresse.',
    errorTip2: 'Utilisez la barre de liens pour ouvrir une page connue.',
    openExternally: 'Ouvrir dans un nouvel onglet',
    focusAreas: 'Domaines de prédilection',
    focusData: 'Analyse exploratoire, statistiques et résultats mesurables.',
    focusMl: 'Flux supervisés et non supervisés, évaluation.',
    focusDl: 'Vision par ordinateur et pipelines de réseaux de neurones.',
    focusLlm: 'Modèles de langage, RAG et applications LangChain.',
    focusSecurity: 'Défense contre l’injection de prompts et garde-fous LLM.',
  },
  skillsApp: {
    controlPanel: 'Panneau de configuration',
    intro: 'Réglages de style Windows XP pour le portfolio Rohan XP.',
    skills: 'Compétences',
    seeAlso: 'Voir aussi',
    display: 'Affichage',
    sounds: 'Sons',
    language: 'Langue',
    system: 'Informations système',
    pictures: 'Fonds d’écran',
    help: 'Aide',
    helpTopics: 'Aide et support',
    contact: 'Contacter Rohan',
    pickCategory: 'Choisissez une catégorie',
    levelsNote:
      'Aucun pourcentage de maîtrise n’est affiché. Chaque note explique l’usage réel de la compétence et ce qui est approfondi ensuite.',
    inProjects: 'Utilisé dans les projets',
    backToSkills: 'Retour aux compétences',
  },
  resume: {
    download: 'Télécharger',
    openTab: 'Ouvrir dans un onglet',
    print: 'Imprimer',
    refresh: 'Actualiser',
    about: 'À propos de ce fichier',
    menuLabel: 'Menu du CV',
    previewTitle: 'Aperçu du CV',
    fallback: 'Si l’aperçu n’apparaît pas, utilisez Ouvrir dans un onglet ou Télécharger ci-dessus.',
    documentType: 'Document PDF',
  },
  contactApp: {
    menuLabel: 'Menu de contact',
    newMessage: 'Nouveau message',
    copyEmail: 'Copier l’e-mail',
    copied: 'E-mail copié',
    copyFailed: 'Échec de la copie',
    folders: {
      contacts: 'Contacts',
      inbox: 'Boîte de réception',
      outbox: 'Boîte d’envoi',
      sent: 'Éléments envoyés',
      deleted: 'Éléments supprimés',
    },
    github: 'GitHub',
    linkedin: 'LinkedIn',
    openResume: 'Ouvrir le CV',
    messageMenu: 'Message',
    clear: 'Effacer',
    help: 'Aide du contact',
    addressBook: 'Carnet d’adresses',
    find: 'Rechercher',
    composeTitle: 'Nouveau message',
    to: 'À',
    formHint: 'Les messages sont envoyés via EmailJS.',
    emptyFolder: 'Aucun élément dans cet affichage.',
    ready: 'Prêt',
    encryption: 'Aucun chiffrement (démo du portfolio)',
  },
  recycle: {
    title: 'Corbeille',
    menuLabel: 'Menu de la corbeille',
    empty: 'Vider la corbeille',
    restore: 'Restaurer',
    tasks: 'Tâches de la corbeille',
    restoreAll: 'Restaurer tous les éléments',
    emptyTitle: 'Confirmer la suppression',
    emptyMessage: 'Voulez-vous vraiment supprimer ces éléments ?',
    restoreTitle: 'Restaurer l’élément',
    restoreError:
      'Cet élément appartient à la version précédente du portfolio et n’a pas d’emplacement d’origine où être restauré.',
    selectAll: 'Sélectionner tout',
    refresh: 'Actualiser',
    about: 'À propos de la corbeille',
    aboutText: 'La corbeille conserve les fichiers supprimés de l’ancienne version du portfolio.',
    nameColumn: 'Nom',
    originColumn: 'Emplacement d’origine',
    typeColumn: 'Type',
    item: 'élément',
    items: 'éléments',
    selected: '1 élément sélectionné',
    noneSelected: 'Aucun élément sélectionné',
    emptyState: 'La corbeille est vide',
    emptyStateNote: 'Les éléments supprimés apparaîtront ici.',
  },
  experience: {
    title: 'Expérience et étapes',
    subtitle: 'Parcours scolaire et projets, 2020 – 2026.',
    tasks: 'Tâches d’expérience',
    openResume: 'Ouvrir le CV',
    openProjects: 'Ouvrir les projets',
    contact: 'Contacter Rohan',
    about: 'À propos de moi',
    profiles: 'Profils',
    noteTitle: 'Remarque',
    note: 'Cette chronologie ne liste que des étapes scolaires et des projets personnels. Aucune expérience professionnelle n’est revendiquée.',
    entries: 'étapes',
    openCaseStudy: 'Ouvrir l’étude de cas',
  },
  folderHub: {
    storedOnComputer: 'Fichiers stockés sur cet ordinateur',
    hardDrives: 'Disques durs',
    other: 'Autre',
    localDisk: 'Disque local (C:)',
    driveContentsSuffix: ' : contenu',
    filesFolders: 'Fichiers et dossiers',
    systemTasks: 'Tâches système',
    fileTasks: 'Tâches de fichiers et de dossiers',
    systemInfo: 'Afficher les informations système',
    programs: 'Ajouter ou supprimer des programmes',
    changeSetting: 'Modifier un paramètre',
    largeIcons: 'Grandes icônes',
    listView: 'Liste',
    folderOptions: 'Options des dossiers',
  },
  pictures: {
    menuLabel: 'Menu Mes images',
    setBackground: 'Définir comme arrière-plan',
    openSettings: 'Propriétés de l’affichage',
    openAbout: 'À propos de moi',
    tasks: 'Tâches des images',
    noteTitle: 'Remarque',
    note: 'Tous les fonds d’écran sont des créations originales réalisées pour ce portfolio.',
    current: 'Actuel',
    profilePhoto: 'Photo de profil',
    applied: 'Arrière-plan du bureau modifié.',
    help: 'Aide et support',
  },
  settings: {
    title: 'Propriétés de l’affichage',
    desktopTab: 'Bureau',
    appearanceTab: 'Apparence',
    soundsTab: 'Sons',
    languageTab: 'Langue',
    wallpaper: 'Arrière-plan',
    themes: {
      luna: 'Style Windows XP (bleu)',
      olive: 'Style Windows XP (vert olive)',
      silver: 'Style Windows XP (argent)',
    },
    wallpapers: {
      bliss: 'Bliss (collines vertes)',
      azul: 'Azul',
      sunset: 'Crête au couchant',
      crystal: 'Cristal',
    },
    restoreDefault: 'Valeur par défaut',
    undo: 'Annuler les modifications',
    appearanceHint:
      'Choisissez un jeu de couleurs pour les fenêtres et la barre des tâches. Les changements s’appliquent à tout le bureau.',
    theme: 'Fenêtres et boutons',
    soundScheme: 'Jeu de sons',
    soundHint: 'Les sons de l’interface sont générés par le navigateur et ne démarrent jamais seuls.',
    muteAll: 'Couper tous les sons',
    volume: 'Volume',
    soundEvents: {
      startup: 'Démarrage',
      shutdown: 'Arrêt',
      open: 'Ouvrir une fenêtre',
      close: 'Fermer une fenêtre',
      error: 'Erreur',
      notify: 'Notification',
      menu: 'Commande de menu',
    },
    play: 'Jouer',
    languageTitle: 'Langue',
    languageHint:
      'Choisissez la langue de l’interface. Le contenu des deux langues provient des mêmes fichiers de portfolio.',
    languageApplies: 'Le changement de langue s’applique immédiatement.',
    resetAll: 'Tout réinitialiser',
  },
  notepad: {
    menuLabel: 'Menu du Bloc-notes',
    new: 'Nouveau',
    saveAs: 'Enregistrer sous…',
    print: 'Imprimer…',
    copyAll: 'Copier tout',
    copied: 'Copié !',
    copyFailed: 'Échec de la copie',
    selectAll: 'Tout sélectionner',
    clear: 'Effacer',
    wordWrap: 'Retour à la ligne',
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    zoomReset: 'Réinitialiser le zoom',
    statusBar: 'Barre d’état',
    aboutFile: 'À propos de ce fichier',
    aboutText: 'Un document du portfolio Rohan XP.',
    saved: 'Fichier enregistré.',
    line: 'Ln',
    column: 'Col',
  },
  help: {
    title: 'Aide et support',
    searchPlaceholder: 'Rechercher de l’aide',
    search: 'Rechercher',
    pickTopic: 'Choisissez un thème d’aide',
    noResults: 'Aucun thème d’aide ne correspond à votre recherche.',
    askSomeone: 'Demander à quelqu’un',
    contact: 'Contacter Rohan',
    readingHint: 'Thème d’aide de la documentation Rohan XP.',
    openNotepad: 'Ouvrir dans le Bloc-notes',
    displayProperties: 'Propriétés de l’affichage',
    topics: 'Thèmes d’aide',
    topicsCount: 'thèmes',
  },
  search: {
    title: 'Compagnon de recherche',
    intro: 'Recherchez dans tout le portfolio : applications, projets, compétences et pages web.',
    chooseScope: 'Choisissez une option de recherche',
    all: 'Tout',
    apps: 'Applications',
    projects: 'Projets',
    skills: 'Compétences',
    web: 'Pages web',
    prompt: 'Rechercher des fichiers, dossiers, projets, compétences ou pages',
    placeholder: 'Saisissez un nom ou un mot-clé…',
    search: 'Rechercher',
    hint: 'Saisissez un mot-clé pour commencer. Essayez « Python », « DataLens » ou « wallpaper ».',
    noResults: 'Aucun résultat. Essayez un autre mot-clé ou une autre portée.',
    results: 'Résultats',
    appHint: 'Ouvrir cette application',
    resultsCount: 'résultats',
  },
  docs: {
    welcome: {
      title: 'bienvenue.txt',
      content: `Rohan XP · Édition Portfolio
Bienvenue sur le bureau de Sai Rohan Reddy.

Ce portfolio est un bureau fonctionnel : les icônes se sélectionnent et se déplacent, les fenêtres bougent et se redimensionnent, et chaque application ouvre un contenu réel.

À essayer :
- Double-cliquez sur une icône du bureau.
- Faites un clic droit sur le bureau pour les options d’affichage.
- Cliquez sur démarrer pour parcourir tous les programmes.
- Passez de l’anglais au français depuis la zone de notification (EN/FR).

Aucun compte n’est nécessaire. Rien n’est installé sur votre ordinateur.

Copyright © 2026 Sai Rohan Reddy`,
    },
    readme: {
      title: 'lisezmoi.txt',
      content: `ROHAN XP LISEZMOI.TXT
====================

Un portfolio conçu comme un bureau de style Windows XP.

Contenu :
- À propos de moi : parcours, formation, centres d’intérêt, objectif professionnel.
- Mes projets : de vrais fichiers projets, classés par domaine.
- Internet Explorer : études de cas et notes d’apprentissage.
- Panneau de configuration : compétences et notes détaillées.
- Mon CV : aperçu, impression, téléchargement.
- Expérience : étapes scolaires et projets.
- Contact : formulaire de contact façon Outlook Express.

Tout le contenu du portfolio est conservé depuis l’ancien site.
Aucun projet, employeur ou succès n’a été inventé.

Construit avec React, Vite et Three.js.`,
    },
    'recycle-old-portfolio': {
      title: 'ancien-portfolio.html',
      content: `ancien-portfolio.html
=====================

Ce fichier est un souvenir de l’ancien portfolio, présenté sous forme de page défilante.

Il a été remplacé par l’expérience de bureau Rohan XP que vous utilisez. L’ancienne interface a disparu, mais son contenu vit toujours dans À propos de moi, Mes projets, Panneau de configuration, Mon CV et Expérience.

Double-cliquer sur ce fichier ne fera pas revenir l’ancien site. La corbeille est un endroit paisible où le laisser reposer.`,
    },
    'help-desktop': {
      title: 'Bases du bureau',
      content: `Bases du bureau
===============

Le bureau est la grande zone située au-dessus de la barre des tâches.

Icônes
- Un clic sélectionne une icône.
- Un double-clic l’ouvre (sur écran tactile, appuyez deux fois).
- Faites glisser les icônes pour les déplacer.
- Un clic droit sur le bureau ouvre Actualiser, Réorganiser les icônes et Propriétés de l’affichage.

Barre des tâches
- démarrer ouvre le menu Démarrer.
- Les boutons des programmes ouverts apparaissent à côté.
- La zone de notification à droite contient l’horloge, le volume, le réseau et le sélecteur de langue EN/FR.`,
    },
    'help-windows': {
      title: 'Utiliser les fenêtres',
      content: `Utiliser les fenêtres
=====================

Chaque application s’ouvre dans une fenêtre.

- Faites glisser la barre de titre pour déplacer une fenêtre.
- Faites glisser un bord ou un coin pour la redimensionner.
- Les boutons de la barre de titre servent à réduire, agrandir ou fermer.
- Faites glisser une fenêtre vers le haut pour l’agrandir, ou vers la gauche/droite pour l’ancrer à la moitié de l’écran.
- Double-cliquez sur la barre de titre pour agrandir ou restaurer.
- Cliquez sur un bouton de la barre des tâches pour basculer vers cette fenêtre ; cliquez à nouveau pour la réduire.
- Alt+Tab parcourt les fenêtres. Alt+F4 ferme la fenêtre active. Échap ferme les menus.`,
    },
    'help-shortcuts': {
      title: 'Raccourcis clavier',
      content: `Raccourcis clavier
==================

Bureau
- Les flèches passent d’une icône à l’autre quand le bureau a le focus.
- Entrée ouvre l’icône sélectionnée.
- F5 actualise le bureau.
- Échap ferme le menu Démarrer.

Fenêtres
- Alt+Tab : passer d’une fenêtre à l’autre.
- Alt+F4 : fermer la fenêtre active.
- Échap : fermer les menus et boîtes de dialogue.
- Flèches + Entrée : parcourir les menus et activer un élément.
- Tab / Maj+Tab : déplacer le focus dans la fenêtre.

Certains raccourcis peuvent être réservés par votre navigateur ou votre système.
`,
    },
    'help-display': {
      title: 'Modifier l’apparence',
      content: `Modifier l’apparence
===================

Faites un clic droit sur le bureau puis Propriétés de l’affichage (ou ouvrez-le depuis le Panneau de configuration).

Onglet Bureau : choisissez un fond d’écran. Tous les fonds sont des créations originales.
Onglet Apparence : choisissez Bleu Luna, Vert olive ou Argent.
Onglet Langue : passez de l’anglais au français.
Onglet Sons : coupez le son, réglez le volume et testez les sons de l’interface.

Les changements sont enregistrés dans votre navigateur et conservés pour la prochaine visite.`,
    },
    'help-sound': {
      title: 'Sons',
      content: `Sons
====

Les sons de l’interface sont facultatifs et générés avec l’API Web Audio.

- Utilisez l’icône du haut-parleur dans la zone de notification pour couper le son ou régler le volume.
- Ouvrez Sons et périphériques audio depuis ce menu pour la liste complète.
- Les navigateurs bloquent le son avant toute interaction ; le premier clic l’active.
- Les sons ne démarrent jamais seuls et le réglage du son est mémorisé.`,
    },
    'help-projects': {
      title: 'Trouver les travaux',
      content: `Trouver les travaux
===================

Mes projets
- L’explorateur classe de vrais projets par domaine.
- Les dossiers sans projet publié sont affichés vides plutôt que remplis de travaux inventés.
- Sélectionnez un projet pour voir sa pile technique et son résultat dans le volet Détails.
- Double-cliquez sur un projet pour ouvrir son étude de cas dans Internet Explorer.

Internet Explorer
- Articles : études de cas problème/solution.
- Notes d’apprentissage : notes à la première personne.
- Parcours d’apprentissage IA et Profils complètent le site.

Le Panneau de configuration reprend les mêmes compétences sous forme d’applets XP.`,
    },
    'help-contact': {
      title: 'Contact',
      content: `Contact
=======

Ouvrez Contact depuis le bureau ou le menu Démarrer.

- Utilisez le formulaire pour envoyer un message via EmailJS.
- Copiez l’adresse e-mail en un clic.
- Les liens GitHub et LinkedIn s’ouvrent dans un nouvel onglet.
- Le CV peut être prévisualisé, imprimé ou téléchargé.`,
    },
    'help-about': {
      title: 'À propos de ce portfolio',
      content: `À propos de ce portfolio
========================

Rohan XP est le portfolio de Sai Rohan Reddy, diplômé en B.Tech informatique (2026) de St. Martin’s Engineering College, Telangana, orienté science des données, machine learning et IA.

L’interface est une recréation originale inspirée de Windows XP. Aucun fond d’écran, icône ou son Microsoft n’est utilisé : tous les graphismes sont dessinés en SVG et tous les sons sont synthétisés dans le navigateur.

Construit avec React, Vite, React Three Fiber et Three.js.

Copyright © 2026 Sai Rohan Reddy.`,
    },
  },
}

export const XP_TRANSLATIONS = { en: { xp: EN }, fr: { xp: FR } }
