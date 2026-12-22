import { Tabulator } from '@zikojs/tabulator'

export default function(){
    return Tabulator({
  options: {
    height: 300,
    layout: 'fitColumns',
    data: [
      { name: 'Ada Lovelace', team: 'Engineering', score: 98 },
      { name: 'Grace Hopper', team: 'Research', score: 95 },
      { name: 'Katherine Johnson', team: 'Analysis', score: 97 },
      { name: 'Margaret Hamilton', team: 'Engineering', score: 96 }
    ],
    columns: [
      { title: 'Name', field: 'name', headerFilter: true },
      { title: 'Team', field: 'team', headerFilter: true },
      { title: 'Score', field: 'score', sorter: 'number', hozAlign: 'right' }
    ]
  }
})
}