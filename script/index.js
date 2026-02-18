const loadProducts=()=>{
    fetch('https://fakestoreapi.com/products/categories')
.then(res=>res.json())
.then(data=>displayproducts(data))
}
const loadProduct=(category)=>{
    const url=`https://fakestoreapi.com/products/category/${category}`
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayCategoryProducts(data))
}
const productDetails=(id)=>{
    const url=`https://fakestoreapi.com/products/${id}`
    fetch(url)
    .then(res=>res.json())
    .then(data=>productInDetails(data))
}
const productInDetails=(product)=>{
const detailsBox=document.getElementById('details-container')
detailsBox.innerHTML=`<div class="card bg-base-100 shadow-sm">
  <figure class="object-cover w-80 p-3">
    <img
      class="w-full h-full object-contain" src=${product.image}      alt="Shoes" />
  </figure>
  <div class="card-body">
  <div class="flex justify-between" >
  <div class="text-sm bg-blue-300 rounded p-2 font-bold">${product.category}</div>
  <div class=""> <span class="text-gray-400"><i class="fa-solid fa-star text-yellow-400"></i> ${product.rating.rate}(${product.rating.count})</span></div>
  </div>
    <h2 class="card-title">${product.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
       <h2 class="card-title">$${product.price}</h2>
    <div class="card-actions justify-between p-4">
      <button onclick="productDetails(${product.id})" class="btn btn-outline"><i class="fa-solid fa-eye"></i>Details</button>
      <button class="btn btn-primary"> <i class="fa-solid fa-cart-arrow-down"></i>Buy Now</button>
    </div>
  </div>
</div>`
document.getElementById('word-modal').showModal()
}
const displayCategoryProducts=(products)=>{
const productContainer=document.getElementById('product-container')
 productContainer.innerHTML=''
 products.map(product=>{
    const btnDiv=document.createElement('div')
              btnDiv.innerHTML=`
           <div class="card bg-base-100 shadow-sm">
  <figure class="object-cover w-80 p-3">
    <img
      class="w-full h-full object-contain" src=${product.image}      alt="Shoes" />
  </figure>
  <div class="card-body">
  <div class="flex justify-between" >
  <div class="text-sm bg-blue-300 rounded p-2 font-bold">${product.category}</div>
  <div class=""> <span class="text-gray-400"><i class="fa-solid fa-star text-yellow-400"></i> ${product.rating.rate}(${product.rating.count})</span></div>
  </div>
    <h2 class="card-title">${product.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
       <h2 class="card-title">$${product.price}</h2>
    <div class="card-actions justify-between p-4">
      <button onclick="productDetails(${product.id})" class="btn btn-outline"><i class="fa-solid fa-eye"></i>Details</button>
      <button class="btn btn-primary"> <i class="fa-solid fa-cart-arrow-down"></i>Buy Now</button>
    </div>
  </div>
</div>
             ` 
             productContainer.appendChild(btnDiv)
 })

}
const displayproducts=(products)=>{
const productContainer=document.getElementById('products-container')
 productContainer.innerHTML=''
 products.map(product=>{
    const btnDiv=document.createElement('div')
              btnDiv.innerHTML=`
             <button onclick='loadProduct("${product}")' class="text-center btn outline btn-primary">
                ${product}     </button>
             ` 
             productContainer.appendChild(btnDiv)
 })
}
loadProducts()