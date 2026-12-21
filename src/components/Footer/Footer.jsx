import React from 'react';
import "./Footer.css";

import { FaLinkedin, FaGithub, FaInstagramSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <footer>
        <p>Made by <span>Awais Mazher</span></p>
        <div className='social-icons'>
            <a href="https://www.linkedin.com/in/awais-mazher" target='_blank'><FaLinkedin className='icon linkedin' /></a>
            <a href="https://github.com/Awais-Mazher" target='_blank'><FaGithub className='icon github' /></a>
        </div>
    </footer>
  )
}

export default Footer