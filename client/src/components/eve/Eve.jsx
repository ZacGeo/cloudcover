// AnimationComponent.js
import { useEffect, useState } from 'react';
import './style.css';
import { getTimeThemeName } from '../usefulFunctions/TimeTheme'

 export const Animation = ({ onEnd }) => {
  const [theme] = useState(getTimeThemeName());

    useEffect(() => {
        const timer = setTimeout(() => {
            onEnd();
        }, 8000); // Match the duration of the CSS animation
        return () => clearTimeout(timer);
    }, [onEnd]);

    return (
       <main className="welcome-page intro-page" data-theme={theme} role="status" aria-label="CloudCover is starting">
         <div className="intro-content">
          <div className="loader">
          <div className="modelViewPort">
            <div className="eva">
             <div className="head">
               <div className="eyeChamber">
                <div className="eye"></div>
                <div className="eye"></div>
               </div>
             </div>
             <div className="body">
             <div className="hand"></div>
             <div className="hand"></div>
             <div className="scannerThing"></div>
             <div className="scannerOrigin"></div>
            </div>
          </div>
         </div>
         </div>
         <p className="intro-caption">Hello Human</p>
         <p className="intro-subcaption">CloudCover is waking up</p>
        </div>
       </main>
    );
};

