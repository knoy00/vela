import { AppSection, Facts, Features, Footer, Header, Hero, Order, SavingsSection, Specs, WeekSection } from '@/components/Sections'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Facts />
        <WeekSection />
        <Features />
        <AppSection />
        <SavingsSection />
        <Specs />
        <Order />
      </main>
      <Footer />
    </>
  )
}
