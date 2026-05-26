// src/components/Navbar.jsx
<nav class="sticky top-0 z-50 glass-morphism border-b border-gray-200 py-3">
    <div class="container mx-auto px-4 flex justify-between items-center">
        <div class="flex items-center space-x-3">
            <img src="/LOGO SMKN1 BANYUWANGI.jpg" alt="Logo SMKN1" className="h-12 w-auto" />
            <div>
                <h1 class="font-bold text-emerald-900 leading-tight">Sistem Keuangan Digital</h1>
                <p class="text-xs text-emerald-600 font-semibold tracking-wider">SMKN 1 BANYUWANGI</p>
            </div>
        </div>
        <div class="hidden md:flex space-x-8 font-medium text-gray-600 text-sm">
            <a href="#" class="hover:text-emerald-600 transition">Beranda</a>
            <a href="#" class="hover:text-emerald-600 transition">Riwayat</a>
            <a href="#" class="hover:text-emerald-600 transition">Bantuan</a>
            <button class="bg-emerald-600 text-white px-5 py-2 rounded-full hover:bg-emerald-700 transition">Login Siswa</button>
        </div>
    </div>
</nav>