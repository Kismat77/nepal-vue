import { Outlet } from 'react-router-dom'
import TopBar from './TopBar'
import Nav from './Nav'
import SiteFooter from './SiteFooter'

export default function Layout() {
  return (
    <>
      <header className="sticky top-0 z-50">
        <TopBar />
        <Nav />
      </header>
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
