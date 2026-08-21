import {defineCliConfig} from 'sanity/cli'
export default defineCliConfig({
  api: {
    projectId: 'nab5jxqv',
    dataset: 'production'
  },
  deployment: {
    appId: 'vv0x1a459yvd7wibzc7gvs5z',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
