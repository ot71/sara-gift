import type { SceneProps } from './types'
import { Kicker } from '../components/SceneUI'
import { CinematicTitle, CinematicParagraph } from '../components/CinematicText'
import { PhotoStudio } from '../components/PhotoStudio'
export default function Scene04(_props:SceneProps){
  return <div className="wide-scene studio-scene"><Kicker>LE STUDIO PHOTO</Kicker><CinematicTitle variant="light">Les instants de Sara</CinematicTitle>
    <CinematicParagraph>Explore les images, fais éclore un portrait ou compose ton petit film.</CinematicParagraph><PhotoStudio/></div>
}
