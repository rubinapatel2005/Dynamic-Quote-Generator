//HOME_WORK  ----> body 3 second me change ho

const quotes = [
    "Be yourself; everyone else is already taken. – Oscar Wilde",
    "In the middle of every difficulty lies opportunity. – Albert Einstein",
    "Do what you can, with what you have, where you are. – Theodore Roosevelt",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
    "Happiness is not something ready-made. It comes from your own actions. – Dalai Lama",
    "The best way to predict the future is to create it. – Peter Drucker",
    "You miss 100% of the shots you don’t take. – Wayne Gretzky",
    "Don’t count the days, make the days count. – Muhammad Ali",
    "It does not matter how slowly you go as long as you do not stop. – Confucius",
    "What lies behind us and what lies before us are tiny matters compared to what lies within us. – Ralph Waldo Emerson",
    "Everything you’ve ever wanted is on the other side of fear. – George Addair",
    "The only way to do great work is to love what you do. – Steve Jobs",
    "Your time is limited, so don’t waste it living someone else’s life. – Steve Jobs",
    "You become what you believe. – Oprah Winfrey",
    "Dream big and dare to fail. – Norman Vaughan",
    "The mind is everything. What you think you become. – Buddha",
    "A journey of a thousand miles begins with a single step. – Lao Tzu",
    "Turn your wounds into wisdom. – Oprah Winfrey",
    "Act as if what you do makes a difference. It does. – William James",
    "Believe you can and you’re halfway there. – Theodore Roosevelt"
  ];
  

  function generatQuote(){
const text = document.getElementById("quote");
const index = Math.floor(Math.random()*quotes.length);
text.textContent = quotes[index];
};
setInterval(generatQuote,1000);



const colors = ["pink", "black", "Gold", "Indigo", "blue"];

function generatQuote1(){
const text1 = document.querySelector("body")
const index1 = Math.floor(Math.random()*colors.length);
text1.style.backgroundColor= colors[index1];
}
setInterval(generatQuote1,1000);
