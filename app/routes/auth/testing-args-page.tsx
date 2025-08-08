import { Link, NavLink } from "react-router";
import type { Route } from "./+types/testing-args-page";
import { sleep } from "~/lib/sleep";

export function meta() {
  return [
    { title: "Very cool app" },
    {
      property: "og:title",
      content: "Very cool app",
    },
    {
      name: "description",
      content: "This app is the best",
    },
  ];
}

export function headers() {
  return {
    "X-Stretchy-Pants": "its for fun",
    "Cache-Control": "max-age=300, s-maxage=3600",
  };
}

export function links() {
  return [
    {
      rel: "icon",
      href: "/favicon.png",
      type: "image/png",
    },
    {
      rel: "stylesheet",
      href: "https://example.com/some/styles.css",
    },
    {
      rel: "preload",
      href: "/images/banner.jpg",
      as: "image",
    },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  console.log({ params })
  await sleep(1500)
  return { hola: 'mundo' };
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  console.log({ params })
  await sleep(1500)
  return { hola: 'mundo' };
}

export function HydrateFallback() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-6"></div>
      <p className="text-xl font-semibold text-blue-700">Cargando el juego, por favor espera...</p>
    </div>
  );
}

clientLoader.hydrate = true as const;

export default function MyRouteComponent({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps) {
  const { id, name, age } = params;

  console.log({ id, name, age });
  console.log('componente creado');

  return (
    <div>
      <div className="flex flex-col items-center justify-center py-8">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-2">
          Testing Args Page
        </h1>
      </div>
      <h1 className="font-bold text-4xl">Name: {name}</h1>
      <h1 className="font-bold text-3xl">Age: {age}</h1>
      <h1 className="font-bold text-2xl">Id: {id}</h1>

      <p>Loader Data: {JSON.stringify(loaderData)}</p>
      <p>Action Data: {JSON.stringify(actionData)}</p>
      <p>Route Parameters: {JSON.stringify(params)}</p>
      <p>Matched Routes: {JSON.stringify(matches)}</p>

      <NavLink to="/auth/testing"
        className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r
            from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 
            hover:to-pink-600 text-white rounded-lg shadow-lg transition-all duration-300 font-semibold">
        Testing
      </NavLink>

    </div>
  );
}
