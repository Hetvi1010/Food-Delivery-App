import RestaurantsGrid from './RestaurantsGrid';
import SectionReveal from '@/src/atoms/SectionReveal';

export default function OpenRestaurantsSection(): React.JSX.Element {
    return (
         <SectionReveal>
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                    Open Restaurants
                </h3>
                <button className="text-sm text-orange-500">
                    See All
                </button>
            </div>

            <RestaurantsGrid />
        </ SectionReveal>
    );
}
