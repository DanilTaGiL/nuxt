import { booleanOr, defineResolvers } from '../utils/definition.ts'

export default defineResolvers({
  router: {
    options: {
      hashMode: false,
      scrollBehaviorType: 'auto',
      sensitive: booleanOr(true),
      caseSensitive: {
        // the typed keys of `get` do not include `router.options.sensitive`
        $resolve: async (val, get) => typeof val === 'boolean' ? val : await (get as (key: string) => Promise<boolean | undefined>)('router.options.sensitive') ?? true,
      },
      trailingSlash: {
        $resolve: val => val === 'always' || val === 'ignore' ? val : 'never',
      },
    },
  },
})
