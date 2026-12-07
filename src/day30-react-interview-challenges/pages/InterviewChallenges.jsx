import CounterChallenge from "../challenges/CounterChallenge";
import TodoChallenge from "../challenges/TodoChallenge";
import SearchChallenge from "../challenges/SearchChallenge";
import PasswordChallenge from "../challenges/PasswordChallenge";
import FetchChallenge from "../challenges/FetchChallenge";

function InterviewChallenges() {
  return (
    <main className="interview-container">
      <header className="interview-header">
        <h1>React Interview Challenges</h1>
        <p>Practice React concepts through practical coding challenges.</p>
      </header>

      <CounterChallenge />
      <TodoChallenge />
      <SearchChallenge />
      <PasswordChallenge />
      <FetchChallenge />
    </main>
  );
}

export default InterviewChallenges;
