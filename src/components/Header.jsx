import { useTranslation } from 'react-i18next'

const Header = ({ increaseFont, decreaseFont, resetFont }) => {
  const { t, i18n } = useTranslation()

  const changeLanguage = e => {
    i18n.changeLanguage(e.target.value)
  }

  return (
    <>
      <div className="top-strip">
        <marquee>
          F5 , CTRL+F5 and Right-Click are disabled on service pages due to security/technical reasons.
        </marquee>

        <div className="top-controls">
          <select onChange={changeLanguage}>
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>

          <button onClick={increaseFont}>A+</button>
          <button onClick={resetFont}>A</button>
          <button onClick={decreaseFont}>A-</button>
        </div>
      </div>

      <div className="header-main">
        <div>
          <h1>VAHAN CITIZEN SERVICES</h1>
          <h3>{t('ministry')}</h3>
        </div>

        <img
          src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png"
          alt="india"
          className="flag-logo"
        />
      </div>
    </>
  )
}

export default Header