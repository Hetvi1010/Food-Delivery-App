import { Input } from "@/src/components/ui/input";

type Props = React.ComponentProps<typeof Input>;

export default function TextInput(props: Props) {
  return (
    <Input
      {...props}
      className="h-12 text-base rounded-xl bg-slate-100 focus-visible:ring-orange-500"
    />
  );
}
