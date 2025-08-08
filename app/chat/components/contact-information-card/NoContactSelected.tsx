export const NoContactSelected = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="mb-4 text-4xl">👈</div>
            <h2 className="text-lg font-semibold mb-2">Selecciona un contacto</h2>
            <p className="text-muted-foreground text-sm">
                Por favor, presiona un contacto de la lista para comenzar una conversación.
            </p>
        </div>
    )
}