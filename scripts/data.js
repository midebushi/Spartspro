const cardsData = [
  { 
    index: 1,
    imageUrl: '1.webp', 
    title: 'Стальной канат для лифта GRS 9X21F(9Х17)-IWRC 1570', 
    inStock: true, 
    stockDescription: 'В наличии 50 м.',
    link: '#',
  },
  { 
    index: 2,
    imageUrl: '2.webp', 
    title: 'Плоский тяговый ремень для лифта GRS AAA717X1 (12 кордов)', 
    inStock: false, 
    stockDescription: 'Под заказ',
    link: '#',
  },
  { 
    index: 3,
    imageUrl: '3.webp', 
    title: 'Стальной канат для лифта GRS 8X19S-NFC 1570', 
    inStock: true, 
    stockDescription: 'В наличии 50 м.',
    link: '#',
  },
  { 
    index: 4,
    imageUrl: '4.webp', 
    title: 'Стальной канат для лифта GRS 9X21F(9Х17)-IWRC 1570', 
    inStock: true, 
    stockDescription: 'В наличии 50 м.',
    link: '#',
  },
  { 
    index: 5,
    imageUrl: '5.webp', 
    title: 'Стальной канат для лифта GRS 8X19W-CWC 1570', 
    inStock: true, 
    stockDescription: 'В наличии 50 м.',
    link: '#',
  },
  { 
    index: 6,
    imageUrl: '6.webp', 
    title: 'Купить плоский тяговый ремень для лифта GRS AAA717AJ1(8 кордов)', 
    inStock: true, 
    stockDescription: 'В наличии 50 м.',
    link: '#',
  },
];

const catalogListElement = document.querySelector('#catalog-list')

if (catalogListElement) {
    const fragment = document.createDocumentFragment()

    cardsData.forEach(({ imageUrl, title, inStock, stockDescription, link, index }) => {
        const cardElement = document.createElement('li')
        cardElement.classList.add('catalog__item')
        cardElement.innerHTML = `
            <article class="card" data-product="${index}">
                <div class="card__image">
                    <img src="./assets/images/cards/${imageUrl}" alt="${title}">
                </div>
                <div class="card__body">
                    <h3 class="card__title">${title}</h3>
                    <p class="card__status ${inStock ? 'in-stock' : 'to-order'}">${stockDescription}</p>
                    <button class="button card__button">Подробнее</button>
                </div>
            </article>
        `
        fragment.appendChild(cardElement)
    })
    catalogListElement.appendChild(fragment)
} else {
    console.error('There is no parent container.')
}

document.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (card) {
    console.log(card.dataset.product);
  }
});