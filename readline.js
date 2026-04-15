const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log("\n===== MENU =====");
  console.log("1. Add Two Numbers");
  console.log("2. Check Age");
  console.log("3. Exit");

  rl.question("Choose option: ", (choice) => {

    if (choice === "1") {
      rl.question("First number: ", (a) => {
        rl.question("Second number: ", (b) => {
          const sum = Number(a) + Number(b);
          console.log("Sum =", sum);
          menu();
        });
      });

    } else if (choice === "2") {
      rl.question("Enter age: ", (age) => {
        if (age >= 18) {
          console.log("Allowed");
        } else {
          console.log("Not Allowed");
        }
        menu();
      });

    } else if (choice === "3") {
      console.log("Goodbye 👋");
      rl.close();

    } else {
      console.log("Invalid option");
      menu();
    }

  });
}

menu();