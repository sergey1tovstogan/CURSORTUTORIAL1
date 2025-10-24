// Configuration
const API_BASE_URL = '/api';

// Get DOM elements
const createPostForm = document.getElementById('createPostForm');
const titleInput = document.getElementById('title');
const bodyInput = document.getElementById('body');
const alertContainer = document.getElementById('alertContainer');
const submitSpinner = document.getElementById('submitSpinner');
const submitText = document.getElementById('submitText');

/**
 * Create and show alert message
 * @param {string} type - Alert type: 'success', 'error', 'info'
 * @param {string} message - Alert message
 * @param {Array<string>} errors - Optional array of error messages
 */
const showAlert = (type, message, errors = []) => {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} show`;

  let content = `<strong>${message}</strong>`;
  if (errors.length > 0) {
    content += '<ul style="margin-top: 8px; margin-left: 20px;">';
    errors.forEach((error) => {
      content += `<li>${error}</li>`;
    });
    content += '</ul>';
  }

  alertDiv.innerHTML = content;
  alertContainer.innerHTML = '';
  alertContainer.appendChild(alertDiv);

  // Auto-remove after 5 seconds (except for info alerts)
  if (type !== 'info') {
    setTimeout(() => {
      alertDiv.remove();
    }, 5000);
  }
};

/**
 * Clear all alerts
 */
const clearAlerts = () => {
  alertContainer.innerHTML = '';
};

/**
 * Get JWT token from localStorage
 * @returns {string|null} JWT token or null if not found
 */
const getToken = () => {
  return localStorage.getItem('token');
};

/**
 * Set loading state on form
 * @param {boolean} isLoading - Whether form is loading
 */
const setFormLoading = (isLoading) => {
  const submitButton = createPostForm.querySelector('.btn-submit');
  submitButton.disabled = isLoading;

  if (isLoading) {
    submitSpinner.classList.add('active');
    submitText.textContent = 'Publishing...';
  } else {
    submitSpinner.classList.remove('active');
    submitText.textContent = 'Publish Post';
  }
};

/**
 * Validate form inputs
 * @returns {boolean} True if form is valid
 */
const validateForm = () => {
  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();

  if (!title) {
    showAlert('error', 'Validation Error', ['Post title is required']);
    return false;
  }

  if (title.length > 255) {
    showAlert('error', 'Validation Error', ['Post title cannot exceed 255 characters']);
    return false;
  }

  if (!body) {
    showAlert('error', 'Validation Error', ['Post content is required']);
    return false;
  }

  if (body.length > 5000) {
    showAlert('error', 'Validation Error', ['Post content cannot exceed 5000 characters']);
    return false;
  }

  return true;
};

/**
 * Handle form submission
 */
const handleFormSubmit = async (event) => {
  event.preventDefault();
  clearAlerts();

  // Validate form
  if (!validateForm()) {
    return;
  }

  // Check for token
  const token = getToken();
  if (!token) {
    showAlert('error', 'Authentication Required', [
      'Please log in first to create a post. Add your JWT token to localStorage as "token".',
    ]);
    return;
  }

  // Prepare request data
  const postData = {
    title: titleInput.value.trim(),
    body: bodyInput.value.trim(),
  };

  setFormLoading(true);

  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    });

    const result = await response.json();

    if (!response.ok) {
      const errorMessages = result.errors || [result.message || 'Failed to create post'];
      showAlert('error', 'Error Creating Post', errorMessages);
      return;
    }

    // Success
    showAlert('success', 'Post Created Successfully!', [
      `Post ID: ${result.data.id}`,
      `Created at: ${new Date(result.data.created_at).toLocaleString()}`,
    ]);

    // Reset form
    createPostForm.reset();
    titleInput.focus();

    // Optional: Redirect after delay
    setTimeout(() => {
      // window.location.href = `/posts/${result.data.id}`;
    }, 2000);
  } catch (error) {
    console.error('Form submission error:', error);
    showAlert('error', 'Network Error', ['Failed to submit the form. Please try again.']);
  } finally {
    setFormLoading(false);
  }
};

/**
 * Initialize form event listeners
 */
const initializeForm = () => {
  createPostForm.addEventListener('submit', handleFormSubmit);

  // Optional: Show info about token setup on first load
  if (!getToken()) {
    showAlert('info', 'Authentication Tip', [
      'To create posts, you need a valid JWT token. Store it in localStorage under the key "token".',
    ]);
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeForm);
} else {
  initializeForm();
}
