const prompt = require("prompt-sync")();

function calculateKDA(kills, deaths, assists) {
    if (deaths === 0) {
        if (kills > 0 || assists > 0) {
            return "Perfect KDA";
        }
        return "AFK Player";
    }

    let result = (kills + assists) / deaths;

    return result.toFixed(2);
}

function keyWordChecker() {
    console.log("Do you wish to continue?");
    let keyword = prompt("Enter Y/N: ").trim().toLowerCase();

    if (keyword === "y" || keyword === "yes") {
        loop();
    } else if (keyword !== "n" && keyword !== "no") {
        console.log("Error. Try again.");
        keyWordChecker();
    } else {
        return;
    }
}

function loop() {
    let inputKills = Number(prompt("Enter kills score:"));
    let inputDeaths = Number(prompt("Enter deaths score:"));
    let inputAssists = Number(prompt("Enter assists score:"));

    let functionResult = calculateKDA(inputKills, inputDeaths, inputAssists);
    console.log(functionResult);

    keyWordChecker();
}

loop();