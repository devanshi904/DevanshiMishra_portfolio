const text = "Hello My name is   Devanshi Mishra";
let index = 0;
let isDeleting = false;

function typeEffect() {
  const element = document.getElementById("text");

  if (!isDeleting) {
    element.innerHTML = text.substring(0, index++);
    if (index > text.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    element.innerHTML = text.substring(0, index--);
    if (index < 0) {
      isDeleting = false;
    }
  }

  setTimeout(typeEffect, isDeleting ? 100 : 150);
}

typeEffect();




let text2 = `
#include <stdio.h>

int main() {
    printf("About Us\\n");
    printf("Name: Devanshi Mishra\\n");
    printf("Profession: Web Developer\\n");
    printf("Skills: HTML, CSS, JavaScript, Python\\n");
    printf("Experience: 6 months\\n");
    return 0;
}
`;

let i = 0;
let speed = 40;

function typeEffect2() {
  if (i < text2.length) {
    document.getElementById("output").innerHTML += text2.charAt(i);
    i++;
    setTimeout(typeEffect2, speed);
  }
}

typeEffect2();






