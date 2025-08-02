import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ClerkProvider } from '@clerk/clerk-react'
import { BrowserRouter } from 'react-router-dom'
import './css/style.css'
import './css/input.css'

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <ClerkProvider publishableKey={publishableKey}>
            <App />
        </ClerkProvider>
    </BrowserRouter>
)
