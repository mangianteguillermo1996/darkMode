import { useThemeContext } from '../../context/ThemeContext'
import './PanelComponent.css'

const PanelComponent = () => {

  const { darkMode, toggleDarkMode } = useThemeContext()

  return (
    <>
      <div className={`panel-${darkMode ? 'dark' : 'light'}`}>
      </div>
    </>
  )
}

export default PanelComponent
