import type React from "react"
import { Button } from "~/components/ui/button"
import { ScrollArea } from "~/components/ui/scroll-area"
import { X } from "lucide-react"
import { Form, Link, NavLink, Outlet, redirect } from "react-router"
import { ContactList } from "~/chat/components/ContactList"
import { ContacInformationCard } from "~/chat/components/contact-information-card/contct-information-card"
import { getClient, getClients } from "~/fake/fake-data"
import type { Route } from "./+types/chat-layout"
import { getSession } from "~/sessions.server"


export async function loader({ request, params }: Route.LoaderArgs) {
  const session = await getSession(request.headers.get('Cookie'));

  const userName = session.get('name');
  const { id } = params;

  if (!session.has('userId')) {
    return redirect('/auth/login');
  }

  const clients = await getClients();

  if (id) {
    //console.log(clients);
    const client = await getClient(id);
    return { client, userName, clients };
  }


  return { clients, userName };
}

export default function ChatLayout({ loaderData }: Route.ComponentProps) {
  const { clients, userName, client } = loaderData;

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r bg-muted/10">
        <div className="p-4 border-b">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-primary" />
            <Link to="/chat" className="font-semibold">{userName}</Link>
          </div>
        </div>
        <ContactList clients={clients} />
        <div className="p-2 border-t flex flex-col items-center justify-between mb-1">
          <Form method="post" action="/auth/logout" className="p-4 border-t">
            <button
              className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white rounded-lg shadow-lg transition-all duration-300 font-semibold w-full justify-center animate-pulse"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1"
                />
              </svg>
              Log out
            </button>
          </Form>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="h-14 border-b px-4 flex items-center justify-between">
            <div></div> {/* Empty div to maintain spacing */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                Save conversation
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </header>
          <Outlet />
        </div>

        {/* Right Panel - Contact Details */}
        <div className="w-80 border-l">
          <div className="h-14 border-b px-4 flex items-center">
            <h2 className="font-medium">Contact details</h2>
          </div>

          <ContacInformationCard />
        </div>
      </div>
    </div>
  );
}
