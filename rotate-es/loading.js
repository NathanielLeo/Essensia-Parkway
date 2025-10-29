// Loading script with video intro for 360 image rotation viewer
document.addEventListener('DOMContentLoaded', function() {
    const totalImages = 41;
    const loadingOverlay = document.getElementById('loadingOverlay');
    const progressBar = document.getElementById('loadingProgressBar');
    const percentText = document.getElementById('loadingPercent');
    const containerbtt = document.getElementById('containerbtt');
    const introVideo = document.getElementById('introVideo');
    
    // Đảm bảo video phát ngay lập tức
    playVideoImmediately();
    
    // Thiết lập tham số tải hình
    const BATCH_SIZE = 5;
    const BATCH_DELAY = 300; // Tăng delay để ưu tiên video
    
    // Theo dõi tiến độ
    let loadedCount = 0;
    let imagesLoaded = false;
    let videoEnded = false;
    window.preloadedImages = [];
    
    // Đảm bảo video phát ngay lập tức
    function playVideoImmediately() {
        // Phát video ngay lập tức
        const playPromise = introVideo.play();
        
        // Xử lý lỗi phát tự động
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error('Auto-play was prevented:', error);
                // Thêm tương tác người dùng để phát video
                document.addEventListener('click', function playVideoOnUserInteraction() {
                    introVideo.play().then(() => {
                        // Chỉ cần phát một lần
                        document.removeEventListener('click', playVideoOnUserInteraction);
                    }).catch(e => console.error('Video play error after user interaction:', e));
                }, { once: true });
            });
        }
        
        // Đảm bảo theo dõi khi video kết thúc
        introVideo.addEventListener('ended', function() {
            console.log("Video ended");
            videoEnded = true;
            checkReadyToShow();
        });
    }
    
    // Kiểm tra xem đã sẵn sàng hiển thị hình ảnh 360 chưa
    function checkReadyToShow() {
        // Nếu video đã kết thúc
        if (videoEnded) {
            // Nếu tất cả hình ảnh đã tải xong
            if (imagesLoaded) {
                finishLoading();
            } else {
                // Nếu hình ảnh chưa tải xong, thêm class loading-complete để làm mờ video
                loadingOverlay.classList.add('loading-complete');
            }
        }
    }
    
    // Cập nhật thanh tiến trình
    function updateProgress() {
        const percent = Math.round((loadedCount / totalImages) * 100);
        requestAnimationFrame(() => {
            progressBar.style.width = `${percent}%`;
            percentText.textContent = `${percent}%`;
        });
        
        if (loadedCount === totalImages) {
            // Đánh dấu đã tải xong hình ảnh
            imagesLoaded = true;
            
            // Tự động chuyển sang trình xem 360 độ nếu video đã kết thúc
            if (videoEnded) {
                finishLoading();
            } else {
                // Nếu video chưa kết thúc, thêm listener để chờ video kết thúc
                introVideo.addEventListener('ended', finishLoading, { once: true });
                
                // Trong trường hợp video quá dài, tự động kết thúc sau 2 giây từ khi tải xong
                setTimeout(finishLoading, 2000);
            }
        }
    }
    
    // Hoàn thành quá trình tải
    function finishLoading() {
        // Dừng video nếu đang chạy
        if (!introVideo.paused) {
            introVideo.pause();
        }
        
        // Sắp xếp hình theo thứ tự số
        window.preloadedImages.sort((a, b) => {
            const numA = parseInt(a.src.match(/\d+/)[0]);
            const numB = parseInt(b.src.match(/\d+/)[0]);
            return numA - numB;
        });
        
        // Ẩn màn hình loading
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
                if (typeof initializeViewer === 'function') {
                    initializeViewer();
                }
            }, 500);
        }, 500);
    }
    
    // Trì hoãn việc tải hình ảnh để ưu tiên cho video
    setTimeout(() => {
        // Bắt đầu tải hình
        loadImageBatch(0);
    }, 500);
    
    // Tải hình theo batch
    function loadImageBatch(startIndex) {
        if (startIndex >= totalImages) return;
        
        const endIndex = Math.min(startIndex + BATCH_SIZE, totalImages);
        
        for (let i = startIndex; i < endIndex; i++) {
            const fileNumber = 10000 + i;
            
            const img = document.createElement('img');
            
            // Kiểm tra trường hợp đặc biệt cho file SVG
            if (i === 40) { // Các index cho file SVG đặc biệt
                img.src = `./rotate-es/Rotate-hous/imgs/${fileNumber}.jpg`;
            } else {
                img.src = `./rotate-es/Rotate-hous/imgs/${fileNumber}.jpg`;
            }
            
            img.alt = `Góc ${fileNumber}`;
            img.style.display = 'none';
            img.dataset.index = i;
            
            img.onload = function() {
                loadedCount++;
                updateProgress();
            };
            
            img.onerror = function() {
                console.error(`Failed to load image: ${img.src}`);
                loadedCount++;
                updateProgress();
            };
            
            containerbtt.appendChild(img);
            window.preloadedImages.push(img);
            
            // Hiển thị hình đầu tiên khi tải xong
            if (i === 0) {
                img.addEventListener('load', function() {
                    if (this === window.preloadedImages[0]) {
                        requestAnimationFrame(() => {
                            this.style.display = 'block';
                            this.classList.add('active');
                        });
                    }
                });
            }
        }
        
        // Lên lịch batch tiếp theo
        setTimeout(() => {
            loadImageBatch(endIndex);
        }, BATCH_DELAY);
    }
}); 