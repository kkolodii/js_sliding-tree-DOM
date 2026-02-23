'use strict';

const tree = document.querySelector('.tree');

const lies = document.querySelectorAll('li');

[...lies].forEach((el) => {
  const title = el.innerText.split('\n')[0];

  el.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE && node.nodeValue.includes(title)) {
      const temp = document.createElement('span');

      temp.innerHTML = title;

      el.replaceChild(temp, node);
    }
  });
});

tree.addEventListener('click', (e) => {
  if (e.target.closest('span')) {
    if (e.target.nextElementSibling.style.display === 'none') {
      e.target.nextElementSibling.style.display = '';
    } else {
      e.target.nextElementSibling.style.display = 'none';
    }
  }
});
