// Variables and Constants
const totalImages = 41;
const anglePerImage = 360 / totalImages; // ~8.78° mỗi hình
let currentImageIndex = 0;
let isInteracting = false;
let startX = 0;
let lastMoveTime = 0;
let lastMoveX = 0;
const moveThreshold = 5;
const timeThreshold = 20; // Giảm để tăng độ nhạy
const containerbtt = document.getElementById('containerbtt');
let images = [];
let rectanglesData = [];
let loadedRectangles = [];

// Các biến cho hiệu ứng quán tính
let velocityX = 0;
let moveHistory = []; // Lưu lịch sử di chuyển
const maxHistoryLength = 5; // Số lượng vị trí lưu trong lịch sử
let inertiaAnimationId = null;
const frictionCoefficient = 0.75; // Tăng ma sát (giá trị cũ là 0.95) - giảm xuống để dừng nhanh hơn
const maxInertiaFrames = 5;  // Giới hạn số frame tối đa cho quán tính
let inertiaFrameCount = 0;   // Đếm số frame quán tính đã chạy

// Biến cho việc tối ưu bộ nhớ
const MEMORY_OPTIMIZATION_INTERVAL = 5000; // 5 giây
const VISIBLE_IMAGE_BUFFER = 3; // Số lượng hình cần giữ xung quanh hình hiện tại
let memoryOptimizationTimer = null;
let isLowEndDevice = false;

// Các biến cho tính năng tự động quay về hướng chính
const AUTO_ROTATE_DELAY = 5000; // 3 giây không tương tác
let autoRotateTimer = null;
const MAIN_DIRECTIONS = [
     // 0°
    { name: 'Bắc', frame: 10 },    // 90°
    { name: 'Tây', frame: 20 },    // 180°
    { name: 'Nam', frame: 30 },    // 270°
    { name: 'Đông', frame: 40 },   // 360°/0°
];

// Kiểm tra hiệu năng thiết bị
function checkDevicePerformance() {
    // Kiểm tra RAM (ước tính dựa trên navigator.deviceMemory)
    if (navigator.deviceMemory && navigator.deviceMemory < 4) {
        isLowEndDevice = true;
    }
    
    // Kiểm tra hiệu năng CPU
    const startTime = performance.now();
    let count = 0;
    for (let i = 0; i < 1000000; i++) {
        count += i;
    }
    const endTime = performance.now();
    
    // Nếu thời gian xử lý quá dài, đây là thiết bị hiệu năng thấp
    if (endTime - startTime > 100) {
        isLowEndDevice = true;
    }
    
    // Điều chỉnh các tham số dựa trên hiệu năng thiết bị
    if (isLowEndDevice) {
        console.log("Detected low-end device, optimizing for performance");
        // Giảm bộ đệm hình ảnh trên thiết bị yếu
        VISIBLE_IMAGE_BUFFER = 2;
    }
}

// Initialize viewer after images are loaded
function initializeViewer() {
    // Kiểm tra hiệu năng thiết bị
    checkDevicePerformance();
    
    // Sử dụng hình ảnh đã được tải trước
    if (window.preloadedImages && window.preloadedImages.length >= 0) {
        images = window.preloadedImages;
        console.log("Using preloaded images:", images.length);
    } else {
        // Phương pháp dự phòng
        preloadAllImages();
    }
    
    // Chỉ hiển thị hình đầu tiên
    if (images.length > 0) {
        requestAnimationFrame(() => {
            images.forEach((img, i) => {
                if (i === 0) {
                    img.style.display = 'block';
                    img.classList.add('active');
                } else {
                    img.style.display = 'none';
                    img.classList.remove('active');
                }
            });
        });
    }
    
    // Tải dữ liệu rectangles sau khi hình ảnh đã sẵn sàng
    setTimeout(() => {
        loadRectanglesFromJSON();
    }, 100);
    
    // Bắt đầu tối ưu bộ nhớ
    startMemoryOptimization();
    
    // Bắt đầu bộ hẹn giờ tự động quay
    startAutoRotateTimer();
}

// Bắt đầu quy trình tối ưu bộ nhớ
function startMemoryOptimization() {
    if (memoryOptimizationTimer) {
        clearInterval(memoryOptimizationTimer);
    }
    
    if (isLowEndDevice || images.length >= 20) {
        memoryOptimizationTimer = setInterval(optimizeMemory, MEMORY_OPTIMIZATION_INTERVAL);
        optimizeMemory();
    }
}

// Tối ưu bộ nhớ bằng cách dọn dẹp hình ảnh không cần thiết
function optimizeMemory() {
    // Dọn dẹp các biến tạm
    moveHistory = moveHistory.slice(-maxHistoryLength);
    
    // Chỉ tiếp tục nếu có đủ hình ảnh
    if (images.length <= VISIBLE_IMAGE_BUFFER * 2 + 1) return;
    
    // Loại bỏ hoặc giảm chất lượng các hình không hiển thị
    images.forEach((img, index) => {
        // Giữ các hình ảnh gần hình hiện tại
        const distance = Math.abs(index - currentImageIndex);
        // Tính toán khoảng cách theo mô hình vòng tròn
        const wrappedDistance = Math.min(distance, totalImages - distance);
        
        if (wrappedDistance > VISIBLE_IMAGE_BUFFER) {
            // Đối với hình ảnh xa hơn bộ đệm
            if (isLowEndDevice) {
                // Trên thiết bị yếu, tạm thời lưu đường dẫn và xóa nội dung
                if (!img.dataset.originalSrc && img.src) {
                    img.dataset.originalSrc = img.src;
                    // Thay bằng hình 1x1 pixel trong suốt
                    img.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
                }
            }
        } else {
            // Khôi phục hình ảnh nếu cần
            if (img.dataset.originalSrc) {
                img.src = img.dataset.originalSrc;
                delete img.dataset.originalSrc;
            }
        }
    });
    
    // Khuyến nghị garbage collection
    if (window.gc) {
        try {
            window.gc();
        } catch (e) {
            console.log("Manual GC not available");
        }
    }
}

// Update Active Image
const updateImage = (index, isInertia = false) => {
    if (index < 0 || index >= images.length) return;
    
    // Xử lý wrap-around để xoay liên tục
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
    
    // Nếu không có thay đổi, không cần cập nhật
    if (currentImageIndex === index) return;
    
    // Sử dụng requestAnimationFrame để cập nhật UI mượt mà
    requestAnimationFrame(() => {
        // Khôi phục hình sắp hiển thị nếu nó đã bị tối ưu
        const nextImg = images[index];
        if (nextImg.dataset.originalSrc) {
            nextImg.src = nextImg.dataset.originalSrc;
            delete nextImg.dataset.originalSrc;
        }
        
        // Hiển thị hình mới, ẩn hình cũ
        images.forEach((img, i) => {
            if (i === index) {
                img.style.display = 'block';
                img.classList.add('active');
            } else {
                img.style.display = 'none';
                img.classList.remove('active');
            }
        });
        
        // Chỉ hiển thị rectangles ở vị trí đầu tiên
        const showRectangles = (index === 0);
        loadedRectangles.forEach(rect => {
            rect.style.display = showRectangles ? 'block' : 'none';
        });
        
        currentImageIndex = index;
        updateCompass();
        
        // Gọi tối ưu bộ nhớ khi có thay đổi lớn về vị trí
        if (!isInertia && Math.abs(index - currentImageIndex) > VISIBLE_IMAGE_BUFFER) {
            optimizeMemory();
        }
    });
};

// Update Compass
const updateCompass = () => {
    const compassNeedle = document.querySelector('.compass-needle');
    if (compassNeedle) {
        const angle = -(currentImageIndex * anglePerImage);
        requestAnimationFrame(() => {
            compassNeedle.style.transform = `rotate(${angle}deg)`;
        });
    }
};

// Áp dụng hiệu ứng quán tính
function applyInertia() {
    // Giảm dần vận tốc theo hệ số ma sát
    velocityX *= frictionCoefficient;
    
    // Kích hoạt class hiệu ứng quán tính
    document.body.classList.add('inertia-active');
    
    // Tăng bộ đếm frame
    inertiaFrameCount++;
    
    // Tính toán số hình ảnh cần di chuyển dựa trên vận tốc
    const moveDistance = velocityX * 5; // Giảm từ 10 xuống 5 để quán tính nhẹ hơn
    
    // Dừng quán tính nếu đã đạt số frame tối đa hoặc vận tốc quá nhỏ
    if (inertiaFrameCount > maxInertiaFrames || Math.abs(moveDistance) < 0.7) {
        stopInertia();
        return;
    }
    
    // Chỉ di chuyển nếu khoảng cách đủ lớn
    if (Math.abs(moveDistance) > 0.5) {
        const direction = moveDistance > 0 ? 1 : -1;
        const nextIndex = (currentImageIndex - direction + totalImages) % totalImages;
        
        // Cập nhật hình ảnh với flag quán tính
        updateImage(nextIndex, true);
        
        // Tiếp tục hiệu ứng quán tính
        inertiaAnimationId = requestAnimationFrame(applyInertia);
    } else {
        // Dừng hiệu ứng khi vận tốc quá nhỏ
        stopInertia();
    }
}

// Dừng hiệu ứng quán tính
function stopInertia() {
    if (inertiaAnimationId !== null) {
        cancelAnimationFrame(inertiaAnimationId);
        inertiaAnimationId = null;
    }
    document.body.classList.remove('inertia-active');
    velocityX = 0;
    moveHistory = [];
    
    // Bắt đầu lại bộ hẹn giờ tự động quay
    startAutoRotateTimer();
}

// Handle Mouse/Touch Move với theo dõi vận tốc
function handleMove(clientX) {
    if (!isInteracting) return;
    
    // Reset bộ hẹn giờ tự động quay khi người dùng tương tác
    resetAutoRotateTimer();
    
    const currentTime = Date.now();
    const timeElapsed = currentTime - lastMoveTime;
    
    if (timeElapsed < timeThreshold) return;
    
    const diff = clientX - startX;
    
    // Hiển thị chỉ báo hướng kéo
    updateDragDirection(diff);
    
    // Ghi lại lịch sử di chuyển để tính vận tốc
    moveHistory.push({
        position: clientX,
        time: currentTime
    });
    
    // Giữ lịch sử di chuyển trong giới hạn
    if (moveHistory.length > maxHistoryLength) {
        moveHistory.shift();
    }
    
    if (Math.abs(diff) > moveThreshold) {
        // Tính toán hướng và cập nhật chỉ số hình ảnh
        const direction = diff > 0 ? 1 : -1;
        const nextIndex = (currentImageIndex - direction + totalImages) % totalImages;
        updateImage(nextIndex);
        
        // Cập nhật các biến theo dõi
        lastMoveTime = currentTime;
        lastMoveX = clientX;
        startX = clientX;
    }
}

// Tính toán vận tốc dựa trên lịch sử di chuyển
function calculateVelocity() {
    if (moveHistory.length < 2) return 0;
    
    // Lấy mẫu đầu và cuối của lịch sử
    const newest = moveHistory[moveHistory.length - 1];
    const oldest = moveHistory[0];
    
    // Tính toán thời gian và khoảng cách
    const timeDiff = newest.time - oldest.time;
    const posDiff = newest.position - oldest.position;
    
    // Tránh chia cho 0
    if (timeDiff === 0) return 0;
    
    // Tính vận tốc (pixel / milisecond)
    let velocity = posDiff / timeDiff;
    
    // Giới hạn vận tốc trong phạm vi hợp lý
    const maxVelocity = 2.0;
    velocity = Math.max(Math.min(velocity, maxVelocity), -maxVelocity);
    
    return velocity;
}

// Hiển thị chỉ báo hướng kéo
function updateDragDirection(diff) {
    const leftIndicator = document.querySelector('.drag-indicator.left');
    const rightIndicator = document.querySelector('.drag-indicator.right');
    
    if (diff > 0) {
        // Kéo về bên phải
        rightIndicator.style.opacity = '1';
        leftIndicator.style.opacity = '0.3';
    } else {
        // Kéo về bên trái
        leftIndicator.style.opacity = '1';
        rightIndicator.style.opacity = '0.3';
    }
}

// Start Interaction
function startInteraction(clientX) {
    // Dừng hiệu ứng quán tính nếu đang chạy
    stopInertia();
    
    // Reset bộ hẹn giờ tự động quay khi người dùng bắt đầu tương tác
    resetAutoRotateTimer();
    
    isInteracting = true;
    startX = clientX;
    lastMoveX = clientX;
    containerbtt.style.cursor = "grabbing";
    lastMoveTime = Date.now();
    
    // Xóa lịch sử di chuyển cũ
    moveHistory = [];
}

// End Interaction - bắt đầu hiệu ứng quán tính
function endInteraction() {
    if (isInteracting) {
        isInteracting = false;
        containerbtt.style.cursor = "grab";
        
        // Tính toán vận tốc khi thả
        velocityX = calculateVelocity();
        
        // Reset bộ đếm frame quán tính
        inertiaFrameCount = 0;
        
        // Bắt đầu hiệu ứng quán tính nếu vận tốc đủ lớn
        // Tăng ngưỡng từ 0.1 lên 0.2 để quán tính chỉ kích hoạt khi kéo nhanh
        if (Math.abs(velocityX) > 0.2) {
            inertiaAnimationId = requestAnimationFrame(applyInertia);
        } else {
            // Nếu không có quán tính, bắt đầu bộ hẹn giờ tự động quay
            startAutoRotateTimer();
        }
    }
}

// Bắt đầu bộ hẹn giờ tự động quay
function startAutoRotateTimer() {
    resetAutoRotateTimer();
    autoRotateTimer = setTimeout(() => {
        rotateToNextMainDirection();
    }, AUTO_ROTATE_DELAY);
}

// Reset bộ hẹn giờ tự động quay
function resetAutoRotateTimer() {
    if (autoRotateTimer) {
        clearTimeout(autoRotateTimer);
        autoRotateTimer = null;
    }
}

// Tìm hướng chính tiếp theo theo chiều kim đồng hồ
function rotateToNextMainDirection() {
    // Tìm hướng chính gần nhất tiếp theo theo chiều kim đồng hồ
    let nextMainDirection = null;
    
    // Sắp xếp các hướng theo khoảng cách tăng dần, ưu tiên hướng theo chiều kim đồng hồ
    const sortedDirections = [...MAIN_DIRECTIONS].sort((a, b) => {
        // Tính khoảng cách từ vị trí hiện tại đến hướng a và b
        const distA = calculateDistanceClockwise(currentImageIndex, a.frame);
        const distB = calculateDistanceClockwise(currentImageIndex, b.frame);
        return distA - distB;
    });
    
    // Hướng chính tiếp theo là hướng đầu tiên trong danh sách đã sắp xếp
    nextMainDirection = sortedDirections[0];
    
    if (nextMainDirection) {
        animateRotateToDirection(nextMainDirection.frame);
        console.log(`Tự động quay về hướng ${nextMainDirection.name}`);
    }
}

// Tính khoảng cách theo chiều kim đồng hồ từ chỉ số hiện tại đến chỉ số đích
function calculateDistanceClockwise(fromIndex, toIndex) {
    // Đảm bảo toIndex > 0
    if (toIndex === fromIndex) return totalImages; // Nếu đã ở hướng đó, coi như 1 vòng đầy đủ
    
    // Tính khoảng cách theo chiều kim đồng hồ
    let distance = (toIndex - fromIndex) % totalImages;
    if (distance <= 0) distance += totalImages;
    
    return distance;
}

// Hiệu ứng quay mượt đến hướng chính
function animateRotateToDirection(targetIndex, steps = 15) {
    // Reset bất kỳ hiệu ứng quay nào đang diễn ra
    stopInertia();
    
    // Tính toán khoảng cách và hướng
    const distance = calculateDistanceClockwise(currentImageIndex, targetIndex);
    const stepSize = Math.max(1, Math.floor(distance / steps));
    
    // Bắt đầu hiệu ứng quay mượt
    let currentStep = 0;
    
    function rotateStep() {
        currentStep++;
        
        // Nếu đã gần đến đích, nhảy trực tiếp
        if (currentStep >= steps - 1 || Math.abs(currentImageIndex - targetIndex) <= stepSize) {
            updateImage(targetIndex);
            startAutoRotateTimer(); // Đặt lại hẹn giờ sau khi hoàn thành
            return;
        }
        
        // Di chuyển theo từng bước
        const nextIndex = (currentImageIndex + stepSize) % totalImages;
        updateImage(nextIndex);
        
        // Tiếp tục quay sau một khoảng thời gian
        setTimeout(rotateStep, 50);
    }
    
    // Bắt đầu quá trình quay
    rotateStep();
}

// Legacy preload method - only used as fallback
const preloadAllImages = () => {
    console.log("Using fallback image loading");
    images = [];
    
    for (let i = 0; i < totalImages; i++) {
        const img = document.createElement('img');
        const fileNumber = 10000 + i;
        
        // Kiểm tra trường hợp đặc biệt cho file SVG
        if (i === 40) { // Các index cho file SVG đặc biệt
            img.src = `./rotate-es/Rotate-hous/imgs/${fileNumber}.jpg`;
        } else {
            img.src = `./rotate-es/Rotate-hous/imgs/${fileNumber}.jpg`;
        }
        
        img.alt = `Góc ${fileNumber}`;
        img.style.display = 'none';
        containerbtt.appendChild(img);
        images.push(img);
    }
    
    if (images.length > 0) {
        images[0].style.display = 'block';
        images[0].classList.add('active');
    }
};

// Load Rectangles
const loadRectanglesFromJSON = async () => {
    try {
        loadedRectangles.forEach(rect => rect.remove());
        loadedRectangles = [];
        const response = await fetch('./data1.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        rectanglesData = data.rectangles;
        createRectangleElements();
    } catch (error) {
        console.error("Could not load or parse data1.json:", error);
    }
};

// Create Rectangles
const createRectangleElements = () => {
    // Xóa các rectangle hiện có để tránh trùng lặp
    loadedRectangles.forEach(rect => rect.remove());
    loadedRectangles = [];

    // Kiểm tra dữ liệu JSON có hợp lệ không
    if (!rectanglesData || rectanglesData.length === 0) {
        console.warn('No rectangles data available.');
        return;
    }

    // Kích thước cơ sở (base) của hình ảnh
    const baseWidth = 1800;
    const baseHeight = 820;

    // Lấy kích thước hiện tại của container
    const containerRect = containerbtt.getBoundingClientRect();
    const currentWidth = containerRect.width;
    const currentHeight = containerRect.height;

    // Tính tỷ lệ dựa trên cả chiều rộng và chiều cao, lấy giá trị nhỏ hơn để giữ tỷ lệ khung hình
    const scaleX = currentWidth / baseWidth;
    const scaleY = currentHeight / baseHeight;
    const scale = Math.min(scaleX, scaleY);

    // Duyệt qua dữ liệu rectangles để tạo các phần tử
    rectanglesData.forEach((rectData) => {
        // Tạo phần tử rectangle
        const div = document.createElement('div');
        div.classList.add('rectangle');

        // Tính toán tọa độ và kích thước đã được scale
        const scaledX = (rectData.position.x / baseWidth) * currentWidth;
        const scaledY = (rectData.position.y / baseHeight) * currentHeight;
        const scaledWidth = (rectData.dimensions.width / baseWidth) * currentWidth;
        const scaledHeight = (rectData.dimensions.height / baseHeight) * currentHeight;

        // Áp dụng tọa độ và kích thước cho rectangle
        div.style.left = `${scaledX}px`;
        div.style.top = `${scaledY}px`;
        div.style.width = `${scaledWidth}px`;
        div.style.height = `${scaledHeight}px`;

        // Tạo phần tử tooltip
        const tooltip = document.createElement('div');
        tooltip.classList.add('apartment-tooltip');
        tooltip.innerHTML = `<h3>${rectData.info_card?.title || 'Thông tin'}</h3>`;

        // Đo chiều rộng thực tế của tooltip
        document.body.appendChild(tooltip);
        const tooltipWidth = tooltip.offsetWidth;
        document.body.removeChild(tooltip);
        div.appendChild(tooltip);

        // Kiểm tra xem tooltip có vượt quá container không
        const tooltipMargin = 45;
        if (scaledX + scaledWidth + tooltipWidth + tooltipMargin > currentWidth) {
            div.classList.add('tooltip-left');
        }

        // Thêm sự kiện hover để hiển thị/hidden tooltip
        div.addEventListener('mouseenter', () => {
            div.classList.add('hovered');
        });
        div.addEventListener('mouseleave', () => {
            div.classList.remove('hovered');
        });

        // Thêm sự kiện click để chuyển hướng đến trang chi tiết
        div.addEventListener('click', (event) => {
            event.stopPropagation();
            const rectData = rectanglesData.find(
                (rect) => rect.info_card?.title === tooltip.querySelector('h3').innerText
            );
            if (rectData) {
                const id = rectData.info_card?.id;
                const title = rectData.info_card?.title;
                const buttonText = rectData.info_card?.button_text;
                const items = rectData.info_card?.items;
                const url = `./detail.html`;
                window.location.href = url;
            }
        });

        // Thêm rectangle vào container
        containerbtt.appendChild(div);
        loadedRectangles.push(div);
    });

    // Cập nhật hình ảnh hiện tại và trạng thái hiển thị của rectangles
    updateImage(currentImageIndex);
};

// Reset Button
document.getElementById('resetBtn').addEventListener('click', () => {
    // Dừng hiệu ứng quán tính
    stopInertia();
    
    // Quay về vị trí ban đầu
    updateImage(0);
    isInteracting = false;
    containerbtt.style.cursor = "grab";
    startAutoRotateTimer();
});

// Add a smooth scroll feature - scroll wheel can rotate images
containerbtt.addEventListener('wheel', (e) => {
    e.preventDefault();
    
    // Dừng hiệu ứng quán tính khi người dùng sử dụng scroll wheel
    stopInertia();
    resetAutoRotateTimer();
    
    // Tính toán hướng di chuyển dựa trên scroll
    const direction = e.deltaY > 0 ? -1 : 1;
    const nextIndex = (currentImageIndex + direction + totalImages) % totalImages;
    updateImage(nextIndex);
}, { passive: false });

// Event Listeners
containerbtt.addEventListener('mousedown', (e) => {
    if (e.target === containerbtt || e.target.tagName === 'IMG') {
        startInteraction(e.clientX);
        e.preventDefault();
    }
});

document.addEventListener('mousemove', (e) => {
    if (isInteracting) {
        handleMove(e.clientX);
        e.preventDefault();
    }
});

document.addEventListener('mouseup', endInteraction);
document.addEventListener('mouseleave', endInteraction);

containerbtt.addEventListener('touchstart', (e) => {
    if (e.target === containerbtt || e.target.tagName === 'IMG') {
        startInteraction(e.touches[0].clientX);
        e.preventDefault();
    }
}, { passive: false });

document.addEventListener('touchmove', (e) => {
    if (isInteracting) {
        handleMove(e.touches[0].clientX);
        e.preventDefault();
    }
}, { passive: false });

document.addEventListener('touchend', endInteraction);
document.addEventListener('touchcancel', endInteraction);

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    if (memoryOptimizationTimer) {
        clearInterval(memoryOptimizationTimer);
    }
    if (inertiaAnimationId) {
        cancelAnimationFrame(inertiaAnimationId);
    }
    if (autoRotateTimer) {
        clearTimeout(autoRotateTimer);
    }
    
    images.forEach(img => {
        img.src = '';
        img.remove();
    });
    
    images = [];
    loadedRectangles = [];
    rectanglesData = [];
    moveHistory = [];
});

// Initial Setup
window.addEventListener('load', function() {
    if (!document.getElementById('loadingOverlay')) {
        initializeViewer();
    }
});