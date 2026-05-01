import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:8000';

export const logInteraction = createAsyncThunk(
  'interactions/log',
  async (data) => {
    const res = await axios.post(`${API}/interactions/log`, data);
    return res.data;
  }
);

export const fetchInteractions = createAsyncThunk(
  'interactions/fetchAll',
  async () => {
    const res = await axios.get(`${API}/interactions`);
    return res.data;
  }
);

export const sendChatMessage = createAsyncThunk(
  'interactions/chat',
  async (message) => {
    const res = await axios.post(`${API}/interactions/chat`, { message });
    return res.data;
  }
);

const interactionSlice = createSlice({
  name: 'interactions',
  initialState: {
    list: [],
    loading: false,
    error: null,
    chatMessages: [],
    lastLogged: null,
  },
  reducers: {
    addChatMessage: (state, action) => {
      state.chatMessages.push(action.payload);
    },
    clearChat: (state) => {
      state.chatMessages = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logInteraction.pending, (state) => { state.loading = true; })
      .addCase(logInteraction.fulfilled, (state, action) => {
        state.loading = false;
        state.lastLogged = action.payload;
        state.list.unshift(action.payload);
      })
      .addCase(logInteraction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.chatMessages.push({ role: 'assistant', content: action.payload.reply });
      });
  },
});

export const { addChatMessage, clearChat } = interactionSlice.actions;
export default interactionSlice.reducer;