import { Link } from 'react-router-dom'

/**
 * Brand lockup.
 * Default: the official horizontal logo (mark + "THE PALM STORY") from /images/logo/logo-header.webp.
 * The logo files currently carry a Christmas Santa hat on the arch (originals: design/logo-original-before-santa-hat);
 * the heights below are slightly taller than before so the logo itself stays the same size with the hat on top.
 * light: mark + typeset wordmark in ivory, for dark backgrounds.
 */
export default function Logo({ light = false, className = '' }) {
  if (!light)
    return (
      <Link to="/" aria-label="The Palm Story — home" className={`group inline-flex items-center ${className}`}>
        <img
          src="/images/logo/logo-header.webp?v=20261201"
          alt="The Palm Story"
          width="593"
          height="246"
          className="h-[52px] w-auto transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.03] sm:h-[60px] lg:h-[67px]"
        />
      </Link>
    )

  return (
    <Link to="/" aria-label="The Palm Story — home" className={`group inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <img
        src="/images/logo/mark-light.webp?v=20261201"
        alt=""
        width="521"
        height="654"
        className="h-[39px] w-auto transition-transform sm:h-12 duration-700 ease-[var(--ease-lux)] group-hover:-rotate-3 lg:h-[57px]"
      />
      <span className="flex flex-col leading-none text-ivory">
        <span className="flex items-center gap-2 font-serif text-[0.62rem] tracking-[0.42em]">
          <span className="h-px w-4 bg-gold" />
          THE
          <span className="h-px w-4 bg-gold" />
        </span>
        <span className="mt-1 font-serif text-[1.02rem] tracking-[0.12em] sm:text-[1.25rem] sm:tracking-[0.16em] whitespace-nowrap lg:text-[1.4rem]">PALM STORY</span>
      </span>
    </Link>
  )
}
