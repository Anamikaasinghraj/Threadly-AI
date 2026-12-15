import {timingSafeEqual,createHash} from 'node:crypto'
export function checkAccess(code, expected, production){
  if (!expected) return production ? 503 : 200
  if (typeof code !== 'string' || code.length > 256) return 403
  const hash = s => createHash('sha256').update(s).digest()
  return timingSafeEqual(hash(code), hash(expected)) ? 200 : 403
}
