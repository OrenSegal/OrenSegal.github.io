'use client'

import { useEffect, useState } from 'react'

// The address that was asked for, on the 404 page. Read after load, because the page is
// exported once and served for every missing address.
export function Asked() {
  const [path, setPath] = useState('')
  useEffect(() => setPath(window.location.pathname), [])
  return path ? <> at {path}</> : null
}
