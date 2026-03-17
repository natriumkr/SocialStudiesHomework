// Intersection Observer를 사용하여 요소가 뷰포트에 들어올 때 애니메이션 적용
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, observerOptions);

// 모든 .reveal 요소에 observer 적용
document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// 현재 날짜 표시
function updateDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const date = String(today.getDate()).padStart(2, '0');
  
  const dateElement = document.getElementById('todayDate');
  if (dateElement) {
    dateElement.textContent = `${year}.${month}.${date}`;
  }
}

// 페이지 로드 시 실행
updateDate();
