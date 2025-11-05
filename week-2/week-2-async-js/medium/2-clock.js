setInterval(() => {
    console.log(
        new Date().toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour12: true,
        }),
    );
}, 1000);
