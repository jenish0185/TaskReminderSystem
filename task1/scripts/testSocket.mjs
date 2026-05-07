import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("connect", () => {
    console.log("Connected to server:", socket.id);
    console.log("Waiting for reminders...");
});

socket.on("task-reminder", (data) => {
    console.log("---------------------------");
    console.log("REMINDER RECEIVED:");
    console.log(`Task: ${data.title}`);
    console.log(`Description: ${data.description}`);
    console.log(`Due: ${data.duedate}`);
    console.log(`Message: ${data.message}`);
    console.log("---------------------------");
});

socket.on("disconnect", () => {
    console.log("Disconnected from server");
});