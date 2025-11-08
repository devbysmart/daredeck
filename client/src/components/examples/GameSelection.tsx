import GameSelection from '../GameSelection';

export default function GameSelectionExample() {
  return (
    <GameSelection 
      onSelectTruth={() => console.log('Truth selected')}
      onSelectDare={() => console.log('Dare selected')}
    />
  );
}
