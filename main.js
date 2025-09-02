function playGame() {

  let words = ["apple", "banana", "computer", "game", "javascript", "book", "school", "flower", "river", "music"];
  let randomWord = words[Math.floor(Math.random() * words.length)];

  let hiddenWord = Array(randomWord.length).fill("_");

  let lives = 5;
  let guessedLetters = []; 

  while (lives > 0 && hiddenWord.includes("_")) {
    let guess = prompt(
      `Word: ${hiddenWord.join(" ")}\nLives left: ${lives}\nGuessed letters: ${guessedLetters.join(", ")}\nEnter a letter:`
    );

    if (!guess) {
      alert("Game stopped.");
      return;
    }

    guess = guess.toLowerCase();

    if (guessedLetters.includes(guess)) {
      alert("You already guessed this letter! Try another one.");
      continue;
    }

    guessedLetters.push(guess);

    if (randomWord.includes(guess)) {
  
      for (let i = 0; i < randomWord.length; i++) {
        if (randomWord[i] === guess) {
          hiddenWord[i] = guess;
        }
      }
      alert(`Correct!`);
    } else {
   
      lives--;
      alert(`Wrong! Lives left: ${lives}`);
    }
  }

  if (!hiddenWord.includes("_")) {
    alert(`Congratulations! You guessed the word: ${randomWord}`);
  } else {
    alert(`You lost! The correct word was: ${randomWord}`);
  }

  if (confirm("Do you want to play again?")) {
    playGame();
  }
}

playGame();
