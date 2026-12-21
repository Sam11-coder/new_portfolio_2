import { Fragment } from 'react'

// Items on one line, separated by " · ". The non-breaking space keeps each dot on the same line
// as the item before it. Short items stay whole (so "TCP/IP" never breaks at the slash);
// pass keepTogether={false} for long items that need to wrap on phones.
export default function DotList({ items, keepTogether = true }) {
  return items.map((item, i) => (
    <Fragment key={item}>
      {i > 0 && '\u00a0· '}
      {keepTogether ? <span className="whitespace-nowrap">{item}</span> : item}
    </Fragment>
  ))
}
