console.log("Hello World!");

const pet = {
    name: "",
    fullness: 50,
    happy: 50,
    energy: 50
};

const MAX_STATUS = 100;
const MIN_STATUS = 0;

const FEED_AMOUNT = 20;
const HAPPY_AMOUNT = 20;
const PLAY_ENERGY_COST = 10;
const PLAY_FULLNESS_COST = 10;
const SLEEP_ENERGY_AMOUNT = 30;

const nameInputElement = document.getElementById("nameInput");
const petNameElement = document.getElementById("petName");
const nameButton = document.getElementById("nameButton");

const fullnessElement = document.getElementById("fullness");
const happyElement = document.getElementById("happy");
const energyElement = document.getElementById("energy");

const messageElement = document.getElementById("message");

const feedButton = document.getElementById("feedButton");
const playButton = document.getElementById("playButton");
const sleepButton = document.getElementById("sleepButton");

const petImageElement = document.getElementById("petImage");

const SLEEPY = 20;
const HUNGRY = 20;
const HAPPY = 80;

const LIFE_INTERVAL = 5000;
const FULLNESS_DECAY = 5;
const HAPPY_DECAY = 2;
const ENERGY_DECAY = 3;

const SAVE_KEY = "petSaveData";

const NAME_MAX = 10;

function feed()
{
    if (pet.fullness === MAX_STATUS)
    {
        updateMessage("もうお腹いっぱいだよ！");
        return;
    }

    pet.fullness = Math.min(MAX_STATUS, pet.fullness+FEED_AMOUNT);
    updateStatus();
    updateMessage("おいしい！");
}

function play()
{
    if (pet.energy < PLAY_ENERGY_COST)
    {
        updateMessage("疲れちゃった・・・");
        return;
    }
    if (pet.fullness < PLAY_FULLNESS_COST)
    {
        updateMessage("お腹が空いて遊べないよ！");
        return;
    }
    pet.happy = Math.min(MAX_STATUS, pet.happy+HAPPY_AMOUNT);
    pet.energy = Math.max(MIN_STATUS,pet.energy-PLAY_ENERGY_COST);
    pet.fullness = Math.max(MIN_STATUS,pet.fullness-PLAY_FULLNESS_COST);
    updateStatus();
    updateMessage("たのしい！");
}

function sleep()
{
    if (pet.energy === MAX_STATUS)
    {
        updateMessage("まだ眠くないよ！");
        return;
    }
    pet.energy = Math.min(MAX_STATUS, pet.energy+SLEEP_ENERGY_AMOUNT);
    updateStatus();
    updateMessage("すやすや・・・");
}

function showStatus()
{
    console.log("満腹度:" + pet.fullness );
    console.log("ごきげん:" + pet.happy );
    console.log("体力:" + pet.energy );
}

function updateStatus()
{
    fullnessElement.textContent = "満腹度：" + pet.fullness;
    happyElement.textContent = "ごきげん：" + pet.happy;
    energyElement.textContent = "体力：" + pet.energy;

    savePet();
    updateExpression();
}

function updateMessage(message)
{
    messageElement.textContent = message;
}

function getExpression()
{
    if (pet.energy <= SLEEPY)
    {
        return "sleepy";
    }
    else if(pet.fullness <= HUNGRY)
    {
        return "hungry";
    }
    else if(pet.happy >= HAPPY)
    {
        return "happy";
    }

    return "normal";
}

function updateExpression()
{
    const expression = getExpression();

    petImageElement.src = "images/" + expression + ".svg";
}

function updateLife()
{
    pet.happy = Math.max(MIN_STATUS, pet.happy-HAPPY_DECAY);
    pet.energy = Math.max(MIN_STATUS,pet.energy-ENERGY_DECAY);
    pet.fullness = Math.max(MIN_STATUS,pet.fullness-FULLNESS_DECAY);

    updateStatus();
}

function savePet()
{
    const data = JSON.stringify(pet);
    localStorage.setItem(SAVE_KEY,data);
}

function loadPet()
{
    const data = localStorage.getItem(SAVE_KEY);

    if (data === null)
    {
        return;
    }

    const petData = JSON.parse(data);

    pet.fullness = petData.fullness;
    pet.happy = petData.happy;
    pet.energy = petData.energy;
    pet.name = petData.name ?? "";
}

function setPetName()
{
    const name = nameInputElement.value.trim();

    if(name.length === 0)
    {
        updateMessage("名前を入力してください！");
        return;
    }

    if(name.length > NAME_MAX)
    {
        updateMessage("名前をもう少し短くしてください！");
        return;
    }

    pet.name = name;

    savePet();
    updatePetName();
    updateMessage(pet.name + "！ 素敵な名前をありがとう！");
}

function updatePetName()
{
    if(pet.name === "")
    {
        petNameElement.textContent = "名無し";
        return;
    }

    petNameElement.textContent = pet.name; 
}

feedButton.addEventListener("click",feed);
playButton.addEventListener("click",play);
sleepButton.addEventListener("click",sleep);

nameButton.addEventListener("click",setPetName);

loadPet();
updatePetName();
updateStatus();

const timerId = setInterval(updateLife,LIFE_INTERVAL);
