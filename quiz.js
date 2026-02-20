const user = localStorage.getItem("user");
if (!user) {
  window.location.href = "auth.html";
}

const category = localStorage.getItem("category");

const quizData = {

  general: [
    {q:"Capital of France?",a:["London","Paris","Berlin","Rome"],c:1,exp:"Paris is capital of France."},
    {q:"Largest ocean?",a:["Indian","Pacific","Atlantic","Arctic"],c:1,exp:"Pacific is largest ocean."},
    {q:"How many continents?",a:["5","6","7","8"],c:2,exp:"There are 7 continents."},
    {q:"Fastest land animal?",a:["Lion","Cheetah","Tiger","Horse"],c:1,exp:"Cheetah is fastest."},
    {q:"Largest country?",a:["USA","China","Russia","India"],c:2,exp:"Russia is largest."},
    {q:"Smallest continent?",a:["Asia","Australia","Europe","Africa"],c:1,exp:"Australia is smallest."},
    {q:"Currency of Japan?",a:["Yuan","Yen","Won","Dollar"],c:1,exp:"Yen is used in Japan."},
    {q:"Mount Everest located in?",a:["India","Nepal","China","USA"],c:1,exp:"Located in Nepal."},
    {q:"UN headquarters?",a:["London","Paris","New York","Geneva"],c:2,exp:"Located in New York."},
    {q:"Desert largest?",a:["Sahara","Gobi","Arctic","Kalahari"],c:0,exp:"Sahara is largest hot desert."},
    {q:"Water freezes at?",a:["0°C","5°C","10°C","-5°C"],c:0,exp:"Freezing point is 0°C."},
    {q:"Google founded in?",a:["1995","1998","2000","2002"],c:1,exp:"Google was founded in 1998."},
    {q:"Facebook founder?",a:["Bill Gates","Mark Zuckerberg","Elon Musk","Jeff Bezos"],c:1,exp:"Founded by Mark Zuckerberg."},
    {q:"Planet closest to sun?",a:["Earth","Mercury","Venus","Mars"],c:1,exp:"Mercury is closest."},
    {q:"Longest river?",a:["Nile","Amazon","Yangtze","Mississippi"],c:0,exp:"Nile is longest."},
    {q:"Largest mammal?",a:["Elephant","Blue Whale","Giraffe","Hippo"],c:1,exp:"Blue whale is largest."},
    {q:"National animal of India?",a:["Lion","Tiger","Elephant","Leopard"],c:1,exp:"Tiger is national animal."},
    {q:"Currency of USA?",a:["Dollar","Euro","Peso","Rupee"],c:0,exp:"USA uses Dollar."},
    {q:"World tallest building?",a:["Burj Khalifa","Eiffel Tower","Empire State","Petronas"],c:0,exp:"Burj Khalifa is tallest."},
    {q:"Largest island?",a:["Greenland","Australia","Hawaii","Iceland"],c:0,exp:"Greenland is largest island."}
  ],

  science: [
{q:"What is the chemical symbol for Gold?",a:["Au","Ag","Gd","Go"],c:0,exp:"Au is the symbol for Gold."},
{q:"What planet is known as the Red Planet?",a:["Earth","Mars","Jupiter","Venus"],c:1,exp:"Mars is called the Red Planet."},
{q:"What gas do plants absorb?",a:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"],c:1,exp:"Plants absorb carbon dioxide."},
{q:"What is H2O?",a:["Oxygen","Water","Hydrogen","Salt"],c:1,exp:"H2O is water."},
{q:"What part of the cell contains DNA?",a:["Nucleus","Ribosome","Cytoplasm","Membrane"],c:0,exp:"DNA is stored in the nucleus."},
{q:"How many bones are in adult human body?",a:["200","206","210","196"],c:1,exp:"Adults have 206 bones."},
{q:"What force keeps us on Earth?",a:["Magnetism","Gravity","Friction","Energy"],c:1,exp:"Gravity keeps us on Earth."},
{q:"What is boiling point of water?",a:["90°C","100°C","110°C","80°C"],c:1,exp:"Water boils at 100°C."},
{q:"Which organ pumps blood?",a:["Liver","Brain","Heart","Lungs"],c:2,exp:"Heart pumps blood."},
{q:"What galaxy do we live in?",a:["Andromeda","Milky Way","Orion","Pegasus"],c:1,exp:"We live in Milky Way galaxy."},
{q:"What is speed of light?",a:["300,000 km/s","150,000 km/s","1,000 km/s","500 km/s"],c:0,exp:"Light travels at 300,000 km/s."},
{q:"Which vitamin from sunlight?",a:["A","B","C","D"],c:3,exp:"Sunlight gives Vitamin D."},
{q:"Smallest unit of matter?",a:["Atom","Cell","Electron","Molecule"],c:0,exp:"Atom is smallest unit."},
{q:"Which planet has rings?",a:["Mars","Saturn","Venus","Earth"],c:1,exp:"Saturn is famous for rings."},
{q:"What is freezing point of water?",a:["0°C","5°C","-5°C","10°C"],c:0,exp:"Water freezes at 0°C."},
{q:"What gas do humans exhale?",a:["Oxygen","Nitrogen","Carbon Dioxide","Helium"],c:2,exp:"Humans exhale CO2."},
{q:"What is study of plants called?",a:["Zoology","Botany","Physics","Chemistry"],c:1,exp:"Botany studies plants."},
{q:"What organ controls body?",a:["Heart","Brain","Liver","Lungs"],c:1,exp:"Brain controls the body."},
{q:"What metal is liquid at room temp?",a:["Iron","Mercury","Copper","Silver"],c:1,exp:"Mercury is liquid metal."},
{q:"What is Earth’s natural satellite?",a:["Mars","Moon","Sun","Venus"],c:1,exp:"Moon is Earth's satellite."}
],

history: [
{q:"Who was first President of USA?",a:["Lincoln","Washington","Adams","Jefferson"],c:1,exp:"George Washington was first president."},
{q:"World War II ended in?",a:["1945","1942","1950","1939"],c:0,exp:"WWII ended in 1945."},
{q:"Who discovered America?",a:["Columbus","Newton","Einstein","Magellan"],c:0,exp:"Columbus discovered America in 1492."},
{q:"Great Wall is in?",a:["India","China","Japan","Korea"],c:1,exp:"Great Wall is in China."},
{q:"Pyramids built by?",a:["Romans","Greeks","Egyptians","Chinese"],c:2,exp:"Egyptians built pyramids."},
{q:"Who was Napoleon?",a:["Scientist","King","General","Explorer"],c:2,exp:"Napoleon was French military leader."},
{q:"Cold War between?",a:["USA & UK","USA & USSR","China & Japan","India & Pakistan"],c:1,exp:"Cold War was between USA and USSR."},
{q:"Roman Empire capital?",a:["Athens","Rome","Paris","London"],c:1,exp:"Rome was capital."},
{q:"Who was Hitler?",a:["German Leader","French King","Scientist","Explorer"],c:0,exp:"Hitler led Nazi Germany."},
{q:"First man on Moon?",a:["Buzz Aldrin","Neil Armstrong","Yuri Gagarin","John Glenn"],c:1,exp:"Neil Armstrong first walked on moon."},
{q:"Independence year USA?",a:["1776","1789","1800","1750"],c:0,exp:"USA declared independence in 1776."},
{q:"French Revolution year?",a:["1789","1800","1750","1600"],c:0,exp:"Started in 1789."},
{q:"Titanic sank in?",a:["1912","1920","1905","1930"],c:0,exp:"Titanic sank in 1912."},
{q:"Who was Julius Caesar?",a:["King","Roman Leader","Scientist","Artist"],c:1,exp:"He was Roman leader."},
{q:"Berlin Wall fell in?",a:["1989","1991","1985","1995"],c:0,exp:"Berlin Wall fell in 1989."},
{q:"Who was Mahatma Gandhi?",a:["Indian Leader","Scientist","King","Explorer"],c:0,exp:"He led India’s independence movement."},
{q:"WWI started in?",a:["1914","1910","1920","1939"],c:0,exp:"WWI began in 1914."},
{q:"Who invented telephone?",a:["Edison","Bell","Tesla","Newton"],c:1,exp:"Alexander Graham Bell."},
{q:"Renaissance began in?",a:["France","Italy","Germany","Spain"],c:1,exp:"Renaissance began in Italy."},
{q:"Who was Cleopatra?",a:["Queen of Egypt","Roman Empress","Scientist","Warrior"],c:0,exp:"Cleopatra was Egyptian queen."}
],

sports: [
{q:"Football World Cup held every?",a:["2 years","3 years","4 years","5 years"],c:2,exp:"World Cup held every 4 years."},
{q:"Olympics held every?",a:["2","3","4","5"],c:2,exp:"Olympics every 4 years."},
{q:"Cricket players per team?",a:["9","10","11","12"],c:2,exp:"11 players per team."},
{q:"Basketball players on court?",a:["5","6","7","8"],c:0,exp:"5 players per team on court."},
{q:"Tennis Grand Slams?",a:["2","3","4","5"],c:2,exp:"There are 4 Grand Slams."},
{q:"Who is called King of Football?",a:["Messi","Ronaldo","Pele","Maradona"],c:2,exp:"Pele is called King of Football."},
{q:"Fastest man in world?",a:["Bolt","Lewis","Gatlin","Powell"],c:0,exp:"Usain Bolt is fastest."},
{q:"NBA is basketball league of?",a:["UK","USA","China","Canada"],c:1,exp:"NBA is US league."},
{q:"Wimbledon is?",a:["Cricket","Tennis","Football","Golf"],c:1,exp:"Wimbledon is tennis tournament."},
{q:"Olympics started in?",a:["USA","France","Greece","Italy"],c:2,exp:"Olympics originated in Greece."},
{q:"Cricket World Cup every?",a:["2","3","4","5"],c:2,exp:"Every 4 years."},
{q:"How many rings Olympic logo?",a:["4","5","6","7"],c:1,exp:"Olympic logo has 5 rings."},
{q:"Baseball popular in?",a:["USA","India","Brazil","Germany"],c:0,exp:"Baseball popular in USA."},
{q:"FIFA stands for?",a:["Football Assoc.","Intl Football Fed.","World Football Org.","None"],c:1,exp:"FIFA = International Football Federation."},
{q:"Hockey team players?",a:["9","10","11","12"],c:2,exp:"11 players in field hockey."},
{q:"Who won 2018 FIFA WC?",a:["Germany","France","Brazil","Spain"],c:1,exp:"France won 2018 WC."},
{q:"Usain Bolt from?",a:["USA","UK","Jamaica","Canada"],c:2,exp:"Bolt is from Jamaica."},
{q:"Golf major tournaments?",a:["2","3","4","5"],c:2,exp:"There are 4 majors."},
{q:"Formula 1 is?",a:["Bike Race","Car Race","Horse Race","Boat Race"],c:1,exp:"F1 is car racing."},
{q:"Super Bowl is?",a:["Basketball","Baseball","American Football","Soccer"],c:2,exp:"Super Bowl is American football championship."}
],


  science1: Array.from({length:20},(_,i)=>({
    q:`Science Question ${i+1}?`,
    a:["Option A","Option B","Option C","Option D"],
    c:1,
    exp:"Correct answer explanation for science."
  })),

  history1: Array.from({length:20},(_,i)=>({
    q:`History Question ${i+1}?`,
    a:["Option A","Option B","Option C","Option D"],
    c:2,
    exp:"Correct answer explanation for history."
  })),

  sports1: Array.from({length:20},(_,i)=>({
    q:`Sports Question ${i+1}?`,
    a:["Option A","Option B","Option C","Option D"],
    c:0,
    exp:"Correct answer explanation for sports."
  }))
};

let questions = quizData[category];
let current = 0;
let score = 0;
let userAnswers = [];
let timer;
let timeLeft = 15;

function loadQuestion() {
  const q = questions[current];

  document.getElementById("question").innerText = q.q;
  document.getElementById("progressText").innerText = 
    `${category.toUpperCase()} - Question ${current+1}/20`;

  document.getElementById("progressBar").style.width =
    ((current+1)/20)*100 + "%";

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.a.forEach((answer,index)=>{
    const btn = document.createElement("button");
    btn.innerText = answer;
    btn.onclick = ()=>checkAnswer(index);
    answersDiv.appendChild(btn);
  });

  startTimer();
}

function checkAnswer(index){
  userAnswers.push(index);
  if(index === questions[current].c){
    score++;
  }
  nextQuestion();
}

function nextQuestion(){
  clearInterval(timer);
  current++;
  if(current < questions.length){
    loadQuestion();
  } else {
    showReview();
  }
}

function startTimer(){
  timeLeft = 15;
  document.getElementById("timer").innerText = timeLeft;

  timer = setInterval(()=>{
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;
    if(timeLeft === 0){
      userAnswers.push(null);
      nextQuestion();
    }
  },1000);
}

function showReview(){
  let html = `
    <h2>🎉 ${category.toUpperCase()} Quiz Finished!</h2>
    <h3>Your Score: ${score}/20</h3>
    <hr>
  `;

  questions.forEach((q,i)=>{
    const correct = q.c === userAnswers[i];
    html += `
      <div class="review-box">
        <strong>Q${i+1}: ${q.q}</strong><br>
        Your Answer: <span class="${correct?'correct':'wrong'}">
        ${q.a[userAnswers[i]] || "Not Answered"}
        </span><br>
        Correct Answer: <span class="correct">${q.a[q.c]}</span><br>
        <em>${q.exp}</em>
      </div>
    `;
  });

  html += `<button onclick="generateCertificate()">Get Certificate</button>`;
  document.querySelector(".quiz-wrapper").innerHTML = html;
}

function generateCertificate(){

  const date = new Date().toLocaleDateString();
  const certID = "CS-" + Date.now();

  let grade;
  if(score >= 18) grade = "A+ Distinction";
  else if(score >= 15) grade = "A Grade";
  else if(score >= 12) grade = "B Grade";
  else if(score >= 8) grade = "C Grade";
  else grade = "Participation";

  document.body.innerHTML = `
    <div class="certificate-container">

      <div class="cert-id">Certificate ID: ${certID}</div>

      <div class="cert-header">
        <img src="assets/logo.png" class="cert-logo">
        <div class="cert-title">CERTIFICATE OF ACHIEVEMENT</div>
        <div class="cert-subtitle">CHARRY SOFYTECK ACADEMIC PROGRAM</div>
      </div>

      <div class="cert-body">
        This certificate is proudly awarded to
        <div class="cert-name">${user}</div>
        For successfully completing the
        <strong>${category.toUpperCase()} QUIZ EXAMINATION</strong><br><br>
        Score Achieved: <strong>${score}/20</strong><br>
        Grade Awarded: <strong>${grade}</strong><br><br>
        Date: ${date}
      </div>

      <div id="qrcode" style="position:absolute; bottom:40px; right:40px;"></div>

      <div class="cert-footer">
        <div class="signature">
          <img src="assets/director-sign.png">
          <div class="signature-line"></div>
          Director
        </div>

        <div class="signature">
          <div class="signature-line"></div>
          Examination Controller
        </div>
      </div>

    </div>

    <div style="text-align:center; margin-top:20px;">
      <button onclick="window.print()">Download PDF</button>
      <button onclick="window.location.href='index.html'">Back to Dashboard</button>
    </div>
  `;

  new QRCode(document.getElementById("qrcode"), {
    text: "Verify Certificate ID: " + certID,
    width: 100,
    height: 100
  });
}


function goHome(){
  window.location.href = "index.html";
}

loadQuestion();
