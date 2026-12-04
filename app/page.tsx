export default function Home() {
  return (
    <div className="container-x py-10">
      <h1 className="font-heading text-heading-48 font-semibold">
        Inter Heading 48
      </h1>
      <p className="text-title-16 text-text-gray mt-2">
        Poppins Title 16, ধূসর রঙ
      </p>
      <div className="mt-6 flex gap-4">
        <button className="bg-red hover:bg-red-hover text-text-light text-title-16 rounded px-12 py-4">
          Red Button
        </button>
        <div className="bg-secondary shadow-soft rounded p-6">shadow-soft</div>
        <div className="bg-primary shadow-strong rounded p-6">shadow-strong</div>
      </div>
    </div>
  );
}