// //! ===========================>>>>>>>>>>>>>>>>>>>>>> USING REDUX SLICE

import { configureStore, createSlice } from "@reduxjs/toolkit";

// 1. Initial State
const initialState = {
  task: [],
  isLoading: false,
};

// 2. Create Slice
const taskSlice = createSlice({
  name: "task",

  initialState,

  reducers: {
    addTask(state, action) {
      state.task.push(action.payload);
    },

    deleteTask(state, action) {
      state.task = state.task.filter((curelement, index) => {
        return index !== action.payload;
      });
    },

    fetchTask(state, action) {
      state.task = action.payload;
    },
  },
});

// 3. Get Actions from Slice
export const { addTask, deleteTask, fetchTask } = taskSlice.actions;

// 4. Configure Store
export const store = configureStore({
  reducer: {
    taskReducer: taskSlice.reducer,
  },
});

console.log("Initial State:", store.getState());

// =================================================
// ADD DATA
// =================================================

store.dispatch(addTask("hello bhaiLog data add ho chuka hai"));

store.dispatch(addTask("hello bhaiLog data delete ho chuka hai"));

store.dispatch(addTask("hello bhaiLog"));

console.log("Updated Task:", store.getState());

// =================================================
// DELETE DATA
// =================================================

store.dispatch(deleteTask(1));

console.log("Deleted Task:", store.getState());

// =================================================
// ASYNC THUNK
// =================================================

export const fetchtask = () => {
  return async (dispatch) => {
    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=3",
      );

      const task = await res.json();

      console.log("API Data:", task);

      dispatch(fetchTask(task.map((curelement) => curelement.title)));
    } catch (error) {
      console.log("Error:", error);
    }
  };
};
