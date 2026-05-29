//wait for the DOM content to be loaded using DOMContentLoaded event
document.addEventListener("DOMContentLoaded", function () {
  //select elements using document.getElementById().
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  //function that generates a random color useing hexadecimal.
  function getRandomColor() {
    const characters = "#0123456789abcdef";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      const randomColor = Math.floor(Math.random() * 16);
      color += characters[randomColor];
    }
    return color;
  }

  //btn click event listener that changes bakground color
  changeColorBtn.addEventListener("click", function () {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });
});
