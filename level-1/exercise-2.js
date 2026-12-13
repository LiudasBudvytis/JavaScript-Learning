const prompt = require("prompt-sync")();

function calculateKDA(kills, deaths, assists) {
    if (deaths === 0) {
        if (kills > 0 || assists > 0) {
            return "Perfect KDA";
        }
        return "AFK Player";
    }

    let result = (kills + assists) / deaths;

    return Number(result.toFixed(2));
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

function getValidStat(label) {
    while (true) {
        const raw = prompt(label).trim();
        const num = Number(raw);

        if (raw !== "" && !Number.isNaN(num) && num > -1) {
            if (num < 0) {
                console.log("This is the day that the Lord has made; we will rejoice and be glad in it.");
                return 0;
            }
            if ((label === "Enter kills score:" || label === "Enter assists score:") && num === Infinity) {
                console.log("Faker is calling...");
                return 0;
            }
            if (label === "Enter deaths score:" && num === Infinity) {
                console.log("L9 is calling...");
                return 0;
            }
            return Math.floor(num);
        }

        console.log("Invalid number. Enter number which is positive or 0");
    }
}

function loop() {
    const inputKills = getValidStat("Enter kills score:");
    const inputDeaths = getValidStat("Enter deaths score:");
    const inputAssists = getValidStat("Enter assists score:");

    let functionResult = calculateKDA(inputKills, inputDeaths, inputAssists);
    console.log(functionResult);

    keyWordChecker();
}

loop();