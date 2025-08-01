import React, { useState } from 'react';
import './TarotCards.css';

const cards = [
  {
    name: "The Fool",
    image: "https://m.media-amazon.com/images/I/61lUn3QjA2L._AC_UF894,1000_QL80_.jpg",
    meaning: "New beginnings, innocence, free spirit.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/fool/"
  },
  {
    name: "The Magician",
    image: "https://aws.astrotalk.com/assets/images/the_magician.webp",
    meaning: "Manifestation, resourcefulness, power.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/magician/"
  },
  {
    name: "The High Priestess",
    image: "https://forgingmagic.com/wp-content/uploads/2023/07/The-Witches-Tarot-High-Priestess.jpg",
    meaning: "Intuition, unconscious knowledge, mystery.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/high-priestess/"
  },
  {
    name: "The Empress",
    image: "https://i.pinimg.com/736x/3d/98/4c/3d984c0239947f30a1efa2ca3e214f80.jpg",
    meaning: "Femininity, beauty, nature, nurturing.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/empress/"
  },
  {
    name: "The Emperor",
    image: "https://c8.alamy.com/comp/2RA03GE/tarot-card-emperor-the-emperor-sits-in-his-throne-of-gold-holding-a-sceptre-and-orb-of-power-the-emperor-defends-his-land-and-his-people-2RA03GE.jpg",
    meaning: "Authority, structure, fatherhood.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/emperor/"
  },
  {
    name: "The Hierophant",
    image: "https://sarahthepsychic.com/wp-content/uploads/2016/12/the-star-gaian-tarot-by-joanna-powell-colbert.jpg?w=450",
    meaning: "Tradition, spiritual wisdom, guidance.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/hierophant/"
  },
  {
    name: "The Lovers",
    image: "https://gamblinghoroscope.com/wp-content/uploads/2023/04/the_lovers.webp",
    meaning: "Love, harmony, choices, alignment.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/lovers/"
  },
  {
    name: "The Chariot",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/RWS_Tarot_07_Chariot.jpg/960px-RWS_Tarot_07_Chariot.jpg",
    meaning: "Control, determination, success.",
    link: "https://www.biddytarot.com/tarot-card-meanings/major-arcana/chariot/"
  }
];

const TarotCards = () => {
  const [search, setSearch] = useState("");

  const filteredCards = cards.filter(card =>
    card.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="tarot-container">
      <h1 className="title">🔮 Tarot Card Explorer</h1>

      <input
        type="text"
        placeholder="Search tarot card..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      <div className="tarot-grid">
        {filteredCards.map((card, index) => (
          <div className="tarot-card" key={index}>
            <div className="tarot-inner">
              <div className="tarot-front">
                <img src={card.image} alt={card.name} />
                <h3>{card.name}</h3>
              </div>
              <div className="tarot-back">
                <p>{card.meaning}</p>
                <a href={card.link} target="_blank" rel="noopener noreferrer">
                  🔗 View More
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TarotCards;
