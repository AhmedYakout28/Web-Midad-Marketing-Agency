import { useState } from 'react'
import type { ImgHTMLAttributes } from 'react'
import { useLocale } from '../lib/locale'
import { cn } from './ui/button'

export interface AspectImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  src: string
  alt: string
  width: number
  height: number
  ratio?: string
}

export function AspectImage({
  src,
  alt,
  width,
  height,
  ratio,
  className,
  onError,
  ...props
}: AspectImageProps) {
  const { t } = useLocale()
  const [failed, setFailed] = useState(false)
  const resolvedSrc = failed ? '/images/placeholder.svg' : src

  return (
    <img
      src={resolvedSrc}
      alt={failed ? t('imageFallbackAlt') : alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={cn('h-full w-full object-cover', className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
      onError={(event) => {
        setFailed(true)
        onError?.(event)
      }}
      {...props}
    />
  )
}
