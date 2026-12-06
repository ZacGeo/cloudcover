import Sun from '../sun/Sun1';
import Moon from '../moon/Moon1';

export function getTimeThemeName() {
    const hour = new Date().getHours();
    return hour >= 6 && hour < 19 ? 'day' : 'night';
}

export function getCurrentTheme() {
    if (getTimeThemeName() === 'day') {
        return {
            background: '#97d8e2',
            secondary:  "radial-gradient(178.94% 106.41% at 26.42% 106.41%, #97d8e2 0%, rgba(255, 255, 255, 0) 71.88%), #FFFFFF",
            color: 'black',
            color2: 'black'
        };
    } else {
        return {
            background: '#141b31',
            secondary: ' #2C2F48',
            color: 'white'
            
        };
    }
}

export function welcomeTimeTheme() {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 19) {
        return (
            <div className="">
                <Sun className="absolute top-0 left-0 w-full h-full" />
            </div>
        ); 
    } else {
        return (
            <div className="">
                <Moon className="absolute top-0 left-0 w-full h-full" />
            </div>
        );
    }
}
