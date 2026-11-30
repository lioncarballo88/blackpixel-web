/* =========================================================
   Black Pixel — Layout compartido (navbar, footer y modales)
   Se inyecta en todas las páginas nuevas de la estructura
   multi-página. Usa rutas absolutas (raíz = bin/).
   Cada página marca la sección activa con <body data-active="...">
   ========================================================= */
(function () {
    'use strict';

    var active = (document.body && document.body.getAttribute('data-active')) || '';

    function navItem(href, label, key) {
        var cls = active === key
            ? 'text-[#22D3EE] hover:text-white transition-colors'
            : 'hover:text-white transition-colors';
        var current = active === key ? ' aria-current="page"' : '';
        return '<a href="' + href + '"' + current + ' class="' + cls + '">' + label + '</a>';
    }

    var NAV_HTML =
        '<nav aria-label="Navegación principal" class="fixed top-0 left-0 w-full bg-zinc-900/80 backdrop-blur-md z-50 border-b border-zinc-800">' +
            '<div class="max-w-7xl mx-auto px-6 md:px-10 py-4 md:py-6 flex justify-between items-center">' +
                '<a href="/" aria-label="Ir a la página principal" class="flex items-center group">' +
                    '<div class="w-5 h-5 md:w-6 md:h-6 bg-black mr-2 md:mr-3 shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:bg-[#22D3EE] transition-colors duration-500"></div>' +
                    '<span class="font-black text-2xl md:text-3xl uppercase tracking-tighter text-white group-hover:text-cyan-500 transition-colors">Black Pixel.</span>' +
                '</a>' +
                '<div class="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-widest text-gray-400">' +
                    navItem('/#portafolio', 'Proyectos', 'proyectos') +
                    navItem('/#servicios', 'Servicios', 'servicios') +
                    navItem('/nosotros/', 'Nosotros', 'nosotros') +
                    navItem('/blog/', 'Blog', 'blog') +
                    navItem('/contacto/', 'Contacto', 'contacto') +
                '</div>' +
                '<button id="menuBtn" class="md:hidden flex flex-col gap-1.5 p-2" aria-label="Abrir menú" aria-controls="mobileMenu" aria-expanded="false" type="button">' +
                    '<span class="w-6 h-0.5 bg-white transition-all"></span>' +
                    '<span class="w-6 h-0.5 bg-white transition-all"></span>' +
                    '<span class="w-6 h-0.5 bg-white transition-all"></span>' +
                '</button>' +
            '</div>' +
            '<div id="mobileMenu" class="hidden md:hidden bg-zinc-900 border-t border-zinc-800 px-6 py-4 flex flex-col space-y-4 text-xs font-bold uppercase tracking-widest text-gray-400">' +
                navItem('/#portafolio', 'Proyectos', 'proyectos') +
                navItem('/#servicios', 'Servicios', 'servicios') +
                navItem('/nosotros/', 'Nosotros', 'nosotros') +
                navItem('/blog/', 'Blog', 'blog') +
                navItem('/contacto/', 'Contacto', 'contacto') +
            '</div>' +
        '</nav>';

    var FOOTER_HTML =
        '<footer class="px-6 md:px-10 py-10 md:py-12 border-t border-zinc-900 bg-zinc-950 text-white">' +
            '<div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">' +
                '<div class="mb-6 md:mb-0">' +
                    '<p>© 2026 Black Pixel. <span class="text-cyan-400 mx-2">|</span> Todos los derechos reservados.</p>' +
                '</div>' +
                '<div class="flex flex-wrap justify-center gap-4 md:gap-8 mb-6 md:mb-0">' +
                    '<a href="/privacidad/" class="hover:text-cyan-400 transition">Privacidad</a>' +
                    '<button onclick="openModal(\'modal-terminos\')" class="hover:text-cyan-400 transition">Términos</button>' +
                    '<button onclick="openModal(\'modal-licencias\')" class="hover:text-cyan-400 transition">Licencias</button>' +
                '</div>' +
                '<div class="flex space-x-6 mt-6 md:mt-0">' +
                    '<a href="https://www.instagram.com/lion_carballo/" target="_blank" rel="noopener noreferrer" class="text-white hover:text-cyan-400 transition">Instagram</a>' +
                    '<a href="https://wa.me/529842044965" target="_blank" rel="noopener noreferrer" class="text-white hover:text-cyan-400 transition">WhatsApp</a>' +
                '</div>' +
            '</div>' +
        '</footer>';

    var MODALS_HTML =
        '<div id="modal-privacidad" class="fixed inset-0 z-[110] hidden flex items-center justify-center p-6 bg-black/95 backdrop-blur-md transition-opacity duration-300">' +
            '<div class="bg-[#111] border border-zinc-800 p-8 md:p-12 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative shadow-2xl transform scale-95 opacity-0 transition-all duration-300">' +
                '<button onclick="closeModal(\'modal-privacidad\')" aria-label="Cerrar aviso de privacidad" class="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl font-light">✕</button>' +
                '<h2 class="text-2xl font-black text-white uppercase mb-6 text-cyan-400">Aviso de Privacidad</h2>' +
                '<div class="text-gray-400 text-sm space-y-4 leading-relaxed">' +
                    '<p>En <strong>Black Pixel.</strong>, la protección de tus datos es nuestra prioridad. La información recopilada a través de nuestros formularios se utilizará exclusivamente para:</p>' +
                    '<ul class="list-disc pl-5 space-y-2 text-gray-300">' +
                        '<li>Responder a tus solicitudes de cotización.</li>' +
                        '<li>Enviar información sobre servicios de marketing digital.</li>' +
                        '<li>Mejorar tu experiencia en nuestro sitio web.</li>' +
                    '</ul>' +
                    '<p>No compartimos tus datos con terceros sin tu consentimiento explícito. Al usar nuestro formulario de contacto, aceptas estos términos.</p>' +
                '</div>' +
            '</div>' +
        '</div>' +
        '<div id="modal-licencias" class="fixed inset-0 z-[110] hidden flex items-center justify-center p-6 bg-black/95 backdrop-blur-md transition-opacity duration-300">' +
            '<div class="bg-[#111] border border-zinc-800 p-8 md:p-12 max-w-2xl w-full relative shadow-2xl transform scale-95 opacity-0 transition-all duration-300">' +
                '<button onclick="closeModal(\'modal-licencias\')" aria-label="Cerrar licencias" class="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl font-light">✕</button>' +
                '<h2 class="text-2xl font-black text-white uppercase mb-6 text-cyan-400">Licencias y Recursos</h2>' +
                '<div class="text-gray-400 text-sm space-y-4 leading-relaxed">' +
                    '<p><strong>Diseño & Código:</strong> Propiedad intelectual de Black Pixel. © 2026.</p>' +
                    '<p><strong>Imágenes:</strong> Utilizadas bajo licencia de Unsplash / Pexels con fines demostrativos de portafolio.</p>' +
                    '<p><strong>Tecnología:</strong> Tailwind CSS, AOS Library, Google Fonts (Licencia Open Font).</p>' +
                '</div>' +
            '</div>' +
        '</div>' +
        '<div id="modal-terminos" class="fixed inset-0 z-[110] hidden flex items-center justify-center p-6 bg-black/95 backdrop-blur-md transition-opacity duration-300">' +
            '<div class="bg-[#111] border border-zinc-800 p-8 md:p-12 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative shadow-2xl transform scale-95 opacity-0 transition-all duration-300">' +
                '<button onclick="closeModal(\'modal-terminos\')" aria-label="Cerrar términos y condiciones" class="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl font-light">✕</button>' +
                '<h2 class="text-2xl font-black text-white uppercase mb-6 text-cyan-400">Términos y Condiciones</h2>' +
                '<div class="text-gray-400 text-sm space-y-4 leading-relaxed">' +
                    '<p>Bienvenido a Black Pixel. Al acceder y utilizar nuestro sitio web y servicios, aceptas los siguientes términos y condiciones. Por favor, léelos detenidamente.</p>' +
                    '<h3>1. Uso del Sitio Web</h3>' +
                    '<p>El contenido de este sitio web es solo para información general y uso personal. Nos reservamos el derecho de modificar o retirar cualquier contenido sin previo aviso.</p>' +
                    '<h3>2. Propiedad Intelectual</h3>' +
                    '<p>Todo el contenido (diseños, textos, gráficos, logotipos) es propiedad de Black Pixel o de sus respectivos dueños, y está protegido por las leyes de propiedad intelectual. No se permite la reproducción sin autorización.</p>' +
                    '<h3>3. Servicios Ofrecidos</h3>' +
                    '<p>Los detalles de nuestros servicios, incluyendo diseño web, desarrollo de aplicaciones y marketing digital, se describen en este sitio. Cualquier contratación estará sujeta a un acuerdo formal y personalizado.</p>' +
                    '<h3>4. Privacidad de Datos</h3>' +
                    '<p>La recopilación y uso de tus datos personales se rige por nuestro Aviso de Privacidad, disponible en este mismo sitio web. Al usar nuestros formularios, aceptas nuestra política de privacidad.</p>' +
                    '<h3>5. Limitación de Responsabilidad</h3>' +
                    '<p>Black Pixel no se hace responsable por daños o pérdidas que resulten del uso o la incapacidad de usar nuestro sitio web o servicios. Hacemos nuestro mejor esfuerzo por mantener la información precisa, pero no garantizamos su exactitud total.</p>' +
                    '<h3>6. Enlaces a Terceros</h3>' +
                    '<p>Nuestro sitio puede contener enlaces a sitios web de terceros. No somos responsables por el contenido o las prácticas de privacidad de estos sitios.</p>' +
                    '<h3>7. Modificaciones a los Términos</h3>' +
                    '<p>Nos reservamos el derecho de actualizar estos Términos y Condiciones en cualquier momento. La versión más reciente será siempre la que esté publicada en esta página.</p>' +
                    '<h3>8. Contacto</h3>' +
                    '<p>Para cualquier pregunta sobre estos términos, por favor contáctanos a través de nuestro formulario o al WhatsApp +52 984 204 4965.</p>' +
                    '<p class="mt-8 text-xs text-gray-500">Última actualización: 27 de Marzo de 2026</p>' +
                '</div>' +
            '</div>' +
        '</div>';

    function inject(id, html) {
        var el = document.getElementById(id);
        if (el) el.innerHTML = html;
    }

    inject('site-nav', NAV_HTML);
    inject('site-footer', FOOTER_HTML);
    inject('site-modals', MODALS_HTML);

    // --- Menú móvil ---------------------------------------------------------
    var menuBtn = document.getElementById('menuBtn');
    var mobileMenu = document.getElementById('mobileMenu');

    window.closeMobileMenu = function () {
        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
        }
        if (menuBtn) {
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Abrir menú');
        }
    };

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function () {
            var open = mobileMenu.classList.toggle('hidden');
            // toggle devuelve true si ahora está oculto
            var expanded = !mobileMenu.classList.contains('hidden');
            menuBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            menuBtn.setAttribute('aria-label', expanded ? 'Cerrar menú' : 'Abrir menú');
        });
    }

    // --- Modales ------------------------------------------------------------
    window.openModal = function (id) {
        var modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(function () {
            var inner = modal.firstElementChild;
            if (inner) {
                inner.classList.remove('scale-95', 'opacity-0');
                inner.classList.add('scale-100', 'opacity-100');
            }
        });
    };

    window.closeModal = function (id) {
        var modal = document.getElementById(id);
        if (!modal) return;
        var inner = modal.firstElementChild;
        if (inner) {
            inner.classList.add('scale-95', 'opacity-0');
            inner.classList.remove('scale-100', 'opacity-100');
        }
        setTimeout(function () {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        }, 200);
    };

    document.addEventListener('click', function (e) {
        if (e.target && e.target.classList && e.target.classList.contains('modal-overlay')) {
            closeModal(e.target.id);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.fixed.inset-0:not(.hidden)').forEach(function (m) {
                closeModal(m.id);
            });
        }
    });

    // --- AOS -----------------------------------------------------------------
    if (window.AOS) {
        AOS.init({
            duration: 700,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80
        });
    }

    // --- Formulario de contacto (Netlify Forms + respaldo WhatsApp) ---------
    var form = document.getElementById('contactForm');
    if (form) {
        var submitBtn = document.getElementById('submitBtn');
        var formStatus = document.getElementById('formStatus');
        var formWhatsApp = document.getElementById('formWhatsApp');
        var WHATSAPP_NUMBER = '529842044965';

        function setFormStatus(message, type) {
            if (!formStatus) return;
            formStatus.classList.remove('hidden', 'text-green-600', 'text-red-600');
            formStatus.textContent = message;
            if (!message) {
                formStatus.classList.add('hidden');
                return;
            }
            formStatus.classList.add(type === 'ok' ? 'text-green-600' : 'text-red-600');
        }

        var btnTextOriginal = submitBtn ? submitBtn.textContent.trim() : '';
        var sending = false;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (sending) return;

            var nombre = document.getElementById('nombre');
            var email = document.getElementById('email');
            var mensaje = document.getElementById('mensaje');
            var honeypot = document.getElementById('website');
            var consent = document.getElementById('privacidad');

            var nombreVal = nombre ? nombre.value.trim() : '';
            var emailVal = email ? email.value.trim() : '';
            var mensajeVal = mensaje ? mensaje.value.trim() : '';

            if (honeypot && honeypot.value.trim() !== '') {
                form.reset();
                setFormStatus('¡Gracias! Tu mensaje fue recibido.', 'ok');
                return;
            }
            if (!nombreVal || !emailVal || !mensajeVal) {
                setFormStatus('Completa tu nombre, email y mensaje.', 'error');
                return;
            }
            if (consent && !consent.checked) {
                setFormStatus('Acepta el aviso de privacidad para enviar tu mensaje.', 'error');
                consent.focus();
                return;
            }

            sending = true;
            if (submitBtn) {
                submitBtn.textContent = 'ENVIANDO...';
                submitBtn.disabled = true;
                submitBtn.setAttribute('aria-busy', 'true');
                submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
            }
            setFormStatus('', 'idle');
            if (formWhatsApp) formWhatsApp.classList.add('hidden');

            var payload = new URLSearchParams({
                'form-name': 'contacto',
                'bot-field': honeypot ? honeypot.value.trim() : '',
                nombre: nombreVal,
                email: emailVal,
                mensaje: mensajeVal,
                privacidad: consent && consent.checked ? 'aceptado' : 'no'
            });

            Promise.race([
                fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: payload.toString()
                }).then(function (response) {
                    if (!response.ok) throw new Error('Respuesta ' + response.status);
                    return response;
                }),
                new Promise(function (resolve, reject) {
                    setTimeout(function () { reject(new Error('Tiempo de espera agotado.')); }, 12000);
                })
            ]).then(function () {
                if (window.fbq) {
                    fbq('track', 'Lead', {
                        content_name: 'Formulario de contacto',
                        content_category: 'Sitio web'
                    });
                }
                form.reset();
                if (submitBtn) {
                    submitBtn.textContent = '¡MENSAJE ENVIADO!';
                    submitBtn.classList.replace('bg-black', 'bg-green-500');
                }
                setFormStatus('Mensaje enviado. Te contactamos en menos de 24 horas.', 'ok');
                setTimeout(function () {
                    if (submitBtn) {
                        submitBtn.textContent = btnTextOriginal;
                        submitBtn.classList.replace('bg-green-500', 'bg-black');
                        submitBtn.disabled = false;
                        submitBtn.removeAttribute('aria-busy');
                        submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
                    }
                }, 4000);
            }).catch(function (error) {
                console.error('Error enviando mensaje:', error);
                if (submitBtn) {
                    submitBtn.textContent = btnTextOriginal;
                    submitBtn.disabled = false;
                    submitBtn.removeAttribute('aria-busy');
                    submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
                }
                setFormStatus('No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos directo:', 'error');
                if (formWhatsApp) {
                    var texto = 'Hola Black Pixel, soy ' + nombreVal + '. Mi email es ' + emailVal + '. Mensaje: ' + mensajeVal;
                    formWhatsApp.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(texto);
                    formWhatsApp.classList.remove('hidden');
                }
            }).then(function () {
                sending = false;
            });
        });
    }
})();
