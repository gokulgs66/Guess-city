const city = [
        "Chennai",
        "Trichy",
        "Madurai",
        "Coimbatore",
        "Karur",
        "Ooty",
      ];

      let ans = document.getElementById("result");
      let inp = document.getElementById("box");
      let score = document.getElementById("score");
      let highscore = 10;

      inp.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          show();
        }
      });

      function show() {
        let cityname = city[Math.floor(Math.random() * city.length)];
        let eneteredcity = inp.value;
        

        if (!city.includes(eneteredcity)) {
          ans.textContent = "please enter valid city";
          ans.value = "";
          return;
        }
        if (highscore <= 1) {
          alert("Game eneded 🥺");
          location.reload();
        }

        if (eneteredcity == cityname) {
          alert(`You Won your 😂🔥 score is ${highscore}`);
          ans.textContent = `🥺🎃 😂🔥🥰😊 ️you correct... ans is ${cityname} `;

          inp.value = "";
          // Phase 1: Show "You Won" for 5 seconds
          setTimeout(() => {
            let countdown = 5;
            ans.textContent = `Page will reload in ${countdown} seconds...`;

            // Phase 2: Start countdown
            let timer = setInterval(() => {
              countdown--;
              ans.textContent = `Page will reload in ${countdown} seconds...`;

              if (countdown <= 0) {
                clearInterval(timer);
                location.reload(); // refresh after countdown ends
              }
            }, 1000);
          }, 5000); // wait 5 sec before showing reload message
        } else {
          highscore--;
          score.textContent = "Score : " + highscore;
          ans.textContent = `you wrong.... ans is ${cityname}`;
          inp.value = "";
        }
      }