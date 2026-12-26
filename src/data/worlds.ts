import { World } from '../types/game';

export const WORLDS: World[] = [
  {
    id: 1,
    title: 'World 1: Lembah Dasar',
    subtitle: 'Bab 1–6 • Fondasi Go, Variabel, Loop & Fungsi',
    color: 'from-cyan-500 to-blue-600',
    badgeName: 'Penjelajah Dasar Go',
  },
  {
    id: 2,
    title: 'World 2: Kota Struktur Data',
    subtitle: 'Bab 7–13 • Slice, Map, Pointer, Struct, Interface & Error',
    color: 'from-emerald-500 to-teal-600',
    badgeName: 'Arsitek Memori',
  },
  {
    id: 3,
    title: 'World 3: Menara Concurrency',
    subtitle: 'Bab 14–18 • Package, Generics, Goroutine, JSON & Testing',
    color: 'from-violet-500 to-purple-600',
    badgeName: 'Master Goroutine',
  },
  {
    id: 4,
    title: 'World 4: Benteng REST API',
    subtitle: 'Bab 19–27 • net/http, MySQL, Gin, JWT & Docker',
    color: 'from-amber-500 to-orange-600',
    badgeName: 'Backend Grandmaster',
  },
];
