const PRODUCTS = [
  { id: 1, name: 'Batido verde', price: 1600, desc: 'Refrescante mezcla de espinaca, piña y manzana verde, ideal para empezar el día con energía.', img:'https://nutricionyvida.net/wp-content/uploads/delicioso-batido-verde-detox-2.webp ' },
  { id: 2, name: 'Batido de fresa', price: 1600, desc: 'Suave, dulce y natural. Hecho con fresas frescas y un toque de yogurt para una textura cremosa.',  img: 'https://img.freepik.com/fotos-premium/vaso-batido-fresa-junto-bandeja-fresas_948735-35428.jpg ' },
  { id: 3, name: 'Batido de mango', price: 1700, desc: 'Delicioso y tropical, preparado con mango maduro y un toque de miel pura.', img: 'https://img.freepik.com/premium-photo/mango-lassi-indian-summer-cooler_1106454-146008.jpg ' },
  { id: 4, name: 'Batido de platano', price: 1600, desc: 'Clásico y nutritivo, elaborado con plátano fresco y leche baja en grasa.', img: 'https://grammyrecipes.com/wp-content/uploads/2025/01/recipsp_88738_httpss.mj_.runMDKVtv8BWs4_Pineapple_and_Banana_S_650109be-ad30-4579-a68b-1fa7e6995806_0.webp ' },
  { id: 5, name: 'Batido de sandia ', price: 1600, desc: 'Hidratante y ligero, preparado con sandía natural y un toque de limón.', img: 'https://img.freepik.com/foto-gratis/batidos-sandia-frambuesas-fondo-madera-negra-cerca_271740-3231.jpg?size=626&ext=jpg' },
  { id: 6, name: 'Batido de chocolate', price: 2000, desc: 'El favorito de todos. Batido cremoso de cacao con leche y un toque de vainilla.', img: 'https://img.freepik.com/premium-photo/delicious-chocolate-milkshake-with-drizzles-chocolate-syrup-isolated-white-background_878783-10258.jpg?w=2000 ' },
  { id: 7, name: 'Batido de arandanos', price: 1600, desc: 'Lleno de antioxidantes, este batido combina arándanos frescos con yogurt natural.', img: ' https://cazuelas.online/wp-content/uploads/2021/05/1621277919_676_Batido-de-arandanos.jpg' },
  { id: 8, name: 'Batido de frutos rojos ', price: 1600, desc: 'Una explosión de sabor con fresa, mora y frambuesa. Dulce, ácido y delicioso.',  img: 'https://i.pinimg.com/originals/56/10/7e/56107e12c26fec9ec79b5c50a38b5db4.webp' },
  { id: 9, name: ' Batido de piña', price: 1700, desc: 'Refrescante y tropical. Hecho con piña jugosa y un toque de coco para realzar su sabor.', img: 'https://img.freepik.com/premium-photo/fresh-pineapple-drink_863013-154471.jpg' },
{ id: 10, name: ' Batido de papaya', price: 1700, desc: 'Suave y digestivo, hecho con papaya fresca y un toque de miel natural.', img: 'https://t3.ftcdn.net/jpg/06/73/68/96/360_F_673689651_b2m96ey7QDoEBl27Kkwa7PA6kNx8StxD.jpg ' },
];

const formatColones = n => `₡${Number(n).toLocaleString('es-CR')}`;
let state = { cart: JSON.parse(localStorage.getItem('cart_v2') || '{}') };

const productsEl = document.getElementById('products');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const cartEl = document.getElementById('cart');
const modal = document.getElementById('modal');
const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

renderProducts(PRODUCTS);
renderCart();


document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  renderProducts(PRODUCTS.filter(p => p.name.toLowerCase().includes(q)));
});

document.getElementById('sort').addEventListener('change', e => {
  let sorted = [...PRODUCTS];
  if (e.target.value === 'price-asc') sorted.sort((a,b)=>a.price-b.price);
  if (e.target.value === 'price-desc') sorted.sort((a,b)=>b.price-a.price);
  if (e.target.value === 'name-asc') sorted.sort((a,b)=>a.name.localeCompare(b.name));
  renderProducts(sorted);
});

document.getElementById('cartToggle').addEventListener('click', ()=>toggleCart(true));
document.getElementById('closeCart').addEventListener('click', ()=>toggleCart(false));
document.getElementById('checkoutBtn').addEventListener('click', checkout);
document.getElementById('closeModal').addEventListener('click', ()=>openModal(false));
document.getElementById('confirmOrder').addEventListener('click', confirmOrder);

function renderProducts(list) {
  productsEl.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-image">
      <div class="product-media">${p.name}</div>
      <div>${p.desc}</div>
      <div class="product-price">${formatColones(p.price)}</div>
      <button class="btn primary" onclick="addToCart(${p.id})">Agregar</button>
    `;
    productsEl.appendChild(card);
  });
}

function addToCart(id) {
  const prod = PRODUCTS.find(p=>p.id===id);
  if(!prod) return;
  if(state.cart[id]) state.cart[id].qty +=1;
  else state.cart[id] = {...prod, qty:1};
  saveCart();
  renderCart();
  toggleCart(true);
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  const items = Object.values(state.cart);
  if(items.length===0) {
    cartItemsEl.innerHTML = '<p style="color:gray">Tu pedido está vacío</p>';
  } else {
    items.forEach(it=>{
      const div = document.createElement('div');
      div.className='cart-item';
      div.innerHTML=`
        <div>
          <strong>${it.name}</strong><br>
          <small>${formatColones(it.price)}</small>
        </div>
        <div>
          <button class="qty-btn" onclick="changeQty(${it.id},-1)">-</button>
          ${it.qty}
          <button class="qty-btn" onclick="changeQty(${it.id},1)">+</button>
          <button class="qty-btn" style="background:#c0392b" onclick="removeFromCart(${it.id})">✕</button>
        </div>
      `;
      cartItemsEl.appendChild(div);
    });
  }
  cartCountEl.textContent = items.reduce((s,i)=>s+i.qty,0);
  subtotalEl.textContent = formatColones(items.reduce((s,i)=>s+i.price*i.qty,0));
}

function changeQty(id,delta) {
  if(!state.cart[id]) return;
  state.cart[id].qty+=delta;
  if(state.cart[id].qty<=0) delete state.cart[id];
  saveCart();
  renderCart();
}

function removeFromCart(id){
  delete state.cart[id];
  saveCart();
  renderCart();
}

function saveCart(){
  localStorage.setItem('cart_v2', JSON.stringify(state.cart));
}

function toggleCart(show){
  cartEl.setAttribute('aria-hidden', !show);
  cartEl.style.display = show?'flex':'none';
}

function checkout(){
  const items=Object.values(state.cart);
  if(items.length===0) return alert('Tu pedido está vacío');
  const total=items.reduce((s,i)=>s+i.qty*i.price,0);
  document.getElementById('orderSummary').innerHTML=
    items.map(it=>`${it.name} x${it.qty} — ${formatColones(it.price*it.qty)}`).join('<br>')+
    `<hr><strong>Total: ${formatColones(total)}</strong>`;
  openModal(true);
}

function openModal(show){
  modal.setAttribute('aria-hidden',!show);
  modal.style.display = show?'grid':'none';
}

function confirmOrder(){
  alert('¡Pedido confirmado! Gracias por apoyar frescura natural.');
  state.cart={};
  saveCart();
  renderCart();
  openModal(false);
  toggleCart(false);
}