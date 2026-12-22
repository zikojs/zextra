# @zikojs/swiper

Swiper integration for ZikoJS. Compose a carousel from a `Swiper` container and
`SwiperSlide` children.

## Install

```bash
npm install @zikojs/swiper
```

## Usage

```js
import { Swiper, SwiperSlide } from '@zikojs/swiper'
import { tags } from 'ziko/dom'

const carousel = Swiper(
  {
    slidesPerView: 1,
    spaceBetween: 16,
    navigation: true,
    pagination: { clickable: true },
    loop: true
  },
  SwiperSlide(tags.div('First slide')),
  SwiperSlide(tags.div('Second slide')),
  SwiperSlide(tags.div('Third slide'))
)

carousel.mount(document.body)
```

Swiper options are passed through, with Navigation and Pagination modules
available by default. Navigation and pagination elements are created
automatically when enabled. Additional modules can be provided through
`modules`. The previous `{ options: { ... } }` form remains supported. The
instance is available as `carousel.swiper`; call
`carousel.destroy()` to clean it up. Import from `@zikojs/swiper/no-css` to
omit the default styles or `@zikojs/swiper/style` to load them separately.
