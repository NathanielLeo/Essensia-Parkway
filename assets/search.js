/****************************************
 * SEARCH & VOICE RECOGNITION SCRIPT *
 ****************************************/

document.addEventListener("DOMContentLoaded", () => {
  console.log("Search.js loaded");

  // --- Elements ---
  const searchBox = document.getElementById("search");
  const suggestions = document.getElementById("suggestions");
  const searchButtonInline = document.querySelector(
    "#searchContainer .search-button-inline"
  );
  const micButton = document.getElementById("mic-button");
  const showSearchBtn = document.getElementById("showSearchBtn");
  const searchInnerContainer = document.querySelector(
    "#searchContainer .search-inner-container"
  );

  console.log("Elements found:", {
    searchBox: !!searchBox,
    suggestions: !!suggestions,
    searchButtonInline: !!searchButtonInline,
    micButton: !!micButton,
    showSearchBtn: !!showSearchBtn,
    searchInnerContainer: !!searchInnerContainer,
  });

  // --- State ---
  const maxSuggestions = 5;
  let currentBestSuggestion = ""; // Lưu title của suggestion tốt nhất hiện tại
  let currentBestSuggestionName = ""; // Lưu name của suggestion tốt nhất hiện tại
  let selectedIndex = -1;
  let krpano = null; // KRPano interface instance
  let cachedScenes = []; // Cache for scene names/titles
  let sceneLoadTimeout = null; // For debouncing scene loads
  const SCENE_LOAD_DEBOUNCE_TIME = 500; // Debounce time in milliseconds

  // Thêm biến để theo dõi trạng thái
  let isKrpanoInitialized = false;
  let isLoadingScenes = false;
  let initializationAttempts = 0;
  const MAX_INITIALIZATION_ATTEMPTS = 5;
  let sceneInitInterval = null;

  // --- Toggle Search Input Visibility ---
  if (showSearchBtn) {
    showSearchBtn.addEventListener("click", (event) => {
      console.log("Search button clicked");
      event.preventDefault();
      if (searchInnerContainer) {
        // Nếu đang hiển thị, thêm class hiding trước khi ẩn
        if (searchInnerContainer.classList.contains("visible")) {
          // Thêm class hiding để chạy animation ẩn
          searchInnerContainer.classList.add("hiding");
          
          // Ẩn suggestions với animation
          if (suggestions.classList.contains("show")) {
            suggestions.classList.add("hiding");
          }
          
          // Đợi animation hoàn thành rồi mới ẩn hoàn toàn
          setTimeout(() => {
            searchInnerContainer.classList.remove("visible");
            searchInnerContainer.classList.remove("hiding");
            searchBox.value = "";
            
            // Ẩn suggestions
            suggestions.innerHTML = "";
            suggestions.classList.remove("show");
            suggestions.classList.remove("hiding");
            suggestions.style.display = "none";
          }, 300); // Thời gian bằng với thời gian của animation
        } else {
          // Hiển thị search container
          searchInnerContainer.classList.add("visible");
          console.log("Search container visible:", searchInnerContainer.classList.contains("visible"));
          
          // Không tự động focus vào ô input nữa
          // Người dùng sẽ cần nhấn vào ô input để bắt đầu nhập
        }
      } else {
        console.error("Search inner container not found");
      }
    });
  } else {
    console.error("Search button not found");
  }

  // Thêm event listener cho searchBox để hiển thị gợi ý khi người dùng nhấn vào
  if (searchBox) {
    searchBox.addEventListener("focus", function() {
      console.log("Search box focused");
      
      // Hiển thị gợi ý khi focus vào ô tìm kiếm
      if (searchBox.value.trim() === "") {
        // Nếu input rỗng, hiển thị các scene phổ biến
        if (!cachedScenes || cachedScenes.length === 0) {
          initializeKrpanoAndScenes();
        } else {
          showPopularScenes();
        }
      } else {
        // Nếu input có giá trị, hiển thị gợi ý
        updateSuggestions();
      }
    });
  }

  // Hiển thị các scene phổ biến khi mở ô tìm kiếm
  function showPopularScenes() {
    if (!cachedScenes || cachedScenes.length === 0) {
      console.warn("No cached scenes available for popular scenes");
      
      // Hiển thị thông báo đang tải
      suggestions.innerHTML = "";
      const loadingItem = document.createElement("div");
      loadingItem.classList.add("loading-message");
      loadingItem.textContent = "Đang tải dữ liệu...";
      suggestions.appendChild(loadingItem);
      suggestions.style.display = "block";
      suggestions.classList.add("show");
      
      // Thử khởi tạo KRPano và cache scenes
      if (!isLoadingScenes) {
        initializeKrpanoAndScenes();
      }
      
      return;
    }
    
    try {
      suggestions.innerHTML = "";
      
      // Hiển thị tiêu đề
      const titleElement = document.createElement("div");
      titleElement.classList.add("suggestion-title");
      titleElement.textContent = "Địa điểm phổ biến";
      suggestions.appendChild(titleElement);
      
      // Lấy 5 scene đầu tiên
      const popularScenes = cachedScenes.slice(
        0,
        Math.min(5, cachedScenes.length)
      );
      
      popularScenes.forEach((scene, index) => {
        let suggestionItem = document.createElement("div");
        suggestionItem.classList.add("list-group-item");
        suggestionItem.textContent = scene.title;
        suggestionItem.dataset.sceneName = scene.name;
        suggestionItem.dataset.index = index;
        
        suggestionItem.addEventListener("mousedown", (e) => {
          e.preventDefault();
          searchBox.value = scene.title;
          suggestions.innerHTML = "";
          suggestions.classList.remove("show");
          suggestions.style.display = "none";
          dicanh(scene.name);
        });
        
        suggestions.appendChild(suggestionItem);
      });
      
      suggestions.style.display = "block";
      suggestions.classList.add("show");
    } catch (error) {
      console.error("Error in showPopularScenes:", error);
      
      // Hiển thị thông báo lỗi
      suggestions.innerHTML = "";
      const errorItem = document.createElement("div");
      errorItem.classList.add("error-message");
      errorItem.textContent = "Đã xảy ra lỗi khi hiển thị địa điểm phổ biến";
      suggestions.appendChild(errorItem);
      suggestions.style.display = "block";
      suggestions.classList.add("show");
    }
  }

  // --- KRPano Integration ---
  window.krpanoReady = function (krpanoInterface) {
    console.log("krpano interface ready.");
    krpano = krpanoInterface;
    cacheScenes();
  };

  // Hàm khởi tạo KRPano và cache scenes
  function initializeKrpanoAndScenes() {
    console.log("Initializing KRPano and scenes...");
    
    // Đánh dấu đang khởi tạo
    isLoadingScenes = true;
    
    // Tăng số lần thử
    initializationAttempts++;
    console.log(`Initialization attempt: ${initializationAttempts}/${MAX_INITIALIZATION_ATTEMPTS}`);
    
    // Lấy instance KRPano
    if (!krpano || !krpano.get) {
      console.log("Getting KRPano instance...");
      krpano = getKrPanoInstance();
    }
    
    // Kiểm tra xem KRPano đã sẵn sàng chưa
    if (krpano && krpano.get) {
      try {
        // Kiểm tra xem có thể truy cập scene.count không
        const sceneCount = krpano.get("scene.count");
        console.log(`KRPano initialized successfully. Scene count: ${sceneCount}`);
        
        if (sceneCount && sceneCount > 0) {
          isKrpanoInitialized = true;
          
          // Cache scenes
          cacheScenes();
          
          // Xóa interval nếu đã khởi tạo thành công
          if (sceneInitInterval) {
            clearInterval(sceneInitInterval);
            sceneInitInterval = null;
            console.log("Cleared initialization interval after successful init");
          }
          
          return true;
        } else {
          console.warn("KRPano initialized but no scenes found");
        }
      } catch (error) {
        console.error("Error checking KRPano initialization:", error);
      }
    } else {
      console.warn("KRPano not ready yet");
    }
    
    // Nếu đã thử quá nhiều lần, tạo dữ liệu mẫu
    if (initializationAttempts >= MAX_INITIALIZATION_ATTEMPTS) {
      console.warn(`Max initialization attempts (${MAX_INITIALIZATION_ATTEMPTS}) reached. Creating fallback data.`);
      createFallbackScenes();
      
      // Xóa interval
      if (sceneInitInterval) {
        clearInterval(sceneInitInterval);
        sceneInitInterval = null;
        console.log("Cleared initialization interval after max attempts");
      }
      
      return true;
    }
    
    return false;
  }

  // Hàm tạo dữ liệu mẫu khi không thể khởi tạo KRPano
  function createFallbackScenes() {
    console.log("Creating fallback scenes data");
    cachedScenes = [
      { name: "scene_living_room", title: "Phòng khách", normalized: "phong khach" },
      { name: "scene_bedroom", title: "Phòng ngủ", normalized: "phong ngu" },
      { name: "scene_kitchen", title: "Nhà bếp", normalized: "nha bep" },
      { name: "scene_bathroom", title: "Phòng tắm", normalized: "phong tam" },
      { name: "scene_balcony", title: "Ban công", normalized: "ban cong" }
    ];
    
    isLoadingScenes = false;
    console.log("Fallback scenes created:", cachedScenes.length);
  }

  // Cải thiện hàm cacheScenes
  function cacheScenes() {
    console.log("cacheScenes called");
    
    // Nếu đã có cached scenes, không cần cache lại
    if (cachedScenes && cachedScenes.length > 0) {
      console.log("Scenes already cached, count:", cachedScenes.length);
      isLoadingScenes = false;
      return;
    }
    
    // Đánh dấu đang tải
    isLoadingScenes = true;
    
    // Kiểm tra KRPano
    if (!krpano || !krpano.get) {
      console.warn("KRPano not initialized for caching scenes");
      initializeKrpanoAndScenes();
      return;
    }
    
    try {
      // Kiểm tra scene count
      let sceneCount;
      try {
        sceneCount = krpano.get("scene.count");
        console.log(`Scene count from KRPano: ${sceneCount}`);
      } catch (e) {
        console.error("Error getting scene count:", e);
        isLoadingScenes = false;
        return;
      }
      
      if (!sceneCount || sceneCount <= 0) {
        console.warn("No scenes found in KRPano");
        isLoadingScenes = false;
        return;
      }
      
      // Reset cached scenes
      cachedScenes = [];
      
      // Cache scenes với timeout
      const cacheTimeout = setTimeout(() => {
        console.warn("Scene caching timed out");
        if (cachedScenes.length === 0) {
          createFallbackScenes();
        }
        isLoadingScenes = false;
      }, 5000);
      
      for (let i = 0; i < sceneCount; i++) {
        try {
          let sceneName = krpano.get(`scene[${i}].name`);
          let sceneTitle = krpano.get(`scene[${i}].title`);
          
          if (sceneName && sceneTitle) {
            cachedScenes.push({
              name: sceneName,
              title: sceneTitle,
              normalized: normalizeText(sceneTitle),
              dotViewName: sceneName.startsWith("dot_") ? sceneName : null,
            });
          } else {
            console.warn(`Scene index ${i} missing name or title.`);
          }
        } catch (e) {
          console.error(`Error processing scene ${i}:`, e);
        }
      }
      
      // Hủy timeout
      clearTimeout(cacheTimeout);
      
      console.log("Scenes cached successfully:", cachedScenes.length);
      if (cachedScenes.length > 0) {
        console.log("First scene:", cachedScenes[0]);
      } else {
        console.warn("No scenes were cached");
        createFallbackScenes();
      }
      
      // Đánh dấu đã tải xong
      isLoadingScenes = false;
    } catch (error) {
      console.error("Error in cacheScenes:", error);
      isLoadingScenes = false;
      createFallbackScenes();
    }
  }

  function dicanh(sceneName) {
    if (!sceneName) {
      console.error("dicanh called with invalid sceneName:", sceneName);
      return;
    }

    if (krpano && krpano.get) {
      const currentScene = krpano.get("xml.scene"); // đây mới là tên scene thật
      console.log("Current scene:", currentScene);

      // Check if the scene exists in our cache
      const sceneExists = cachedScenes.some(
        (scene) =>
          scene.name === sceneName ||
          (scene.dotViewName && scene.dotViewName === sceneName)
      );

      if (!sceneExists) {
        console.error(`Scene "${sceneName}" not found in cached scenes.`);
        alert(`Không tìm thấy cảnh: "${sceneName}"`);
        return;
      }

      if (currentScene === sceneName) {
        console.log(`Scene ${sceneName} is already loaded, skipping reload.`);
        return;
      }

      if (sceneLoadTimeout) {
        clearTimeout(sceneLoadTimeout);
        console.log(`Cancelling previous scene load request`);
      }

      sceneLoadTimeout = setTimeout(() => {
        console.log(`Calling krpano to load scene: ${sceneName}`);

        // Try to load the scene and handle any errors
        try {
          getKrPanoInstance().call(
            `loadscene('${sceneName}', null, MERGE, BLEND(1))`
          );
        } catch (error) {
          console.error(`Error loading scene ${sceneName}:`, error);
          alert(`Lỗi khi tải cảnh: "${sceneName}"`);
          return;
        }

        sceneLoadTimeout = null;

        const targetScene = cachedScenes.find((s) => s.name === sceneName);
        searchBox.value = "";
        searchBox.placeholder = targetScene ? targetScene.title : "Search...";

        suggestions.innerHTML = "";
        suggestions.classList.remove("show");
        suggestions.style.display = "none";

        searchInnerContainer.classList.remove("visible");
      }, SCENE_LOAD_DEBOUNCE_TIME);
    } else {
      console.error("KRPano is not initialized or get() is missing.");
      alert("Lỗi: Trình xem panorama chưa sẵn sàng.");
    }
  }

  // --- Search Logic ---
  function normalizeText(text) {
    if (typeof text !== "string") return "";
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // Cải thiện hàm updateSuggestions để thêm phân loại và hiển thị kết quả tốt hơn
  function updateSuggestions() {
    // Nếu đang tải scenes, hiển thị thông báo đang tải
    if (isLoadingScenes) {
      console.log("Scenes are currently loading, showing loading state");
      suggestions.innerHTML = "";
      const loadingItem = document.createElement("div");
      loadingItem.classList.add("loading-message");
      loadingItem.textContent = "Đang tải dữ liệu...";
      suggestions.appendChild(loadingItem);
      suggestions.style.display = "block";
      suggestions.classList.add("show");
      return;
    }
    
    // Kiểm tra xem đã có cached scenes chưa
    if (!cachedScenes || cachedScenes.length === 0) {
      console.log("No cached scenes available, attempting to initialize");
      
      // Nếu chưa có interval, tạo một interval để khởi tạo KRPano và cache scenes
      if (!sceneInitInterval) {
        sceneInitInterval = setInterval(() => {
          const initialized = initializeKrpanoAndScenes();
          if (initialized) {
            // Nếu đã khởi tạo thành công, gọi lại updateSuggestions
            updateSuggestions();
          }
        }, 1000);
      }
      
      // Hiển thị thông báo đang tải
      suggestions.innerHTML = "";
      const loadingItem = document.createElement("div");
      loadingItem.classList.add("loading-message");
      loadingItem.textContent = "Đang tải dữ liệu...";
      suggestions.appendChild(loadingItem);
      suggestions.style.display = "block";
      suggestions.classList.add("show");
      return;
    }
    
    // Đến đây, chúng ta đã có cachedScenes
    let keyword = normalizeText(searchBox.value.trim());
    suggestions.innerHTML = "";
    currentBestSuggestion = "";
    currentBestSuggestionName = "";
    selectedIndex = -1;
    
    if (keyword === "") {
      // Hiển thị các scene phổ biến khi input rỗng
      showPopularScenes();
      return;
    }
    
    try {
      // Tìm kiếm với scoring
      let scoredScenes = cachedScenes
        .map((scene) => {
          const score = calculateSearchScore(keyword, scene.normalized);
          return { ...scene, score };
        })
        .filter((scene) => scene.score > 0);
      
      // Sắp xếp theo điểm số
      scoredScenes.sort((a, b) => b.score - a.score);
      
      // Lấy kết quả tốt nhất
      let matchedScenes = scoredScenes.slice(0, maxSuggestions);
      
      if (matchedScenes.length > 0) {
        currentBestSuggestion = matchedScenes[0].title;
        currentBestSuggestionName = matchedScenes[0].name;
        
        // Phân loại kết quả
        const exactMatches = matchedScenes.filter((scene) => scene.score > 0.8);
        const goodMatches = matchedScenes.filter(
          (scene) => scene.score <= 0.8 && scene.score > 0.5
        );
        const otherMatches = matchedScenes.filter((scene) => scene.score <= 0.5);
        
        // Hiển thị kết quả phân loại
        if (exactMatches.length > 0) {
          addSuggestionCategory("Kết quả chính xác", exactMatches);
        }
        
        if (goodMatches.length > 0) {
          addSuggestionCategory("Kết quả liên quan", goodMatches);
        }
        
        if (otherMatches.length > 0) {
          addSuggestionCategory("Kết quả khác", otherMatches);
        }
      } else {
        // Hiển thị thông báo không tìm thấy
        const noResultItem = document.createElement("div");
        noResultItem.classList.add("no-results");
        noResultItem.textContent = `Không tìm thấy kết quả cho "${searchBox.value}"`;
        suggestions.appendChild(noResultItem);
      }
      
      if (matchedScenes.length > 0 || keyword !== "") {
        suggestions.style.display = "block";
        suggestions.classList.add("show");
      } else {
        suggestions.style.display = "none";
        suggestions.classList.remove("show");
      }
    } catch (error) {
      console.error("Error in updateSuggestions:", error);
      
      // Hiển thị thông báo lỗi
      suggestions.innerHTML = "";
      const errorItem = document.createElement("div");
      errorItem.classList.add("error-message");
      errorItem.textContent = "Đã xảy ra lỗi khi tìm kiếm";
      suggestions.appendChild(errorItem);
      suggestions.style.display = "block";
      suggestions.classList.add("show");
    }
  }

  /**
   * Calculate a search score between 0 and 1 for how well a keyword matches a target string
   * Higher scores indicate better matches
   * @param {string} keyword - The search keyword (normalized)
   * @param {string} target - The target string to search in (normalized)
   * @returns {number} - Score between 0 and 1
   */
  function calculateSearchScore(keyword, target) {
    if (!keyword || !target) return 0;

    // Exact match gets highest score
    if (keyword === target) return 1.0;

    // Check if target contains the keyword
    if (target.includes(keyword)) {
      // Calculate how much of the target is matched by the keyword
      const matchRatio = keyword.length / target.length;

      // Boost score if keyword is at the beginning
      const startsWithBonus = target.startsWith(keyword) ? 0.2 : 0;

      // Boost score if keyword is a complete word in target
      const wordBoundaryBonus = target.match(new RegExp(`\\b${keyword}\\b`))
        ? 0.15
        : 0;

      return 0.6 + matchRatio * 0.2 + startsWithBonus + wordBoundaryBonus;
    }

    // Check for partial word matches
    const keywordWords = keyword.split(/\s+/);
    const targetWords = target.split(/\s+/);

    // Count how many keyword words match target words
    let matchedWords = 0;
    for (const kw of keywordWords) {
      for (const tw of targetWords) {
        if (tw.includes(kw) || kw.includes(tw)) {
          matchedWords++;
          break;
        }
      }
    }

    if (matchedWords > 0) {
      return 0.3 + (matchedWords / keywordWords.length) * 0.3;
    }

    // Check for character-based similarity
    return getSimilarity(keyword, target) * 0.5;
  }

  function findBestMatch(keyword) {
    if (!keyword) return null;
    let bestMatch = null;
    let highestScore = 0;

    cachedScenes.forEach((scene) => {
      let score = calculateSearchScore(keyword, scene.normalized);
      if (score > highestScore && score > 0.3) {
        // Lower threshold for better results
        highestScore = score;
        bestMatch = scene;
      }
    });

    console.log(
      `Best match for "${keyword}" (Score: ${highestScore}):`,
      bestMatch?.title
    );
    return bestMatch;
  }

  function getSimilarity(input, target) {
    // Improved Levenshtein distance calculation
    if (!input || !target) return 0;

    // For very short strings, use simple character matching
    if (input.length < 3 || target.length < 3) {
      let matches = 0;
      let length = Math.min(input.length, target.length);
      for (let i = 0; i < length; i++) {
        if (input[i] === target[i]) matches++;
        else break;
      }
      return target.length > 0 ? matches / target.length : 0;
    }

    // For longer strings, use a simplified Levenshtein distance
    const m = input.length;
    const n = target.length;
    const matrix = Array(m + 1)
      .fill()
      .map(() => Array(n + 1).fill(0));

    // Initialize first row and column
    for (let i = 0; i <= m; i++) matrix[i][0] = i;
    for (let j = 0; j <= n; j++) matrix[0][j] = j;

    // Fill in the rest of the matrix
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = input[i - 1] === target[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1, // deletion
          matrix[i][j - 1] + 1, // insertion
          matrix[i - 1][j - 1] + cost // substitution
        );
      }
    }

    // Calculate similarity from Levenshtein distance
    const distance = matrix[m][n];
    const maxLength = Math.max(m, n);
    return maxLength > 0 ? 1 - distance / maxLength : 0;
  }

  /**
   * Hàm tìm kiếm và điều hướng scene.
   * @param {string|null} directSceneName - Nếu được cung cấp, điều hướng trực tiếp đến scene này.
   */
  function searchScene(directSceneName = null) {
    // Ưu tiên 1: Nếu có scene name trực tiếp (từ click suggestion hoặc phím Enter trên suggestion)
    if (directSceneName) {
      console.log(`searchScene called with direct name: ${directSceneName}`);

      // Verify the scene exists in our cache
      const sceneExists = cachedScenes.some(
        (scene) =>
          scene.name === directSceneName ||
          (scene.dotViewName && scene.dotViewName === directSceneName)
      );

      if (!sceneExists) {
        console.error(`Scene "${directSceneName}" not found in cached scenes.`);
        alert(`Không tìm thấy cảnh: "${directSceneName}"`);
        return;
      }

      dicanh(directSceneName);
      return;
    }

    let searchTerm = searchBox.value.trim();
    if (!searchTerm) {
      console.log("searchScene called with empty input.");
      return; // Không làm gì nếu input rỗng
    }
    console.log(`searchScene called with input: "${searchTerm}"`);

    let normalizedSearch = normalizeText(searchTerm);

    // Ưu tiên 2: Tìm kiếm khớp chính xác (đã chuẩn hóa) trong cache
    let exactMatch = cachedScenes.find(
      (scene) => scene.normalized === normalizedSearch
    );
    if (exactMatch) {
      console.log("Found exact normalized match:", exactMatch.title);
      dicanh(exactMatch.name);
      return;
    }

    // Ưu tiên 3: Nếu input khớp với suggestion tốt nhất hiện tại (được lưu từ updateSuggestions)
    // Điều này hữu ích khi nhấn Enter mà không chọn suggestion cụ thể
    if (searchTerm === currentBestSuggestion && currentBestSuggestionName) {
      console.log(
        "Input matches current best suggestion:",
        currentBestSuggestion
      );
      dicanh(currentBestSuggestionName);
      return;
    }

    // Ưu tiên 4: Tìm kiếm gần đúng nhất dựa trên input hiện tại
    console.log(
      "No exact match or best suggestion match. Finding best match..."
    );
    let bestMatch = findBestMatch(normalizedSearch);
    if (bestMatch) {
      console.log("Found best match via findBestMatch:", bestMatch.title);
      dicanh(bestMatch.name);
    } else {
      console.log("No suitable scene found for:", searchTerm);
      alert(`Không tìm thấy cảnh phù hợp cho: "${searchTerm}"`);
    }
  }

  function updateHighlight(items) {
    items.forEach((item, index) => {
      if (index === selectedIndex) {
        item.classList.add("highlight");
        item.scrollIntoView({ block: "nearest" });
      } else {
        item.classList.remove("highlight");
      }
    });
    // Cập nhật input để phản ánh lựa chọn (tùy chọn)
    // if (selectedIndex >= 0 && items[selectedIndex]) {
    //    searchBox.value = items[selectedIndex].textContent;
    // }
  }

  // --- Event Listeners ---
  searchBox.addEventListener("input", updateSuggestions);

  searchBox.addEventListener("blur", () => {
    setTimeout(() => {
      // Chỉ ẩn nếu con trỏ không nằm trên suggestions list
      const isHoveringSuggestions = suggestions.matches(":hover");
      if (!isHoveringSuggestions) {
        suggestions.style.display = "none";
        suggestions.classList.remove("show");
        console.log("Suggestions hidden on blur (not hovering).");
      } else {
        console.log("Suggestions kept visible on blur (hovering).");
      }
    }, 200);
  });

  searchBox.addEventListener("keydown", (event) => {
    const items = suggestions.querySelectorAll(".list-group-item");
    const suggestionsVisible = suggestions.classList.contains("show");

    if (event.key === "Enter") {
      event.preventDefault(); // Ngăn form submit (nếu có)
      if (suggestionsVisible && selectedIndex >= 0 && items[selectedIndex]) {
        // Nhấn Enter khi đang highlight một suggestion
        const selectedSceneName = items[selectedIndex].dataset.sceneName;
        searchBox.value = items[selectedIndex].textContent; // Cập nhật input
        console.log(
          `Enter pressed on highlighted suggestion: ${items[selectedIndex].textContent}`
        );
        searchScene(selectedSceneName); // Điều hướng đến scene đã chọn
      } else {
        // Nhấn Enter mà không highlight suggestion nào, hoặc suggestions không hiển thị
        // -> Thực hiện tìm kiếm dựa trên nội dung input hiện tại
        console.log(
          `Enter pressed in input field. Searching for: "${searchBox.value}"`
        );
        searchScene(); // Gọi searchScene không có tham số directSceneName
      }
      // Ẩn suggestions sau khi nhấn Enter
      suggestions.style.display = "none";
      suggestions.classList.remove("show");
      selectedIndex = -1; // Reset selection
      return; // Đã xử lý Enter
    }

    // Chỉ xử lý ArrowUp/ArrowDown/Escape nếu suggestions đang hiển thị
    if (!suggestionsVisible || items.length === 0) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        selectedIndex = (selectedIndex + 1) % items.length;
        updateHighlight(items);
        break;
      case "ArrowUp":
        event.preventDefault();
        selectedIndex = (selectedIndex - 1 + items.length) % items.length;
        updateHighlight(items);
        break;
      case "Escape":
        event.preventDefault();
        suggestions.style.display = "none";
        suggestions.classList.remove("show");
        selectedIndex = -1;
        searchBox.value = ""; // Tùy chọn: Xóa input khi nhấn Escape
        break;
    }
  });

  // *** SỬA LỖI CLICK NÚT SEARCH BÊN TRONG INPUT ***
  searchButtonInline.addEventListener("click", () => {
    console.log("Inline search button clicked.");
    // Luôn gọi searchScene không có tham số để nó tìm dựa trên input hiện tại
    searchScene();
  });

  // --- Voice Recognition ---
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn("Trình duyệt của bạn không hỗ trợ Speech Recognition API.");
    micButton.disabled = true;
  } else {
    const recognition = new SpeechRecognition();
    recognition.lang = "vi-VN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    let isRecognizing = false;

    micButton.addEventListener("click", () => {
      if (!isRecognizing) {
        try {
          recognition.start();
          searchBox.value = "";
          searchBox.placeholder = "Đang lắng nghe...";
        } catch (err) {
          console.error("Lỗi bắt đầu nhận dạng giọng nói:", err);
          searchBox.placeholder = "Lỗi Mic";
        }
      } else {
        recognition.stop();
      }
    });

    recognition.onstart = () => {
      isRecognizing = true;
      micButton.classList.add("listening");
      console.log("Speech recognition started.");
    };

    recognition.onresult = (event) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript.trim();
      console.log("Voice Result:", transcript);
      searchBox.placeholder = "Đang xử lý...";
      let command = transcript;
      const okPrefix = "ok";
      if (normalizeText(transcript).startsWith(okPrefix)) {
        command = transcript.substring(okPrefix.length).trim();
      }
      if (command) {
        processVoiceCommand(command);
      } else {
        searchBox.placeholder = "Không nghe rõ lệnh.";
      }
    };

    recognition.onerror = (event) => {
      console.error("Lỗi nhận dạng giọng nói:", event.error);
      let errorMsg = "Lỗi Mic";
      if (event.error === "no-speech") errorMsg = "Không nghe thấy gì.";
      else if (event.error === "audio-capture")
        errorMsg = "Không truy cập được Mic.";
      else if (event.error === "not-allowed")
        errorMsg = "Quyền truy cập Mic bị từ chối.";
      searchBox.placeholder = errorMsg;
      // Không gọi stop() ở đây vì onend sẽ tự động được gọi
    };

    recognition.onend = () => {
      isRecognizing = false;
      micButton.classList.remove("listening");
      // Chỉ reset placeholder nếu nó vẫn đang ở trạng thái lắng nghe/xử lý
      if (
        [
          "Đang lắng nghe...",
          "Đang xử lý...",
          "Không nghe rõ lệnh.",
          "Lỗi Mic",
          "Không nghe thấy gì.",
          "Không truy cập được Mic.",
          "Quyền truy cập Mic bị từ chối.",
        ].includes(searchBox.placeholder)
      ) {
        searchBox.placeholder = "Search...";
      }
      console.log("Speech recognition ended.");
    };

    function processVoiceCommand(commandText) {
      let normalizedCommand = normalizeText(commandText);
      console.log("Processing normalized voice command:", normalizedCommand);

      // Use the same search logic as text search for consistency
      let bestScene = null;
      let highestScore = 0;

      // Ưu tiên khớp chính xác
      bestScene = cachedScenes.find(
        (scene) => scene.normalized === normalizedCommand
      );

      if (!bestScene) {
        // Nếu không khớp chính xác, tìm gần đúng
        cachedScenes.forEach((scene) => {
          let score = calculateSearchScore(normalizedCommand, scene.normalized);
          if (score > highestScore && score > 0.3) {
            // Lower threshold for voice
            highestScore = score;
            bestScene = scene;
          }
        });
      }

      if (bestScene) {
        console.log("Voice command matched scene:", bestScene.title);
        searchBox.value = bestScene.title;
        dicanh(bestScene.name); // Điều hướng trực tiếp
      } else {
        console.log("Voice command did not match any scene sufficiently.");
        alert(`Không tìm thấy cảnh cho lệnh thoại: "${commandText}"`);
        searchBox.placeholder = "Thử lại lệnh khác...";
      }
    }
  }

  // --- KRPano Embedding ---
  // Kiểm tra xem KRPano đã được tải chưa
  if (typeof window.krpano === "undefined") {
    console.log("KRPano chưa được tải, đang tải...");
    // Chỉ tải KRPano nếu nó chưa được tải
    embedpano({
      xml: "tour.xml",
      target: "pano",
      passQueryParameters: true,
      onready: window.krpanoReady,
      html5: "auto",
      mobilescale: 1.0,
      consolelog: true,
    });
  } else {
    console.log("KRPano đã được tải, sử dụng instance hiện có");
    // Nếu KRPano đã được tải, gọi trực tiếp hàm krpanoReady
    if (typeof window.krpanoReady === "function") {
      window.krpanoReady(window.krpano);
    }
  }

  // Hàm thêm danh mục gợi ý
  function addSuggestionCategory(title, scenes) {
    if (scenes.length === 0) return;

    const categoryTitle = document.createElement("div");
    categoryTitle.classList.add("suggestion-category");
    categoryTitle.textContent = title;
    suggestions.appendChild(categoryTitle);

    scenes.forEach((scene, index) => {
      let suggestionItem = document.createElement("div");
      suggestionItem.classList.add("list-group-item");
      suggestionItem.textContent = scene.title;
      suggestionItem.dataset.sceneName = scene.name;
      suggestionItem.dataset.index =
        suggestions.querySelectorAll(".list-group-item").length;

      suggestionItem.addEventListener("mousedown", (e) => {
        e.preventDefault();
        searchBox.value = scene.title;
        suggestions.innerHTML = "";
        suggestions.classList.remove("show");
        suggestions.style.display = "none";
        dicanh(scene.name);
      });
      suggestions.appendChild(suggestionItem);
    });
  }

  // Cập nhật xử lý khi nhấn ESC
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && searchInnerContainer && searchInnerContainer.classList.contains("visible")) {
      // Thêm class hiding để chạy animation ẩn
      searchInnerContainer.classList.add("hiding");
      
      // Ẩn suggestions với animation
      if (suggestions.classList.contains("show")) {
        suggestions.classList.add("hiding");
      }
      
      // Đợi animation hoàn thành rồi mới ẩn hoàn toàn
      setTimeout(() => {
        searchInnerContainer.classList.remove("visible");
        searchInnerContainer.classList.remove("hiding");
        searchBox.value = "";
        
        // Ẩn suggestions
        suggestions.innerHTML = "";
        suggestions.classList.remove("show");
        suggestions.classList.remove("hiding");
        suggestions.style.display = "none";
      }, 300); // Thời gian bằng với thời gian của animation
    }
  });

  // Cập nhật xử lý khi click ra ngoài
  document.addEventListener("click", (event) => {
    // Kiểm tra xem click có nằm ngoài search container không
    if (
      searchInnerContainer &&
      searchInnerContainer.classList.contains("visible") &&
      !searchInnerContainer.contains(event.target) &&
      event.target !== showSearchBtn &&
      !showSearchBtn.contains(event.target)
    ) {
      // Thêm class hiding để chạy animation ẩn
      searchInnerContainer.classList.add("hiding");
      
      // Ẩn suggestions với animation
      if (suggestions.classList.contains("show")) {
        suggestions.classList.add("hiding");
      }
      
      // Đợi animation hoàn thành rồi mới ẩn hoàn toàn
      setTimeout(() => {
        searchInnerContainer.classList.remove("visible");
        searchInnerContainer.classList.remove("hiding");
        searchBox.value = "";
        
        // Ẩn suggestions
        suggestions.innerHTML = "";
        suggestions.classList.remove("show");
        suggestions.classList.remove("hiding");
        suggestions.style.display = "none";
      }, 300); // Thời gian bằng với thời gian của animation
    }
  });

  // Thêm CSS cho thông báo đang tải và lỗi
  document.addEventListener("DOMContentLoaded", function() {
    const style = document.createElement('style');
    style.textContent = `
      #searchContainer .loading-message,
      #searchContainer .error-message {
        padding: 15px;
        text-align: center;
        color: #a97c50;
        font-style: italic;
        background-color: #f0ead8;
      }
      
      #searchContainer .error-message {
        color: #e74c3c;
      }
    `;
    document.head.appendChild(style);
    
    // Khởi tạo KRPano và cache scenes khi trang đã tải xong
    setTimeout(() => {
      initializeKrpanoAndScenes();
    }, 1000);
  });

  // Cải thiện hàm getKrPanoInstance để đảm bảo luôn trả về instance hợp lệ
  function getKrPanoInstance() {
    try {
      // Thử lấy từ biến toàn cục
      if (window.krpano && window.krpano.get) {
        console.log("Found krpano in window.krpano");
        return window.krpano;
      }
      
      // Thử lấy từ thẻ embed
      const embedElements = document.getElementsByTagName("embed");
      for (let i = 0; i < embedElements.length; i++) {
        try {
          const embed = embedElements[i];
          if (embed.get && typeof embed.get === "function") {
            console.log("Found krpano in embed element");
            return embed;
          }
        } catch (e) {
          console.warn("Error checking embed element:", e);
        }
      }
      
      // Thử lấy từ thẻ object
      const objectElements = document.getElementsByTagName("object");
      for (let i = 0; i < objectElements.length; i++) {
        try {
          const obj = objectElements[i];
          if (obj.get && typeof obj.get === "function") {
            console.log("Found krpano in object element");
            return obj;
          }
        } catch (e) {
          console.warn("Error checking object element:", e);
        }
      }
      
      // Thử lấy từ iframe
      const iframes = document.getElementsByTagName("iframe");
      for (let i = 0; i < iframes.length; i++) {
        try {
          const iframe = iframes[i];
          if (iframe.contentWindow && iframe.contentWindow.krpano && iframe.contentWindow.krpano.get) {
            console.log("Found krpano in iframe");
            return iframe.contentWindow.krpano;
          }
        } catch (e) {
          console.warn("Error checking iframe:", e);
        }
      }
      
      // Thử lấy từ id cụ thể
      const krpanoElement = document.getElementById("krpanoSWFObject");
      if (krpanoElement && krpanoElement.get) {
        console.log("Found krpano by ID");
        return krpanoElement;
      }
      
      console.warn("Could not find krpano instance");
      return null;
    } catch (error) {
      console.error("Error in getKrPanoInstance:", error);
      return null;
    }
  }

  // Thêm event listener cho searchBox
  if (searchBox) {
    // Xóa event listener cũ để tránh trùng lặp
    searchBox.removeEventListener("input", updateSuggestions);
    
    // Thêm event listener mới với debounce
    let debounceTimeout = null;
    searchBox.addEventListener("input", function() {
      if (debounceTimeout) {
        clearTimeout(debounceTimeout);
      }
      
      debounceTimeout = setTimeout(() => {
        updateSuggestions();
        debounceTimeout = null;
      }, 300);
    });
    
    // Thêm event listener cho focus
    searchBox.addEventListener("focus", function() {
      if (searchBox.value.trim() === "") {
        // Nếu input rỗng, hiển thị các scene phổ biến
        if (!cachedScenes || cachedScenes.length === 0) {
          initializeKrpanoAndScenes();
        } else {
          showPopularScenes();
        }
      } else {
        // Nếu input có giá trị, hiển thị gợi ý
        updateSuggestions();
      }
    });
  }

  // Khởi tạo khi trang đã tải xong
  window.addEventListener("load", function() {
    console.log("Window loaded, initializing KRPano and scenes");
    setTimeout(() => {
      initializeKrpanoAndScenes();
    }, 1500);
  });
}); // End DOMContentLoaded
