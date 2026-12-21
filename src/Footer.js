function Footer() {
  return (
    <footer>
      <div className="footer">
        <a href="#about">About us</a>
        <p>
            Welcome to our website. We provide quality services
            and the best experience for our visitors.
          </p>
      </div>
      <div className="footer">
        <a href="#go to">Go To</a>
        <ul>
          <li><a href="">Find Courts</a></li>
          <li><a href="">Register as Vendor</a></li>
          <li><a href="">Tournament Suite</a></li>
        </ul>
      </div>

      <div className="footer">
        <a href="#contact us">Contact us</a>
        <p>Email: kesh@gmail.com</p>
          <p>Phone: +977 9800009990</p>
          <p>Kathmandu, Nepal</p>
      </div>
      <div className="footer">
        <a href="#support">Support</a>
         <ul>
          <li><a href="">Help Center</a></li>
          <li><a href="">Privacy Policy</a></li>
          <li><a href="">Cookie Policy</a></li>
          <li><a href="">Terms of services</a></li>
        </ul>
      </div>

    </footer>
  );
}

export default Footer;