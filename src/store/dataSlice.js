import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch data initially
export const fetchData = createAsyncThunk("data/fetchData", async () => {
    const response = await fetch("http://localhost:5000/data");
    return response.json();
});

const dataSlice = createSlice({
    name: "data",
    initialState: { data: [], status: "idle" },
    reducers: {
        updateData: (state, action) => {
            state.data = action.payload; // WebSocket updates
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchData.pending, (state) => { state.status = "loading"; })
            .addCase(fetchData.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.data = action.payload;
            })
            .addCase(fetchData.rejected, (state) => { state.status = "failed"; });
    },
});

export const { updateData } = dataSlice.actions;
export default dataSlice.reducer;
