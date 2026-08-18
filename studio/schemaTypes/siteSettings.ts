import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name: 'phone', title: 'Phone Number', type: 'string'}),
    defineField({name: 'whatsappNumber', title: 'WhatsApp Number', description: 'Digits only, no + or spaces, e.g. 254700000000', type: 'string'}),
    defineField({name: 'email', title: 'Email Address', type: 'string'}),
    defineField({name: 'facebookUrl', title: 'Facebook URL', type: 'url'}),
    defineField({name: 'tiktokUrl', title: 'TikTok URL', type: 'url'}),
    defineField({name: 'address', title: 'Business Location', type: 'string'}),
  ],
})
