import Scene01 from '../scenes/Scene01'
import Scene02 from '../scenes/Scene02'
import Scene03 from '../scenes/Scene03'
import Scene06 from '../scenes/Scene06'
import Scene08 from '../scenes/Scene08'
import Scene09 from '../scenes/Scene09'
import Scene10 from '../scenes/Scene10'
import Scene11 from '../scenes/Scene11'
import Scene12 from '../scenes/Scene12'
import Scene13 from '../scenes/Scene13'
import type { SceneProps } from '../scenes/types'

const scenes = [Scene01, Scene02, Scene03, Scene06, Scene08, Scene09, Scene10, Scene11, Scene12, Scene13]
export function SceneContent({ index, ...props }: SceneProps & { index: number }) {
  const Scene = scenes[index]
  return Scene ? <Scene {...props}/> : null
}
