function PrimeConditionsShow() {
  const isAdult = true;
  return (
    <div>{isAdult ? <p>Совершенолетний</p> : <p>Не Совершенолетний</p>}</div>
  );
}
export default PrimeConditionsShow;
