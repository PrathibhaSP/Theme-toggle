import {useState} from 'react'

function ThemeToggle() {

    const[isDarkMode, setIsDarkMode] = useState(false);

    const containerStyle = {
        backgroundColor: isDarkMode ? '#000' : '#EFD6FF',
        color: isDarkMode ? '#fff' : '#000',
       }

    const headStyle = {
        color: isDarkMode ? '#fff' : '#000',
    }
    
    const buttonStyle={
        backgroundColor:isDarkMode? '#EFD6FF' : '#9D00FF',
        color: isDarkMode ? '#000' : '#fff',
    }

    function toggleTheme() {
        setIsDarkMode(!isDarkMode);
    }
    return (
        <div style={containerStyle} className="theme-container">
            <h1 style={headStyle}>Toggle Theme</h1>
            <h2 style={headStyle}>{isDarkMode ? '🌙 Dark Mode' : '🌞 Light Mode'}</h2>
            <button style={buttonStyle} onClick={toggleTheme}>{isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</button>
        </div>
    );
}
export default ThemeToggle;