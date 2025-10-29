document.addEventListener('DOMContentLoaded', function() {
  const icon8 = document.querySelector('img[src="images/icons/icon8.png"]');
  const socialContainer = document.getElementById("socialContainer"); // ← thêm dòng này

  if (icon8) {
    icon8.addEventListener('click', function(e) {
      e.stopPropagation();
      if (navigator.share) {
        navigator.share({
          title: document.title,
          url: window.location.href
        }).catch(console.error);
      } else {
        const dummy = document.createElement('input');
        document.body.appendChild(dummy);
        dummy.value = window.location.href;
        dummy.select();
        document.execCommand('copy');
        document.body.removeChild(dummy);
        alert('Link đã được sao chép!');
      }
    });
  }

  document.addEventListener('click', function(e) {
    if (socialContainer && !socialContainer.contains(e.target) && e.target !== icon8) {
      socialContainer.classList.remove('show');
      if (icon8) {
        icon8.src = 'images/icons/icon8.png';
      }
      isOpen = false;
    }
  });

  const shareIcon = document.querySelector('img[alt="Share"]');
  if (shareIcon) {
    shareIcon.addEventListener('click', function() {
      if (navigator.share) {
        navigator.share({
          title: document.title,
          url: window.location.href
        }).catch(console.error);
      } else {
        const dummy = document.createElement('input');
        document.body.appendChild(dummy);
        dummy.value = window.location.href;
        dummy.select();
        document.execCommand('copy');
        document.body.removeChild(dummy);
        alert('Link đã được sao chép!');
      }
    });
  }

  const facebookIcon = document.querySelector('img[alt="Facebook"]');
  if (facebookIcon) {
    facebookIcon.addEventListener('click', function() {
      window.open('https://www.facebook.com/groups/769739811873730/?hoisted_section_header_type=recently_seen&multi_permalinks=883296620518048' + encodeURIComponent(window.location.href), '_blank');
    });
  }

  const youtubeIcon = document.querySelector('img[alt="YouTube"]');
  if (youtubeIcon) {
    youtubeIcon.addEventListener('click', function() {
      window.open('https://www.youtube.com/@cpl.official', '_blank');
    });
  }
});
