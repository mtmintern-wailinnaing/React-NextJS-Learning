 
import './globals.css'
import Navbar from './components/Navbar'
export default function DashboardLayout({children}){
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans">
        <Navbar />
        <main className="max-w-4/5 mx-auto p-5 mt-6">{children}</main>
      </body>
    </html>
  )
}