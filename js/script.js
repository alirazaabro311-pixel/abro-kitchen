// ABRO'S KITCHEN — update menu, contact details and WhatsApp number here.
const WHATSAPP_NUMBER = "923048094120"; // International format, digits only.
const CONTACT_EMAIL = "alirazaabro311@gmail.com";
const menuItems = [
 {id:1,name:"Classic Smash Burger",category:"Burgers",price:950,desc:"Juicy burger with fresh lettuce and house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Crispy Chicken Burger",category:"Burgers",price:850,desc:"Crispy chicken, fresh toppings and creamy sauce.",image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Classic Cheese Pizza",category:"Pizza",price:1450,desc:"Cheese, tomato and a delicious golden crust.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Pepperoni Pizza",category:"Pizza",price:1750,desc:"A satisfying pizza topped with pepperoni and cheese.",image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Chicken Biryani",category:"Biryani",price:480,desc:"Fragrant rice with warmly spiced chicken.",image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Chicken Tikka",category:"BBQ & Grills",price:650,desc:"Grilled chicken with a flavorful spice coating.",image:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85"},
 {id:7,name:"Creamy Alfredo Pasta",category:"Pasta",price:1150,desc:"Creamy pasta finished with herbs and seasoning.",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"},
 {id:8,name:"Loaded Chicken Fries",category:"Fast Food",price:650,desc:"Crispy fries topped with chicken and sauce.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85"},
 {id:9,name:"Chocolate Dessert",category:"Desserts",price:550,desc:"A sweet chocolate treat to finish your meal.",image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85"},
 {id:10,name:"Fresh Lemonade",category:"Beverages",price:250,desc:"A refreshing citrus drink served chilled.",image:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=900&q=85"},
 {id:11,name:"Grilled Platter",category:"BBQ & Grills",price:1850,desc:"A generous sample platter of grilled favorites.",image:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85"},
 {id:12,name:"Chicken Pasta",category:"Pasta",price:1050,desc:"Tender chicken with pasta and a savory sauce.",image:"https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85"}
];
const money = n => "PKR " + Number(n).toLocaleString("en-PK");
let cart = [];
const menuGrid = document.getElementById("menuGrid");
function renderMenu(category="All Items"){
 const list = category==="All Items" ? menuItems : menuItems.filter(item=>item.category===category);
 menuGrid.innerHTML = list.map(item=>`<article class="food-card"><img src="${item.image}" alt="${item.name}" loading="lazy"><div class="food-info"><div class="food-meta"><h3>${item.name}</h3><span class="food-price">${money(item.price)}</span></div><p>${item.desc}</p><div class="food-bottom"><span class="category-label">${item.category}</span><button class="add-btn" data-add="${item.id}">+ ADD TO CART</button></div></div></article>`).join("");
}
renderMenu();
document.getElementById("filters").addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(!btn)return;document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderMenu(btn.dataset.category)});
menuGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(!btn)return;addToCart(Number(btn.dataset.add));});
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});renderCart();document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
function renderCart(){const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+menuItems.find(m=>m.id===x.id).price*x.qty,0);document.getElementById("cartCount").textContent=count;document.getElementById("cartSubtotal").textContent=money(total);const box=document.getElementById("cartItems");box.innerHTML=cart.length?cart.map(x=>{const m=menuItems.find(v=>v.id===x.id);return `<div class="cart-row"><div><b>${m.name}</b><small>${money(m.price)} each</small></div><div class="qty-controls"><button data-qty="${m.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${m.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div>`}).join(""):'<p class="empty-cart">Your cart is waiting for something delicious.</p>';}
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta));});
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("cartOverlay");
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open");}
document.getElementById("cartOpen").addEventListener("click",()=>{drawer.classList.add("open");overlay.classList.add("open")});
document.getElementById("cartClose").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){alert("Please add at least one item to your cart.");return;}const data=new FormData(e.currentTarget);const items=cart.map(x=>{const m=menuItems.find(v=>v.id===x.id);return `${m.name} x ${x.qty} — ${money(m.price*x.qty)}`}).join("%0A");const total=cart.reduce((s,x)=>s+menuItems.find(m=>m.id===x.id).price*x.qty,0);const msg=`Hello ABRO'S KITCHEN! I'd like to request this order:%0A%0A${items}%0A%0ASubtotal: ${money(total)}%0AName: ${encodeURIComponent(data.get("customer"))}%0APhone: ${encodeURIComponent(data.get("phone"))}%0ADelivery address: ${encodeURIComponent(data.get("address"))}%0A%0APlease confirm availability and delivery.`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank","noopener");});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const d=new FormData(e.currentTarget);const subject=encodeURIComponent("Website enquiry — ABRO'S KITCHEN");const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`);window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;document.getElementById("formNote").textContent="Your email app should open with your message ready to send.";});
/* Hero slider: autoplay, arrows, dots and touch swipe */
const slides=[...document.querySelectorAll(".hero-slide")],dots=document.getElementById("slideDots");let current=0,slideTimer;
slides.forEach((_,i)=>{const b=document.createElement("button");b.setAttribute("aria-label",`Go to slide ${i+1}`);b.addEventListener("click",()=>showSlide(i));dots.appendChild(b)});
function showSlide(i){current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle("active",n===current));[...dots.children].forEach((d,n)=>d.classList.toggle("active",n===current));clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(current+1),5000);}
document.getElementById("prevSlide").addEventListener("click",()=>showSlide(current-1));document.getElementById("nextSlide").addEventListener("click",()=>showSlide(current+1));showSlide(0);
let touchX=0;document.getElementById("heroSlides").addEventListener("touchstart",e=>touchX=e.changedTouches[0].screenX,{passive:true});document.getElementById("heroSlides").addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>45)showSlide(current+(dx<0?1:-1));},{passive:true});
/* Navbar and mobile menu */
const navbar=document.getElementById("navbar"),menuToggle=document.getElementById("menuToggle"),navLinks=document.getElementById("navLinks");
window.addEventListener("scroll",()=>{navbar.classList.toggle("scrolled",window.scrollY>40);let active="home";document.querySelectorAll("main section[id]").forEach(sec=>{if(window.scrollY>=sec.offsetTop-150)active=sec.id});document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+active));});
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});navLinks.addEventListener("click",e=>{if(e.target.matches("a")){navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}});
/* Gallery lightbox */
const lightbox=document.getElementById("lightbox"),lightboxImage=document.getElementById("lightboxImage");document.getElementById("galleryGrid").addEventListener("click",e=>{const item=e.target.closest("[data-full]");if(!item)return;lightboxImage.src=item.dataset.full;lightbox.classList.add("open")});function closeLightbox(){lightbox.classList.remove("open");lightboxImage.src=""}document.getElementById("lightboxClose").addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeLightbox();closeCart()}});
/* Scroll reveal and startup */
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("done"),450));document.getElementById("year").textContent=new Date().getFullYear();
