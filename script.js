const STUDENT_NUMBER = '006';
const SITE_ID = 'library';

let localComments = [];

loadComments();

async function loadComments() {
    try {
        document.getElementById('comments-list').innerHTML =
            '<div class="loading">Loading comments...</div>';
        document.getElementById('error').innerHTML = '';

        localComments = await getComments(STUDENT_NUMBER, SITE_ID);

        renderComments();
    } catch (error) {
        document.getElementById('error').innerHTML =
            `<div class="error">Error loading comments: ${error.message}</div>`;
        document.getElementById('comments-list').innerHTML = '';
    }
}

function renderComments() {
    if (localComments.length === 0) {
        document.getElementById('comments-list').innerHTML =
            '<p>No comments yet. Be the first to comment!</p>';
        return;
    }

    const html = localComments.map(comment => `
          <div class="comment" data-id="${comment.id}">
            <div class="comment-header">
              <div class="comment-meta">
                <strong>${comment.sender || 'Anonymous'}</strong> - 
                ${new Date(comment.ts).toLocaleString()}
              </div>
              <button class="delete-btn" onclick="removeComment('${comment.id}')">Delete</button>
            </div>
            <div>${comment.text}</div>
          </div>
        `).join('');

    document.getElementById('comments-list').innerHTML = html;
}

async function addComment() {
    const commentText = document.getElementById('commentText').value.trim();

    if (!commentText) {
        document.getElementById('error').innerHTML =
            '<div class="error">Please enter a comment</div>';
        return;
    }

    try {
        document.getElementById('error').innerHTML = '';

        const newComment = await postComment(STUDENT_NUMBER, SITE_ID, commentText, "Sonwabile Gininda");

        document.getElementById('commentText').value = '';

        localComments.unshift(newComment);
        renderComments();

    } catch (error) {
        document.getElementById('error').innerHTML =
            `<div class="error">Error posting comment: ${error.message}</div>`;
    }
}

async function removeComment(commentId) {
    try {
        document.getElementById('error').innerHTML = '';

        await deleteComment(STUDENT_NUMBER, SITE_ID, commentId);

        localComments = localComments.filter(c => c.id !== commentId);
        renderComments();

    } catch (error) {
        document.getElementById('error').innerHTML =
            `<div class="error">Error deleting comment: ${error.message}</div>`;
    }
}

const backToTopButton = document.getElementById("backToTop");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTopButton.style.display = "block";
  } else {
    backToTopButton.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
