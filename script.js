/* Credit to TheCodingCoder for his javascript tutorial —https://youtu.be/fUfMYgZYxso */

function toggleAnswer(num) {
  const ans = document.getElementById('answer' + num);
  ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
}

function nextCard(num) {
  document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
  document.getElementById('card' + num).classList.add('active');
}

document.addEventListener('DOMContentLoaded', function() {
  document.addEventListener('click', function(event) {
    if (event.target.classList.contains('show-answer-btn')) {
      const cardNum = event.target.getAttribute('data-card');
      toggleAnswer(parseInt(cardNum));
    }
    
    if (event.target.classList.contains('btn-known') || event.target.classList.contains('btn-unknown')) {
      const nextCardNum = event.target.getAttribute('data-next');
      nextCard(parseInt(nextCardNum));
    }
  });
});