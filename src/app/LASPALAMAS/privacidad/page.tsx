import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad | Privada Las Palmas",
  description: "Información sobre los datos que se utilizan para administrar una privada, su padrón y sus aportaciones.",
};

export default function LasPalmasPrivacy() {
  return (
    <main lang="es-MX" className="min-h-screen bg-slate-50 text-slate-900">
      <article className="mx-auto max-w-2xl space-y-6 px-6 py-12">
        <Link href="/LASPALAMAS" className="font-semibold text-blue-800 underline">Soporte de Privada Las Palmas</Link>
        <h1 className="text-3xl font-bold">Política de privacidad</h1>
        <p>Privada Las Palmas es una herramienta para organizar el padrón de viviendas y registrar aportaciones voluntarias de una comunidad.</p>
        <section className="space-y-2">
          <h2 className="text-xl font-bold">Datos y finalidad</h2>
          <p>El acceso utiliza la identidad de la cuenta y el correo asociado. Al crear una privada se registra su nombre y número de viviendas. El administrador puede guardar nombres de viviendas y registros de aportaciones, incluidos fecha e importe. Estos datos se utilizan para identificar la privada, gestionar sus registros y mostrar las consultas correspondientes.</p>
          <p>Evita capturar información sensible que no sea necesaria para la administración vecinal.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold">Acceso y servicios técnicos</h2>
          <p>Los registros se conservan en una base de datos del servicio. La versión de alta utiliza el inicio de sesión de ChatGPT y su infraestructura de alojamiento. El acceso a la privada se controla mediante la identidad del usuario autorizado. Los proveedores técnicos pueden procesar información necesaria para operar sus servicios.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold">Consulta, corrección y eliminación</h2>
          <p>Para consultar, corregir o solicitar la eliminación de los datos asociados a tu privada, contacta al administrador de tu comunidad o al correo de soporte. Indica la cuenta y el alcance de la solicitud; se podrá verificar tu identidad y autorización antes de procesarla.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold">Contacto</h2>
          <a href="mailto:juegosconfrijolin@gmail.com" className="break-all font-semibold text-blue-800 underline">juegosconfrijolin@gmail.com</a>
        </section>
      </article>
    </main>
  );
}
