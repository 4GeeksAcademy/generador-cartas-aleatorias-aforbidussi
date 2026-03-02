import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here

  let cardNumber = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
  let suit = ["♦", "♠", "♥", "♣"];

  let rCardNumber = Math.floor(Math.random() * cardNumber.length);
  let rSuitNumber = Math.floor(Math.random() * suit.length);
  let finalSuit = suit[rSuitNumber];

  let cardElement = document.querySelector(".card");
  let numberElement = document.querySelector(".number");
  let topSuitElement = document.querySelector(".topSuit")
  let bottomSuitElement = document.querySelector(".bottomSuit")

  numberElement.innerHTML = cardNumber[rCardNumber];
  topSuitElement.innerHTML = finalSuit;
  bottomSuitElement.innerHTML = finalSuit;

  if (finalSuit === "♦" || finalSuit === "♥")  {
    cardElement.className = "card heart";
  } else {
    cardElement.className = "card spade";
  }

};
