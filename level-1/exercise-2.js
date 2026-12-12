const prompt = require("prompt-sync")();

function calculateKDA(kills, deaths, assists) {
    if (deaths === 0) {
        if (kills > 0 || assists > 0) {
            return "Perfect KDA";
        }
        return "AFK Player";
    }

    return ((kills + assists) / deaths).toFixed(2);
}

function keyWordChecker(keyword) {
    if (keyword === "y" || keyword === "yes") {
        loop();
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

    console.log("Do you wish to continue?");
    let inputKeyword = prompt("Y/N").trim().toLowerCase();

    keyWordChecker(inputKeyword);
}


loop();