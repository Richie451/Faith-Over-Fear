const PRODUCTS=[
    
  {id: 1, name:"Faith Over Fear Jersey",category:"Jersey",price:300.00,image:"jersey.jpeg",
        hue: 24, featured: true, description:"Blue and white V-neck athletic jersey featuring bold 'Faith Over Fear' chest lettering, gothic cross graphic, and '19' sleeve details"
    },
    {id:2,name:"Faith Over Fear Black jersey",category:"Jersey",price:300.00,image:"jersey black front.jpg",
        hue: 24, featured: false, description:""
    },
    {id: 3, name:"Faith Over Fear Pink Tee",category:"T-Shirt",price:250.00,image:"pink tee 1.jpg",
        hue: 24, featured: true, description:"Relaxed-fit pastel pink crewneck t-shirt finished with a signature gothic emblem printed on the chest"
    },
     {id: 4, name:"Faith Over Pink Tee",category:"T-Shirt",price:250.00,image:"pink tee 3.jpg",
        hue: 24, featured: false, description:"Relaxed-fit pastel pink crewneck t-shirt finished with a signature gothic emblem printed on the chest"
    },
     {id: 5, name:"Faith Over Fear White Tee",category:"T-Shirt",price:250.00,image:"white tee 1.jpg",
        hue: 24, featured: true, description:"Crisp white everyday t-shirt featuring a bold blue 'Faith Over Fear' cross graphic across the chest"
    },
     {id: 6, name:"Faith Over Fear White Tee",category:"T-Shirt",price:250.00,image:"white tee 3.jpg",
        hue: 24, featured: false, description:"Crisp white everyday t-shirt featuring a bold blue 'Faith Over Fear' cross graphic across the chest"
    },
     {id: 7, name:"Faith Over Fear White Tee",category:"T-Shirt",price:250.00,image:"white tee 2.jpg",
        hue: 24, featured: false, description:"Crisp white everyday t-shirt featuring a bold blue 'Faith Over Fear' cross graphic across the chest"
    },
     {id: 8, name:"Faith Over Fear White Tee",category:"T-Shirt",price:250.00,image:"white tee 4.jpg",
        hue: 24, featured: true, description:"Crisp white everyday t-shirt featuring a bold blue 'Faith Over Fear' cross graphic across the chest"
    },
     {id: 9, name:"Faith Over Fear Pink Tee",category:"T-Shirt",price:250.00,image:"pink tee.jpg",
        hue: 24, featured: false, description:"Relaxed-fit pastel pink crewneck t-shirt finished with a signature gothic emblem printed on the chest"
    },
     {id: 10, name:"Faith Over Fear Black Cap",category:"Cap",price:150.00,image:"black cap.jpg",
        hue: 24, featured: false, description:""
    },
   
   
];
const CATEGORIES=[...new Set(PRODUCTS.map(p=> p.category))];

function formatPrice(n){
    return "GHC" + n.toFixed(2);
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
