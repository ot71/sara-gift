import { saraPhotos } from '../data/saraPhotos'
import { saraMessages } from '../data/saraMessages'
import { compliments } from '../data/compliments'
import { wishes, hiddenWishes } from '../data/wishes'
export const saraConfig = {
  name:'Sara', year:2027,
  countdown:{year:2027,month:1,day:1,hour:0,timeZone:'Africa/Casablanca'},
  colors:{pearl:'#FFFDFE',pink:'#FFD6E7',candy:'#FF8DBB',gold:'#F5D38B',sky:'#BDE7FF',lavender:'#DCCBFF',peach:'#FFC8A8',turquoise:'#B8F3EC',coral:'#FF9F9F'},
  animation:{transitionMs:850,portalMs:1500,photoInterval:6500},
  music:{volume:0.35,title:'Bent Nass — Ahmed Soultan'},
  photos:saraPhotos,messages:saraMessages,compliments,wishes,hiddenWishes
}
