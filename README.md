1. Github projects ->https://github.com/users/Szewczus/projects/1
2. npm create vite@latest . -- --template react-ts
1. Zainstaluj Tailwind

npm install tailwindcss @tailwindcss/vite

2. src/index.css: usuń całą zawartość i zostaw jedną linię:

css
@import "tailwindcss";

Ta linia wczytuje wszystkie klasy Tailwinda.

3. Alias @ w TypeScripcie. Dzięki niemu zamiast ../../components/ui/button piszesz @/components/ui/button.

W tsconfig.json dodaj sekcję compilerOptions (obok istniejących files i references):


-------
"compilerOptions": {
"baseUrl": ".",
"paths": {
"@/*": ["./src/*"]
}
}
---------------
baseUrl: "." oznacza, że ścieżki liczy się od głównego folderu projektu.
"@/*": ["./src/*"] oznacza, że @/coś to src/coś.

W tsconfig.app.json dodaj ten sam baseUrl i alias w jego compilerOptions, żeby edytor rozpoznawał importy. Wystarczą te same dwie linie, baseUrl i paths, dopisane do istniejącego compilerOptions. ui.shadcn.com

4. Typy Node (potrzebne do path w konfiguracji Vite):

npm install -D @types/node

5. vite.config.ts, razem z proxy do backendu:

----------------------------
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
plugins: [react(), tailwindcss()],
resolve: {
alias: {
'@': path.resolve(__dirname, './src'),
},
},
server: {
proxy: {
'/api': 'http://localhost:8080',
},
},
})
-----------------
import path to moduł Node do budowania ścieżek do plików.
tailwindcss() w plugins włącza Tailwinda w Vite.
resolve.alias to ten sam alias @ co w TypeScripcie, tylko dla Vite. Muszą być w obu miejscach: TypeScript sprawdza typy, a Vite faktycznie łączy pliki.
server.proxy to przekierowanie /api do Spring Boota, które dodawałaś wcześniej.

6. Zainicjuj shadcn/ui

npx shadcn@latest init

Kreator zada kilka pytań, m.in. o kolor bazowy. Na początek wybierz np. Neutral lub Slate. Utworzy plik components.json, src/lib/utils.ts i doda zmienne kolorów (jasny i ciemny motyw) do index.css.

7. Dodaj pierwszy komponent

npx shadcn@latest add button

Plik pojawi się w src/components/ui/button.tsx. To Twój kod i możesz go zmieniać.

8. Sprawdź, czy działa. W src/App.tsx usuń przykładowy licznik i wstaw:

tsx
import { Button } from '@/components/ui/button'

function App() {
return (
<div className="flex min-h-screen items-center justify-center">
<Button>Contact me</Button>
</div>
)
}

export default App
flex min-h-screen items-center justify-center to klasy Tailwinda: kontener na całą wysokość ekranu z przyciskiem na środku.

Uruchom npm run dev. Jeśli widzisz wyśrodkowany, ostylowany przycisk, wszystko działa. Potem zrób commit:

git add .
git commit -m "Add Tailwind CSS and shadcn/ui"
git push

Kolejne komponenty dodasz tak samo, gdy będą potrzebne, np. npx shadcn@latest add card input textarea badge.
