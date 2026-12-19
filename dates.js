const shiftIn = {
    morning: "6:00 AM",
    day: "10:00 AM",
    afternoon: "2:00 PM",
    night: "10:00 PM"
};

const shiftOut = {
    morning: "3:00 PM",
    day: "7:00 PM",
    afternoon: "11:00 PM",
    night: "6:00 AM"
};

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

function formatHour(hour) {
    if (hour === 0) return 12;
    if (hour > 12) return hour - 12;
    return hour;
}

function getToday() {
    const date = new Date();
    const month = months[date.getMonth()];
    return `${month} ${date.getDate()}, ${date.getFullYear()}`;
}

function getNow() {
    const date = new Date();
    const rawHour = date.getHours();
    const hour = formatHour(rawHour);
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const period = rawHour < 12 ? "AM" : "PM";
    
    return `${hour}:${minutes} ${period}`;
}

// Export everything at the bottom using CommonJS
module.exports = {
    shiftIn,
    shiftOut,
    getToday,
    getNow
};
