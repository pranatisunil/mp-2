import Jokes from "./components/Jokes";
import styled from "styled-components";
import { useEffect, useState } from "react";
import type { Joke } from "./interfaces/TypesJokes";

const ParentDiv = styled.div`
    width: 80vw;
    margin: auto;
    border: 5px darkgoldenrod solid;
`;

export default function App() {
    // useState Hook to store joke data
    const [data, setData] = useState<Joke[]>([]);

    // useEffect Hook to fetch jokes ONCE on mount
    useEffect(() => {
        async function fetchData(): Promise<void> {
            const rawData = await fetch(
                "https://official-joke-api.appspot.com/random_ten"
            );

            // 👇 API returns an ARRAY, not { results }
            const jokes: Joke[] = await rawData.json();
            setData(jokes);
        }

        fetchData()
            .then(() => console.log("Data fetched successfully"))
            .catch((e: Error) => console.error("There was an error:", e));
    }, []); // 👈 IMPORTANT: empty dependency array

    if (data.length === 0) return <h2>Loading jokes...</h2>;

    return (
        <ParentDiv>
            <Jokes data={data} />
        </ParentDiv>
    );
}
