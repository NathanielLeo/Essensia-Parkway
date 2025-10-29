// Thêm đoạn code này vào đầu file script.js để debug

console.log("Script.js loaded");



// Thêm hàm debug để kiểm tra các phần tử

function debugElements() {

  const elements = {

    showSearchBtn: document.getElementById("showSearchBtn"),

    searchContainer: document.getElementById("searchContainer"),

    searchCloseBtn: document.getElementById("searchCloseBtn"),

    searchBox: document.getElementById("search"),

    suggestions: document.getElementById("suggestions")

  };



  console.log("Debug elements:", elements);



  // Xóa bỏ event listener debug gây ra alert

  // if (elements.showSearchBtn) {

  //   console.log("Adding test click handler to search button");

  //   elements.showSearchBtn.addEventListener("click", function() {

  //     console.log("Search button clicked (debug handler)");

  //     alert("Search button clicked");

  //   });

  // }

}



// Gọi hàm debug sau khi DOM đã tải xong

document.addEventListener("DOMContentLoaded", debugElements);



// Loadding pages

window.addEventListener("load", function () {

  setTimeout(function () {

    var loadingScreen = document.getElementById("loadingScreen");

    if (loadingScreen.style.opacity !== "0") {

      loadingScreen.style.opacity = "0";

      setTimeout(function () {

        loadingScreen.style.display = "none";

      }, 500);

    }

  }, 8000);

});



document.addEventListener("DOMContentLoaded", () => {

  // Set placeholder images for all icons

  document.querySelectorAll(".icon-img").forEach((img) => {

    const alt = img.getAttribute("alt").toLowerCase();

    const key = Object.keys(iconPlaceholders).find((k) =>

      alt.includes(k.toLowerCase())

    );

    if (key) {

      img.src = iconPlaceholders[key];

    }

  });



  // Initialize tooltips for sidebar tools

  const tooltipTriggerList = [].slice.call(

    document.querySelectorAll("[title]")

  );

  if (typeof bootstrap !== "undefined") {

    tooltipTriggerList.map(

      (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)

    );

  }



  // Handle navigation buttons

  const prevBtn = document.querySelector(".prev-btn");

  const nextBtn = document.querySelector(".next-btn");

  const mainBtn = document.querySelector(".main-btn");



  prevBtn.addEventListener("click", () => {

    console.log("Previous view");

    // Add navigation logic here

  });



  nextBtn.addEventListener("click", () => {

    console.log("Next view");

    // Add navigation logic here

  });



  mainBtn.addEventListener("click", () => {

    console.log("Main overview");

    // Add navigation logic here

  });



  // Handle bottom navigation

  const bottomNavBtns = document.querySelectorAll(".bottom-nav-btn");

  bottomNavBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      // Remove active class from all buttons

      bottomNavBtns.forEach((b) => b.classList.remove("active"));

      // Add active class to clicked button

      btn.classList.add("active");

      console.log("Switched to tab:", btn.querySelector("span").textContent);

      // Add tab switching logic here

    });

  });



  // Handle slider

  const viewSlider = document.getElementById("viewSlider");

  viewSlider.addEventListener("input", function () {

    console.log("Slider value:", this.value);

    // Add slider functionality here

  });



  // Handle sidebar tools

  const toolBtns = document.querySelectorAll(".tool-btn");

  toolBtns.forEach((btn) => {

    btn.addEventListener("click", function () {

      console.log("Tool clicked:", this.getAttribute("title"));



      // Handle fullscreen

      if (this.getAttribute("title") === "Fullscreen") {

        enterFullscreen();

      }



      // Add other tool functionalities here

    });

  });



  // Fullscreen function

  function enterFullscreen() {

    const krpano = document.getElementById("pano");



    if (!document.fullscreenElement) {

      if (krpano.requestFullscreen) {

        krpano.requestFullscreen();

      } else if (krpano.webkitRequestFullscreen) {

        krpano.webkitRequestFullscreen();

      } else if (krpano.msRequestFullscreen) {

        krpano.msRequestFullscreen();

      }

    } else {

      if (document.exitFullscreen) {

        document.exitFullscreen();

      } else if (document.webkitExitFullscreen) {

        document.webkitExitFullscreen();

      } else if (document.msExitFullscreen) {

        document.msExitFullscreen();

      }

    }

  }



  // Make the interface responsive

  function handleResize() {

    const width = window.innerWidth;



    // Adjust UI elements based on screen size

    if (width < 576) {

      // Mobile view adjustments

      document.querySelectorAll(".bottom-nav-btn span").forEach((span) => {

        if (span.textContent.length > 6) {

          span.setAttribute("data-full-text", span.textContent);

          span.textContent = span.textContent.substring(0, 6) + "...";

        }

      });

    } else {

      // Restore original text

      document

        .querySelectorAll(".bottom-nav-btn span[data-full-text]")

        .forEach((span) => {

          span.textContent = span.getAttribute("data-full-text");

        });

    }

  }



  // Initial call and event listener for resize

  handleResize();

  window.addEventListener("resize", handleResize);



  // Set first bottom navigation button as active by default

  bottomNavBtns[0].classList.add("active");

});



// Chế độ ngày đêm

const slider = document.getElementById("daynight-slider");

const body = document.body;



if (slider) {

  slider.addEventListener("input", () => {

    const value = slider.value;



    // Cập nhật màu nền body dựa theo giá trị slider

    const bgColor = interpolateColor("#f0ead8", "#f0ead8", value / 100);

    body.style.backgroundColor = bgColor;



    // Cập nhật màu nền của thanh slider

    slider.style.background = `linear-gradient(to right, #f0ead8 0%, #f0ead8 ${value}%, #f0ead8 ${value}%, #f0ead8 100%)`;

  });


  // Gọi lúc khởi tạo để đặt màu đúng ban đầu

  slider.style.background = `linear-gradient(to right, #f0ead8 0%, #f0ead8 ${slider.value}%, #f0ead8 ${slider.value}%, #f0ead8 100%)`;

}



function interpolateColor(color1, color2, factor) {

  const c1 = hexToRgb(color1);

  const c2 = hexToRgb(color2);

  const result = {

    r: Math.round(c1.r + (c2.r - c1.r) * factor),

    g: Math.round(c1.g + (c2.g - c1.g) * factor),

    b: Math.round(c1.b + (c2.b - c1.b) * factor),

  };

  return `rgb(${result.r}, ${result.g}, ${result.b})`;

}



function hexToRgb(hex) {

  const bigint = parseInt(hex.slice(1), 16);

  return {

    r: (bigint >> 16) & 255,

    g: (bigint >> 8) & 255,

    b: bigint & 255,

  };

}



// icon button cho nút menu mobile

document.addEventListener("DOMContentLoaded", () => {

  const buttons = document.querySelectorAll(".bottom-nav-btn");

  const hideAllTooltips = () => {

    buttons.forEach((btn) => btn.classList.remove("show-tooltip"));

  };

  buttons.forEach((button) => {

    button.addEventListener("click", (e) => {

      e.preventDefault();

      const isActive = button.classList.contains("show-tooltip");

      hideAllTooltips();

      if (!isActive) {

        button.classList.add("show-tooltip");

      }

    });

  });

  document.addEventListener("click", (e) => {

    if (!e.target.closest(".bottom-nav-btn")) {

      hideAllTooltips();

    }

  });

});



// Sound toggle function

function toggleSound(button) {

  const krpano = getKrPanoInstance();



  if (button.classList.contains("active")) {

    krpano.call("playBgSound");

    button.classList.remove("active");

    button.title = "Tắt nhạc nền";

  } else {

    krpano.call("stopBgSound");

    button.classList.add("active");

    button.title = "Bật nhạc nền";

  }

}



// Map toggle function

function toggleMap(button) {

  const krpano = getKrPanoInstance();



  if (button.classList.contains("active")) {

    krpano.call("hide_map_desktop");

    button.classList.remove("active");

    button.title = "Mở map mini";

  } else {

    krpano.call("show_map_desktop");

    button.classList.add("active");

    button.title = "Đóng map mini";

  }

}



// Helper function to get krpano instance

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



/**

 * Navigates to a specific scene in the krpano viewer

 * @param {string} sceneName - The name of the scene to navigate to

 */

function navigateToScene(sceneName) {

  const krpano = getKrPanoInstance();

  if (krpano) {

    krpano.call(`loadscene(${sceneName}, null, MERGE, BLEND(1));`);

    console.log(`Navigated to scene: ${sceneName}`);

    document.getElementById('rotation').style.zIndex = '-99';

  } else {

    console.error("Krpano instance not found");

  }

}



/**

 * Gets the krpano instance

 * @returns {Object} The krpano instance

 */

function getKrPanoInstance() {

  if (window.krpano) {

    return window.krpano;

  }



  // Try to get the krpano instance from the embedpano object

  if (document.getElementById("pano")) {

    return document.getElementById("pano").contentWindow.krpano;

  }



  // Try to get it from the API

  if (typeof getKrPanoObj === "function") {

    return getKrPanoObj();

  }



  return null;

}



// Xử lý nút có sub-menu

document.addEventListener("DOMContentLoaded", function () {

  // Tìm tất cả các nút có sub-menu

  const buttonsWithSubs = document.querySelectorAll(

    ".bottom-nav-btn.has-sub-buttons"

  );



  // Thêm sự kiện click cho mỗi nút

  buttonsWithSubs.forEach((button) => {

    button.addEventListener("click", function (e) {

      // Ngăn chặn sự kiện click lan tỏa

      e.stopPropagation();



      // Tìm container cha

      const container = this.closest(".bottom-nav-item-container");



      // Kiểm tra xem có đang active không

      const isActive = container.classList.contains("active");



      // Cập nhật thuộc tính ARIA

      this.setAttribute("aria-expanded", !isActive);



      // Đóng tất cả các menu con khác

      document

        .querySelectorAll(".bottom-nav-item-container")

        .forEach((cont) => {

          if (cont !== container) {

            cont.classList.remove("active");

            const btn = cont.querySelector(".bottom-nav-btn");

            if (btn) btn.setAttribute("aria-expanded", "false");

          }

        });



      // Toggle trạng thái active

      if (isActive) {

        container.classList.remove("active");

      } else {

        container.classList.add("active");

      }

    });

  });



  // Đóng menu khi click ra ngoài

  document.addEventListener("click", function (e) {

    if (!e.target.closest(".bottom-nav-item-container")) {

      document

        .querySelectorAll(".bottom-nav-item-container")

        .forEach((container) => {

          container.classList.remove("active");

          const btn = container.querySelector(".bottom-nav-btn");

          if (btn) btn.setAttribute("aria-expanded", "false");

        });

    }

  });



  // Xử lý click cho các nút con

  const subButtons = document.querySelectorAll(".sub-nav-btn");

  subButtons.forEach((button) => {

    button.addEventListener("click", function (e) {

      e.stopPropagation(); // Ngăn chặn sự kiện lan tỏa



      // Đóng menu sau khi click

      const container = this.closest(".bottom-nav-item-container");

      setTimeout(() => {

        container.classList.remove("active");

        const mainBtn = container.querySelector(".bottom-nav-btn");

        if (mainBtn) mainBtn.setAttribute("aria-expanded", "false");

      }, 300); // Delay nhỏ để người dùng thấy hiệu ứng click

    });

  });



  // Kiểm tra thiết bị

  function isMobileDevice() {

    return (

      window.innerWidth <= 768 ||

      "ontouchstart" in window ||

      navigator.maxTouchPoints > 0 ||

      navigator.msMaxTouchPoints > 0

    );

  }



  // Điều chỉnh hành vi dựa trên thiết bị

  if (isMobileDevice()) {

    console.log("Mobile device detected, using click behavior");

    // Đã xử lý ở trên với sự kiện click

  } else {

    console.log("Desktop device detected, using hover behavior");

    // Hover behavior được xử lý bằng CSS

  }

});



// tiện ích

// Add this to your existing scripts

document.addEventListener("DOMContentLoaded", function () {

  // Get elements

  const amenitiesButton = document.querySelector('button[title="Tiện ích"]');

  const amenitiesPanel = document.getElementById("amenities-menu-panel");

  const closeButton = document.querySelector(".amenities-close-button");

  const categories = document.querySelectorAll(".amenities-category");

  const amenityItems = document.querySelectorAll(".amenities-item");



  // Open amenities panel when clicking the button

  amenitiesButton.addEventListener("click", function () {

    amenitiesPanel.classList.add("open");

  });



  // Close amenities panel

  closeButton.addEventListener("click", function () {

    amenitiesPanel.classList.remove("open");

  });



  // Switch between categories

  categories.forEach((category) => {

    category.addEventListener("click", function () {

      // Remove active class from all categories

      categories.forEach((cat) => cat.classList.remove("active"));



      // Add active class to clicked category

      this.classList.add("active");



      // Get category data

      const categoryData = this.getAttribute("data-category");



      // Hide all item groups

      document.querySelectorAll(".amenities-items").forEach((group) => {

        group.classList.remove("active");

      });



      // Show the selected category items

      document

        .querySelector(`.amenities-items[data-items="${categoryData}"]`)

        .classList.add("active");

    });

  });



  // Handle amenity item clicks




  // Close panel when clicking outside

  document.addEventListener("click", function (e) {

    if (

      amenitiesPanel.classList.contains("open") &&

      !amenitiesPanel.contains(e.target) &&

      e.target !== amenitiesButton &&

      !amenitiesButton.contains(e.target)

    ) {

      amenitiesPanel.classList.remove("open");

    }

  });

});



// Add the iframe popup functions

function openIframePopup(url, size = "large") {

  let iframeContainer = document.getElementById("iframe-popup-container");



  if (iframeContainer.style.display === "none") {

    const closeButton = document.createElement("button");

    closeButton.className = "iframe-popup-close-button";

    closeButton.innerHTML = "×";

    closeButton.setAttribute("aria-label", "Close");

    closeButton.style.position = "absolute";

    closeButton.style.top = "20px";

    closeButton.style.right = "20px";

    closeButton.style.fontSize = "2rem";

    closeButton.style.color = "#fff";

    closeButton.style.background = "none";

    closeButton.style.border = "none";

    closeButton.style.cursor = "pointer";

    closeButton.style.lineHeight = "1";



    closeButton.addEventListener("click", closeIframePopup);



    const iframe = document.createElement("iframe");

    iframe.id = "content-popup-iframe";

    iframe.src = url;

    iframe.style.border = "none";

    iframe.style.borderRadius = "5px";



    let width = "80%";

    let height = "80%";

    if (size === "medium") {

      width = "60%";

      height = "70%";

    } else if (size === "small") {

      width = "40%";

      height = "60%";

    } else if (size === "full") {

      width = "95%";

      height = "95%";

    }

    iframe.style.width = width;

    iframe.style.height = height;



    // Clear previous content

    iframeContainer.innerHTML = "";



    iframeContainer.appendChild(closeButton);

    iframeContainer.appendChild(iframe);

    iframeContainer.style.display = "flex";



    iframeContainer.addEventListener("click", (e) => {

      if (e.target === iframeContainer) {

        closeIframePopup();

      }

    });

  } else {

    const iframe = iframeContainer.querySelector("#content-popup-iframe");

    if (iframe && iframe.src !== url) {

      iframe.src = url;

    }



    let width = "80%";

    let height = "80%";

    if (size === "medium") {

      width = "60%";

      height = "70%";

    } else if (size === "small") {

      width = "40%";

      height = "60%";

    } else if (size === "full") {

      width = "95%";

      height = "95%";

    }



    if (iframe) {

      iframe.style.width = width;

      iframe.style.height = height;

    }

  }



  requestAnimationFrame(() => {

    iframeContainer.style.opacity = "1";

  });

}



function closeIframePopup() {

  const iframeContainer = document.getElementById("iframe-popup-container");

  if (iframeContainer) {

    iframeContainer.style.opacity = "0";

    iframeContainer.addEventListener(

      "transitionend",

      () => {

        if (iframeContainer.style.opacity === "0") {

          iframeContainer.style.display = "none";

          iframeContainer.innerHTML = "";

        }

      },

      { once: true }

    );

  }

}



// Amenities Modal Functionality

document.addEventListener("DOMContentLoaded", function () {

  // Get elements

  const amenitiesButton = document.getElementById("amenities-button");

  const amenitiesModal = document.getElementById("amenities-modal");

  const closeButton = document.getElementById("amenities-close-btn");




  // Open amenities modal

  amenitiesButton.addEventListener("click", function () {

    amenitiesModal.classList.add("open");

  });



  // Close amenities modal

  function closeAmenitiesModal() {

    const modal = document.querySelector(".amenities-modal");

    modal.style.animation = "modalSlideOut 0.3s ease-in forwards";

    setTimeout(() => {

      amenitiesModal.classList.remove("open");

      modal.style.animation = "";

    }, 300);

  }



  closeButton.addEventListener("click", closeAmenitiesModal);



  // Handle amenity card clicks




  // Close modal when clicking outside

  amenitiesModal.addEventListener("click", function (e) {

    if (e.target === this) {

      closeAmenitiesModal();

    }

  });



  // Close modal with Escape key

  document.addEventListener("keydown", function (e) {

    if (e.key === "Escape" && amenitiesModal.classList.contains("open")) {

      closeAmenitiesModal();

    }

  });

});





// Function to show Bootstrap modal from krpano

function showModal(modalId) {

  console.log("showModal called with modalId:", modalId);



  // Get the modal element

  const modalElement = document.getElementById(modalId);

  if (!modalElement) {

    console.error("Modal element not found:", modalId);

    return false;

  }



  // Tối ưu: Chỉ tải iframe khi modal được mở

  const iframe = modalElement.querySelector('iframe');

  if (iframe && iframe.hasAttribute('data-src') && !iframe.hasAttribute('src')) {

    // Sử dụng data-src để lazy load iframe

    iframe.setAttribute('src', iframe.getAttribute('data-src'));

  }



  try {

    // Tối ưu: Sử dụng requestAnimationFrame để tránh blocking main thread

    requestAnimationFrame(() => {

      // Create Bootstrap modal instance and show it

      const modal = new bootstrap.Modal(modalElement);

      console.log("Bootstrap modal instance created");



      // Tối ưu: Thêm timeout nhỏ để tránh jank khi hiển thị modal

      setTimeout(() => {

        modal.show();

        console.log("Modal show() called");

      }, 10);

    });

  } catch (error) {

    console.error("Error showing modal:", error);

  }



  // Return false to prevent default krpano behavior

  return false;

}



// Function to close iframe modal from inside iframe

function closeIframe() {

  // Find which modal is currently open

  const modalIds = ['donLapModal', 'shopHouseModal', 'onsenModal'];



  for (const modalId of modalIds) {

    const modalElement = document.getElementById(modalId);

    if (modalElement) {

      const modalInstance = bootstrap.Modal.getInstance(modalElement);

      if (modalInstance) {

        modalInstance.hide();

        break;

      }

    }

  }

}



// Make closeIframe function available globally

window.closeIframe = closeIframe;



// Test function to show modal from console

function testShowModal(modalId = 'donLapModal') {

  console.log("Testing modal with ID:", modalId);

  showModal(modalId);

  return "Test function executed";

}



// Function specifically for krpano to call

function krpanoShowModal(modalId) {

  console.log("krpanoShowModal called with:", modalId);

  return showModal(modalId);

}

// Make sure it's globally available

window.krpanoShowModal = krpanoShowModal;

function closeZoomModal() {
  document.getElementById('imageZoomModal').style.display = "none";

  // Restore scrolling
  document.body.style.overflow = '';
}


// Modal tiện ích   
class AmenitiesLightbox {
  constructor() {
    this.lightbox = document.getElementById('lightbox');
    this.lightboxImg = document.getElementById('lightbox-img');
    this.lightboxTitle = document.getElementById('lightbox-title');
    this.currentImageSpan = document.getElementById('current-image');
    this.totalImagesSpan = document.getElementById('total-images');
    this.closeBtn = document.querySelector('.lightbox-close');
    this.prevBtn = document.querySelector('.lightbox-prev');
    this.nextBtn = document.querySelector('.lightbox-next');

    this.amenityCards = document.querySelectorAll('.amenity-card');
    this.currentIndex = 0;
    this.images = [];

    this.init();
  }

  init() {
    this.amenityCards.forEach((card, index) => {
      const img = card.querySelector('img');
      const title = card.querySelector('.amenity-label').textContent;

      this.images.push({
        src: img.src,
        alt: img.alt,
        title: title
      });
    });

    this.totalImagesSpan.textContent = this.images.length;

    this.addEventListeners();
  }

  addEventListeners() {
    this.amenityCards.forEach((card, index) => {
      card.addEventListener('click', () => {
        this.openLightbox(index);
      });
    });

    this.closeBtn.addEventListener('click', () => {
      this.closeLightbox();
    });

    this.prevBtn.addEventListener('click', () => {
      this.prevImage();
    });

    this.nextBtn.addEventListener('click', () => {
      this.nextImage();
    });

    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (this.lightbox.classList.contains('active')) {
        switch (e.key) {
          case 'Escape':
            this.closeLightbox();
            break;
          case 'ArrowLeft':
            this.prevImage();
            break;
          case 'ArrowRight':
            this.nextImage();
            break;
        }
      }
    });
  }

  openLightbox(index) {
    this.currentIndex = index;
    this.updateLightboxContent();
    this.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    this.updateLightboxContent();
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this.updateLightboxContent();
  }

  updateLightboxContent() {
    const currentImage = this.images[this.currentIndex];

    this.lightboxImg.src = currentImage.src;
    this.lightboxImg.alt = currentImage.alt;
    this.lightboxTitle.textContent = currentImage.title;
    this.currentImageSpan.textContent = this.currentIndex + 1;

    this.lightboxImg.style.opacity = '0';
    this.lightboxImg.onload = () => {
      this.lightboxImg.style.opacity = '1';

      const imageHeight = this.lightboxImg.offsetHeight;
      const content = document.querySelector('.lightbox-content');
      content.style.position = 'relative';
      content.style.height = `${imageHeight}px`;

      this.prevBtn.style.top = '50%';
      this.nextBtn.style.top = '50%';
      this.prevBtn.style.transform = 'translateY(-50%)';
      this.nextBtn.style.transform = 'translateY(-50%)';
    };
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AmenitiesLightbox();
});

