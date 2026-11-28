const datasource = [
    {
        title: 'Electric',
        bgcolor: 'yellow',
        iconColor: '#B59B00',
        iconName: 'bolt',
        data: [
            {name: 'Pikachu', card: '25'},
            {name: 'Raichu', card: '26'},
        ],
    },
    {
        title: 'Water',
        bgcolor: 'lightblue',
        iconColor: '#2B6CB0',
        iconName: 'droplet',
        data: [
            {name: 'Squirtle', card: '7'},
            {name: 'Psyduck', card: '54'},
        ],
    },
    {
        title: 'Fire',
        bgcolor: 'orange',
        iconColor: '#C53030',
        iconName: 'fire',
        data: [
            {name: 'Charmander', card: '4'},
            {name: 'Growlithe', card: '58'},
        ],
    },
];

const getCardUrl = (cardNumber) =>
    `https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_${cardNumber}-2x.png`;

export {datasource, getCardUrl};