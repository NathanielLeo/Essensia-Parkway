const mainMenuItems = [
  "TỔNG QUAN", "SA BÀN 3D", "THƯ VIỆN", "MẶT BẰNG", "CĂN HỘ MẪU"
];

const mainMenuButton = document.getElementById('mainMenuButton');
const mainMenuIcon = document.getElementById('mainMenuIcon');
const mainMenuCloseIcon = document.getElementById('mainMenuCloseIcon');
const mainMenuPanel = document.getElementById('mainMenuPanel');
const mainMenuContent = document.getElementById('mainMenuContent');

// --- Constants ---
// Duration for menu item slide in/out animation (matches CSS)
const MENU_ITEM_ANIMATION_DURATION = 800; // 0.8s
// Stagger delay between menu items
const MENU_ITEM_STAGGER_DELAY = 100; // 0.1s
// Duration for the body fade-out effect (matches CSS transition)
const PAGE_FADE_DURATION = 500; // 0.5s

// Định nghĩa cấu trúc menu
const menuStructure = [
  {
    name: "Tổng Quan",
    url: "/"
  },
  {
    name: "Sa Bàn 3D",
    url: "./rotate-v2/"
  },
  {
    name: "Thư Viện",
    url: "#"
    
  },
  {
    name: "Tiện Ích",
    url: "",
    submenu2: [
      {
        name: "Tiện ích nội thất",
        url: "#",
        isCategory: true,
        items: [
          {
            name: "Bi-a và bi lắc",
            url: "#",
            image: "images/amenities/indoor/bida.png"
          },
          {
            name: "Khu tập quyền anh",
            url: "#",
            image: "images/amenities/indoor/boxing.png"
          },
          {
            name: "Phòng karaoke và chiếu phim",
            url: "#",
            image: "images/amenities/indoor/cinema.png"
          },
          {
            name: "Phòng tập Golf 3D",
            url: "#",
            image: "images/amenities/indoor/golf.png"
          },
          {
            name: "Khu tập Gym",
            url: "#",
            image: "images/amenities/indoor/gym.png"
          },
          {
            name: "Phòng tiệc Ý",
            url: "#",
            image: "images/amenities/indoor/phong_tiec_y.png"
          },
          {
            name: "Phòng tiệc cao cấp",
            url: "#",
            image: "images/amenities/indoor/phong-tiec-cao-cap.png"
          },
          {
            name: "Bóng bàn",
            url: "#",
            image: "images/amenities/indoor/pingpong.png"
          },
          {
            name: "Thư viện",
            url: "#",
            image: "images/amenities/indoor/thu_vien.png"
          }
        ]
      },
      {
        name: "Tiện ích ngoại thất",
        url: "#",
        isCategory: true,
        items: [
          {
            name: "Bảng hiệu tên dự án",
            url: "#",
            image: "images/amenities/outdoor/pin1.png"
          },
          {
            name: "Hướng về công viên bờ sông",
            url: "#",
            image: "images/amenities/outdoor/pin2.png"
          },
          {
            name: "Công viên bờ sông",
            url: "#",
            image: "images/amenities/outdoor/pin3.png"
          },
          {
            name: "Bến du thuyền",
            url: "#",
            image: "images/amenities/outdoor/pin4.png"
          },
          {
            name: "Trạm sạc xe điện",
            url: "#",
            image: "images/amenities/outdoor/pin5.png"
          },
          {
            name: "Vườn hoa ven sông",
            url: "#",
            image: "images/amenities/outdoor/pin6.png"
          },
          {
            name: "Khu ngắm cảnh ven sông",
            url: "#",
            image: "images/amenities/outdoor/pin7.png"
          },
          {
            name: "Hồ bơi Ruby",
            url: "#",
            image: "images/amenities/outdoor/pin8.png"
          },
          {
            name: "Sân tenis",
            url: "#",
            image: "images/amenities/outdoor/pin9.png"
          },
          {
            name: "Sân bóng rổ",
            url: "#",
            image: "images/amenities/outdoor/pin10.png"
          },
          {
            name: "Hồ bơi Sapphire",
            url: "#",
            image: "images/amenities/outdoor/pin11.png"
          },
          {
            name: "Công viên trung tâm",
            url: "#",
            image: "images/amenities/outdoor/pin12.png"
          },
          {
            name: "Quảng trường thời đại",
            url: "#",
            image: "images/amenities/outdoor/pin13.png"
          },
          {
            name: "Khu thể thao ngoài trời",
            url: "#",
            image: "images/amenities/outdoor/pin14.png"
          },
          {
            name: "Hồ bơi Diamond",
            url: "#",
            image: "images/amenities/outdoor/pin15.png"
          }
        ]
      }
    ]

  },
  {
    name: "Căn Hộ Mẫu",
    url: "#",
    submenu: [
      {
        name: "Căn hộ 2 phòng ngủ",
        url: "./canho_2pn/"
      },
      {
        name: "Căn hộ 3 phòng ngủ",
        url: "./canho_3pn/"
      }
    ]
  }
];

// --- Menu Open/Close Logic ---
mainMenuButton.addEventListener('click', () => {
  const isOpening = !mainMenuPanel.classList.contains('open');
  toggleMenuState(isOpening);
});

// Function to toggle menu state
function toggleMenuState(isOpening) {
  mainMenuPanel.classList.toggle('open');
  if (!isOpening) {
    mainMenuPanel.classList.remove('auto-closing');
  }
  mainMenuIcon.style.opacity = isOpening ? '0' : '1';
  mainMenuCloseIcon.style.opacity = isOpening ? '1' : '0';

  if (isOpening) {
    // Clear previous animations if re-opening quickly
    Array.from(mainMenuContent.children).forEach(item => {
        item.style.animation = '';
        item.style.opacity = '0'; // Ensure starts hidden
    });
    updateMainMenuContent(); // Builds and animates items IN
  } else {  
    animateMenuItemsOut(); // Animate items OUT
  }
}

function animateMenuItemsOut(callback) {
    const menuItems = Array.from(mainMenuContent.children);
    if (menuItems.length === 0) {
        if (callback) callback();
        return; // Nothing to animate
    }

    // Calculate the total time needed for staggered animation + base duration
    const totalAnimationTime = (menuItems.length - 1) * MENU_ITEM_STAGGER_DELAY + MENU_ITEM_ANIMATION_DURATION;

    menuItems.reverse().forEach((menuItem, index) => {
        // Ensure animation plays correctly
        menuItem.style.animation = `mainMenuSlideOut ${MENU_ITEM_ANIMATION_DURATION / 1000}s ease-out ${index * (MENU_ITEM_STAGGER_DELAY / 1000)}s forwards`;
    });

    // Clear content *after* the animation completes
    setTimeout(() => {
        // Only clear if the panel is still closed (user might have reopened it quickly)
        if (!mainMenuPanel.classList.contains('open')) {
            mainMenuContent.innerHTML = '';
        }
        if (callback) callback(); // Execute callback after animation and clearing
    }, totalAnimationTime + 50); // Add a small buffer
}

// Thêm xử lý cho submenu
function handleSubmenu() {
  const menuItems = document.querySelectorAll('.main-menu-item.has-submenu, .main-menu-item.has-submenu2');
  
  menuItems.forEach(item => {
    const link = item.querySelector('a');
    const submenu = item.querySelector('.submenu');
    const submenu2 = item.querySelector('.submenu2');
    
    if (submenu) {
      // Thêm xử lý hover
      item.addEventListener('mouseenter', () => {
        console.log('Mouse enter on submenu item', submenu);
        submenu.style.transform = 'translateX(0)';
        submenu.style.opacity = '1';
        submenu.style.visibility = 'visible';
      });
      
      item.addEventListener('mouseleave', () => {
        console.log('Mouse leave on submenu item');
        submenu.style.transform = 'translateX(20px)';
        submenu.style.opacity = '0';
        submenu.style.visibility = 'hidden';
      });
      
      // Thêm xử lý click cho mobile
      if (window.innerWidth <= 480) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          console.log('Click on submenu item (mobile)');
          submenu.style.transform = 'translateX(0)';
          submenu.style.opacity = '1';
          submenu.style.visibility = 'visible';
        });
      }
    }
    
    if (submenu2) {
      // Thêm xử lý hover cho submenu2
      item.addEventListener('mouseenter', () => {
        if (submenu2) {
          submenu2.style.visibility = 'visible';
          submenu2.style.opacity = '1';
          submenu2.style.transform = 'translateX(0)';
        }
      });
      
      item.addEventListener('mouseleave', () => {
        if (submenu2) {
          submenu2.style.visibility = 'hidden';
          submenu2.style.opacity = '0';
          submenu2.style.transform = 'translateX(20px)';
        }
      });
      
      // Thêm xử lý click cho mobile
      if (window.innerWidth <= 480) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          submenu2.style.transform = 'translateX(0)';
          submenu2.style.opacity = '1';
          submenu2.style.visibility = 'visible';
        });
      }
    }
  });
}

// Combine social icons and hotline in a single div
function addContactSection() {
  // Create container for both social icons and hotline
  const contactContainer = document.createElement('div');
  contactContainer.className = 'contact-container';
  
  // Create social icons section
  const socialIcons = document.createElement('div');
  socialIcons.className = 'social-icons';
  
  // Update to use Font Awesome icons instead of image files
  const socialLinks = [
    {
      name: 'Facebook',
      url: '#',
      icon: '<i class="fa-brands fa-facebook"></i>'
    },
    {
      name: 'Instagram',
      url: '#',
      icon: '<i class="fa-brands fa-instagram"></i>'
    },
    {
      name: 'TikTok',
      url: '#',
      icon: '<i class="fa-brands fa-tiktok"></i>'
    },
    {
      name: 'Twitter',
      url: '#',
      icon: '<img src="https://3dtourvietnam.store/ThePrive_Complete/assets/Images/chatgpt.svg" alt="ChatGPT" width="40" height="40" />'
    },
    {
      name: 'Twitch',
      url: '#',
      icon: '<i class="fa-brands fa-twitch"></i>'
    }
  ];
  
  socialLinks.forEach(social => {
    const icon = document.createElement('a');
    icon.href = social.url;
    icon.target = '_blank';
    icon.className = 'social-icon';
    icon.innerHTML = social.icon;
    icon.setAttribute('aria-label', social.name);
    socialIcons.appendChild(icon);
  });
  
  // Create hotline section
  const hotlineContainer = document.createElement('div');
  hotlineContainer.className = 'hotline-container';

  const hotlineNumber = document.createElement('a');
  hotlineNumber.className = 'hotline-number';
  hotlineNumber.href = 'tel:1900123456';
  hotlineNumber.textContent = '1900 123 456';
  
  hotlineContainer.appendChild(hotlineNumber);

  // Add both sections to the contact container
  contactContainer.appendChild(socialIcons);
  contactContainer.appendChild(hotlineContainer);
  
  // Add contact container to the main menu
  mainMenuContent.appendChild(contactContainer);
}

// Modify updateMainMenuContent function to use the combined contact section
function updateMainMenuContent(isAutoOpen = false) {
  mainMenuContent.innerHTML = '';
  
  // Create logo
  const logoContainer = document.createElement('div');
  logoContainer.className = 'menu-logo';
  logoContainer.innerHTML = `<img src="images/logo.png" alt="Logo">`;
  mainMenuContent.appendChild(logoContainer);
  
  // Create main menu list
  const mainMenu = document.createElement('div');
  mainMenu.className = 'main-menu-list';
  
  // Create menu items
  menuStructure.forEach((item, index) => {
    const menuItem = document.createElement('div');
    menuItem.className = 'main-menu-item';
    
    if (item.submenu) menuItem.classList.add('has-submenu');
    if (item.submenu2) menuItem.classList.add('has-submenu2');
    
    // Use the same animation for both manual and auto open
    menuItem.style.opacity = '0';
    menuItem.style.animation = `mainMenuSlideIn ${MENU_ITEM_ANIMATION_DURATION / 1000}s ease-out ${index * (MENU_ITEM_STAGGER_DELAY / 1000)}s forwards`;
    
    // Create menu link
    const menuItemContainer = document.createElement('div');
    menuItemContainer.className = 'menu-item-container';
    
    const menuLink = document.createElement('a');
    menuLink.href = item.url || '#';
    menuLink.textContent = item.name;
    
    // Add click handler for iframe items
    if (item.useIframe) {
      // Keep click handler for mobile devices
      menuLink.addEventListener('click', (e) => {
        e.preventDefault();
        closeMenuPanelOnly();
        // Use the size specified in the item or default to 'large'
        openIframe(item.url, item.iframeSize || 'large');
      });
      
      // Add hover handler for desktop
      let hoverTimer;
      let closeTimer;
      menuItem.addEventListener('mouseenter', () => {
        // Clear any existing close timer
        if (closeTimer) {
          clearTimeout(closeTimer);
        }
        
        // Set a timer to open the iframe after a short delay (500ms)
        hoverTimer = setTimeout(() => {
          // Use the size specified in the item or default to 'large'
          openIframe(item.url, item.iframeSize || 'large');
        }, 500);
      });
      
      menuItem.addEventListener('mouseleave', () => {
        // Clear the open timer if mouse leaves before the delay
        clearTimeout(hoverTimer);
        
        // Set a timer to close the iframe after a short delay (300ms)
        closeTimer = setTimeout(() => {
          const iframeContainer = document.getElementById('iframe-container');
          if (iframeContainer) {
            iframeContainer.classList.remove('active');
          }
        }, 300);
      });
    }
    
    menuItemContainer.appendChild(menuLink);
    menuItem.appendChild(menuItemContainer);

    // Add submenu if exists - standard text rendering for all submenus
    if (item.submenu) {
      const submenu = document.createElement('div');
      submenu.className = 'submenu';
      
      // Use regular submenu rendering for all submenus including apartments
      item.submenu.forEach((subItem, subIndex) => {
        const submenuItem = document.createElement('div');
        submenuItem.className = 'submenu-item';
        submenuItem.style.setProperty('--item-index', subIndex);
        
        const submenuLink = document.createElement('a');
        submenuLink.href = subItem.url;
        submenuLink.textContent = subItem.name;
        
        submenuLink.addEventListener('click', (e) => {
          e.preventDefault();
          closeMenuPanelOnly();
          animateMenuItemsOut(() => {
            navigateTo(subItem.url);
          });
        });
        
        submenuItem.appendChild(submenuLink);
        submenu.appendChild(submenuItem);
      });
      
      menuItem.appendChild(submenu);
    }
    
    // Thêm submenu2 nếu có
    if (item.submenu2) {
      const submenu2 = document.createElement('div');
      submenu2.className = 'submenu submenu2';
      
      item.submenu2.forEach((category, catIndex) => {
        if (category.isCategory) {
          // Tạo header cho category
          const categoryHeader = document.createElement('div');
          categoryHeader.className = 'submenu2-category';
          categoryHeader.innerHTML = `<h3 style="color: #fff; font-size: 18px;">${category.name}</h3>`;
          submenu2.appendChild(categoryHeader);
          
          // Tạo container cho các item trong category
          const itemsContainer = document.createElement('div');
          itemsContainer.className = 'submenu2-items';
          
          category.items.forEach((subItem, subIndex) => {
            const submenu2Item = document.createElement('div');
            submenu2Item.className = 'submenu2-card';
            
            // Tạo card với hình ảnh và tên
            const imageContainer = document.createElement('div');
            imageContainer.className = 'card-image-container';
            
            const imageElement = document.createElement('div');
            imageElement.className = 'card-image';
            imageElement.style.backgroundImage = `url('${subItem.image}')`;
            
            imageElement.onerror = function() {
              this.style.backgroundImage = "url('images/placeholder.jpg')";
            };
            
            const titleElement = document.createElement('div');
            titleElement.className = 'card-title';
            titleElement.textContent = subItem.name;
            
            imageContainer.appendChild(imageElement);
            submenu2Item.appendChild(imageContainer);
            submenu2Item.appendChild(titleElement);
            
            submenu2Item.addEventListener('click', (e) => {
              e.preventDefault();
              closeMenuPanelOnly();
              animateMenuItemsOut(() => {
                navigateTo(subItem.url);
              });
            });
            
            submenu2Item.addEventListener('mouseenter', () => {
              submenu2Item.style.transform = 'translateY(-5px)';
              submenu2Item.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
            });
            
            submenu2Item.addEventListener('mouseleave', () => {
              submenu2Item.style.transform = '';
              submenu2Item.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
            });
            
            itemsContainer.appendChild(submenu2Item);
          });
          
          submenu2.appendChild(itemsContainer);
        } else {
          // Xử lý submenu2 item thông thường (nếu có)
          const submenu2Item = document.createElement('div');
          submenu2Item.className = 'submenu-item';
          submenu2Item.style.setProperty('--item-index', catIndex);
          
          const submenu2Link = document.createElement('a');
          submenu2Link.href = category.url;
          submenu2Link.textContent = category.name;
          
          submenu2Link.addEventListener('click', (e) => {
            e.preventDefault();
            closeMenuPanelOnly();
            animateMenuItemsOut(() => {
              navigateTo(category.url);
            });
          });
          
          submenu2Item.appendChild(submenu2Link);
          submenu2.appendChild(submenu2Item);
        }
      });
      
      menuItem.appendChild(submenu2);
    }
    
    mainMenu.appendChild(menuItem);
  });
  
  mainMenuContent.appendChild(mainMenu);
  
  // Add combined contact section with social icons and hotline
  addContactSection();
  
  // Call event handlers
  handleSubmenu();
  handleMobileSubmenu();
}

// Helper function to only close the panel/icons without triggering item animation/clearing
function closeMenuPanelOnly() {
    if (mainMenuPanel.classList.contains('open')) {
        mainMenuPanel.classList.remove('open');
        mainMenuIcon.style.opacity = '1';
        mainMenuCloseIcon.style.opacity = '0';
    }
}

// Helper function for navigation
function navigateTo(url) {
    const link = document.createElement('a');
    link.href = url;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// --- Generic Page Transition Handlers ---
document.addEventListener('DOMContentLoaded', function() {
  // Handle internal link clicks for page transitions
  document.body.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link) {
      const href = link.getAttribute('href');
      const target = link.getAttribute('target');
      const isInternalNav = href &&
                            !href.startsWith('#') &&
                            !href.startsWith('javascript:') &&
                            !href.startsWith('mailto:') &&
                            !href.startsWith('tel:') &&
                            target !== '_blank' &&
                            (href.startsWith('/') || href.startsWith(window.location.origin));

      if (isInternalNav) {
        e.preventDefault();
        document.body.classList.add('fade-out');
        setTimeout(() => {
          window.location.href = href;
        }, PAGE_FADE_DURATION);
      }
    }
  });
  
  // Add arrow icon for submenu2
  const style = document.createElement('style');
  style.textContent = `
    .main-menu-item.has-submenu2 > a::after {
      content: '▶';
      display: inline-block;
      margin-left: 10px;
      font-size: 0.8em;
      transition: transform 0.3s ease;
      opacity: 0.8;
    }
    
    .main-menu-item.has-submenu2:hover > a::after {
      transform: rotate(90deg);
    }
  `;
  document.head.appendChild(style);

});

// Thêm xử lý cho mobile
function handleMobileSubmenu() {
  const isMobile = window.innerWidth <= 576;
  const submenus = document.querySelectorAll('.submenu, .submenu2');
  
  submenus.forEach(submenu => {
    if (isMobile) {
      // Thêm nút back cho mobile
      const backButton = document.createElement('div');
      backButton.className = 'submenu-back';
      backButton.innerHTML = '← Quay lại';
      
      backButton.addEventListener('click', () => {
        submenu.classList.remove('mobile-active');
        submenu.classList.add('mobile-hidden');
        setTimeout(() => {
          if (!submenu.classList.contains('mobile-active')) {
            submenu.style.visibility = 'hidden';
          }
        }, 300);
      });
      
      // Kiểm tra xem đã có nút back chưa
      if (!submenu.querySelector('.submenu-back')) {
        submenu.insertBefore(backButton, submenu.firstChild);
      }
      
      // Đặc biệt xử lý cho submenu2 hiển thị cards
      if (submenu.classList.contains('submenu2')) {
        // Adjust grid layout for mobile
        const itemsContainers = submenu.querySelectorAll('.submenu2-items');
        itemsContainers.forEach(container => {
          container.classList.add('mobile-grid');
        });
        
        // Adjust card size for mobile
        const cardImages = submenu.querySelectorAll('.card-image');
        cardImages.forEach(img => {
          img.classList.add('mobile-sized');
        });
        
        const cardTitles = submenu.querySelectorAll('.card-title');
        cardTitles.forEach(title => {
          title.classList.add('mobile-sized');
        });
      }
      
    } else {
      // Xóa nút back nếu không phải mobile
      const backButton = submenu.querySelector('.submenu-back');
      if (backButton) {
        backButton.remove();
      }
      
      // Reset grid layout if not mobile
      if (submenu.classList.contains('submenu2')) {
        // Remove mobile classes
        const itemsContainers = submenu.querySelectorAll('.submenu2-items');
        itemsContainers.forEach(container => {
          container.classList.remove('mobile-grid');
        });
        
        const cardImages = submenu.querySelectorAll('.card-image');
        cardImages.forEach(img => {
          img.classList.remove('mobile-sized');
        });
        
        const cardTitles = submenu.querySelectorAll('.card-title');
        cardTitles.forEach(title => {
          title.classList.remove('mobile-sized');
        });
      }
    }
  });
}

// Add touch event handling for mobile
function addTouchHandling() {
  const isMobile = window.innerWidth <= 576;
  if (!isMobile) return;

  const menuItems = document.querySelectorAll('.main-menu-item.has-submenu, .main-menu-item.has-submenu2');
  
  menuItems.forEach(item => {
    const link = item.querySelector('a');
    const submenu = item.querySelector('.submenu');
    const submenu2 = item.querySelector('.submenu2');
    
    if (submenu) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        submenu.classList.add('mobile-active');
        submenu.classList.remove('mobile-hidden');
        submenu.style.visibility = 'visible';
      });
    }
    
    if (submenu2) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        submenu2.classList.add('mobile-active');
        submenu2.classList.remove('mobile-hidden');
        submenu2.style.visibility = 'visible';
      });
    }
  });
}

// Update event listeners
document.addEventListener('DOMContentLoaded', function() {
  // Handle internal link clicks for page transitions
  document.body.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link) {
      const href = link.getAttribute('href');
      const target = link.getAttribute('target');
      const isInternalNav = href &&
                            !href.startsWith('#') &&
                            !href.startsWith('javascript:') &&
                            !href.startsWith('mailto:') &&
                            !href.startsWith('tel:') &&
                            target !== '_blank' &&
                            (href.startsWith('/') || href.startsWith(window.location.origin));

      if (isInternalNav) {
        e.preventDefault();
        document.body.classList.add('fade-out');
        setTimeout(() => {
          window.location.href = href;
        }, PAGE_FADE_DURATION);
      }
    }
  });
  
  // Add touch handling
  addTouchHandling();
  
  // Update mobile handling on resize
  window.addEventListener('resize', () => {
    handleSubmenu();
    handleMobileSubmenu();
    addTouchHandling();
  });

  // Auto open menu animation on page load
  setTimeout(() => {
    // Use the same function as button click to open menu
    toggleMenuState(true);
    
    // Add warning animation before closing
    setTimeout(() => {
      mainMenuPanel.classList.add('auto-closing');
      
      // Auto close after showing warning
      setTimeout(() => {
        // Use the same function as button click to close menu
        toggleMenuState(false);
      }, 800); // Close 800ms after warning
    }, 2200); // Warning after 2.2 seconds
  }, 500); // Delay opening by 500ms after page load
});

// Function to open content in an iframe
function openIframe(url, size = 'large') {
  // Create iframe container if it doesn't exist
  let iframeContainer = document.getElementById('iframe-container');
  if (!iframeContainer) {
    iframeContainer = document.createElement('div');
    iframeContainer.id = 'iframe-container';
    iframeContainer.className = 'iframe-container';
    
    // Add close button
    const closeButton = document.createElement('div');
    closeButton.className = 'iframe-close-button';
    closeButton.innerHTML = '×';
    closeButton.addEventListener('click', () => {
      iframeContainer.classList.remove('active');
    });
    
    // Create iframe
    const iframe = document.createElement('iframe');
    iframe.id = 'content-iframe';
    iframe.src = url;
    
    // Add elements to container
    iframeContainer.appendChild(closeButton);
    iframeContainer.appendChild(iframe);
    
    // Add container to body
    document.body.appendChild(iframeContainer);
    
    // Add hover event listener to the iframe container
    iframeContainer.addEventListener('mouseenter', () => {
      // Keep the iframe open when hovering over it
    });
    
    iframeContainer.addEventListener('mouseleave', () => {
      // Close the iframe when mouse leaves the container
      iframeContainer.classList.remove('active');
    });
  } else {
    // Update iframe source if container already exists
    const iframe = iframeContainer.querySelector('#content-iframe');
    iframe.src = url;
  }
  
  // Apply size class to iframe
  const iframe = iframeContainer.querySelector('#content-iframe');
  
  // Remove any existing size classes
  iframe.classList.remove('size-small', 'size-medium', 'size-large', 'size-full');
  
  // Add the specified size class
  iframe.classList.add(`size-${size}`);
  
  // Show the iframe container
  iframeContainer.classList.add('active');
}
