import { createUseStyles } from "react-jss";
import {
  HomeIcon,
  StoreFrontIcon,
  WishListIcon,
  CartIcon,
  AccountIcon
} from "../../svg/icons"; // Update this path

const useStyles = createUseStyles({
  navBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#111",
    borderBottom: "2px solid #FFFFFF",
    padding: "10px 30px",
    width: "100%",
    boxSizing: "border-box",
  },
  title: {
    color: "#FFFFFF",
    fontFamily: 'Kapakana',
    fontWeight: 500,
    fontSize: "3rem",
    margin: 0,
    letterSpacing: "1px",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },
  iconButton: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textDecoration: "none",
    cursor: "pointer",
    opacity: 0.85,
    transition: "opacity 0.2s ease, transform 0.2s ease",
    "&:hover": {
      opacity: 1,
      transform: "scale(1.1)",
    },
  },
  icon: {
    fill: "#FFFFFF",
    width: "32px",
    height: "32px",
  }
});

function NavBar() {
  const classes = useStyles();

  return (
    <nav className={classes.navBar}>
      {/* Left side: Store Title */}
      <div className={classes.title}>Michael's Fashion Store</div>

      {/* Right side: Navigation Icon Buttons */}
      <div className={classes.navLinks}>
        <a href="#home" className={classes.iconButton} aria-label="Home">
          <HomeIcon className={classes.icon} />
        </a>
        <a href="#store" className={classes.iconButton} aria-label="Store Front">
          <StoreFrontIcon className={classes.icon} />
        </a>
        <a href="#wishlist" className={classes.iconButton} aria-label="Wishlist">
          <WishListIcon className={classes.icon} />
        </a>
        <a href="#cart" className={classes.iconButton} aria-label="Cart">
          <CartIcon className={classes.icon} />
        </a>
        <a href="#account" className={classes.iconButton} aria-label="Account">
          <AccountIcon className={classes.icon} />
        </a>
      </div>
    </nav>
  );
}

export default NavBar;
