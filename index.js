
// array to store data input 
const workoutSelection = []; 


// Function to add the exercises and responde to the user,by using innerhtml to change the result input into a string.
function logWorkout(exercise) {
    workoutSelection.push(exercise);

    const enoughWorkout = workoutSelection.length >= 2;

    
     document.getElementById("result").innerText = "You completed: " + workoutSelection.join(", ");
}




//Used for loop to add event listener to the exercise button.
const buttons = document.querySelectorAll(".exercise");
for (let i = 0; i < buttons.length; i++) { 
    buttons[i].addEventListener("click", function () {
    
  logWorkout (this.innerText);
});

}

// used event listner to submit the input in order to respond to the user with an alert using the if/else statement.

document.getElementById("submit").onclick = function(){
    if (workoutSelection.length >= 2) {
        alert ("Well done, you have completed your workout for today!");
     } else {
        alert ("You are doing well, keeping pushing to 2 exercises!");
     }

    show
}

