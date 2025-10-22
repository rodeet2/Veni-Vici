import types from './assets/types.json';
import { useState } from 'react';

function App() {

  const apikey = "62b73d91ee0047a49d54017936339602";

  const [IgnoreList, setIgnoreList] = useState([]);
  const [HistoryList, setHistoryList] = useState([]);

  var cuisine = '';
  var mealType = '';
  var dietType = '';

  const [cuisineState, setCuisine] = useState('');
  const [mealTypeState, setMealType] = useState('');
  const [dietTypeState, setDietType] = useState('');
  const [imgUrlState, setImgUrl] = useState('');
  const [titleState, setTitle] = useState('');

  const makerandom = () => {
    var getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const availableCuisines = types.cuisines.filter(item => !IgnoreList.includes(item));
  const availableMealTypes = types.mealTypes.filter(item => !IgnoreList.includes(item));
  const availableDietTypes = types.dietTypes.filter(item => !IgnoreList.includes(item));

    cuisine = getRandom(availableCuisines);
    mealType = getRandom(availableMealTypes);
    dietType = getRandom(availableDietTypes);

    setCuisine(cuisine);
    setMealType(mealType);
    setDietType(dietType);
  }

  const removefromIgnore = (item) => {
    setIgnoreList(IgnoreList.filter(i => i !== item));
  };

  const handleDiscoverClick = async () => {
    makerandom();

  let retries = 3;     

  while (retries > 0){
    const apiUrl = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apikey}&query=''&cuisine=${cuisine}&type=${mealType}&diet=${dietType}&number=1`;

try {
      const response = await fetch(apiUrl);

      console.log(`trying to connect`);
      if (!response.ok) {
        const errorData = await response.json(); 
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log(data.results);
      if(data.results.length === 0){
        setTitle('No results found. Trying again...');
        makerandom();
        retries--;
        console.log(`Retries left: ${retries}`);
        continue;
      }else{
        retries = 0;
      }
      setImgUrl(data.results[0]?.image || '');
      setTitle(data.results[0]?.title || '');
      if (dietType === "") {
        setDietType("Any Diet");
      }
      setHistoryList(prev => [...prev, `${data.results[0]?.title}`]);

    } catch (err) {
      console.error("Failed to fetch recipes:", err);
      setTitle('Unable to connect!');
      retries = 0
    } finally {
    }
  }

}

const handleCuisineChange = () => {
    setIgnoreList([...IgnoreList, cuisineState]);
  };

  const handleMealTypeChange = () => {
    setIgnoreList([...IgnoreList, mealTypeState]);
  };

  const handleDietTypeChange = () => {
    setIgnoreList([...IgnoreList, dietTypeState]);
  };


  return (
    <div className="main-container">
    <div className="left-container">
      <div>
        <label>History:</label>
        <ul>
          {HistoryList.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      </div>
      
    
      <div className="middle-container">
              <h1>Discover meals!</h1>
      <p>Find the different meals!</p>

      <div>
        <label>Click and Ignore:</label>
        <button disabled={IgnoreList.includes(cuisineState)} onClick={handleCuisineChange} className="ignore-button">{cuisineState}</button>
        <button disabled={IgnoreList.includes(mealTypeState)} onClick={handleMealTypeChange} className="ignore-button">{mealTypeState}</button>
        <button disabled={IgnoreList.includes(dietTypeState)} onClick={handleDietTypeChange} className="ignore-button">{dietTypeState}</button>
      </div>

      <button className="discover-button" onClick={handleDiscoverClick}>Discover</button>
      <div className="result-container">
        <h2>{titleState}</h2>
        {imgUrlState && <img src={imgUrlState} alt="Discovered Meal" />}
      </div>

      </div>


      <div className="right-container">
      <div>
        <label>Not showing of:</label>
        <ul>
          {IgnoreList.map((item, index) => (
            <div onClick={() => removefromIgnore(item)} className="ignored-item" key={index}>
              {item}
            </div>
          ))}
        </ul>
      </div>
      </div>  
    </div>
  )
}


export default App