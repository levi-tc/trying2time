import type { Block } from 'payload'

export const BackedBy: Block = {
  slug: 'backedBy',
  interfaceName: 'BackedByBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      defaultValue: 'Susținut de',
    },
    {
      name: 'description',
      type: 'text',
      label: 'Descriere',
      defaultValue: 'Organizații și oameni care sprijină misiunea noastră',
    },
    {
      name: 'supporters',
      type: 'array',
      label: 'Susținători',
      required: true,
      admin: {
        components: {
          RowLabel: '@/blocks/BackedBy/row-label#BackedByRowLabel',
        },
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Descriere (afișată în modal)',
        },
        {
          name: 'url',
          type: 'text',
          label: 'Link (opțional)',
        },
      ],
    },
  ],
}



