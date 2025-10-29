function shareToFacebook() {
    // Replace with the URL you want to share
    const shareUrl = encodeURIComponent('https://essensia.com.vn/');
    // Open Facebook Share Dialog
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      '_blank'
    );
  }