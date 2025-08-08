import type { Route } from "./+types/product";

export async function loader ({ params }: Route.LoaderArgs){

    const { name } = params; 

    return {
        name: name.toUpperCase(),
    };
}

const ProductPage = ({ loaderData }: Route.ComponentProps) => {
    const { name } = loaderData;
    
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-4">
                    Página de Producto
                </h1>
                <p className="text-lg text-gray-700 mb-2">
                    <span className="font-semibold">Nombre del producto:</span>
                </p>
                <p className="text-2xl font-bold text-blue-700 mb-6">{name}</p>
                <p className="text-gray-500">¡Explora más detalles sobre este producto próximamente!</p>
            </div>
        </div>
    );
};
export default ProductPage;