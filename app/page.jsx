"use client";
import { useState, useRef } from "react";

const materials = {
  basic: {
    title: "Memahami AI dari nol.",
    tag: "Terai Learn · Dasar AI",
    body: (
      <>
        <p>
          Artificial Intelligence (AI) adalah bidang komputasi yang
          mengembangkan sistem untuk mengerjakan tugas yang biasanya membutuhkan
          kemampuan manusia, seperti mengenali pola, memahami bahasa, atau
          membuat prediksi.
        </p>
        <h3>AI, machine learning, dan deep learning</h3>
        <p>
          AI adalah bidang yang luas. Machine learning adalah pendekatan yang
          menggunakan data untuk menemukan pola. Deep learning merupakan cabang
          machine learning yang menggunakan jaringan saraf berlapis.
        </p>
        <h3>Contoh sehari-hari</h3>
        <div className="example">
          Sistem klasifikasi email mempelajari pola pesan untuk membantu
          membedakan spam dan email biasa. Prediksi dapat salah, sehingga
          pengguna tetap perlu memeriksa hasilnya.
        </div>
        <h3>Mulai belajar</h3>
        <p>
          Kenali masalah yang ingin dipecahkan, pahami kualitas data, lalu
          evaluasi hasil dengan contoh yang belum pernah dilihat model.
        </p>
      </>
    ),
  },
  prompt: {
    title: "Prompt yang lebih efektif.",
    tag: "Terai Learn · Praktik AI",
    body: (
      <>
        <p>
          Prompt adalah instruksi yang diberikan kepada sistem AI. Instruksi
          yang baik menyatakan tujuan, konteks, batasan, dan format keluaran
          yang dibutuhkan.
        </p>
        <h3>Empat bagian sebuah prompt</h3>
        <ul>
          <li>Tujuan: apa yang ingin dihasilkan?</li>
          <li>Konteks: informasi apa yang perlu dipahami?</li>
          <li>Batasan: apa yang harus dihindari?</li>
          <li>Format: seperti apa hasil yang dapat digunakan?</li>
        </ul>
        <div className="example">
          Contoh: Jelaskan machine learning kepada mahasiswa semester pertama
          dalam 3 paragraf. Gunakan contoh klasifikasi gambar dan hindari
          istilah teknis tanpa penjelasan.
        </div>
        <h3>Periksa dan iterasi</h3>
        <p>
          Periksa fakta, lengkapi konteks yang kurang, dan minta revisi
          spesifik. Jangan memasukkan kata sandi atau data pribadi ke dalam
          prompt.
        </p>
      </>
    ),
  },
  ethics: {
    title: "Menggunakan AI dengan bijak.",
    tag: "Terai Learn · Etika AI",
    body: (
      <>
        <p>
          AI dapat membantu pekerjaan, tetapi bukan sumber kebenaran yang selalu
          akurat. Gunakan hasilnya sebagai bahan pertimbangan, bukan pengganti
          penilaian manusia.
        </p>
        <h3>Privasi dan persetujuan</h3>
        <p>
          Jangan memasukkan data sensitif tanpa izin, pahami bagaimana layanan
          mengelola data, dan batasi data sesuai kebutuhan.
        </p>
        <h3>Bias dan akurasi</h3>
        <p>
          Data pelatihan dapat membawa kesalahan atau ketimpangan. Uji model
          dengan beragam contoh dan periksa sumber ketika hasil berpengaruh pada
          keputusan penting.
        </p>
        <h3>Kendali manusia</h3>
        <p>
          Pastikan tersedia kesempatan untuk meninjau, mengoreksi, atau menolak
          hasil AI sebelum tindakan nyata dijalankan.
        </p>
      </>
    ),
  },
  pocket: {
    title: "Terai Pocket",
    tag: "Prototype v0.1.1 · Dalam pengembangan",
    body: (
      <>
        <p>
          Terai Pocket adalah aplikasi asisten keuangan pribadi berbasis
          percakapan, dikembangkan oleh Terailab. Prototipe web dapat dijelajahi
          langsung pada Vercel.
        </p>
        <h3>Pengalaman prototipe</h3>
        <div className="example">
          Contoh: “kopi 24rb qris”. Pengguna dapat mencoba pencatatan dengan
          bahasa sehari-hari dan meninjau catatan pada tab Laporan.
        </div>
        <p>
          Antarmuka yang terlihat mencakup anggaran bulanan, grafik kategori,
          pengelolaan transaksi, ekspor CSV, serta opsi input suara, kamera dan
          file. Fungsi pemrosesan AI, dokumen, dan suara masih perlu validasi
          menyeluruh. Prototipe menyatakan bahwa catatan disimpan di perangkat
          pengguna.
        </p>
        <p>
          Terai Pocket bukan layanan perbankan atau penasihat investasi. Jangan
          masukkan data keuangan sensitif untuk mencoba prototipe.
        </p>
        <div className="actions">
          <a
            className="btn"
            href="https://terai-pocket.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Coba prototipe
          </a>
          <a
            className="btn outline"
            href="https://github.com/Terailab/terai-pocket"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lihat GitHub
          </a>
        </div>
      </>
    ),
  },
};

export default function Home() {
  const [open, setOpen] = useState(false),
    [tab, setTab] = useState("chat"),
    [ready, setReady] = useState(false),
    [material, setMaterial] = useState(null);
  const dialog = useRef(null);
  function showMaterial(key) {
    setMaterial(materials[key]);
    dialog.current.showModal();
  }
  function downloadBrief(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const content =
      "BRIEF KOLABORASI TERAI\n\nNama / organisasi: " +
      data.get("name") +
      "\nFokus kebutuhan: " +
      data.get("focus") +
      "\n\nDeskripsi:\n" +
      data.get("details") +
      "\n\nCatatan: Brief ini belum dikirim ke TERAI.";
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "TERAI-brief-kolaborasi.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setReady(true);
  }
  return (
    <>
      <a href="#main" className="skip">
        Lewati navigasi
      </a>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#" aria-label="TERAI beranda">
            <img
              className="terai-logo"
              src="/assets/terai-logo.webp"
              alt=""
              width="34"
              height="34"
            />
            terai.
          </a>
          <button
            className="menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            aria-controls="navlinks"
          >
            {open ? "Tutup" : "Menu"}
          </button>
          <nav
            className={open ? "navlinks open" : "navlinks"}
            onClick={(e) => {
              if (e.target.closest("a")) setOpen(false);
            }}
            id="navlinks"
            aria-label="Navigasi utama"
          >
            <a href="#riset">Riset</a>
            <a href="#produk">Produk</a>
            <a href="#edukasi">Edukasi</a>
            <a href="#berita">Berita</a>
            <a href="#layanan">Layanan</a>
          </nav>
          <a href="#kontak" className="btn nav-cta">
            Mari berkolaborasi
          </a>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div className="wrap">
            <div className="eyebrow">Applied AI Research & Development</div>
            <div className="hero-intro">
              <h1>
                AI yang
                <br />
                <span>berarti.</span>
              </h1>
              <div className="hero-copy">
                <p>
                  Kami meneliti, membangun, dan menerapkan kecerdasan buatan
                  untuk menjawab tantangan nyata. Dari ide hingga solusi yang
                  dapat digunakan semua orang.
                </p>
                <div className="actions">
                  <a href="#riset" className="btn">
                    Jelajahi Terai
                  </a>
                  <a href="#kontak" className="btn outline">
                    Diskusikan proyek
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="axis"></div>
              <div className="structure">
                <div className="core"></div>
                <div
                  className="orbit"
                  style={{ "--rot": "0deg", "--delay": "0s" }}
                ></div>
                <div
                  className="orbit"
                  style={{ "--rot": "30deg", "--delay": "-2s" }}
                ></div>
                <div
                  className="orbit"
                  style={{ "--rot": "60deg", "--delay": "-3s" }}
                ></div>
                <div
                  className="orbit"
                  style={{ "--rot": "90deg", "--delay": "-1s" }}
                ></div>
                <div
                  className="orbit"
                  style={{ "--rot": "120deg", "--delay": "-4s" }}
                ></div>
                <div
                  className="orbit"
                  style={{ "--rot": "150deg", "--delay": "-5s" }}
                ></div>
              </div>
              <span className="node a"></span>
              <span className="node b"></span>
              <span className="node c"></span>
              <div className="art-right">
                RESEARCH / BUILD
                <br />
                LEARN / APPLY
              </div>
              <div className="art-left">
                <strong>
                  Intelligence,
                  <br />
                  with purpose.
                </strong>
                <p>Riset yang terhubung dengan kebutuhan manusia.</p>
              </div>
              <div className="art-caption">TERAI · AI STUDIO</div>
            </div>
            <div className="pillars">
              <a href="#riset">Riset & pengembangan</a>
              <a href="#produk">Produk AI</a>
              <a href="#edukasi">Knowledge hub</a>
              <a href="#layanan">Implementasi AI</a>
            </div>
          </div>
        </section>
        <section className="section" id="riset">
          <div className="wrap">
            <div className="eyebrow">Terai Labs</div>
            <div className="section-head">
              <h2>
                Dari hipotesis.
                <br />
                Menjadi solusi.
              </h2>
              <p>
                Kami mengeksplorasi bagaimana AI dapat diterapkan secara
                bertanggung jawab, lewat eksperimen, prototipe, dan evaluasi di
                setiap tahap pengembangan.
              </p>
            </div>
            <div className="lab-layout">
              <article className="lab-feature">
                <div>
                  <div className="eyebrow">Pendekatan riset</div>
                  <h3>
                    Build. Test.
                    <br />
                    Learn. Repeat.
                  </h3>
                  <p>
                    Memulai dari masalah, memilih metode yang tepat, dan menguji
                    hasil sebelum membangun produk siap pakai.
                  </p>
                </div>
                <div
                  className="diagram"
                  aria-label="Alur riset: masalah, eksperimen, validasi"
                >
                  <span>Masalah</span>
                  <span>Eksperimen</span>
                  <span>Validasi</span>
                </div>
              </article>
              <div className="lab-list">
                <article className="lab-item">
                  <div className="symbol" aria-hidden="true">
                    [·]
                  </div>
                  <div>
                    <h3>Generative AI & agents</h3>
                    <p>
                      Eksplorasi asisten cerdas, pemahaman dokumen, dan otomasi
                      alur kerja berbasis bahasa alami.
                    </p>
                  </div>
                </article>
                <article className="lab-item">
                  <div className="symbol" aria-hidden="true">
                    ∴
                  </div>
                  <div>
                    <h3>Machine learning & analytics</h3>
                    <p>
                      Model prediksi, analisis data, dan sistem pendukung
                      keputusan yang dapat dievaluasi.
                    </p>
                  </div>
                </article>
                <article className="lab-item">
                  <div className="symbol" aria-hidden="true">
                    ⊞
                  </div>
                  <div>
                    <h3>Computer vision</h3>
                    <p>
                      Eksplorasi deteksi objek dan pemahaman visual untuk
                      kebutuhan operasional dan masyarakat.
                    </p>
                  </div>
                </article>
                <article className="lab-item">
                  <div className="symbol" aria-hidden="true">
                    ✓
                  </div>
                  <div>
                    <h3>Responsible AI</h3>
                    <p>
                      Privasi, transparansi, evaluasi model, dan kendali manusia
                      sebagai prinsip pengembangan.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="section product" id="produk">
          <div className="wrap product-grid pocket-grid">
            <div>
              <div className="eyebrow">Terai Products · Prototype v0.1.1</div>
              <h2>
                Terai
                <br />
                Pocket.
              </h2>
              <h3 className="product-tagline">
                Atur uang tanpa ribet.
                <br />
                Tinggal chat, AI yang rekap.
              </h3>
              <p>
                Asisten keuangan pribadi berbasis percakapan. Catat pemasukan
                dan pengeluaran dengan bahasa sehari-hari, kelola anggaran, dan
                pahami pola belanja dari catatanmu.
              </p>
              <ul className="product-features">
                <li>Chat untuk mencatat pemasukan dan pengeluaran</li>
                <li>Anggaran bulanan, jatah harian, dan laporan visual</li>
                <li>Analisis kategori serta pengelolaan catatan</li>
                <li>Opsi input suara, kamera, dan lampiran dalam prototipe</li>
                <li>Ekspor CSV dari tampilan laporan</li>
              </ul>
              <div className="actions">
                <a
                  className="btn"
                  href="https://terai-pocket.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Coba Terai Pocket
                </a>
                <a
                  className="btn outline"
                  href="https://github.com/Terailab/terai-pocket"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
              <button
                className="text-button"
                data-open="pocket"
                onClick={() => showMaterial("pocket")}
              >
                Tentang prototipe
              </button>
            </div>
            <div className="product-demo pocket-demo">
              <div className="pocket-preview">
                <div className="preview-top">
                  <div className="preview-title">
                    <img
                      className="terai-logo pocket-logo"
                      src="/assets/terai-logo.webp"
                      alt=""
                      width="26"
                      height="26"
                    />
                    <div>
                      <strong>Terai Pocket</strong>
                      <small>Desember 2026 · contoh</small>
                    </div>
                  </div>
                  <div
                    className="preview-tabs"
                    role="group"
                    aria-label="Pilih tampilan preview"
                  >
                    <button
                      type="button"
                      data-pocket-tab="chat"
                      aria-pressed={tab === "chat"}
                      onClick={() => setTab("chat")}
                    >
                      Chat
                    </button>
                    <button
                      type="button"
                      data-pocket-tab="report"
                      aria-pressed={tab === "report"}
                      onClick={() => setTab("report")}
                    >
                      Laporan
                    </button>
                  </div>
                </div>
                <div className="pocket-budget">
                  <small>Sisa anggaran</small>
                  <strong>Rp2,4jt</strong>
                  <span>Contoh · Rp472rb/hari</span>
                  <div className="budget-track">
                    <i></i>
                  </div>
                </div>
                <div
                  className="preview-panel"
                  id="pocket-chat"
                  hidden={tab !== "chat"}
                >
                  <div className="assistant-message">
                    <strong>Asisten Pocket</strong>
                    <p>
                      Halo! Cukup ketik pengeluaran atau pemasukanmu dengan
                      bahasa sehari-hari.
                    </p>
                  </div>
                  <div className="example-user">Kopi 24rb QRIS</div>
                  <div className="assistant-message">
                    <strong>Contoh catatan</strong>
                    <div className="transaction-preview">
                      <div>
                        <b>Kopi</b>
                        <small>Makanan & Minuman · QRIS</small>
                      </div>
                      <b>Rp24.000</b>
                    </div>
                  </div>
                  <div className="preview-composer">
                    Ketik catatan pengeluaran…{" "}
                    <span aria-hidden="true">＋</span>
                  </div>
                </div>
                <div
                  className="preview-panel"
                  id="pocket-report"
                  hidden={tab !== "report"}
                >
                  <div className="report-metrics">
                    <div>
                      <small>Uang masuk</small>
                      <strong>Rp6,5jt</strong>
                    </div>
                    <div>
                      <small>Uang keluar</small>
                      <strong>Rp2,1jt</strong>
                    </div>
                  </div>
                  <div
                    className="report-chart"
                    role="img"
                    aria-label="Ilustrasi tren kumulatif pengeluaran contoh, meningkat bertahap selama bulan Desember"
                  >
                    <div className="chart-caption">
                      Jejak pengeluaran bulan ini
                    </div>
                    <div className="chart-plot">
                      <div className="bar" style={{ "--h": "12%" }}></div>
                      <div className="bar" style={{ "--h": "41%" }}></div>
                      <div className="bar" style={{ "--h": "42%" }}></div>
                      <div className="bar" style={{ "--h": "48%" }}></div>
                      <div className="bar" style={{ "--h": "62%" }}></div>
                      <div className="bar" style={{ "--h": "72%" }}></div>
                      <div className="bar" style={{ "--h": "87%" }}></div>
                    </div>
                    <div className="chart-legend">
                      <span>1 Des</span>
                      <span>27 Des</span>
                    </div>
                  </div>
                  <div className="category-preview">
                    <span>Tagihan & Kos</span>
                    <b>72%</b>
                  </div>
                  <div className="category-preview">
                    <span>Belanja</span>
                    <b>9%</b>
                  </div>
                </div>
                <div className="preview-foot">
                  Preview ilustratif · Data contoh · Bukan aplikasi aktif
                </div>
              </div>
              <div className="demo-label">Jelajahi Chat dan Laporan</div>
            </div>
          </div>
        </section>
        <section id="edukasi" className="section">
          <div className="wrap">
            <div className="eyebrow">Terai Learn</div>
            <div className="section-head">
              <h2>AI untuk semua.</h2>
              <p>
                Mulai dari dasar hingga penerapan nyata. Pelajari konsep AI
                dengan contoh yang dekat dengan kehidupan sehari-hari.
              </p>
            </div>
            <div className="cards">
              <button
                className="lesson"
                data-open="basic"
                onClick={() => showMaterial("basic")}
              >
                <div className="lesson-visual">
                  <span className="glyph">AI.</span>
                </div>
                <div className="lesson-body">
                  <span className="meta">Dasar AI · 3 menit</span>
                  <h3>Memahami AI dari nol.</h3>
                  <p>
                    Kenali cara sistem AI belajar dari data dan batas
                    kemampuannya.
                  </p>
                  <span className="more">Baca materi</span>
                </div>
              </button>
              <button
                className="lesson"
                data-open="prompt"
                onClick={() => showMaterial("prompt")}
              >
                <div className="lesson-visual blue">
                  <span className="glyph">&gt;_</span>
                </div>
                <div className="lesson-body">
                  <span className="meta">Praktik AI · 4 menit</span>
                  <h3>Prompt yang lebih efektif.</h3>
                  <p>
                    Susun instruksi yang jelas agar hasil AI lebih relevan dan
                    dapat diperiksa.
                  </p>
                  <span className="more">Baca materi</span>
                </div>
              </button>
              <button
                className="lesson"
                data-open="ethics"
                onClick={() => showMaterial("ethics")}
              >
                <div className="lesson-visual dark">
                  <span className="glyph">[✓]</span>
                </div>
                <div className="lesson-body">
                  <span className="meta">Etika AI · 3 menit</span>
                  <h3>Menggunakan AI dengan bijak.</h3>
                  <p>
                    Kenali risiko privasi, bias, serta pentingnya verifikasi
                    manusia.
                  </p>
                  <span className="more">Baca materi</span>
                </div>
              </button>
            </div>
          </div>
        </section>
        <section id="berita" className="section">
          <div className="wrap">
            <div className="eyebrow">Terai Radar</div>
            <div className="section-head">
              <h2>Perkembangan AI.</h2>
              <p>
                Kurasi awal pengumuman dan sumber resmi industri AI. Arsip
                pilihan, bukan feed berita real-time.
              </p>
            </div>
            <div className="newslist">
              <a
                className="news"
                href="https://openai.com/index/introducing-gpt-5-2/"
                target="_blank"
                rel="noopener"
              >
                <time dateTime="2025-12-11">11 Des 2025</time>
                <div>
                  <h3>OpenAI memperkenalkan GPT-5.2</h3>
                  <div className="source">OpenAI · Pengumuman model</div>
                </div>
                <span className="more">Baca sumber resmi</span>
              </a>
              <a
                className="news"
                href="https://www.anthropic.com/news/claude-opus-4-5"
                target="_blank"
                rel="noopener"
              >
                <time dateTime="2025-11-24">24 Nov 2025</time>
                <div>
                  <h3>Anthropic merilis Claude Opus 4.5</h3>
                  <div className="source">Anthropic · Pengumuman model</div>
                </div>
                <span className="more">Baca sumber resmi</span>
              </a>
            </div>
          </div>
        </section>
        <section id="layanan" className="section services">
          <div className="wrap">
            <div className="eyebrow">Terai Solutions</div>
            <div className="section-head">
              <h2>
                AI untuk
                <br />
                organisasi Anda.
              </h2>
              <p>
                Kami terbuka untuk kolaborasi dengan instansi, perusahaan, dan
                lembaga pendidikan yang ingin mengeksplorasi serta menerapkan AI
                sesuai kebutuhan.
              </p>
            </div>
            <div className="service-grid">
              <article className="service">
                <div className="symbol" aria-hidden="true">
                  [?]
                </div>
                <h3>Konsultasi & strategi AI</h3>
                <p>
                  Identifikasi masalah, kesiapan data, dan peluang penggunaan AI
                  yang realistis.
                </p>
              </article>
              <article className="service">
                <div className="symbol" aria-hidden="true">
                  &gt;_
                </div>
                <h3>Pengembangan aplikasi AI</h3>
                <p>
                  Rancang prototipe dan aplikasi AI khusus, mulai dari chatbot
                  hingga alat bantu operasional.
                </p>
              </article>
              <article className="service">
                <div className="symbol" aria-hidden="true">
                  ∷
                </div>
                <h3>Data analytics & otomasi</h3>
                <p>
                  Ubah data menjadi informasi yang dapat digunakan untuk
                  mendukung keputusan dan mengurangi pekerjaan berulang.
                </p>
              </article>
              <article className="service">
                <div className="symbol" aria-hidden="true">
                  ◎
                </div>
                <h3>Riset & pelatihan AI</h3>
                <p>
                  Eksplorasi metode, uji konsep, dan tingkatkan pemahaman tim
                  tentang penerapan AI.
                </p>
              </article>
            </div>
            <div className="process" aria-label="Tahapan kolaborasi">
              <span>Diskusi kebutuhan</span>
              <span>Studi kelayakan</span>
              <span>Prototipe</span>
              <span>Evaluasi & implementasi</span>
            </div>
          </div>
        </section>
        <section id="kontak" className="section contact">
          <div className="wrap contact-grid">
            <div>
              <div className="eyebrow">Kolaborasi</div>
              <h2>
                Mari wujudkan
                <br />
                ide Anda.
              </h2>
              <p>
                Punya tantangan yang ingin diselesaikan dengan AI? Siapkan brief
                singkat untuk memulai diskusi dengan tim TERAI.
              </p>
            </div>
            <form className="brief" id="brief" onSubmit={downloadBrief}>
              <label>
                Nama / organisasi
                <input
                  name="name"
                  required
                  placeholder="Nama Anda atau organisasi"
                />
              </label>
              <label>
                Fokus kebutuhan
                <select name="focus" required>
                  <option value="">Pilih fokus</option>
                  <option>Konsultasi & strategi AI</option>
                  <option>Pengembangan aplikasi AI</option>
                  <option>Data analytics & otomasi</option>
                  <option>Riset & pelatihan AI</option>
                  <option>Kolaborasi lainnya</option>
                </select>
              </label>
              <label>
                Ceritakan kebutuhan Anda
                <textarea
                  name="details"
                  required
                  placeholder="Masalah, tujuan, dan kebutuhan proyek"
                ></textarea>
              </label>
              <button className="btn" type="submit">
                Unduh brief kolaborasi
              </button>
              <small>
                Formulir ini menghasilkan file brief di perangkat Anda. Data
                tidak dikirim karena kanal kontak resmi belum ditambahkan.
              </small>
              <div
                className={ready ? "notice show" : "notice"}
                role="status"
                id="notice"
              >
                {ready && "Brief siap diunduh. Belum dikirim ke tim TERAI."}
              </div>
            </form>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <a href="#" className="brand" aria-label="TERAI beranda">
            <img
              className="terai-logo"
              src="/assets/terai-logo.webp"
              alt=""
              width="34"
              height="34"
            />
            terai.
          </a>
          <div className="footlinks">
            <a href="#riset">Riset</a>
            <a href="#produk">Produk</a>
            <a href="#edukasi">Edukasi</a>
            <a href="#kontak">Kolaborasi</a>
          </div>
          <p>© 2026 TERAI. AI yang berarti.</p>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        className="dialog"
        id="dialog"
      >
        <button
          className="close"
          onClick={() => dialog.current.close()}
          aria-label="Tutup materi"
        >
          Tutup
        </button>
        <div id="dialog-content">
          {material && (
            <>
              <div className="eyebrow">{material.tag}</div>
              <h2 id="dialog-title">{material.title}</h2>
              {material.body}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
