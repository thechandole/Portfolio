import { BrowserRouter,  Routes, Route} from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Index from './pages/Index'
import NotFound from './pages/NotFound'
import { Toaster } from './components/ui/toaster'
import { Toaster as Sonner } from './components/ui/sonner'
import { DeviceProvider } from './context/isMobileContext'
import { TooltipProvider } from './components/ui/tooltip'
import { ThemeProvider } from './providers/theme-provider'



function App() {

  return (
    <>
    <TooltipProvider>
      <DeviceProvider>
        <ThemeProvider>
      <Toaster/>
      <Sonner/>
     
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Index/>}/>
        <Route path="*" element={<NotFound />}/>

      </Routes>

    </BrowserRouter>
    <Analytics />
    </ThemeProvider>
   </DeviceProvider>
   </TooltipProvider>
    </>
    
  )
}

export default App
