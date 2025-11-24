import Header from "./Header"
import Footer from "./Footer"
import PropTypes  from "prop-types";

function Layout({ children }) {
  return (
    <>
      <Header />
      <div>{children}</div>
      <Footer />
    </>
  );
}

Layout.propTypes = {
  children:PropTypes.node.isRequired
};
export default Layout;

