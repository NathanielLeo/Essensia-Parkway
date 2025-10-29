function openVideoCallModal() {
  const modal = document.getElementById('login-modal-overlay');
  modal.style.display = 'block';
  document.getElementById('linkContainer').style.display = 'none';
  if (document.getElementById('copyMessage')) {
      document.getElementById('copyMessage').classList.remove('show');
  }
  
  // Disable scrolling on body
  document.body.style.overflow = 'hidden';
}

function closeVideoCallModal() {
  document.getElementById('login-modal-overlay').style.display = 'none';
  
  // Re-enable scrolling
  document.body.style.overflow = '';
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
  const modal = document.getElementById('login-modal-overlay');
  if (event.target === modal) {
      closeVideoCallModal();
  }
});

// Close modal with ESC key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape' && document.getElementById('videoCallModal').style.display === 'block') {
      closeVideoCallModal();
  }
});