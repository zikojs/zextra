import { Notebook } from '@zikojs/notebook'
import '@zikojs/tabulator/style'

export default function Page() {
  return Notebook({
    cells: [
      {
        code: `import { Tabulator, Column, ColumnGroup } from '@zikojs/tabulator'

Tabulator({
  options: {
    maxHeight: 300,
    layout: 'fitColumns',
    data: [
      { name: 'Ada Lovelace', team: 'Engineering', score: 98 },
      { name: 'Grace Hopper', team: 'Research', score: 95 },
      { name: 'Katherine Johnson', team: 'Analysis', score: 97 },
      { name: 'Margaret Hamilton', team: 'Engineering', score: 96 }
    ]
  }
},
  Column({ title: 'Name', field: 'name', headerFilter: true }),
  ColumnGroup(
    { title: 'Performance' },
    Column({ title: 'Team', field: 'team', headerFilter: true }),
    Column({ title: 'Score', field: 'score', sorter: 'number', hozAlign: 'right' })
  )
)
  .style({
    margin: '24px auto',
    maxWidth: '800px',
    width: '100%'
  })
  `
      }
    ]
  })
}
