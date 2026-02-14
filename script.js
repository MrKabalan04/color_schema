const form = document.getElementById("get-colors");
const colorInput = document.getElementById("color-input");
const modeSelect = document.getElementById("mode");
const colorsContainer = document.getElementById("colors-container");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const hex = colorInput.value.slice(1); // remove #
  const mode = modeSelect.value;

  fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}&count=5`)
    .then(res => res.json())
    .then(data => {
      colorsContainer.innerHTML = ""; // clear previous colors

      data.colors.forEach(color => {
        const div = document.createElement("div");
        div.classList.add("color-box");
        div.style.backgroundColor = color.hex.value;

        const hexSpan = document.createElement("span");
        hexSpan.textContent = color.hex.value;
        div.appendChild(hexSpan);

        // Add click event to copy HEX
        div.addEventListener("click", () => {
          // Fallback method for copy
          const textToCopy = color.hex.value;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy)
              .then(() => showCopied(div, hexSpan))
              .catch(() => fallbackCopy(textToCopy, div, hexSpan));
          } else {
            fallbackCopy(textToCopy, div, hexSpan);
          }
        });

        colorsContainer.appendChild(div);
      });
    })
    .catch(err => console.error(err));
});

// Fallback copy using textarea
function fallbackCopy(text, div, span) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showCopied(div, span);
  } catch (err) {
    console.error('Fallback: Unable to copy', err);
  }
  document.body.removeChild(textarea);
}

// Show temporary "Copied!" message
function showCopied(div, span) {
  const original = span.textContent;
  span.textContent = "Copied!";
  setTimeout(() => {
    span.textContent = original;
  }, 1000);
}
