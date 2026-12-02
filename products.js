const PRODUCTS=[
    {id: 1, name:"Faith Over Fear Jersey",category:"Jersey",price:300.00,image:"images/jersey.jpeg",
        hue: 24, featured: true, description:"Iphone 18 pro"
    },
    {id:2,name:"Faith Over Fear Black jersey",category:"Jersey",price:300.00,image:"images/jersey black front.JPG",
        hue: 24, featured: false, description:"Iphone 18 pro"
    },
    {id: 3, name:"Faith Over Fear Jersey",category:"T-Shirt",price:300.00,image:"images/pink tee 1.jpg",
        hue: 24, featured: true, description:"Iphone 18 pro"
    },
     {id: 4, name:"Faith Over Fear Jersey",category:"T-Shirt",price:300.00,image:"images/pink tee 3.jpg",
        hue: 24, featured: false, description:"Iphone 18 pro"
    },
     {id: 5, name:"Faith Over Fear Jersey",category:"T-Shirt",price:300.00,image:"images/white tee 1.jpg",
        hue: 24, featured: true, description:"Iphone 18 pro"
    },
     {id: 6, name:"Faith Over Fear Jersey",category:"T-Shirt",price:300.00,image:"images/white tee 3.jpg",
        hue: 24, featured: false, description:"Iphone 18 pro"
    },
     {id: 7, name:"Faith Over Fear Jersey",category:"T-Shirt",price:300.00,image:"images/white tee 2.jpg",
        hue: 24, featured: false, description:"Iphone 18 pro"
    },
     {id: 8, name:"Faith Over Fear Jersey",category:"T-Shirt",price:300.00,image:"images/white tee 4.jpg",
        hue: 24, featured: true, description:"Iphone 18 pro"
    },
     {id: 9, name:"Faith Over Fear Jersey",category:"T-Shirt",price:300.00,image:"images/pink tee.jpg",
        hue: 24, featured: false, description:"Iphone 18 pro"
    },
     {id: 10, name:"Faith Over Fear Jersey",category:"Cap",price:300.00,image:"images/black cap.jpg",
        hue: 24, featured: false, description:"Iphone 18 pro"
    },
   
   
];
const CATEGORIES=[...new Set(PRODUCTS.map(p=> p.category))];

function formatPrice(n){
    return "$" + n.toFixed(2);
}
function productMedia(p){
    if(p.image){
        return `<img src="${p.image}" alt="${p.name}" loading="lazy">
        </img>`;
    }
    return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}
    </div>`;
}
function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to 
cart</button>
        </div>
      </div>
    </article>`;
}