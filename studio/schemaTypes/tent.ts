import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'tent',
  title: 'Tent',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          'High Peak',
          'Clear Span',
          'Clear/Transparent',
          'A-Frame',
          'Corporate',
          'Marquee',
          'Gazebo',
          'Camping & Ridge',
          'Exhibition & Booth',
          'Canopy & Carport',
          'Table & Chair Decor',
          'Custom',
        ],
      },
    }),
    defineField({
      name: 'suitable',
      title: 'Suitable For',
      type: 'string',
    }),
    defineField({
      name: 'capacity',
      title: 'Approximate Capacity',
      type: 'string',
    }),
    defineField({
      name: 'sizes',
      title: 'Available Sizes',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'gallery',
      title: 'Photo Gallery',
      description: 'Add or remove as many photos as needed. First photo can be used as cover if none set above.',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL (YouTube, TikTok or Facebook)',
      type: 'url',
      description: 'Paste a link from YouTube, TikTok or Facebook. Leave blank if none.',
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {title: 'name', media: 'coverImage'},
  },
})
