console.log("Hello World!");

const pet = {
    name: "",
    fullness: 50,
    happy: 50,
    energy: 50,
    friendship: 0,
    feedCount: 0,
    playCount: 0,
    sleepCount: 0
};

const MAX_STATUS = 100;
const MAX_STATUS_FRIEND = 100;
const MIN_STATUS = 0;

const FEED_AMOUNT = 20;
const HAPPY_AMOUNT = 20;
const PLAY_ENERGY_COST = 10;
const PLAY_FULLNESS_COST = 10;
const SLEEP_ENERGY_AMOUNT = 30;

const FEED_FRIENDSHIP_AMOUNT = 3;
const PLAY_FRIENDSHIP_AMOUNT = 5;
const SLEEP_FRIENDSHIP_AMOUNT = 2;

const nameInputElement = document.getElementById("nameInput");
const petNameElement = document.getElementById("petName");
const nameButton = document.getElementById("nameButton");

const fullnessElement = document.getElementById("fullness");
const happyElement = document.getElementById("happy");
const energyElement = document.getElementById("energy");

const friendshipLevelElement = document.getElementById("friendshipLevel");
const friendshipElement = document.getElementById("friendship");

const feedCountElement = document.getElementById("feedCount");
const playCountElement = document.getElementById("playCount");
const sleepCountElement = document.getElementById("sleepCount");
const totalCareCountElement = document.getElementById("totalCareCount");

const messageElement = document.getElementById("message");

const feedButton = document.getElementById("feedButton");
const playButton = document.getElementById("playButton");
const sleepButton = document.getElementById("sleepButton");

const petImageElement = document.getElementById("petImage");

const normalMessages = [
    "ちわっす、人間！",
    "今日は何かあるの？",
    "ボクのお世話をありがと～☆",
    "ボクはね～お前たち人間のことが気になるのサ",
    "もっと可愛いボクのことを可愛がれよっ！"
];

const hungryMessages = [
    "人間！ボクに飯をよこせっ！！！",
    "おい！！お腹が空いたぞ！！！",
    "何か食べたいなぁ～ ﾁﾗｯ",
    "お前はボクが飢え死にしてもいいと思ってんのか！？",
    "ホラ、ボクのお口にうんまいものを・・・"
]

const sleepyMessages = [
    "眠い。早くボクのことを寝かせろ。",
    "睡眠を取らないとな、何もやる気が出ないんだよ",
    "ボクは睡眠を必要とする生命体なんだ。",
    "頭が痛い。うん、これは眠っていないからだ。",
    "ボクのこと寝かせないと、ボクもお前が寝るのを許可しないからな。"
]

const happyMessages = [
    "んふふ～お前、世話役として結構いいじゃん",
    "人間がこんなにもボクのことを喜ばせれるなんてな",
    "これからもボクのお世話の為に生き続けるんだな",
    "なんだか生きててとっても楽しいぞ！！",
    "見ろ！！ボクの笑顔、とっても可愛いだろ？"
]

const messages = {
    normal: normalMessages,
    hungry: hungryMessages,
    sleepy: sleepyMessages,
    happy: happyMessages
};

const dialogueMessages = {
    "であったばかり": messages,

    "マブ❤": {
        normal: [
            "お前が来るの、待ってたんだぞ！",
            "今日もボクと一緒に遊んでくれるのか？"
        ],

        hungry: [
            "なぁ、一緒にご飯食べようぜ！"
        ],

        sleepy: [
            "・・・寝るまでそばにいてくれよな。"
        ],

        happy: [
            "お前と出会えて嬉しいぞ！"
        ]
    }
};

const SLEEPY = 20;
const HUNGRY = 20;
const HAPPY = 80;

const LIFE_INTERVAL = 5000;
const FULLNESS_DECAY = 5;
const HAPPY_DECAY = 2;
const ENERGY_DECAY = 3;

const SAVE_KEY = "petSaveData";

const NAME_MAX = 10;

let talkTimerId = null;

function feed()
{
    if (pet.fullness === MAX_STATUS)
    {
        updateMessage("お腹パンパンだ！食わせるなッ！");
        return;
    }

    pet.fullness = Math.min(MAX_STATUS, pet.fullness+FEED_AMOUNT);
    increaseFriendship(FEED_FRIENDSHIP_AMOUNT);
    pet.feedCount++;
    updateStatus();
    updateMessage("おいし～！");
}

function play()
{
    if (pet.energy < PLAY_ENERGY_COST)
    {
        updateMessage("疲れてるんだけど！");
        return;
    }
    if (pet.fullness < PLAY_FULLNESS_COST)
    {
        updateMessage("お腹が空いたよっ！");
        return;
    }
    pet.happy = Math.min(MAX_STATUS, pet.happy+HAPPY_AMOUNT);
    pet.energy = Math.max(MIN_STATUS,pet.energy-PLAY_ENERGY_COST);
    pet.fullness = Math.max(MIN_STATUS,pet.fullness-PLAY_FULLNESS_COST);
    increaseFriendship(PLAY_FRIENDSHIP_AMOUNT);
    pet.playCount++;
    updateStatus();
    updateMessage("たのし～！");
}

function sleep()
{
    if (pet.energy === MAX_STATUS)
    {
        updateMessage("まだ眠くないぞ！");
        return;
    }
    pet.energy = Math.min(MAX_STATUS, pet.energy+SLEEP_ENERGY_AMOUNT);
    increaseFriendship(SLEEP_FRIENDSHIP_AMOUNT);
    pet.sleepCount++;
    updateStatus();
    updateMessage("すやすや・・・");
}

function showStatus()
{
    console.log("おなか:" + pet.fullness );
    console.log("ごきげん:" + pet.happy );
    console.log("げんき:" + pet.energy );
}

function updateStatus()
{
    fullnessElement.textContent = "おなか：" + pet.fullness;
    happyElement.textContent = "ごきげん：" + pet.happy;
    energyElement.textContent = "げんき：" + pet.energy;
    friendshipElement.textContent = "なかよし：" + pet.friendship;

    feedCountElement.textContent = "ごはん：" + pet.feedCount;
    playCountElement.textContent = "あそぶ：" + pet.playCount;
    sleepCountElement.textContent = "ねる：" + pet.sleepCount;
    totalCareCountElement.textContent = "ごうけい：" + getTotalCareCount();

    friendshipLevelElement.textContent = "カンケイ：" + getFriendshipLevel();

    savePet();
    updateExpression();
}

function updateMessage(message)
{
    messageElement.textContent = message;

    scheduleTalk();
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
    pet.friendship = Number.isFinite(petData.friendship) ? petData.friendship : 0;

    pet.feedCount = Number.isFinite(petData.feedCount) ? petData.feedCount : 0;
    pet.playCount = Number.isFinite(petData.playCount) ? petData.playCount : 0;
    pet.sleepCount = Number.isFinite(petData.sleepCount) ? petData.sleepCount : 0;
}

function setPetName()
{
    const name = nameInputElement.value.trim();

    if(name.length === 0)
    {
        updateMessage("おなまえをにゅうりょくしてネ！");
        return;
    }

    if(name.length > NAME_MAX)
    {
        updateMessage("おなまえをもうすこしみじかくしてネ！");
        return;
    }

    pet.name = name;

    savePet();
    updatePetName();
    updateMessage(pet.name + "！ お～！ネーミングセンスあるねぇ～！");
}

function updatePetName()
{
    if(pet.name === "")
    {
        petNameElement.textContent = "ななしくん";
        return;
    }

    petNameElement.textContent = pet.name; 
}

function getRandomMessage(messages)
{
    const length = messages.length;

    const value = Math.random();
    console.log(value);

    const index = Math.floor(value * length);

    return messages[index];
}
function talk()
{
    const message = getPetMessage();

    updateMessage(message);
}

function scheduleTalk()
{
    clearTimeout(talkTimerId);

    const seconds = Math.floor(Math.random() * 11) + 10;

    talkTimerId = setTimeout(talk,seconds * 1000);
}

function increaseFriendship(amount)
{
    pet.friendship = Math.min(MAX_STATUS_FRIEND,pet.friendship + amount);
}

function getTotalCareCount()
{
    return pet.feedCount + pet.playCount + pet.sleepCount;
}

function getFriendshipLevel()
{
    if (pet.friendship >= 80)
    {
        return "マブ❤";
    }
    else if (pet.friendship >= 60)
    {
        return "なかよし♪";
    }
    else if (pet.friendship >= 40)
    {
        return "おともだち";
    }
    else if (pet.friendship >= 20)
    {
        return "かおみしり";
    }
    else
    {
        return "であったばかり";
    }
}

function getPetMessage()
{
    const expression = getExpression();
    const level = getFriendshipLevel();

    const kankei = dialogueMessages[level] ?? messages;
    const naibu = kankei[expression];

    return getRandomMessage(naibu);
}

feedButton.addEventListener("click",feed);
playButton.addEventListener("click",play);
sleepButton.addEventListener("click",sleep);

nameButton.addEventListener("click",setPetName);

loadPet();
updatePetName();
updateStatus();

const timerId = setInterval(updateLife,LIFE_INTERVAL);

updateMessage(getPetMessage());

console.log(getFriendshipLevel());
