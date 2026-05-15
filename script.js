let ctx;

function init() {

  // Canvas取得
  let canvas = document.getElementById("canvas");

  // 描画コンテキスト取得
  ctx = canvas.getContext("2d");

  // 1秒ごとに時計更新
  setInterval(drawClock, 1000);

  // 最初に1回描画
  drawClock();
}



function drawClock() {

  // Canvasを消去
  ctx.clearRect(0, 0, 200, 200);



  // =====================
  // 時計の外枠
  // =====================

  ctx.beginPath();

  ctx.arc(100, 100, 70, 0, Math.PI * 2);

  ctx.strokeStyle = "gray";

  ctx.lineWidth = 2;

  ctx.stroke();



  // =====================
  // 目盛り
  // =====================

  for (let i = 0; i < 60; i++) {

    ctx.save();

    let r = (Math.PI / 30) * i;

    ctx.translate(100, 100);

    ctx.rotate(r);



    ctx.beginPath();

    // 5分ごとに長くする
    if (i % 5 == 0) {

      ctx.moveTo(0, -60);
      ctx.lineTo(0, -45);

      ctx.lineWidth = 3;

    } else {

      ctx.moveTo(0, -60);
      ctx.lineTo(0, -52);

      ctx.lineWidth = 1;
    }

    ctx.strokeStyle = "black";

    ctx.stroke();

    ctx.restore();
  }



  // =====================
  // 現在時刻取得
  // =====================

  let now = new Date();

  let hour = now.getHours();
  let minute = now.getMinutes();
  let second = now.getSeconds();



  // =====================
  // 時針
  // =====================

  ctx.save();

  ctx.translate(100, 100);

  ctx.rotate(
    ((Math.PI * 2) / 12) * hour +
    ((Math.PI * 2) / 12) * (minute / 60)
  );

  ctx.beginPath();

  ctx.moveTo(0, 10);
  ctx.lineTo(0, -35);

  ctx.lineWidth = 5;

  ctx.strokeStyle = "blue";

  ctx.stroke();

  ctx.restore();



  // =====================
  // 分針
  // =====================

  ctx.save();

  ctx.translate(100, 100);

  ctx.rotate((Math.PI * 2 / 60) * minute);

  ctx.beginPath();

  ctx.moveTo(0, 10);
  ctx.lineTo(0, -50);

  ctx.lineWidth = 3;

  ctx.strokeStyle = "blue";

  ctx.stroke();

  ctx.restore();



  // =====================
  // 秒針
  // =====================

  ctx.save();

  ctx.translate(100, 100);

  ctx.rotate((Math.PI * 2 / 60) * second);

  ctx.beginPath();

  ctx.moveTo(0, 15);
  ctx.lineTo(0, -60);

  ctx.lineWidth = 2;

  ctx.strokeStyle = "red";

  ctx.stroke();

  ctx.restore();



  // =====================
  // デジタル時計表示
  // =====================

  ctx.font = "12px sans-serif";

  ctx.fillStyle = "black";

  ctx.fillText(now.toString(), 10, 190);
}