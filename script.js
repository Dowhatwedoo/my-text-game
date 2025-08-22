const story = {
  start: {
    text: "탐사를 시작합니다. 어디로 들어가시겠습니까?",
    choices: [
      { text: "어둠(재난)으로 진입한다", next: "dark" },
      { text: "임직원 복지룸 입장", next: "welfare" },
      { text: "도깨비 공방 입장", next: "workshop" }
    ]
  },
  dark: {
    text: "당신은 어둠 속으로 들어갔습니다...",
    choices: [
      { text: "뒤로 돌아간다", next: "start" }
    ]
  },
  welfare: {
    text: "따뜻한 조명이 켜진 복지룸에 들어왔습니다.",
    choices: [
      { text: "휴식을 취한다", next: "rest" },
      { text: "다시 나간다", next: "start" }
    ]
  },
  workshop: {
    text: "도깨비들이 분주히 일하고 있다.",
    choices: [
      { text: "그들과 대화한다", next: "talk" },
      { text: "도망간다", next: "start" }
    ]
  },
  rest: {
    text: "당신은 잠시 휴식을 취하며 회복했다.",
    choices: [
      { text: "다시 시작한다", next: "start" }
    ]
  },
  talk: {
    text: "도깨비들은 당신을 흥미롭게 바라본다...",
    choices: [
      { text: "도깨비와 동맹을 맺는다", next: "end" }
    ]
  },
  end: {
    text: "게임 종료! 당신은 새로운 모험을 시작했다.",
    choices: []
  }
};

let current = "start";

function showScene(key) {
  current = key;
  const scene = story[key];
  document.getElementById("story").innerText = scene.text;
  
  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";
  
  scene.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.innerText = choice.text;
    btn.onclick = () => showScene(choice.next);
    choicesDiv.appendChild(btn);
  });
}

showScene("start");
