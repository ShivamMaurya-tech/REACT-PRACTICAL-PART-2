// // import { createStore, applyMiddleware } from "redux";
// // import { composeWithDevTools } from "@redux-devtools/extension";
// // import { thunk } from "redux-thunk";
// import { configureStore } from "@reduxjs/toolkit";
// // 1. Action Types (Must be strings)
// const addTask = "task/add";
// const deleteTask = "task/delete";
// const FetchTask = "task/fetch";

// // 2. Initial State
// const initialState = {
//   task: [],
//   isLoading: false,
// };

// // 3. Reducer Function ,(OLD METHOD)
// const taskReducer = (state = initialState, action) => {
//   switch (action.type) {
//     case addTask:
//       return {
//         ...state, //dublicate data store using spread operator
//         task: [...state.task, action.payload],
//       };
//     case deleteTask: {
//       const updatedtask = state.task.filter(
//         (curelement, index) => index !== action.payload,
//       );

//       return {
//         ...state, //dublicate data store using spread operator
//         task: updatedtask,
//       };
//     }

//     case FetchTask:
//       return {
//         ...state,
//         task: [...state.task, ...action.payload],
//       };

//     default:
//       return state;
//   }
// };

// // NEW METHOD USING CONFIGURESTORE METHOD OF REACTTOOLKIT
// export const store = configureStore({
//   reducer: {
//     taskReducer,
//   },
// });

// // console.log(taskreducer);

// // Action creator. for adding task
// export const addingContent = (data) => {
//   return {
//     type: addTask,
//     payload: data,
//   };
// };

// //Action creator for deleting task
// export const Deletingtask = (id) => {
//   return {
//     type: deleteTask,
//     payload: id,
//   };
// };

// // creating Redux Store
// // export const store = createStore(
// //   taskReducer,
// //   composeWithDevTools(applyMiddleware(thunk)),
// // );
// // console.log(store);

// console.log("initialState", store.getState());

// // add data into state.
// store.dispatch(addingContent("hello bhaiLog data add ho chuka hai"));
// store.dispatch(addingContent("hello bhaiLog data delete ho chuka hai"));
// store.dispatch(addingContent("hello bhaiLog"));
// console.log("updatedtask", store.getState());

// //Delete Data from the state.
// store.dispatch(Deletingtask(1));
// console.log("deletedTask", store.getState());

// //dispatch====>It is function which sends an action to redux.
// //getState===>//getState is function which returns current state.
// //payload ====> aading content inside the array or itself or symbolises itself as i ("ID").

// //Action creator is function which creates action .

// export const fetchtask = () => {
//   return async (dispatch) => {
//     try {
//       const res = await fetch(
//         "https://jsonplaceholder.typicode.com/todos?_limit=3",
//       );
//       const task = await res.json();
//       console.log(task);
//       dispatch({
//         type: FetchTask,
//         payload: task.map((curelement) => curelement.title),
//       });
//     } catch (error) {
//       console.log(error);
//     }
//   };
// };
