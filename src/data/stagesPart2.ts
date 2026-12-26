import { Stage } from '../types/game';

export const STAGES_PART_2: Stage[] = [
  // WORLD 3
  {
    id: 'bab-14',
    chapter: 14,
    worldId: 3,
    title: 'Package & Modul',
    subtitle: 'Bab 14 • go.mod, Visibilitas Publik & Privat',
    xpReward: 75,
    coinReward: 20,
    storyBrief: 'Menara Concurrency dimulai dengan merapikan kode ke dalam package dan modul.',
    material: [
      'Package adalah folder berisi berkas Go yang saling berkaitan. Modul dikelola oleh satu go.mod.',
      'Nama yang diawali huruf besar bersifat publik (bisa diimpor package lain), sedangkan huruf kecil bersifat privat.',
    ],
    keyTakeaway: 'Huruf besar = Publik (Exported), Huruf kecil = Privat (Unexported).',
    simulationType: 'package-tree',
    simulationSteps: [
      {
        label: 'Struktur Proyek Modular',
        explanation: 'main.go mengimpor fungsi Tambah() dari package belajar-go/hitung.',
        highlightCode: 'import "belajar-go/hitung"',
        visualState: { nodes: ['go.mod', 'main.go', 'hitung/hitung.go'] },
      },
    ],
    starterCode: `package main

import "fmt"

// Simulasi fungsi publik (huruf besar) vs privat (huruf kecil)
func TambahPublik(a, b int) int { return a + b }

func main() {
\tfmt.Println("Hasil:", TambahPublik(10, 15))
}`,
    solutionHint: 'Pastikan nama fungsi diawali huruf kapital agar bisa diekspor antar package.',
    exercisePrompt: 'Latihan 14: Buat fungsi RataRata(a, b float64) float64 dengan huruf awal kapital dan panggil di main().',
    validationRules: {
      mustContain: ['func ', 'fmt.Println'],
      description: 'Buat dan panggil fungsi dengan huruf awal kapital.',
    },
  },
  {
    id: 'bab-15',
    chapter: 15,
    worldId: 3,
    title: 'Generics ([T any])',
    subtitle: 'Bab 15 • Satu Fungsi untuk Banyak Tipe Data',
    xpReward: 85,
    coinReward: 25,
    storyBrief: 'Jangan menulis ulang fungsi yang sama untuk int dan float64! Gunakan Generics.',
    material: [
      'Generics memakai parameter tipe dalam kurung siku [T Angka].',
      'Constraint menentukan tipe apa saja yang diizinkan, misalnya ~int | ~float64.',
    ],
    keyTakeaway: 'Generics menjaga kode tetap DRY (Don’t Repeat Yourself) dan aman saat kompilasi.',
    simulationType: 'generics-mold',
    simulationSteps: [
      {
        label: 'Cetakan Generik [T Angka]',
        explanation: 'Satu fungsi Jumlah[T] bisa menerima []int maupun []float64.',
        highlightCode: 'func Jumlah[T Angka](data []T) T',
        visualState: { nodes: ['[]int{1,2,3}', 'Jumlah[T]', '[]float64{1.5,2.5}'] },
      },
    ],
    starterCode: `package main

import "fmt"

// Latihan 15: Lengkapi fungsi generik Filter[T any]
func Filter[T any](data []T, syarat func(T) bool) []T {
\tvar hasil []T
\tfor _, v := range data {
\t\tif syarat(v) {
\t\t\thasil = append(hasil, v)
\t\t}
\t}
\treturn hasil
}

func main() {
\tangka := []int{1, 2, 3, 4, 5, 6}
\tgenap := Filter(angka, func(n int) bool { return n%2 == 0 })
\tfmt.Println("Genap:", genap)
}`,
    solutionHint: 'Coba tambahkan Filter untuk slice string, misalnya mengambil kata yang panjangnya > 3.',
    exercisePrompt: 'Latihan 15: Jalankan fungsi generik Filter di atas dan tambahkan 1 pemanggilan Filter lagi.',
    expectedOutputIncludes: ['Genap: [2 4 6]'],
    validationRules: {
      mustContain: ['Filter(', 'func'],
      description: 'Gunakan fungsi generik Filter.',
    },
  },
  {
    id: 'bab-16',
    chapter: 16,
    worldId: 3,
    title: 'Goroutine, Channel & WaitGroup',
    subtitle: 'Bab 16 • Pemrograman Konkuren Khas Go',
    xpReward: 100,
    coinReward: 30,
    storyBrief: 'Inilah senjata utama Go! Jalankan banyak tugas bersamaan dan kirim datanya lewat Channel.',
    material: [
      'Cukup tulis go di depan pemanggilan fungsi untuk menjalankannya sebagai goroutine ringan.',
      'Gunakan sync.WaitGroup untuk menunggu semua goroutine selesai, dan channel (chan) untuk mengirim data antar goroutine dengan aman.',
    ],
    keyTakeaway: 'Jangan berbagi memori untuk berkomunikasi; berkomunikasilah lewat Channel.',
    simulationType: 'goroutine-channel',
    simulationSteps: [
      {
        label: '1. Goroutine Pengirim Siap',
        explanation: 'Goroutine 1 menghitung hasil dan siap mengirim ke channel.',
        highlightCode: 'ch <- "Data 42"',
        visualState: { packet: '42', stage: 'start' },
      },
      {
        label: '2. Data Masuk ke Pipa Channel',
        explanation: 'Data mengalir melalui channel menuju penerima.',
        highlightCode: 'ch <- 42',
        visualState: { packet: '42', stage: 'in-channel' },
      },
      {
        label: '3. Diterima Goroutine 2',
        explanation: 'Goroutine 2 menerima data dari channel: hasil := <-ch.',
        highlightCode: 'hasil := <-ch',
        visualState: { packet: '42', stage: 'received' },
      },
    ],
    starterCode: `package main

import "fmt"

// Latihan 16: Jumlahkan 1..1000 dengan goroutine dan channel
func jumlahRentang(awal, akhir int, ch chan<- int) {
\ttotal := 0
\tfor i := awal; i <= akhir; i++ {
\t\ttotal += i
\t}
\tch <- total
}

func main() {
\tch := make(chan int, 4)
\tgo jumlahRentang(1, 250, ch)
\tgo jumlahRentang(251, 500, ch)
\tgo jumlahRentang(501, 750, ch)
\tgo jumlahRentang(751, 1000, ch)

\ttotalAkhir := <-ch + <-ch + <-ch + <-ch
\tfmt.Println("Total 1..1000:", totalAkhir) // Harapan: 500500
}`,
    solutionHint: 'Pastikan 4 goroutine mengirim ke channel dan main menerima 4 kali dari channel.',
    exercisePrompt: 'Latihan 16: Jalankan penjumlahan paralel 1 sampai 1000 dengan 4 goroutine dan pastikan hasilnya 500500.',
    expectedOutputIncludes: ['500500'],
    validationRules: {
      mustContain: ['go ', 'make(chan'],
      description: 'Gunakan goroutine (go) dan channel (chan).',
    },
  },
  {
    id: 'bab-17',
    chapter: 17,
    worldId: 3,
    title: 'File & JSON (Marshal/Unmarshal)',
    subtitle: 'Bab 17 • encoding/json & Struct Tag',
    xpReward: 80,
    coinReward: 20,
    storyBrief: 'Ubah struct Go menjadi JSON dan sebaliknya untuk pertukaran data API.',
    material: [
      'json.MarshalIndent mengubah struct menjadi JSON. json.Unmarshal mengubah JSON menjadi struct.',
      'Hanya field publik (huruf besar) yang diproses, dan struct tag `json:"nama"` menentukan nama di JSON.',
    ],
    keyTakeaway: 'Gunakan struct tag `json:"..."` agar format JSON rapi (camelCase/snake_case).',
    simulationType: 'json-file',
    simulationSteps: [
      {
        label: 'Marshal (Struct → JSON)',
        explanation: 'Struct Tugas diubah menjadi teks JSON.',
        highlightCode: 'json.MarshalIndent(data, "", "  ")',
        visualState: { nodes: ['Tugas{Judul:"Belajar"}', 'json.Marshal', '{"judul":"Belajar"}'] },
      },
    ],
    starterCode: `package main

import (
\t"encoding/json"
\t"fmt"
)

type Tugas struct {
\tJudul   string \`json:"judul"\`
\tSelesai bool   \`json:"selesai"\`
}

func main() {
\tdata := []Tugas{{Judul: "Belajar Go", Selesai: true}}
\tisi, _ := json.MarshalIndent(data, "", "  ")
\tfmt.Println(string(isi))
}`,
    solutionHint: 'Tambahkan 1 tugas lagi ke slice data, lalu coba Unmarshal kembali ke struct.',
    exercisePrompt: 'Latihan 17: Tambahkan item Tugas kedua pada slice data dan cetak hasil JSON-nya.',
    expectedOutputIncludes: ['"judul": "Belajar Go"'],
    validationRules: {
      mustContain: ['json.Marshal', 'Tugas'],
      description: 'Gunakan json.Marshal atau MarshalIndent pada struct Tugas.',
    },
  },
  {
    id: 'bab-18',
    chapter: 18,
    worldId: 3,
    title: 'Boss World 3: Automated Testing',
    subtitle: 'Bab 18 • testing.T & Table-Driven Test',
    xpReward: 110,
    coinReward: 35,
    isBoss: true,
    storyBrief: 'Boss Stage World 3! Pastikan kode bebas bug dengan Table-Driven Test.',
    material: [
      'Berkas uji diakhiri _test.go dan fungsi diawali Test. Jalankan dengan go test ./...',
      'Gaya standar Go adalah table-driven test: menaruh banyak skenario uji dalam satu slice struct.',
    ],
    keyTakeaway: 'Table-driven test membuat penambahan kasus uji baru sangat cepat dan bersih.',
    simulationType: 'test-runner',
    simulationSteps: [
      {
        label: 'Menjalankan Kasus Uji Beruntun',
        explanation: 'Setiap baris tabel diuji satu per satu oleh go test.',
        highlightCode: 'for _, k := range kasus { ... }',
        visualState: { nodes: ['Kasus 1: PASS', 'Kasus 2: PASS', 'Kasus 3: PASS'] },
      },
    ],
    starterCode: `package main

import "fmt"

func Tambah(a, b int) int { return a + b }

func main() {
\t// Simulasi Table-Driven Test
\tkasus := []struct {
\t\tnama    string
\t\ta, b    int
\t\tharapan int
\t}{
\t\t{"positif", 2, 3, 5},
\t\t{"negatif", -2, -3, -5},
\t\t{"nol", 0, 0, 0},
\t}

\tfor _, k := range kasus {
\t\tdapat := Tambah(k.a, k.b)
\t\tif dapat != k.harapan {
\t\t\tfmt.Printf("FAIL %s: dapat %d, harapan %d\\n", k.nama, dapat, k.harapan)
\t\t} else {
\t\t\tfmt.Printf("PASS %s\\n", k.nama)
\t\t}
\t}
}`,
    solutionHint: 'Tambahkan 1 kasus uji baru di dalam slice kasus.',
    exercisePrompt: 'Latihan 18: Jalankan simulasi table-driven test di atas dan tambahkan 1 kasus uji baru.',
    expectedOutputIncludes: ['PASS positif', 'PASS negatif'],
    validationRules: {
      mustContain: ['kasus', 'PASS'],
      description: 'Jalankan loop table-driven test.',
    },
  },
  // WORLD 4
  {
    id: 'bab-19',
    chapter: 19,
    worldId: 4,
    title: 'REST API dengan net/http',
    subtitle: 'Bab 19 • ServeMux Go 1.22+ & sync.Mutex',
    xpReward: 90,
    coinReward: 25,
    storyBrief: 'Masuki Benteng REST API! Bangun server web dengan paket bawaan net/http.',
    material: [
      'Sejak Go 1.22, http.NewServeMux() mendukung metode HTTP dan parameter path seperti "GET /produk/{id}".',
      'Setiap request dilayani goroutine terpisah, sehingga data bersama di memori harus dilindungi sync.Mutex.',
    ],
    keyTakeaway: 'net/http bawaan Go sudah sangat kuat untuk membangun REST API.',
    simulationType: 'http-server',
    simulationSteps: [
      {
        label: 'Request Masuk ke Router',
        explanation: 'GET /produk/1 diarahkan oleh ServeMux ke handler yang sesuai.',
        highlightCode: 'mux.HandleFunc("GET /produk/{id}", satu)',
        visualState: { nodes: ['Client: GET /produk/1', 'ServeMux', 'Handler satu() → JSON'] },
      },
    ],
    starterCode: `package main

import (
\t"encoding/json"
\t"fmt"
)

type Produk struct {
\tID    int    \`json:"id"\`
\tNama  string \`json:"nama"\`
\tHarga int    \`json:"harga"\`
}

func main() {
\t// Simulasi response JSON dari endpoint GET /produk
\tdaftar := []Produk{{ID: 1, Nama: "Kopi", Harga: 12000}}
\tb, _ := json.Marshal(daftar)
\tfmt.Println("HTTP 200 OK:", string(b))
}`,
    solutionHint: 'Tambahkan Produk kedua ke dalam slice daftar untuk melihat hasil JSON-nya.',
    exercisePrompt: 'Latihan 19: Simulasikan response JSON GET /produk dengan menambahkan 1 produk baru.',
    expectedOutputIncludes: ['HTTP 200 OK'],
    validationRules: {
      mustContain: ['Produk', 'json.Marshal'],
      description: 'Buat slice Produk dan encode ke JSON.',
    },
  },
  {
    id: 'bab-20',
    chapter: 20,
    worldId: 4,
    title: 'Database SQL & Pencegahan Injection',
    subtitle: 'Bab 20 • database/sql & Parameterized Query',
    xpReward: 90,
    coinReward: 25,
    storyBrief: 'Hubungkan Go ke database relasional dengan aman tanpa celah SQL Injection.',
    material: [
      'Gunakan database/sql dengan driver seperti go-sql-driver/mysql.',
      'Selalu gunakan placeholder ? untuk parameter query, jangan pernah menggabungkan string input user langsung ke SQL.',
    ],
    keyTakeaway: 'Selalu pakai db.Query("... WHERE harga > ?", nilai) untuk mencegah SQL Injection.',
    simulationType: 'architecture-layers',
    simulationSteps: [
      {
        label: 'Parameterized Query Aman',
        explanation: 'Driver database memisahkan perintah SQL dan nilai parameter ?.',
        highlightCode: 'db.Query("SELECT id, nama FROM produk WHERE harga > ?", 10000)',
        visualState: { activeLayer: 'repo' },
      },
    ],
    starterCode: `package main

import "fmt"

func buatQueryAman(minHarga int) string {
\t// Contoh konsep parameterized query
\treturn fmt.Sprintf("Query: SELECT id, nama FROM produk WHERE harga > ? [param: %d]", minHarga)
}

func main() {
\tfmt.Println(buatQueryAman(10000))
}`,
    solutionHint: 'Ubah parameter harga atau cetak pesan konfirmasi keamanan query.',
    exercisePrompt: 'Latihan 20: Pahami konsep parameterized query dan jalankan simulasi di atas.',
    expectedOutputIncludes: ['WHERE harga > ?'],
    validationRules: {
      mustContain: ['?'],
      description: 'Gunakan placeholder ? pada query.',
    },
  },
  {
    id: 'bab-21',
    chapter: 21,
    worldId: 4,
    title: 'Arsitektur Berlapis (toko-api)',
    subtitle: 'Bab 21 • Pemisahan Handler, Service & Repository',
    xpReward: 95,
    coinReward: 25,
    storyBrief: 'Mulai proyek profesional toko-api! Pisahkan tanggung jawab kode agar mudah diuji dan dirawat.',
    material: [
      'Pada proyek profesional, kode dipisah berdasarkan tanggung jawab: Handler hanya mengurus HTTP, Service berisi aturan bisnis, dan Repository hanya berbicara dengan database.',
      'Folder internal/ tidak bisa diimpor oleh modul lain di luar proyek ini.',
    ],
    keyTakeaway: 'Jangan menulis query SQL langsung di dalam Handler!',
    simulationType: 'architecture-layers',
    simulationSteps: [
      {
        label: '1. Handler (HTTP)',
        explanation: 'Menerima request HTTP & JSON, lalu meneruskannya ke Service.',
        visualState: { activeLayer: 'handler' },
      },
      {
        label: '2. Service (Bisnis)',
        explanation: 'Menjalankan aturan bisnis & validasi sebelum ke Repository.',
        visualState: { activeLayer: 'service' },
      },
      {
        label: '3. Repository (SQL)',
        explanation: 'Satu-satunya lapisan yang berkomunikasi dengan database.',
        visualState: { activeLayer: 'repo' },
      },
    ],
    starterCode: `package main

import "fmt"

// Simulasi pemisahan tanggung jawab Handler -> Service -> Repository
func RepoAmbilProduk() string { return "Produk: Kopi Arabika" }
func ServiceProses() string   { return RepoAmbilProduk() }
func HandlerHTTP() string     { return "HTTP 200: " + ServiceProses() }

func main() {
\tfmt.Println(HandlerHTTP())
}`,
    solutionHint: 'Pastikan alur pemanggilan berjalan berurutan: Handler -> Service -> Repository.',
    exercisePrompt: 'Latihan 21: Jalankan simulasi arsitektur berlapis di atas dan tambahkan 1 pesan log di ServiceProses.',
    expectedOutputIncludes: ['HTTP 200:'],
    validationRules: {
      mustContain: ['HandlerHTTP', 'ServiceProses', 'RepoAmbilProduk'],
      description: 'Pertahankan pemisahan Handler, Service, dan Repository.',
    },
  },
  {
    id: 'bab-22',
    chapter: 22,
    worldId: 4,
    title: 'Skema Database & Model',
    subtitle: 'Bab 22 • schema.sql, Struct Model & Binding Tag',
    xpReward: 95,
    coinReward: 25,
    storyBrief: 'Rancang skema tabel MySQL dan struct Model dengan tag validasi Gin.',
    material: [
      'Harga disimpan sebagai bilangan bulat (BIGINT rupiah) agar tidak ada galat pembulatan float.',
      'Struct input (ProdukInput) dipisah dari struct data (Produk) agar pengguna tidak bisa mengisi id sendiri. Tag binding:"required,gt=0" dipakai Gin untuk validasi.',
    ],
    keyTakeaway: 'Pisahkan struct Input dari struct Model database demi keamanan.',
    simulationType: 'struct-blueprint',
    simulationSteps: [
      {
        label: 'Validasi ProdukInput',
        explanation: 'Tag binding memeriksa nama wajib diisi dan harga > 0.',
        highlightCode: 'Harga int64 `json:"harga" binding:"required,gt=0"`',
        visualState: { nodes: ['JSON Request', 'Validasi Tag', 'Struct Produk'] },
      },
    ],
    starterCode: `package main

import "fmt"

type Produk struct {
\tID    int64  \`json:"id"\`
\tNama  string \`json:"nama"\`
\tHarga int64  \`json:"harga"\`
\tStok  int    \`json:"stok"\`
}

// Latihan 22: Tambahkan struct Kategori{ ID int64; Nama string }
type Kategori struct {
\tID   int64  \`json:"id"\`
\tNama string \`json:"nama"\`
}

func main() {
\tk := Kategori{ID: 1, Nama: "Minuman"}
\tfmt.Println("Kategori:", k.Nama)
}`,
    solutionHint: 'Coba buat instance Produk yang memiliki Kategori atau cetak keduanya.',
    exercisePrompt: 'Latihan 22: Lengkapi struct Kategori dan tampilkan data Produk serta Kategori di main().',
    expectedOutputIncludes: ['Kategori: Minuman'],
    validationRules: {
      mustContain: ['type Kategori struct'],
      description: 'Definisikan struct Kategori.',
    },
  },
  {
    id: 'bab-23',
    chapter: 23,
    worldId: 4,
    title: 'Repository: CRUD MySQL',
    subtitle: 'Bab 23 • QueryContext, Paginasi & RowsAffected',
    xpReward: 100,
    coinReward: 30,
    storyBrief: 'Bangun lapisan Repository yang menangani query MySQL dengan context dan paginasi.',
    material: [
      'Setiap query menerima context.Context agar ikut dibatalkan jika klien memutus koneksi.',
      'Daftar data selalu diberi LIMIT dan OFFSET (paginasi). Gunakan res.RowsAffected() untuk memastikan data benar-benar ada saat Update/Delete.',
    ],
    keyTakeaway: 'Gunakan LIMIT dan OFFSET pada endpoint list agar server tidak mengirim jutaan baris sekaligus.',
    simulationType: 'architecture-layers',
    simulationSteps: [
      {
        label: 'Paginasi & Context',
        explanation: 'QueryContext mengirim LIMIT ? OFFSET ? ke MySQL.',
        highlightCode: 'SELECT id, nama FROM produk LIMIT ? OFFSET ?',
        visualState: { activeLayer: 'repo' },
      },
    ],
    starterCode: `package main

import "fmt"

// Simulasi Repository List dengan LIMIT, OFFSET, dan pencarian LIKE
func RepoCariProduk(kataKunci string, limit, offset int) string {
\treturn fmt.Sprintf("SQL: SELECT * FROM produk WHERE nama LIKE '%%%s%%' LIMIT %d OFFSET %d", kataKunci, limit, offset)
}

func main() {
\tfmt.Println(RepoCariProduk("Kopi", 10, 0))
}`,
    solutionHint: 'Ubah kataKunci atau offset untuk melihat query paginasi berubah.',
    exercisePrompt: 'Latihan 23: Jalankan simulasi pencarian produk dengan LIKE dan paginasi LIMIT/OFFSET.',
    expectedOutputIncludes: ['LIKE', 'LIMIT'],
    validationRules: {
      mustContain: ['LIKE', 'LIMIT'],
      description: 'Gunakan LIKE dan LIMIT pada simulasi repository.',
    },
  },
  {
    id: 'bab-24',
    chapter: 24,
    worldId: 4,
    title: 'Service & Handler dengan Gin',
    subtitle: 'Bab 24 • Interface Store, Aturan Bisnis & Status HTTP',
    xpReward: 100,
    coinReward: 30,
    storyBrief: 'Hubungkan Service (aturan bisnis) dan Handler Gin (HTTP status 200, 400, 404, 500).',
    material: [
      'Service bergantung pada interface ProdukStore, bukan langsung pada MySQL, sehingga mudah di-unit-test.',
      'Handler menerjemahkan error menjadi status HTTP: 400 (input salah), 404 (tidak ditemukan), 500 (error server dicatat di log, tidak dibocorkan ke klien).',
    ],
    keyTakeaway: 'Jangan bocorkan detail error internal (500) ke klien; catat di log server saja.',
    simulationType: 'architecture-layers',
    simulationSteps: [
      {
        label: 'Alur Service → Handler',
        explanation: 'Service memvalidasi nama dengan strings.TrimSpace sebelum menyimpan.',
        highlightCode: 'if p.Nama == "" { return p, ErrNamaKosong }',
        visualState: { activeLayer: 'service' },
      },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"strings"
)

func ServiceSimpan(nama string, harga int64) (int, string) {
\tnama = strings.TrimSpace(nama)
\tif nama == "" || harga <= 0 {
\t\treturn 400, "data tidak valid"
\t}
\treturn 201, "Produk tersimpan: " + nama
}

func main() {
\tstatus, msg := ServiceSimpan("  Teh Hijau ", 15000)
\tfmt.Printf("HTTP %d: %s\\n", status, msg)
}`,
    solutionHint: 'Coba uji juga dengan nama kosong "" untuk melihat status HTTP 400.',
    exercisePrompt: 'Latihan 24: Jalankan simulasi Service & Handler dengan validasi input.',
    expectedOutputIncludes: ['HTTP 201'],
    validationRules: {
      mustContain: ['strings.TrimSpace'],
      description: 'Gunakan strings.TrimSpace pada validasi Service.',
    },
  },
  {
    id: 'bab-25',
    chapter: 25,
    worldId: 4,
    title: 'Autentikasi JWT & Middleware',
    subtitle: 'Bab 25 • bcrypt, Bearer Token & Hak Akses Admin',
    xpReward: 110,
    coinReward: 35,
    storyBrief: 'Amankan API! Hash password dengan bcrypt dan lindungi endpoint admin dengan JWT Middleware.',
    material: [
      'Password wajib di-hash dengan bcrypt sebelum disimpan. Setelah login, server memberi JWT bertanda tangan HS256.',
      'Middleware memeriksa header Authorization: Bearer <token>. Status 401 berarti belum login, sedangkan 403 berarti bukan admin.',
    ],
    keyTakeaway: '401 Unauthorized = belum login/token salah; 403 Forbidden = sudah login tapi tidak punya akses.',
    simulationType: 'branch-gate',
    simulationSteps: [
      {
        label: 'Pengecekan Middleware Admin',
        explanation: 'Cek apakah ada Bearer token → validasi signature & exp → cek role == "admin".',
        highlightCode: 'if claims["role"] != "admin" { return 403 }',
        visualState: { nodes: ['Header Bearer', 'Validasi JWT', 'Role == admin? → Next()'] },
      },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"strings"
)

func MiddlewareAdmin(authHeader, role string) (int, string) {
\ttoken, ok := strings.CutPrefix(authHeader, "Bearer ")
\tif !ok || token == "" {
\t\treturn 401, "token tidak ada"
\t}
\tif role != "admin" {
\t\treturn 403, "khusus admin"
\t}
\treturn 200, "akses diizinkan"
}

func main() {
\tfmt.Println(MiddlewareAdmin("Bearer rahasia123", "user"))
\tfmt.Println(MiddlewareAdmin("Bearer rahasia123", "admin"))
}`,
    solutionHint: 'Perhatikan perbedaan status 403 untuk user biasa dan 200 untuk admin.',
    exercisePrompt: 'Latihan 25: Jalankan simulasi Middleware di atas dan tambahkan 1 pengujian tanpa token.',
    expectedOutputIncludes: ['403 khusus admin', '200 akses diizinkan'],
    validationRules: {
      mustContain: ['strings.CutPrefix', 'Bearer '],
      description: 'Gunakan strings.CutPrefix untuk memeriksa Bearer token.',
    },
  },
  {
    id: 'bab-26',
    chapter: 26,
    worldId: 4,
    title: 'Router, Config & Graceful Shutdown',
    subtitle: 'Bab 26 • /api/v1, Environment & Timeout Server',
    xpReward: 110,
    coinReward: 35,
    storyBrief: 'Siapkan server produksi dengan versi API, environment variable, timeout, dan graceful shutdown.',
    material: [
      'Konfigurasi rahasia (JWT_SECRET, DB_DSN) dibaca dari os.Getenv, jangan ditulis langsung di kode.',
      'http.Server wajib diberi ReadTimeout, WriteTimeout, dan IdleTimeout, serta graceful shutdown agar request yang sedang berjalan diselesaikan dulu sebelum server mati.',
    ],
    keyTakeaway: 'Selalu pasang timeout dan graceful shutdown pada http.Server produksi.',
    simulationType: 'http-server',
    simulationSteps: [
      {
        label: 'Graceful Shutdown',
        explanation: 'Saat sinyal SIGTERM/Interrupt diterima, srv.Shutdown(ctx) menunggu request selesai.',
        highlightCode: 'srv.Shutdown(tutup)',
        visualState: { nodes: ['SIGTERM', 'Stop Request Baru', 'Selesaikan Request Aktif', 'Exit 0'] },
      },
    ],
    starterCode: `package main

import "fmt"

// Simulasi pengecekan endpoint /health
func HealthCheck(dbConnected bool) (int, string) {
\tif !dbConnected {
\t\treturn 503, "database tidak terhubung"
\t}
\treturn 200, "OK"
}

func main() {
\tcode, status := HealthCheck(true)
\tfmt.Printf("GET /health -> %d %s\\n", code, status)
}`,
    solutionHint: 'Coba ubah parameter HealthCheck menjadi false untuk melihat respons 503.',
    exercisePrompt: 'Latihan 26: Jalankan simulasi endpoint GET /health di atas.',
    expectedOutputIncludes: ['200 OK'],
    validationRules: {
      mustContain: ['HealthCheck'],
      description: 'Panggil fungsi HealthCheck.',
    },
  },
  {
    id: 'bab-27',
    chapter: 27,
    worldId: 4,
    title: 'Boss Akhir: Testing API & Docker',
    subtitle: 'Bab 27 • httptest, Dockerfile & compose.yaml',
    xpReward: 150,
    coinReward: 50,
    isBoss: true,
    storyBrief: 'Ujian Akhir Grandmaster! Uji endpoint tanpa membuka port dengan httptest dan bungkus aplikasi dengan Docker.',
    material: [
      'Paket net/http/httptest menguji handler secara langsung tanpa menjalankan server sungguhan.',
      'Multi-stage Dockerfile (golang:alpine → alpine) menghasilkan image super kecil dengan user non-root, dan compose.yaml menjalankan API + MySQL bersamaan.',
    ],
    keyTakeaway: 'Selamat! Anda telah menyelesaikan seluruh kurikulum Go dari Dasar hingga REST API Produksi.',
    simulationType: 'test-runner',
    simulationSteps: [
      {
        label: '1. Uji dengan httptest',
        explanation: 'Mengirim request palsu ke router dan memastikan status 401 jika tanpa token.',
        highlightCode: 'if w.Code != http.StatusUnauthorized { t.Fatalf(...) }',
        visualState: { nodes: ['httptest.NewRequest', 'Router', 'Assert 401 PASS'] },
      },
      {
        label: '2. Multi-stage Docker Build',
        explanation: 'Compile binary Go di stage build, lalu salin ke image alpine yang ringan.',
        highlightCode: 'COPY --from=build /api /api',
        visualState: { nodes: ['golang:alpine (Build)', 'Binary /api', 'alpine (Run)'] },
      },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"net/http"
)

// Simulasi pengujian endpoint POST /api/v1/produk tanpa token
func SimulasiTestTanpaToken(adaToken bool) int {
\tif !adaToken {
\t\treturn http.StatusUnauthorized // 401
\t}
\treturn http.StatusCreated // 201
}

func main() {
\tkode := SimulasiTestTanpaToken(false)
\tif kode == http.StatusUnauthorized {
\t\tfmt.Println("PASS TestTambahProdukTanpaToken: dapat", kode)
\t} else {
\t\tfmt.Println("FAIL: harapan 401, dapat", kode)
\t}
}`,
    solutionHint: 'Pastikan hasil pengujian mencetak PASS TestTambahProdukTanpaToken: dapat 401.',
    exercisePrompt: 'Latihan 27 (Ujian Akhir): Jalankan simulasi httptest di atas untuk menyelesaikan seluruh petualangan GopherQuest!',
    expectedOutputIncludes: ['PASS TestTambahProdukTanpaToken: dapat 401'],
    validationRules: {
      mustContain: ['http.StatusUnauthorized'],
      description: 'Gunakan http.StatusUnauthorized untuk validasi test.',
    },
  },
];
