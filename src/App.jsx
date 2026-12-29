import './App.css';
import React,{ useEffect, useState }  from 'react'
import Navbar from './components/navbar';
import TextUtils from './components/textutils';

import Alert from './components/alert';
function App() {
    const [mxmode, setmxode] = useState('primary');

  const [alert, setAlert] = useState(null);
  const showAlert = (message)=>{
      setAlert({
        msg: message,
        type: mxmode
      })
      setTimeout(() => {
          setAlert(null);
      }, 1500);
    }


    useEffect(() => {
      const text = mxmode === 'light' ? 'text-dark' : 'text-white';
      document.body.classList.add('bg-' + mxmode, text);
      return () => document.body.classList.remove('bg-' + mxmode, text);
    }, [mxmode]);

  return (
      <div className="App">
        <Navbar mode={mxmode} changeMode={setmxode}/>
        <Alert alert={alert} />
        <TextUtils showAlert={showAlert} />
      </div>

  );
}

export default App;
