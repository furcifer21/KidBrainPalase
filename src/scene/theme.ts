export type SceneTheme = 'meadow' | 'ocean' | 'studio' | 'aviary'

export function sceneFromPath(pathname: string): SceneTheme {
  if (pathname.startsWith('/geography')) return 'ocean'
  if (pathname.startsWith('/drawing')) return 'studio'
  if (pathname.startsWith('/languages')) return 'aviary'
  return 'meadow'
}
