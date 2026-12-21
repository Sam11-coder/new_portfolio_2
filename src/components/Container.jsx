// Centres content and keeps the side padding the same everywhere.
// narrow is for the project pages, which read better a little tighter.
export default function Container({ narrow = false, className = '', children }) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${narrow ? 'max-w-[64rem]' : 'max-w-[74rem]'} ${className}`}>
      {children}
    </div>
  )
}
