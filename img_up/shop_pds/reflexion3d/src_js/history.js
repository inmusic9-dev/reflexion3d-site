$(function(){
  //main_history
  gsap.registerPlugin(ScrollTrigger);

  let timeline = document.querySelector(".timeline");
  let years = document.querySelectorAll("dl.year"); // .year 클래스를 가진 모든 <dl> 요소 선택
  let progressBar = document.querySelector(".progress-bar");

  // 마지막 .year의 높이값을 계산해서 .progress-bar의 높이를 설정
  let lastYear = years[years.length - 1];
  let lastYearHeight = lastYear.offsetHeight; // 마지막 .year의 높이값

  // .progress-bar의 높이를 100%에서 마지막 .year의 높이만큼 빼는 값으로 설정
  progressBar.style.height = `calc(100% - ${lastYearHeight}px)`;


  ScrollTrigger.create({
    trigger: timeline,
    start: "-100 center",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      let progress = self.progress * 100;
      gsap.to(".progress", { height: `${progress}%`, ease: "none" });
    }
  });

  years.forEach((year) => {
    ScrollTrigger.create({
      trigger: year,
      start: "-100 center", // .year의 top이 화면 중앙에 오면
      end: "bottom center", // .year의 bottom이 화면 중앙에 오면
      onEnter: () => year.classList.add("active"),  // 스크롤을 내릴 때 .active 추가
      onLeaveBack: () => year.classList.remove("active"), // 스크롤을 올릴 때 .active 제거
    });
  });
})

