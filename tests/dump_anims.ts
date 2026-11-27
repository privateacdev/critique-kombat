// Prints the frame paths for each attack animation (Debord's derived like sprites.ts).
import { CHARACTERS } from '../src/assets';
const T = CHARACTERS as unknown as Record<string, Record<string, string | string[]>>;
const KEYS = ['ATTACK_LP','ATTACK_RP','ATTACK_LK','ATTACK_RK','CROUCH_ATTACK_P','CROUCH_ATTACK_K','UPPERCUT','SWEEP','JUMP_ATTACK_P','JUMP_ATTACK_K','SPECIAL_1','SPECIAL_2','SPECIAL_3','SPECIAL_4','THROW','CROUCH','BLOCK'];
for (const c of ['khayati','bureaucrat','professor','maoist','debord']) {
  const t = c === 'debord' ? Object.fromEntries(Object.entries(T.khayati).map(([k, v]) => [k, (Array.isArray(v) ? v : [v]).map(p => p.replace('/liukang/', '/noobsaibot/'))])) : T[c];
  for (const k of KEYS) { const v = t[k]; if (!v) continue; console.log([c, k, ...(Array.isArray(v) ? v : [v]).filter(p => !p.endsWith('a1.gif'))].join('\t')); }
}
