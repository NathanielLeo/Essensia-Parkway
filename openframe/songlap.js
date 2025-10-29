// Chờ DOM tải xong trước khi thực thi code
document.addEventListener("DOMContentLoaded", () => {
  // Lấy các phần tử DOM
  const menuContainer = document.getElementById("menuContainer");
  const floorSvg = document.getElementById("floorSvg"); // Truy cập trực tiếp SVG đã nhúng
  const closeButton = document.querySelector(".close-button");
  const backButton = document.querySelector(".back-button");
  const defaultContent = document.getElementById("defaultContent");
  const floorImageContainer = document.querySelector(".floor-image-container");
  
  // Biến lưu trữ path đang được chọn
  let currentSelectedPath = null;
  
  // Xử lý responsive cho menu
  function handleResponsiveMenu() {
    if (window.innerWidth <= 768) {
      // Điều chỉnh menu cho thiết bị di động
      if (menuContainer.classList.contains("active")) {
        menuContainer.style.maxHeight = `${window.innerHeight * 0.85}px`;
      }
    } else {
      // Điều chỉnh menu cho desktop
      menuContainer.style.maxHeight = "90vh";
    }
  }
  
  // Gọi xử lý responsive khi trang tải và khi resize
  handleResponsiveMenu();
  window.addEventListener("resize", handleResponsiveMenu);
  
  // Thiết lập sự kiện click cho các path trong SVG nhúng trực tiếp
  if (floorSvg) {
    const paths = floorSvg.querySelectorAll('path');
    paths.forEach(path => {
      // Thêm xử lý cho cả click và touch
      ['click', 'touchend'].forEach(eventType => {
        path.addEventListener(eventType, (event) => {
          // Ngăn chặn hành vi mặc định cho touch events
          if (eventType === 'touchend') {
            event.preventDefault();
          }
          
          const pathId = path.getAttribute('id');
          
          // Thêm hiệu ứng khi click
          if (currentSelectedPath) {
            currentSelectedPath.classList.remove('active-path');
          }
          
          path.classList.add('active-path');
          currentSelectedPath = path;
          
          // Thêm hiệu ứng pulse nhẹ khi click
          path.animate([
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(1.02)', opacity: 0.9 },
            { transform: 'scale(1)', opacity: 1 }
          ], {
            duration: 300,
            easing: 'ease-in-out'
          });
          
          if (pathId) showFloorInfo(pathId);
        });
      });
      
      // Thêm hiệu ứng hover
      path.addEventListener('mouseenter', () => {
        if (path !== currentSelectedPath) {
          path.style.transition = 'all 0.3s ease';
          path.style.filter = 'drop-shadow(0 0 3px rgba(255, 128, 0, 0.3))';
        }
      });
      
      path.addEventListener('mouseleave', () => {
        if (path !== currentSelectedPath) {
          path.style.filter = 'none';
        }
      });
    });
  }
  
  // Biến trạng thái cho chế độ lấy tọa độ
  let isCoordinateMode = false;
  
  // Dữ liệu các tầng 
  const floorData = {
    1: {
      title: "TẦNG 1",
      subtitle: "BIỆT THỰ SONG LẬP",
      tongDienTich: "81M²",
      image: "../openframe/images/songlap.png"
    },
    2: {
      title: "TẦNG 2", 
      subtitle: "BIỆT THỰ SONG LẬP",
      tongDienTich: "81M²",
      image: "../openframe/images/songlap.png"
    },
    3: {
      title: "TẦNG 3",
      subtitle: "BIỆT THỰ SONG LẬP",
      tongDienTich: "72M²",
      image: "../openframe/images/songlap.png"
    }
  };

  // Dữ liệu các điểm pin trên mỗi tầng
  const pinData = {
    1: [
      { id: 1, x: 77, y: 37, label: "v360" , scene: "scene_essensia_osen_360_pin02"},
      { id: 2, x: 56, y: 56, label: "v360" , scene: "scene_essensia_osen_360_pin02"},
      { id: 3, x: 43, y: 40, label: "v360" , scene: "scene_essensia_osen_360_pin02"},
      { id: 4, x: 21, y: 49, label: "v360" , scene: "scene_essensia_osen_360_pin02"}
    ],
    2: [
      { id: 5, x: 36, y: 53, label: "v360" ,scene: "scene_essensia_osen_360_pin02"},
      { id: 6, x: 19, y: 52, label: "v360" ,scene: "scene_essensia_osen_360_pin02"},
      { id: 7, x: 58, y: 48, label: "v360" ,scene: "scene_essensia_osen_360_pin02"},
      { id: 8, x: 74, y: 39, label: "v360" ,scene: "scene_essensia_osen_360_pin02"}
    ],
    3: [
      { id: 9, x: 41, y: 53, label: "v360" ,scene: "scene_essensia_osen_360_pin02"},
      { id: 10, x: 53, y: 30, label: "v360" ,scene: "scene_essensia_osen_360_pin02"},
      { id: 11, x: 56, y: 78, label: "v360" ,scene: "scene_essensia_osen_360_pin02"},
      { id: 12, x: 16, y: 56, label: "v360" ,scene: "scene_essensia_osen_360_pin02"}
    ]
  };

  //click pin
  function setupPinClickListeners() {
    let pins = document.querySelectorAll('.floor-pin');
    pins.forEach(item => {
      item.addEventListener('click', () => {
        console.log('click pin', item.dataset.id);
        console.log('click pin scene', item.dataset.scene);

        //loadscene
        if (item.dataset.scene) {
          loadScene2(item.dataset.scene);
        }
      });
    });
  }

  // Hiển thị menu ban đầu khi trang tải xong
  if (menuContainer) {
    prepareDefaultContent();
    showMenu();
  }
  
  // Hàm đóng menu
  function closeMenu() {
    if (!menuContainer) return;
    
    // Xóa active-path khi đóng menu
    if (currentSelectedPath) {
      currentSelectedPath.classList.remove('active-path');
      currentSelectedPath = null;
    }
    
    menuContainer.classList.add("closing");
    setTimeout(() => {
      menuContainer.style.display = "none";
      menuContainer.classList.remove("active", "closing");
    }, 300);
  }
  
  // Hiển thị menu với dữ liệu mặc định
  function showDefaultContent() {
    if (!defaultContent || !menuContainer) return;
    
    // Xóa active-path khi quay về menu mặc định
    if (currentSelectedPath) {
      currentSelectedPath.classList.remove('active-path');
      currentSelectedPath = null;
    }
    
    // Chuẩn bị nội dung trước khi hiển thị menu
    prepareDefaultContent();
    
    // Hiển thị menu
    showMenu();
  }
  
  // Chuẩn bị nội dung mặc định
  function prepareDefaultContent() {
    // Cập nhật tiêu đề
    const titleElement = defaultContent.querySelector(".title");
    if (titleElement) {
      titleElement.textContent = "BIỆT THỰ SONG LẬP";
      
      // Xóa phần phụ đề nếu có
      const existingSubtitle = defaultContent.querySelector(".subtitle");
      if (existingSubtitle) {
        existingSubtitle.remove();
      }
    }
    
    // Cập nhật thông tin chi tiết
    document.querySelectorAll("[data-detail-key]").forEach(span => {
      const key = span.getAttribute("data-detail-key");
      if (key === "tongDienTich") span.textContent = "324²";
      if (key === "soLuong") span.textContent = "44";
    });
    
    
    // Hiển thị mô tả
    const descriptionElement = defaultContent.querySelector(".description-text");
    if (descriptionElement) {
      descriptionElement.style.display = "block";
      descriptionElement.innerHTML = "Lấy cảm hứng từ The Nest , mỗi căn biệt thự Essensia Parkway là nơi con người và thiên nhiên hòa làm một. Nội thất mang phong cách Nhật Bản, kỹ càng trong từng chi tiết, phác lên không khí ấm cúng đầy tinh tế của một chiếc tổ ấm gắn kết gia đình.";
    }
    
    // Ẩn hình ảnh tầng
    if (floorImageContainer) floorImageContainer.style.display = "none";
    
    // Xóa tất cả các pin nếu có
    removePins();
  }
  
  // Hàm xóa tất cả các pin
  function removePins() {
    const existingPins = document.querySelectorAll('.floor-pin');
    existingPins.forEach(pin => pin.remove());
  }
  
  // Hiển thị menu
  function showMenu() {
    // Đảm bảo nội dung sẽ hiển thị khi menu active
    defaultContent.style.opacity = "1";
    
    // Hiển thị menu
    menuContainer.style.display = "block";
    
    // Đảm bảo menu hiển thị đúng vị trí trước khi thêm class active
    setTimeout(() => {
      menuContainer.classList.add("active");
      // Áp dụng responsive khi hiển thị menu
      handleResponsiveMenu();
    }, 10);
  }
  
  // Hiển thị thông tin của tầng cụ thể
  function showFloorInfo(pathId) {
    if (!menuContainer || !defaultContent) return;
    
    const floorInfo = floorData[pathId];
    
    if (!floorInfo) {
      console.error("Không tìm thấy dữ liệu cho tầng:", pathId);
      showDefaultContent();
      return;
    }
    
    // Ẩn trường SỐ LƯỢNG
    document.querySelectorAll(".detail-item").forEach(item => {
      const label = item.querySelector(".detail-label");
      if (label && label.textContent.includes("SỐ LƯỢNG")) {
        item.style.display = "none";
      }
    });
    
    // Chuẩn bị nội dung
    defaultContent.style.opacity = "0";
    
    setTimeout(() => {
      // Cập nhật tiêu đề
      const titleElement = defaultContent.querySelector(".title");
      if (titleElement) {
        titleElement.textContent = floorInfo.subtitle;
        
        // Tạo hoặc cập nhật phần phụ đề
        let subtitleElement = defaultContent.querySelector(".subtitle");
        if (!subtitleElement) {
          subtitleElement = document.createElement("div");
          subtitleElement.className = "subtitle";
          titleElement.parentNode.insertBefore(subtitleElement, titleElement.nextSibling);
        }
        subtitleElement.textContent = floorInfo.title;
      }
      
      // Cập nhật thông tin diện tích
      const dienTichElement = defaultContent.querySelector('[data-detail-key="tongDienTich"]');
      if (dienTichElement) dienTichElement.textContent = floorInfo.tongDienTich;
      
      // Ẩn phần mô tả
      const descriptionElement = defaultContent.querySelector(".description-text");
      if (descriptionElement) descriptionElement.style.display = "none";
      
      // Hiển thị hình ảnh tầng
      if (floorImageContainer && floorInfo.image) {
        let floorImage = floorImageContainer.querySelector(".floor-plan-img");
        if (!floorImage) {
          floorImage = document.createElement("img");
          floorImage.className = "floor-plan-img";
          floorImageContainer.appendChild(floorImage);
        }
        floorImage.src = floorInfo.image;
        floorImage.alt = floorInfo.title;
        floorImageContainer.style.display = "block";
        
        // Xóa các pin cũ nếu có
        removePins();
        
        // Thêm các pin mới
        const pins = pinData[pathId];
        if (pins && pins.length > 0) {
          setTimeout(() => {
            addPinsToFloorPlan(pins);
          }, 100); // Đợi hình ảnh tải xong
        }
      }
      
      // Hiển thị nội dung
      defaultContent.style.opacity = "1";
      
      // Hiển thị menu nếu chưa hiển thị
      showMenu();
    }, 300);
  }
  
  // Hàm thêm pin vào sơ đồ tầng
  function addPinsToFloorPlan(pins) {
    if (!pins || !floorImageContainer) return;
    
    pins.forEach(pin => {
      const pinElement = document.createElement('div');
      pinElement.className = 'floor-pin';
      pinElement.dataset.id = pin.id;
      pinElement.style.left = `${pin.x}%`;
      pinElement.style.top = `${pin.y}%`;
      pinElement.dataset.scene = pin.scene;

      
      // Tạo nội dung pin
      const pinNumber = document.createElement('div');
      pinNumber.className = 'pin-number';
      pinNumber.textContent = pin.id;
      
      const pinTooltip = document.createElement('div');
      pinTooltip.className = 'pin-tooltip';
      pinTooltip.textContent = pin.label;
      
      pinElement.appendChild(pinNumber);
      pinElement.appendChild(pinTooltip);
      
      floorImageContainer.appendChild(pinElement);
      
      // Thêm sự kiện hover để hiển thị tooltip
      pinElement.addEventListener('mouseenter', () => {
        pinTooltip.style.opacity = '1';
        pinTooltip.style.transform = 'translateY(0)';
      });
      
      pinElement.addEventListener('mouseleave', () => {
        pinTooltip.style.opacity = '0';
        pinTooltip.style.transform = 'translateY(-10px)';
      });

      // Thêm sự kiện click
      pinElement.addEventListener('click', () => {
        console.log('Pin clicked:', pin.id, pin.label);
      });
    });
    
    // Setup click listeners for all pins
    setupPinClickListeners();
  }
  
  // Thiết lập sự kiện
  if (backButton) backButton.addEventListener("click", showDefaultContent);
  if (closeButton) closeButton.addEventListener("click", closeMenu);
});

function loadScene2(tenscene) {
  try {
    if (!tenscene) {
      console.error("Không có tên scene được cung cấp");
      return false;
    }
    
    const parentKrpano = window.parent?.getKrPanoInstance?.();
    if (!parentKrpano) {
      console.error("Không thể truy cập krpano trong cửa sổ cha");
      return false;
    }
    
    // Tải scene
    parentKrpano.call(`loadscene(${tenscene}, null, MERGE, BLEND(1));`);
    console.log(`Đã tải scene "${tenscene}"`);
    
    // Đóng iframe nếu cần
    window.parent.closeIframe?.();
    return true;
  } catch (e) {
    console.error("Lỗi:", e);
    return false;
  }
}



