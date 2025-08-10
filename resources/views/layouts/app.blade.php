<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ config('app.name', 'Diskominfo Jepara') }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-[#0F111A] text-white font-sans">

    {{-- Navbar --}}
    <header class="bg-[#0F111A] fixed w-full z-50 border-b border-gray-800">
        <div class="max-w-7xl mx-auto flex items-center justify-between p-4">
            <div class="flex items-center gap-4">
                <img src="/images/logo.png" alt="Logo" class="h-12">
                <h1 class="text-lg font-bold">Pemerintah Kabupaten Jepara</h1>
            </div>
            <nav class="hidden md:flex gap-6 text-sm">
                <a href="#" class="hover:text-orange-500">Beranda</a>
                <a href="#" class="hover:text-orange-500">Berita</a>
                <a href="#" class="hover:text-orange-500">Layanan</a>
                <a href="#" class="hover:text-orange-500">Agenda</a>
                <a href="#" class="hover:text-orange-500">Kontak</a>
            </nav>
        </div>
    </header>

    {{-- Hero Section --}}
    <section class="pt-20">
        <div class="relative">
            <img src="/images/banner.jpg" class="w-full h-[500px] object-cover">
            <div class="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center p-4">
                <h2 class="text-3xl font-bold">Selamat Datang di Portal Resmi Diskominfo Jepara</h2>
                <p class="mt-2 max-w-2xl">Sumber informasi dan layanan resmi Pemerintah Kabupaten Jepara.</p>
                <div class="mt-6 flex">
                    <input type="text" placeholder="Cari informasi..." class="px-4 py-2 rounded-l-lg w-64 text-black">
                    <button class="bg-orange-600 px-4 py-2 rounded-r-lg">Cari</button>
                </div>
            </div>
        </div>
    </section>

    {{-- Konten --}}
    <main class="max-w-7xl mx-auto p-4">
        @yield('content')
    </main>

    {{-- Footer --}}
    <footer class="bg-[#1B1E2B] mt-10">
        <div class="max-w-7xl mx-auto py-10 px-4 grid md:grid-cols-3 gap-6">
            <div>
                <h3 class="font-bold text-lg">Tentang Kami</h3>
                <p class="text-sm mt-2">Portal resmi Pemerintah Kabupaten Jepara untuk informasi dan layanan publik.</p>
            </div>
            <div>
                <h3 class="font-bold text-lg">Kontak</h3>
                <p class="text-sm mt-2">Jl. Jepara No.1, Jepara</p>
                <p class="text-sm">Email: diskominfo@jepara.go.id</p>
            </div>
            <div>
                <h3 class="font-bold text-lg">Ikuti Kami</h3>
                <div class="flex gap-4 mt-2">
                    <a href="#"><img src="/icons/facebook.svg" class="h-6"></a>
                    <a href="#"><img src="/icons/twitter.svg" class="h-6"></a>
                    <a href="#"><img src="/icons/instagram.svg" class="h-6"></a>
                </div>
            </div>
        </div>
        <div class="bg-black text-center py-4 text-sm">
            &copy; {{ date('Y') }} Pemerintah Kabupaten Jepara
        </div>
    </footer>

</body>
</html>
