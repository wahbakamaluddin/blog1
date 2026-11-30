import Link from 'next/link'
import Image from 'next/image'
import { MDXRemote, MDXRemoteProps } from 'next-mdx-remote/rsc'
import { highlight } from 'sugar-high'
import React from 'react'
import { CopyButton } from '@/src/components/writing/CopyButton'
import { ZoomableImage } from '@/src/components/writing/ZoomableImage'
import { typography } from '@/src/styles/theme'

interface TableData {
  headers: string[];
  rows: string[][];
}

function Table({ data }: { data: TableData }) {
  const headers = data.headers.map((header, index) => (
    <th key={index}>{header}</th>
  ))
  const rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ))

  return (
    <table>
      <thead>
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

function CustomLink({ href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} {...props} className={typography.link}>
        {props.children}
      </Link>
    )
  }

  if (href.startsWith('#')) {
    return <a href={href} {...props} />
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      className={`${typography.link} break-all`}
    />
  )
}

function RoundedImage({ alt, src, width, height, ...props }: React.ComponentProps<typeof Image>) {
  return (
    <ZoomableImage 
      src={src as string} 
      alt={alt} 
      width={typeof width === 'number' ? width : 800} 
      height={typeof height === 'number' ? height : 600} 
    />
  )
}

// Handle markdown image syntax ![alt](src)
function MarkdownImage({ alt, src }: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <ZoomableImage 
      src={typeof src === 'string' ? src : ''} 
      alt={alt || ''} 
      width={800} 
      height={600} 
    />
  )
}

function Code({ children, ...props }: { children: string } & React.HTMLAttributes<HTMLElement>) {
  const codeHTML = highlight(children)
  const isMultiLine = children.includes('\n')

  // Inline code styling
  if (!isMultiLine) {
    return (
      <code
        className="break-all bg-neutral-100 dark:bg-neutral-800 rounded-md px-1 py-0.5 font-mono text-xs sm:text-sm"
        dangerouslySetInnerHTML={{ __html: codeHTML }}
        {...props}
      />
    )
  }

  // Console-like block code styling
  return (
    <div className="my-4 w-full max-w-full min-w-0 overflow-hidden rounded-lg border border-neutral-300 bg-neutral-50 text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-100 px-4 py-2 dark:border-neutral-700 dark:bg-neutral-800">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
          </div>
        </div>
        <CopyButton text={children} />
      </div>
      {/* Code content */}
      <div className="w-full max-w-full overflow-x-hidden">
        <pre className="w-full max-w-full min-w-0 overflow-x-auto overflow-y-hidden p-4">
          <code
            {...props}
            className={`${props.className ?? ''} block min-w-0 whitespace-pre font-mono text-xs leading-5 text-neutral-900 dark:text-neutral-100 sm:text-sm sm:leading-6`}
            dangerouslySetInnerHTML={{ __html: codeHTML }}
          />
        </pre>
      </div>
    </div>
  )
}

function Pre({ children }: React.HTMLAttributes<HTMLPreElement>) {
  // Block code UI is fully rendered by the Code component.
  return <>{children}</>
}

function slugify(str: string): string {
  return str
    .toString()
    .toLowerCase()
    .trim() // Remove whitespace from both ends of a string
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/&/g, '-and-') // Replace & with 'and'
    .replace(/[^\w\-]+/g, '') // Remove all non-word characters except for -
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
}
// create heading components that automatically generate ids based on their text content
function createHeading(level: number) {
  const Heading = ({ children }: { children: string }) => {
    const slug = slugify(children)

    const sizeClasses: Record<number, string> = {
      1: 'text-2xl',
      2: 'text-xl',
      3: 'text-lg',
      4: 'text-m',
      5: 'text-m',
      6: 'text-base',
    }
    return React.createElement(
      `h${level}`,
      { 
        id: slug, 
        className: `${sizeClasses[level]} font-bold mb-4 mt-6 tracking-tight`,
      },
      [
        React.createElement('a', {
          href: `#${slug}`,
          key: `link-${slug}`,
          className: 'anchor',
        }),
      ],
      children
    )
  }

  Heading.displayName = `Heading${level}`

  return Heading
}

function paragraph(props: MDXRemoteProps) {
  return <p className={typography.prose.paragraph} {...props} />
}

function blockquote(props: MDXRemoteProps) {
  return (
    <blockquote
      className="mt-6 border-l-2 pl-6 italic"
      {...props}
    />
  )
}

function li(props: MDXRemoteProps) {
  return <li className={typography.prose.listItem} {...props} />
}

function ul(props: MDXRemoteProps) {
  return <ul className={`list-disc ${typography.prose.list}`} {...props} />
}

function ol(props: MDXRemoteProps) {
  return <ol className={`list-decimal ${typography.prose.list}`} {...props} />
}

const components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  p: paragraph,
  li: li,
  ul: ul,
  ol: ol,
  blockquote: blockquote,
  Image: RoundedImage,
  img: MarkdownImage,
  a: CustomLink,
  pre: Pre,
  code: Code,
  Table,
}

export function CustomMDX(props: MDXRemoteProps) {
  return (
    <MDXRemote
      // spread props object into individual props to pass to MDXRemote
      {...props}
      // spread compoents and props.components object into individual components, then merge them
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}
