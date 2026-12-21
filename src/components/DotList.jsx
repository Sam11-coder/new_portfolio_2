import { Fragment } from 'react'

// Items on one line, separated by " · ". Each item stays whole (so "TCP/IP" never breaks at the slash),
// and the non-breaking space keeps each dot on the same line as the item before it.
export default function DotList({ items }) {
  return items.map((item, i) => (
    <Fragment key={item}>
      {i > 0 && '\u00a0· '}
      <span className="whitespace-nowrap">{item}</span>
    </Fragment>
  ))
}
