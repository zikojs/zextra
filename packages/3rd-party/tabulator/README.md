# @zikojs/tabulator

Tabulator integration for ZikoJS. `Tabulator` creates a table container and
passes its `options` directly to Tabulator. Define columns as nested `Column`
and `ColumnGroup` components.

## Install

```bash
npm install @zikojs/tabulator
```

## Usage

```js
import { Tabulator, Column, ColumnGroup } from '@zikojs/tabulator'

const table = Tabulator({
  options: {
    height: 300,
    layout: 'fitColumns',
    data: [
      { name: 'Ada', role: 'Engineer' },
      { name: 'Grace', role: 'Pioneer' }
    ]
  },
  Column({ title: 'Name', field: 'name', headerFilter: true }),
  ColumnGroup(
    { title: 'Details' },
    Column({ title: 'Role', field: 'role' })
  )
)

table.mount(document.body)
```

All Tabulator options are passed through unchanged. The underlying instance is
available as `table.table`; call `table.destroy()` to clean it up. Nested column
components become Tabulator's `columns` and grouped `columns` definitions. Use
either nested columns or `options.columns`, not both. Import from
`@zikojs/tabulator/no-css` to omit Tabulator's default stylesheet, or import
`@zikojs/tabulator/style` separately when you want to manage styles yourself.
