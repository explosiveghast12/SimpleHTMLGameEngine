// ===============================
// Scene System
// ===============================

// So sad, AI generated code

// Each scene defines:
// - text
// - foreground image
// - background image (optional)
// - what scene comes next
// - optional keyboard handler
const scenes = {
    intro: {
        text: "Welcome to the test scene.",
        foreground: "TestPlaceHolder.png",
        background: "TestBG.png",
        next: "choiceScene"
    },

    choiceScene: {
        text: "Press 1 or 2 to choose.",
        foreground: "TestPlaceHolder.png",
        background: "TestBG.png",
        onKey: function (key) {
            if (key === "1") changeScene("pathA");
            if (key === "2") changeScene("pathB");
        }
    },

    pathA: {
        text: "You chose path A.",
        foreground: "TestPlaceHolder.png",
        background: "TestBG.png",
        next: "intro"
    },

    pathB: {
        text: "You chose path B.",
        foreground: "TestPlaceHolder.png",
        background: "TestBG.png",
        next: "intro"
    }
};

// ===============================
// Engine
// ===============================

let currentScene = "intro";

function changeScene(name) {
    currentScene = name;
    const scene = scenes[name];

    // Update text
    document.getElementById("textBox").textContent = scene.text;

    // Update foreground image
    document.getElementById("foreground").src = scene.foreground;

    // Update background if provided
    if (scene.background) {
        document.body.style.backgroundImage = `url('${scene.background}')`;
    }
}

// Keyboard input
document.addEventListener("keydown", (event) => {
    const scene = scenes[currentScene];
    if (scene.onKey) {
        scene.onKey(event.key);
    } else if (scene.next) {
        changeScene(scene.next);
    }
});

// Start the game
changeScene(currentScene);
