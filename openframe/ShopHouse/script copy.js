// Loadding pages

window.addEventListener("load", function () {

  setTimeout(function () {

    var loadingScreen = document.getElementById("loadingScreen");

    if (loadingScreen.style.opacity !== "0") {

      loadingScreen.style.opacity = "0";

      setTimeout(function () {

        loadingScreen.style.display = "none";

      }, 100);

    }

  }, 1000);

});



document.addEventListener("DOMContentLoaded", () => {

  // Load default data when page loads

  loadDefaultData();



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



  // Handle bottom navigation with animation

  const bottomNavBtns = document.querySelectorAll(".bottom-nav-btn");

  let currentContentId = "content-1"; // Set your initial content ID



  bottomNavBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      // Remove active class from all buttons

      bottomNavBtns.forEach((b) => b.classList.remove("active"));

      // Add active class to clicked button

      btn.classList.add("active");



      const targetContentId = `content-${index + 1}`; // Adjust based on your content IDs



      if (currentContentId !== targetContentId) {

        switchContent(currentContentId, targetContentId);

        currentContentId = targetContentId;

      }



      console.log("Switched to tab:", btn.querySelector("span").textContent);

    });

  });



  // Set first bottom navigation button as active by default

  bottomNavBtns[0].classList.add("active");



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



      // Đóng tất cả các menu con khác

      document

        .querySelectorAll(".bottom-nav-item-container")

        .forEach((cont) => {

          if (cont !== container) {

            cont.classList.remove("active");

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



  // Đóng tất cả các menu con khi click ra ngoài

  document.addEventListener("click", function (e) {

    if (!e.target.closest(".bottom-nav-item-container")) {

      document

        .querySelectorAll(".bottom-nav-item-container")

        .forEach((container) => {

          container.classList.remove("active");

        });

    }

  });



  // Xử lý click cho các nút con

  const subButtons = document.querySelectorAll(".sub-nav-btn");

  subButtons.forEach((button) => {

    button.addEventListener("click", function (e) {

      e.stopPropagation(); // Ngăn chặn sự kiện lan tỏa



      // Xử lý hành động khi click vào nút con

      const buttonTitle = this.getAttribute("title");

      console.log(`Clicked on sub-button: ${buttonTitle}`);



      // Thêm code xử lý tương ứng với từng nút con

      if (buttonTitle === "Song lập") {

        // Xử lý khi click vào nút Song lập

        console.log("Handling Song lập action");

        // Ví dụ: loadScene('scene_songlap');

      } else if (buttonTitle === "Đơn lập") {

        // Xử lý khi click vào nút Đơn lập

        console.log("Handling Đơn lập action");

        // Ví dụ: loadScene('scene_donlap');

      }



      // Đóng menu sau khi click

      const container = this.closest(".bottom-nav-item-container");

      container.classList.remove("active");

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



document.addEventListener("DOMContentLoaded", () => {

  // --- Elements Selection ---

  const menuContainer = document.getElementById("menuContainer");

  const svgOverlay = document.querySelector(".svg-overlay");

  const closeButton = document.querySelector(".close-button");

  const backButton = document.querySelector(".back-button");

  const propertyTitle = document.getElementById("propertyTitle");



  // --- Data Management ---

  let propertyData = null;

  let isLoadingData = false;

  const dataFilePath = "dataShopHouse.json";



  // --- Core Functions ---



  // Function to close the menu

  function closeMenu() {

    menuContainer.classList.remove("active");

    setTimeout(() => {

      if (!menuContainer.classList.contains("active")) {

        menuContainer.style.display = "none";

      }

    }, 400);

  }



  // Back button functionality - reset to default content

  if (backButton) {

    backButton.addEventListener("click", function () {

      // Hiển thị thông tin mặc định khi nhấn nút back

      const subtitleElement = document.querySelector(".subtitle");

      subtitleElement.innerHTML = "default";

      showDefaultContent();

    });

  }



  // Function to show default content

  function showDefaultContent() {

    const defaultContent = document.getElementById("defaultContent");

    const floorImageContainer = document.querySelector(

      ".floor-image-container"

    );



    if (!defaultContent) return;



    // Fade out current content

    defaultContent.style.opacity = "0";



    // After fade out, update with default content

    setTimeout(() => {

      // Set title

      const titleElement = document.querySelector(".title");

      if (titleElement) {

        titleElement.textContent = "SONG LẬP";

      }



      // Set detail values

      document

        .querySelectorAll(".detail-value[data-detail-key]")

        .forEach((span) => {

          const key = span.getAttribute("data-detail-key");

          if (key === "tongDienTich") {

            span.textContent = "234M²";

          } else if (key === "soLuong") {

            span.textContent = "03";

          }

        });



      // Show SỐ LƯỢNG field and ensure it's on the right

      const detailItems = document.querySelectorAll(".detail-item");

      detailItems.forEach((item) => {

        const label = item.querySelector(".detail-label");

        const value = item.querySelector(".detail-value");



        if (label && label.textContent.includes("SỐ LƯỢNG")) {

          item.style.display = "block";

          item.style.order = "2"; // Đặt order để đảm bảo nó nằm bên phải



          // Căn trái label, căn phải value

          label.style.textAlign = "left";

          label.style.float = "left";

          if (value) {

            value.style.textAlign = "right";

            value.style.float = "right";

          }

        } else if (label && label.textContent.includes("TỔNG DIỆN TÍCH")) {

          item.style.order = "1"; // Đặt order để đảm bảo nó nằm bên trái



          // Căn trái label, căn phải value

          label.style.textAlign = "left";

          label.style.float = "left";

          if (value) {

            value.style.textAlign = "right";

            value.style.float = "right";

          }

        }

      });



      // Đảm bảo container của detail items sử dụng flexbox

      const detailContainer = document.querySelector(".detail-container");

      if (detailContainer) {

        detailContainer.style.display = "flex";

        detailContainer.style.justifyContent = "space-between";

        detailContainer.style.width = "100%";

      }



      // Show description

      const descriptionElement = document.querySelector(".description-text");

      if (descriptionElement) {

        descriptionElement.innerHTML = `

        Lấy cảm hứng từ “Sweety Bee” - những chú ong năng động và chăm chỉ,

        những căn nhà phố thương mại Essensia Parkway sở hữu thiết kế mở

        linh hoạt, nội thất sang trọng, vừa mang lại giá trị giao thương náo

        nhiệt, vừa đong đầy xúc cảm để là nhà.

      `;

        descriptionElement.style.display = "block";

      }



      // Hide floor image

      if (floorImageContainer) {

        floorImageContainer.style.display = "none";

      }



      // Reset action button

      const actionButton = document.querySelector(

        '.action-button[data-link-key="link360"]'

      );

      if (actionButton) {

        actionButton.setAttribute(

          "data-link",

          "https://example.com/vr360/bietthusonglap"

        );

        actionButton.disabled = false;

      }



      // Fade content back in

      defaultContent.style.opacity = "1";

    }, 300);



    // Make sure menu is visible

    menuContainer.style.display = "block";

    setTimeout(() => {

      menuContainer.classList.add("active");

    }, 10);

  }



  // Function to fetch JSON data

  async function loadPropertyData() {

    if (propertyData || isLoadingData) return propertyData;



    isLoadingData = true;

    console.log("Fetching data from:", dataFilePath);

    try {

      const response = await fetch(dataFilePath);

      if (!response.ok) {

        throw new Error(

          `HTTP error! status: ${response.status} for ${dataFilePath}`

        );

      }

      propertyData = await response.json();

      console.log("Data loaded successfully");

      return propertyData;

    } catch (error) {

      console.error("Error loading JSON data:", error);

      propertyData = {};

      return null;

    } finally {

      isLoadingData = false;

    }

  }



  // Function to open menu with data for a specific path ID

  function openMenuWithData(pathId) {

    // Map path IDs to data keys in dataShopHouse.json

    const pathToDataMap = {

      1: "ground_floor",

      2: "floor1",

      3: "floor2",

      "T1-P01": "ground_floor", // Thêm mapping cho các ID cụ thể

      "T1-P02": "ground_floor",

    };



    console.log("Opening menu with pathId:", pathId);



    const menuContainer = document.getElementById("menuContainer");

    const defaultContent = document.getElementById("defaultContent");

    const floorImageContainer = document.querySelector(

      ".floor-image-container"

    );

    const svgOverlay =

      document.querySelector(".svg-overlay.active") ||

      document.querySelector(".svg-overlay");



    // Hide SỐ LƯỢNG field

    const detailItems = document.querySelectorAll(".detail-item");

    detailItems.forEach((item) => {

      const label = item.querySelector(".detail-label");

      if (label && label.textContent.includes("SỐ LƯỢNG")) {

        item.style.display = "none";

      }

    });



    if (!menuContainer || !defaultContent) {

      console.error("Menu container or default content not found");

      return;

    }



    // First make sure the menu is visible

    menuContainer.style.display = "block";



    // Small delay to ensure display change takes effect before adding active class

    setTimeout(() => {

      menuContainer.classList.add("active");

    }, 10);



    // Fetch data and update menu content

    fetch("dataShopHouse.json")

      .then((response) => {

        if (!response.ok) {

          throw new Error(`HTTP error! status: ${response.status}`);

        }

        return response.json();

      })

      .then((data) => {

        console.log("Data loaded:", data);



        const dataKey = pathToDataMap[pathId];

        const pathData = dataKey ? data[dataKey] : null;



        console.log("Path data found:", pathData);



        // Tạo điểm chấm đỏ nếu có SVG overlay và dữ liệu paths

        if (svgOverlay && pathData && pathData.paths) {

          console.log("Creating red points for SVG overlay");

          createAndManagePaths(pathData, svgOverlay);



          // Tìm dữ liệu path cụ thể để hiển thị

          const specificPathData = pathData.paths.find((p) => p.id === pathId);

          if (specificPathData && specificPathData.d) {

            // Nếu đã có path đang hiển thị, ẩn nó đi

            if (currentActivePathId && currentActivePathId !== pathId) {

              hidePathById(

                currentActivePathId,

                svgOverlay.querySelector("svg")

              );

            }



            // Hiển thị path mới

            showPathById(

              pathId,

              specificPathData.d,

              svgOverlay.querySelector("svg")

            );

            currentActivePathId = pathId;

          }

        } else {

          console.warn(

            "Cannot create red points: SVG overlay or path data missing"

          );

        }



        if (pathData) {

          // Fade out current content

          defaultContent.style.transition = "opacity 0.3s ease";

          defaultContent.style.opacity = "0";



          // After fade out, update content and fade back in

          setTimeout(() => {

            // Update title with smaller floor number below

            const titleElement = defaultContent.querySelector(".title");

            if (titleElement && pathData.title) {

              // Create or update subtitle element

              let subtitleElement = defaultContent.querySelector(".subtitle");

              if (!subtitleElement) {

                subtitleElement = document.createElement("div");

                subtitleElement.className = "subtitle";

                titleElement.parentNode.insertBefore(

                  subtitleElement,

                  titleElement.nextSibling

                );

              }



              // Set content

              titleElement.textContent = pathData.subtitle || "Shop House";

              subtitleElement.textContent = pathData.title;

            }



            // Update tongDienTich field

            const dienTichElement = defaultContent.querySelector(

              '[data-detail-key="tongDienTich"]'

            );

            if (dienTichElement && pathData.tongDienTich) {

              dienTichElement.textContent = pathData.tongDienTich;

            }



            // Hide description for floor views

            const descriptionElement =

              defaultContent.querySelector(".description-text");

            if (descriptionElement) {

              descriptionElement.style.display = "none";

            }



            // Show floor image if available

            if (floorImageContainer && pathData.image) {

              const floorImage =

                floorImageContainer.querySelector(".floor-plan-img") ||

                document.createElement("img");



              if (!floorImageContainer.querySelector(".floor-plan-img")) {

                floorImage.className = "floor-plan-img";

                floorImageContainer.appendChild(floorImage);

              }



              floorImage.src = pathData.image;

              floorImage.alt = pathData.title || "Floor plan";

              floorImageContainer.style.display = "block";

            }



            // Update action button link

            const actionButton = document.querySelector(

              '.action-button[data-link-key="link360"]'

            );

            if (actionButton && pathData.link360) {

              actionButton.setAttribute("data-link", pathData.link360);

              actionButton.disabled = false;

            }



            // Fade content back in

            defaultContent.style.opacity = "1";

          }, 300);

        } else {

          console.error("No data found for path ID:", pathId); // Debug log

          // If no data found, reset to default content

          showDefaultContent();

        }

      })

      .catch((error) => {

        console.error("Error loading path data:", error);

        // On error, reset to default content

        showDefaultContent();

      });

  }



  // Function to reset to default content (renamed to avoid confusion)

  function resetToDefaultContent() {

    // This function is now just a wrapper for showDefaultContent

    showDefaultContent();

  }



  // Close button click

  if (closeButton) {

    closeButton.addEventListener("click", closeMenu);

  }



  // Path Clicks

  if (svgOverlay) {

    svgOverlay.addEventListener("click", (event) => {

      const clickedPath = event.target.closest("path");

      if (clickedPath && clickedPath.id) {

        openMenuWithData(clickedPath.id);

      }

    });

  }



  // Action button clicks

  document.addEventListener("click", (event) => {

    const actionButton = event.target.closest(".action-button:not([disabled])");

    if (actionButton) {

      const link = actionButton.getAttribute("data-link");

      if (link) {

        console.log("Opening link:", link);

        window.open(link, "_blank");

      }

    }

  });



  // Preload data

  loadPropertyData();

});



// Add this to your existing script.js file



document.addEventListener("DOMContentLoaded", function () {

  // Map expansion functionality

  const miniMap = document.querySelector(".map_mini");

  const mapOverlay = document.querySelector(".map-overlay");

  const mapClose = document.querySelector(".map-close");

  const expandedMap = document.querySelector(".map-expanded");



  // Click on mini map to expand

  if (miniMap) {

    miniMap.addEventListener("click", function () {

      // Make sure expanded map has the same source

      expandedMap.src = this.src;



      // Show overlay with animation

      mapOverlay.classList.add("active");

      document.body.style.overflow = "hidden"; // Prevent scrolling

    });

  }



  // Close expanded map when clicking the close button

  if (mapClose) {

    mapClose.addEventListener("click", function (e) {

      e.stopPropagation(); // Prevent event from bubbling to overlay

      closeExpandedMap();

    });

  }



  // Close expanded map when clicking outside the image

  if (mapOverlay) {

    mapOverlay.addEventListener("click", function (e) {

      // Only close if clicking the overlay itself, not the image

      if (e.target === mapOverlay) {

        closeExpandedMap();

      }

    });

  }



  // Function to close the expanded map with animation

  function closeExpandedMap() {

    mapOverlay.classList.add("closing");



    // Wait for animation to complete before hiding

    setTimeout(() => {

      mapOverlay.classList.remove("active");

      mapOverlay.classList.remove("closing");

      document.body.style.overflow = ""; // Restore scrolling

    }, 300); // Match animation duration

  }



  // Prevent clicks on the expanded image from closing the overlay

  if (expandedMap) {

    expandedMap.addEventListener("click", function (e) {

      e.stopPropagation();

    });

  }



  // Handle ESC key to close expanded map

  document.addEventListener("keydown", function (e) {

    if (e.key === "Escape" && mapOverlay.classList.contains("active")) {

      closeExpandedMap();

    }

  });

});



// Function to load default data

async function loadDefaultData() {

  try {

    const response = await fetch("dataShopHouse.json");

    if (!response.ok) {

      throw new Error(`HTTP error! status: ${response.status}`);

    }

    const data = await response.json();



    // Get default data

    const defaultData = data.default;



    // Update menu content with default data

    if (defaultData) {

      // Update title

      const titleElement = document.querySelector('[data-detail-key="title"]');

      if (titleElement) titleElement.textContent = defaultData.title;



      // Update other fields

      document

        .querySelectorAll(".detail-value[data-detail-key]")

        .forEach((span) => {

          const key = span.getAttribute("data-detail-key");

          if (defaultData[key]) {

            span.textContent = defaultData[key];

          }

        });



      // Show description text for default view

      const descriptionElement = document.querySelector(".description-text");

      if (descriptionElement && defaultData.moTa) {

        descriptionElement.innerHTML = defaultData.moTa;

        descriptionElement.style.display = "block";

      }



      // Hide image container for default view

      const imageContainer =

        document.querySelector(".floor-image-container") ||

        document.querySelector(".menu-image-container");

      if (imageContainer) {

        imageContainer.style.display = "none";

      }



      // Update action button link

      const actionButton = document.querySelector(

        '.action-button[data-link-key="link360"]'

      );

      if (actionButton && defaultData.link360) {

        actionButton.setAttribute("data-link", defaultData.link360);

      }



      // Make menu visible

      const menuContainer = document.getElementById("menuContainer");

      if (menuContainer) {

        menuContainer.style.display = "block";

        menuContainer.classList.add("active");

      }

    }

  } catch (error) {

    console.error("Error loading default data:", error);

  }

}



// Add this function to your script.js file

function animateContentTransition(fromId, toId) {

  const fromElement = document.getElementById(fromId);

  const toElement = document.getElementById(toId);



  if (!fromElement || !toElement) return;



  // Hide the target element initially

  toElement.style.opacity = "0";

  toElement.style.transform = "translateY(20px)";

  toElement.style.display = "block";



  // Animate out the current element

  fromElement.style.transition = "opacity 0.5s ease, transform 0.5s ease";

  fromElement.style.opacity = "0";

  fromElement.style.transform = "translateY(-20px)";



  // After current element fades out, animate in the new element

  setTimeout(() => {

    fromElement.style.display = "none";



    // Animate letters if content has text nodes

    if (toElement.textContent.trim().length > 0) {

      animateLetters(toElement);

    }



    // Animate in the new element

    toElement.style.transition = "opacity 0.5s ease, transform 0.5s ease";

    toElement.style.opacity = "1";

    toElement.style.transform = "translateY(0)";

  }, 500);

}



// Function to animate letters with a staggered effect

function animateLetters(element) {

  // Get all text nodes in the element

  const textNodes = [];

  const walker = document.createTreeWalker(

    element,

    NodeFilter.SHOW_TEXT,

    null,

    false

  );



  let node;

  while ((node = walker.nextNode())) {

    if (node.textContent.trim().length > 0) {

      textNodes.push(node);

    }

  }



  // Process each text node

  textNodes.forEach((textNode) => {

    const text = textNode.textContent;

    const parent = textNode.parentNode;



    // Create a span for each letter

    const fragment = document.createDocumentFragment();



    [...text].forEach((letter, i) => {

      const span = document.createElement("span");

      span.textContent = letter;

      span.style.opacity = "0";

      span.style.display = "inline-block";

      span.style.transform = "translateY(20px)";

      span.style.transition = "opacity 0.3s ease, transform 0.3s ease";

      span.style.transitionDelay = `${i * 0.03}s`;



      // Add to fragment

      fragment.appendChild(span);



      // Animate in after a small delay

      setTimeout(() => {

        span.style.opacity = "1";

        span.style.transform = "translateY(0)";

      }, 10);

    });



    // Replace text node with the fragment

    parent.replaceChild(fragment, textNode);

  });

}



// Example usage - add this to your navigation or tab switching logic

function switchContent(fromId, toId) {

  console.log(`Switching from ${fromId} to ${toId}`);

  animateContentTransition(fromId, toId);



  // Add any additional logic needed when switching content

}



// Thêm hàm tạo và quản lý paths

function createAndManagePaths(data, svgContainer) {

  // Đảm bảo có SVG element

  let svgElement = svgContainer.querySelector("svg");

  if (!svgElement) {

    svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");

    svgElement.setAttribute("viewBox", "0 0 1920 1080");

    svgElement.setAttribute("preserveAspectRatio", "xMidYMid meet");

    svgContainer.appendChild(svgElement);

  }



  // Xóa các phần tử cũ

  const existingElements = svgElement.querySelectorAll(

    ".red-point, .point-text, path[data-id]"

  );

  existingElements.forEach((el) => el.remove());



  // Kiểm tra dữ liệu paths

  if (data && data.paths && Array.isArray(data.paths)) {

    console.log(

      `Tạo ${data.paths.length} paths cho dữ liệu:`,

      data.title || data.id

    );



    // Tạo paths và điểm

    data.paths.forEach((pathData) => {

      // Kiểm tra xem path có phải là path mẫu không

      const isDefaultPath = pathData.d === "M100 100L200 100L200 200L100 200Z";



      // Chỉ tạo path nếu có dữ liệu d và không phải path mẫu

      if (pathData.d && !isDefaultPath) {

        const path = document.createElementNS(

          "http://www.w3.org/2000/svg",

          "path"

        );

        path.setAttribute("d", pathData.d);

        path.setAttribute("stroke", "#a97c50");

        path.setAttribute("stroke-width", "2");

        path.setAttribute("fill", "rgba(169, 124, 80, 0.1)");

        path.setAttribute("data-id", pathData.id);

        path.style.zIndex = "3050";



        // Thêm sự kiện click

        path.addEventListener("click", () => {

          console.log(`Path clicked: ${pathData.id}`);

          openMenuWithData(pathData.id);

        });



        svgElement.appendChild(path);

      }



      // Tạo điểm đỏ nếu có tọa độ

    });

  } else {

    console.warn("Không tìm thấy dữ liệu paths hoặc paths không phải là mảng");

  }



  // Đảm bảo SVG container hiển thị

  svgContainer.style.display = "block";

  svgContainer.classList.add("active");

}



// Hàm hiển thị path theo ID

function showPathById(id, pathD, svgElement) {

  // Tạo path mới

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

  path.setAttribute("d", pathD);

  path.setAttribute("stroke", "#a97c50");

  path.setAttribute("stroke-width", "2");

  path.setAttribute("fill", "rgba(169, 124, 80, 0.1)");

  path.setAttribute("data-id", id);



  // Thêm hiệu ứng xuất hiện

  path.style.opacity = "0";

  svgElement.appendChild(path);



  // Kích hoạt hiệu ứng sau khi thêm vào DOM

  setTimeout(() => {

    path.style.transition = "opacity 0.3s ease";

    path.style.opacity = "1";

  }, 10);

}



// Thêm hàm để xử lý khi chuyển đổi layout

function closeMenuForLayoutSwitch() {

  // Đóng menu

  const menuContainer = document.getElementById("menuContainer");

  if (menuContainer) {

    menuContainer.classList.remove("active");

    setTimeout(() => {

      if (!menuContainer.classList.contains("active")) {

        menuContainer.style.display = "none";

      }

    }, 400);

  }



  // Xóa path đang hiển thị

  if (currentActivePathId) {

    const svgElement = document.querySelector(".svg-overlay.active svg");

    if (svgElement) {

      hidePathById(currentActivePathId, svgElement);

    }

    currentActivePathId = null;

  }

}



// Thêm hàm hiển thị infoBox nếu chưa có

function showInfoBox(event, content) {

  // Kiểm tra xem infoBox đã tồn tại chưa

  let infoBox = document.getElementById("infoBox");



  // Nếu chưa có, tạo mới

  if (!infoBox) {

    infoBox = document.createElement("div");

    infoBox.id = "infoBox";

    infoBox.className = "info-box";

    infoBox.innerHTML = `

      <div class="info-box-title"></div>

      <div class="info-row"><span class="label">Diện tích tim tường:</span> <span class="value dt-tim-tuong"></span></div>

      <div class="info-row"><span class="label">Diện tích thông thủy:</span> <span class="value dt-thong-thuy"></span></div>

      <div class="info-row"><span class="label">Diện tích sân vườn:</span> <span class="value dt-san-vuon"></span></div>

    `;

    document.body.appendChild(infoBox);

  }



  // Cập nhật nội dung

  infoBox.querySelector(".info-box-title").textContent =

    content.title || "Thông tin";

  infoBox.querySelector(".dt-tim-tuong").textContent =

    content.dtTimTuong || "-";

  infoBox.querySelector(".dt-thong-thuy").textContent =

    content.dtThongThuy || "-";

  infoBox.querySelector(".dt-san-vuon").textContent = content.dtSanVuon || "-";



  // Hiển thị và định vị

  infoBox.style.display = "block";

  infoBox.style.left = `${event.pageX + 10}px`;

  infoBox.style.top = `${event.pageY + 10}px`;

}



function hideInfoBox() {

  const infoBox = document.getElementById("infoBox");

  if (infoBox) {

    infoBox.style.display = "none";

  }

}



// Hàm để hiển thị các điểm path trong menu

function displayPathsInMenu(pathData) {

  // Tìm hoặc tạo container cho path display trong menu

  let menuContainer = document.getElementById("menuContainer");

  let pathContainer = menuContainer.querySelector(".menu-path-container");



  if (!pathContainer) {

    // Tạo container nếu chưa tồn tại

    pathContainer = document.createElement("div");

    pathContainer.className = "menu-path-container";



    // Tạo tiêu đề

    const pathTitle = document.createElement("div");

    pathTitle.className = "menu-path-title";

    pathTitle.textContent = "Vị trí các phòng";

    pathContainer.appendChild(pathTitle);



    // Tạo display area

    const pathDisplay = document.createElement("div");

    pathDisplay.className = "menu-path-display";

    pathContainer.appendChild(pathDisplay);



    // Thêm vào menu sau phần title

    const menuTitle = menuContainer.querySelector(".title");

    if (menuTitle && menuTitle.parentNode) {

      menuTitle.parentNode.insertBefore(pathContainer, menuTitle.nextSibling);

    } else {

      // Nếu không tìm thấy title, thêm vào đầu menu

      const menuContent = menuContainer.querySelector(".menu-content-wrapper");

      if (menuContent) {

        menuContent.prepend(pathContainer);

      }

    }

  }



  // Lấy display area

  const pathDisplay = pathContainer.querySelector(".menu-path-display");

  if (!pathDisplay) return;



  // Xóa các điểm cũ

  pathDisplay.innerHTML = "";



  // Tính toán kích thước của display area

  const displayWidth = pathDisplay.offsetWidth;

  const displayHeight = pathDisplay.offsetHeight;



  // Tìm giá trị min/max của x và y từ dữ liệu

  let minX = Infinity,

    maxX = -Infinity,

    minY = Infinity,

    maxY = -Infinity;



  pathData.paths.forEach((path) => {

    if (path.point) {

      minX = Math.min(minX, path.point.x);

      maxX = Math.max(maxX, path.point.x);

      minY = Math.min(minY, path.point.y);

      maxY = Math.max(maxY, path.point.y);

    }

  });



  // Thêm padding

  const padding = 20;

  minX -= padding;

  maxX += padding;

  minY -= padding;

  maxY += padding;



  // Tính tỷ lệ để scale các điểm vào display area

  const scaleX = displayWidth / (maxX - minX);

  const scaleY = displayHeight / (maxY - minY);



  // Tạo các điểm

  pathData.paths.forEach((path, index) => {

    if (path.point) {

      // Tính toán vị trí trong display area

      const x = (path.point.x - minX) * scaleX;

      const y = (path.point.y - minY) * scaleY;



      // Tạo điểm

      const point = document.createElement("div");

      point.className = "menu-path-point";

      point.textContent = (index + 1).toString();

      point.style.left = `${x}px`;

      point.style.top = `${y}px`;

      point.setAttribute("data-index", index);



      // Thêm sự kiện click

      point.addEventListener("click", () => {

        // Xóa active class từ tất cả các điểm

        const allPoints = pathDisplay.querySelectorAll(".menu-path-point");

        allPoints.forEach((p) => p.classList.remove("active"));



        // Thêm active class cho điểm được click

        point.classList.add("active");



        // Hiển thị thông tin chi tiết của phòng

        displayRoomDetails(pathData.paths[index]);

      });



      // Thêm vào display

      pathDisplay.appendChild(point);

    }

  });



  // Hiển thị container

  pathContainer.style.display = "block";

}



// Hàm để hiển thị thông tin chi tiết của phòng

function displayRoomDetails(roomData) {

  // Tìm hoặc tạo container cho thông tin phòng

  let menuContainer = document.getElementById("menuContainer");

  let roomDetailsContainer = menuContainer.querySelector(

    ".room-details-container"

  );



  if (!roomDetailsContainer) {

    // Tạo container nếu chưa tồn tại

    roomDetailsContainer = document.createElement("div");

    roomDetailsContainer.className = "room-details-container";



    // Thêm vào menu sau path container

    const pathContainer = menuContainer.querySelector(".menu-path-container");

    if (pathContainer && pathContainer.parentNode) {

      pathContainer.parentNode.insertBefore(

        roomDetailsContainer,

        pathContainer.nextSibling

      );

    } else {

      // Nếu không tìm thấy path container, thêm vào cuối menu

      const menuContent = menuContainer.querySelector(".menu-content-wrapper");

      if (menuContent) {

        menuContent.appendChild(roomDetailsContainer);

      }

    }

  }



  // Cập nhật nội dung

  roomDetailsContainer.innerHTML = `

    <div class="detail-section">

      <div class="detail-item">

        <span class="detail-label">Tên phòng:</span>

        <span class="detail-value">${

          roomData.title || "Không có thông tin"

        }</span>

      </div>

      <div class="detail-item">

        <span class="detail-label">Diện tích tim tường:</span>

        <span class="detail-value">${

          roomData.dtTimTuong || "Không có thông tin"

        }</span>

      </div>

      <div class="detail-item">

        <span class="detail-label">Diện tích thông thủy:</span>

        <span class="detail-value">${

          roomData.dtThongThuy || "Không có thông tin"

        }</span>

      </div>

      <div class="detail-item">

        <span class="detail-label">Diện tích sân vườn:</span>

        <span class="detail-value">${

          roomData.dtSanVuon || "Không có thông tin"

        }</span>

      </div>

    </div>

  `;



  // Hiển thị container

  roomDetailsContainer.style.display = "block";

}



// Sửa hàm openMenuWithData để hiển thị path trong menu

function openMenuWithData(pathId) {

  // Map path IDs to data keys in dataShopHouse.json

  const pathToDataMap = {

    1: "ground_floor",

    2: "floor1",

    3: "floor2",

    "T1-P01": "ground_floor",

    "T1-P02": "ground_floor",

  };



  console.log("Opening menu with pathId:", pathId);



  const menuContainer = document.getElementById("menuContainer");

  const defaultContent = document.getElementById("defaultContent");

  const floorImageContainer = document.querySelector(".floor-image-container");

  const svgOverlay =

    document.querySelector(".svg-overlay.active") ||

    document.querySelector(".svg-overlay");



  // Hide SỐ LƯỢNG field

  const detailItems = document.querySelectorAll(".detail-item");

  detailItems.forEach((item) => {

    const label = item.querySelector(".detail-label");

    if (label && label.textContent.includes("SỐ LƯỢNG")) {

      item.style.display = "none";

    }

  });



  if (!menuContainer || !defaultContent) {

    console.error("Menu container or default content not found");

    return;

  }



  // First make sure the menu is visible

  menuContainer.style.display = "block";



  // Small delay to ensure display change takes effect before adding active class

  setTimeout(() => {

    menuContainer.classList.add("active");

  }, 10);



  // Fetch data and update menu content

  fetch("dataShopHouse.json")

    .then((response) => {

      if (!response.ok) {

        throw new Error(`HTTP error! status: ${response.status}`);

      }

      return response.json();

    })

    .then((data) => {

      console.log("Data loaded:", data);



      const dataKey = pathToDataMap[pathId];

      const pathData = dataKey ? data[dataKey] : null;



      console.log("Path data found:", pathData);



      if (pathData) {

        // Hiển thị các điểm path trong menu nếu là ground_floor

        if (dataKey === "ground_floor") {

          displayPathsInMenu(pathData);

        } else {

          // Ẩn path container nếu không phải ground_floor

          const pathContainer = menuContainer.querySelector(

            ".menu-path-container"

          );

          if (pathContainer) {

            pathContainer.style.display = "none";

          }



          // Ẩn room details container

          const roomDetailsContainer = menuContainer.querySelector(

            ".room-details-container"

          );

          if (roomDetailsContainer) {

            roomDetailsContainer.style.display = "none";

          }

        }



        // Cập nhật nội dung menu

        updateMenuContent(pathData);

      } else {

        resetToDefaultContent();

      }

    })

    .catch((error) => {

      console.error("Error loading data:", error);

      resetToDefaultContent();

    });

}



//krpano

function loadScene2() {
  try {
    const parentKrpano = window.parent?.getKrPanoInstance?.();
    if (!parentKrpano) throw new Error("No krpano instance");

    const floor = document.querySelector(".subtitle")?.textContent?.trim();
    const scenes = {
      "TẦNG 1": "scene_pin2_sh",
      "TẦNG 2": "scene_pin4_SH",
      "TẦNG 3": "scene_pin9_SH"
    };

    const scene = scenes[floor] || "scene_pin1_sh";

    parentKrpano.call(`loadscene(${scene}, null, MERGE, BLEND(1));`);

    window.parent?.closeShopHouseModalsh?.() || console.warn("Parent closeShopHouseModal function not found");

    return true;
  } catch (e) {
    console.error("Error accessing parent window:", e);
    return false;
  }
}

