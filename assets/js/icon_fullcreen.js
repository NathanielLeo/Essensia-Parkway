/**
 * Fullscreen functionality for Essensia Parkway
 * Handles fullscreen toggle similar to F11 key press
 */

// Biến để theo dõi trạng thái fullscreen
let isFullscreen = false;

// Hàm chính để bật/tắt chế độ toàn màn hình
function toggleFullscreen() {
  if (!isFullscreen) {
    enterFullscreen();
  } else {
    exitFullscreen();
  }
}

// Hàm để vào chế độ toàn màn hình
function enterFullscreen() {
  const docEl = document.documentElement;

  if (docEl.requestFullscreen) {
    docEl.requestFullscreen();
  } else if (docEl.webkitRequestFullscreen) {
    // Safari
    docEl.webkitRequestFullscreen();
  } else if (docEl.msRequestFullscreen) {
    // IE11
    docEl.msRequestFullscreen();
  } else if (docEl.mozRequestFullScreen) {
    // Firefox
    docEl.mozRequestFullScreen();
  }

  // Cập nhật trạng thái và giao diện nút
  updateFullscreenButtonState(true);
}

// Hàm để thoát chế độ toàn màn hình
function exitFullscreen() {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    // Safari
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) {
    // IE11
    document.msExitFullscreen();
  } else if (document.mozCancelFullScreen) {
    // Firefox
    document.mozCancelFullScreen();
  }

  // Cập nhật trạng thái và giao diện nút
  updateFullscreenButtonState(false);
}

// Cập nhật trạng thái nút fullscreen
function updateFullscreenButtonState(state) {
  isFullscreen = state;
  const fullscreenBtn = document.querySelector('.tool-btn[title="Fullscreen"]');

  if (fullscreenBtn) {
    if (state) {
      fullscreenBtn.classList.add("active");
      fullscreenBtn.title = "Thoát toàn màn hình";
    } else {
      fullscreenBtn.classList.remove("active");
      fullscreenBtn.title = "Xem toàn màn hình";
    }
  }
}

// Lắng nghe sự kiện thay đổi trạng thái fullscreen từ trình duyệt
document.addEventListener("fullscreenchange", handleFullscreenChange);
document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
document.addEventListener("mozfullscreenchange", handleFullscreenChange);
document.addEventListener("MSFullscreenChange", handleFullscreenChange);

// Xử lý sự kiện thay đổi trạng thái fullscreen
function handleFullscreenChange() {
  const isCurrentlyFullscreen = Boolean(
    document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
  );

  // Cập nhật trạng thái nút dựa trên trạng thái thực tế của trình duyệt
  updateFullscreenButtonState(isCurrentlyFullscreen);

  // Thông báo cho krpano về sự thay đổi (nếu cần)
  const krpano = getKrPanoInstance();
  if (krpano) {
    if (isCurrentlyFullscreen) {
      krpano.call("enterFullScreenChangeEvent");
    } else {
      krpano.call("exitFullScreenChangeEvent");
    }
  }
}

// Hàm lấy instance của krpano
function getKrPanoInstance() {
  if (typeof window.krpano !== "undefined" && window.krpano) {
    return window.krpano;
  }

  try {
    return document.getElementById("pano").contentWindow.krpano;
  } catch (e) {
    console.error("Error accessing krpano:", e);
    return null;
  }
}

// Khởi tạo khi trang đã load xong
document.addEventListener("DOMContentLoaded", function () {
  console.log("Fullscreen functionality initialized");

  // Kiểm tra trạng thái fullscreen ban đầu
  const isCurrentlyFullscreen = Boolean(
    document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
  );

  updateFullscreenButtonState(isCurrentlyFullscreen);
});

// Đảm bảo các hàm có thể được gọi từ bên ngoài
window.toggleFullscreen = toggleFullscreen;
window.enterFullscreen = enterFullscreen;
window.exitFullscreen = exitFullscreen;
