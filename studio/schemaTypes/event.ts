import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Event Name',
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
      name: 'eventType',
      title: 'Event Type',
      type: 'string',
      options: {
        list: [
          'Weddings',
          'Corporate',
          'Conferences',
          'Parties',
          'Graduations',
          'Exhibitions',
          'Outdoor Events',
          'Traditional Events',
          'Other',
        ],
      },
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'eventDate',
      title: 'Event Date',
      type: 'date',
    }),
    defineField({
      name: 'guestCapacity',
      title: 'Guest Capacity',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'servicesProvided',
      title: 'Services Provided',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      description: 'Shown on the portfolio grid. If left blank, first gallery photo is used.',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'beforeImage',
      title: 'Before Photo',
      description: 'The empty venue, before setup.',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'setupImages',
      title: 'Setup Photos',
      description: 'Installation, decor and logistics in progress. Add or remove as many as needed.',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'afterImage',
      title: 'After Photo',
      description: 'The finished event.',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'gallery',
      title: 'Additional Photo Gallery',
      description: 'Any further event photos beyond before/setup/after.',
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
    select: {title: 'name', subtitle: 'eventType', media: 'coverImage'},
  },
})
