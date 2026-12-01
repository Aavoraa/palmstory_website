import Hero from '../components/home/Hero'
import Categories from '../components/home/Categories'
import CollectionPortal from '../components/home/CollectionPortal'
import FeaturedCarousel from '../components/home/FeaturedCarousel'
import StoryCards from '../components/home/StoryCards'
import GiftingBanner from '../components/home/GiftingBanner'
import AboutSection from '../components/home/AboutSection'
import BulkOrders from '../components/home/BulkOrders'
import useDocumentTitle from '../hooks/useDocumentTitle'
import WhatsAppFloat from '../components/ui/WhatsAppFloat'

export default function Home() {
  useDocumentTitle(null)
  return (
    <>
      <h1 className="sr-only">The Palm Story — Traditional South Indian Karupatti Sweets</h1>
      <Hero />
      <StoryCards />
      <CollectionPortal>
        <Categories />
      </CollectionPortal>
      <FeaturedCarousel />
      <GiftingBanner />
      <AboutSection />
      <BulkOrders />
      <WhatsAppFloat />
    </>
  )
}
