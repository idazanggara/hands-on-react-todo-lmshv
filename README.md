## BAGIAN 1: Kenapa Struktur Folder Itu Penting?

**Masalah Struktur Lama:**

- **Logic tercampur UI:** Membuat kode sulit dibaca dan dites.
- **Folder containers membingungkan:** Sering terjadi tumpang tindih peran antar komponen.
- **Sulit scaling:** Menambah fitur baru terasa berat karena ketergantungan antar file.
- **Sulit maintain:** Mencari sumber kesalahan (bug) memakan waktu lama.

---

## BAGIAN 2: Evolusi Container Pattern

| Dulu (Legacy) | Sekarang (Modern) |
| :------------ | :---------------- |
| `containers/` | `hooks/`          |
| `components/` | `components/`     |
|               | `pages/`          |

---

## BAGIAN 3: Arsitektur Modern React (High Level)

**Alur Kerja:**
`Page` → `Hook (Container)` → `Redux` → `API` → `UI Component`

**Penjelasan Peran:**

- **Page:** Bertindak sebagai _orchestrator_ atau pengatur halaman.
- **Hook:** Sebagai _logic container_ (tempat logika bisnis berada).
- **Redux:** Sebagai pusat _state management_.
- **API:** Sebagai sumber data (_data source_).
- **UI Component:** Murni untuk urusan tampilan saja.

---

## BAGIAN 4: Struktur Folder Final (Best Practice Industri)

```text
src/
├── app/
│   └── store.js
│
├── features/
│   └── todo/
│       ├── components/
│       ├── hooks/
│       ├── slices/
│       └── pages/
│
├── services/
│
├── shared/
│   ├── components/
│   ├── layouts/
│   └── styles/
│
├── App.jsx
└── main.jsx
```

---

### BAGIAN 5: Filosofi Struktur Folder

| Folder         | Fungsi                 |
| :------------- | :--------------------- |
| **app**        | konfigurasi global     |
| **features**   | _domain-based feature_ |
| **components** | UI                     |
| **hooks**      | _container logic_      |
| **services**   | API                    |
| **slices**     | _redux state_          |
| **pages**      | _orchestrator_         |
| **shared**     | komponen global        |

---

### BAGIAN 6: Flow Final Aplikasi

1. **User**

- &nbsp;&nbsp;↓

2. **TodoPage**

- &nbsp;&nbsp;↓

3. **useTodo (container)**

- &nbsp;&nbsp;↓

4. **Redux Toolkit**

- &nbsp;&nbsp;↓

5. **API**

---

src/
│
├── app/
│ ├── store.js
│ └── rootReducer.js
│
├── features/
│ └── todo/
│ ├── components/
│ │ └── TodoList.jsx
│ │
│ ├── containers/
│ │ └── TodoContainer.jsx
│ │
│ ├── hooks/
│ │ └── useTodo.js
│ │
│ ├── pages/
│ │ └── TodoPage.jsx
│ │
│ ├── services/
│ │ └── todoAPI.js
│ │
│ └── todoSlice.js
│
├── shared/
│ ├── components/
│ │ ├── Loading.jsx
│ │ └── Navbar.jsx
│ │
│ └── layouts/
│ └── MainLayout.jsx
│
├── services/
│ └──todoAPI.js
├── routes/
│ └── AppRoutes.jsx
│
├── App.jsx
└── main.jsx

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
