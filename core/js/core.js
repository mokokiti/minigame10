const CORE_KEY="coreData";

const defaultCore={
  level:1,
  exp:0,
  cleared:[],
  scores:{}
};

function loadCore(){
  return JSON.parse(localStorage.getItem(CORE_KEY))
    || structuredClone(defaultCore);
}

function saveCore(data){
  localStorage.setItem(CORE_KEY,JSON.stringify(data));
}

function addResult(gameId,score,cleared=false){
  const core=loadCore();

  if(!core.scores[gameId]) core.scores[gameId]=[];

  core.scores[gameId].push({
    score,
    date:new Date().toLocaleString()
  });

  // 🔥 最新20件だけ保持
  if(core.scores[gameId].length>20){
    core.scores[gameId]=core.scores[gameId].slice(-20);
  }

  if(cleared && !core.cleared.includes(gameId)){
    core.cleared.push(gameId);
  }

  core.exp+=score;

  while(core.exp>=core.level*100){
    core.exp-=core.level*100;
    core.level++;
  }

  saveCore(core);
flashExp();
}

function isUnlocked(gameNumber){
  if(gameNumber===1) return true;
  const core=loadCore();
  return core.cleared.includes("game"+String(gameNumber-1).padStart(2,"0"));
}

function getTopScores(gameId){
  const core=loadCore();
  return (core.scores[gameId]||[])
    .slice()
    .sort((a,b)=>b.score-a.score)
    .slice(0,5);
}
function flashExp(){
  const status = document.getElementById("coreStatus");
  if(!status) return;

  status.classList.add("success");
  setTimeout(()=>{
    status.classList.remove("success");
  },400);
}