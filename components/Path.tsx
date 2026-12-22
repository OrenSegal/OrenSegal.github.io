import { Fragment } from 'react'

// A file path that may break after a slash and nowhere else, so a long one wraps
// between folders and never mid-name.
export function Path({ children }: { children: string }) {
  const parts = children.split('/')
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <>
              /<wbr />
            </>
          )}
        </Fragment>
      ))}
    </>
  )
}
