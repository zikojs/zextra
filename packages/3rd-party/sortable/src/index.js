import SortableJS from 'sortablejs'
import { UIElement, callWithOptionalProps } from 'ziko/dom'

export class UISortable extends UIElement {
  constructor({ options = {}, children = [], ...attrs } = {}, ...items) {
    super({ element: 'ul', name: 'sortable' })

    if (Object.keys(attrs).length) this.setAttr(attrs)
    this.append(...[children, ...items].flat())
    this.sortable = SortableJS.create(this.element, options)
  }

  option(name, value) {
    this.sortable.option(name, value)
    return this
  }

  destroy() {
    this.sortable.destroy()
    return this
  }
}

export const Sortable = callWithOptionalProps(UISortable)
