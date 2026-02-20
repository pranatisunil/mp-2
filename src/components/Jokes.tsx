import styled from "styled-components";
import type { Joke } from "../interfaces/TypesJokes";

const AllJokesDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  padding: 2rem;
`;

const JokeCard = styled.div`
  width: 30%;
  min-width: 280px;
  margin: 1rem;
  padding: 1.5rem;
  border: 3px solid pink;
  background-color: #fffaf0;
  box-shadow: 4px 4px 0 lightpink;
  text-align: left;
`;

const Setup = styled.h3`
  margin-bottom: 0.75rem;
`;

const Punchline = styled.p`
  font-style: italic;
  margin-bottom: 0.75rem;
`;

const Type = styled.span`
  font-size: 0.85rem;
  color: #555;
  text-transform: uppercase;
`;

export default function Jokes(props: { data: Joke[] }) {
    return (
        <AllJokesDiv>
            {props.data.map((joke) => (
                <JokeCard key={joke.id}>
                    <Setup>{joke.setup}</Setup>
                    <Punchline>{joke.punchline}</Punchline>
                    <Type>{joke.type}</Type>
                </JokeCard>
            ))}
        </AllJokesDiv>
    );
}