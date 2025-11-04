<script setup>
import { RouterLink } from 'vue-router';
import { computed, onMounted } from 'vue';
import Navbar from '@/components/Navbar.vue';
import { useI18n } from '@/i18n';

const { t } = useI18n();

const features = computed(() => [
    {
        icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
        title: t('home.feature1_title'),
        description: t('home.feature1_desc'),
    },
    {
        icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
        title: t('home.feature2_title'),
        description: t('home.feature2_desc'),
    },
    {
        icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
        title: t('home.feature3_title'),
        description: t('home.feature3_desc'),
    },
]);

onMounted(() => {
    // Initialize intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
});
</script>

<template>
    <div
        class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800"
    >
        <Navbar />

        <!-- Hero Section -->
        <section
            class="relative flex items-center min-h-screen overflow-hidden text-white bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-800 dark:via-purple-800 dark:to-pink-700"
        >
            <!-- Advanced animated background -->
            <div class="absolute inset-0 overflow-hidden">
                <!-- Dynamic gradient mesh -->
                <div
                    class="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-500/20 animate-gradient-mesh"
                ></div>

                <!-- Floating orbs with glow effect -->
                <div class="orb orb-1"></div>
                <div class="orb orb-2"></div>
                <div class="orb orb-3"></div>

                <!-- Animated particles with trails -->
                <div class="particles-container">
                    <div v-for="i in 50" :key="i" class="particle-trail"></div>
                </div>

                <!-- Geometric shapes -->
                <div class="geometric-shape shape-1"></div>
                <div class="geometric-shape shape-2"></div>
                <div class="geometric-shape shape-3"></div>

                <!-- Light rays effect -->
                <div class="light-rays"></div>
            </div>

            <div class="relative z-10 w-full px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8 md:py-32">
                <div class="text-center">
                    <h1
                        class="mb-6 text-4xl font-bold tracking-tight md:text-6xl animate-fade-in-down"
                    >
                        <span
                            class="block text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-200"
                        >
                            {{ t('home.hero_title') }}
                        </span>
                    </h1>
                    <p
                        class="max-w-3xl mx-auto mb-10 text-xl text-indigo-100 md:text-2xl animate-fade-in-up"
                    >
                        {{ t('home.hero_subtitle') }}
                    </p>
                    <div
                        class="flex flex-col justify-center gap-4 sm:flex-row animate-fade-in-up animation-delay-300"
                    >
                        <RouterLink
                            to="/products"
                            class="relative flex items-center justify-center px-8 py-4 overflow-hidden font-bold text-white transition-all duration-500 transform border shadow-lg group bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 hover:shadow-xl hover:-translate-y-1 border-white/20"
                        >
                            <span class="relative z-10">{{ t('home.hero_cta') }}</span>
                            <div
                                class="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 group-hover:opacity-100"
                            ></div>
                            <div
                                class="absolute transition-opacity duration-500 opacity-0 -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl group-hover:opacity-30 blur-lg"
                            ></div>
                            <svg
                                class="relative z-10 w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                ></path>
                            </svg>
                        </RouterLink>
                        <RouterLink
                            to="/about"
                            class="relative flex items-center justify-center px-8 py-4 overflow-hidden font-bold text-white transition-all duration-500 bg-transparent border-2 group border-white/30 rounded-xl hover:bg-white/10 backdrop-blur-sm"
                        >
                            <span class="relative z-10">{{ t('nav.about') }}</span>
                            <div
                                class="absolute inset-0 transition-opacity duration-500 opacity-0 bg-white/5 group-hover:opacity-100"
                            ></div>
                            <svg
                                class="relative z-10 w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                ></path>
                            </svg>
                        </RouterLink>
                    </div>
                </div>
            </div>

            <!-- Advanced animated wave -->
            <div class="absolute bottom-0 left-0 right-0">
                <svg
                    class="wave-animation"
                    viewBox="0 0 1440 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                        class="fill-white dark:fill-gray-900"
                    />
                </svg>
                <div
                    class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-900 to-transparent"
                ></div>
            </div>
        </section>

        <!-- Features Section -->
        <section class="relative py-20 overflow-hidden bg-white dark:bg-gray-900">
            <!-- Animated gradient background -->
            <div
                class="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 dark:from-indigo-900/20 dark:via-gray-900 dark:to-purple-900/20 animate-gradient-x"
            ></div>

            <!-- Advanced floating elements -->
            <div
                class="absolute w-32 h-32 rounded-full top-10 left-10 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 dark:from-indigo-800/30 dark:to-purple-800/30 blur-2xl animate-float"
            ></div>
            <div
                class="absolute w-40 h-40 rounded-full bottom-20 right-10 bg-gradient-to-br from-purple-200/30 to-pink-200/30 dark:from-purple-800/30 dark:to-pink-800/30 blur-2xl animate-float animation-delay-2000"
            ></div>
            <div
                class="absolute w-24 h-24 rounded-full top-1/3 right-1/4 bg-gradient-to-br from-pink-200/30 to-indigo-200/30 dark:from-pink-800/30 dark:to-indigo-800/30 blur-2xl animate-float animation-delay-4000"
            ></div>

            <!-- Grid pattern overlay -->
            <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>

            <div class="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div
                    class="mb-16 text-center transition-all duration-700 translate-y-10 opacity-0 animate-on-scroll"
                >
                    <h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
                        {{ t('home.features_title') }}
                    </h2>
                    <div
                        class="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse"
                    ></div>
                </div>

                <div class="grid gap-10 md:grid-cols-3">
                    <div
                        v-for="(feature, index) in features"
                        :key="index"
                        class="relative p-8 overflow-hidden transition-all duration-500 duration-700 transform translate-y-10 border shadow-lg opacity-0 group bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 rounded-2xl hover:shadow-2xl hover:-translate-y-2 border-gray-100/50 dark:border-gray-700/50 backdrop-blur-sm animate-on-scroll"
                        :style="`transition-delay: ${index * 100}ms`"
                    >
                        <!-- Animated background decoration -->
                        <div
                            class="absolute top-0 right-0 w-40 h-40 -mt-20 -mr-20 rounded-full bg-gradient-to-br from-indigo-100/30 to-purple-100/30 dark:from-indigo-900/30 dark:to-purple-900/30 opacity-70 animate-pulse"
                        ></div>

                        <!-- Animated border -->
                        <div
                            class="absolute inset-0 transition-all duration-500 border-2 border-transparent rounded-2xl group-hover:border-indigo-300/50 dark:group-hover:border-indigo-600/50"
                        ></div>

                        <!-- Glow effect -->
                        <div
                            class="absolute transition-opacity duration-500 opacity-0 -inset-1 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl group-hover:opacity-100 blur-xl"
                        ></div>

                        <div class="relative z-10">
                            <div
                                class="flex items-center justify-center w-16 h-16 mb-6 transition-all duration-300 shadow-lg bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:shadow-indigo-500/30 animate-bounce-slow"
                            >
                                <svg
                                    class="w-8 h-8 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        :d="feature.icon"
                                    />
                                </svg>
                            </div>
                            <h3
                                class="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                            >
                                {{ feature.title }}
                            </h3>
                            <p class="mb-6 text-gray-600 dark:text-gray-400">
                                {{ feature.description }}
                            </p>
                            <div
                                class="inline-flex items-center font-medium text-indigo-600 transition-colors duration-300 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300"
                            >
                                {{ t('home.learn_more') }}
                                <svg
                                    class="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M9 5l7 7-7 7"
                                    ></path>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section
            class="relative py-20 overflow-hidden text-white bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-indigo-700 dark:to-purple-800"
        >
            <!-- Advanced animated background -->
            <div class="absolute inset-0 overflow-hidden">
                <!-- Dynamic gradient flow -->
                <div
                    class="absolute inset-0 transform -skew-y-12 bg-gradient-to-br from-transparent via-white/10 to-transparent -translate-y-3/4 animate-gradient-flow"
                ></div>

                <!-- Floating particles with glow -->
                <div class="particles-container particles-light">
                    <div v-for="i in 30" :key="i" class="particle-glow"></div>
                </div>

                <!-- Geometric pattern -->
                <div class="absolute inset-0 opacity-10">
                    <div
                        class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48cGF0aCBkPSJNMCAwaDYwdjYwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTMwIDBMMCAzM3YyN2gzMFYwem0wIDYwTDAgMzBoNjB2MzBIMzB6IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjEiLz48L3N2Zz4=')]"
                    ></div>
                </div>
            </div>

            <div class="relative z-10 max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8">
                <h2
                    class="mb-6 text-3xl font-bold tracking-tight transition-all duration-700 translate-y-10 opacity-0 md:text-4xl animate-on-scroll"
                >
                    {{ t('home.cta_title') }}
                </h2>
                <p
                    class="max-w-2xl mx-auto mb-10 text-xl text-indigo-100 transition-all duration-700 translate-y-10 opacity-0 animate-on-scroll"
                    style="transition-delay: 200ms"
                >
                    {{ t('home.cta_subtitle') }}
                </p>
                <div
                    class="flex flex-col justify-center gap-4 transition-all duration-700 translate-y-10 opacity-0 sm:flex-row animate-on-scroll"
                    style="transition-delay: 400ms"
                >
                    <RouterLink
                        to="/register"
                        class="relative flex items-center justify-center px-8 py-4 overflow-hidden font-bold text-white transition-all duration-500 transform border shadow-lg group bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 hover:shadow-xl hover:-translate-y-1 border-white/20"
                    >
                        <span class="relative z-10">{{ t('home.cta_button') }}</span>
                        <div
                            class="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 group-hover:opacity-100"
                        ></div>
                        <div
                            class="absolute transition-opacity duration-500 opacity-0 -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl group-hover:opacity-30 blur-lg"
                        ></div>
                        <svg
                            class="relative z-10 w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            ></path>
                        </svg>
                    </RouterLink>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section class="relative py-20 overflow-hidden bg-white dark:bg-gray-900">
            <!-- Animated gradient background -->
            <div
                class="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-white to-indigo-50/50 dark:from-purple-900/20 dark:via-gray-900 dark:to-indigo-900/20 animate-gradient-y"
            ></div>

            <!-- Advanced floating elements -->
            <div
                class="absolute w-32 h-32 rounded-full top-20 right-20 bg-gradient-to-br from-purple-200/30 to-indigo-200/30 dark:from-purple-800/30 dark:to-indigo-800/30 blur-2xl animate-float animation-delay-1000"
            ></div>
            <div
                class="absolute w-24 h-24 rounded-full bottom-10 left-20 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 dark:from-indigo-800/30 dark:to-purple-800/30 blur-2xl animate-float animation-delay-3000"
            ></div>

            <!-- Grid pattern overlay -->
            <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>

            <div class="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div
                    class="mb-16 text-center transition-all duration-700 translate-y-10 opacity-0 animate-on-scroll"
                >
                    <h2 class="mb-4 text-3xl font-bold text-gray-900 md:text-4xl dark:text-white">
                        {{ t('home.testimonials_title') }}
                    </h2>
                    <div
                        class="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 animate-pulse"
                    ></div>
                </div>

                <div class="grid gap-8 md:grid-cols-3">
                    <div
                        class="relative p-8 overflow-hidden transition-all duration-300 duration-700 transform translate-y-10 border shadow-md opacity-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 rounded-2xl hover:shadow-xl border-gray-100/50 dark:border-gray-700/50 hover:-translate-y-1 backdrop-blur-sm animate-on-scroll"
                        style="transition-delay: 100ms"
                    >
                        <!-- Quote mark decoration -->
                        <div
                            class="absolute text-6xl text-purple-200 opacity-50 top-4 right-4 dark:text-purple-800 animate-pulse"
                        >
                            "
                        </div>

                        <!-- Animated border -->
                        <div
                            class="absolute inset-0 transition-all duration-500 border-2 border-transparent rounded-2xl hover:border-purple-300/50 dark:hover:border-purple-600/50"
                        ></div>

                        <!-- Glow effect -->
                        <div
                            class="absolute transition-opacity duration-500 opacity-0 -inset-1 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-2xl hover:opacity-100 blur-xl"
                        ></div>

                        <div class="relative z-10">
                            <div class="flex items-center mb-4">
                                <div
                                    class="flex items-center justify-center w-12 h-12 mr-4 rounded-full shadow-md bg-gradient-to-br from-purple-400 to-indigo-500 animate-pulse"
                                >
                                    <span class="font-bold text-white">JD</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900 dark:text-white">
                                        Ricardo G., Gerente Financiero
                                    </h4>
                                    <p class="text-sm text-gray-600 dark:text-gray-400">
                                        {{ t('home.customer') }}
                                    </p>
                                </div>
                            </div>
                            <p class="mb-4 italic text-gray-700 dark:text-gray-300">
                                "{{ t('home.testimonial1') }}"
                            </p>
                            <div class="flex text-yellow-400">
                                <svg
                                    v-for="i in 5"
                                    :key="i"
                                    class="w-5 h-5 fill-current animate-pulse"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div
                        class="relative p-8 overflow-hidden transition-all duration-300 duration-700 transform translate-y-10 border shadow-md opacity-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 rounded-2xl hover:shadow-xl border-gray-100/50 dark:border-gray-700/50 hover:-translate-y-1 backdrop-blur-sm animate-on-scroll"
                        style="transition-delay: 200ms"
                    >
                        <!-- Quote mark decoration -->
                        <div
                            class="absolute text-6xl text-purple-200 opacity-50 top-4 right-4 dark:text-purple-800 animate-pulse animation-delay-500"
                        >
                            "
                        </div>

                        <!-- Animated border -->
                        <div
                            class="absolute inset-0 transition-all duration-500 border-2 border-transparent rounded-2xl hover:border-purple-300/50 dark:hover:border-purple-600/50"
                        ></div>

                        <!-- Glow effect -->
                        <div
                            class="absolute transition-opacity duration-500 opacity-0 -inset-1 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-2xl hover:opacity-100 blur-xl"
                        ></div>

                        <div class="relative z-10">
                            <div class="flex items-center mb-4">
                                <div
                                    class="flex items-center justify-center w-12 h-12 mr-4 rounded-full shadow-md bg-gradient-to-br from-purple-400 to-indigo-500 animate-pulse animation-delay-700"
                                >
                                    <span class="font-bold text-white">AS</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900 dark:text-white">
                                        Anna Smith
                                    </h4>
                                    <p class="text-sm text-gray-600 dark:text-gray-400">
                                        {{ t('home.customer') }}
                                    </p>
                                </div>
                            </div>
                            <p class="mb-4 italic text-gray-700 dark:text-gray-300">
                                "{{ t('home.testimonial2') }}"
                            </p>
                            <div class="flex text-yellow-400">
                                <svg
                                    v-for="i in 5"
                                    :key="i"
                                    class="w-5 h-5 fill-current animate-pulse animation-delay-200"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div
                        class="relative p-8 overflow-hidden transition-all duration-300 duration-700 transform translate-y-10 border shadow-md opacity-0 bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 rounded-2xl hover:shadow-xl border-gray-100/50 dark:border-gray-700/50 hover:-translate-y-1 backdrop-blur-sm animate-on-scroll"
                        style="transition-delay: 300ms"
                    >
                        <!-- Quote mark decoration -->
                        <div
                            class="absolute text-6xl text-purple-200 opacity-50 top-4 right-4 dark:text-purple-800 animate-pulse animation-delay-1000"
                        >
                            "
                        </div>

                        <!-- Animated border -->
                        <div
                            class="absolute inset-0 transition-all duration-500 border-2 border-transparent rounded-2xl hover:border-purple-300/50 dark:hover:border-purple-600/50"
                        ></div>

                        <!-- Glow effect -->
                        <div
                            class="absolute transition-opacity duration-500 opacity-0 -inset-1 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-2xl hover:opacity-100 blur-xl"
                        ></div>

                        <div class="relative z-10">
                            <div class="flex items-center mb-4">
                                <div
                                    class="flex items-center justify-center w-12 h-12 mr-4 rounded-full shadow-md bg-gradient-to-br from-purple-400 to-indigo-500 animate-pulse animation-delay-1200"
                                >
                                    <span class="font-bold text-white">MJ</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900 dark:text-white">
                                        Mike Johnson
                                    </h4>
                                    <p class="text-sm text-gray-600 dark:text-gray-400">
                                        {{ t('home.customer') }}
                                    </p>
                                </div>
                            </div>
                            <p class="mb-4 italic text-gray-700 dark:text-gray-300">
                                "{{ t('home.testimonial3') }}"
                            </p>
                            <div class="flex text-yellow-400">
                                <svg
                                    v-for="i in 5"
                                    :key="i"
                                    class="w-5 h-5 fill-current animate-pulse animation-delay-400"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer
            class="relative py-16 overflow-hidden text-white bg-gradient-to-br from-gray-900 to-gray-800"
        >
            <!-- Advanced animated background -->
            <div class="absolute inset-0 overflow-hidden">
                <!-- Dynamic gradient -->
                <div
                    class="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20 animate-gradient-diagonal"
                ></div>

                <!-- Floating particles with glow -->
                <div class="particles-container particles-dark">
                    <div v-for="i in 40" :key="i" class="particle-glow-dark"></div>
                </div>

                <!-- Wave pattern -->
                <div class="absolute bottom-0 left-0 right-0 opacity-10">
                    <svg
                        class="wave-animation"
                        viewBox="0 0 1440 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                            fill="white"
                        />
                    </svg>
                </div>

                <!-- Grid pattern -->
                <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>
            </div>

            <div class="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div class="grid gap-8 md:grid-cols-4">
                    <div class="md:col-span-2">
                        <div class="flex items-center mb-4">
                            <div
                                class="flex items-center justify-center w-10 h-10 mr-3 rounded-lg shadow-lg bg-gradient-to-br from-indigo-500 to-purple-500 animate-pulse"
                            >
                                <svg
                                    class="w-6 h-6 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                                    ></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold">SoftwareBo</h3>
                        </div>
                        <p class="max-w-md mb-6 text-gray-400">
                            {{ t('home.footer_description') }}
                        </p>
                        <div class="flex space-x-4">
                            <a
                                href="#"
                                class="flex items-center justify-center w-10 h-10 transition-all duration-300 rounded-full bg-gray-800/50 backdrop-blur-sm hover:bg-gradient-to-br from-indigo-500 to-purple-500 group"
                            >
                                <svg
                                    class="w-5 h-5 text-gray-400 transition-colors duration-300 group-hover:text-white"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z"
                                    />
                                </svg>
                            </a>
                            <a
                                href="#"
                                class="flex items-center justify-center w-10 h-10 transition-all duration-300 rounded-full bg-gray-800/50 backdrop-blur-sm hover:bg-gradient-to-br from-indigo-500 to-purple-500 group"
                            >
                                <svg
                                    class="w-5 h-5 text-gray-400 transition-colors duration-300 group-hover:text-white"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"
                                    />
                                </svg>
                            </a>
                            <a
                                href="#"
                                class="flex items-center justify-center w-10 h-10 transition-all duration-300 rounded-full bg-gray-800/50 backdrop-blur-sm hover:bg-gradient-to-br from-indigo-500 to-purple-500 group"
                            >
                                <svg
                                    class="w-5 h-5 text-gray-400 transition-colors duration-300 group-hover:text-white"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"
                                    />
                                </svg>
                            </a>
                            <!--                             <a
                                href="#"
                                class="flex items-center justify-center w-10 h-10 transition-all duration-300 rounded-full bg-gray-800/50 backdrop-blur-sm hover:bg-gradient-to-br from-indigo-500 to-purple-500 group"
                            >
                                <svg
                                    class="w-5 h-5 text-gray-400 transition-colors duration-300 group-hover:text-white"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"
                                    />
                                </svg>
                            </a> -->
                        </div>
                    </div>

                    <div>
                        <h3 class="mb-4 text-lg font-semibold">{{ t('home.footer_links') }}</h3>
                        <ul class="space-y-3">
                            <li>
                                <RouterLink
                                    to="/"
                                    class="flex items-center text-gray-400 transition-colors duration-300 hover:text-white group"
                                >
                                    <span
                                        class="w-1 h-1 mr-2 transition-opacity duration-300 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100"
                                    ></span>
                                    {{ t('nav.home') }}
                                </RouterLink>
                            </li>
                            <li>
                                <RouterLink
                                    to="/products"
                                    class="flex items-center text-gray-400 transition-colors duration-300 hover:text-white group"
                                >
                                    <span
                                        class="w-1 h-1 mr-2 transition-opacity duration-300 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100"
                                    ></span>
                                    {{ t('nav.products') }}
                                </RouterLink>
                            </li>
                            <li>
                                <RouterLink
                                    to="/about"
                                    class="flex items-center text-gray-400 transition-colors duration-300 hover:text-white group"
                                >
                                    <span
                                        class="w-1 h-1 mr-2 transition-opacity duration-300 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100"
                                    ></span>
                                    {{ t('nav.about') }}
                                </RouterLink>
                            </li>
                            <li>
                                <RouterLink
                                    to="/contact"
                                    class="flex items-center text-gray-400 transition-colors duration-300 hover:text-white group"
                                >
                                    <span
                                        class="w-1 h-1 mr-2 transition-opacity duration-300 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100"
                                    ></span>
                                    {{ t('nav.contact') }}
                                </RouterLink>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 class="mb-4 text-lg font-semibold">{{ t('home.footer_contact') }}</h3>
                        <ul class="space-y-3">
                            <li class="flex items-start">
                                <svg
                                    class="w-5 h-5 text-indigo-500 mr-2 mt-0.5 animate-pulse"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    ></path>
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    ></path>
                                </svg>
                                <span class="text-gray-400">{{ t('home.footer_location') }}</span>
                            </li>
                            <li class="flex items-start">
                                <svg
                                    class="w-5 h-5 text-indigo-500 mr-2 mt-0.5 animate-pulse animation-delay-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    ></path>
                                </svg>
                                <span class="text-gray-400">{{ t('home.footer_email') }}</span>
                            </li>
                            <li class="flex items-start">
                                <svg
                                    class="w-5 h-5 text-indigo-500 mr-2 mt-0.5 animate-pulse animation-delay-1000"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                    ></path>
                                </svg>
                                <span class="text-gray-400">+591 61683712</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div
                    class="flex flex-col items-center justify-center pt-8 mt-12 border-t border-gray-800 md:flex-row"
                >
                    <p class="mb-4 text-gray-400 md:mb-0">
                        &copy; 2025 SoftwareBo. {{ t('home.footer_rights') }}
                    </p>
                </div>
            </div>
        </footer>
    </div>
</template>

<style scoped>
@keyframes fade-in-down {
    0% {
        opacity: 0;
        transform: translateY(-20px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fade-in-up {
    0% {
        opacity: 0;
        transform: translateY(20px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes blob {
    0% {
        transform: translate(0px, 0px) scale(1);
    }
    33% {
        transform: translate(30px, -50px) scale(1.1);
    }
    66% {
        transform: translate(-20px, 20px) scale(0.9);
    }
    100% {
        transform: translate(0px, 0px) scale(1);
    }
}

@keyframes float {
    0% {
        transform: translateY(0px) rotate(0deg);
    }
    50% {
        transform: translateY(-20px) rotate(5deg);
    }
    100% {
        transform: translateY(0px) rotate(0deg);
    }
}

@keyframes bounce-slow {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
}

@keyframes gradient-x {
    0% {
        background-position: 0% 50%;
    }
    50% {
        background-position: 100% 50%;
    }
    100% {
        background-position: 0% 50%;
    }
}

@keyframes gradient-y {
    0% {
        background-position: 50% 0%;
    }
    50% {
        background-position: 50% 100%;
    }
    100% {
        background-position: 50% 0%;
    }
}

@keyframes gradient-diagonal {
    0% {
        background-position: 0% 0%;
    }
    50% {
        background-position: 100% 100%;
    }
    100% {
        background-position: 0% 0%;
    }
}

@keyframes gradient-flow {
    0% {
        transform: translateX(-100%) skewY(-12deg);
    }
    100% {
        transform: translateX(100%) skewY(-12deg);
    }
}

@keyframes gradient-mesh {
    0% {
        background-position: 0% 0%;
    }
    25% {
        background-position: 100% 0%;
    }
    50% {
        background-position: 100% 100%;
    }
    75% {
        background-position: 0% 100%;
    }
    100% {
        background-position: 0% 0%;
    }
}

@keyframes wave {
    0% {
        d: path(
            'M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z'
        );
    }
    50% {
        d: path(
            'M0 120L60 100C120 80 240 60 360 70C480 80 600 90 720 85C840 80 960 70 1080 75C1200 80 1320 85 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z'
        );
    }
    100% {
        d: path(
            'M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z'
        );
    }
}

@keyframes orb-pulse {
    0%,
    100% {
        transform: scale(1);
        opacity: 0.7;
    }
    50% {
        transform: scale(1.1);
        opacity: 0.9;
    }
}

@keyframes geometric-rotate {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

@keyframes light-ray {
    0% {
        transform: translateX(-100%) skewX(-45deg);
        opacity: 0;
    }
    50% {
        opacity: 0.5;
    }
    100% {
        transform: translateX(100%) skewX(-45deg);
        opacity: 0;
    }
}

.animate-fade-in-down {
    animation: fade-in-down 0.8s ease-out forwards;
}

.animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out forwards;
}

.animate-blob {
    animation: blob 7s infinite;
}

.animate-float {
    animation: float 6s ease-in-out infinite;
}

.animate-bounce-slow {
    animation: bounce-slow 3s ease-in-out infinite;
}

.animate-gradient-x {
    background-size: 200% 200%;
    animation: gradient-x 15s ease infinite;
}

.animate-gradient-y {
    background-size: 200% 200%;
    animation: gradient-y 15s ease infinite;
}

.animate-gradient-diagonal {
    background-size: 200% 200%;
    animation: gradient-diagonal 20s ease infinite;
}

.animate-gradient-flow {
    animation: gradient-flow 8s linear infinite;
}

.animate-gradient-mesh {
    background-size: 300% 300%;
    animation: gradient-mesh 25s ease infinite;
}

.animation-delay-300 {
    animation-delay: 0.3s;
    animation-fill-mode: both;
}

.animation-delay-500 {
    animation-delay: 0.5s;
    animation-fill-mode: both;
}

.animation-delay-1000 {
    animation-delay: 1s;
    animation-fill-mode: both;
}

.animation-delay-2000 {
    animation-delay: 2s;
}

.animation-delay-3000 {
    animation-delay: 3s;
}

.animation-delay-4000 {
    animation-delay: 4s;
}

.animation-delay-700 {
    animation-delay: 0.7s;
    animation-fill-mode: both;
}

.animation-delay-1200 {
    animation-delay: 1.2s;
    animation-fill-mode: both;
}

.wave-animation {
    animation: wave 10s ease-in-out infinite;
}

/* Scroll animations */
.animate-on-scroll {
    transition: all 0.7s ease-out;
}

.animate-on-scroll.animate-in {
    opacity: 1;
    transform: translateY(0);
}

/* Advanced orbs */
.orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(40px);
    animation: orb-pulse 4s ease-in-out infinite;
}

.orb-1 {
    width: 300px;
    height: 300px;
    background: radial-gradient(
        circle,
        rgba(99, 102, 241, 0.4) 0%,
        rgba(139, 92, 246, 0.2) 70%,
        transparent 100%
    );
    top: -150px;
    left: -150px;
    animation-delay: 0s;
}

.orb-2 {
    width: 400px;
    height: 400px;
    background: radial-gradient(
        circle,
        rgba(236, 72, 153, 0.4) 0%,
        rgba(168, 85, 247, 0.2) 70%,
        transparent 100%
    );
    bottom: -200px;
    right: -200px;
    animation-delay: 1s;
}

.orb-3 {
    width: 250px;
    height: 250px;
    background: radial-gradient(
        circle,
        rgba(139, 92, 246, 0.4) 0%,
        rgba(99, 102, 241, 0.2) 70%,
        transparent 100%
    );
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation-delay: 2s;
}

/* Geometric shapes */
.geometric-shape {
    position: absolute;
    opacity: 0.1;
    animation: geometric-rotate 30s linear infinite;
}

.shape-1 {
    width: 100px;
    height: 100px;
    background: linear-gradient(
        45deg,
        transparent 40%,
        rgba(255, 255, 255, 0.1) 50%,
        transparent 60%
    );
    top: 20%;
    left: 10%;
    animation-delay: 0s;
}

.shape-2 {
    width: 150px;
    height: 150px;
    background: linear-gradient(
        -45deg,
        transparent 40%,
        rgba(255, 255, 255, 0.1) 50%,
        transparent 60%
    );
    bottom: 20%;
    right: 15%;
    animation-delay: 5s;
}

.shape-3 {
    width: 80px;
    height: 80px;
    background: linear-gradient(
        90deg,
        transparent 40%,
        rgba(255, 255, 255, 0.1) 50%,
        transparent 60%
    );
    top: 60%;
    left: 70%;
    animation-delay: 10s;
}

/* Light rays effect */
.light-rays {
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.light-rays::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    animation: light-ray 8s linear infinite;
}

.light-rays::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
    animation: light-ray 8s linear infinite;
    animation-delay: 4s;
}

/* Particles with trails */
.particles-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
}

.particle-trail {
    position: absolute;
    width: 4px;
    height: 4px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
    animation: float-up 15s infinite linear;
}

.particle-trail::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    filter: blur(3px);
    animation: float-up 15s infinite linear;
    animation-delay: 0.5s;
}

/* Generate particles with different positions and delays */
@for $i from 1 through 50 {
    .particle-trail:nth-child(#{$i}) {
        left: random(100) + '%';
        animation-delay: random(15) + s;
        animation-duration: random(10) + 10s;
    }
}

/* Particles with glow */
.particle-glow {
    position: absolute;
    width: 6px;
    height: 6px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
    animation: float-up 20s infinite linear;
}

.particle-glow-dark {
    position: absolute;
    width: 6px;
    height: 6px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
    animation: float-up 25s infinite linear;
}

/* Generate glow particles with different positions and delays */
@for $i from 1 through 40 {
    .particle-glow:nth-child(#{$i}) {
        left: random(100) + '%';
        animation-delay: random(20) + s;
        animation-duration: random(15) + 10s;
    }
}

@for $i from 1 through 40 {
    .particle-glow-dark:nth-child(#{$i}) {
        left: random(100) + '%';
        animation-delay: random(25) + s;
        animation-duration: random(20) + 10s;
    }
}

/* Grid pattern */
.bg-grid-pattern {
    background-image: linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 50px 50px;
}

@keyframes float-up {
    0% {
        opacity: 0;
        transform: translateY(100vh) scale(0);
    }
    10% {
        opacity: 1;
    }
    90% {
        opacity: 1;
    }
    100% {
        opacity: 0;
        transform: translateY(-100vh) scale(1);
    }
}
</style>
