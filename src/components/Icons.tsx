import type { ReactNode, SVGProps } from 'react'

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number
  /** Quando informado, o ícone é anunciado pelo leitor de tela; senão, é decorativo. */
  label?: string
}

function Svg({ size = 20, label, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function IconChevron(p: IconProps) {
  return <Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>
}

export function IconSun(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Svg>
  )
}

export function IconMoon(p: IconProps) {
  return <Svg {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></Svg>
}

export function IconArrowLeft(p: IconProps) {
  return <Svg {...p}><path d="M19 12H5M12 19l-7-7 7-7" /></Svg>
}

export function IconTree(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 22v-7" />
      <path d="M12 15c-4 0-7-2.5-7-6a5 5 0 0 1 4-4.9A4 4 0 0 1 15 4a5 5 0 0 1 4 5c0 3.5-3 6-7 6z" />
    </Svg>
  )
}

export function IconPlus(p: IconProps) {
  return <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
}

export function IconMinus(p: IconProps) {
  return <Svg {...p}><path d="M5 12h14" /></Svg>
}

export function IconExpand(p: IconProps) {
  return <Svg {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Svg>
}

export function IconTarget(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  )
}

export function IconClose(p: IconProps) {
  return <Svg {...p}><path d="M18 6L6 18M6 6l12 12" /></Svg>
}

export function IconHeart(p: IconProps) {
  return (
    <Svg {...p} fill="currentColor" stroke="none">
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z" />
    </Svg>
  )
}

export function IconHeartBroken(p: IconProps) {
  return (
    <Svg {...p} fill="currentColor" stroke="none">
      <path d="M11 7.1C9.4 5.4 8.1 4.5 6.6 4.5 3 4.5.9 8.3 2.4 11.7 4.2 15.7 9.7 19.6 11.3 20.6L10 14.5l2.6-3.2L11 7.1z" />
      <path d="M13.2 20.4c1.9-1.3 6.8-5 8.4-8.7 1.5-3.4-.6-7.2-4.2-7.2-1.5 0-2.8.9-4.3 2.5l1.5 4.6-2.6 3.3 1.2 5.5z" />
    </Svg>
  )
}

export function IconFlower(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 9.5c-1.5-2.5-1-5.5 0-6.5 1 1 1.5 4 0 6.5zM14.5 12c2.5-1.5 5.5-1 6.5 0-1 1-4 1.5-6.5 0zM12 14.5c1.5 2.5 1 5.5 0 6.5-1-1-1.5-4 0-6.5zM9.5 12c-2.5 1.5-5.5 1-6.5 0 1-1 4-1.5 6.5 0z" />
    </Svg>
  )
}

export function IconAlert(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </Svg>
  )
}

export function IconCheck(p: IconProps) {
  return <Svg {...p}><path d="M20 6L9 17l-5-5" /></Svg>
}

export function IconPencil(p: IconProps) {
  return <Svg {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" /></Svg>
}

export function IconBook(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
    </Svg>
  )
}

export function IconUserPlus(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="9" cy="8" r="4" />
      <path d="M1 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1M19 8v6M16 11h6" />
    </Svg>
  )
}
