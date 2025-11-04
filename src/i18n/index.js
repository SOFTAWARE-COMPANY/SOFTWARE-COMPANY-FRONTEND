import { ref, computed } from 'vue';

const locale = ref(localStorage.getItem('locale') || 'en');

const messages = {
    en: {
        nav: {
            home: 'Home',
            products: 'Products',
            about: 'About Us',
            contact: 'Contact',
            login: 'Login',
            register: 'Register',
            logout: 'Logout',
            dashboard: 'Dashboard',
            profile: 'Profile',
        },
        home: {
            hero_title: 'Custom Software Development',
            hero_subtitle: 'We create innovative solutions for your business',
            hero_cta: 'Get Started',
            features_title: 'Our Services',
            feature1_title: 'Custom Software',
            feature1_desc: 'Tailored solutions for your specific needs',
            feature2_title: 'Web Development',
            feature2_desc: 'Modern, responsive websites and applications',
            feature3_title: 'Consulting',
            feature3_desc: 'Expert guidance for your digital transformation',
            cta_title: 'Ready to transform your business?',
            cta_subtitle:
                'Join hundreds of companies that trust us with their software development needs.',
            cta_button: 'Get Started Today',
            testimonials_title: 'What Our Clients Say',
            customer: 'Customer',
            testimonial1:
                'Since implementing "DataFlow" asset management software, we have halved the time spent on month-end close. The system fully automated data reconciliation, a process that used to require three days of intense manual work. The accuracy of the reports is impeccable, allowing us to make faster, more informed financial decisions. It’s not just software; it’s a productivity accelerator that had a return on investment within the first six months.',
            testimonial2:
                'We had tried several CRM platforms before, but always ended up frustrated by the complexity and steep learning curve. "SimpleConnect" software changed that. The interface is so clean and intuitive that my team was able to start using it fully in less than an hour, without extensive training. We finally have a 360-degree view of our customers without struggling with technology. Its user-centric design is the key to our current success.',
            testimonial3:
                'For a small business like ours, software functionality is important, but support is crucial. We chose "RouteMaster" for route optimization, and while the product is excellent, their support team is what has kept us loyal. When we had a critical issue during a midnight update, they responded and resolved it in 15 minutes. That immediate, personalized response gives us peace of mind that we will never be alone operating our business. It’s a partner, not just a vendor.',
            footer_description: 'Creating innovative software solutions for modern businesses.',
            footer_links: 'Quick Links',
            footer_contact: 'Contact',
            footer_location: 'Cochabamba, Bolivia',
            footer_email: 'tusmeysito@gmail.com',
            footer_rights: 'All rights reserved.',
        },
        products: {
            title: 'Our Products',
            view_details: 'View Details',
            no_products: 'No products available',
            features: 'Features',
            technologies: 'Technologies',
            price: 'Price',
            request_demo: 'Request Demo',
            login_message: 'Access Required',
            login_prompt:
                'Please login or register to view our complete catalog of products and services.',
        },
        auth: {
            login_title: 'Login to Your Account',
            register_title: 'Create Your Account',
            email: 'Email',
            password: 'Password',
            confirm_password: 'Confirm Password',
            full_name: 'Full Name',
            identity_card: 'Identity Card',
            country: 'Country',
            city: 'City',
            company: 'Company (Optional)',
            login_button: 'Login',
            register_button: 'Register',
            no_account: "Don't have an account?",
            have_account: 'Already have an account?',
            register_link: 'Register here',
            login_link: 'Login here',
        },
        admin: {
            dashboard: 'Dashboard',
            users: 'Users',
            products: 'Products',
            create_user: 'Create Admin User',
            create_product: 'Create Product',
            total_users: 'Total Users',
            total_clients: 'Clients',
            total_products: 'Products',
            active_products: 'Active Products',
            user_management: 'User Management',
            product_management: 'Product Management',
            name: 'Name',
            email: 'Email',
            type: 'Type',
            status: 'Status',
            actions: 'Actions',
            edit: 'Edit',
            delete: 'Delete',
            save: 'Save',
            cancel: 'Cancel',
            client: 'Client',
            user: 'User',
            active: 'Active',
            inactive: 'Inactive',
        },
        common: {
            loading: 'Loading...',
            save: 'Save',
            cancel: 'Cancel',
            delete: 'Delete',
            edit: 'Edit',
            search: 'Search',
            filter: 'Filter',
            back: 'Back',
            next: 'Next',
            previous: 'Previous',
            confirm: 'Confirm',
            success: 'Success',
            error: 'Error',
        },
    },
    es: {
        nav: {
            home: 'Inicio',
            products: 'Productos',
            about: 'Nosotros',
            contact: 'Contacto',
            login: 'Iniciar Sesión',
            register: 'Registrarse',
            logout: 'Cerrar Sesión',
            dashboard: 'Panel',
            profile: 'Perfil',
        },
        home: {
            hero_title: 'Desarrollo de Software a Medida',
            hero_subtitle: 'Creamos soluciones innovadoras para tu negocio',
            hero_cta: 'Comenzar',
            features_title: 'Nuestros Servicios',
            feature1_title: 'Software Personalizado',
            feature1_desc: 'Soluciones adaptadas a tus necesidades específicas',
            feature2_title: 'Desarrollo Web',
            feature2_desc: 'Sitios web y aplicaciones modernas y responsivas',
            feature3_title: 'Consultoría',
            feature3_desc: 'Guía experta para tu transformación digital',
            cta_title: '¿Listo para transformar tu negocio?',
            cta_subtitle:
                'Únete a cientos de empresas que confían en nosotros para sus necesidades de desarrollo de software.',
            cta_button: 'Comienza Hoy',
            testimonials_title: 'Lo que dicen nuestros clientes',
            customer: 'Cliente',
            testimonial1:
                'Desde que implementamos el software de gestión de activos de "DataFlow", hemos reducido a la mitad el tiempo que dedicamos al cierre mensual. El sistema automatizó completamente la conciliación de datos, un proceso que solía requerir tres días de trabajo manual intenso. La precisión de los informes es impecable, permitiéndonos tomar decisiones financieras más rápidas y fundamentadas. No es solo un software; es un acelerador de productividad que tuvo un retorno de inversión en los primeros seis meses.',
            testimonial2:
                'Habíamos probado varias plataformas CRM antes, pero siempre terminábamos frustrados por la complejidad y la curva de aprendizaje empinada. El software "SimpleConnect" cambió eso. La interfaz es tan limpia e intuitiva que mi equipo pudo empezar a usarlo plenamente en menos de una hora, sin necesidad de extensas capacitaciones. Finalmente tenemos una vista de 360 grados de nuestros clientes sin luchar contra la tecnología. Su diseño centrado en el usuario es la clave de nuestro éxito actual.',
            testimonial3:
                'Para una pequeña empresa como la nuestra, la funcionalidad del software es importante, pero el soporte es crucial. Elegimos "RouteMaster" para la optimización de rutas, y aunque el producto es excelente, su equipo de soporte es lo que nos ha fidelizado. Cuando tuvimos un problema crítico durante una actualización a medianoche, respondieron y lo resolvieron en 15 minutos. Esa respuesta inmediata y personalizada nos da la tranquilidad de que nunca estaremos solos operando nuestro negocio. Es un socio, no solo un proveedor.',
            footer_description:
                'Creando soluciones de software innovadoras para empresas modernas.',
            footer_links: 'Enlaces Rápidos',
            footer_contact: 'Contacto',
            footer_location: 'Cochabamba, Bolivia',
            footer_email: 'tusmeysito@gmail.com',
            footer_rights: 'Todos los derechos reservados.',
        },
        products: {
            title: 'Nuestros Productos',
            view_details: 'Ver Detalles',
            no_products: 'No hay productos disponibles',
            features: 'Características',
            technologies: 'Tecnologías',
            price: 'Precio',
            request_demo: 'Solicitar Demo',
            login_message: 'Acceso Requerido',
            login_prompt:
                'Por favor, inicia sesión o regístrate para ver nuestro catálogo completo de productos y servicios.',
        },
        auth: {
            login_title: 'Iniciar Sesión',
            register_title: 'Crear Cuenta',
            email: 'Correo Electrónico',
            password: 'Contraseña',
            confirm_password: 'Confirmar Contraseña',
            full_name: 'Nombre Completo',
            identity_card: 'Carnet de Identidad',
            country: 'País',
            city: 'Ciudad',
            company: 'Empresa (Opcional)',
            login_button: 'Iniciar Sesión',
            register_button: 'Registrarse',
            no_account: '¿No tienes cuenta?',
            have_account: '¿Ya tienes cuenta?',
            register_link: 'Regístrate aquí',
            login_link: 'Inicia sesión aquí',
        },
        admin: {
            dashboard: 'Panel de Control',
            users: 'Usuarios',
            products: 'Productos',
            create_user: 'Crear Usuario Admin',
            create_product: 'Crear Producto',
            total_users: 'Total Usuarios',
            total_clients: 'Clientes',
            total_products: 'Productos',
            active_products: 'Productos Activos',
            user_management: 'Gestión de Usuarios',
            product_management: 'Gestión de Productos',
            name: 'Nombre',
            email: 'Correo',
            type: 'Tipo',
            status: 'Estado',
            actions: 'Acciones',
            edit: 'Editar',
            delete: 'Eliminar',
            save: 'Guardar',
            cancel: 'Cancelar',
            client: 'Cliente',
            user: 'Usuario',
            active: 'Activo',
            inactive: 'Inactivo',
        },
        common: {
            loading: 'Cargando...',
            save: 'Guardar',
            cancel: 'Cancelar',
            delete: 'Eliminar',
            edit: 'Editar',
            search: 'Buscar',
            filter: 'Filtrar',
            back: 'Atrás',
            next: 'Siguiente',
            previous: 'Anterior',
            confirm: 'Confirmar',
            success: 'Éxito',
            error: 'Error',
        },
    },
};

export function useI18n() {
    const t = key => {
        const keys = key.split('.');
        let value = messages[locale.value];

        for (const k of keys) {
            value = value?.[k];
        }

        return value || key;
    };

    const setLocale = newLocale => {
        locale.value = newLocale;
        localStorage.setItem('locale', newLocale);
    };

    return {
        locale: computed(() => locale.value),
        t,
        setLocale,
    };
}
