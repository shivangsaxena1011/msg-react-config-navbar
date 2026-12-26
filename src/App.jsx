import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import ConfigNavbar from './components/ConfigNavbar'
import configNavbarData from './data/configNavbarData'

function flattenRoutes(items, trail = []) {
  return items.flatMap((item) => {
    const nextTrail = [...trail, item.label]
    const current = item.to ? [{ to: item.to, label: item.label, badge: item.badge, trail: nextTrail }] : []
    const children = item.children?.length ? flattenRoutes(item.children, nextTrail) : []
    return [...current, ...children]
  })
}

const allRoutes = flattenRoutes(configNavbarData)

function DemoPage({ route }) {
  const { pathname } = useLocation()
  const activeRoute = route || {
    label: 'Page Not Found',
    to: pathname,
    trail: ['404'],
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          {activeRoute.trail.map((segment, index) => (
            <span key={segment + index} className="flex items-center gap-2">
              {index > 0 && <span className="text-slate-300">/</span>}
              <span
                className={
                  index === activeRoute.trail.length - 1 ? 'text-brand' : 'text-slate-500'
                }
              >
                {segment}
              </span>
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {activeRoute.label}
          </h1>
          {activeRoute.badge && (
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
              {activeRoute.badge}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-slate-600">
          Current route:{' '}
          <code className="break-all rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-800">
            {pathname}
          </code>
        </p>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold text-slate-900">
            Quick test routes (check parent active state)
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              '/product/analytics/cohorts/weekly',
              '/product/analytics/cohorts/revenue',
              '/docs/sdk/react',
              '/company/resources/cases/fintech',
              '/pricing',
            ].map((path) => (
              <Link
                key={path}
                to={path}
                className={`rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                  pathname === path
                    ? 'border-brand bg-brand-soft text-brand'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {path}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <ConfigNavbar />
        <Routes>
          {allRoutes.map((route) => (
            <Route key={route.to} path={route.to} element={<DemoPage route={route} />} />
          ))}
          <Route path="*" element={<DemoPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
