/* DOM ELEMENTS */
let statusInput = document.getElementById("status");
let timeInput = document.getElementById("time");
let songInput = document.getElementById("song");
let list = document.getElementById("list");

let alarm = document.getElementById("alarmSound");
let popup = document.getElementById("popup");
let popupText = document.getElementById("popupText");

/* DATA */
let statuses = [];
let activeIndex = null;

/* SAVE */
function saveStatus() {
  let text = statusInput.value;
  let time = timeInput.value;
  let songFile = songInput.files[0];

  if (!text || !time || !songFile) {
    alert("Please fill all fields");
    return;
  }

  statuses.push({
    text: text,
    time: time,
    song: URL.createObjectURL(songFile),
    triggered: false
  });

  showStatus();

  statusInput.value = "";
  timeInput.value = "";
  songInput.value = "";
}

/* SHOW */
function showStatus() {
  list.innerHTML = "";

  statuses.forEach((s, i) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${s.text} - ${s.time}
      <button class="btn" onclick="deleteStatus(${i})">Delete</button>
    `;
    list.appendChild(li);
  });
}

/* DELETE */
function deleteStatus(i) {
  statuses.splice(i, 1);
  showStatus();
}

/* CHECK TIME */
setInterval(() => {
  let now = new Date();

  statuses.forEach((s, i) => {
    if (!s.triggered && new Date(s.time) <= now) {
      s.triggered = true;
      activeIndex = i;

      alarm.src = s.song;
      alarm.loop = true;
      alarm.play();

      popupText.textContent = "⏰ Time to post: " + s.text;
      popup.style.display = "flex";
    }
  });
}, 1000);


/* STOP */
function stopAlarm() {
  alarm.pause();
  alarm.currentTime = 0;
  popup.style.display = "none";

  if (activeIndex !== null) {
    statuses.splice(activeIndex, 1);
    showStatus();
    activeIndex = null;
  }
}
