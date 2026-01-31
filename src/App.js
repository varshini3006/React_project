import { Routes, Route } from 'react-router-dom'
import StudentTable from './crud/StudentTable'
import Create from './crud/Create'
import Edit from './crud/Edit'
import View from './crud/View'

function App() {
  return (
    <Routes>
      <Route path="/" element={<StudentTable />} />
      <Route path="/create" element={<Create />} />
      <Route path="/edit/:studentid" element={<Edit />} />
      <Route path="/view/:studentid" element={<View />} />
    </Routes>
  )
}

export default App
