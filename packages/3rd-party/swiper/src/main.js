import SwiperJS from 'swiper'
import { Navigation, Pagination } from 'swiper/modules'
import { UIElement, tags } from 'ziko/dom'

function isChild(item) {
  return item?.isUINode?.() ||
    (typeof globalThis.Node === 'function' && item instanceof globalThis.Node) ||
    item instanceof Promise ||
    Array.isArray(item) ||
    typeof item !== 'object' ||
    item === null
}

function setElementProps(element, { class: className, className: alternateClass, id, style, role, title, tabIndex, ...props }) {
  const attrs = Object.fromEntries(
    Object.entries({ id, role, title, tabIndex }).filter(([, value]) => value !== undefined)
  )
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('aria') || key.startsWith('data')) attrs[key] = value
  }
  attrs.class = [className, alternateClass].filter(Boolean).join(' ')
  element.setAttr(attrs)
  if (style && typeof style === 'object') element.style(style)
  else if (style) element.setAttr('style', style)
}

export class UISwiperSlide extends UIElement {
  constructor({ tag = 'div', children = [], zoom = false, virtualIndex, ...attrs } = {}, ...items) {
    super({ element: tag, name: 'swiper-slide' })

    const { class: className, className: alternateClass, ...slideProps } = attrs
    setElementProps(this, {
      ...slideProps,
      class: ['swiper-slide', className, alternateClass].filter(Boolean).join(' ')
    })
    if (virtualIndex !== undefined) this.setAttr('data-swiper-slide-index', virtualIndex)

    const slideItems = [children, ...items].flat(Infinity)
    if (zoom) {
      this.append(tags.div({ class: 'swiper-zoom-container' }, ...slideItems))
    } else {
      this.append(...slideItems)
    }
  }
}

export const SwiperSlide = (...args) =>
  isChild(args[0])
    ? new UISwiperSlide({}, ...args)
    : new UISwiperSlide(args[0], ...args.slice(1))

export class UISwiper extends UIElement {
  constructor({ tag = 'div', options: legacyOptions = {}, children = [], ...props } = {}, ...slides) {
    super({ element: tag, name: 'swiper' })

    const { class: className, className: alternateClass, style, id, role, title, tabIndex, ...swiperProps } = props
    setElementProps(this, {
      class: ['swiper', className, alternateClass].filter(Boolean).join(' '),
      style,
      id,
      role,
      title,
      tabIndex,
      ...Object.fromEntries(
        Object.entries(swiperProps).filter(([key]) => key.startsWith('aria-') || key.startsWith('data-'))
      )
    })

    const wrapper = tags.div({ class: 'swiper-wrapper' })
    const slideItems = [children, ...slides].flat(Infinity).map(slide =>
      slide instanceof UISwiperSlide
        ? slide
        : new UISwiperSlide({}, slide)
    )
    wrapper.append(...slideItems)
    this.append(wrapper)

    const options = { ...legacyOptions, ...swiperProps }
    const swiperOptions = {
      createElements: true,
      ...options
    }

    const navigationOptions = typeof options.navigation === 'object'
      ? options.navigation
      : {}
    if (options.navigation && navigationOptions.enabled !== false) {
      const previousButton = navigationOptions.prevEl || tags.div({ class: 'swiper-button-prev' })
      const nextButton = navigationOptions.nextEl || tags.div({ class: 'swiper-button-next' })
      if (!navigationOptions.prevEl) this.append(previousButton)
      if (!navigationOptions.nextEl) this.append(nextButton)
      swiperOptions.navigation = {
        ...navigationOptions,
        prevEl: previousButton.element || previousButton,
        nextEl: nextButton.element || nextButton
      }
    }

    const paginationOptions = typeof options.pagination === 'object'
      ? options.pagination
      : {}
    if (options.pagination && paginationOptions.enabled !== false && !paginationOptions.el) {
      const pagination = tags.div({ class: 'swiper-pagination' })
      this.append(pagination)
      swiperOptions.pagination = {
        ...paginationOptions,
        el: pagination.element
      }
    }

    const modules = [...new Set([
      Navigation,
      Pagination,
      ...(options.modules ?? [])
    ])]

    swiperOptions.modules = modules
    this.swiper = new SwiperJS(this.element, swiperOptions)
  }

  destroy() {
    this.swiper.destroy()
    return this
  }
}

export const Swiper = (...args) =>
  isChild(args[0])
    ? new UISwiper({}, ...args)
    : new UISwiper(args[0], ...args.slice(1))
