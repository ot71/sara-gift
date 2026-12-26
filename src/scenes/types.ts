import type { saraConfig } from '../config/saraConfig'
export type SceneProps={m:typeof saraConfig.messages;next:()=>void;restart:()=>void;audio:{sound:(t:'star'|'gift'|'firework'|'rose')=>void}}
