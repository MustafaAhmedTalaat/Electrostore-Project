import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { HiOutlineMenuAlt3 } from 'react-icons/hi';
import { useCart } from '../contexts/CartContext';
import {
  Navbar as BsNavbar,
  Nav,
  Container,
  Offcanvas,
  Form,
  Button
} from 'react-bootstrap';

const Navbar = () => {
  const { totalItems } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
      setShowOffcanvas(false);
    }
  };

  const closeOffcanvas = () => setShowOffcanvas(false);

  // مكون السلة الموحد
  const CartIcon = ({ className }) => (
    <Link to="/cart" onClick={closeOffcanvas} className={className}>
      🛒
      {totalItems > 0 && (
        <span className="cart-badge position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {totalItems}
        </span>
      )}
    </Link>
  );

  // مكون الروابط (يستخدم مرة واحدة فقط في كل مكان)
  const NavLinks = ({ isMobile = false }) => (
    <>
      {navLinks.map(link => (
        <Nav.Link
          key={link.path}
          as={Link}
          to={link.path}
          onClick={closeOffcanvas}
          className={isMobile ? 'nav-link-custom-mobile' : 'nav-link-custom'}
        >
          {link.label}
        </Nav.Link>
      ))}
    </>
  );

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>

        {/* Logo */}
        <BsNavbar.Brand as={Link} to="/" className="brand-logo">
          ElectroShop
        </BsNavbar.Brand>

        {/* زر القائمة للجوال فقط */}
        <Button
          variant="link"
          className="d-lg-none navbar-toggler-custom"
          onClick={() => setShowOffcanvas(true)}
        >
          <HiOutlineMenuAlt3 size={28} color="white" />
        </Button>

        {/* Offcanvas (يظهر فقط عند النقر، ومخفي تمامًا في الشاشات الكبيرة) */}
        <BsNavbar.Offcanvas
          placement="end"
          show={showOffcanvas}
          onHide={closeOffcanvas}
          className="offcanvas-dark d-lg-none"
        >
          <Offcanvas.Header closeButton closeVariant="white">
            <Offcanvas.Title className="brand-logo">ElectroShop</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Form onSubmit={handleSearch} className="mb-4">
              <div className="search-form">
                <input
                  type="search"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <button type="submit" className="search-btn">
                  <FiSearch />
                </button>
              </div>
            </Form>
            <Nav className="flex-column gap-2">
              <NavLinks isMobile />
            </Nav>
            <div className="mt-3">
              <CartIcon className="cart-link-mobile text-white d-inline-block" />
            </div>
          </Offcanvas.Body>
        </BsNavbar.Offcanvas>

        {/* منطقة سطح المكتب - تظهر مرة واحدة فقط */}
        <div className="d-none d-lg-flex align-items-center w-100 justify-content-between">
          {/* Search - وسط */}
          <Form onSubmit={handleSearch} className="search-center">
            <div className="search-form">
              <input
                type="search"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn">
                <FiSearch />
              </button>
            </div>
          </Form>

          {/* الروابط + السلة - جهة اليمين */}
          <div className="d-flex align-items-center gap-4">
            <Nav className="gap-3">
              <NavLinks />
            </Nav>
            <CartIcon className="cart-link-desktop text-white position-relative" />
          </div>
        </div>

      </Container>
    </BsNavbar>
  );
};

export default Navbar;