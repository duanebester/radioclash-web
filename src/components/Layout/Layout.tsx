import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Nav, type Page } from './Nav'

export const Layout = ({ page, children }: { page: Page; children: ReactNode }) => (
  <>
    <Nav page={page} />
    <main>{children}</main>
    <Footer />
  </>
)
