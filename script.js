// 1. HTML에서 필요한 요소 가져오기
const nameInput   = document.getElementById("nameInput");
const startButton = document.getElementById("startButton");
const resultArea  = document.getElementById("resultArea");

// 요소를 못 찾으면 에러 대신 경고만 출력하고 멈춤
if (!nameInput || !startButton || !resultArea) {
  console.warn("필요한 HTML 요소를 찾지 못했습니다. id를 확인해주세요.");
} else {

  // 2. 메시지를 화면에 보여주는 함수
  function showMessage(text, type) {
    // 이전 메시지 지우기
    resultArea.innerHTML = "";

    // 새 메시지 박스 만들기
    const messageBox = document.createElement("div");

    // CSS 스타일 적용: 공통 스타일(message-box) + 종류별 스타일(message-success / message-warning)
    messageBox.className = "message-box message-" + type;

    // 메시지 내용 넣기 (textContent는 XSS 걱정 없이 안전)
    messageBox.textContent = text;

    // 화면에 붙이기
    resultArea.appendChild(messageBox);
  }

  // 3. 버튼 클릭 시 실행할 함수
  function handleStartClick() {
    const name = nameInput.value.trim(); // 앞뒤 공백 제거

    if (name) {
      showMessage(name + "님, 환영합니다! AI 협업 개발 실습을 시작합니다.", "success");
    } else {
      showMessage("이름을 입력한뒤 다시 시도해주세요", "warning");
    }
  }

  // 4. 버튼에 클릭 이벤트 연결
  startButton.addEventListener("click", handleStartClick);

}
