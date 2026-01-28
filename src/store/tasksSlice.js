import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../utils/storage";

export const fetchTasks = createAsyncThunk("tasks/fetch", async (_, { rejectWithValue }) => {
  try {
    const data = await api.fetchTasks();
    return data;
  } catch (err) {
    return rejectWithValue(err?.message || "Failed to fetch tasks");
  }
});

export const createTask = createAsyncThunk("tasks/create", async (payload, { rejectWithValue }) => {
  try {
    const data = await api.createTask(payload);
    return data;
  } catch (err) {
    return rejectWithValue(err?.message || "Create failed");
  }
});

export const updateTask = createAsyncThunk("tasks/update", async (payload, { rejectWithValue }) => {
  try {
    const id = payload._id || payload.id;
    const data = await api.updateTaskReq(id, payload);
    return data;
  } catch (err) {
    return rejectWithValue(err?.message || "Update failed");
  }
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id, { rejectWithValue }) => {
  try {
    await api.deleteTaskReq(id);
    return id;
  } catch (err) {
    return rejectWithValue(err?.message || "Delete failed");
  }
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createTask.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(updateTask.fulfilled, (state, action) => {
        state.items = state.items.map((t) => (t._id === (action.payload._id || action.payload.id) ? action.payload : t));
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default tasksSlice.reducer;
