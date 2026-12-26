import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import defaultItems, { brandConfig as defaultBrand } from '../data/configNavbarData'

const normPath = (p = '') => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p)

function hasActiveChild(item, pathname) {
  if (item.to && normPath(pathname) === normPath(item.to)) return true
  return Boolean(item.children?.some((child) => hasActiveChild(child, pathname)))
}

function Badge({ text }) {
  if (!text) return null
  return <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold leading-none text-brand">{text}</span>
}

function BrandMark({ brand, onClick }) {
  return (
    <Link to={brand.to} onClick={onClick} className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">
      <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-brand text-sm font-bold text-white">{brand.name.charAt(0)}</span>
      <span>{brand.name}</span>
    </Link>
  )
}

function MenuItem({ item, depth = 0, preferLeft = false, onCloseParent }) {
  const hasChildren = Boolean(item.children?.length)
  const { pathname } = useLocation()
  const active = hasActiveChild(item, pathname)

  // Keying open state to pathname closes menus automatically on route change
  const [openedAt, setOpenedAt] = useState(null)
  const [flipOverride, setFlipOverride] = useState(null)
  const open = openedAt === pathname
  const flipLeft = flipOverride ?? (depth > 0 && preferLeft)

  const itemRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const closeTimer = useRef(null)
  const hoverOpenedAt = useRef(0)

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (!open) return
    const onOutside = (e) => {
      if (itemRef.current && !itemRef.current.contains(e.target)) {
        setOpenedAt(null); setFlipOverride(null); hoverOpenedAt.current = 0
      }
    }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => { document.removeEventListener('mousedown', onOutside); document.removeEventListener('focusin', onOutside) }
  }, [open])

  useLayoutEffect(() => {
    if (!open || !panelRef.current) return
    const rect = panelRef.current.getBoundingClientRect()
    if (rect.right > window.innerWidth - 12) setFlipOverride(true)
    else if (depth > 0 && flipLeft && rect.left < 12) setFlipOverride(false)
  }, [open, depth, flipLeft])

  const openMenu = () => {
    clearTimeout(closeTimer.current)
    if (!open) hoverOpenedAt.current = Date.now()
    setOpenedAt(pathname)
  }
  const closeMenu = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => { setOpenedAt(null); setFlipOverride(null); hoverOpenedAt.current = 0 }, 90)
  }
  const focusFirst = () => requestAnimationFrame(() => panelRef.current?.querySelector('a')?.focus())

  const moveSiblingFocus = (step) => {
    const links = Array.from(itemRef.current?.parentElement?.querySelectorAll(':scope > li > a') || [])
    const idx = links.indexOf(triggerRef.current)
    if (idx !== -1) links[(idx + step + links.length) % links.length]?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation()
      if (open) { setOpenedAt(null); hoverOpenedAt.current = 0; triggerRef.current?.focus() }
      else if (depth > 0) onCloseParent?.()
    } else if ((hasChildren || !item.to) && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault(); setOpenedAt(open ? null : pathname)
    } else if (depth === 0 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault(); setOpenedAt(null); moveSiblingFocus(e.key === 'ArrowRight' ? 1 : -1)
    } else if (depth === 0 && hasChildren && e.key === 'ArrowDown') {
      e.preventDefault(); setOpenedAt(pathname); focusFirst()
    } else if (depth > 0 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault(); moveSiblingFocus(e.key === 'ArrowDown' ? 1 : -1)
    } else if (depth > 0 && e.key === 'ArrowRight' && hasChildren) {
      e.preventDefault(); setOpenedAt(pathname); focusFirst()
    } else if (depth > 0 && e.key === 'ArrowLeft' && onCloseParent) {
      e.preventDefault(); e.stopPropagation(); onCloseParent()
    }
  }

  const linkClass = depth === 0
    ? `inline-flex items-center gap-1 rounded-[8px] px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-brand-soft text-brand' : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'}`
    : `flex w-full items-center justify-between gap-3 rounded-[6px] px-3 py-2 text-sm transition-colors ${active ? 'bg-brand-soft font-medium text-brand' : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'}`

  const panelPos = depth === 0
    ? `top-full pt-1.5 ${flipLeft ? 'right-0' : 'left-0'}`
    : `top-0 ${flipLeft ? 'right-full pr-1.5' : 'left-full pl-1.5'}`

  return (
    <li ref={itemRef} className="relative" onMouseEnter={hasChildren ? openMenu : undefined} onMouseLeave={hasChildren ? closeMenu : undefined}>
      <NavLink
        ref={triggerRef}
        to={item.to || '#'}
        end={item.to === '/'}
        aria-haspopup={hasChildren ? 'menu' : undefined}
        aria-expanded={hasChildren ? open : undefined}
        onKeyDown={handleKeyDown}
        onClick={(e) => {
          if (hasChildren || !item.to) {
            e.preventDefault()
            if (open && Date.now() - hoverOpenedAt.current < 300) { hoverOpenedAt.current = 0; return }
            setOpenedAt(open ? null : pathname)
          } else onCloseParent?.()
        }}
        className={linkClass}
      >
        <span className="flex items-center gap-2 whitespace-nowrap"><span>{item.label}</span><Badge text={item.badge} /></span>
        {hasChildren && (depth === 0
          ? <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
          : <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />)}
      </NavLink>
      {hasChildren && open && (
        <div className={`absolute z-40 ${panelPos}`}>
          <ul ref={panelRef} role="menu" className="min-w-[220px] rounded-[8px] border border-slate-200/80 bg-white p-1.5 shadow-lg shadow-slate-900/8">
            {item.children.map((child) => (
              <MenuItem
                key={`${depth}-${child.label}-${child.to || ''}`}
                item={child}
                depth={depth + 1}
                preferLeft={depth > 0 ? flipLeft : false}
                onCloseParent={() => { setOpenedAt(null); hoverOpenedAt.current = 0; triggerRef.current?.focus() }}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}

function MobileMenuItem({ item, onNavigate }) {
  const hasChildren = Boolean(item.children?.length)
  const { pathname } = useLocation()
  const active = hasActiveChild(item, pathname)
  const [manualExpand, setManualExpand] = useState(null)
  const expanded = manualExpand?.path === pathname ? manualExpand.value : active

  if (!hasChildren) {
    return (
      <li>
        <NavLink
          to={item.to || '#'}
          end={item.to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center justify-between rounded-[8px] px-3 py-2.5 text-sm transition-colors ${isActive && item.to ? 'bg-brand-soft font-medium text-brand' : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'}`
          }
        >
          <span>{item.label}</span><Badge text={item.badge} />
        </NavLink>
      </li>
    )
  }

  return (
    <li>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setManualExpand({ path: pathname, value: !expanded })}
        className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2.5 text-left text-sm font-medium transition-colors ${active ? 'bg-brand-soft/60 text-brand' : 'text-slate-800 hover:bg-slate-50'}`}
      >
        <span className="flex items-center gap-2"><span>{item.label}</span><Badge text={item.badge} /></span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`} />
      </button>
      {expanded && (
        <ul className="mt-1 ml-3 space-y-0.5 border-l border-slate-200 pl-2.5">
          {item.children.map((child) => <MobileMenuItem key={`${child.label}-${child.to || ''}`} item={child} onNavigate={onNavigate} />)}
        </ul>
      )}
    </li>
  )
}

export default function ConfigNavbar({ items = defaultItems, brand = defaultBrand }) {
  const { pathname } = useLocation()
  const [drawerPath, setDrawerPath] = useState(null)
  const mobileOpen = drawerPath === pathname
  const openBtnRef = useRef(null)
  const closeBtnRef = useRef(null)

  const closeDrawer = (restoreFocus = false) => {
    setDrawerPath(null)
    if (restoreFocus) requestAnimationFrame(() => openBtnRef.current?.focus())
  }

  useEffect(() => {
    if (!mobileOpen) return
    const frame = requestAnimationFrame(() => closeBtnRef.current?.focus())
    const onEsc = (e) => { if (e.key === 'Escape') closeDrawer(true) }
    document.addEventListener('keydown', onEsc)
    return () => { cancelAnimationFrame(frame); document.removeEventListener('keydown', onEsc) }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandMark brand={brand} />
        <nav aria-label={brand.labels.navAria} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => <MenuItem key={`${item.label}-${item.to || ''}`} item={item} />)}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {brand.action && (
            <Link to={brand.action.to} className="hidden rounded-[8px] bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover lg:inline-flex">
              {brand.action.label}
            </Link>
          )}
          <button ref={openBtnRef} type="button" aria-label={brand.labels.openMenu} aria-expanded={mobileOpen} onClick={() => setDrawerPath(pathname)} className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-slate-700 hover:bg-slate-100 lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} inert={!mobileOpen}>
        <div onClick={() => closeDrawer(false)} className={`fixed inset-0 bg-slate-900/35 transition-opacity duration-200 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`} />
        <aside className={`fixed top-0 right-0 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-xl transition-transform duration-200 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
            <BrandMark brand={brand} onClick={() => closeDrawer(false)} />
            <button ref={closeBtnRef} type="button" aria-label={brand.labels.closeMenu} onClick={() => closeDrawer(true)} className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-slate-600 hover:bg-slate-100">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label={brand.labels.navAria} className="flex-1 overflow-y-auto p-3">
            <ul className="space-y-1">
              {items.map((item) => <MobileMenuItem key={`${item.label}-${item.to || ''}`} item={item} onNavigate={() => closeDrawer(false)} />)}
            </ul>
          </nav>
          {brand.action && (
            <div className="border-t border-slate-200 p-4">
              <Link to={brand.action.to} onClick={() => closeDrawer(false)} className="flex w-full items-center justify-center rounded-[8px] bg-brand px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-hover">
                {brand.action.label}
              </Link>
            </div>
          )}
        </aside>
      </div>
    </header>
  )
}
