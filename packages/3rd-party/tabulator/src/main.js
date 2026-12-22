import { TabulatorFull as TabulatorJS } from 'tabulator-tables'
import { UIElement, callWithOptionalProps } from 'ziko/dom'

class TabulatorColumnDefinition {
  constructor(options = {}, children = []) {
    this.options = options
    this.children = children.flat(Infinity)
  }

  toOptions() {
    const options = { ...this.options }

    if (this.children.length) {
      options.columns = this.children.map(toColumnOptions)
    }

    return options
  }
}

function toColumnOptions(column) {
  if (!(column instanceof TabulatorColumnDefinition)) {
    throw new TypeError('Tabulator children must be Column or ColumnGroup components.')
  }

  return column.toOptions()
}

export const Column = (options = {}, ...children) =>
  new TabulatorColumnDefinition(options, children)

export const ColumnGroup = (options = {}, ...children) =>
  new TabulatorColumnDefinition(options, children)

export class UITabulator extends UIElement {
  constructor({ options = {}, children = [], ...attrs } = {}, ...columns) {
    super({ element: 'div', name: 'tabulator' })

    if (Object.keys(attrs).length) this.setAttr(attrs)

    const declaredColumns = [children, ...columns].flat(Infinity)
    if (declaredColumns.length && options.columns !== undefined) {
      throw new Error('Use either options.columns or nested Column components, not both.')
    }

    const tableOptions = declaredColumns.length
      ? { ...options, columns: declaredColumns.map(toColumnOptions) }
      : options

    this.table = new TabulatorJS(this.element, tableOptions)
  }

  destroy() {
    this.table.destroy()
    return this
  }
}

const tabulatorWithOptionalProps = callWithOptionalProps(UITabulator)

export const Tabulator = (...args) => {
  if (args[0] instanceof TabulatorColumnDefinition) {
    return new UITabulator({}, ...args)
  }

  return tabulatorWithOptionalProps(...args)
}
