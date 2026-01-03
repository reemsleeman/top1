
let menu=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');
menu.onclick =()=>{
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
    
}
window.onscroll=()=>{
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');

}
const typed = new Typed('.multiple', {
    strings: ['Be Stronger', 'Fitness', 'Fat lose','Wight lefiting','Strength training'],
    typeSpeed: 50,
    backSpeed:60,
    backDelay:1000,
    loop:true,
  });

 
 
;
    
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});





const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0,
  rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll){
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});


const images = document.querySelectorAll('.row img');

images.forEach(img => {
  img.addEventListener('mousemove', e => {
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    img.style.boxShadow = `${x / 10}px ${y / 10}px 15px #BDE8F5`;
  });

  img.addEventListener('mouseleave', () => {
    img.style.boxShadow = '';
  });
});




// زر التمرير إلى الأعلى
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.id = 'scrollToTopBtn';
document.body.appendChild(scrollToTopBtn);

// إظهار/إخفاء الزر عند التمرير
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// التمرير السلس عند النقر
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// نافذة الصور المنبثقة
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalBenefits = document.getElementById('modalBenefits');
const closeModal = document.querySelector('.close-modal');

// جمع كل صور الخدمات
const serviceImages = document.querySelectorAll('.services .row img');

// إضافة حدث النقر لكل صورة
serviceImages.forEach(img => {
    img.addEventListener('click', () => {
        const title = img.getAttribute('data-title');
        const benefits = JSON.parse(img.getAttribute('data-benefits'));
        const imageSrc = img.getAttribute('src');
        
        // تعبئة البيانات في النافذة المنبثقة
        modalImage.src = imageSrc;
        modalImage.alt = title;
        modalTitle.textContent = title;
        
        // إنشاء قائمة الفوائد
        modalBenefits.innerHTML = '';
        benefits.forEach(benefit => {
            const item = document.createElement('div');
            item.className = 'benefit-item';
            item.textContent = benefit;
            modalBenefits.appendChild(item);
        });
        
        // إظهار النافذة المنبثقة
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // منع التمرير
    });
});

// إغلاق النافذة
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // إعادة التمرير
});

// إغلاق النافذة عند النقر خارجها
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// إغلاق النافذة بمفتاح Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// تأثير عند فتح النافذة
modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.style.display = 'none';
            modal.style.animation = '';
            document.body.style.overflow = 'auto';
        }, 300);
    }
});

// إضافة تأثيرات إضافية للصور
serviceImages.forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.05)';
        img.style.transition = 'transform 0.3s ease';
    });
    
    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});

// يمكنك إضافة هذه الأنيميشن إلى CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);







document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const icon = question.querySelector('i');
        
        question.addEventListener('click', () => {
            // Toggle active class
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherIcon = otherItem.querySelector('.faq-question i');
                otherIcon.classList.remove('bx-minus');
                otherIcon.classList.add('bx-plus');
            });
            
            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                icon.classList.remove('bx-plus');
                icon.classList.add('bx-minus');
            }
        });
    });
    
    // Optional: Open first FAQ by default
    // faqItems[0]?.classList.add('active');
    // const firstIcon = faqItems[0]?.querySelector('.faq-question i');
    // if (firstIcon) {
    //     firstIcon.classList.remove('bx-plus');
    //     firstIcon.classList.add('bx-minus');
    // }
});

      
