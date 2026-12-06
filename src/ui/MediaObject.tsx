// The physical object for an item: CD for music, DVD for film/TV, book for books.
import type { Item } from '../domain/types.ts'
import { Book } from './Book.tsx'
import { CdCase } from './CdCase.tsx'
import { DvdCase } from './DvdCase.tsx'
import { Tilt } from './Tilt.tsx'

export interface MediaObjectProps {
  item: Item
  open?: boolean
  tilt?: boolean
}

export function MediaObject({ item, open = false, tilt = true }: MediaObjectProps) {
  const art = item.artUrl ?? ''
  const obj =
    item.media === 'music' ? <CdCase art={art} open={open} />
    : item.media === 'film' ? <DvdCase art={art} title={item.title} creator={item.creator} year={item.year} />
    : <Book art={art} title={item.title} creator={item.creator} />
  return tilt ? <Tilt>{obj}</Tilt> : obj
}
