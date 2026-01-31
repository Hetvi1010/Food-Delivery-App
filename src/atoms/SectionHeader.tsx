import { Button } from '@/src/components/ui/button';

export default function SectionHeader({
    title,
    action,
}: {
    title: string;
    action?: string;
}) {
    return (
        <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">{title}</h2>
            {action && (
                <Button variant="link" className="h-auto p-0 text-orange-500">
                    {action}
                </Button>
            )}
        </div>
    );
}
