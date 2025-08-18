import { NavLink } from 'react-router-dom';

import './Nav.scss';

const Nav = () => {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/">
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/operations">
            Opérations
          </NavLink>
        </li>
        <li>
          <NavLink to="/treasury">
            Trésorerie
          </NavLink>
        </li>
        <li>
          <NavLink to="/metrics">
            Stats
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
