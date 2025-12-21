import { About } from "../components/portfolio/About"
import { Contact } from "../components/portfolio/Contact"
import { Footer } from "../components/portfolio/Footer"
import { Hero } from "../components/portfolio/Hero"
import {Navigation} from "../components/portfolio/Navigation"
import { Portfolio } from "../components/portfolio/Portfolio"
import { Services } from "../components/portfolio/Services"
import { Skills } from "../components/portfolio/Skills"

function Index() {

    return (
        
        <div className="min-h-screen bg-background">
            <Navigation/>
            <main>
                <Hero/>
                <About/>
                <Skills/>
                <Services/>
                <Portfolio/>
                <Contact/>
            </main>
            <Footer/>
            
        </div>
    )
}

export default Index
