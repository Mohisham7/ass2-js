var arr = [
  {
    name: "― Oscar Wilde",
    desc: "“Be yourself; everyone else is already taken.”",
    img: "img/oscar.jpg",
  },
  {
    name: "― Marilyn Monroe",
    desc: "“I'm selfish, impatient and a little insecure...",
    img: "img/marlin.jpg",
  },
  {
    name: "― Frank Zappa",
    desc: "“So many books, so little time.”",
    img: "img/frank.jpg",
  },

  {
    name: "― Albert Einstein",
    desc: "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    img: "img/albert.jpg",
  },
  {
    name: "― Marcus Tullius Cicero",
    desc: "“A room without books is like a body without a soul.”",
    img: "img/markus.jpg",
  },
  {
    name: "― Bernard M. Baruch",
    desc: "“Be who you are and say what you feel...",
    img: "img/bernard.jpg",
  },
  {
    name: "― Dr. Seuss",
    desc: "“You know you're in love when you can't fall asleep...",
    img: "img/seuss.jpg",
  },
  {
    name: "― Mae West",
    desc: "“You only live once, but if you do it right, once is enough.”",
    img: "img/west.jpg",
  },
  {
    name: "― Mahatma Gandhi",
    desc: "“Be the change that you wish to see in the world.”",
    img: "img/Mahatma.jpg",
  },
  {
    name: "― Robert Frost",
    desc: "“In three words I can sum up everything I've learned about life: it goes on.”",
    img: "img/robert.jpg",
  },
  {
    name: "― Mark Twain",
    desc: "“If you tell the truth, you don't have to remember anything.”",
    img: "img/mark.jpg",
  },
  {
    name: "― Maya Angelou",
    desc: "“I've learned that people will forget what you said...",
    img: "img/maya.jpg",
  },
];

var out = document.getElementById("q");

function quote() {
  var randomIndex = Math.floor(Math.random() * arr.length);

  out.innerHTML = `
  <img style="width: 150px; height: 150px; border-radius: 50%;"  src="${arr[randomIndex].img}" alt="">
  <div class="text d-flex flex-column justify-content-center align-items-center">
            <p class=" fs-4 fw-bold">${arr[randomIndex].desc}</p>
           <h2 class=" fs-2 fw-bold">${arr[randomIndex].name}</h2>
          </div>
  
  `;
}
