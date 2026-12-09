import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#111111"/><g transform="translate(4 4.6) scale(1.2)"><path d="M2 4 L10 17 L18 4" fill="none" stroke="#fff" stroke-width="3"/><rect x="8.5" y="1" width="3" height="3" fill="#2a62ff"/></g></svg>`

export default function AppleIcon() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" width={180} height={180} src={`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`} />,
    size,
  )
}
