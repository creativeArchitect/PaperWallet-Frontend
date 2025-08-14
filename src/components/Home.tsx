import ExamCTA from "./ExamCTA"
import HeroSection from "./Hero";
import StatsSection from "./StatsSection";
import Papers from './Papers'


const Home = ()=> {
    return (
        <div>
            <HeroSection />
            <StatsSection />
            <Papers />
            <ExamCTA />
        </div>
    )
}

export default Home;