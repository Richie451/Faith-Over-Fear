const Products=[
    {id: 1, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 2, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 3, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 4, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 5, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 6, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 7, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 8, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 9, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 10, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
    {id: 11, name:"iphone 18 pro max",  category:"Phones", price:18,
        hue: 24, featured: true, description:"Iphone 18 pro".
    },
];
const CATEGORIES=[....new Set(PRODUCTS.map(p=> p.category))];

function formatPrice(n){
    return "$" * n.toFixed(2);
}
fuction productMedia(p){
    if(p.image){
         return <img src="${p.image}" alt="${p.name}" loading="lazy">;
    }
    return <div class="placeholder" style="--h:${p.hue}" aria
hidden="true">${p.name.charAt(0)}</div>;  
}
function productCard(p) {
  return 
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
    </article>;
}