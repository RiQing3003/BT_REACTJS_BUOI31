import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addStudent, editStudent, updateStudent } from '../redux/studentSlice'

const defaultForm = {
  id: '',
  name: '',
  phone: '',
  email: '',
}

// Component form: nhập thông tin, validate, thêm mới và cập nhật sinh viên.
export default function FormStudent() {
  const dispatch = useDispatch()
  const students = useSelector((state) => state.students.items)
  const editingStudent = useSelector((state) => state.students.editingStudent)

  const [formValue, setFormValue] = useState(defaultForm)
  const [formError, setFormError] = useState(defaultForm)
  const [isUpdate, setIsUpdate] = useState(false)
  const [editingId, setEditingId] = useState('')

  // Khi bấm nút Sửa, đưa thông tin sinh viên được chọn lên form.
  if (editingStudent && editingStudent.id !== editingId) {
    setFormValue(editingStudent)
    setFormError(defaultForm)
    setIsUpdate(true)
    setEditingId(editingStudent.id)
  }

  // Cập nhật dữ liệu form khi người dùng nhập vào input.
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormValue({
      ...formValue,
      [name]: value,
    })

    setFormError({
      ...formError,
      [name]: '',
    })
  }

  // Kiểm tra dữ liệu form trước khi thêm hoặc cập nhật.
  const checkValidation = () => {
    const errors = {
      id: '',
      name: '',
      phone: '',
      email: '',
    }

    if (formValue.id.trim() === '') {
      errors.id = 'Vui lòng nhập mã sinh viên'
    } else if (!isUpdate) {
      const foundStudent = students.find((student) => student.id === formValue.id.trim())

      if (foundStudent) {
        errors.id = 'Mã sinh viên đã tồn tại'
      }
    }

    if (formValue.name.trim() === '') {
      errors.name = 'Vui lòng nhập họ tên'
    }

    if (formValue.phone.trim() === '') {
      errors.phone = 'Vui lòng nhập số điện thoại'
    } else if (!/^(0|\+84)[0-9]{9,10}$/.test(formValue.phone.trim())) {
      errors.phone = 'Số điện thoại chưa đúng định dạng'
    }

    if (formValue.email.trim() === '') {
      errors.email = 'Vui lòng nhập email'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValue.email.trim())) {
      errors.email = 'Email chưa đúng định dạng'
    }

    setFormError(errors)

    return errors.id === '' && errors.name === '' && errors.phone === '' && errors.email === ''
  }

  // Xóa dữ liệu trên form và thoát khỏi chế độ cập nhật.
  const resetForm = () => {
    setFormValue(defaultForm)
    setFormError(defaultForm)
    setIsUpdate(false)
    setEditingId('')
    dispatch(editStudent(null))
  }

  // Xử lý khi bấm nút Thêm sinh viên hoặc Cập nhật.
  const handleSubmit = (event) => {
    event.preventDefault()

    const isValid = checkValidation()

    if (!isValid) {
      return
    }

    const student = {
      id: formValue.id.trim(),
      name: formValue.name.trim(),
      phone: formValue.phone.trim(),
      email: formValue.email.trim(),
    }

    if (isUpdate) {
      dispatch(updateStudent(student))
    } else {
      dispatch(addStudent(student))
    }

    resetForm()
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-title">Thông tin sinh viên</div>

      <div className="form-grid">
        <label className="form-field" htmlFor="id">
          <span>Mã SV</span>
          <input
            id="id"
            name="id"
            value={formValue.id}
            onChange={handleChange}
            placeholder="VD: 1"
            disabled={isUpdate}
          />
          <small>{formError.id}</small>
        </label>

        <label className="form-field" htmlFor="name">
          <span>Họ tên</span>
          <input
            id="name"
            name="name"
            value={formValue.name}
            onChange={handleChange}
            placeholder="VD: Nguyễn Văn A"
          />
          <small>{formError.name}</small>
        </label>

        <label className="form-field" htmlFor="phone">
          <span>Số điện thoại</span>
          <input
            id="phone"
            name="phone"
            value={formValue.phone}
            onChange={handleChange}
            placeholder="VD: 0938111111"
          />
          <small>{formError.phone}</small>
        </label>

        <label className="form-field" htmlFor="email">
          <span>Email</span>
          <input
            id="email"
            name="email"
            value={formValue.email}
            onChange={handleChange}
            placeholder="VD: nguyenvana@gmail.com"
          />
          <small>{formError.email}</small>
        </label>
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit">
          {isUpdate ? 'Cập nhật' : 'Thêm sinh viên'}
        </button>

        {isUpdate && (
          <button className="btn btn-muted" type="button" onClick={resetForm}>
            Hủy
          </button>
        )}
      </div>
    </form>
  )
}


