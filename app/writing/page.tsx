import type { Metadata } from 'next'
import Link from 'next/link'
import { posts } from '@/lib/posts'

const description = 'Write-ups by Oren Segal: an incident-agent benchmark, checks that could not fail, and getting a pricing model adopted at a TV network.'

export const metadata: Metadata = {
  title: `Writing | Oren Segal`,
  description,
  openGraph: { title: 'Writing', description, url: './', images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Writing', description, images: ['/og-image.png'] },
}

export default function WritingIndex() {
  return (
    <div className="px-5 pb-28 pt-10 md:px-10">
      <h1 className="condensed text-balance text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">Writing</h1>
      <ul className="mt-10 border-b-2 border-black">
        {posts.map((post) => (
          <li key={post.href} className="grid gap-x-16 gap-y-3 border-t-2 border-black py-8 lg:grid-cols-2">
            <h2 className="text-balance text-3xl font-bold leading-tight">
              <Link href={post.href} className="link">{post.title}</Link>
            </h2>
            <p className="max-w-[62ch] text-lg leading-relaxed">{post.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
