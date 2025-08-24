import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch jobs initially
export const fetchJobs = createAsyncThunk("job/fetchJobs", async () => {
    const response = await fetch("http://localhost:5000/jobs");
    return response.json();
});

const jobSlice = createSlice({
    name: "job",
    initialState: { jobs: [], status: "idle" },
    reducers: {
        updateJobs: (state, action) => {
            state.jobs = action.payload; // WebSocket updates
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchJobs.pending, (state) => { state.status = "loading"; })
            .addCase(fetchJobs.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.jobs = action.payload;
            })
            .addCase(fetchJobs.rejected, (state) => { state.status = "failed"; });
    },
});

export const { updateJobs } = jobSlice.actions;
export default jobSlice.reducer;
