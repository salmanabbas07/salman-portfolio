import React, { useEffect, useRef, useState } from 'react'
import './Skeleton.css'

export default function ImageWithSkeleton({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  style = {},
  ...imgProps
}) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [src])

  return (
    <div className={`img-skeleton-wrap ${wrapperClassName}`}>
      {!loaded && <div className="skeleton img-skeleton-overlay" aria-hidden="true" />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={className}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        style={{
          ...style,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
        {...imgProps}
      />
    </div>
  )
}