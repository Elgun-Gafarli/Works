let btn = document.getElementById("input1");
let btn2 = document.getElementById("button1");
let btn3 = document.getElementById("input2");
let btn4 = document.getElementById("button2");

btn.addEventListener("focus", () => {
    btn.style.border = "2px solid white";
});
btn.addEventListener("blur", () => {
    btn.style.border = "2px rgb(78, 78, 78)";
});

btn2.addEventListener("click", () => {
    setTimeout(() => {btn.focus();}, 85);
})
btn4.addEventListener("click", () => {
    setTimeout(() => {btn3.focus();}, 85);
})



let scrool = document.getElementById("scrool");
window.onscroll = function() {scrollFunction()};
function scrollFunction() {
  if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
    scrool.style.display = "block";
  } else {
    scrool.style.display = "none";
  }
}

scrool.onclick = function() {topFunction()};

function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

const cards = document.querySelectorAll('.card');
const overlay = document.getElementById('detailOverlay');
const closeBtn = document.getElementById('detailClose');
const hero = document.getElementById('detailHero');
const title = document.getElementById('detailTitle');
const meta = document.getElementById('detailMeta');
const desc = document.getElementById('detailDesc');

cards.forEach(card => {
  card.addEventListener('click', () => {
    title.textContent = card.dataset.title;
    meta.textContent = `${card.dataset.year} · ${card.dataset.tags}`;
    desc.textContent = card.dataset.desc;
    hero.style.backgroundImage = `url(${card.dataset.img})`;

    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
});

closeBtn.addEventListener('click', () => {
  overlay.classList.remove('show');
  document.body.style.overflow = '';
});

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
});






const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove('active');
    });
    item.classList.toggle('active');
  });
});

document.querySelectorAll('.footer a[href="#"]').forEach(link => {
  link.addEventListener('click', e => e.preventDefault());
});











document.querySelector(".footer-contact")
  .addEventListener('click', () => {
    window.location.href = '../Contact/contact.html';
  });

document.querySelector("#contact")
  .addEventListener('click', () => {
    window.location.href = '../Contact/contact.html';
  });

document.querySelector('.detail-get-started')
  .addEventListener('click', () => {
    
    window.location.href = '../Signin/signin.html';
  });

document.querySelector('.signin')
  .addEventListener('click', () => {
    window.location.href = '../Signin/signin.html';
  });

document.querySelector('#acc')
  .addEventListener('click', () => {
    
    window.location.href = '../Signin/signin.html';
  });

document.querySelector('#help')
  .addEventListener('click', () => {
    
    window.location.href = '../Help/help.html';
  });

document.querySelector('#notice')
  .addEventListener('click', () => {
    
    window.location.href = '../Notice/notice.html';
  });

document.querySelector('#info')
  .addEventListener('click', () => {
    window.location.href = '../Info/info.html';
  });

document.querySelector('#test')
  .addEventListener('click', () => {
    window.location.href = 'https://fast.com/tr/';
  });




document.querySelectorAll('.row-wrapper').forEach(wrapper => {
  const row = wrapper.querySelector('.row');
  const left = wrapper.querySelector('.arrow.left');
  const right = wrapper.querySelector('.arrow.right');

  right.addEventListener('click', () => {
    row.scrollBy({ left: 1100, behavior: 'smooth' });
  });

  left.addEventListener('click', () => {
    row.scrollBy({ left: -1100, behavior: 'smooth' });
  });
});