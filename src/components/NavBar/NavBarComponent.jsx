import { useThemeContext } from '../../context/ThemeContext'
import './NavBarComponent.css'

const NavBarComponent = () => {

    const { darkMode, toggleDarkMode } = useThemeContext()

    return (
        <div className={`navbar-${darkMode ? 'dark' : 'light'}`}>
            <span className={`logo-${darkMode ? 'dark' : 'light'}`}>eTech</span>

            <label className="switch">
                <input
                    type="checkbox"
                    onChange={toggleDarkMode}
                    checked={darkMode}
                />
                <span className="slider" />
            </label>
        </div>
    )
}


export default NavBarComponent 