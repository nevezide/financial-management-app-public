import './Header.scss';

import Nav from './Nav';

const Header = (props) => (
    <header>
      <img className="logo" src={props.logo} alt="logo" />
      <h1>{props.title}</h1>
      <Nav />
    </header>
);

export default Header;
