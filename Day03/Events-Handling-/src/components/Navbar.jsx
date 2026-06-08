
import { Link } from 'react-router-dom';
export default function Navbar() {
    return (
        <nav style={{ backgroundColor: '#333', padding: '10px 20px', display: 'flex', gap: '20px' }}>

            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>  Home</Link>
            <Link to="/about" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>  About</Link>
            <Link to="/conditional-page" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>  Conditional Rendering Test</Link>
            <Link to="/products" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>  Products</Link>
            {/* <Link to="/contact-bug" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>  Test 404</Link> */}
            <Link to="/register" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}> Register</Link>
        </nav>
    );
}