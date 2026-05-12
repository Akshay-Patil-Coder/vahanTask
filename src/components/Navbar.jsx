import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false)
  const { t } = useTranslation()

  return (
    <nav className="navbar">
      <button>{t('paymentStatus')}</button>
      <button>{t('verifyReceipt')}</button>
      <button>{t('feedback')}</button>

      <div
        className="dropdown"
        onMouseEnter={() => setShowDropdown(true)}
        onMouseLeave={() => setShowDropdown(false)}
      >
        <button>{t('applyRegistration')}</button>

        {showDropdown && (
          <div className="dropdown-menu">
            <p>For NOC Issued Vehicle</p>
            <p>For Temporary Registered Vehicle</p>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar