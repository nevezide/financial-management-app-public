import React from 'react';
// eslint-disable-next-line import/no-unresolved
import { ReactComponent as NoDataImage } from './NoData.svg';

import './NoData.scss';
import './NoDataSVG.scss';

const NoData = () => (
  <div className="no-data">
    <div className="no-data-message">Pas de données à afficher :/</div>
    <div className="no-data-svg"><NoDataImage /></div>
  </div>
);

export default NoData;
