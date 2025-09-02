/**
 * main function calls the other functions to create the game
 */
async function main(){
  let choice = await getChoice(); //gets the players choice
  let enemy = Math.floor(Math.random() * 3) + 1; //gets the enemy's choice
  let weapon = convertChoice(choice); //converts their choice into a weapon
  let enemyWeapon = convertChoice(enemy);
  let winner = decideWInner(weapon, enemyWeapon); //decides who the winner is
  displayChoices(weapon, enemyWeapon);//displays their choices
  displayWinner(winner); //displays the winner

}

/**
 * function getChoice gets the user's choice, either 1,2 or 3
 * @returns the user's choice
 */
function getChoice(){
  const readline = require('node:readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  
   return new Promise((resolve) => {
    console.log("Welcome to Rock-Paper-Scissors\n[1] Rock\n[2] Paper\n[3] Scissor");
    rl.question("What's your choice? ", (choice) => {
      rl.close();
      resolve(choice);
    });
  });
}

/**
 * function convertChoice converts the user or the enemy's choice into a weapon (ie. from 1 to rock)
 * @param {*} choice the choice of the user or the enemy
 * @returns the converted choice of the user or the enemy
 */
function convertChoice(choice){
  if(choice == "1"){
    return "rock";
  } else if(choice == "2"){
    return "paper"
  } else{
    return "scissor"
  }
}

/**
 * function decideWinner determines who the winner is
 * @param {*} weapon weapon of the user (ie. rock)
 * @param {*} enemyWeapon weapon of the enemy (ie. scissor)
 * @returns returns 1 if it's a tie, returns 2 if the user wins else returns 3 if the enemy wins
 */
function decideWInner(weapon, enemyWeapon){
  if ((weapon == "rock" && enemyWeapon == "rock") || (weapon == "paper" && enemyWeapon == "paper") || (weapon == "scissor" && enemyWeapon == "scissor")){
    return 1;
  } else if((weapon == "rock" && enemyWeapon == "scissor") || (weapon == "paper" && enemyWeapon == "rock") || (weapon == "scissor" && enemyWeapon == "paper")){
    return 2;
  } else{
    return 3;
  }
}

/**
 * function displayChoices displays the choices of the user and the enemy
 * @param {*} weapon weapon of the user (ie. rock)
 * @param {*} enemyWeapon weapon of the enemy (ie. scissor)
 */
function displayChoices(weapon, enemyWeapon){
  console.log("Player chose " + weapon); 
  console.log("Enemy chose " + enemyWeapon); 
}

/**
 * function displayWinner displays who the winner of the game is
 * @param {*} winner - the winner of the game
 */
function displayWinner(winner){
  if(winner == 1){
    console.log("It's a tie");
  } else if (winner == 2){
    console.log("Player wins");
  } else{
    console.log("You lose");
  }
}

main();