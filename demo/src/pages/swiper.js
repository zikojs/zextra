import { Notebook } from '@zikojs/notebook'
import '@zikojs/swiper/style'

export default function Page() {
  return Notebook({
    cells: [
      {
        code: `import { Swiper, SwiperSlide } from '@zikojs/swiper'
import { tags } from 'ziko/dom'

const slide = (number, title, description, accent) =>
  SwiperSlide(
    tags.div().style({
      background: accent,
      borderRadius: '16px',
      boxSizing: 'border-box',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      minHeight: '240px',
      padding: '40px 72px 52px'
    }).append(
      tags.span(number).style({
        fontSize: '13px',
        fontWeight: '700',
        letterSpacing: '0.12em',
        opacity: '0.8',
        textTransform: 'uppercase'
      }),
      tags.h2(title).style({
        fontSize: '28px',
        margin: '12px 0 8px'
      }),
      tags.p(description).style({
        fontSize: '16px',
        lineHeight: '1.5',
        margin: '0',
        maxWidth: '440px',
        opacity: '0.9'
      })
    )
  )

Swiper({
  slidesPerView: 1,
  spaceBetween: 16,
  navigation: true,
  pagination: { clickable: true },
  loop: true
},
  slide('01', 'Declarative slides', 'Compose each slide from regular Ziko components.', '#4338ca'),
  slide('02', 'Touch ready', 'Swipe through content on touch screens or use the controls.', '#0f766e'),
  slide('03', 'Powered by Swiper', 'Pass Swiper options directly to customize your carousel.', '#c2410c')
).style({
  margin: '24px auto',
  maxWidth: '760px',
  width: '100%'
})
  `
      }
    ]
  })
}
