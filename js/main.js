const qoutes = [{
    quote: '“A room without books is like a body without a soul.”',
    writer: '― Marcus Tullius Cicero'
  },
  {
    quote: "“If you tell the truth, you dont have to remember anything",
    writer: "― Mark Twain"
  },
  {
    quote: "“Be yourself; everyone else is already taken.”",
    writer: "― Oscar Wilde"
  },
  {
    quote: "“So many books, so little time.”",
    writer: "― Frank Zappa"
  },
  {
    quote: "“You only live once, but if you do it right, once is enough.”",
    writer: "― Mae West"
  },
  {
    quote: "“Be the change that you wish to see in the world.”",
    writer: "― Mahatma Gandhi"
  },
  {
    quote:
      "“In three words I can sum up everything I have learned about life: it goes on.”",
    writer: "― Robert Frost"
  },
  {
    quote: "“If you tell the truth, you dont have to remember anything.”",
    writer: "― Mark Twain"
  },]

let btn = document.querySelector("#myBtn");
let quote = document.querySelector(".quote");
let writer = document.querySelector(".writer");


btn.addEventListener("click", function () {

  let random = Math.floor(Math.random() * qoutes.length);
  quote.innerHTML = qoutes[random].quote;
  writer.innerHTML = qoutes[random].writer;

});
