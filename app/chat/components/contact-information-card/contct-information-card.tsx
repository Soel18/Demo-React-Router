import { useLoaderData, useNavigate, useNavigation, useParams } from "react-router";
import { ContacInformation } from "./ContactInformation";
import { ContacInformationSkeleton } from "./ContactInformationSkeleton";
import { NoContactSelected } from "./NoContactSelected";
import type { Client } from "~/chat/interfaces/chat-interfaces";

interface Props {
    client?: Client;
}

export const ContacInformationCard = () => {
    const { id } = useParams();
    const { clients = [], client } = useLoaderData();
    const { state } = useNavigation();

    const isPanding = state == 'loading';

    console.log('🚀 useNavigation', useNavigation);

    if (client) return <ContacInformation client={client} />;

    if (isPanding) return <ContacInformationSkeleton />

    if (!id) return <NoContactSelected />

    // const client = clients.find((client: Client) => client.id == id);

    if (!client) return <NoContactSelected />
    
    //return <ContacInformationSkeleton />;
    
    return <ContacInformation client={client} />;
       
 
}