import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({name: 'clientName', title: 'Client Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'clientRole', title: 'Client Role / Company', type: 'string'}),
    defineField({name: 'quote', title: 'Quote', type: 'text', validation: (Rule) => Rule.required()}),
    defineField({name: 'photo', title: 'Client Photo (optional)', type: 'image', options: {hotspot: true}}),
    defineField({name: 'published', title: 'Published', type: 'boolean', initialValue: true}),
  ],
  preview: {select: {title: 'clientName', subtitle: 'clientRole', media: 'photo'}},
})
