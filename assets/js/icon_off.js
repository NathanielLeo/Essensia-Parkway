function toggleIcon(element) {
          console.log("Đã click vào icon");
          const img = element.querySelector('img');
          if (!img) return;

          const src = img.getAttribute('src');
          const isActive = element.classList.contains('active');

          // Đảo ngược trạng thái
          const newActiveState = !isActive;

          // Chuyển đổi hình ảnh
          if (newActiveState) {
            // Bật: sử dụng hình ảnh gốc (không có _off)
            img.setAttribute('src', src.replace('.svg', '_off.svg'));
            element.classList.add('active');
          } else {
            // Tắt: sử dụng hình ảnh có _off
            img.setAttribute('src', src.replace('_off.svg', '.svg'));
            element.classList.remove('active');
          }

          // Xử lý autorotation cho button auto_rotation
          if (element.classList.contains('auto_rotation')) {
            if (newActiveState) {
              getKrPanoInstance().call("pl_resume_route();");
            } else {
              getKrPanoInstance().call("pl_pause_route();");
            }
          }

          return newActiveState;
        }
        // Đảm bảo hàm có thể được gọi từ bên ngoài
        window.toggleIcon = toggleIcon;