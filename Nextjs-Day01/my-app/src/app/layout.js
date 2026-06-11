import Link from 'next/link'
import './globals.css'
import HoveerPrefetchLink from './ui/hover-prefetch-link'
export default function DashboardLayout({children}){
  return (
    <html lang="en">
      <body className="bg-amber-50 text-red-400">
        <nav>
          {/* Prefetched when the link is hovered or enters the viewport */}
          <Link href="/blog" className='mx-4'>Blog</Link>
          {/* <Link  href="/products" className='mx-4'>products</Link> */}
          <HoveerPrefetchLink href="/products"> Products</HoveerPrefetchLink>
          {/* No prefetching */}
          <Link href="/contact">Contact</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}