        function switchTab(tabName) {
            // Ocultar todos los tabs
            const tabs = document.querySelectorAll('.tab-content');
            tabs.forEach(tab => tab.classList.remove('active'));

            // Mostrar el tab seleccionado
            document.getElementById(tabName).classList.add('active');

            // Actualizar botones de navegación
            const navBtns = document.querySelectorAll('.nav-btn');
            navBtns.forEach(btn => {
                if (btn.dataset.tab === tabName) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            // Cerrar menú móvil si está abierto
            document.getElementById('mobileMenu').classList.remove('active');

            // Scroll al inicio
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function toggleMenu() {
            const menu = document.getElementById('mobileMenu');
            menu.classList.toggle('active');
        }

        // Actualizar botones del menú móvil cuando se cambia de tab
        const mobileMenuBtns = document.querySelectorAll('.mobile-menu button');
        mobileMenuBtns.forEach((btn, index) => {
            btn.addEventListener('click', function() {
                mobileMenuBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });