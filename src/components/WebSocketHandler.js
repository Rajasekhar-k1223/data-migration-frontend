import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateData } from "../store/dataSlice";
import { updateJobs } from "../store/jobSlice";
import { io } from "socket.io-client";

const WebSocketHandler = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const socket = io("http://localhost:5000"); // Backend WebSocket URL

        socket.on("data_update", (newData) => {
            dispatch(updateData(newData)); // Update data in Redux
        });

        socket.on("job_update", (newJobs) => {
            dispatch(updateJobs(newJobs)); // Update jobs in Redux
        });

        return () => {
            socket.disconnect();
        };
    }, [dispatch]);

    return null; // No UI, just handling WebSocket updates
};

export default WebSocketHandler;
