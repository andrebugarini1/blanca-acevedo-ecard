document.addEventListener("DOMContentLoaded", function () {

    // =====================================================
    // INFORMACIÓN GENERAL DE BLANCA
    // =====================================================

    const agentName = "Blanca Acevedo";

    const agentPhoneWhatsApp =
    "5213334541819";

const agentPhoneCall =
    "+523334541819";

const agentEmail =
    "blanca.acevedo.r@alamoseguros.com.mx";

    const pageUrl = window.location.href;
   
   
 const fallbackImage =
    "assets/images/logo.png";

    // =====================================================
    // PRODUCTOS
    // El orden está pensado para mostrar primero los
    // productos con mayor atractivo para público general.
    // =====================================================
const products = [
    {
        id: "seguro-auto",

        name: "Seguro de Auto",

        image:
            "assets/products/seguro-auto.jpg",

        description:
            "Protege tu economía ante situaciones relacionadas con tu automóvil, como choques, robo o daños ocasionados a otras personas. Puedes elegir desde una cobertura básica de responsabilidad civil hasta planes más amplios que también protejan tu propio vehículo.",

        benefits: [
            "Apoyo ante daños que causes a otras personas, vehículos o propiedades.",
            "Posible protección por robo total o daños materiales, según el plan.",
            "Asistencia vial, grúa, cerrajero o envío de gasolina en algunas opciones.",
            "Orientación legal y atención de un ajustador después de un accidente.",
            "Opciones para proteger a los ocupantes del automóvil."
        ]
    },

    {
        id: "gastos-medicos-accidentes",

        name:
            "Gastos Médicos Mayores y Accidentes Personales",

        image:
            "assets/products/gastos-medicos-accidentes.jpg",

        description:
            "Está pensado para ayudarte a enfrentar gastos elevados derivados de una enfermedad o accidente. Dependiendo del plan, puede apoyar con hospitalización, cirugías, honorarios médicos, estudios, medicamentos y otros tratamientos cubiertos.",

        benefits: [
            "Ayuda a evitar que una emergencia médica afecte gravemente tus ahorros.",
            "Acceso a hospitales y médicos dentro de la red contratada.",
            "Cobertura para hospitalización: por accidente o enfermedad, cirugías y tratamientos para graves enfermedades.",
            "Opciones individuales, familiares o para grupos.",
            "Cobertura por maternidad, que puede ayudar a cubrir gastos relacionados con el embarazo y el parto. ",
            "Cobertura dental, que puede incluir servicios de limpieza, extracciones, amalgamas simples y otros tratamientos dentales básicos y de especialidad.",
        ]
        },

    {
        id: "vida-inversion",

        name:
            "Seguro de Vida con Inversión",

        image:
            "assets/products/vida-inversion.jpg",

        description:
            "Combina protección para tus seres queridos con una estrategia de ahorro o inversión a mediano o largo plazo. Si llegaras a faltar durante la vigencia, tus beneficiarios podrían recibir el respaldo financiero contratado; si continúas con el plan, puedes construir un fondo para tus metas.",

        benefits: [
            "Respaldo económico para las personas que dependen de ti.",
            "Formación gradual de un ahorro para objetivos futuros.",
            "Disciplina financiera mediante aportaciones programadas.",
            "Posibilidad de elegir distintos plazos de pago y coberturas de protección."
            
        ]
    },

    {
        id: "ppr",

        name:
            "Plan Personal para el Retiro (PPR)",

        image:
            "assets/products/ppr.jpg",

        description:
            "Es una herramienta de ahorro de largo plazo creada para formar un patrimonio que puedas utilizar durante tu retiro. Realizas aportaciones durante tu etapa laboral para construir un fondo que complemente tu pensión u otros ingresos futuros.",

        benefits: [
            "Ayuda a crear un fondo destinado específicamente para tú retiro.",
            "Fomenta el ahorro constante y de largo plazo.", 
            "Planes de ahorro con beneeficios fiscales."
        ]
    },

    {
        id: "casa-habitacion",

        name:
            "Seguro para Casa Habitación",

        image:
            "assets/products/casa-habitacion.jpg",

        description:
            "Protege tu hogar y, dependiendo de la cobertura, también los bienes que se encuentran dentro. Puede ayudarte ante daños causados por incendios, robos, fenómenos naturales, fugas u otros imprevistos contemplados en la póliza.",

        benefits: [
         
          "Cubre daños a la estructura de tu casa por incendio, explosión o caida de arboles.",
            "Opciones para cubrir muebles, aparatos y pertenencias.",
           "Si entran a robar a tu casa y se llevan tus pertenencias, incluyendo tu dinero en efectivo, estas cubierto.",
            "Reparación o reposición de cristales dañados por accidentes.",
            "Responsabilidad civil por daños involuntarios a terceros.",
            "Servicios de asistencia para emergencias del hogar."
        ]
    },

    {
        id: "seguro-mascotas",

        name:
            "Seguro Médico para Mascotas",

        image:
            "assets/products/seguro-mascotas.jpg",

        description:
            "Ayuda a cuidar la salud de tu perro, gato o cualquier mascota domestica y a reducir el impacto de ciertos gastos veterinarios inesperados. Las coberturas pueden incluir accidentes, enfermedades, consultas, estudios, hospitalización o asistencias adicionales.",

        benefits: [
            "Apoyo para gastos veterinarios cubiertos.",
            "Protección ante determinados accidentes o enfermedades.",
            "Consultas, estudios, cirugías u hospitalización.",
            "Algunos planes incluyen responsabilidad civil por daños causados por la mascota.",
            "Asistencias médicas telefónicas."
        ]
    },

    {
        id:
            "responsabilidad-civil-profesionistas",

        name:
            "Responsabilidad Civil para Profesionistas",

        image:
            "assets/products/responsabilidad-civil-profesionistas.jpg",

        description:
            "Protege a profesionistas frente a reclamaciones de clientes que consideren haber sufrido un daño por un error, una omisión o una actuación relacionada con el servicio profesional prestado.",

        benefits: [
            "Contaras con una suma de dinero determinada para cubrir reclamaciones relacionadas con errores u omisiones profesionales.",
            "Cubre gastos de defensa legal, indemnizaciones y pagos por daños a terceros.",
            "Protección del patrimonio personal ante ciertas demandas.",
            "Planes adaptables según la profesión y el nivel de riesgo.",
            "Útil para médicos, abogados, arquitectos,publicistas, ingenieros, valuadores, contadores, consultores y otros especialistas."
        ]
    },

    {
        id: "seguros-empresas",

        name:
            "Seguros para Empresas",

        image:
            "assets/products/seguros-empresas.jpg",

        description:
            "Reúne diferentes protecciones para cuidar la operación, el patrimonio y la continuidad de un negocio. La solución puede diseñarse según el giro, el tamaño de la empresa, sus instalaciones, empleados, vehículos y riesgos principales.",

        benefits: [
            "Protección de edificios, maquinaria, equipo, mercancía o inventarios.",
            "Responsabilidad civil frente a clientes, proveedores o terceros.",
            "Coberturas para flotillas, transporte o vehículos de la empresa.",
            "Opciones para accidentes, vida o gastos médicos de colaboradores.",
            "Soluciones para interrupción de actividades y otros riesgos empresariales."
        ]
    },

{
  id: "seguro-viaje",

  name: "Seguros para viaje nacional e internacional",

  image: "assets/products/seguro-viaje.jpg",

  shortDescription:
    "Protección y asistencia para viajar dentro de México o al extranjero con mayor tranquilidad.",

  description: `
    Un seguro de viaje brinda protección y asistencia ante distintos imprevistos
    que pueden presentarse durante un viaje nacional o internacional.

    Dependiendo del plan contratado, puede ofrecer apoyo por emergencias médicas,
    accidentes, pérdida o demora de equipaje, cancelaciones, retrasos y otras
    situaciones que podrían afectar tu viaje.
  `,

  benefits: [
    "Asistencia médica durante el viaje",
    "Atención por accidentes o enfermedades imprevistas",
    "Apoyo por pérdida o demora de equipaje",
    "Asistencia durante viajes nacionales e internacionales",
    "Opciones para viajes individuales, familiares o grupales",
    "Coberturas adaptables según el destino y la duración del viaje"
  ],

  note:
    "Las coberturas, límites, exclusiones y condiciones dependen del plan y la aseguradora seleccionada.",

  whatsappMessage:
    "Hola Blanca, me interesa recibir información y cotizar un seguro para viaje nacional o internacional. Mi destino es [DESTINO], viajaré del [FECHA DE SALIDA] al [FECHA DE REGRESO] y somos [NÚMERO DE PERSONAS] viajeros."
}

];

    // =====================================================
    // PROMOCIONES
    //
    // Para actualizar una promoción:
    // 1. Cambia title, description y validity.
    // 2. Coloca la nueva imagen en assets/promotions.
    // 3. Cambia la ruta de image.
    // =====================================================

    // Y lo puedes convertir en algo así:
    //const promotions = [
    // {
      //  title: "Promoción MSI en seguro de auto",
       // description:
       //     "Conoce opciones de protección para tu auto y revisa si aplican beneficios de pago a meses sin intereses según aseguradora y plan.",
      //  image: "assets/promotions/promocion-auto.jpg",
      //  validity:
      //      "Vigencia del 1 al 31 de julio de 2026."
    // },
   //  {
      //  title: "Promoción en protección familiar",
      //  description:
      //      "Solicita una asesoría gratuita para revisar alternativas de protección para tu familia y comparar opciones según tus necesidades.",
       // image: "assets/promotions/promocion-familia.jpg",
       // validity:
       //     "Vigencia del 1 al 15 de agosto de 2026."
   //  },
   //  {
       // title: "Promoción para negocios y empresas",
       // description:
       //     "Revisa soluciones para proteger tu empresa, personal, instalaciones o responsabilidad civil mediante una asesoría gratuita.",
       // image: "assets/promotions/promocion-empresa.jpg",
       // validity:
       //     "Vigencia del 15 al 31 de agosto de 2026."
   // }
// ];



const promotions = [
    {
        title: "Promoción de Autos",
        description:
            "Solicita una asesoría gratuita para conocer las alternativas de protección disponibles para ti, tu familia o tu empresa.",
        image: "assets/promotions/promocion-julio.jpg",
        validity:
            "1 de Julio al 30 de septiembre de 2026."
    },
{
        title: "Promoción de Autos",
        description:
            "Solicita una asesoría gratuita para conocer las alternativas de protección disponibles para ti, tu familia o tu empresa.",
        image: "assets/promotions/promo mascota julio 2026.jpg",
        validity:
            "Hasta el 31 de Julio de 2026."
    },



];


    // =====================================================
    // ELEMENTOS: COMPARTIR
    // =====================================================

    const shareButton =
        document.querySelector(".share-button");

    const shareModal =
        document.getElementById("share-modal");

    const closeShareButton =
        document.getElementById("close-modal");

    const shareWhatsappButton =
        document.getElementById("share-whatsapp");

    const shareEmailButton =
        document.getElementById("share-email");

    const copyLinkButton =
        document.getElementById("copy-link");

    const showQrButton =
        document.getElementById("show-qr");


    // =====================================================
    // ELEMENTOS: ACCIONES DE CONTACTO
    //
    // Los selectores alternativos permiten que funcione
    // aunque todavía no hayas agregado ID a esos botones.
    // =====================================================

   const callButton =
    document.getElementById("call-button");

const agentWhatsappButton =
    document.getElementById("whatsapp-button");

const contactEmailButton =
    document.getElementById("email-button");


    // =====================================================
    // ELEMENTOS: PROMOCIONES, PRODUCTOS Y COTIZACIÓN
    // =====================================================

    const promotionsButton =
        document.getElementById("promotions-button");

    const productsButton =
        document.getElementById("products-button");

    const quoteButton =
        document.getElementById("quote-button");

    const scheduleButton =
        document.getElementById("schedule-button");

    const promotionsModal =
        document.getElementById("promotions-modal");

    const productsModal =
        document.getElementById("products-modal");

    const quoteModal =
        document.getElementById("quote-modal");

    const promotionsContainer =
        document.getElementById("promotions-container");

    const productsContainer =
        document.getElementById("products-container");

    const quoteProductsContainer =
        document.getElementById(
            "quote-products-container"
        );

    const productsSearch =
        document.getElementById("products-search");

    const confirmQuoteButton =
        document.getElementById(
            "confirm-quote-button"
        );
const selectedQuoteSummary =
    document.getElementById("selected-quote-summary");

const selectedQuoteName =
    document.getElementById("selected-quote-name");
    let selectedQuoteProduct = null;
 
    const productDetailModal =
    document.getElementById(
        "product-detail-modal"
    );

const productDetailTitle =
    document.getElementById(
        "product-detail-title"
    );

const productDetailImage =
    document.getElementById(
        "product-detail-image"
    );

const productDetailDescription =
    document.getElementById(
        "product-detail-description"
    );

const productDetailBenefits =
    document.getElementById(
        "product-detail-benefits"
    );

const productDetailWhatsapp =
    document.getElementById(
        "product-detail-whatsapp"
    );

let selectedDetailProduct = null;

    // =====================================================
    // FUNCIONES GENERALES
    // =====================================================

    function openModal(modalElement) {

        if (!modalElement) {
            return;
        }

        modalElement.classList.remove("hidden");

        document.body.style.overflow = "hidden";
    }


    function closeModal(modalElement) {

        if (!modalElement) {
            return;
        }

        modalElement.classList.add("hidden");

        const openModalExists =
            document.querySelector(
                ".modal:not(.hidden)"
            );

        if (!openModalExists) {
            document.body.style.overflow = "";
        }
    }

function openWhatsapp(message) {

    const whatsappUrl =
        `https://wa.me/${agentPhoneWhatsApp}` +
        `?text=${encodeURIComponent(message)}`;

    window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
    );
}

    function showTemporaryButtonMessage(
        button,
        htmlMessage,
        duration = 2000
    ) {

        if (!button) {
            return;
        }

        const originalContent =
            button.innerHTML;

        button.innerHTML = htmlMessage;

        setTimeout(function () {

            button.innerHTML =
                originalContent;

        }, duration);
    }


    // =====================================================
    // CERRAR MODALES
    // =====================================================

    document
        .querySelectorAll("[data-close-modal]")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const modalId =
                        button.dataset.closeModal;

                    const modalElement =
                        document.getElementById(
                            modalId
                        );

                    closeModal(modalElement);
                }
            );
        });


    document
        .querySelectorAll(".modal")
        .forEach(function (modalElement) {

            modalElement.addEventListener(
                "click",
                function (event) {

                    if (
                        event.target === modalElement
                    ) {
                        closeModal(modalElement);
                    }
                }
            );
        });


    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key !== "Escape") {
                return;
            }

            document
                .querySelectorAll(
                    ".modal:not(.hidden)"
                )
                .forEach(function (modalElement) {

                    closeModal(modalElement);
                });
        }
    );


    // =====================================================
    // MODAL COMPARTIR
    // =====================================================

    if (shareButton && shareModal) {

        shareButton.addEventListener(
            "click",
            function () {

                openModal(shareModal);
            }
        );
    }


    if (closeShareButton && shareModal) {

        closeShareButton.addEventListener(
            "click",
            function () {

                closeModal(shareModal);
            }
        );
    }


    // =====================================================
    // COMPARTIR POR WHATSAPP
    // =====================================================

    if (shareWhatsappButton) {

        shareWhatsappButton.addEventListener(
            "click",
            function () {

                const message =
                    `Te comparto la tarjeta digital de ` +
                    `${agentName}, Agente Profesional de ` +
                    `Seguros y Finanzas Personales.\n\n` +
                    pageUrl;

                const whatsappUrl =
                    `https://wa.me/?text=` +
                    encodeURIComponent(message);
 
                    closeModal(shareModal);

                window.open(
                    whatsappUrl,
                    "_blank",
                    "noopener,noreferrer"
                );
            }
        );
    }


    // =====================================================
    // COMPARTIR POR CORREO
    // =====================================================

    if (shareEmailButton) {

        shareEmailButton.addEventListener(
            "click",
            function () {

                const subject =
                    `Tarjeta digital de ${agentName}`;

                const body =
                    `Te comparto la tarjeta digital de ` +
                    `${agentName}, Agente Profesional de ` +
                    `Seguros y Finanzas Personales.\n\n` +
                    pageUrl;

                    closeModal(shareModal);

                window.location.href =
                    `mailto:?subject=` +
                    encodeURIComponent(subject) +
                    `&body=` +
                    encodeURIComponent(body);
            }
        );
    }


    // =====================================================
    // COPIAR ENLACE
    // =====================================================

    if (copyLinkButton) {

        copyLinkButton.addEventListener(
            "click",
            async function () {

                try {

                    await navigator.clipboard.writeText(
                        pageUrl
                    );

                    showTemporaryButtonMessage(
                        copyLinkButton,
                        '<i class="fa-solid fa-check"></i> Enlace copiado'
                    );

                } catch (error) {

                    const temporaryInput =
                        document.createElement(
                            "textarea"
                        );

                    temporaryInput.value =
                        pageUrl;

                    temporaryInput.style.position =
                        "fixed";

                    temporaryInput.style.opacity =
                        "0";

                    document.body.appendChild(
                        temporaryInput
                    );

                    temporaryInput.select();

                    document.execCommand("copy");

                    temporaryInput.remove();

                    showTemporaryButtonMessage(
                        copyLinkButton,
                        '<i class="fa-solid fa-check"></i> Enlace copiado'
                    );
                }
            }
        );
    }


    // =====================================================
    // CÓDIGO QR
    // =====================================================

    if (showQrButton) {

        showQrButton.addEventListener(
            "click",
            function () {

                let qrContainer =
                    document.getElementById(
                        "qr-container"
                    );

                if (qrContainer) {

                    qrContainer.hidden =
                        !qrContainer.hidden;

                    return;
                }

                qrContainer =
                    document.createElement("div");

                qrContainer.id =
                    "qr-container";

                qrContainer.className =
                    "qr-container";

                const qrImage =
                    document.createElement("img");

                qrImage.src =
                    "https://api.qrserver.com/" +
                    "v1/create-qr-code/" +
                    "?size=220x220&data=" +
                    encodeURIComponent(pageUrl);

                qrImage.alt =
                    "Código QR de la eCard de Blanca Acevedo";

                const qrText =
                    document.createElement("p");

                qrText.textContent =
                    "Escanea este código para abrir la eCard.";

                qrContainer.appendChild(
                    qrImage
                );

                qrContainer.appendChild(
                    qrText
                );

                if (closeShareButton) {

                    closeShareButton.before(
                        qrContainer
                    );

                } else {

                    shareModal
                        .querySelector(
                            ".modal-content"
                        )
                        .appendChild(
                            qrContainer
                        );
                }
            }
        );
    }


    // =====================================================
// BOTONES PRINCIPALES DE CONTACTO
// =====================================================

if (callButton) {

    callButton.addEventListener(
        "click",
        function () {

            window.location.href =
                `tel:${agentPhoneCall}`;

        }
    );

} else {

    console.error(
        "No se encontró #call-button"
    );

}


if (agentWhatsappButton) {

    agentWhatsappButton.addEventListener(
        "click",
        function () {

            const message =
                "Hola Blanca, vi tu eCard y me gustaría recibir información sobre tus seguros y asesorías.";

            openWhatsapp(message);

        }
    );

} else {

    console.error(
        "No se encontró #whatsapp-button"
    );

}


if (contactEmailButton) {

    contactEmailButton.addEventListener(
        "click",
        function () {

            const subject =
                "Solicitud de información sobre seguros";

            const body =
                "Hola Blanca,\n\n" +
                "Vi tu eCard y me gustaría recibir información sobre tus seguros y asesorías.\n\n";

            const emailUrl =
                `mailto:${agentEmail}` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`;

            window.location.href =
                emailUrl;

        }
    );

} else {

    console.error(
        "No se encontró #email-button"
    );

}

    // =====================================================
    // CREAR TARJETAS DE PRODUCTOS
    // =====================================================
 
 function openProductDetail(product) {

    if (
        !productDetailModal ||
        !productDetailTitle ||
        !productDetailImage ||
        !productDetailDescription ||
        !productDetailBenefits
    ) {
        console.error(
            "Faltan elementos del modal de detalle."
        );

        return;
    }

    selectedDetailProduct = product;

    productDetailTitle.textContent =
        product.name;

    productDetailDescription.textContent =
        product.description;

    productDetailImage.src =
        product.image;

    productDetailImage.alt =
        product.name;

    productDetailImage.classList.remove(
        "fallback-image"
    );

    productDetailImage.onerror =
        function () {

            productDetailImage.onerror =
                null;

            productDetailImage.src =
                fallbackImage;

            productDetailImage.classList.add(
                "fallback-image"
            );
        };

    productDetailBenefits.innerHTML = "";

    product.benefits.forEach(
        function (benefit) {

            const listItem =
                document.createElement("li");

            listItem.textContent = benefit;

            productDetailBenefits.appendChild(
                listItem
            );
        }
    );

    closeModal(productsModal);

    openModal(productDetailModal);
}
 
    function createProductCard(product, selectable = false) {
    const card = document.createElement("article");

    card.className = "catalog-card";
    card.dataset.productId = product.id;

    card.innerHTML = `
        <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="
                this.onerror = null;
                this.src = '${fallbackImage}';
                this.classList.add('fallback-image');
            "
        >

        <div class="catalog-card-overlay">
            ${product.name}
        </div>
    `;

    if (selectable) {
        card.addEventListener("click", function () {
            document
                .querySelectorAll(
                    "#quote-products-container .catalog-card"
                )
                .forEach(function (item) {
                    item.classList.remove("selected");
                });

            card.classList.add("selected");

            selectedQuoteProduct = product;

            if (
                selectedQuoteSummary &&
                selectedQuoteName
            ) {
                selectedQuoteName.textContent =
                    product.name;

                selectedQuoteSummary
                    .classList
                    .remove("hidden");
            }

            if (confirmQuoteButton) {
                confirmQuoteButton
                    .classList
                    .remove("hidden");

                confirmQuoteButton.innerHTML = `
                    <i class="fa-brands fa-whatsapp"></i>
                    Cotizar ${product.name} por WhatsApp
                `;
            }
        });
    }
if (!selectable) {

    card.addEventListener(
        "click",
        function () {

            openProductDetail(product);

        }
    );

    card.setAttribute(
        "role",
        "button"
    );

    card.setAttribute(
        "tabindex",
        "0"
    );

    card.setAttribute(
        "aria-label",
        `Conocer más sobre ${product.name}`
    );

    card.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                openProductDetail(product);
            }
        }
    );
}
    return card;
}


    // =====================================================
    // MOSTRAR PRODUCTOS
    // =====================================================

    function renderProducts(productList) {

        if (!productsContainer) {
            return;
        }

        productsContainer.innerHTML = "";

        if (productList.length === 0) {

            productsContainer.innerHTML = `
                <p class="empty-catalog-message">
                    No se encontraron productos.
                </p>
            `;

            return;
        }

        productList.forEach(
            function (product) {

                const card =
                    createProductCard(product);

                productsContainer.appendChild(
                    card
                );
            }
        );
    }


    function renderQuoteProducts() {

        if (!quoteProductsContainer) {
            return;
        }

        quoteProductsContainer.innerHTML =
            "";

        products.forEach(
            function (product) {

                const card =
                    createProductCard(
                        product,
                        true
                    );

                quoteProductsContainer
                    .appendChild(card);
            }
        );
    }


    // =====================================================
    // MOSTRAR PROMOCIONES
    // =====================================================

    function renderPromotions() {
    if (!promotionsContainer) {
        console.error(
            "No se encontró #promotions-container"
        );

        return;
    }

    promotionsContainer.innerHTML = "";

    if (promotions.length === 0) {
        promotionsContainer.innerHTML = `
            <p class="empty-catalog-message">
                Por el momento no hay promociones disponibles.
            </p>
        `;

        return;
    }

    promotions.forEach(function (promotion) {
        const card =
            document.createElement("article");

        card.className = "promotion-card";

        const promotionImageHtml =
    promotion.image
        ? `
            <img
                src="${promotion.image}"
                alt="${promotion.title}"
                loading="lazy"
                onerror="
                    this.onerror = null;
                    this.src = '${fallbackImage}';
                    this.classList.add('fallback-image');
                "
            >
        `
        : `
            <div class="promotion-placeholder">
                <i class="fa-solid fa-tags"></i>
                <span>Próxima promoción</span>
            </div>
        `;

card.innerHTML = `
    ${promotionImageHtml}

    <div class="promotion-card-content">

        <h3>
            ${promotion.title}
        </h3>

        <p>
            ${promotion.description}
        </p>

        <span class="promotion-validity">
            ${promotion.validity}
        </span>

    </div>
`;

        promotionsContainer.appendChild(card);
    });
}

// =====================================================
// ABRIR PROMOCIONES
// =====================================================

if (promotionsButton && promotionsModal) {
    promotionsButton.addEventListener(
        "click",
        function () {
            renderPromotions();
            openModal(promotionsModal);
        }
    );
} else {
    console.error(
        "No se encontró el botón o modal de promociones."
    );
}


    // =====================================================
    // ABRIR CATÁLOGO DE PRODUCTOS
    // =====================================================

    if (
        productsButton &&
        productsModal
    ) {

        productsButton.addEventListener(
            "click",
            function () {

                if (productsSearch) {
                    productsSearch.value = "";
                }

                renderProducts(products);

                openModal(productsModal);
            }
        );
    }


    // =====================================================
    // BUSCADOR
    // =====================================================

    if (productsSearch) {

        productsSearch.addEventListener(
            "input",
            function () {

                const searchTerm =
                    productsSearch
                        .value
                        .toLowerCase()
                        .trim();

                const filteredProducts =
                    products.filter(
                        function (product) {

                            return product
                                .name
                                .toLowerCase()
                                .includes(
                                    searchTerm
                                );
                        }
                    );

                renderProducts(
                    filteredProducts
                );
            }
        );
    }


    // =====================================================
    // ABRIR COTIZACIÓN
    // =====================================================

   if (quoteButton && quoteModal) {

    quoteButton.addEventListener(
        "click",
        function () {

            selectedQuoteProduct = null;

            if (confirmQuoteButton) {

                confirmQuoteButton
                    .classList
                    .add("hidden");

            }

            if (selectedQuoteSummary) {

                selectedQuoteSummary
                    .classList
                    .add("hidden");

            }

            if (selectedQuoteName) {

                selectedQuoteName.textContent = "";

            }

            renderQuoteProducts();

            openModal(quoteModal);

        }
    );

}

    // =====================================================
    // CONFIRMAR COTIZACIÓN
    // =====================================================
if (confirmQuoteButton) {

    confirmQuoteButton.addEventListener(
        "click",
        function () {

            if (!selectedQuoteProduct) {
                return;
            }

            const message =
                `Hola Blanca, vi tu eCard y me interesa recibir ` +
                `una asesoría gratuita y sin compromiso para cotizar ` +
                `el producto "${selectedQuoteProduct.name}". ` +
                `¿Podrías brindarme más información, por favor?`;

            openWhatsapp(message);

        }
    );

}

    // =====================================================
    // AGENDAR ASESORÍA
    // =====================================================

    if (scheduleButton) {

        scheduleButton.addEventListener(
            "click",
            function () {

                const message =
                    "Hola Blanca, vi tu eCard y me gustaría agendar una asesoría gratuita y sin compromiso contigo.";

                openWhatsapp(message);
            }
        );
    }
if (productDetailWhatsapp) {

    productDetailWhatsapp.addEventListener(
        "click",
        function () {

            if (!selectedDetailProduct) {
                return;
            }

            const message =
                `Hola Blanca, vi tu eCard y me gustaría ` +
                `recibir una asesoría gratuita para conocer ` +
                `más sobre "${selectedDetailProduct.name}". ` +
                `¿Podrías orientarme, por favor?`;

            openWhatsapp(message);
        }
    );
}
});