import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { statesData } from '../data/states'


const ServicePanel = () => {
    const { t } = useTranslation()
  
    const [registrationNo, setRegistrationNo] = useState('')
    const [selectedState, setSelectedState] = useState('')
    const [selectedRTO, setSelectedRTO] = useState('')
    const [checked, setChecked] = useState(false)
  
    const selectedStateData = statesData.find(
      state => state.name === selectedState
    )
  
    return (
      <div className="service-panel">
        <h2>{t('chooseOption')}</h2>
  
        <div className="service-type">
          <div>
            <strong>{t('vehicleRegistration')}</strong>
          </div>

          <div>
          <strong>{t('registerAuthority')}</strong>
        </div>
      </div>

      <input
        type="text"
        placeholder={t('enterReg')}
        value={registrationNo}
        onChange={e => setRegistrationNo(e.target.value)}
      />

      <select
        value={selectedState}
        onChange={e => {
          setSelectedState(e.target.value)
          setSelectedRTO('')
        }}
      >

<option value="">{t('selectState')}</option>

{statesData.map(state => (
  <option key={state.name} value={state.name}>
    {state.name}
  </option>
))}
</select>

<select
value={selectedRTO}
onChange={e => setSelectedRTO(e.target.value)}
>
<option value="">{t('selectRTO')}</option>

{selectedStateData?.rtos.map(rto => (
  <option key={rto}>{rto}</option>
))}
</select>


<div className="checkbox-row">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
        />

        <span>
          I accept Privacy Policy and Terms of Service.
        </span>
      </div>

      <button disabled={!checked} className="proceed-btn">
        {t('proceed')}
      </button>
    </div>
  )
}

export default ServicePanel