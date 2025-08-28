import type { RequiredDataFromCollectionSlug } from 'payload'

// Used for pre-seeded content so that the homepage is not empty
export const homeStatic: RequiredDataFromCollectionSlug<'pages'> = {
  slug: 'home',
  _status: 'published',
  hero: {
    type: 'lowImpact',
    richText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'Suntem alături de tine la fiecare pas',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            tag: 'h1',
            version: 1,
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'Primește suport gratuit și confidențial pentru prevenirea consumului de droguri.',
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
  meta: {
    description: 'Sprijin gratuit și confidențial. Informații și resurse pentru prevenirea consumului de droguri.',
    title: 'Antidrog – Sprijin la fiecare pas',
  },
  title: 'Home',
  layout: [
    {
      blockType: 'highlights',
      blockName: 'Acțiuni rapide',
      items: [
        {
          title: 'Vorbește cu noi',
          description: 'Chat confidențial cu un membru al echipei.',
          link: {
            type: 'custom',
            url: '/contact',
            label: 'Chat',
            appearance: 'default',
          },
        },
        {
          title: 'Găsește sprijin local',
          description: 'Caută servicii și resurse în apropierea ta.',
          link: {
            type: 'custom',
            url: '/posts',
            label: 'Caută',
            appearance: 'outline',
          },
        },
        {
          title: 'Sfaturi și informații',
          description: 'Bibliotecă de resurse și ghiduri utile.',
          link: {
            type: 'custom',
            url: '/posts',
            label: 'Vezi resurse',
            appearance: 'outline',
          },
        },
        {
          title: 'Recomandă un caz',
          description: 'Trimite o recomandare pentru sprijin.',
          link: {
            type: 'custom',
            url: '/contact',
            label: 'Trimite',
            appearance: 'outline',
          },
        },
      ],
    },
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
                  children: [
                    {
                      type: 'text',
                      detail: 0,
                      format: 0,
                      mode: 'normal',
                      style: '',
                      text: 'Despre noi',
                      version: 1,
                    },
                  ],
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  tag: 'h2',
                  version: 1,
                },
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      detail: 0,
                      format: 0,
                      mode: 'normal',
                      style: '',
                      text: 'Asociația „Drogurile ucid visurile copiilor” previne dependența și sprijină tinerii și familiile prin educație, consiliere și colaborare cu comunitatea.',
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
      blockType: 'highlights',
      blockName: 'Proiectele noastre',
      items: [
        {
          title: 'Ateliere educaționale',
          description: 'Sesiuni interactive în școli și licee.',
          link: {
            type: 'custom',
            url: '/posts',
            label: 'Află mai mult',
            appearance: 'outline',
          },
        },
        {
          title: 'Campanii de conștientizare',
          description: 'Mesaje puternice cu impact real.',
          link: {
            type: 'custom',
            url: '/posts',
            label: 'Vezi campanii',
            appearance: 'outline',
          },
        },
        {
          title: 'Consiliere și suport',
          description: 'Sprijin confidențial pentru familii.',
          link: {
            type: 'custom',
            url: '/contact',
            label: 'Contactează-ne',
            appearance: 'default',
          },
        },
      ],
    },
    {
      blockType: 'content',
      blockName: 'Tipuri de droguri',
      columns: [
        {
          size: 'oneThird',
          richText: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'heading',
                  children: [
                    { type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Stimulante', version: 1 },
                  ],
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  tag: 'h3',
                  version: 1,
                },
                {
                  type: 'paragraph',
                  children: [
                    { type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Efecte pe termen scurt și riscuri asociate.', version: 1 },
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
        {
          size: 'oneThird',
          richText: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'heading',
                  children: [
                    { type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Depresante', version: 1 },
                  ],
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  tag: 'h3',
                  version: 1,
                },
                {
                  type: 'paragraph',
                  children: [
                    { type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Impactul asupra corpului și minții.', version: 1 },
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
        {
          size: 'oneThird',
          richText: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'heading',
                  children: [
                    { type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Halucinogene', version: 1 },
                  ],
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  tag: 'h3',
                  version: 1,
                },
                {
                  type: 'paragraph',
                  children: [
                    { type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Pericole și efecte secundare.', version: 1 },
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
      blockType: 'content',
      blockName: 'Echipa noastră',
      columns: [
        {
          size: 'full',
          richText: {
            root: {
              type: 'root',
              children: [
                { type: 'heading', children: [{ type: 'text', text: 'Echipa noastră', version: 1 }], tag: 'h2', version: 1, direction: 'ltr', format: '', indent: 0 },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              version: 1,
            },
          },
        },
        {
          size: 'oneThird',
          richText: { root: { type: 'root', children: [ { type: 'heading', children: [{ type: 'text', text: 'Doru G.', version: 1 }], tag: 'h4', version: 1, direction: 'ltr', format: '', indent: 0 }, { type: 'paragraph', children: [{ type: 'text', text: 'Fondator', version: 1 }], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 } ], direction: 'ltr', format: '', indent: 0, version: 1 } },
        },
        {
          size: 'oneThird',
          richText: { root: { type: 'root', children: [ { type: 'heading', children: [{ type: 'text', text: 'Teodora C.', version: 1 }], tag: 'h4', version: 1, direction: 'ltr', format: '', indent: 0 }, { type: 'paragraph', children: [{ type: 'text', text: 'Fondator', version: 1 }], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 } ], direction: 'ltr', format: '', indent: 0, version: 1 } },
        },
        {
          size: 'oneThird',
          richText: { root: { type: 'root', children: [ { type: 'heading', children: [{ type: 'text', text: 'Gabriel B.', version: 1 }], tag: 'h4', version: 1, direction: 'ltr', format: '', indent: 0 }, { type: 'paragraph', children: [{ type: 'text', text: 'Fondator', version: 1 }], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 } ], direction: 'ltr', format: '', indent: 0, version: 1 } },
        },
      ],
    },
    {
      blockType: 'testimonials',
      blockName: 'Testimoniale',
      items: [
        { author: 'Andrei, 17 ani', meta: '', quote: { root: { type: 'root', children: [ { type: 'paragraph', children: [ { type: 'text', text: 'Am învățat cât de important este să spun NU tentațiilor. Sprijinul lor m-a ajutat să-mi redescopăr pasiunile.', version: 1 } ], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 } ], direction: 'ltr', format: '', indent: 0, version: 1 } } },
        { author: 'Maria, părinte', meta: '', quote: { root: { type: 'root', children: [ { type: 'paragraph', children: [ { type: 'text', text: 'Asociația ne-a oferit consiliere și sprijin. Acum copilul meu este din nou pe drumul cel bun.', version: 1 } ], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 } ], direction: 'ltr', format: '', indent: 0, version: 1 } } },
        { author: 'Răzvan, 16 ani', meta: '', quote: { root: { type: 'root', children: [ { type: 'paragraph', children: [ { type: 'text', text: 'Atelierele m-au ajutat să înțeleg pericolele. Am găsit prieteni care mă susțin.', version: 1 } ], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 } ], direction: 'ltr', format: '', indent: 0, version: 1 } } },
      ],
    },
    {
      blockType: 'cta',
      blockName: 'Contact CTA',
      richText: { root: { type: 'root', children: [ { type: 'heading', children: [ { type: 'text', text: 'Contactează-ne', version: 1 } ], tag: 'h2', version: 1, direction: 'ltr', indent: 0, format: '' }, { type: 'paragraph', children: [ { type: 'text', text: 'Suntem aici să ajutăm. Scrie-ne și îți răspundem cât mai curând.', version: 1 } ], direction: 'ltr', format: '', indent: 0, textFormat: 0, version: 1 } ], direction: 'ltr', format: '', indent: 0, version: 1 } },
      links: [ { link: { type: 'custom', url: '/contact', label: 'Trimite mesaj', appearance: 'default' } }, { link: { type: 'custom', url: '/donate', label: 'Donează', appearance: 'outline' } } ],
    },
  ],
}
