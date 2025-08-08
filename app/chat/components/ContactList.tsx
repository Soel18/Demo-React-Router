import { ScrollArea } from "@radix-ui/react-scroll-area";
import { NavLink, useParams } from "react-router";
import { Button } from "~/components/ui/button";

import type { Client } from "./interfaces/chat.interface";

interface Props {
  clients: Client[];
}

export const ContactList = ({ clients }: Props) => {
  const { id } = useParams();

  return (
    <ScrollArea className="h-[calc(100vh-64px)]">
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <h3 className="px-2 text-sm font-semibold">Contacts</h3>
          <div className="space-y-1">
            {clients.map((client) => (
              <NavLink 
                key={client.id}
                to={`/chat/client/${client.id}`}
                className={({ isActive, isPending }) => {
                  if (isActive) {
                    // Estilos para el contacto activo
                    return 'w-full my-2 justify-start flex items-center gap-2 bg-primary/30 text-primary font-bold rounded-2xl shadow-md border-l-4 border-primary transition-all duration-300';
                  } else if (isPending) {
                    // Estilos para el contacto en estado pendiente (cargando)
                    return 'w-full my-2 justify-start flex items-center gap-2 bg-muted/20 text-muted-foreground rounded-2xl animate-pulse transition-all duration-200';
                  } else {
                    // Estilos para los contactos inactivos
                    return 'w-full my-2 justify-start flex items-center gap-2 hover:bg-primary/10 hover:text-primary rounded-2xl transition-all duration-200';
                  }
                }}
              >
                <div className="h-6 w-6 rounded-full bg-gray-300 mr-2 flex-shrink-0 flex items-center justify-center text-white text-xs">
                  JD
                </div>
                  <span 
                    className={
                      id == client.id
                        ? 'text-black text-lg font-semibold drop-shadow-sm transition-all duration-300'
                        : 'text-gray-700 text-base font-medium transition-all duration-300'
                    }
                  >
                    {client.name}
                  </span>
              </NavLink>
            ))}
          </div>  
        </div>
        <div className="pt-4 border-t mt-4">
          <h3 className="px-2 text-sm font-semibold mb-1">Recent</h3>
          <Button variant="ghost" className="w-full justify-start">
            <div className="h-6 w-6 rounded-full bg-gray-500 mr-2 flex-shrink-0 flex items-center justify-center text-white text-xs">
              TM
            </div>
            Thomas Miller
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <div className="h-6 w-6 rounded-full bg-red-500 mr-2 flex-shrink-0 flex items-center justify-center text-white text-xs">
              SB
            </div>
            Sarah Brown
          </Button>
        </div>
      </div>
    </ScrollArea>
  )
};