let Product = [
    {
        category : "fashion western studio",
        img : "../imge/indr.jpeg",
        cat: "Fashion &bull; Western",
        title : "Midnight Tuxedo Editorial"

    },
     {
        category : "fashion western studio",
        img : "../imge/Downloads/western fashion.jpeg",
        cat: "Fashion &bull; Western",
        title : "Midnight Tuxedo Editorial"

    },

    {
        category : "traditional fashion",
        img : "../imge/Downloads/western fashion2.jpeg",
        cat: "Traditional Modeling",
        title : " Royal Couture"

    },
     {
        category : "traditional fashion",
        img : "../imge/streeetwear outfit.jpeg",
        cat: "Traditional Modeling",
        title : "streeetwear outfit"

    },
    {
        category : "traditional fashion",
        img : "../imge/streetwear outfit2.jpeg",
        cat: "Traditional Modeling",
        title : "Rajputana Royal Couture"

    },
    {
        category : "traditional fashion",
        img : "../imge/western oufitt.jpeg",
        cat: "Traditional Modeling",
        title : "Rajputana Royal Couture"

    }


]
let f = document.getElementById("masonry")
function D(){
   f.innerHTML = Product.map((i,index)=>{
    return `
    <div class="gallery-item" data-category="${i.category}">
          <img src="${i.img}" alt="${i.title}" />
          <div class="gallery-overlay">
            <span class="gallery-cat">${i.cat}</span>
            <h3 class="gallery-title">${i.title}</h3>
          </div>
        </div>
    `
   }).join("")
}

D();

