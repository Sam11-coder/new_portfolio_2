import { useEffect, useRef } from 'react'

const buttonClass =
  'inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4.5 text-[15px] font-semibold text-heading transition-colors hover:border-heading'

// Full-screen view of one project picture, on the same page. The page decides which picture is
// open (index, or null when closed). Back, Escape, a click beside the picture and the phone's own
// back gesture all close it; with more than one picture, the arrows and arrow keys move between them.
export default function ImageViewer({ images, title, index, onShow, onClose }) {
  const dialog = useRef(null)
  const isOpen = index != null && images[index] != null
  const openRef = useRef(isOpen)

  useEffect(() => {
    openRef.current = isOpen
    const d = dialog.current
    if (isOpen && !d.open) d.showModal()
    if (!isOpen && d.open) d.close()
  }, [isOpen])

  // Escape closes the dialog by itself; tell the page so the address bar history stays in step.
  // A close the page asked for (openRef already false) needs nothing more.
  useEffect(() => {
    const d = dialog.current
    const onNativeClose = () => {
      if (openRef.current) onClose()
    }
    d.addEventListener('close', onNativeClose)
    return () => d.removeEventListener('close', onNativeClose)
  }, [onClose])

  const count = images.length
  const image = isOpen ? images[index] : null
  const go = (step) => onShow((index + step + count) % count)

  const onKeyDown = (e) => {
    if (count < 2) return
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-page p-0 text-body"
    >
      {image && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 sm:px-8">
            <button type="button" onClick={onClose} className={buttonClass}>
              <span aria-hidden="true">&larr;</span>
              Back
            </button>
            {count > 1 && (
              <p className="text-[15px] text-muted">
                {index + 1} of {count}
              </p>
            )}
          </div>

          {/* Clicking the empty space around the picture closes it, like most photo viewers */}
          <div
            className="flex min-h-0 flex-1 items-center justify-center p-5 sm:p-8"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <img src={image.src} alt={image.alt} className="max-h-full max-w-full rounded-xl border border-line object-contain" />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-3 sm:px-8">
            {/* Same words as the alt text, so screen readers skip this copy */}
            <p aria-hidden="true" className="max-w-[48rem] text-[15px] leading-snug text-muted">
              {image.alt}
            </p>
            {count > 1 && (
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => go(-1)} className={buttonClass} aria-label="Previous picture">
                  <span aria-hidden="true">&larr;</span>
                </button>
                <button type="button" onClick={() => go(1)} className={buttonClass} aria-label="Next picture">
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
