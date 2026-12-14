import Hero from '../components/Hero.jsx';
import Verticals from '../components/Verticals.jsx';
import Products from '../components/Products.jsx';
import SolutionFinder from '../components/SolutionFinder.jsx';
import Approach from '../components/Approach.jsx';
import Technology from '../components/Technology.jsx';
import Industries from '../components/Industries.jsx';
import WhyAcrebis from '../components/WhyAcrebis.jsx';
import ClosingCta from '../components/ClosingCta.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Verticals />
      <Products />
      <SolutionFinder />
      <Approach />
      <Technology />
      <Industries />
      <WhyAcrebis />
      <ClosingCta />
    </>
  );
}
