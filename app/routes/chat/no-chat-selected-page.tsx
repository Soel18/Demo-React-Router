import { MessageCircle } from "lucide-react";

const NoChatSelectedPage = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
            <MessageCircle className="h-16 w-16 mb-4 text-gray-400" />
            <h2 className="text-xl font-semibold mb-2">No hay un chat seleccionado</h2>
            <p className="text-sm">Por favor, selecciona un chat para comenzar la conversación.</p>
        </div>
    );
};

export default NoChatSelectedPage; 