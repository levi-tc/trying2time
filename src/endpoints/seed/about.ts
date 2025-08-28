import type { RequiredDataFromCollectionSlug } from 'payload'
import type { Media } from '@/payload-types'

export const aboutPageData = ({
  teamPhoto,
  supporterLogos,
}: {
  teamPhoto: Media
  supporterLogos: Media[]
}): RequiredDataFromCollectionSlug<'pages'> => ({
  slug: 'despre-noi',
  _status: 'published',
  title: 'Despre noi',
  hero: {
    type: 'lowImpact',
    richText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            tag: 'h1',
            version: 1,
            direction: 'ltr',
            format: '',
            indent: 0,
            children: [{ type: 'text', text: 'Despre Asociație', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Descriere placeholder pentru misiune și valori.', version: 1 }],
            direction: 'ltr',
            format: '',
            indent: 0,
            textFormat: 0,
            version: 1,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        version: 1,
      },
    },
  },
  layout: [
    {
      blockType: 'content',
      blockName: 'Despre noi',
      columns: [
        {
          size: 'full',
          richText: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'heading',
                  tag: 'h2',
                  version: 1,
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  children: [{ type: 'text', text: 'Despre noi', version: 1 }],
                },
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      text: 'Aceasta este o descriere placeholder. Înlocuiește cu detalii despre misiunea, valorile și activitățile asociației.',
                      version: 1,
                    },
                  ],
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  textFormat: 0,
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              version: 1,
            },
          },
        },
      ],
    },
    {
      blockType: 'team',
      heading: 'Echipa noastră',
      subheading: 'Oameni dedicați unui viitor fără dependențe',
      members: [
        {
          name: 'Membru exemplu',
          role: 'Fondator',
          photo: teamPhoto.id,
        },
      ],
    },
    {
      blockType: 'backedBy',
      heading: 'Susținut de',
      description: 'Organizații și oameni care sprijină misiunea noastră',
      supporters: [
        'Ilie Năstase',
        'Irina Margareta Nistor',
        'Miruna Lazea',
        'Simina stanciu',
        'Amalia roman',
        'Toma Cuzin',
        'Johnny Romano',
        'Tabita Ciriello',
        'Academia Marian Drăgulescu',
        'Club fotbal Alma Sibiu',
        'Dinu popescu',
        'Călin Donca',
        'Liviu Varciu',
        'Costel Biju',
        'Anemona Mircea',
        'Georgiana Maria',
        'Alina Casoltan',
        'Lavinia Albu',
        'Catrinel Diana Țifrea',
      ].map((name) => ({ name, logo: supporterLogos[0]?.id || teamPhoto.id })),
    },
  ],
})


