import { useNavigate, useLocation } from 'react-router-dom';
import './SuccessPage.css';

const SuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { testName, score } = location.state || {}; // Access state or set defaults

  return (
    <div className="success-container">
      <div className="success-message">
        <h1>Succès</h1>
        <p>Vous avez complété le test avec succès !</p>
        <p>Test : {testName || 'Test non spécifié'}</p>
        <p>Score : {score !== undefined ? score : 'Score non disponible'}</p>
        <button onClick={() => navigate('/home')}>Consulter les cours</button>
      </div>
    </div>
  );
};


export default SuccessPage;
