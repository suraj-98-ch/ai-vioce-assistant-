// ===== GLOBAL STATE =====
let assistantState = "idle";

// expose globally
window.setAssistantState = function (state) {
    assistantState = state;
};


// ===== CANVAS + ANIMATION =====
document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("canvasOne");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let sphereRad = 140;
    let turnSpeed = 0.02;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // ===== STATE EFFECTS =====
        switch (assistantState) {
            case "listening":
                sphereRad = 180;
                turnSpeed = 0.05;
                break;

            case "thinking":
                sphereRad = 140;
                turnSpeed = 0.1;
                break;

            case "speaking":
                sphereRad = 160;
                turnSpeed = 0.06;
                break;

            default:
                sphereRad = 140;
                turnSpeed = 0.02;
        }

        // ===== DRAW =====
        const x = canvas.width / 2;
        const y = canvas.height / 2;

        ctx.beginPath();
        ctx.arc(x, y, sphereRad, 0, Math.PI * 2);
        ctx.strokeStyle = "#00aaff";
        ctx.lineWidth = 2;
        ctx.stroke();

        requestAnimationFrame(animate);
    }

    animate();
});