import { Stage } from '../types/game';

export const STAGES_PART_1: Stage[] = [
  {
    id: 'bab-1',
    chapter: 1,
    worldId: 1,
    title: 'Mengenal Go & Halo Dunia',
    subtitle: 'Bab 1 • Bahasa Terkompilasi & package main',
    xpReward: 50,
    coinReward: 15,
    storyBrief: 'Selamat datang di GopherQuest! Sebelum menjelajah jauh, nyalakan mesin Go pertamamu dengan mencetak pesan ke layar.',
    material: [
      'Go (Golang) dibuat di Google (2009) oleh Robert Griesemer, Rob Pike, dan Ken Thompson. Go adalah bahasa terkompilasi, bertipe statis, dan memiliki garbage collector.',
      'Baris package main menandakan berkas ini adalah program yang dapat dijalankan. import "fmt" mengambil paket bawaan untuk mencetak teks, dan func main() adalah titik awal program.',
    ],
    keyTakeaway: 'Setiap program Go yang bisa dijalankan wajib memiliki package main dan func main().',
    simulationType: 'hello-compile',
    simulationSteps: [
      {
        label: '1. Kode Sumber (main.go)',
        explanation: 'Kita menulis kode Go di dalam berkas main.go dengan package main.',
        highlightCode: 'package main\nfunc main() { fmt.Println("Halo, Go!") }',
        visualState: { nodes: ['main.go', 'Compiler Go'] },
      },
      {
        label: '2. Kompilasi Cepat',
        explanation: 'go build / go run mengubah kode sumber menjadi program mesin yang siap jalan.',
        highlightCode: 'go run main.go',
        visualState: { nodes: ['main.go', 'Binary Mesin', 'Eksekusi'] },
      },
      {
        label: '3. Output Terminal',
        explanation: 'func main() dijalankan dan fmt.Println mencetak teks ke layar.',
        visualState: { nodes: ['Output: Halo, Go!'] },
      },
    ],
    starterCode: `package main

import "fmt"

func main() {
\t// Latihan 1: Cetak nama, asal kota, dan alasan belajar Go di baris terpisah
\tfmt.Println("Nama: Newsem Aborneo")
\t
}`,
    solutionHint: 'Gunakan 3 baris fmt.Println(...) untuk mencetak nama, asal kota, dan alasan belajar Go.',
    exercisePrompt: 'Latihan 1: Cetak nama Anda, asal kota, dan alasan belajar Go, masing-masing di baris terpisah menggunakan fmt.Println.',
    validationRules: {
      mustContain: ['package main', 'func main()', 'fmt.Println'],
      description: 'Kode harus menggunakan package main, func main(), dan fmt.Println.',
    },
  },
  {
    id: 'bab-2',
    chapter: 2,
    worldId: 1,
    title: 'Variabel, Tipe Data & Konstanta',
    subtitle: 'Bab 2 • var, :=, int, float64, string, bool',
    xpReward: 60,
    coinReward: 15,
    storyBrief: 'Di Lembah Dasar, kamu harus menyimpan data dengan rapi ke dalam kotak memori bertipe statis.',
    material: [
      'Gunakan var untuk deklarasi eksplisit, atau := di dalam fungsi agar Go menebak tipenya otomatis. Variabel yang belum diisi mendapat zero value (0, "", false).',
      'Go tidak mengubah tipe secara diam-diam. Untuk mengalikan int dan float64, konversi dulu dengan float64(jumlah). Konstanta (const) nilainya tetap.',
    ],
    keyTakeaway: 'Variabel lokal yang dideklarasikan tapi tidak dipakai akan membuat kompilasi gagal!',
    simulationType: 'memory-box',
    simulationSteps: [
      {
        label: 'Deklarasi Eksplisit & Zero Value',
        explanation: 'var umur int tanpa nilai otomatis bernilai 0 (zero value).',
        highlightCode: 'var nama string = "Budi"\nvar umur int',
        visualState: {
          boxes: [
            { name: 'nama', type: 'string', value: '"Budi"', active: true },
            { name: 'umur', type: 'int', value: '0', active: false },
          ],
        },
      },
      {
        label: 'Short Declaration (:=)',
        explanation: ':= menebak tipe otomatis. harga menjadi float64 dan jumlah menjadi int.',
        highlightCode: 'harga := 15000.0\njumlah := 3',
        visualState: {
          boxes: [
            { name: 'harga', type: 'float64', value: '15000.0', active: true },
            { name: 'jumlah', type: 'int', value: '3', active: true },
          ],
        },
      },
      {
        label: 'Konversi Tipe Eksplisit',
        explanation: 'float64(jumlah) mengubah int menjadi float64 agar bisa dikalikan dengan harga.',
        highlightCode: 'total := harga * float64(jumlah)',
        visualState: {
          boxes: [
            { name: 'total', type: 'float64', value: '45000.0', active: true },
          ],
        },
      },
    ],
    starterCode: `package main

import "fmt"

func main() {
\t// Latihan 2: Hitung luas dan keliling persegi panjang (float64)
\tpanjang := 10.5
\tlebar := 4.0

\t// Tulis perhitungan luas dan keliling di bawah ini
\tfmt.Println("Panjang:", panjang, "Lebar:", lebar)
}`,
    solutionHint: 'luas := panjang * lebar dan keliling := 2 * (panjang + lebar), lalu cetak dengan fmt.Println.',
    exercisePrompt: 'Latihan 2: Buat program penghitung luas dan keliling persegi panjang dengan variabel panjang dan lebar bertipe float64.',
    validationRules: {
      mustContain: ['panjang', 'lebar', 'fmt.Print'],
      description: 'Hitung dan cetak luas serta keliling menggunakan panjang dan lebar.',
    },
  },
  {
    id: 'bab-3',
    chapter: 3,
    worldId: 1,
    title: 'Operator & Input Pengguna',
    subtitle: 'Bab 3 • Aritmetika, Logika & Konversi Suhu',
    xpReward: 60,
    coinReward: 15,
    storyBrief: 'Pelajari cara menghitung dengan operator Go dan mengubah suhu Celsius ke Fahrenheit.',
    material: [
      'Operator aritmetika: +, -, *, /, %. Pembagian dua int menghasilkan int (7 / 2 = 3). Operator logika: && (dan), || (atau), ! (bukan).',
      'Untuk membaca input di terminal lokal, gunakan fmt.Scan(&variabel) atau bufio.Scanner. Di sandbox web, kita bisa langsung menguji dengan variabel.',
    ],
    keyTakeaway: 'Gunakan bilangan pecahan (9.0 / 5.0) agar pembagian tidak terpotong menjadi bilangan bulat.',
    simulationType: 'operator-flow',
    simulationSteps: [
      {
        label: 'Pembagian Integer vs Float',
        explanation: '7 / 2 menghasilkan 3, sedangkan 7.0 / 2.0 menghasilkan 3.5.',
        highlightCode: '7 / 2 == 3  |  7.0 / 2.0 == 3.5',
        visualState: { nodes: ['7 / 2', 'Hasil: 3 (int)'] },
      },
      {
        label: 'Rumus Konversi Suhu',
        explanation: 'F = C * 9.0 / 5.0 + 32.0',
        highlightCode: 'fahrenheit := celsius*9.0/5.0 + 32',
        visualState: { nodes: ['C = 30.0', '× 9/5 + 32', 'F = 86.0'] },
      },
    ],
    starterCode: `package main

import "fmt"

func main() {
\t// Latihan 3: Konversi suhu Celsius ke Fahrenheit (F = C * 9/5 + 32)
\tcelsius := 30.0
\t// Hitung fahrenheit di bawah ini
\t
\tfmt.Println("Celsius:", celsius)
}`,
    solutionHint: 'fahrenheit := celsius*9.0/5.0 + 32 lalu fmt.Println("Fahrenheit:", fahrenheit)',
    exercisePrompt: 'Latihan 3: Hitung suhu Fahrenheit dari variabel celsius dengan rumus F = C × 9/5 + 32 dan tampilkan hasilnya.',
    validationRules: {
      mustContain: ['32', 'fmt.Print'],
      description: 'Gunakan rumus konversi ke Fahrenheit dan cetak hasilnya.',
    },
  },
  {
    id: 'bab-4',
    chapter: 4,
    worldId: 1,
    title: 'Percabangan (if & switch)',
    subtitle: 'Bab 4 • Mengambil Keputusan di Kode',
    xpReward: 70,
    coinReward: 20,
    storyBrief: 'Gerbang logika menghadang! Gunakan if/else dan switch untuk memilih jalur yang tepat.',
    material: [
      'Pada if di Go, kondisi tidak perlu tanda kurung (), tapi kurung kurawal { wajib di baris yang sama.',
      'Pada switch, setiap case otomatis berhenti (tidak perlu break). Kamu juga bisa menggabungkan beberapa nilai dalam satu case.',
    ],
    keyTakeaway: 'switch di Go otomatis berhenti setelah case yang cocok selesai dijalankan.',
    simulationType: 'branch-gate',
    simulationSteps: [
      {
        label: 'Evaluasi Kondisi if',
        explanation: 'Program memeriksa kondisi dari atas ke bawah.',
        highlightCode: 'if nilai >= 85 { ... } else if nilai >= 70 { ... }',
        visualState: { nodes: ['nilai = 78', '78 >= 85? (Salah)', '78 >= 70? (Benar) → Cetak B'] },
      },
      {
        label: 'Switch Case Tanpa Break',
        explanation: 'switch mencocokkan operator (+, -, *, /) dengan rapi.',
        highlightCode: 'switch op { case "+": ... case "/": ... }',
        visualState: { nodes: ['op = "/"', 'Cek b == 0?', 'Cetak Hasil'] },
      },
    ],
    starterCode: `package main

import "fmt"

func main() {
\t// Latihan 4: Kalkulator sederhana dengan switch
\ta, b := 10.0, 0.0
\top := "/"

\tswitch op {
\tcase "+":
\t\tfmt.Println(a + b)
\tcase "-":
\t\tfmt.Println(a - b)
\tcase "*":
\t\tfmt.Println(a * b)
\tcase "/":
\t\t// Cek jika b == 0 di sini!
\t\tfmt.Println(a / b)
\tdefault:
\t\tfmt.Println("Operator tidak dikenal")
\t}
}`,
    solutionHint: 'Di dalam case "/", tambahkan if b == 0 { fmt.Println("Tidak bisa dibagi nol") } else { fmt.Println(a / b) }.',
    exercisePrompt: 'Latihan 4: Lengkapi kalkulator switch di atas agar menampilkan pesan error jika membagi dengan nol (b == 0).',
    validationRules: {
      mustContain: ['switch', 'b == 0'],
      description: 'Tambahkan pengecekan b == 0 pada case "/".',
    },
  },
  {
    id: 'bab-5',
    chapter: 5,
    worldId: 1,
    title: 'Perulangan (for & range)',
    subtitle: 'Bab 5 • Satu Kata Kunci untuk Semua Loop',
    xpReward: 75,
    coinReward: 20,
    storyBrief: 'Lintasi jalur angka! Go hanya punya satu kata kunci perulangan: for.',
    material: [
      'for bisa ditulis dalam bentuk klasik (for i := 1; i <= 5; i++), bentuk while (for n > 0), atau infinite loop (for { ... }).',
      'Gunakan continue untuk melompati putaran dan break untuk menghentikan loop.',
    ],
    keyTakeaway: 'Go hanya memiliki for untuk semua jenis perulangan.',
    simulationType: 'loop-track',
    simulationSteps: [
      {
        label: 'Putaran 1 (i = 1)',
        explanation: 'Kondisi 1 <= 5 bernilai TRUE. Gopher melangkah dan menjalankan blok loop.',
        highlightCode: 'for i := 1; i <= 5; i++',
        visualState: { items: [1, 2, 3, 4, 5], activeIdx: 0, condition: '1 <= 5', passed: true },
      },
      {
        label: 'Putaran 3 (i = 3)',
        explanation: 'Kondisi 3 <= 5 bernilai TRUE. Gopher terus maju.',
        highlightCode: 'for i := 1; i <= 5; i++',
        visualState: { items: [1, 2, 3, 4, 5], activeIdx: 2, condition: '3 <= 5', passed: true },
      },
      {
        label: 'Putaran 5 (i = 5)',
        explanation: 'Kondisi 5 <= 5 bernilai TRUE. Putaran terakhir sebelum i menjadi 6.',
        highlightCode: 'for i := 1; i <= 5; i++',
        visualState: { items: [1, 2, 3, 4, 5], activeIdx: 4, condition: '5 <= 5', passed: true },
      },
      {
        label: 'Selesai (i = 6)',
        explanation: 'Kondisi 6 <= 5 bernilai FALSE. Loop berhenti!',
        highlightCode: '// keluar dari loop',
        visualState: { items: [1, 2, 3, 4, 5], activeIdx: 5, condition: '6 <= 5', passed: false },
      },
    ],
    starterCode: `package main

import "fmt"

func main() {
\t// Latihan 5: Buat FizzBuzz dari 1 sampai 15 (atau 50)
\tfor i := 1; i <= 15; i++ {
\t\t// Kelipatan 3 & 5 -> FizzBuzz, kelipatan 3 -> Fizz, kelipatan 5 -> Buzz
\t\tfmt.Println(i)
\t}
}`,
    solutionHint: 'Cek i%15 == 0 dulu, lalu i%3 == 0, lalu i%5 == 0, sisanya cetak i.',
    exercisePrompt: 'Latihan 5: Buat FizzBuzz dari 1 sampai 15 (kelipatan 3 cetak Fizz, kelipatan 5 cetak Buzz, kelipatan keduanya cetak FizzBuzz).',
    expectedOutputIncludes: ['Fizz', 'Buzz', 'FizzBuzz'],
    validationRules: {
      mustContain: ['for', 'FizzBuzz'],
      description: 'Gunakan for loop dan cetak Fizz, Buzz, serta FizzBuzz.',
    },
  },
  {
    id: 'bab-6',
    chapter: 6,
    worldId: 1,
    title: 'Boss World 1: Fungsi & Multiple Return',
    subtitle: 'Bab 6 • Fungsi, Variadik, Closure & defer',
    xpReward: 100,
    coinReward: 35,
    isBoss: true,
    storyBrief: 'Boss Stage World 1! Bangun mesin fungsi yang bisa mengembalikan banyak nilai sekaligus.',
    material: [
      'Fungsi di Go bisa mengembalikan lebih dari satu nilai, misalnya (float64, bool).',
      'Fungsi variadik memakai ... untuk menerima banyak argumen. defer menunda eksekusi sampai fungsi selesai.',
    ],
    keyTakeaway: 'Multiple return values adalah cara standar Go mengembalikan hasil sekaligus status/error.',
    simulationType: 'function-machine',
    simulationSteps: [
      {
        label: 'Input Variadik (...float64)',
        explanation: 'Banyak angka dikirim sekaligus ke dalam fungsi statistik.',
        highlightCode: 'statistik(10, 20, 30)',
        visualState: { nodes: ['Input: 10, 20, 30', 'Fungsi statistik()'] },
      },
      {
        label: 'Multiple Return Values',
        explanation: 'Fungsi mengembalikan 3 nilai sekaligus: min, max, dan rata-rata.',
        highlightCode: 'return min, max, rata',
        visualState: { nodes: ['min: 10', 'max: 30', 'rata: 20'] },
      },
    ],
    starterCode: `package main

import "fmt"

// Latihan 6: Lengkapi fungsi statistik(angka ...float64) (float64, float64, float64)
func statistik(angka ...float64) (float64, float64, float64) {
\tif len(angka) == 0 {
\t\treturn 0, 0, 0
\t}
\tmin, max, total := angka[0], angka[0], 0.0
\tfor _, v := range angka {
\t\t// Lengkapi logika min, max, dan total di sini
\t\ttotal += v
\t}
\treturn min, max, total / float64(len(angka))
}

func main() {
\tmin, max, rata := statistik(10, 5, 20, 15)
\tfmt.Println("Min:", min, "Max:", max, "Rata:", rata)
}`,
    solutionHint: 'Di dalam loop: if v < min { min = v } dan if v > max { max = v }.',
    exercisePrompt: 'Latihan 6: Lengkapi fungsi statistik(angka ...float64) agar mengembalikan nilai terkecil, terbesar, dan rata-rata.',
    expectedOutputIncludes: ['Min: 5', 'Max: 20'],
    validationRules: {
      mustContain: ['func statistik', 'return'],
      description: 'Lengkapi logika min dan max di dalam fungsi statistik.',
    },
  },
  // WORLD 2
  {
    id: 'bab-7',
    chapter: 7,
    worldId: 2,
    title: 'Array & Slice',
    subtitle: 'Bab 7 • len, cap, append & copy',
    xpReward: 70,
    coinReward: 20,
    storyBrief: 'Selamat datang di Kota Struktur Data! Pelajari bagaimana Slice mengelola memori secara dinamis.',
    material: [
      'Array panjangnya tetap ([3]int), sedangkan Slice ([]int) bisa bertambah panjang dengan append().',
      'Memotong slice (s[1:3]) masih berbagi memori dengan slice asalnya. Gunakan copy() untuk salinan terpisah.',
    ],
    keyTakeaway: 'Selalu tampung kembali hasil append: s = append(s, item).',
    simulationType: 'slice-memory',
    simulationSteps: [
      {
        label: 'Slice Awal',
        explanation: 'Slice dibuat dengan len=3, cap=3.',
        highlightCode: 's := []string{"Beras", "Gula", "Kopi"}',
        visualState: { nodes: ['[0] Beras', '[1] Gula', '[2] Kopi'] },
      },
      {
        label: 'Menghapus Elemen Tengah',
        explanation: 's = append(s[:1], s[2:]...) menggabungkan elemen sebelum dan sesudah indeks 1.',
        highlightCode: 's = append(s[:1], s[2:]...)',
        visualState: { nodes: ['[0] Beras', '[1] Kopi'] },
      },
    ],
    starterCode: `package main

import "fmt"

func main() {
\t// Latihan 7: Daftar belanja berbasis slice
\tbelanja := []string{"Beras", "Gula", "Kopi"}
\tbelanja = append(belanja, "Teh")

\t// Hapus indeks 1 ("Gula") menggunakan append(belanja[:1], belanja[2:]...)
\t
\tfmt.Println(belanja)
}`,
    solutionHint: 'Tambahkan: belanja = append(belanja[:1], belanja[2:]...)',
    exercisePrompt: 'Latihan 7: Tambahkan barang ke slice lalu hapus elemen indeks ke-1 ("Gula") menggunakan append.',
    expectedOutputIncludes: ['Beras', 'Kopi', 'Teh'],
    validationRules: {
      mustContain: ['append('],
      description: 'Gunakan append untuk menambah dan menghapus elemen slice.',
    },
  },
  {
    id: 'bab-8',
    chapter: 8,
    worldId: 2,
    title: 'Map (Kamus Data)',
    subtitle: 'Bab 8 • Key-Value, make & Comma-Ok Idiom',
    xpReward: 70,
    coinReward: 20,
    storyBrief: 'Simpan pasangan nama dan nomor telepon dengan cepat menggunakan Map!',
    material: [
      'Map menyimpan pasangan kunci-nilai. Buat dengan make(map[string]string) atau literal.',
      'Gunakan val, ada := m[kunci] untuk mengecek apakah kunci benar-benar ada di dalam map.',
    ],
    keyTakeaway: 'Jangan pernah menulis ke map yang masih nil; inisialisasi dulu dengan make().',
    simulationType: 'map-dictionary',
    simulationSteps: [
      {
        label: 'Membuat & Mengisi Map',
        explanation: 'kontak["Budi"] = "081234" menyimpan data berdasarkan kunci "Budi".',
        highlightCode: 'kontak := map[string]string{"Budi": "081234"}',
        visualState: { nodes: ['"Budi" → "081234"'] },
      },
      {
        label: 'Cek Keberadaan Kunci',
        explanation: 'Comma-ok idiom memastikan apakah kunci ditemukan.',
        highlightCode: 'if no, ada := kontak["Budi"]; ada { ... }',
        visualState: { nodes: ['Cari "Budi"', 'ada = true', 'no = "081234"'] },
      },
    ],
    starterCode: `package main

import "fmt"

func main() {
\t// Latihan 8: Buku telepon sederhana
\tkontak := make(map[string]string)
\tkontak["Budi"] = "08123456789"
\tkontak["Siti"] = "08987654321"

\t// Cari kontak "Budi" dengan val, ada := kontak["Budi"] dan hapus "Siti"
\t
\tfmt.Println(kontak)
}`,
    solutionHint: 'Gunakan delete(kontak, "Siti") dan if no, ada := kontak["Budi"]; ada { fmt.Println(no) }.',
    exercisePrompt: 'Latihan 8: Cari kontak "Budi" menggunakan bentuk dua nilai (val, ada) lalu hapus "Siti" dengan delete().',
    validationRules: {
      mustContain: ['delete(', 'kontak["Budi"]'],
      description: 'Cari kontak "Budi" dan hapus "Siti" dari map.',
    },
  },
  {
    id: 'bab-9',
    chapter: 9,
    worldId: 2,
    title: 'String, Byte & Rune',
    subtitle: 'Bab 9 • UTF-8, strings & strconv',
    xpReward: 70,
    coinReward: 20,
    storyBrief: 'Pecahkan teka-teki Palindrom dengan memahami perbedaan byte dan rune di Go.',
    material: [
      'String di Go adalah deretan byte UTF-8. len(s) menghitung byte, sedangkan len([]rune(s)) menghitung jumlah karakter.',
      'Gunakan paket strings (ToLower, Contains, Split) dan strings.Builder untuk menggabungkan teks secara efisien.',
    ],
    keyTakeaway: 'Gunakan []rune(s) saat memanipulasi karakter Unicode agar aman.',
    simulationType: 'rune-bytes',
    simulationSteps: [
      {
        label: 'Konversi ke Huruf Kecil & Rune',
        explanation: 'strings.ToLower("Katak") menjadi "katak", lalu diubah ke []rune.',
        highlightCode: 'r := []rune(strings.ToLower(s))',
        visualState: { nodes: ['"Katak"', '"katak"', "['k','a','t','a','k']"] },
      },
      {
        label: 'Bandingkan Depan & Belakang',
        explanation: 'r[0] == r[4] ("k" == "k"), r[1] == r[3] ("a" == "a") → Palindrom!',
        visualState: { nodes: ['k == k', 'a == a', 'Palindrom: true'] },
      },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"strings"
)

func isPalindrom(s string) bool {
\tr := []rune(strings.ToLower(s))
\t// Bandingkan dari depan dan belakang
\tfor i := 0; i < len(r)/2; i++ {
\t\tif r[i] != r[len(r)-1-i] {
\t\t\treturn false
\t\t}
\t}
\treturn true
}

func main() {
\tfmt.Println("Katak:", isPalindrom("Katak"))
\tfmt.Println("Golang:", isPalindrom("Golang"))
}`,
    solutionHint: 'Kode sudah hampir lengkap! Jalankan dan uji dengan kata lain seperti "Kasur Rusak" atau "Malam".',
    exercisePrompt: 'Latihan 9: Uji fungsi isPalindrom di atas dan tambahkan 1 kata uji baru di main().',
    expectedOutputIncludes: ['Katak: true', 'Golang: false'],
    validationRules: {
      mustContain: ['isPalindrom', 'strings.ToLower'],
      description: 'Panggil isPalindrom pada beberapa kata.',
    },
  },
  {
    id: 'bab-10',
    chapter: 10,
    worldId: 2,
    title: 'Pointer (* dan &)',
    subtitle: 'Bab 10 • Alamat Memori & Mengubah Nilai Asli',
    xpReward: 85,
    coinReward: 25,
    storyBrief: 'Salah satu kekuatan utama Go: Pointer! Ubah nilai variabel asli langsung dari alamat memorinya.',
    material: [
      'Tanda & mengambil alamat memori variabel, sedangkan * mengakses nilai di alamat tersebut.',
      'Secara bawaan Go menyalin nilai (pass by value). Kirim pointer (*int) agar fungsi bisa mengubah variabel asli.',
    ],
    keyTakeaway: 'Selalu cek if p != nil sebelum mengakses *p agar tidak panic.',
    simulationType: 'pointer-arrow',
    simulationSteps: [
      {
        label: 'Variabel x di Memori',
        explanation: 'x bernilai 10 dan berada di alamat memori 0xc001.',
        highlightCode: 'x := 10',
        visualState: { addr: '0xc001', val: '10', ptrActive: false },
      },
      {
        label: 'Pointer p Menunjuk ke x',
        explanation: 'p := &x menyimpan alamat 0xc001.',
        highlightCode: 'p := &x',
        visualState: { addr: '0xc001', val: '10', ptrActive: true },
      },
      {
        label: 'Ubah Nilai Lewat Pointer',
        explanation: '*p = 100 mengubah nilai di alamat 0xc001, sehingga x ikut menjadi 100!',
        highlightCode: '*p = 100',
        visualState: { addr: '0xc001', val: '100', ptrActive: true },
      },
    ],
    starterCode: `package main

import "fmt"

// Latihan 10: Buat fungsi tukar(a, b *int) yang menukar isi dua variabel
func tukar(a, b *int) {
\t// Tulis kode penukaran di sini
}

func main() {
\tx, y := 10, 25
\ttukar(&x, &y)
\tfmt.Println("x:", x, "y:", y) // Harapan: x: 25 y: 10
}`,
    solutionHint: 'Di dalam tukar: *a, *b = *b, *a',
    exercisePrompt: 'Latihan 10: Lengkapi fungsi tukar(a, b *int) agar nilai x dan y tertukar.',
    expectedOutputIncludes: ['x: 25 y: 10'],
    validationRules: {
      mustContain: ['*a', '*b'],
      description: 'Tukar nilai menggunakan dereference pointer *a dan *b.',
    },
  },
  {
    id: 'bab-11',
    chapter: 11,
    worldId: 2,
    title: 'Struct & Method',
    subtitle: 'Bab 11 • Cetakan Data & Receiver Pointer',
    xpReward: 85,
    coinReward: 25,
    storyBrief: 'Buat tipe datamu sendiri dengan Struct dan tempelkan perilaku (Method) padanya.',
    material: [
      'Struct mengelompokkan beberapa field data. Method adalah fungsi yang melekat pada struct.',
      'Gunakan pointer receiver (r *RekeningBank) jika method perlu mengubah data field di dalam struct.',
    ],
    keyTakeaway: 'Go menggunakan komposisi (embedding) alih-alih pewarisan (inheritance).',
    simulationType: 'struct-blueprint',
    simulationSteps: [
      {
        label: 'Membuat Instance Struct',
        explanation: 'RekeningBank dibuat dengan saldo awal 100000.',
        highlightCode: 'rek := RekeningBank{Saldo: 100000}',
        visualState: { nodes: ['RekeningBank', 'Saldo: 100000'] },
      },
      {
        label: 'Memanggil Pointer Method',
        explanation: 'rek.Setor(50000) mengubah Saldo asli menjadi 150000.',
        highlightCode: 'rek.Setor(50000)',
        visualState: { nodes: ['Saldo: 100000', '+ 50000', 'Saldo: 150000'] },
      },
    ],
    starterCode: `package main

import "fmt"

type RekeningBank struct {
\tSaldo int
}

func (r *RekeningBank) Setor(jumlah int) {
\tif jumlah > 0 {
\t\tr.Saldo += jumlah
\t}
}

// Latihan 11: Tambahkan method Tarik(jumlah int) bool
func (r *RekeningBank) Tarik(jumlah int) bool {
\t// Penarikan tidak boleh melebihi saldo
\treturn false
}

func main() {
\trek := RekeningBank{Saldo: 100000}
\trek.Setor(50000)
\tberhasil := rek.Tarik(30000)
\tfmt.Println("Tarik berhasil:", berhasil, "Saldo:", rek.Saldo)
}`,
    solutionHint: 'if jumlah <= 0 || jumlah > r.Saldo { return false }; r.Saldo -= jumlah; return true',
    exercisePrompt: 'Latihan 11: Lengkapi method Tarik pada RekeningBank agar tidak bisa menarik melebihi saldo.',
    expectedOutputIncludes: ['Tarik berhasil: true', 'Saldo: 120000'],
    validationRules: {
      mustContain: ['r.Saldo'],
      description: 'Kurangi r.Saldo jika jumlah valid dan tidak melebihi saldo.',
    },
  },
  {
    id: 'bab-12',
    chapter: 12,
    worldId: 2,
    title: 'Interface & Polimorfisme',
    subtitle: 'Bab 12 • Kontrak Method Tanpa implements',
    xpReward: 85,
    coinReward: 25,
    storyBrief: 'Hubungkan berbagai bentuk struct dengan satu kontrak universal: Interface!',
    material: [
      'Interface adalah daftar method. Tipe apa pun yang memiliki semua method tersebut otomatis memenuhi interface tanpa kata kunci implements.',
      'Tipe any (interface kosong) bisa menampung nilai apa saja.',
    ],
    keyTakeaway: 'Interface di Go dipenuhi secara implisit (duck typing yang aman saat kompilasi).',
    simulationType: 'interface-plug',
    simulationSteps: [
      {
        label: 'Kontrak Interface Bangun',
        explanation: 'Setiap tipe yang punya Luas() float64 otomatis menjadi Bangun.',
        highlightCode: 'type Bangun interface { Luas() float64 }',
        visualState: { nodes: ['Interface Bangun', 'PersegiPanjang', 'Lingkaran'] },
      },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"math"
)

type Bangun interface {
\tLuas() float64
}

type PersegiPanjang struct{ P, L float64 }
func (pp PersegiPanjang) Luas() float64 { return pp.P * pp.L }

// Latihan 12: Buat struct Lingkaran{ R float64 } dan method Luas()
type Lingkaran struct{ R float64 }

func main() {
\tvar b Bangun = PersegiPanjang{P: 5, L: 4}
\tfmt.Println("Luas Persegi Panjang:", b.Luas())
\t_ = math.Pi
}`,
    solutionHint: 'func (l Lingkaran) Luas() float64 { return math.Pi * l.R * l.R }',
    exercisePrompt: 'Latihan 12: Implementasikan method Luas() untuk struct Lingkaran dan cetak luasnya.',
    validationRules: {
      mustContain: ['Lingkaran', 'Luas()'],
      description: 'Tambahkan method Luas() pada Lingkaran.',
    },
  },
  {
    id: 'bab-13',
    chapter: 13,
    worldId: 2,
    title: 'Boss World 2: Penanganan Error',
    subtitle: 'Bab 13 • error, errors.New, errors.Is & %w',
    xpReward: 110,
    coinReward: 40,
    isBoss: true,
    storyBrief: 'Boss Stage World 2! Di Go, tidak ada try-catch. Tangani error sebagai nilai yang eksplisit.',
    material: [
      'Fungsi mengembalikan error sebagai nilai terakhir. Pemanggil wajib mengecek if err != nil.',
      'Gunakan errors.New() untuk error tetap, dan fmt.Errorf("...: %w", err) untuk membungkus error.',
    ],
    keyTakeaway: 'Errors are values — tangani error secara langsung, jangan diabaikan.',
    simulationType: 'error-return',
    simulationSteps: [
      {
        label: 'Fungsi Mengembalikan Error',
        explanation: 'Jika jumlah <= 0 atau > stok, fungsi mengembalikan error, bukan panic.',
        highlightCode: 'if n > stok { return ErrStokHabis }',
        visualState: { nodes: ['pesan(2, 5)', '5 > 2', 'Return ErrStokHabis'] },
      },
      {
        label: 'Pengecekan dengan errors.Is',
        explanation: 'Pemanggil memeriksa jenis error dengan errors.Is(err, ErrStokHabis).',
        highlightCode: 'if errors.Is(err, ErrStokHabis) { ... }',
        visualState: { nodes: ['err != nil', 'errors.Is() == true', 'Tangani dengan aman'] },
      },
    ],
    starterCode: `package main

import (
\t"errors"
\t"fmt"
)

var ErrSaldoKurang = errors.New("saldo tidak cukup")

func tarik(saldo, jumlah int) (int, error) {
\tif jumlah <= 0 {
\t\treturn saldo, errors.New("jumlah tidak valid")
\t}
\tif jumlah > saldo {
\t\treturn saldo, ErrSaldoKurang
\t}
\treturn saldo - jumlah, nil
}

func main() {
\tsisa, err := tarik(50000, 75000)
\tif err != nil {
\t\tfmt.Println("Gagal:", err)
\t\treturn
\t}
\tfmt.Println("Sisa saldo:", sisa)
}`,
    solutionHint: 'Coba ubah jumlah penarikan menjadi 20000 untuk melihat alur suksesnya juga.',
    exercisePrompt: 'Latihan 13: Jalankan kode penanganan error di atas dan pastikan pesan error muncul dengan jelas.',
    expectedOutputIncludes: ['Gagal: saldo tidak cukup'],
    validationRules: {
      mustContain: ['errors.New', 'if err != nil'],
      description: 'Gunakan errors.New dan pengecekan err != nil.',
    },
  },
];
