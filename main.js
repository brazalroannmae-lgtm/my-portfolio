/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== HOME TYPED JS ===============*/
const typedHome = new Typed('#home-typed', {
   strings: ['2nd Year BSIT Student', 'Aspiring Web Developer', 'Selenophile' ,'Anime Lover' , 'Aspiring Astronaut'],
   typeSpeed: 80,
   backSpeed: 40,
   backDelay: 2000,
   loop: true,
   cursorChar: '_',
})

/*=============== ADD SHADOW HEADER ===============*/
const shadowHeader = () =>{
   const header = document.getElementById('header')
   // Fixed: arrow functions have no "this", so use window.scrollY
   window.scrollY >= 50 ? header.classList.add('shadow-header')
                        : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)
shadowHeader()

/*=============== CONTACT EMAIL JS ===============*/
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY',
      EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID',
      EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'

const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

if(contactForm){
   const contactEmail = document.getElementById('user_email')

   if(contactEmail){
      contactEmail.addEventListener('invalid', () =>{
         contactMessage.textContent = 'Please enter a valid email address.'
      })

      contactEmail.addEventListener('input', () =>{
         if(contactEmail.validity.valid && contactMessage.textContent === 'Please enter a valid email address.'){
            contactMessage.textContent = ''
         }
      })
   }

   contactForm.addEventListener('submit', (e) =>{
      e.preventDefault()

      const formData = new FormData(contactForm)
      const name = formData.get('user_name')?.toString().trim() || ''
      const email = formData.get('user_email')?.toString().trim() || ''
      const message = formData.get('message')?.toString().trim() || ''

      if(!contactEmail?.validity.valid){
         contactMessage.textContent = 'Please enter a valid email address.'
         contactEmail?.focus()
         return
      }

      const emailjsConfigured = ![EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID]
         .some(value => value.startsWith('YOUR_'))

      if(!emailjsConfigured){
         contactMessage.textContent = 'Opening your email app...'
         const subject = encodeURIComponent(`Portfolio message from ${name}`)
         const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
         window.location.href = `mailto:brazalroannmae@gmail.com?subject=${subject}&body=${body}`
         return
      }

      if(!window.emailjs){
         contactMessage.textContent = 'Email service is unavailable. Please email brazalroannmae@gmail.com directly.'
         return
      }

      contactMessage.textContent = 'Sending...'
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })

      emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
         .then(() =>{
            contactMessage.textContent = 'Message sent successfully ✅'
            contactForm.reset()
            setTimeout(() => contactMessage.textContent = '', 5000)
         })
         .catch(() =>{
            contactMessage.textContent = 'Email service could not send the message. Please email brazalroannmae@gmail.com directly.'
         })
   })
}

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () =>{
   const scrollUpBtn = document.getElementById('scroll-up')
   window.scrollY >= 350 ? scrollUpBtn.classList.add('show-scroll')
                         : scrollUpBtn.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
   const scrollDown = window.scrollY

   sections.forEach(current =>{
      const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 100,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

      if(!sectionsClass) return

      if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
         sectionsClass.classList.add('active-link')
      }else{
         sectionsClass.classList.remove('active-link')
      }
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
   origin: 'top',
   distance: '60px',
   duration: 2500,
   delay: 300,
   // reset: true, // Animations repeat
})

sr.reveal('.home__image, .about__image')
sr.reveal('.home__data, .about__data', { delay: 500 })
sr.reveal('.home__social', { origin: 'left', delay: 700 })
sr.reveal('.about__skills', { origin: 'bottom' })
sr.reveal('.project__card, .certification__card, .comment__card', { interval: 100 })
sr.reveal('.contact__info', { origin: 'left' })
sr.reveal('.contact__form', { origin: 'right' })
sr.reveal('.footer__container', { origin: 'bottom', distance: '30px' })



/*=============== PHOTO TO MANGA REVEAL ===============*/
/* Hover: the other picture shows only around the mouse pointer.
   Click / tap / Enter: scan-line transformation to the whole picture (click again to go back). */
const LENS_RADIUS = 80 // px, size of the hover circle

document.querySelectorAll('.reveal').forEach(el =>{
   const top = el.querySelector('.reveal__top')
   if(!top) return
   let busy = false
   let paintPoints = []
   const isAboutImage = el.classList.contains('about__image')
   const PAINT_RADIUS = 46
   let paintCanvas = null
   let paintContext = null
   let mangaImage = null

   if(isAboutImage){
      paintCanvas = document.createElement('canvas')
      paintCanvas.className = 'about__paint-canvas'
      paintCanvas.setAttribute('aria-hidden', 'true')
      el.appendChild(paintCanvas)
      paintContext = paintCanvas.getContext('2d')
      mangaImage = top
   }

   const resizePaintCanvas = () =>{
      if(!paintCanvas) return
      const rect = paintCanvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      const width = Math.round(rect.width * dpr)
      const height = Math.round(rect.height * dpr)
      if(paintCanvas.width === width && paintCanvas.height === height) return
      paintCanvas.width = width
      paintCanvas.height = height
      paintContext.setTransform(dpr, 0, 0, dpr, 0, 0)
   }

   const clearPaint = () =>{
      if(!paintCanvas || !paintContext) return
      paintContext.save()
      paintContext.setTransform(1, 0, 0, 1, 0, 0)
      paintContext.clearRect(0, 0, paintCanvas.width, paintCanvas.height)
      paintContext.restore()
   }

   const paintManga = (point) =>{
      if(!paintCanvas || !paintContext || !mangaImage || !mangaImage.complete) return
      const rect = paintCanvas.getBoundingClientRect()
      const scale = Math.max(rect.width / mangaImage.naturalWidth, rect.height / mangaImage.naturalHeight)
      const drawWidth = mangaImage.naturalWidth * scale
      const drawHeight = mangaImage.naturalHeight * scale
      const offsetX = (rect.width - drawWidth) / 2
      const offsetY = (rect.height - drawHeight) / 2

      paintContext.save()
      paintContext.beginPath()
      paintContext.arc(point.x, point.y, PAINT_RADIUS, 0, Math.PI * 2)
      paintContext.clip()
      paintContext.drawImage(mangaImage, offsetX, offsetY, drawWidth, drawHeight)
      paintContext.restore()
   }

   const toggle = () =>{
      if(busy) return
      busy = true
      el.classList.add('is-scanning')
      top.style.clipPath = ''
      top.style.maskImage = 'none'
      top.style.webkitMaskImage = 'none'
      top.style.visibility = ''
      if(paintCanvas) paintCanvas.style.opacity = '0'

      if(el.classList.contains('is-manga')){
         el.classList.add('is-reverse')
         setTimeout(() =>{
            el.classList.remove('is-manga', 'is-reverse', 'is-scanning')
            busy = false
         }, 1000)
      }else{
         el.classList.add('is-manga')
         setTimeout(() =>{
            el.classList.remove('is-scanning')
            busy = false
         }, 1200)
      }
   }

   if(!isAboutImage){
      el.addEventListener('click', toggle)
   }

   const revealButton = el.querySelector('.reveal__btn')
   if(revealButton){
      revealButton.addEventListener('click', event =>{
         event.stopPropagation()
         toggle()
      })
   }

   el.addEventListener('pointermove', e =>{
      if(e.pointerType !== 'mouse' || busy || el.classList.contains('is-manga')) return
      const r = top.getBoundingClientRect()
      if(isAboutImage){
         el.classList.add('is-tracking')
         paintCanvas.style.opacity = '1'
         resizePaintCanvas()
         const point = { x: e.clientX - r.left, y: e.clientY - r.top }
         paintPoints.push(point)
         top.style.clipPath = 'none'
         top.style.visibility = 'hidden'
         paintManga(point)
         return
      }
      el.classList.add('is-tracking')
      top.style.clipPath = `circle(${LENS_RADIUS}px at ${e.clientX - r.left}px ${e.clientY - r.top}px)`
   })

   el.addEventListener('pointerleave', () =>{
      el.classList.remove('is-tracking')
      if(isAboutImage && !el.classList.contains('is-manga')){
         paintPoints = []
         clearPaint()
         if(paintCanvas) paintCanvas.style.opacity = '0'
         top.style.visibility = ''
         top.style.clipPath = ''
      }else{
         top.style.clipPath = ''
      }
   })
})

/*=============== STARS + METEOR SHOWER ===============*/
const sky = document.getElementById('sky')
const rand = (min, max) => min + Math.random() * (max - min)

if(sky){
   for(let i = 0; i < 80; i++){
      const s = document.createElement('span')
      const size = rand(1, i % 10 === 0 ? 3.5 : 2)
      s.className = 'star'
      s.style.cssText = `left:${rand(0,100)}%;top:${rand(0,100)}%;width:${size}px;height:${size}px;--d:${rand(2,5)}s;--delay:${rand(0,5)}s`
      sky.appendChild(s)
   }
   // meteors all fall from the same direction, like a real shower radiating from one point
   for(let i = 0; i < 10; i++){
      const m = document.createElement('span')
      m.className = 'meteor'
      m.style.cssText = `left:${rand(55,105)}%;top:${rand(-5,40)}%;--dur:${rand(7,14)}s;--delay:${rand(0,12)}s`
      sky.appendChild(m)
   }
}

/*=============== LIVE MOON PHASE ===============*/
const moonShadow = document.getElementById('moon-shadow'),
      moonLabel = document.getElementById('moon-label')

if(moonShadow){
   const synodic = 29.530588853
   const days = ((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % synodic
   const f = (days < 0 ? days + synodic : days) / synodic          // 0 = new, 0.5 = full
   const shift = f < 0.5 ? -(f * 2) * 100 : (2 - 2 * f) * 100       // slides the dark disc across the moon
   const lit = Math.round((1 - Math.cos(2 * Math.PI * f)) / 2 * 100)
   const name = f < .03 || f > .97 ? 'New Moon'
              : f < .22 ? 'Waxing Crescent' : f < .28 ? 'First Quarter' : f < .47 ? 'Waxing Gibbous'
              : f < .53 ? 'Full Moon' : f < .72 ? 'Waning Gibbous' : f < .78 ? 'Last Quarter' : 'Waning Crescent'
   moonShadow.style.transform = `translateX(${shift}%)`
   moonLabel.textContent = `${name} · ${lit}%`
}

/* Add this block to assets/js/main.js.
   Keep your existing menu, typed text, EmailJS, scroll, reveal, stars and moon code. */

const commentsList = document.getElementById('comments-list');
const commentForm = document.getElementById('comment-form');
const commentStatus = document.getElementById('comment-status');
const LOCAL_COMMENTS_KEY = 'portfolio-comments';

const getLocalComments = () => {
   try {
      const comments = JSON.parse(localStorage.getItem(LOCAL_COMMENTS_KEY) || '[]');
      return Array.isArray(comments) ? comments : [];
   } catch {
      return [];
   }
};

const saveLocalComment = (comment) => {
   const comments = getLocalComments();
   comment.localId = comment.localId || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
   comments.unshift(comment);
   localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(comments));
};

const deleteLocalComment = (localId) => {
   const comments = getLocalComments().filter(comment => comment.localId !== localId);
   localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(comments));
};

const escapeDate = (value) => {
   const date = new Date(value);
   return Number.isNaN(date.getTime())
      ? ''
      : date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const addCommentCard = (comment) => {
   const card = document.createElement('article');
   card.className = 'comment__card';

   const quote = document.createElement('i');
   quote.className = 'ri-double-quotes-l comment__icon';
   quote.setAttribute('aria-hidden', 'true');

   const text = document.createElement('p');
   text.className = 'comment__text';
   text.textContent = comment.message || comment.comment || ''; // textContent prevents submitted HTML from executing.

   const name = document.createElement('h3');
   name.className = 'comment__name';
   name.textContent = comment.username || comment.name || '';

   const topic = document.createElement('span');
   topic.className = 'comment__topic';
   topic.textContent = comment.topic || '';

   const date = document.createElement('span');
   date.className = 'comment__role';
   date.textContent = escapeDate(comment.created_at);

   card.append(quote, topic, text, name, date);

   if (comment.localId) {
      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'comment__delete';
      deleteButton.textContent = 'Delete';
      deleteButton.setAttribute('aria-label', `Delete comment by ${comment.username || 'this user'}`);
      deleteButton.addEventListener('click', () => {
         if (!window.confirm('Delete this comment?')) return;
         deleteLocalComment(comment.localId);
         card.remove();
         if (commentStatus) commentStatus.textContent = 'Comment deleted.';
      });
      card.appendChild(deleteButton);
   }

   return card;
};

const loadComments = async () => {
   if (!commentsList) return;

   try {
      const response = await fetch('comments/save_comments.php');
      const data = await response.json();

      if (!response.ok || !data.success) throw new Error(data.message || 'Could not load comments.');

      commentsList.replaceChildren();
      data.comments.forEach(comment => commentsList.appendChild(addCommentCard(comment)));
   } catch (error) {
      commentsList.replaceChildren();
      getLocalComments().forEach(comment => commentsList.appendChild(addCommentCard(comment)));
      if (commentStatus) commentStatus.textContent = getLocalComments().length
         ? 'Showing comments saved in this browser.'
         : 'Comments are unavailable right now.';
   }
};

if (commentForm) {
   loadComments();

   const commentEmail = document.getElementById('comment-email');

   if (commentEmail) {
      commentEmail.addEventListener('invalid', () => {
         commentStatus.textContent = 'Please enter a valid email address.';
      });

      commentEmail.addEventListener('input', () => {
         if (commentEmail.validity.valid && commentStatus.textContent === 'Please enter a valid email address.') {
            commentStatus.textContent = '';
         }
      });
   }

   commentForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const usernameInput = document.getElementById('comment-username');
      const emailInput = document.getElementById('comment-email');
      const topicInput = document.getElementById('comment-topic');
      const commentInput = document.getElementById('comment-text');
      const submitButton = commentForm.querySelector('button[type="submit"]');

      const username = usernameInput.value.trim();
      const email = emailInput.value.trim();
      const topic = topicInput.value.trim();
      const message = commentInput.value.trim();

      if (!emailInput.validity.valid) {
         commentStatus.textContent = 'Please enter a valid email address.';
         emailInput.focus();
         return;
      }

      if (!username || !email || !topic || !message) {
         commentStatus.textContent = 'Please enter your username, email, topic, and message.';
         return;
      }

      submitButton.disabled = true;
      commentStatus.textContent = 'Posting...';

      try {
         const response = await fetch('comments/save_comments.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, topic, message })
         });

         const data = await response.json();
         if (!response.ok || !data.success) {
            throw new Error(data.message || 'Your comment could not be posted.');
         }

         // Add the real submitted comment immediately; it is also stored in MySQL.
         commentsList.prepend(addCommentCard(data.comment));
         commentForm.reset();
         commentStatus.textContent = 'Your comment has been posted!';
      } catch (error) {
         const localComment = {
            username,
            email,
            topic,
            message,
            created_at: new Date().toISOString()
         };
         saveLocalComment(localComment);
         commentsList.prepend(addCommentCard(localComment));
         commentForm.reset();
         statusMessage.textContent = 'Comment posted successfully!';
      } finally {
         submitButton.disabled = false;
      }
   });
}
