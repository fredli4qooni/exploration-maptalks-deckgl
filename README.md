# Maptalks + Deck.gl Integration

## Deskripsi

Proyek ini adalah eksperimen integrasi **deck.gl** dengan **maptalks**. Tujuannya untuk mengeksplorasi tiga layer:

1. Base map (Maptalks)
2. Deck.gl overlay layer
3. Layer geometries (marker/polygon) di Maptalks

Catatan: Karena Maptalks v1.4.6 tidak mendukung WebGL penuh, mode **interleaved** tidak bisa dijalankan. Proyek ini menggunakan **mode overlaid**.

```
## Cara Menjalankan

### 1. Dengan Live Server / HTTP Server

1. Pastikan berada di direktori proyek.
2. Jalankan server lokal, misalnya menggunakan `serve`:

```bash
pnpm exec serve .
```

3. Buka browser di `http://localhost:3000`.

### 2. Tanpa Server (CDN)

* File `index.html` bisa dibuka langsung di browser karena menggunakan CDN untuk Maptalks dan Deck.gl.
* Namun beberapa browser mungkin membatasi akses ke file lokal untuk AJAX/tiles, sehingga disarankan menggunakan server lokal.

## Dependencies

* [Maptalks v1.4.6](https://unpkg.com/maptalks/dist/maptalks.min.js)
* [Deck.gl v8.9.0](https://unpkg.com/deck.gl@8.9.0/dist.min.js)

## Cara Menggunakan

* **Layer 1:** Base map Maptalks diatur dalam `index.html`.
* **Layer 2:** Deck.gl ScatterplotLayer di canvas terpisah (`deck-canvas`).
* **Layer 3:** Marker/Polygon Maptalks menggunakan `VectorLayer`.
* Pan/zoom peta otomatis disinkronkan ke Deck.gl.

## Catatan

* Mode interleaved deck.gl + maptalks **tidak bisa dijalankan** di versi saat ini (v1.4.6).
* Gunakan overlaid untuk eksperimen visualisasi data geospasial dengan deck.gl.
* Pastikan browser mendukung WebGL.

## Referensi

* [Deck.gl Documentation](https://deck.gl/docs)
* [Maptalks Documentation](https://maptalks.org/doc/)
