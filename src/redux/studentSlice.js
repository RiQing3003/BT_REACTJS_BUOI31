import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [
    {
      id: '1',
      name: 'Nguyễn Văn A',
      phone: '0938111111',
      email: 'nguyenvana@gmail.com',
    },
    {
      id: '2',
      name: 'Nguyễn Văn B',
      phone: '0938223232',
      email: 'nguyenvanb@gmail.com',
    },
  ],
  editingStudent: null,
  keyword: '',
}

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    // Thêm sinh viên mới vào danh sách.
    addStudent: (state, action) => {
      state.items.push(action.payload)
    },

    // Xóa sinh viên khỏi danh sách theo mã sinh viên.
    deleteStudent: (state, action) => {
      const id = action.payload

      state.items = state.items.filter((student) => {
        return student.id !== id
      })

      if (state.editingStudent && state.editingStudent.id === id) {
        state.editingStudent = null
      }
    },

    // Lưu sinh viên đang được chọn để sửa.
    editStudent: (state, action) => {
      state.editingStudent = action.payload
    },

    // Cập nhật lại thông tin sinh viên trong danh sách.
    updateStudent: (state, action) => {
      const newStudent = action.payload

      state.items = state.items.map((student) => {
        if (student.id === newStudent.id) {
          return newStudent
        }

        return student
      })

      state.editingStudent = null
    },

    // Lưu từ khóa tìm kiếm người dùng nhập.
    setKeyword: (state, action) => {
      state.keyword = action.payload
    },
  },
})

export const { addStudent, deleteStudent, editStudent, updateStudent, setKeyword } =
  studentSlice.actions

export default studentSlice.reducer
