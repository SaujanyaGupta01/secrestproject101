// 🌹 Rose Day start date (LOCAL TIME SAFE)
// Example: Feb 7, 2026
const startDate = new Date(2026, 1, 7);

const messages = {
  1: " 🌹 Now I know your favorite flower, so next time whenever we meet (soon enough), I will get baby pink rose to pick you up or drop you off. I don't know why there is nothing in between😆. Jokes aside, I realised you are just as a rose, beautiful as ever, but protecting yourself with thorns and I dont want to pluck you out of your garden but I would like to water it more.",
  2: "💍 If I have to ask you out again, it will be same last time. I talked about my past, my present and what I want my future to be with you. playing games, cooking, travelling finland, grow with you and what not.  I didn't lied then and nor I am lying right now. so here it goes once again 'WILL YOU BE VALENTINE? maybe not now, but sooner or later?'",
  3: "I Think you should eat less chocolates. Not because of health or something. But you are becoming sweeter day by day 🍫",
  4: "Teddy happends to provide comfort and somehow I feel this way whenever you are around. The smile on video call legit because I feel happy talking to you 🧸",
  5: "I am scared to make any promises because I put my heart and soul to fulfil them. I have realized maybe I am ready to fulfill all the promises but you are not there. But what I can say is I will be more consistent. I will stand by you, always 🤝",
  6: "Come on!!!! Manya.... You really think technology has evolved this much 🤗, but when there is a will, there will always a way. you might be thinking for this to succeed  distance is problem. But Distances are temporary and for a while",
  7: "❤️ To be Honest Manya,  I think that you think it was more like a love at first sight kind of thing. but it was not. there is saying in Japanses 'KOI NO YOKAN'  which typically means 'prenomition of love' and when I met you, I knew something will happen and it did. I also know, distance is important for you, and also know you don't deserve this. Somebody can be present for you when you need it, but I am little selfish for this, I want to be that person.  I don't know what to say more but just don't make something for me on 'Slap day'. Last but not least, inspired from song mirrors 'if you ever feel alone and the glare makes me hard to find, just know that I am always parallel on the other side ............❤️Happy Valentine Day, Manya Mishra❤️"
};

const modal = document.getElementById("modal");
const modalText = document.getElementById("modal-text");
const closeBtn = document.getElementById("close");

// Normalize today to midnight
const today = new Date();
today.setHours(0, 0, 0, 0);

function openModal(text) {
  modalText.textContent = text;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

closeBtn.onclick = closeModal;
modal.onclick = (e) => {
  if (e.target === modal) closeModal();
};

// Letter logic with date locking
document.querySelectorAll(".letter").forEach(letter => {
  const day = Number(letter.dataset.day);

  const unlockDate = new Date(startDate);
  unlockDate.setDate(startDate.getDate() + (day - 1));
  unlockDate.setHours(0, 0, 0, 0);

  if (today >= unlockDate) {
    letter.classList.add("unlocked");
    letter.onclick = () => openModal(messages[day]);
  } else {
    letter.onclick = () =>
      openModal(`⏳ This letter unlocks on ${unlockDate.toDateString()}`);
  }
});

