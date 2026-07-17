import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import FormStudent from './components/FormStudent'
import TableStudent from './components/TableStudent'
import { setKeyword } from './redux/studentSlice'

// Component chính: hiển thị form, ô tìm kiếm và bảng sinh viên.
function App() {
  const dispatch = useDispatch()
  const students = useSelector((state) => state.students.items)
  const keyword = useSelector((state) => state.students.keyword)

  const searchText = keyword.trim().toLowerCase()

  // Lọc danh sách sinh viên theo từ khóa người dùng nhập.
  const filteredStudents = students.filter((student) => {
    const id = student.id.toLowerCase()
    const name = student.name.toLowerCase()
    const phone = student.phone.toLowerCase()
    const email = student.email.toLowerCase()

    return (
      id.includes(searchText) ||
      name.includes(searchText) ||
      phone.includes(searchText) ||
      email.includes(searchText)
    )
  })

  // Cập nhật từ khóa tìm kiếm lên Redux.
  const handleSearch = (event) => {
    dispatch(setKeyword(event.target.value))
  }

  return (
    <main className="page-shell">
      <section className="panel">
        <h1>React Form - Validation</h1>
        <FormStudent />

        <div className="toolbar">
          <label htmlFor="search">Tìm kiếm sinh viên</label>
          <input
            id="search"
            value={keyword}
            onChange={handleSearch}
            placeholder="Nhập mã, tên, số điện thoại hoặc email"
          />
        </div>

        <TableStudent students={filteredStudents} />
      </section>
    </main>
  )
}

export default App
