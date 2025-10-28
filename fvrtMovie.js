console.log('Favorite Movie Guessing Game:');
const fvrtMovie = 'Kantara';
let guess = prompt('Guess our favorite movie:');
while ((guess != fvrtMovie) && (guess != 'quit')) {
    guess = prompt('Wrong guess.plase try again');
}
if (guess == fvrtMovie) {
    console.log('Congratulation!!');
}