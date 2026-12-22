// Chair positions the chair cycles through (first one is the final position from Assignment 03)
const chairSpots = ["1.2 0 -2.8", "-1.2 0 -2.8", "0 0 -1.5", "0 0 -2"];
const wallColors = ["#7FA7C9", "#E9C46A", "#8AB17D", "#E5989B", "#E7DFD2"];

const chair = document.querySelector("#chair");
const walls = document.querySelectorAll("#wall-back, #wall-left, #wall-right");
const status = document.querySelector("#status");

// Remember the starting state so Reset can restore it
const initial = {
  chair: chair.getAttribute("position"),
  walls: [...walls].map(w => w.getAttribute("color"))
};

let chairIndex = 0;
let colorIndex = 0;

function moveChair() {
  chairIndex = (chairIndex + 1) % chairSpots.length;
  chair.setAttribute("animation", {
    property: "position",
    to: chairSpots[chairIndex],
    dur: 600,
    easing: "easeInOutQuad"
  });
  status.textContent = "Chair moved to: " + chairSpots[chairIndex];
}

function changeWallColor(wall) {
  colorIndex = (colorIndex + 1) % wallColors.length;
  wall.setAttribute("color", wallColors[colorIndex]);
  status.textContent = wall.id + " color: " + wallColors[colorIndex];
}

function resetRoom() {
  const p = initial.chair;
  chair.setAttribute("position", `${p.x} ${p.y} ${p.z}`);
  chair.removeAttribute("animation");
  walls.forEach((w, i) => w.setAttribute("color", initial.walls[i]));
  chairIndex = 0;
  colorIndex = 0;
  status.textContent = "Room reset.";
}

// Click on 3D objects
chair.addEventListener("click", moveChair);
walls.forEach(w => w.addEventListener("click", () => changeWallColor(w)));

// Buttons
document.querySelector("#btn-chair").addEventListener("click", moveChair);
document.querySelector("#btn-wall").addEventListener("click", () => changeWallColor(document.querySelector("#wall-back")));
document.querySelector("#btn-reset").addEventListener("click", resetRoom);
