const url = "http://127.0.0.1:8000/api/products/";
const productosContainer = document.getElementById("contenedor-maquillaje");
const linksNav = document.querySelectorAll(".nav-link");

let listaProductos = [];

fetch(url)
    .then(response => response.json())
    .then(productos => {
        listaProductos = productos;

        productos.forEach(item => {
            const article = document.createElement("article");
            const figure = document.createElement("figure");
            const img = document.createElement("img");
            const title = document.createElement("h2");
            const description = document.createElement("p");
            const price = document.createElement("p");
            const button = document.createElement("button");

            img.src = "/Fake_Store/" + item.images;
            img.alt = item.title;
            title.textContent = item.title;
            description.textContent = item.description;
            description.classList.add("descripcion");
            price.textContent = `$${item.price}`;
            price.classList.add("precio");
            button.textContent = "Comprar";

            figure.appendChild(img);
            article.appendChild(figure);
            article.appendChild(title);
            article.appendChild(description);
            article.appendChild(price);
            article.appendChild(button);
            productosContainer.appendChild(article);
        });
    });

linksNav.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        linksNav.forEach(l => l.classList.remove("active"));
        link.classList.add("active");

        const categoriaSeleccionada = link.getAttribute("data-category");

        productosContainer.innerHTML = "";

        const productosFiltrados = categoriaSeleccionada === "todos"
            ? listaProductos
            : listaProductos.filter(p => p.category_id == categoriaSeleccionada);

        productosFiltrados.forEach(item => {
            const article = document.createElement("article");
            const figure = document.createElement("figure");
            const img = document.createElement("img");
            const title = document.createElement("h2");
            const description = document.createElement("p");
            const price = document.createElement("p");
            const button = document.createElement("button");

            img.src = "/Fake_Store/" + item.images;
            img.alt = item.title;
            title.textContent = item.title;
            description.textContent = item.description;
            description.classList.add("descripcion");
            price.textContent = `$${item.price}`;
            price.classList.add("precio");
            button.textContent = "Comprar";

            figure.appendChild(img);
            article.appendChild(figure);
            article.appendChild(title);
            article.appendChild(description);
            article.appendChild(price);
            article.appendChild(button);
            productosContainer.appendChild(article);
        });
    });
});