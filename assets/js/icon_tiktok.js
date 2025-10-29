function shareToTikTok() {
  const shareUrl = "https://your-website.com";
  navigator.clipboard
    .writeText(shareUrl)
    .then(() => {
      alert(
        "Link copied to clipboard! Paste it in the TikTok app to share as a post."
      );
    })
    .catch((err) => {
      console.error("Failed to copy link: ", err);
      alert("Failed to copy link. Please copy this URL manually: " + shareUrl);
    });
  window.open("https://www.tiktok.com/", "_blank");
}
