
/* ==================================
   REBEL BURGER DEMO
   Interacciones y WhatsApp
================================== */

// IMPORTANTE:
// Reemplazar por el número real del negocio.
// Formato internacional sin +, espacios ni guiones.

const WHATSAPP_NUMBER = "573001234567";

// Elementos del DOM

const products = document.querySelectorAll(".product-card");
const filters = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");

const modalWhatsapp = document.getElementById("modalWhatsapp");
const heroWhatsapp = document.getElementById("heroWhatsapp");

let selectedProduct = null;

// Formatear pesos colombianos

function formatPrice(price) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(price);
}

// Crear enlace de WhatsApp

function createWhatsAppLink(message) {
    const encodedMessage = encodeURIComponent(message);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

// Abrir WhatsApp

function openWhatsApp(message) {
    const link = createWhatsAppLink(message);

    window.open(link, "_blank", "noopener,noreferrer");
}

// Botón principal

heroWhatsapp.addEventListener("click", (event) => {
    event.preventDefault();

    openWhatsApp(
        "¡Hola Rebel Burger! 🍔 Quiero conocer su menú y hacer un pedido."
    );
});

// FILTROS

filters.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        // Cambiar botón activo

        filters.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        // Mostrar productos correspondientes

        products.forEach(product => {

            const productCategory = product.dataset.category;

            const visible =
                category === "todos" ||
                productCategory === category;

            product.classList.toggle("hidden", !visible);

        });

    });

});

// ABRIR MODAL

function showProduct(product) {

    selectedProduct = {
        name: product.dataset.name,
        price: Number(product.dataset.price),
        description: product.dataset.description,
        image: product.dataset.image
    };

    modalName.textContent = selectedProduct.name;

    modalDescription.textContent =
        selectedProduct.description;

    modalPrice.textContent =
        formatPrice(selectedProduct.price);

    modalImage.src = selectedProduct.image;
    modalImage.alt = selectedProduct.name;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeModal.focus();

}

// Clic en productos

products.forEach(product => {

    product.addEventListener("click", () => {
        showProduct(product);
    });

});

// CERRAR MODAL

function hideModal() {

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    selectedProduct = null;

}

closeModal.addEventListener("click", hideModal);

// Cerrar tocando fuera del contenido

modal.addEventListener("click", event => {

    if (event.target === modal) {
        hideModal();
    }

});

// Cerrar con Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && modal.classList.contains("show")) {
        hideModal();
    }

});

// PEDIR PRODUCTO

modalWhatsapp.addEventListener("click", () => {

    if (!selectedProduct) return;

    const message = `
¡Hola Rebel Burger! 🍔

Quiero pedir:

🍔 Producto: ${selectedProduct.name}
💰 Precio: ${formatPrice(selectedProduct.price)}

¿Me pueden ayudar con mi pedido?
    `.trim();

    openWhatsApp(message);

});

console.log("🔥 Rebel Burger Demo iniciado correctamente.");
