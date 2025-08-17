import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({
        id: new Date().toISOString(),
        text: action.payload,
        status: false,
      });
    },
    removeTodo: (state, action) => {
      return state.filter((todo) => todo.id !== action.payload);
    },
    updateStatus: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) {
        todo.status = !todo.status;
      }
    },
  },
});

export const { addTodo, removeTodo, updateStatus } = todoSlice.actions;

export default todoSlice.reducer;
