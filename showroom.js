lucide.createIcons();


/* API */

const API_KEY =
"zsdalTXFpJ7WqY8RbWqL73IUU5I8tllP65C690Mk";

const remoteGrid =
document.getElementById('remoteGrid');

const loadingBox =
document.getElementById('loadingBox');


/* DEFAULT LOAD */


window.addEventListener('DOMContentLoaded',()=>{

  searchProducts("Toyota smart key");
  searchProducts("BMW remote key");
  searchProducts("Honda transponder key");

});


/* SEARCH */


function searchRemoteKeys(){

  const input =
  document.getElementById('carSearch').value;

  if(input.trim() === ''){

    alert("Please enter a search");

    return;

  }

  remoteGrid.innerHTML = '';

  searchProducts(input);

}

/* FETCH */

async function searchProducts(query){

  try{

    loadingBox.style.display = 'block';

    const response = await fetch(

      "https://api.trychannel3.com/v1/search",

      {

        method:"POST",

        headers:{

          "Content-Type":"application/json",

          "X-API-Key":API_KEY

        },

        body:JSON.stringify({

          query:query,
          limit:6

        })

      }

    );

    const data = await response.json();

    loadingBox.style.display = 'none';

    console.log(data);

    renderProducts(data.results || []);

  }

  catch(error){

    console.error(error);

    loadingBox.style.display = 'none';

  }

}

/* RENDER */

function renderProducts(products){

  products.forEach(product=>{

    const image =
    product.images?.[0]?.url ||
    "https://via.placeholder.com/500x400";

    const title =
    product.title ||
    "Remote Key";

    const description =
    product.description?.slice(0,120) + "..." ||
    "Premium automotive remote key.";

    const brand =
    product.brands?.[0]?.name ||
    "Vehicle Brand";

    const price =
    product.offers?.[0]?.price?.formatted ||
    "Contact Us";

    const features =
    product.key_features || [];

    const card =
    document.createElement('div');

    card.classList.add('remote-card');

    card.innerHTML = `

      <div class="remote-image">

        <img src="${image}" alt="${title}">

      </div>

      <div class="remote-content">

        <h3>${title}</h3>

        <p class="remote-description">

          ${description}

        </p>

        <div class="remote-features">

          <div class="feature-chip">

            ${brand}

          </div>

          ${features.slice(0,2).map(feature=>`

            <div class="feature-chip">

              ${feature}

            </div>

          `).join('')}

        </div>

        <div class="remote-bottom">

          <div class="remote-price">

            ${price}

          </div>

          <a
            href="https://wa.me/2348148890098"
            class="remote-btn"
          >

            <i data-lucide="message-circle"></i>

            Inquire

          </a>

        </div>

      </div>

    `;

    remoteGrid.appendChild(card);

  });

  lucide.createIcons();

}