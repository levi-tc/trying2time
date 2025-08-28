import type { CollectionSlug, GlobalSlug, Payload, PayloadRequest, File } from 'payload'
import path from 'path'
import fs from 'fs/promises'

import { contactForm as contactFormData } from './contact-form'
import { contact as contactPageData } from './contact-page'
import { aboutPageData } from './about'
import { home } from './home'
import { image1 } from './image-1'
import { image2 } from './image-2'
import { imageHero1 } from './image-hero-1'
import { toKebabCase } from '@/utilities/toKebabCase'

const collections: CollectionSlug[] = [
  'categories',
  'media',
  'pages',
  'posts',
  'forms',
  'form-submissions',
  'search',
]
const globals: GlobalSlug[] = ['header', 'footer']

// Next.js revalidation errors are normal when seeding the database without a server running
// i.e. running `yarn seed` locally instead of using the admin UI within an active app
// The app is not running to revalidate the pages and so the API routes are not available
// These error messages can be ignored: `Error hitting revalidate route for...`
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Seeding database...')

  // we need to clear the media directory before seeding
  // as well as the collections and globals
  // this is because while `yarn seed` drops the database
  // the custom `/api/seed` endpoint does not
  payload.logger.info(`— Clearing collections and globals...`)

  // clear the database
  await Promise.all(
    globals.map((global) =>
      payload.updateGlobal({
        slug: global,
        data: {
          navItems: [],
        },
        depth: 0,
        context: {
          disableRevalidate: true,
        },
      }),
    ),
  )

  await Promise.all(
    collections.map((collection) => payload.db.deleteMany({ collection, req, where: {} })),
  )

  await Promise.all(
    collections
      .filter((collection) => Boolean(payload.collections[collection].config.versions))
      .map((collection) => payload.db.deleteVersions({ collection, req, where: {} })),
  )

  payload.logger.info(`— Seeding demo author and user...`)

  await payload.delete({
    collection: 'users',
    depth: 0,
    where: {
      email: {
        equals: 'demo-author@example.com',
      },
    },
  })

  payload.logger.info(`— Seeding media...`)

  const [image1Buffer, image2Buffer, image3Buffer, hero1Buffer] = await Promise.all([
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-post1.webp',
    ),
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-post2.webp',
    ),
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-post3.webp',
    ),
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-hero1.webp',
    ),
  ])

  const [demoAuthor, image1Doc, image2Doc, image3Doc, imageHomeDoc] = await Promise.all([
    payload.create({
      collection: 'users',
      data: {
        name: 'Demo Author',
        email: 'demo-author@example.com',
        password: 'password',
      },
    }),
    payload.create({
      collection: 'media',
      data: image1,
      file: image1Buffer,
    }),
    payload.create({
      collection: 'media',
      data: image2,
      file: image2Buffer,
    }),
    payload.create({
      collection: 'media',
      data: image2,
      file: image3Buffer,
    }),
    payload.create({
      collection: 'media',
      data: imageHero1,
      file: hero1Buffer,
    }),

    payload.create({
      collection: 'categories',
      data: {
        title: 'Technology',
        breadcrumbs: [
          {
            label: 'Technology',
            url: '/technology',
          },
        ],
      },
    }),

    payload.create({
      collection: 'categories',
      data: {
        title: 'News',
        breadcrumbs: [
          {
            label: 'News',
            url: '/news',
          },
        ],
      },
    }),

    payload.create({
      collection: 'categories',
      data: {
        title: 'Finance',
        breadcrumbs: [
          {
            label: 'Finance',
            url: '/finance',
          },
        ],
      },
    }),
    payload.create({
      collection: 'categories',
      data: {
        title: 'Design',
        breadcrumbs: [
          {
            label: 'Design',
            url: '/design',
          },
        ],
      },
    }),

    payload.create({
      collection: 'categories',
      data: {
        title: 'Software',
        breadcrumbs: [
          {
            label: 'Software',
            url: '/software',
          },
        ],
      },
    }),

    payload.create({
      collection: 'categories',
      data: {
        title: 'Engineering',
        breadcrumbs: [
          {
            label: 'Engineering',
            url: '/engineering',
          },
        ],
      },
    }),
  ])

  payload.logger.info(`— Seeding posts...`)

  // Import two DOCX articles from the project root and seed them as posts
  const projectRoot = process.cwd()
  const docxPaths = [
    path.resolve(projectRoot, '../Articol_Asociatia_Dependenta_Sustinatori.docx'),
    path.resolve(projectRoot, '../Plan_Asociatia_Antidrog.docx'),
  ]

  const loadedDocs = await Promise.all(
    docxPaths.map(async (p) => {
      try {
        return await loadDocxAsLexical(p)
      } catch (e) {
        payload.logger.error({ err: e, message: `Failed to load DOCX at ${p}` })
        return null
      }
    }),
  )

  const validDocs = loadedDocs.filter(Boolean) as Array<{
    title: string
    slug: string
    description: string
    content: any
  }>

  const createdPosts = [] as Array<{ id: number }>

  for (let i = 0; i < validDocs.length; i++) {
    const d = validDocs[i]
    const hero = i === 0 ? image1Doc : image2Doc
    const created = await payload.create({
      collection: 'posts',
      depth: 0,
      context: {
        disableRevalidate: true,
      },
      data: {
        slug: d.slug,
        _status: 'published',
        authors: [demoAuthor],
        content: d.content,
        heroImage: hero.id,
        meta: {
          title: d.title,
          description: d.description,
          image: hero.id,
        },
        title: d.title,
      },
    })
    createdPosts.push({ id: created.id as number })
  }

  if (createdPosts.length === 2) {
    // link related posts to each other
    await payload.update({
      id: createdPosts[0].id,
      collection: 'posts',
      data: { relatedPosts: [createdPosts[1].id] },
    })
    await payload.update({
      id: createdPosts[1].id,
      collection: 'posts',
      data: { relatedPosts: [createdPosts[0].id] },
    })
  }

  payload.logger.info(`— Seeding contact form...`)

  const contactForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: contactFormData,
  })

  payload.logger.info(`— Seeding pages...`)

  const [aboutPage, contactPage, _galeriePage] = await Promise.all([
    payload.create({
      collection: 'pages',
      depth: 0,
      data: home({ heroImage: imageHomeDoc, metaImage: image2Doc }),
    }),
    payload.create({
      collection: 'pages',
      depth: 0,
      data: aboutPageData({ teamPhoto: image1Doc, supporterLogos: [image1Doc, image2Doc, image3Doc] }),
    }),
    payload.create({
      collection: 'pages',
      depth: 0,
      data: contactPageData({ contactForm: contactForm }),
    }),
    payload.create({
      collection: 'pages',
      depth: 0,
      data: {
        title: 'Galerie',
        slug: 'galerie',
        hero: {
          type: 'lowImpact',
        },
        layout: [
          {
            blockType: 'photos',
            items: [
              {
                image: image1Doc.id,
                alt: 'Copii fericiți pe plajă',
                caption: 'Moment de bucurie',
              },
              {
                image: image2Doc.id,
                alt: 'Peisaj urban',
                caption: 'Clipă de inspirație',
              },
              {
                image: image3Doc.id,
                alt: 'Detaliu artistic',
                caption: 'Texturi și lumină',
              },
            ],
          },
        ],
        meta: {
          title: 'Galerie',
          description: 'Galerie foto și video cu ultimele materiale încărcate.',
          image: image1Doc.id,
        },
        _status: 'published',
      },
    }),
  ])

  payload.logger.info(`— Seeding globals...`)

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Posts',
              url: '/posts',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Galerie',
              url: '/galerie',
            },
          },
          {
            link: {
              type: 'reference',
              label: 'Despre',
              reference: {
                relationTo: 'pages',
                value: aboutPage.id,
              },
            },
          },
          {
            link: {
              type: 'reference',
              label: 'Contact',
              reference: {
                relationTo: 'pages',
                value: contactPage.id,
              },
            },
          },
        ],
      },
    }),
    payload.updateGlobal({
      slug: 'footer',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Admin',
              url: '/admin',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Source Code',
              newTab: true,
              url: 'https://github.com/payloadcms/payload/tree/main/templates/website',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Payload',
              newTab: true,
              url: 'https://payloadcms.com/',
            },
          },
        ],
      },
    }),
  ])

  payload.logger.info('Seeded database successfully!')
}

async function fetchFileByURL(url: string): Promise<File> {
  const res = await fetch(url, {
    credentials: 'include',
    method: 'GET',
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch file from ${url}, status: ${res.status}`)
  }

  const data = await res.arrayBuffer()

  return {
    name: url.split('/').pop() || `file-${Date.now()}`,
    data: Buffer.from(data),
    mimetype: `image/${url.split('.').pop()}`,
    size: data.byteLength,
  }
}

async function loadDocxAsLexical(filePath: string): Promise<{
  title: string
  slug: string
  description: string
  content: any
}> {
  // Read file
  const buffer = await fs.readFile(filePath)
  // Lazy-import mammoth to avoid type issues
  const mammoth: any = await import('mammoth')
  const result = await mammoth.extractRawText({ buffer })
  const raw = String(result?.value || '')
  const lines = raw
    .split(/\r?\n/) // split lines
    .map((l: string) => l.trim())
  const titleLine = lines.find((l: string) => l.length > 0) || path.basename(filePath, path.extname(filePath))
  const title = titleLine
  const slug = toKebabCase(title)
  const bodyLines = lines.filter((l: string) => l.length > 0).slice(1)
  const description = (bodyLines.join(' ').slice(0, 180) || title).trim()

  const children = [
    {
      type: 'heading',
      children: [
        {
          type: 'text',
          detail: 0,
          format: 0,
          mode: 'normal',
          style: '',
          text: title,
          version: 1,
        },
      ],
      direction: 'ltr',
      format: '',
      indent: 0,
      tag: 'h2',
      version: 1,
    },
    ...bodyLines.map((text: string) => ({
      type: 'paragraph',
      children: [
        {
          type: 'text',
          detail: 0,
          format: 0,
          mode: 'normal',
          style: '',
          text,
          version: 1,
        },
      ],
      direction: 'ltr',
      format: '',
      indent: 0,
      textFormat: 0,
      version: 1,
    })),
  ]

  const content = {
    root: {
      type: 'root',
      children,
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  }

  return { title, slug, description, content }
}
