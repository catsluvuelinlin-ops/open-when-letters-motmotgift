const letters = {
    "unopened letter": {
        title: "Open <br> On Our 7th Monthsary",
        message:
            "Hi babyy^^, I wanted to give you something special for our 7th monthsary hehe. I made these letters that you could come back to in certain situations, especially since we don't get to spend time together that often. So that no matter the distance—my love would always reach you (^///^)."
    },

    "unopened letter copy 2": {
        title: "Open When <br> You Miss Me",
        message:
            "I miss you too my loveee~  We'll be together soonn"
            + "\n\nTime passes by way slower when you're not with me. I miss you very much that every little thing reminds me of you."
            + "\n\nI know it's hard but I know the wait will be worth it. Every time you miss me, just chat me oki? There might be times I'm busy, but I'll always listen to and spend time with you (づ￣ 3￣)づ "
    },

    "unopened letter copy 3": {
        title: "Open When <br> You Need Reassurance",
        message:
            "Of course I love you babeee. I'm sorry if I've made you feel like you're not important to me. You'll always be my priority and my favorite person because of the person you are and the way you make me feel loved. People say that the grass is always greener on the other side, but the sun always shines brighter when I'm by yours. There's no such thing as a 'greener side' when I'm loved by you."
            
            + "\n\nSometimes you're the only reason why I decide to keep going. You're the light when my mind is clouded with dark thoughts. Just knowing that I still have you assures me that life can get better."
            + "\n\nTo be honest, I have no idea how I could ever deserve a sweet, caring, hardworking, strong-willed, patient, and loving partner like you. Although no description of love could ever be enough to embody what I feel for you, I hope my letters could express even just a fraction of it♡. I would never get tired of assuring you, nor loving you. You'll always be my safe space, my home, and the love of my life (. ❛ 3❛.)♡ ♡♡♡♡ ♡♡♡"
    },

    "unopened letter copy 4": {
        title: "Open When <br> You Feel Sad",
        message:
            "When everything else exhausts you, my arms are always open darling kuu. You share your happiness with me, so please don't hesitate to share your burdens when it gets too heavy for you to handle. It takes a lot of courage to open up to someone, which is why I'll always treasure the trust you have for me. I'll always be proud of you, because I can see all the effort you put into making yourself better and helping others, even when you have your own struggles too."
            + "\n\n We'll always be partners in everything, and I promise to hold onto us especially when problems arise. And if your feelings are too big for words to explain, I'm still here for you. I'll give you lots of hugs and kisses when you're back home (ʃ♡ƪ´3`)"
    },

    "unopened letter copy 5": {
        title: "Open When <br> We Have A Disagreement (1/2)",
        message:
            "We've had misunderstandings and mistakes. But in the end, we always go back to each other and fix our problem together. I admit that I'm not the best partner. I can be stubborn and tend to pull away when we argue, I sulk way too easily and too much, I've made you feel undervalued many times, and failed to make you feel loved. And the worst part is, in the future, I might still hurt you even when I don't mean to."
            + "\n\n It might be selfish to ask, but I hope you'll continue seeing good in me, and let me win you back every time, because you're the person who matters most."
            + "\n\n I used to think being alone was the safer option, because it meant that I wouldn't have to face judgement from other people. I thought that I'd never meet someone who was willing to see through me and accept me for all that I am—until you came and proved me wrong. You've lowered all my defenses and made me realize that I don't always have to strong. With you, I could be weak and still be loved."
    },

    "unopened letter copy 6": {
        title: "Open When <br> We Have a Disagreement (2/2)",
        message:
             "I want to be the same person you are to me. I want to comfort you when you cry, to be a witness to your hard work, and to cheer you on when you win. I want to be with you for the rest of my life, and if there is someplace beyond that."
            + "\n\n A mere argument would never make me love you less. Each time we argue and make up, my love for you grows—because you show me that I'm someone worth fighting for."
            + "\n\n I'll forever keep the promise I made husbunn. I'll stay by your side, no matter what happens. We stay and fix it together( ￣ 3￣)♡"
    },
    
    "unopened letter copy 7": {
        title: "Open When <br> We Reach Another Monthsary",
        message:
             "Another month spent loving and being loved by you has passed, and I'm sure that I'll spend the rest of my life falling deeper in love with you over and over again. Every moment shared with you, feeling your presence in my life, has been nothing short of blissful. I never expected to be able to grow with the man of my dreams."
             + "\n\n It's been years since we've met, but i still feel like my 10th grade self who was awe-struck by the sweet boy at the end of the hallway. Looking into your eyes makes me realize how much I want to see the world from your view—Maybe if I were given the chance to, I'd look for the reasons you found me deserving of your love. I can't wait to grow old with you, to know and embrace every version of the man I love most, and most of all, to build a future with the person who completes me ♡"
    },
};

// fetching the letter name
const params = new URLSearchParams(window.location.search);
const letterId = params.get("letter");

const letter = letters[letterId];

if (letter) {
    document.getElementById("letter-title").innerHTML = letter.title;
    document.getElementById("letter-message").textContent = letter.message;
} else {
     document.getElementById("letter-title").textContent = "Letter not found.";
    document.getElementById("letter-message").textContent = "Hmm this letter doesn't seem to exist.";
}

const letterText = document.querySelector(".letter-text");
const gif = document.querySelector(".opening-gif");

setTimeout(() => {
    gif.src = "images/letter-final.png";
    letterText.classList.remove("hidden");
}, 1200);