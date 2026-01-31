import RestaurantCard from './RestaurantCard';
import SectionReveal from '@/src/atoms/SectionReveal';

const featured = {
    name: "Chef’s Special",
    image: "/images/food-3.jpg",
    tags: "Premium • Chef Choice",
    rating: 4.9,
    time: "15 min",
};

export default function FeaturedRestaurant(): React.JSX.Element {
    return (
        <SectionReveal>
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                    Featured Restaurant
                </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RestaurantCard {...featured} />

                {/* Text / Promo side */}
                <div className="hidden lg:flex flex-col justify-center rounded-2xl bg-white p-6 shadow-sm">
                    <h4 className="text-xl font-semibold mb-2">
                        Today’s Special
                    </h4>
                    <p className="text-gray-500 mb-4">
                        Hand-picked by our chefs for the best taste and
                        fastest delivery.
                    </p>

                    <ul className="text-sm text-gray-600 space-y-2">
                        <li>⭐ Premium quality</li>
                        <li>⚡ Fast delivery</li>
                        <li>🥗 Fresh ingredients</li>
                    </ul>
                </div>
            </div>
        </SectionReveal>
    );
}
