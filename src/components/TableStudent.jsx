import { useDispatch } from 'react-redux'
import { deleteStudent, editStudent } from '../redux/studentSlice'

// Component bảng: hiển thị danh sách sinh viên và các nút thao tác.
export default function TableStudent({ students }) {
  const dispatch = useDispatch()

  // Chọn sinh viên cần sửa và đưa dữ liệu lên form.
  const handleEdit = (student) => {
    dispatch(editStudent(student))
  }

  // Xóa sinh viên theo mã sinh viên.
  const handleDelete = (id) => {
    dispatch(deleteStudent(id))
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>Số điện thoại</th>
            <th>Email</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            return (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.phone}</td>
                <td>{student.email}</td>
                <td className="actions-cell">
                  <button
                    className="btn btn-warning"
                    type="button"
                    onClick={() => handleEdit(student)}
                  >
                    Sửa
                  </button>

                  <button
                    className="btn btn-danger"
                    type="button"
                    onClick={() => handleDelete(student.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            )
          })}

          {students.length === 0 && (
            <tr>
              <td className="empty-row" colSpan="5">
                Không tìm thấy sinh viên phù hợp
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}


