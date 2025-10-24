# Integrasi deck.gl dengan Maptalks – Temuan & Eksperimen

## 1. Latar Belakang

Deck.gl adalah library WebGL untuk visualisasi data geospasial, sementara Maptalks adalah library untuk peta interaktif berbasis JavaScript. Tujuan eksperimen ini adalah:

* Meneliti apakah **deck.gl** bisa diintegrasikan dengan **maptalks**.
* Mencoba skenario **3 layer**:

  1. Base map (maptalks)
  2. Deck.gl layer
  3. Layer geometries maptalks (marker/polygon)

---

## 2. Mode Integrasi

### 2.1 Overlaid (Layer terpisah)

* Deck.gl di-render di canvas **terpisah** di atas peta maptalks.
* Sinkronisasi **pan/zoom** dilakukan secara manual.
* Stabil, mudah diimplementasikan.
* Tidak mendukung **occlusion 3D** (deck.gl selalu di atas layer peta).

### 2.2 Interleaved (Shared WebGL context)

* Deck.gl mencoba render langsung ke **WebGL context maptalks**.
* Memungkinkan **occlusion 3D**: layer bisa saling tertutupi.
* Lebih kompleks, rawan bug.
* **Keterbatasan saat ini**:

  * Maptalks v1.4.6 tidak mendukung `renderer: 'webgl'`.
  * Interleaved hanya mungkin di maptalks versi WebGL penuh (misal maptalks v2+ atau proyek maptalks-gl yang sedang dikembangkan).

---

## 3. Temuan Eksperimen

### 3.1 Maptalks v1.4.6

* **Versi terbaru yang tersedia**: v1.4.6
* Tidak ada opsi `renderer: 'webgl'` → **interleaved deck.gl tidak bisa dijalankan**.
* Mode **overlaid deck.gl** bekerja dengan baik.

### 3.2 Implementasi 3 Layer – Overlaid

* **Layer 1:** Base map (OSM via maptalks)
* **Layer 2:** Deck.gl ScatterplotLayer di canvas terpisah
* **Layer 3:** Maptalks VectorLayer untuk marker dan polygon
* Pan/zoom sinkronisasi: deck.gl mengikuti peta
* Pointer-event tetap berfungsi pada geometries maptalks


### 3.3 Kesimpulan

1. **Interleaved deck.gl + maptalks**:

   * Tidak bisa dilakukan di maptalks v1.4.6.
   * Hanya mungkin jika maptalks versi WebGL penuh tersedia di masa depan.

2. **Overlaid deck.gl + maptalks**:

   * Stabil, mudah diimplementasikan.
   * Cocok untuk visualisasi 2D, 3 layer (base map + deck.gl + geometries).
   * Limitasi: deck.gl selalu di atas base map, tidak bisa occlude layer maptalks.

3. **Solusi sementara:**

   * Gunakan **mode overlaid**.
   * Atau gunakan base map lain yang mendukung WebGL untuk interleaved (Mapbox GL JS, MapLibre GL JS).

---

### 4. Rekomendasi

* Untuk integrasi **deck.gl + maptalks saat ini**, gunakan **overlaid mode**.
* Pantau perkembangan **maptalks-gl** untuk WebGL penuh → interleaved deck.gl mungkin bisa dilakukan di masa depan.
* Dokumentasikan layer dan sinkronisasi pan/zoom agar peta dan deck.gl tetap konsisten.
