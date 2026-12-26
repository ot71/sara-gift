export const scenes = [
  {id:'portal',label:'Le portail magique',theme:'pearl'},
  {id:'countdown',label:'Le compte à rebours',theme:'sky'},
  {id:'celebration',label:'La grande célébration',theme:'celebration'},

  {id:'flower',label:'La fleur des compliments',theme:'pink'},
  {id:'wishes',label:'Le ciel des vœux',theme:'night'},
  {id:'heart',label:'Le cœur de lumière',theme:'lavender'},
  {id:'gift',label:'Le cadeau champagne',theme:'peach'},
  {id:'letter',label:'La lettre secrète',theme:'pink'},
  {id:'final',label:'Le grand final',theme:'pearl'},
  {id:'invitation',label:'Une invitation pour demain',theme:'pink'}
] as const
export type SceneId=typeof scenes[number]['id']
