// Cập nhật trạng thái hiển thị bản đồ mini
let mapMiniVisible = false;

// Hàm toggleMapMini
function toggleMapMini() {
  console.log("toggleMapMini called");

  const krpano = getKrPanoInstance();
  if (!krpano) {
    console.error("Không thể lấy instance krpano");
    return;
  }

  try {
    if (typeof krpano.call === "function") {
      console.log("Gọi action toggle_floor_plan_visibility");
      krpano.call("toggle_floor_plan_visibility()");
      mapMiniVisible = !mapMiniVisible;

      // Cập nhật trạng thái nút
      updateMapButtonState();

      // Cập nhật icon
      const mapButtons = document.querySelectorAll(
        '.tool-btn[title="Map"], .tool-btn[data-action="toggleMap"]'
      );
      mapButtons.forEach((button) => {
        toggleIconImage(button, mapMiniVisible);
      });
    } else {
      console.error("krpano.call không phải là một hàm");
      toggleMapMiniFallback(); // Dùng fallback nếu không có call
    }
  } catch (error) {
    console.error("Lỗi khi gọi toggle_floor_plan_visibility:", error);
    toggleMapMiniFallback();
  }
}

// Hàm fallback khi không dùng được krpano.call
function toggleMapMiniFallback() {
  console.log("Sử dụng phương thức fallback để toggle bản đồ mini");

  const krpano = getKrPanoInstance();
  if (!krpano) {
    console.error("Không thể lấy instance krpano trong fallback");
    return;
  }

  try {
    let visible = false;

    try {
      visible = krpano.get("layer[floorplan_container].visible");
    } catch (e) {
      console.error(
        "Không thể lấy trạng thái của layer floorplan_container:",
        e
      );
    }

    // Đảo ngược trạng thái hiển thị
    krpano.set("layer[floorplan_container].visible", !visible);
    mapMiniVisible = !visible;

    // Cập nhật trạng thái nút
    updateMapButtonState();

    // Cập nhật icon
    const mapButtons = document.querySelectorAll(
      '.tool-btn[title="Map"], .tool-btn[data-action="toggleMap"]'
    );
    mapButtons.forEach((button) => {
      toggleIconImage(button, mapMiniVisible);
    });
  } catch (error) {
    console.error("Lỗi khi sử dụng phương thức fallback:", error);
  }
}
