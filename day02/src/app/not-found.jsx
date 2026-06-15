import Link from "next/link";

export default function NotFoundPage(){
    return (
<div class="text-center py-20">
  <h1 class="text-6xl font-bold">404</h1>
  <p class="mt-2 text-gray-500">Page not found.</p>
  <Link href="/" class="mt-4 inline-block text-indigo-600 hover:underline">
    ← Go back home
  </Link>
</div>
    );
}