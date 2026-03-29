const emojiContainer = document.getElementById("emoji-container");
const search = document.getElementById("search");

let emojiList = [];

// fetch emoji data
fetch("https://akhil-06.github.io/emoji_project/emojiList.js")
    .then(res => res.json())
    .then(data => {
        emojiList = data;
        displayEmojis(emojiList);
    });

// display emojis
function displayEmojis(list) {
    emojiContainer.innerHTML = "";

    list.forEach(emoji => {
        const div = document.createElement("div");
        div.classList.add("emoji-card");

        div.innerHTML = `
            <div class="emoji">${emoji.emoji}</div>
            <div class="name">${emoji.aliases[0]}</div>
        `;

        // copy emoji on click (creativity)
        div.addEventListener("click", () => {
            navigator.clipboard.writeText(emoji.emoji);
            alert("Emoji copied: " + emoji.emoji);
        });

        emojiContainer.appendChild(div);
    });
}

// search filter
search.addEventListener("keyup", () => {
    const value = search.value.toLowerCase();

    const filtered = emojiList.filter(e =>
        e.description.toLowerCase().includes(value) ||
        e.aliases.join(" ").toLowerCase().includes(value) ||
        e.tags.join(" ").toLowerCase().includes(value)
    );

    displayEmojis(filtered);
});