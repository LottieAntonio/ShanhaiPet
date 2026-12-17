const player = document.getElementById("song");
const listen = document.querySelector(".listen");
const statusLine = document.getElementById("audio-status");

function indicateSong(playing) {
  listen.setAttribute("aria-pressed", String(playing));
  listen.querySelector("b").textContent = playing ? "《半枚壳》" : "听青羽唱歌";
  listen.setAttribute("aria-label", playing ? "停止播放《半枚壳》" : "试听青羽原创小调《半枚壳》");
}
listen.addEventListener("click", async () => {
  if (!player.paused) {
    player.pause();
    player.currentTime = 0;
    return;
  }
  try {
    statusLine.textContent = "";
    await player.play();
  } catch {
    indicateSong(false);
    statusLine.textContent = "无法播放，请检查浏览器的音频设置。";
    listen.querySelector("b").textContent = "重新试听";
  }
});
player.addEventListener("playing", () => indicateSong(true));
player.addEventListener("pause", () => indicateSong(false));
player.addEventListener("ended", () => indicateSong(false));

const choices = [...document.querySelectorAll(".stories-list button")];
choices.forEach(choice => {
  choice.addEventListener("click", () => {
    for (const button of choices) {
      button.setAttribute("aria-pressed", String(choice === button));
      document.getElementById(button.getAttribute("aria-controls")).hidden = choice !== button;
    }
  });
});

const shell = document.getElementById("hatch");
shell.addEventListener("click", () => {
  const open = shell.getAttribute("aria-pressed") !== "true";
  shell.setAttribute("aria-pressed", String(open));
  shell.setAttribute("aria-label", open ? "重新预览灵卵" : "轻敲灵卵，预览破壳画面");
  const [egg, chick] = shell.querySelectorAll("img");
  egg.hidden = open;
  chick.hidden = !open;
  shell.querySelector("span").hidden = !open;
});
