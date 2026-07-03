import DestinationHero from '../components/destination/DestinationHero'
import DestinationIntro from '../components/destination/DestinationIntro'
import DestinationActivities from '../components/destination/DestinationActivities'
import DestinationBestTime from '../components/destination/DestinationBestTime'
import DestinationPlaces from '../components/destination/DestinationPlaces'
import DestinationFoods from '../components/destination/DestinationFoods'
import DestinationStays from '../components/destination/DestinationStays'
import InstagramSection from '../components/InstagramSection'
import EssentialsSection from '../components/EssentialsSection'
import NewsletterSection from '../components/NewsletterSection'

import imgHero from '../assets/images/pokhara/hero.png'
import imgIntro from '../assets/images/pokhara/intro.jpg'
import imgActParagliding from '../assets/images/pokhara/act-paragliding.jpg'
import imgActZipline from '../assets/images/pokhara/act-zipline.png'
import imgActRafting from '../assets/images/pokhara/act-rafting.jpg'
import imgActBungee from '../assets/images/pokhara/act-bungee.png'
import imgPlacePhewa from '../assets/images/pokhara/place-phewa.jpg'
import imgPlaceSarangkot from '../assets/images/pokhara/place-sarangkot.jpg'
import imgPlaceDavisFalls from '../assets/images/pokhara/place-davisfalls.jpg'
import imgPlaceBegnas from '../assets/images/pokhara/place-begnas.jpg'
import imgPlaceWorldPeacePagoda from '../assets/images/pokhara/place-worldpeacepagoda.jpg'
import imgPlaceBindhyabasini from '../assets/images/pokhara/place-bindhyabasini.jpg'
import imgPlaceMountainMuseum from '../assets/images/pokhara/place-mountainmuseum.jpg'
import imgPlaceGupteshworCave from '../assets/images/pokhara/place-gupteshworcave.jpg'
import imgFoodFreshElements from '../assets/images/pokhara/food-freshelements.png'
import imgFoodUtopia from '../assets/images/pokhara/food-utopia.png'
import imgFoodRelax from '../assets/images/pokhara/food-relax.png'
import imgFoodGreenView from '../assets/images/pokhara/food-greenview.png'
import imgFoodRooftop from '../assets/images/pokhara/food-rooftop.jpg'
import imgFoodEverestDine from '../assets/images/pokhara/food-everestdine.jpg'
import imgFoodCafeConcerto from '../assets/images/pokhara/food-cafeconcerto.jpg'
import imgFoodTeahouse from '../assets/images/pokhara/food-teahouse.jpg'
import imgHotelPokharaGrande from '../assets/images/pokhara/hotel-pokharagrande.png'
import imgHotelFishTail from '../assets/images/pokhara/hotel-fishtail.png'
import imgHotelMajestic from '../assets/images/pokhara/hotel-majestic.png'
import imgHotelTempleTree from '../assets/images/pokhara/hotel-templetree.png'
import imgHotelBarahi from '../assets/images/pokhara/hotel-barahi.jpg'
import imgHotelLakeviewHeights from '../assets/images/pokhara/hotel-lakeviewheights.jpg'
import imgHotelFishtailVista from '../assets/images/pokhara/hotel-fishtailvista.jpg'
import imgHotelSunriseInn from '../assets/images/pokhara/hotel-sunriseinn.jpg'

export default function PokharaPage() {
  return (
    <>
      <DestinationHero
        image={imgHero}
        name="Pokhara"
        subtitle="Nepal's lakeside adventure capital — and the gateway to the Annapurnas."
        tags={['Best time: Oct–Nov', '2–4 days', 'Gandaki Province', '820m elevation']}
      />

      <DestinationIntro
        title="Nepal's adventure lakeside city"
        paragraphs={[
          `Pokhara is Nepal's second city and its adventure capital. Set at 820 metres on the shores of Phewa Lake, with the Annapurna Himalaya rising straight from the valley wall to the north, it offers one of the most dramatic settings of any city on earth. On a clear morning the reflections of Machhapuchhre — the sacred, unclimbed "Fishtail" peak — shimmer across the lake from your breakfast table.`,
          'The city works on two speeds. There is the Lakeside strip — cafés, gear shops, rooftop restaurants — which is unhurried and traveller-friendly. And there is the Pokhara that functions as trailhead for almost every major route into the Annapurna and Dhaulagiri ranges: the Annapurna Circuit, Annapurna Base Camp, Mardi Himal, Mohare Danda. Most trekkers spend two or three days in the city both before and after their walk; many decide they need more.',
        ]}
        image={imgIntro}
        imageCaption="Annapurna range from Sarangkot at sunrise"
      />

      <DestinationActivities
        title="Activities to do in Pokhara"
        subtitle="From the ridge above the lake to the river below it — Pokhara delivers."
        activities={[
          { image: imgActParagliding, name: 'Paragliding', duration: '14 Days', price: '$75' },
          { image: imgActZipline, name: 'Zip-lining', duration: '5 Days', price: '$60' },
          { image: imgActRafting, name: 'White-water Rafting', duration: '4 Days', price: '$35' },
          { image: imgActBungee, name: 'Bungee Jumping', duration: '16 Days', price: '$55' },
        ]}
      />

      <DestinationBestTime
        title="Best time to visit Pokhara"
        subtitle="Pokhara is accessible year-round, but the mountain views that make it famous demand the right window."
        seasons={[
          { months: 'Oct – Nov', label: 'Peak season', text: 'Crystal-clear skies, Annapurna views at their sharpest. Book early.', isBest: true },
          { months: 'Mar – Apr', label: 'Spring season', text: 'Rhododendrons in bloom, good visibility. Warmer and slightly busier.' },
          { months: 'Dec – Feb', label: 'Winter', text: 'Cool and dry. Clear mountain views. Light crowds, lower prices.' },
          { months: 'Jun – Sep', label: 'Monsoon', text: 'Heavy rain, views obscured. Lush greenery, very few trekkers.' },
        ]}
      />

      <DestinationPlaces
        title="Places to visit in Pokhara"
        subtitle="Explore different places inside Pokhara"
        places={[
          { image: imgPlacePhewa, name: 'Phewa Lake', tag: 'Lake & boating' },
          { image: imgPlaceSarangkot, name: 'Sarangkot', tag: 'Sunrise viewpoint' },
          { image: imgPlaceDavisFalls, name: 'Davis Falls', tag: 'Waterfall' },
          { image: imgPlaceBegnas, name: 'Begnas Lake', tag: 'Quiet lake escape' },
          { image: imgPlaceWorldPeacePagoda, name: 'World Peace Pagoda', tag: 'Hilltop stupa & viewpoint' },
          { image: imgPlaceBindhyabasini, name: 'Bindhyabasini Temple', tag: 'Hilltop Hindu shrine' },
          { image: imgPlaceMountainMuseum, name: 'International Mountain Museum', tag: 'Himalayan history & culture' },
          { image: imgPlaceGupteshworCave, name: 'Gupteshwor Cave', tag: 'Limestone cave & shrine' },
        ]}
      />

      <DestinationFoods
        title="Foods and Drinks"
        subtitle="Where locals and travellers actually eat — Lakeside cafés to trailside kitchens."
        eateries={[
          { image: imgFoodFreshElements, name: 'Fresh Elements Restaurant & Bar', location: '16 Middle Path, Pokhara', rating: '4.6', tags: ['Indian', 'Bar', 'Nepali'] },
          { image: imgFoodUtopia, name: 'Utopia Garden & Snacks Bar', location: 'Pokhara', rating: '4.6', tags: ['Pizza', 'International', 'Asian'] },
          { image: imgFoodRelax, name: 'Relax Kitchen & Bar', location: 'Hallanchowk, Pokhara', rating: '4.7', tags: ['Italian', 'Chinese', 'Asian'] },
          { image: imgFoodGreenView, name: 'Green View Restaurant', location: 'Thapa Street, Pokhara', rating: '4.8', tags: ['French', 'Cafe', 'European'] },
          { image: imgFoodRooftop, name: 'Lakeside Rooftop Kitchen', location: 'Lakeside, Pokhara', rating: '4.5', tags: ['Continental', 'Rooftop', 'Nepali'] },
          { image: imgFoodEverestDine, name: 'Everest Dine', location: 'Lakeside, Pokhara', rating: '4.4', tags: ['Nepali', 'Buffet', 'Local'] },
          { image: imgFoodCafeConcerto, name: 'Café Concerto', location: 'Lakeside, Pokhara', rating: '4.3', tags: ['Cafe', 'Bakery', 'Breakfast'] },
          { image: imgFoodTeahouse, name: 'Himalayan Teahouse', location: 'Lakeside, Pokhara', rating: '4.5', tags: ['Tea', 'Snacks', 'Nepali'] },
        ]}
      />

      <DestinationStays
        title="Where to stay in Pokhara"
        subtitle="Where locals and travellers actually stay — Lakeside cafés to trailside kitchens."
        stays={[
          { image: imgHotelPokharaGrande, name: 'Pokhara Grande', location: '16 Middle Path, Pokhara', price: '$61/Night' },
          { image: imgHotelFishTail, name: 'Fish Tail Lodge by Annapurna', location: 'Pokhara', price: '$31/Night' },
          { image: imgHotelMajestic, name: 'Majestic Lake Front Hotel & Suits', location: 'Hallanchowk, Pokhara', price: '$51/Night' },
          { image: imgHotelTempleTree, name: 'Temple Tree Resort & Spa', location: 'Thapa Street, Pokhara', price: '$34/Night' },
          { image: imgHotelBarahi, name: 'Hotel Barahi', location: 'Lakeside, Pokhara', price: '$48/Night' },
          { image: imgHotelLakeviewHeights, name: 'Lakeview Heights Pokhara', location: 'Lakeside, Pokhara', price: '$45/Night' },
          { image: imgHotelFishtailVista, name: 'Fishtail Vista Resort', location: 'Lakeside, Pokhara', price: '$42/Night' },
          { image: imgHotelSunriseInn, name: 'Pokhara Sunrise Inn', location: 'Lakeside, Pokhara', price: '$38/Night' },
        ]}
      />

      <InstagramSection />
      <EssentialsSection />
      <NewsletterSection />
    </>
  )
}
