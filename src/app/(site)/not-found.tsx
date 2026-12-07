import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band">
      <div className="container-site">
        <h1 className="text-[clamp(54px,8vw,96px)]">
          Esta página <span className="text-brand">no existe</span>
        </h1>
        <p className="lead mt-4 mb-7">Pero siempre se puede volver a empezar.</p>
        <Link href="/" className="btn btn-brand">
          Ir al inicio
        </Link>
      </div>
    </section>
  );
}
