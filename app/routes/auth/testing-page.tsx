import { Form, Link, NavLink, useNavigation } from "react-router";
import type { Route } from "./+types/testing-page";
import { sleep } from "~/lib/sleep";

export async function action({ request }: Route.ActionArgs) {
    await sleep(1000);

    const data = await request.formData();
    const name = data.get('name');
    const allData = Object.fromEntries(data);
    // data.get("title"),

    console.log('Server Side - Action');
    console.log({ name, allData });

    return { ok: true, message: 'Todo bien' };
}

export async function clientAction({ serverAction, request }: Route.ClientActionArgs) {
    await sleep(1000);

    
    const formData = await request.clone().formData();
    const allData = Object.fromEntries(formData);
    // can still call the server action if needed
    const data = await serverAction();
    // return data;
    return { message: 'Hola Mundo desde el ClientActionArgs - Client', data, allData }
}

clientAction.hydrate = true as const;

export async function loader() {
    console.log("Hello, world desde el loader-server");
    return { message: "Hello, world desde el loader-server" };
}

export async function clientLoader({ serverLoader }: Route.ClientLoaderArgs) {
    console.log("Hello, world desde el clientLoader-client");

    // call the server loader
    const serverData = await serverLoader();


    return {
        message: "Hello, world desde el clientLoader-client",
        serverData: serverData,
    };
}


export default function MyRouteComponent({
    loaderData,
    actionData,
    params,
    matches,
}: Route.ComponentProps) {
    const navigation = useNavigation();
    const isPosting = navigation.state == 'submitting';

    console.log({ navigation, isPosting });

    return (
        <div>
            <div className="flex flex-col items-center justify-center py-8">
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-2">
                    Testing Page
                </h1>
            </div>
            <p>Loader Data: {JSON.stringify(loaderData)}</p>
            <p>Action Data: {JSON.stringify(actionData)}</p>
            <p>Route Parameters: {JSON.stringify(params)}</p>
            <p>Matched Routes: {JSON.stringify(matches)}</p>

            <NavLink
                to="/auth/testing-args/ABC-123/Juan/25"
                className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r
                from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 
                hover:to-pink-600 text-white rounded-lg shadow-lg transition-all duration-300 font-semibold">
                Testing Args
            </NavLink>

            {/* action="/auth/testing" */}
            <Form className="mt-2 flex gap-2" method="post">
                <input
                    className="border-2 border-gray-300 rounded-md p-2"
                    type="text"
                    name="name"
                />
                <input
                    className="border-2 border-gray-300 rounded-md p-2"
                    type="text"
                    name="age"
                />
                <button 
                    disabled={isPosting}
                    className="bg-blue-500 text-white rounded-md p-2" 
                    type="submit"
                >
                    {isPosting ? 'Submitting...' : 'Submit'}
                </button>
            </Form>
        </div>
    );
}
