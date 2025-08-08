import { useState } from "react"

import { Button } from "~/components/ui/button"
import { Textarea } from "~/components/ui/textarea"
import { ScrollArea } from "~/components/ui/scroll-area"
import { Copy, Download, ThumbsUp, ThumbsDown, Send } from "lucide-react"

import type { Route } from './+types/client-chat-page';
import { getClientMessages, sendMessage } from "~/fake/fake-data"
import { formatDate } from "~/lib/date-formatter";
import { Form } from "react-router"

import type { ShouldRevalidateFunctionArgs } from "react-router";

{/* export function shouldRevalidate(
  arg: ShouldRevalidateFunctionArgs,
) {
  return false;
} */}

interface Message {
  role: "agent" | "user"
  content: string
  timestamp: string
}

export async function loader({ params }: Route.LoaderArgs){
  const { id } = params;
  const message = await getClientMessages(id);
  return{ message };
}

export async function action({ request, params }: Route.ActionArgs) {
  const formData = await request.formData();
  const message = formData.get('message') as string;

  const newMessage = await sendMessage({
    sender: 'agent',
    clientId: params.id!,
    content: message,
    createdAt: new Date(),
  });
  console.log(message);
}

export default function ClientChatPage({ loaderData }: Route.ComponentProps) {
  const [input, setInput] = useState("");
  const { message } = loaderData;
  
  return (
    <div className="flex-1 flex flex-col">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          
          {message.length === 0 && (
              <div className="flex flex-col items-center justify-center h-80 bg-muted/40 rounded-lg shadow-inner border border-dashed border-muted">
                <div className="mb-3">
                  <svg className="w-12 h-12 text-muted-foreground opacity-60" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h6m-6 4h8M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-base font-semibold text-muted-foreground mb-1">
                  No hay mensajes aún
                </p>
                <p className="text-sm text-muted-foreground text-center max-w-xs">
                  Cuando envíes un mensaje, aparecerá aquí la conversación con tu cliente.
                </p>
              </div>
          )}

          {message.map((messageItem, index) => (
            <div key={index} className="w-full">
              {messageItem.sender === "client" ? (
                // Agent message - left aligned
                <div className="flex gap-2 max-w-[80%]">
                  <div className="h-8 w-8 rounded-full bg-primary flex-shrink-0" />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">NexTalk</span>
                      <span className="text-sm text-muted-foreground">{formatDate(messageItem.createdAt)}</span>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm whitespace-pre-wrap">{messageItem.content}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsUp className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsDown className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                // User message - right aligned
                <div className="flex flex-col items-end">
                  <div className="text-right mb-1">
                    <span className="text-sm font-medium mr-2">G5</span>
                                         <span className="text-sm text-muted-foreground">{formatDate(messageItem.createdAt)}</span>
                   </div>
                   <div className="bg-black text-white p-3 rounded-lg max-w-[80%]">
                     <p className="text-sm whitespace-pre-wrap">{messageItem.content}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <Form  method="post" className="flex items-center gap-2">
          <Textarea
            placeholder="Type a message as a customer"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[44px] h-[44px] resize-none py-3"
            name="message"
          />
          <Button className="h-[44px] px-4 flex items-center gap-2" type="submit">
            <Send className="h-4 w-4" />
            <span>Send</span>
          </Button>
        </Form>
      </div>
    </div>
  )
}

