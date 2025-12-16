import CityHeader from './CityHeader';
import CityContent from './CityContent';
import oldOdessa from '../assets/old-odessa.png';
import operaHouse from '../assets/opera-house.jpg';

function CityPage() {
  return (
    <div className="city-page">
      <CityHeader city="Odessa" year="1794" />

      <CityContent
        title="Old Odessa"
        text={`
            Odessa is a port city on the Black Sea.
            Founded in 1794 on the site of the Turkish fortress of Hadjibey by decree of Catherine the Great, Odessa quickly transformed from a small port into a multinational center of the Russian Empire, largely thanks to Admiral de Ribas.
            It later became known as the "Pearl by the Sea", famous for its architecture, harbor, and unique local charm.
            Despite periods of war, including the Crimean War and World War II, as well as changes of political power, Odessa remained an important commercial and cultural hub with a distinctive atmosphere, where representatives of dozens of nationalities lived peacefully.
        `}
        image={oldOdessa}
      />

      <CityContent
        title="Opera House"
        text={`The Odessa National Academic Opera and Ballet Theatre is a magnificent Viennese Baroque building designed by architects Fellner and Helmer and opened in 1887.
            It is renowned for its unique interior and is considered one of the most beautiful in Europe, often referred to as "second in Europe and first in the world.`}
        image={operaHouse}
      />
    </div>
  );
}

export default CityPage;
