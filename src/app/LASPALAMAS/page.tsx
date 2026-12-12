import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Soporte | Privada Las Palmas",
  description: "Ayuda con el acceso, el padrón y el registro de aportaciones en Privada Las Palmas.",
};

export default function LasPalmasSupport() {
  return (
    <main lang="es-MX" className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
        <Link href="/" className="text-sm font-semibold text-blue-800 underline underline-offset-4">
          Volver a Juegos con Frijolín
        </Link>

        <header className="mt-8">
          <h1 className="text-4xl font-bold tracking-tight">Soporte de Privada Las Palmas</h1>
          <p className="mt-4 text-lg text-slate-700">
            Encuentra ayuda para ingresar, administrar el padrón y registrar aportaciones.
          </p>
        </header>

        <section aria-labelledby="preguntas" className="mt-10 space-y-4">
          <h2 id="preguntas" className="text-2xl font-bold">Preguntas frecuentes</h2>
          <details className="rounded-xl border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold">No puedo ingresar</summary>
            <p className="mt-3 text-slate-700">
              Usa el mismo correo con el que comenzaste. Si el acceso es por invitación,
              pide a quien administra tu privada que confirme el correo invitado.
            </p>
          </details>
          <details className="rounded-xl border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold">¿Cómo actualizo el padrón?</summary>
            <p className="mt-3 text-slate-700">
              Abre Administrar casas, selecciona la vivienda, edita su nombre y guarda el cambio.
            </p>
          </details>
          <details className="rounded-xl border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold">¿Cómo registro una aportación?</summary>
            <p className="mt-3 text-slate-700">
              Abre Aportaciones, selecciona la vivienda e indica la fecha y el importe.
              Verifica los datos antes de guardar.
            </p>
          </details>
        </section>

        <section aria-labelledby="contacto" className="mt-10 rounded-xl bg-blue-50 p-6">
          <h2 id="contacto" className="text-2xl font-bold">Contacto</h2>
          <p className="mt-3 text-slate-700">
            Para ayuda con una invitación o para aclarar un registro, comunícate con la persona que administra tu privada.
          </p>
          <a href="mailto:juegosconfrijolin@gmail.com" className="mt-4 inline-block break-all font-semibold text-blue-800 underline underline-offset-4">
            juegosconfrijolin@gmail.com
          </a>
          <p className="mt-3 text-slate-700">
            Si reportas una falla, incluye la versión de iOS, la pantalla y lo que estabas haciendo.
            Evita incluir contraseñas o comprobantes con datos personales.
          </p>
        </section>
        <footer className="mt-8 border-t border-slate-200 pt-5">
          <Link href="/LASPALAMAS/privacidad" className="font-semibold text-blue-800 underline underline-offset-4">
            Política de privacidad
          </Link>
        </footer>
      </div>
    </main>
  );
}
