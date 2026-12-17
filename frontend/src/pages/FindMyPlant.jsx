import { useState } from 'react';
import { getPlants } from '../api';
import PlantCard from '../components/PlantCard';

const LEVEL = { Low: 1, Medium: 2, High: 3 };

const questions = [
  {
    key: 'sun',
    title: 'How much sunlight does your room get?',
    options: [
      { value: 'Low', label: '🌥️ Dim, very little direct light' },
      { value: 'Medium', label: '⛅ Bright but indirect light' },
      { value: 'High', label: '☀️ Lots of direct sun' },
    ],
  },
  {
    key: 'water',
    title: 'How often can you water your plant?',
    options: [
      { value: 'Low', label: '😅 I forget sometimes' },
      { value: 'Medium', label: '💧 About once a week' },
      { value: 'High', label: '🚿 Every day or two' },
    ],
  },
  {
    key: 'pets',
    title: 'Do you have pets at home?',
    options: [
      { value: 'yes', label: '🐾 Yes' },
      { value: 'no', label: '🙅 No' },
    ],
  },
];

export default function FindMyPlant() {
  const [answers, setAnswers] = useState({ sun: '', water: '', pets: '' });
  const [results, setResults] = useState(null); // null = quiz not submitted yet
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const allAnswered = answers.sun && answers.water && answers.pets;

  async function handleFind() {
    setLoading(true);
    setError('');
    try {
      // ask the backend for pet-safe plants if the user has pets
      const plants = await getPlants({ pet_safe: answers.pets === 'yes' ? 'true' : '' });

      // keep plants whose needs are not more than what the user can give
const matches = plants
  .filter((plant) => LEVEL[plant.sunlight] <= LEVEL[answers.sun] && LEVEL[plant.water] <= LEVEL[answers.water])
  .map((plant) => ({
    ...plant,
    // perfect = needs are exactly what the user can give
    perfect: plant.sunlight === answers.sun && plant.water === answers.water,
  }))
  .sort((a, b) => Number(b.perfect) - Number(a.perfect)); // perfect matches first
      setResults(matches);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <section className="hero">
        <h1>Find My Plant</h1>
        <p>Answer three quick questions and we will pick plants that will be happy in your home.</p>
      </section>

      {questions.map((q) => (
        <div className="question" key={q.key}>
          <h3>{q.title}</h3>
          <div className="options">
            {q.options.map((option) => (
              <button
                key={option.value}
                className={answers[q.key] === option.value ? 'option selected' : 'option'}
                onClick={() => setAnswers({ ...answers, [q.key]: option.value })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button className="btn" disabled={!allAnswered || loading} onClick={handleFind}>
        {loading ? 'Searching...' : 'Show my plants'}
      </button>

      {error && <p className="message error">{error}</p>}

      {results && (
        <div className="results">
          <h2>{results.length > 0 ? `We found ${results.length} plant(s) for you` : 'No perfect match found'}</h2>
          {results.length === 0 && <p className="message">Try choosing more light or more watering time.</p>}
          <div className="grid">
            {results.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}