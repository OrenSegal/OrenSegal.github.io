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
    <div className="wrap pb-28 pt-12 lg:pt-16">
      <h1 className="page-title">Writing</h1>
      <ul className="mt-10 border-b border-rule">
        {posts.map((post) => (
          <li key={post.href} className="grid gap-x-10 gap-y-3 border-t border-rule py-8 md:grid-cols-[4fr_7fr]">
            <h2 className="text-balance font-serif text-[1.75rem] font-medium leading-tight tracking-[-0.01em]">
              <Link href={post.href} className="hover:text-accent">{post.title}</Link>
            </h2>
            <p className="max-w-[62ch] text-lg leading-relaxed">{post.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
