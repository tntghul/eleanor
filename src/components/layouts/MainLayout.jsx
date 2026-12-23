import { Outlet } from 'react-router-dom'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'

const MainLayout = () => (
  <>
    <Nav />
    <Outlet />
    <Footer />
  </>
)

export default MainLayout
