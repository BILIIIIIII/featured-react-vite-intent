# FEATURED-REACT-VITE

**Built for Speed. Designed for Clarity.**

Sebuah *starter kit* React modern yang dirancang untuk membantu Anda memulai proyek *web* dengan cepat, efisien, dan dengan fondasi arsitektur yang kuat. Mengadopsi **feature-based architecture** untuk skalabilitas dan *maintainability*, dikombinasikan dengan teknologi terkini untuk pengalaman *developer* yang optimal.

## Fitur Utama

  * ⚡ **Vite:** *Build tool* generasi baru yang sangat cepat untuk pengalaman *development* yang mulus.
  * ⚛️ **React:** Pustaka UI yang dominan untuk membangun antarmuka pengguna yang interaktif.
  * ✨ **TanStack Query:** Manajemen *state* server yang kuat untuk *data fetching*, *caching*, dan sinkronisasi.
  * 💨 **Tailwind CSS:** *Framework* CSS berbasis utilitas untuk membangun desain kustom dengan cepat.
  * 🎨 **IntentUI:** Pustaka komponen UI internal yang ringan, mudah disesuaikan, dan dibangun di atas Radix UI untuk aksesibilitas maksimal.
  * ʦ **TypeScript:** Menulis kode yang lebih *robust* dan *maintainable* dengan pengetikan statis.
  * 📦 **Feature-based Architecture:** Struktur proyek yang terorganisir dengan baik, mengelompokkan kode berdasarkan fitur bisnis.
  * 🗂️ **Path Aliases:** Konfigurasi alias path (`@/features`, `@/shared`) untuk impor yang bersih dan mudah dikelola.

-----

## Getting Started

Ikuti langkah-langkah di bawah ini untuk mendapatkan *starter kit* ini dan menjalankannya di mesin lokal Anda.

### Prerequisite

Pastikan Anda sudah menginstal **Node.js** (versi 18.x atau lebih baru direkomendasikan) dan salah satu manajer paket berikut:

  * [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
  * [Yarn](https://yarnpkg.com/getting-started/install)
  * [pnpm](https://pnpm.io/installation)

### Instalasi

**Opsi 1 (Direkomendasikan): Gunakan sebagai Template**
Klik tombol hijau **"Use this template"** di bagian atas halaman repositori ini untuk membuat repositori baru dengan struktur yang sama.

**Opsi 2: Clone Manual**

1.  **Clone repositori:**
    ```bash
    git clone [URL_REPOSITORI_ANDA] nama-proyek-baru
    ```
2.  **Masuk ke direktori proyek:**
    ```bash
    cd nama-proyek-baru
    ```
3.  **Instal dependensi:**
    ```bash
    npm install # atau yarn install atau pnpm install
    ```

### Environment Variables

1.  Salin file `.env.example` menjadi file baru bernama `.env`:

    ```bash
    cp .env.example .env
    ```

2.  Sesuaikan nilai variabel di dalam `.env.local` sesuai kebutuhan Anda. Variabel `VITE_PUBLIC_API_URL` sangat penting untuk konfigurasi API.

    **Penting:** Jangan pernah meng-*commit* file `.env.local` ke repositori publik. File ini sudah ditambahkan ke `.gitignore` secara *default*.

### Available Scripts

Di dalam direktori proyek, Anda bisa menjalankan beberapa skrip:

  * `npm run dev`: Menjalankan aplikasi dalam mode development.
  * `npm run build`: Mem-bundle aplikasi untuk production.
  * `npm run lint`: Menjalankan linter untuk memeriksa masalah pada kode.
  * `npm run preview`: Menjalankan server lokal untuk melihat hasil production build.

-----

## Alur Kerja: Menambahkan Fitur Baru (Studi Kasus: Fitur Produk)

Bagian ini akan memandu Anda melalui alur kerja untuk membuat fitur baru dari awal hingga akhir, menggunakan "Fitur Produk" sebagai contoh nyata. Pendekatan ini memastikan setiap fitur terisolasi, mudah dikelola, dan mengikuti pola yang konsisten.

Setiap fitur baru di dalam folder `src/features/` umumnya memiliki struktur berikut:

```
└── product/
    ├── api/          # Fungsi untuk interaksi API
    ├── components/   # Komponen React (Dumb Components)
    ├── hooks/        # Custom hooks (Logika & State)
    └── types/        # Definisi TypeScript
```

Berikut adalah langkah-langkah pembuatannya:

### 1\. `types/` - Mendefinisikan Bentuk Data

Semuanya dimulai dengan data. Definisikan `interface` atau `type` untuk entitas utama fitur Anda.

Contoh: 
```features/product/types/product.ts\```

```typescript
export interface Product {
  id: string;
  name: string;
  // ... properti lainnya
}

export interface ProductQueryParams {
  limit?: number;
  offset?: number;
  // ... parameter lainnya
}
```

### 2\. `api/` - Membuat Fungsi Interaksi Server

Buat fungsi `async` yang bertanggung jawab untuk berkomunikasi dengan API, menggunakan *API client* global dari `shared/lib/api`.

```typescript
import { api } from "@/shared/lib/api";
import { type Product, type ProductQueryParams } from "../types/product";
import { type ApiResponse } from "../types/apiResponse";

export async function getProducts(params: ProductQueryParams) {
  return await api.get<ApiResponse<Product[]>>("/products", {
    params: params as Record<string, string>,
  });
}
```

#### Pro Tip: Membuat Lapisan API yang Lebih Terstruktur

Untuk proyek yang lebih besar, Anda bisa memodifikasi `shared/lib/api.ts` untuk mengekspos *resource* secara langsung. Ini membuat pemanggilan API lebih intuitif.

1.  **Modifikasi `shared/lib/api.ts`:**
    ```typescript
    // ... (kode ApiClient)

    // Definisikan semua resource API di sini
    export const api = new ApiClient(API_URL, {})

    ```
2.  **Gunakan di dalam hook:**
    ```typescript
    // ...
    queryFn: () => getProducts(params),
    // ...
    ```

### 3\. `hooks/` - Mengelola State dan Logika

Buat *custom hook* (misalnya `useProducts`) yang menggunakan TanStack Query untuk memanggil fungsi API. *Hook* ini mengelola semua *state* terkait data.

Contoh: ```features/product/hooks/useProducts.ts\```

```typescript
import { getProducts } from "../api/product";
import { useQuery } from "@tanstack/react-query";
// ... import lainnya

const useProducts = (params: ProductQueryParams) => {
  const { data, isError, error, isPending } = useQuery({
    queryKey: ["products", params],
    queryFn: () => getProducts(params),
  });

  const products = data?.data ?? [];
  return { products, isError, error, isPending };
};

export default useProducts;
```


### 4\. `components/` - Membangun Antarmuka Pengguna

Buat komponen React yang bersifat **"Dumb"**. Tugasnya hanya menerima data melalui `props` dan menampilkannya.

Contoh:
```features/product/components/ProductList.tsx\```

```typescript
import { Card } from "@/shared/ui/card";
import { type Product } from "../types/product";

interface ProductListProps {
  data: Product[];
}

const ProductList = ({ data }: ProductListProps) => {
  return (
    <>
      {data.map((item) => (
        <Card key={item.id}>{item.name}</Card>
      ))}
    </>
  );
};

export default ProductList;
```


### 5\. `pages/` dan Konsep Smart vs. Dumb Components

Langkah terakhir adalah merakit semua bagian ini di dalam sebuah halaman. Halaman bertindak sebagai **"Smart Component"**.

  * **Smart Components** (biasanya di `pages/`): Tahu tentang *state* aplikasi, memanggil *hooks*, dan menangani logika. Mereka menentukan **apa** yang harus ditampilkan.
  * **Dumb Components** (di `features/.../components/` dan `shared/ui/`): Tidak tahu tentang *state*. Mereka hanya menerima `props` dan bertanggung jawab untuk **bagaimana** sesuatu terlihat.

#### Contoh Praktis: Membedah `WelcomePage.tsx`

`WelcomePage` adalah contoh sempurna dari *Smart Component* yang sedang bekerja:

1.  **Mengonsumsi Logika & State:**
    Halaman memanggil `useProducts()` untuk mendapatkan data (`products`) dan *state* lainnya (`isPending`, `isError`).
    ```typescript
    const { products, isError, error, isPending } = useProducts({});
    ```
2.  **Menangani Kondisi Tampilan:**
    Halaman menggunakan *state* tersebut untuk memutuskan apa yang akan dirender:
    ```typescript
    const mainContent = isPending ? (
      <ProductLoading />
    ) : isError ? (
      <ProductError message={error?.message} />
    ) : (
      <ProductList data={products} />
    );
    ```
3.  **Mendelegasikan Tampilan ke Dumb Component:**
    Setelah semua logika selesai dan data `products` siap, halaman mendelegasikan tugas render ke `ProductList` (Dumb Component) dengan memberikan data sebagai `props`.

-----

## Struktur Proyek

```
FEATURED-REACT-VITE/
├── public/
├── src/
│   ├── App/
│   └── features/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       ├── types/
│       ├── utils/
│   ├── pages/
│   └── shared/
│       ├── hooks/
│       ├── lib/
│       ├── ui/
│       ├── utils/
│       └── widgets/
├── .env.example
└── ...
```

### Alur Dependensi Arsitektur

```mermaid
graph TD
    Pages --> Features
    Features --> Shared
    Pages --> Shared
```

  * **`pages`**: Meng-*import* dari `features` dan `shared`.
  * **`features`**: Meng-*import* dari `shared`. **Tidak boleh** meng-*import* dari `pages` atau fitur lain.
  * **`shared`**: Kode paling dasar, tidak meng-*import* dari mana pun di dalam `src`.

## Teknologi yang Digunakan

  * [Vite](https://vitejs.dev/)
  * [React](https://react.dev/)
  * [React Router](https://reactrouter.com/)
  * [TanStack Query](https://tanstack.com/query)
  * [Tailwind CSS](https://tailwindcss.com/)
  * [TypeScript](https://www.typescriptlang.org/)
  * [IntentUI ](https://intentui.com/)