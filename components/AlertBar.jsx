import { useSelector, useDispatch } from 'react-redux';

import './AlertBar.scss';

const AlertBar = () => {
  const dispatch = useDispatch();
  const alerts = useSelector((state) => state.alerts.data);

  const handleRemoveAlert = (id) => {
    dispatch({ type: 'alerts/removeAlert', payload: {id} });
  };

  return (
    <div className="alert-bar">
      {alerts.map((alert) => (
        <div key={alert.id} className={`alert ${alert.type}`} onAnimationEnd={() => handleRemoveAlert(alert.id)}>
          <span className="message">{alert.message}</span>
        </div>
      ))}
    </div>
  )
};

export default AlertBar;
