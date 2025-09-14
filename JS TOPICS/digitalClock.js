// function updateClock(){

//     const now = new Date();
//     let hours = String(now.getHours()).padStart(2, '0');
//     // Convert to 12-hour format
//     const meriadian = hours > 12 ? "PM" : "AM";
//     hours= hours % 12 || 12; // Convert to 12-hour format, treating 0 as 12
//     const minutes = String(now.getMinutes()).padStart(2, '0');
//     const seconds = String(now.getSeconds()).padStart(2, '0');
//     const timeString = `${hours}:${minutes}:${seconds} ${meriadian}`;
//     document.getElementById('clock').textContent = timeString;

//     //date
//     const day = now.getDay();
//     const date = now.getDate();
//     const month = now.getMonth();
//     const year = now.getFullYear();
//     const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
//     const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
//     const dateString = `${days[day]} | ${months[month]} ${date} | ${year}`;
//     document.getElementById('date').textContent = dateString;

// }

// updateClock();
// setInterval(updateClock, 1000);