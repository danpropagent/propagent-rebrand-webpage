import React from 'react';
import { renderTopbarInner } from '../site-nav.mjs';

const topbar = { __html: renderTopbarInner('/rfp-grader/') };

const Navbar: React.FC = () => <header className="topbar" dangerouslySetInnerHTML={topbar} />;

export default Navbar;
