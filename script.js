function login(event) {
    event.preventDefault(); 
    
    if (typeof dataPengguna === 'undefined') {
        Swal.fire('Error', "Variabel 'dataPengguna' tidak ditemukan!", 'error');
        return;
    }

    const userField = document.getElementById("userInput").value;
    const passField = document.getElementById("passInput").value;

    const userValid = dataPengguna.find(u => 
        (u.email === userField || u.nim === userField) && u.password === passField
    );

    if (userValid) {
        localStorage.setItem("namaUser", userValid.nama); 
        Swal.fire({
            icon: 'success',
            title: 'Login Berhasil',
            text: 'Selamat datang, ' + userValid.nama,
            showConfirmButton: false,
            timer: 1500
        }).then(() => {
            window.location.href = "dashboard.html";
        });
    } else {
        Swal.fire({
            title: 'Authentication Failed',
            text: 'Password salah, silahkan coba lagi.',
            icon: 'error',
            confirmButtonText: 'Try Again',
            confirmButtonColor: '#28a745'
        });
    }
}

function muatInformasiBahanAjar() {
    const container = document.getElementById("containerBahanAjar");
    if (!container) return;

    container.innerHTML = ""; 

    if (typeof dataBahanAjar !== 'undefined' && dataBahanAjar.length > 0) {
        dataBahanAjar.forEach((item) => {
        const kode = item.kodeBarang.trim();
        const card = document.createElement('div');
        card.className = "card-detail";
        
        card.innerHTML = `
            <img src="jpg/${kode}.jpg" class="book-img" onerror="this.src='https://via.placeholder.com/300x400?text=No+Image'">
            
            <div class="info-group">
                <span class="info-label">Kode Lokasi</span>
                <div class="val-box">${item.kodeLokasi}</div>
            </div>

            <div class="info-group">
                <span class="info-label">Kode Barang</span>
                <div class="val-box">${item.kodeBarang}</div>
            </div>

            <div class="info-group">
                <span class="info-label">Nama Barang</span>
                <div class="val-box">${item.namaBarang}</div>
            </div>

            <div class="info-group">
                <span class="info-label">Jenis Barang</span>
                <div class="val-box">${item.jenisBarang}</div>
            </div>

            <div class="flex-row">
                <div>
                    <span class="info-label">Edisi</span>
                    <div class="val-box">${item.edisi}</div>
                </div>
                <div>
                    <span class="info-label">Stok</span>
                    <div class="val-box">${item.stok}</div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
    } else {
        container.innerHTML = "<p style='color:white; text-align:center;'>Data tidak ditemukan.</p>";
    }
}

window.onload = function() {
    const path = window.location.pathname;
    
    if (path.includes("stok.html")) {
        muatInformasiBahanAjar();
    }
    
    const greetingText = document.getElementById('greetingText');
    if (greetingText) {
        const savedName = localStorage.getItem("namaUser");
        greetingText.innerText = "Selamat Malam, " + (savedName || "Rina");
    }
    
};