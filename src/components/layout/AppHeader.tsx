import { Input } from '@/src/components/ui/input';
import { Button } from '@/src/components/ui/button';
import { Search, ShoppingBag, MapPin } from 'lucide-react';

export default function AppHeader(): React.JSX.Element {
    return (
        <header className="sticky top-0">
            <div className="mx-auto max-w-8xl px-6 py-4 grid grid-cols-3 items-center">
                
                {/* LEFT: Brand + Location */}
                <div className="flex flex-col">
                    <h1 className="text-xl font-semibold leading-tight">
                        Food Delivery
                    </h1>

                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                        <MapPin className="h-3.5 w-3.5" />
                        Deliver to
                        <span className="font-medium text-gray-700">
                            Halal Lab Office
                        </span>
                    </div>
                </div>

                {/* CENTER: Search */}
                <div className="flex justify-center w-xl ml-65">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            className="pl-12 h-11 w-140 rounded-xl bg-white"
                            placeholder="Search dishes or restaurants"
                        />
                    </div>
                </div>

                {/* RIGHT: Cart */}
                <div className="flex justify-end">
                    <Button
                        size="icon"
                        className="relative h-10 w-10 rounded-xl bg-orange-500 hover:bg-orange-600"
                    >
                        <ShoppingBag className="h-5 w-5 text-white" />
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-semibold text-orange-600 shadow">
                            2
                        </span>
                    </Button>
                </div>
            </div>
        </header>
    );
}
