import RestaurantCard from './RestaurantCard';

const restaurants = [
    {
        name: 'Rose Garden Restaurant',
        image: '/images/food-1.jpg',
        tags: 'Burger • Chicken • Rice • Wings',
        rating: 4.7,
        time: '20 min',
    },
    {
        name: 'Healthy Bowl',
        image: '/images/food-2.jpg',
        tags: 'Salad • Vegan • Bowl',
        rating: 4.5,
        time: '25 min',
    },
    {
        name: 'Italiano',
        image: '/images/food-4.jpg',
        tags: 'Pasta • Pizza • Italian',
        rating: 4.6,
        time: '30 min',
    },
];

export default function RestaurantsGrid(): React.JSX.Element {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((res) => (
                <RestaurantCard key={res.name} {...res} />
            ))}
        </div>
    );
}
