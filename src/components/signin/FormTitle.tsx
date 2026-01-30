export default function FormTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="text-md text-gray-500 mt-1 mb-2">{subtitle}</p>
    </>
  );
}
