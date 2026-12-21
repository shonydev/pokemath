import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {VitePWA} from 'vite-plugin-pwa'
export default defineConfig({base:'/pokemath/',plugins:[react(),tailwindcss(),VitePWA({registerType:'autoUpdate',includeAssets:['favicon.svg'],manifest:{name:'PokéMath',short_name:'PokéMath',description:'Una Pokédex interactiva para explorar funciones matemáticas.',theme_color:'#10151f',background_color:'#10151f',display:'standalone',start_url:'/pokemath/',icons:[{src:'pwa-192.svg',sizes:'192x192',type:'image/svg+xml'},{src:'pwa-512.svg',sizes:'512x512',type:'image/svg+xml'}]}})]})