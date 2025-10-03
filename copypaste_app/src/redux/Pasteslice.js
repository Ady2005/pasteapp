// src/redux/Pasteslice.js

import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : [],
};

export const Pasteslice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    
    addTopPastes: (state, action) => {
     
      state.pastes.push(action.payload);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success('Paste created successfully!');
    },

   // ... inside createSlice reducers
updateTopPastes: (state, action) => {
  // The entire updated paste object is the payload
  const updatedPaste = action.payload;

  // Find the index of the paste in the state that has the same ID
  const index = state.pastes.findIndex(
    // Compare the _id of each 'p' in the array with the _id from the payload
    (p) => p._id === updatedPaste._id
  );

  // If the paste was found, replace the old object with the updated one
  if (index !== -1) {
    state.pastes[index] = updatedPaste;
  }
},

    resetAllPastes: (state, action) => {
  
    },

removeFromPastes: (state, action) => {
  const idToRemove = action.payload;

  const index = state.pastes.findIndex((paste) => paste._id === idToRemove);

  if (index !== -1) {
    state.pastes.splice(index, 1);
  }
}
  },
});

export const { addTopPastes, updateTopPastes, resetAllPastes, removeFromPastes } = Pasteslice.actions;

export default Pasteslice.reducer;