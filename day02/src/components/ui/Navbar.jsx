import Link from "next/link";

export default function Navbar(){
    return (
            <nav className="flex max-w-5xl justify-between bg-amber-200 p-4">
      <h1><Link href="/">Next JS Day - 02 </Link></h1>
      <ul className="flex text-blue-400 ">
        <li className="mx-4">
          <Link href="/" >Home</Link>
        </li>
        <li className="mx-4">
          <Link href="/dashboard/products">Products</Link>
        </li>
        <li className="mx-4">
          <Link href="/dashboard/weather">Weather</Link>
        </li>
        <li>
          <Link href="/dashboard/users">Users</Link>
        </li>
      </ul>
    </nav>
    );
}