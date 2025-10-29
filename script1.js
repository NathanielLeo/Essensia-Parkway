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

  // Make sure showModal is accessible globally for krpano
  if (typeof window.showModal === 'undefined') {
    console.log("Making showModal available globally for krpano");
    window.showModal = showModal;
  }
  
  // Add event listener for test button
  const testButton = document.getElementById('testModalButton');
  if (testButton) {
    console.log("Test button found, adding event listener");
    testButton.addEventListener('click', () => {
      console.log("Test button clicked");
      showModal('donLapModal');
    });
  } else {
    console.log("Test button not found");
  }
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
    krpano.call("hide_map_destop");
    button.classList.remove("active");
    button.title = "Mở map mini";
  } else {
    krpano.call("show_map_destop");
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

// tính năng cho nút tìm kiếm
document.addEventListener("DOMContentLoaded", function () {
  console.log("Script.js search initialization");

  // Lấy các element
  const searchBtn = document.getElementById("showSearchBtn");
  const searchContainer = document.getElementById("searchContainer");
  const searchCloseBtn = document.getElementById("searchCloseBtn");
  const searchBox = document.getElementById("search");
  const suggestions = document.getElementById("suggestions");

  console.log("Elements found in script.js:", {
    searchBtn: !!searchBtn,
    searchContainer: !!searchContainer,
    searchCloseBtn: !!searchCloseBtn,
    searchBox: !!searchBox,
    suggestions: !!suggestions,
  });

  // Thêm event listener cho nút tìm kiếm
  if (searchBtn) {
    searchBtn.addEventListener("click", function (event) {
      console.log("Search button clicked from script.js");
      event.preventDefault();
      event.stopPropagation();

      if (searchContainer) {
        // Nếu đang hiển thị, thêm class hiding trước khi ẩn
        if (searchContainer.classList.contains("visible")) {
          // Thêm class hiding để chạy animation ẩn
          searchContainer.classList.add("hiding");
          
          // Đợi animation hoàn thành rồi mới ẩn hoàn toàn
          setTimeout(() => {
            searchContainer.classList.remove("visible");
            searchContainer.classList.remove("hiding");
            
            // Xóa nội dung input
            if (searchBox) {
              searchBox.value = "";
            }
            
            // Ẩn suggestions
            if (suggestions) {
              suggestions.innerHTML = "";
              suggestions.classList.remove("show");
              suggestions.style.display = "none";
            }
          }, 300); // Thời gian bằng với thời gian của animation
        } else {
          // Hiển thị search container
          searchContainer.classList.add("visible");
          console.log("Search container visible:", searchContainer.classList.contains("visible"));
          
          // Focus vào ô input sau khi animation hoàn thành
          if (searchBox) {
            setTimeout(() => searchBox.focus(), 300);
          }
        }
      } else {
        console.error("Search container not found");
      }
    });
  } else {
    console.error("Search button not found");
  }

  // Thêm event listener cho nút đóng
  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", function() {
      console.log("Search close button clicked");
      if (searchContainer) {
        // Thêm class hiding để chạy animation ẩn
        searchContainer.classList.add("hiding");
        
        // Đợi animation hoàn thành rồi mới ẩn hoàn toàn
        setTimeout(() => {
          searchContainer.classList.remove("visible");
          searchContainer.classList.remove("hiding");
          
          // Xóa nội dung input
          if (searchBox) {
            searchBox.value = "";
          }
          
          // Ẩn suggestions
          if (suggestions) {
            suggestions.innerHTML = "";
            suggestions.classList.remove("show");
            suggestions.style.display = "none";
          }
        }, 300); // Thời gian bằng với thời gian của animation
      }
    });
  }

  // Đóng search khi nhấn ESC
  document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && searchContainer && searchContainer.classList.contains("visible")) {
      // Thêm class hiding để chạy animation ẩn
      searchContainer.classList.add("hiding");
      
      // Đợi animation hoàn thành rồi mới ẩn hoàn toàn
      setTimeout(() => {
        searchContainer.classList.remove("visible");
        searchContainer.classList.remove("hiding");
        
        // Xóa nội dung input
        if (searchBox) {
          searchBox.value = "";
        }
        
        // Ẩn suggestions
        if (suggestions) {
          suggestions.innerHTML = "";
          suggestions.classList.remove("show");
          suggestions.style.display = "none";
        }
      }, 300); // Thời gian bằng với thời gian của animation
    }
  });

  // Đóng search khi click ra ngoài
  document.addEventListener("click", function(event) {
    if (searchContainer && 
        searchContainer.classList.contains("visible") && 
        !searchContainer.contains(event.target) && 
        event.target !== searchBtn && 
        !searchBtn.contains(event.target)) {
      
      searchContainer.classList.remove("visible");
      if (searchBox) {
        searchBox.value = "";
      }
      if (suggestions) {
        suggestions.innerHTML = "";
        suggestions.classList.remove("show");
      }
    }
  });
});

  // Add the iframe popup functions
  function openIframePopup(url, size = 'large') {
    let iframeContainer = document.getElementById('iframe-popup-container');
    
    if (iframeContainer.style.display === 'none') {
      const closeButton = document.createElement('button');
      closeButton.className = 'iframe-popup-close-button';
      closeButton.innerHTML = '×';
      closeButton.setAttribute('aria-label', 'Close');
      closeButton.style.position = 'absolute';
      closeButton.style.top = '20px';
      closeButton.style.right = '20px';
      closeButton.style.fontSize = '2rem';
      closeButton.style.color = '#fff';
      closeButton.style.background = 'none';
      closeButton.style.border = 'none';
      closeButton.style.cursor = 'pointer';
      closeButton.style.lineHeight = '1';

      closeButton.addEventListener('click', closeIframePopup);

      const iframe = document.createElement('iframe');
      iframe.id = 'content-popup-iframe';
      iframe.src = url;
      iframe.style.border = 'none';
      iframe.style.borderRadius = '5px';

      let width = '80%';
      let height = '80%';
      if (size === 'medium') {
        width = '60%'; height = '70%';
      } else if (size === 'small') {
        width = '40%'; height = '60%';
      } else if (size === 'full') {
        width = '95%'; height = '95%';
      }
      iframe.style.width = width;
      iframe.style.height = height;

      // Clear previous content
      iframeContainer.innerHTML = '';
      
      iframeContainer.appendChild(closeButton);
      iframeContainer.appendChild(iframe);
      iframeContainer.style.display = 'flex';

      iframeContainer.addEventListener('click', (e) => {
        if (e.target === iframeContainer) {
          closeIframePopup();
        }
      });
    } else {
      const iframe = iframeContainer.querySelector('#content-popup-iframe');
      if (iframe && iframe.src !== url) {
        iframe.src = url;
      }
      
      let width = '80%'; let height = '80%';
      if (size === 'medium') { width = '60%'; height = '70%'; }
      else if (size === 'small') { width = '40%'; height = '60%'; }
      else if (size === 'full') { width = '95%'; height = '95%'; }
      
      if (iframe) {
        iframe.style.width = width; 
        iframe.style.height = height;
      }
    }

    requestAnimationFrame(() => {
      iframeContainer.style.opacity = '1';
    });
  }

  function closeIframePopup() {
    const iframeContainer = document.getElementById('iframe-popup-container');
    if (iframeContainer) {
      iframeContainer.style.opacity = '0';
      iframeContainer.addEventListener('transitionend', () => {
        if (iframeContainer.style.opacity === '0') {
          iframeContainer.style.display = 'none';
          iframeContainer.innerHTML = '';
        }
      }, { once: true });
    }
  }

// Amenities Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const amenitiesButton = document.getElementById('amenities-button');
    const amenitiesModal = document.getElementById('amenities-modal');
    const closeButton = document.getElementById('amenities-close-btn');
    const amenityCards = document.querySelectorAll('.amenity-card');
    
    // Open amenities modal
    amenitiesButton.addEventListener('click', function() {
        amenitiesModal.classList.add('open');
    });
    
    // Close amenities modal
    function closeAmenitiesModal() {
        const modal = document.querySelector('.amenities-modal');
        modal.style.animation = 'modalSlideOut 0.3s ease-in forwards';
        setTimeout(() => {
            amenitiesModal.classList.remove('open');
            modal.style.animation = '';
        }, 300);
    }
    
    closeButton.addEventListener('click', closeAmenitiesModal);
    
    
function navigateToScene(sceneName) {
  const krpano = getKrPanoInstance();
  if (krpano) {
    krpano.call(`loadscene(${sceneName}, null, MERGE, BLEND(1));`);
    console.log(`Navigated to scene: ${sceneName}`);
  } else {
    console.error("Krpano instance not found");
  }
}

  // Handle amenity item clicks
  amenityItems.forEach((item) => {
    item.addEventListener("click", function () {
      const scene = this.getAttribute("data-scene");
      if (scene) {
        // Close the panel
        amenitiesPanel.classList.remove("open");

        // Navigate to the scene
        setTimeout(() => {
          navigateToScene(scene);
        }, 300);
      }
    });
  });
  
    // Handle amenity card clicks
    amenityCards.forEach(card => {
        card.addEventListener('click', function() {
            const scene = this.getAttribute('data-scene');
            if (scene) {
                // Close the modal
                closeAmenitiesModal();
                
                // Navigate to the scene
                setTimeout(() => {
                    navigateToScene(scene);
                }, 300);
            }
        });
    });
    
    // Close modal when clicking outside
    amenitiesModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeAmenitiesModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && amenitiesModal.classList.contains('open')) {
            closeAmenitiesModal();
        }
    });
  } );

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
