import Link from "next/link";
import { IconArrowLeft } from "./_components/icons";

export default function NotFound() {
  return (
    <main className="notFound">
      <h1>Bu sayfa yok.</h1>
      <p>
        Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. Bütün işlere ana
        sayfadan ulaşabilirsin.
      </p>
      <Link className="button button-primary" href="/">
        <IconArrowLeft size={16} />
        fikkis&apos;e dön
      </Link>
    </main>
  );
}
